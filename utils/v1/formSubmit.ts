import { analytics } from "@/utils/segment";
import { hasConsent } from "@/utils/consent";
import {
  stripAttributionFromSearch,
  stripAttributionFromUrl,
} from "@/utils/v1/attributionParams";

/**
 * Sends a website form submission through /api/forms/submit, which
 * delivers the Inngest event (lead routing) and the Segment event from
 * the server. Works whatever the visitor chose in the cookie banner. The
 * visitor's IDs (anonymous and, if signed in, Segment user ID) and the
 * browser context Segment would normally add (page, locale, UTM campaign)
 * are only attached when consent allows it.
 *
 * Callers should likewise only include attribution (ref, first touch)
 * when `attributionAllowed()` is true.
 */

export interface FormSubmission {
  inngest: {
    name: string;
    data: Record<string, unknown>;
    user: { email: string; name?: string; [key: string]: unknown };
    v?: string;
  };
  segment?: { event: string; properties: Record<string, unknown> };
}

/** Attribution (ref, first-touch UTMs) is marketing data. */
export function attributionAllowed(): boolean {
  return hasConsent("marketing");
}

function inngestAnonymousId(): string | null {
  if (!hasConsent("performance") || typeof document === "undefined") {
    return null;
  }
  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith("inngest_anonymous_id="));
  return match ? decodeURIComponent(match.split("=")[1] ?? "") || null : null;
}

/**
 * The browser's Segment IDs: the anonymous ID, plus the user ID when the
 * visitor is signed in (the app sets it on the shared inngest.com
 * domain). Only with Performance consent, when Segment is loaded.
 */
async function segmentIds(): Promise<{
  anonymousId: string | null;
  userId: string | null;
}> {
  if (!hasConsent("performance")) return { anonymousId: null, userId: null };
  try {
    const user = await Promise.race([
      analytics.user(),
      new Promise<null>((resolve) => setTimeout(() => resolve(null), 1500)),
    ]);
    return {
      anonymousId: user?.anonymousId() ?? null,
      userId: user?.id() ?? null,
    };
  } catch {
    return { anonymousId: null, userId: null };
  }
}

const CAMPAIGN_PARAMS: Record<string, string> = {
  utm_source: "source",
  utm_medium: "medium",
  utm_campaign: "name",
  utm_term: "term",
  utm_content: "content",
};

/**
 * Page URL, query string and referrer for the event context. Without
 * Marketing consent they lose their attribution parameters (UTMs, `ref`,
 * ad click IDs), which would otherwise carry the campaign details the
 * Marketing check below withholds.
 */
function pageLocation(marketing: boolean): {
  url: string;
  search: string;
  referrer: string;
} {
  const { href, search } = window.location;
  const { referrer } = document;
  if (marketing) return { url: href, search, referrer };
  return {
    url: stripAttributionFromUrl(href),
    search: stripAttributionFromSearch(search),
    referrer: stripAttributionFromUrl(referrer),
  };
}

/**
 * The context Segment's browser library adds on its own, rebuilt here
 * because the event is now sent from the server: page details and
 * locale with Performance consent, UTM campaign details with Marketing.
 */
function browserContext(): Record<string, unknown> | undefined {
  if (typeof window === "undefined" || !hasConsent("performance")) {
    return undefined;
  }
  const marketing = hasConsent("marketing");
  const { url, search, referrer } = pageLocation(marketing);
  const context: Record<string, unknown> = {
    page: {
      path: window.location.pathname,
      referrer,
      search,
      title: document.title,
      url,
    },
    locale: navigator.language,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  };
  if (marketing) {
    const params = new URLSearchParams(window.location.search);
    const campaign: Record<string, string> = {};
    for (const [param, key] of Object.entries(CAMPAIGN_PARAMS)) {
      const value = params.get(param);
      if (value) campaign[key] = value;
    }
    if (Object.keys(campaign).length) context.campaign = campaign;
  }
  return context;
}

const INNGEST_UTM_KEYS = [
  "utm_source",
  "utm_campaign",
  "utm_content",
  "utm_medium",
  "utm_term",
] as const;

/**
 * The `data.context` object the browser Inngest tracker used to add to
 * every event (public/inngest-sdk.js). Downstream functions read it (the
 * "Sales: Contact form" function reads `context.referrer`), so it is
 * always sent, as `{}` at least: page details with Performance consent
 * (without attribution parameters unless Marketing is allowed too), UTM
 * params with Marketing consent.
 */
function inngestContext(): Record<string, unknown> {
  const context: Record<string, unknown> = {};
  if (typeof window === "undefined") return context;
  const marketing = hasConsent("marketing");
  if (hasConsent("performance")) {
    const { url, search, referrer } = pageLocation(marketing);
    Object.assign(context, {
      path: window.location.pathname,
      url,
      title: document.title,
      search,
      referrer,
      user_agent: navigator.userAgent,
    });
  }
  if (marketing) {
    const params = new URLSearchParams(window.location.search);
    for (const key of INNGEST_UTM_KEYS) {
      context[key] = params.get(key);
    }
  }
  return context;
}

/** True when the submission was delivered. Never throws. */
export async function submitForm(submission: FormSubmission): Promise<boolean> {
  const { anonymousId, userId } = await segmentIds();
  const inngestAnon = inngestAnonymousId();
  const context = browserContext();
  const body = {
    ...submission,
    inngest: {
      ...submission.inngest,
      data: {
        context: inngestContext(),
        ...submission.inngest.data,
      },
      user: {
        ...submission.inngest.user,
        ...(inngestAnon ? { anonymous_id: inngestAnon } : {}),
      },
    },
    ...(anonymousId ? { anonymousId } : {}),
    ...(userId ? { userId } : {}),
    ...(context ? { context } : {}),
  };
  try {
    const res = await fetch("/api/forms/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    return res.ok;
  } catch {
    return false;
  }
}
