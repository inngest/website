import { NextResponse } from "next/server";
import { promises as dns } from "node:dns";

/**
 * Shared by the 12 Days form routes (build-a-thon entries, livestream
 * registrations): reading the form's attribution, checking the email's
 * domain, and sending the event to Segment from the server, so an ad
 * blocker that stops Segment in the browser can't lose a submission.
 */

/** The same Segment source the site's browser events use. */
const SEGMENT_TRACK_URL = "https://api.segment.io/v1/track";

/** First-touch attribution keys the form may pass through from its cookie. */
const FIRST_TOUCH_KEYS = [
  "first_utm_source",
  "first_utm_medium",
  "first_utm_campaign",
  "first_utm_content",
  "first_utm_term",
  "first_ref",
  "first_landing_url",
  "first_referrer",
  "first_seen_at",
] as const;

export function firstTouch(
  raw: Record<string, unknown>
): Record<string, string> {
  const source = raw.firstTouch;
  if (!source || typeof source !== "object") return {};
  const out: Record<string, string> = {};
  for (const key of FIRST_TOUCH_KEYS) {
    const value = (source as Record<string, unknown>)[key];
    if (typeof value === "string" && value) out[key] = value.slice(0, 500);
  }
  return out;
}

export function str(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

/**
 * False only when DNS says the email's domain can't receive mail (no
 * such domain, or no mail or address records), which is how a typo like
 * `name@company.con` shows up. Slow or failed lookups count as fine, so
 * a DNS hiccup never loses an entry.
 */
export async function domainTakesMail(email: string): Promise<boolean> {
  const domain = email.slice(email.lastIndexOf("@") + 1).toLowerCase();
  const lookup = async () => {
    try {
      const mx = await dns.resolveMx(domain);
      if (mx.length > 0) return true;
    } catch (err) {
      const code = (err as NodeJS.ErrnoException).code;
      if (code !== "ENOTFOUND" && code !== "ENODATA") return true;
    }
    // No MX record: mail falls back to the domain's own address.
    try {
      return (await dns.resolve(domain)).length > 0;
    } catch (err) {
      const code = (err as NodeJS.ErrnoException).code;
      return code !== "ENOTFOUND" && code !== "ENODATA";
    }
  };
  return Promise.race([
    lookup(),
    new Promise<boolean>((resolve) => setTimeout(() => resolve(true), 2000)),
  ]);
}

/**
 * Sends one track call to Segment from the server. True when Segment
 * took it (or, in local development without a write key, when it was
 * logged instead); false when there's no key or Segment refused.
 */
export async function trackSegment(
  req: Request,
  event: string,
  properties: Record<string, unknown>,
  raw: Record<string, unknown>,
  /**
   * Optional browser context, passed by /api/forms/submit only when the
   * visitor's consent allows it: the Segment user ID of a signed-in
   * visitor, and the campaign/page/locale details Segment's browser
   * library would have added itself.
   */
  browser?: { userId?: string; context?: Record<string, unknown> }
): Promise<boolean> {
  const writeKey = process.env.NEXT_PUBLIC_SEGMENT_WRITE_KEY;
  if (!writeKey) {
    if (process.env.NODE_ENV === "development") {
      console.log(`${event} (no Segment write key set)`, properties);
      return true;
    }
    console.error("NEXT_PUBLIC_SEGMENT_WRITE_KEY is not set");
    return false;
  }

  // The browser's Segment anonymous ID ties this to the visitor's
  // earlier page views; without one, Segment still needs an ID.
  const anonymousId = str(raw.anonymousId, 100) || crypto.randomUUID();
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();

  try {
    const res = await fetch(SEGMENT_TRACK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Basic ${Buffer.from(`${writeKey}:`).toString(
          "base64"
        )}`,
      },
      body: JSON.stringify({
        event,
        anonymousId,
        ...(browser?.userId ? { userId: browser.userId } : {}),
        properties,
        context: {
          // The 12 Days routes fall back to the referer for the page URL.
          // /api/forms/submit passes `browser` and only includes page
          // details when the visitor's consent allows them, so the referer
          // (which carries the page's query string) is left out there.
          ...(browser
            ? {}
            : { page: { url: req.headers.get("referer") ?? undefined } }),
          ...(browser?.context ?? {}),
          ...(ip ? { ip } : {}),
          userAgent: req.headers.get("user-agent") ?? undefined,
        },
        timestamp: new Date().toISOString(),
      }),
    });
    if (!res.ok) {
      console.error("Segment track failed", res.status, await res.text());
      return false;
    }
  } catch (err) {
    console.error("Segment track failed", err);
    return false;
  }
  return true;
}

/**
 * Sends `event` to Segment and answers the form: 201 when it's sent,
 * 502 when it isn't (no write key, or Segment refused), so the form
 * says so rather than dropping it.
 */
export async function sendToSegment(
  req: Request,
  event: string,
  properties: Record<string, unknown>,
  raw: Record<string, unknown>
): Promise<NextResponse> {
  return (await trackSegment(req, event, properties, raw))
    ? NextResponse.json({ ok: true }, { status: 201 })
    : NextResponse.json({ error: "Couldn't send" }, { status: 502 });
}

/** The answer when the email's domain can't receive mail. */
export const BAD_DOMAIN =
  "That email domain doesn't take mail. Check for a typo?";

/** Slack's mrkdwn treats these three as control characters. */
function slackEscape(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/**
 * One line in the team's 12 Days Slack channel for each sign-up, entry
 * or registration. Call it inside `after()` so Slack never slows down or
 * fails a form.
 *
 * Set in Vercel (Production, Sensitive), never in the repo:
 * TWELVE_DAYS_SLACK_WEBHOOK_URL, a Slack incoming webhook for the
 * channel. Set it for Production only, so preview tests stay out of the
 * channel (add it to Preview briefly to test). Without it, nothing posts.
 */
export async function notifySlack(
  headline: string,
  details: Record<string, string>
): Promise<void> {
  const url = process.env.TWELVE_DAYS_SLACK_WEBHOOK_URL;
  if (!url) {
    if (process.env.NODE_ENV === "development") {
      console.log(`Slack (not sent): ${headline}`, details);
    }
    return;
  }
  const parts = Object.entries(details)
    .filter(([, value]) => value)
    .map(([key, value]) => `${key}: ${slackEscape(value)}`);
  const text = [headline, ...parts].join(" · ");
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    if (!res.ok) console.error("Slack notify failed", res.status);
  } catch (err) {
    console.error("Slack notify failed", err);
  }
}
