import { NextResponse } from "next/server";
import { trackSegment } from "@/app/api/12-days/shared";

/** How long a form submission waits for Segment before answering. */
const SEGMENT_DEADLINE_MS = 3000;

export const runtime = "nodejs";

/**
 * Delivers website form submissions (contact sales, YC, Startup Program,
 * content download) from the server: the Inngest event that routes the
 * lead, plus the Segment event the Customer.io and Attio mappings use.
 *
 * These used to be sent by the browser's Inngest tracker and Segment
 * scripts. Those now only load with consent (utils/consent.ts), so the
 * forms post here instead and a submission is delivered whatever the
 * visitor chose in the cookie banner. The browser only includes
 * attribution (ref, first touch, anonymous IDs) when consent allows it.
 */

const INNGEST_EVENTS = new Set([
  "contact.form.sent",
  "website/yc-deal.submitted",
  "website/content.downloaded",
  "website/startup-program.submitted",
]);
const SEGMENT_EVENTS = new Set([
  "Contact Sales Form Submitted",
  "Content Download Form Submitted",
  "Form Submitted",
]);
const MAX_BODY_CHARS = 20_000;

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function strings(
  value: unknown,
  keys: readonly string[]
): Record<string, string> | undefined {
  if (!isRecord(value)) return undefined;
  const out: Record<string, string> = {};
  for (const key of keys) {
    const v = value[key];
    if (typeof v === "string" && v) out[key] = v.slice(0, 1000);
  }
  return Object.keys(out).length ? out : undefined;
}

/**
 * The Segment context fields the browser may pass (only when consent
 * allows; see utils/v1/formSubmit.ts). Anything else is dropped.
 */
function browserContext(value: unknown): Record<string, unknown> | undefined {
  if (!isRecord(value)) return undefined;
  const campaign = strings(value.campaign, [
    "source",
    "medium",
    "name",
    "term",
    "content",
  ]);
  const page = strings(value.page, ["path", "referrer", "search", "title", "url"]);
  const extra = strings(value, ["locale", "timezone"]);
  const out: Record<string, unknown> = {
    ...(campaign ? { campaign } : {}),
    ...(page ? { page } : {}),
    ...(extra ?? {}),
  };
  return Object.keys(out).length ? out : undefined;
}

async function sendInngestEvent(event: {
  name: string;
  data: Record<string, unknown>;
  user: Record<string, unknown>;
  v?: string;
}): Promise<boolean> {
  const key = process.env.NEXT_PUBLIC_INNGEST_KEY;
  if (!key) {
    if (process.env.NODE_ENV === "development") {
      console.log(`${event.name} (no Inngest key set)`, event);
      return true;
    }
    console.error("NEXT_PUBLIC_INNGEST_KEY is not set");
    return false;
  }
  try {
    const res = await fetch(`https://inn.gs/e/${key}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...event, ts: Date.now() }),
    });
    if (!res.ok) {
      console.error("Inngest event failed", res.status, await res.text());
      return false;
    }
    return true;
  } catch (err) {
    console.error("Inngest event failed", err);
    return false;
  }
}

export async function POST(req: Request) {
  const text = await req.text();
  if (text.length > MAX_BODY_CHARS) {
    return NextResponse.json({ error: "Too large" }, { status: 413 });
  }
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  if (!isRecord(body) || !isRecord(body.inngest)) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const { name, data, user, v } = body.inngest;
  if (
    typeof name !== "string" ||
    !INNGEST_EVENTS.has(name) ||
    !isRecord(data) ||
    !isRecord(user) ||
    typeof user.email !== "string" ||
    (v !== undefined && typeof v !== "string")
  ) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const delivered = await sendInngestEvent({
    name,
    data,
    user,
    v: typeof v === "string" ? v : undefined,
  });

  // Segment is best-effort: the Inngest event is what routes the lead.
  const segment = body.segment;
  if (
    isRecord(segment) &&
    typeof segment.event === "string" &&
    SEGMENT_EVENTS.has(segment.event) &&
    isRecord(segment.properties)
  ) {
    // Don't let a slow Segment hold up a lead Inngest already has.
    await Promise.race([
      trackSegment(
        req,
        segment.event,
        segment.properties,
        { anonymousId: body.anonymousId },
        {
          userId:
            typeof body.userId === "string"
              ? body.userId.slice(0, 200)
              : undefined,
          context: browserContext(body.context),
        }
      ),
      new Promise((resolve) => setTimeout(resolve, SEGMENT_DEADLINE_MS)),
    ]);
  }

  return delivered
    ? NextResponse.json({ ok: true }, { status: 201 })
    : NextResponse.json({ error: "Couldn't send" }, { status: 502 });
}
