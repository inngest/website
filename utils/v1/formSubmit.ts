import { analytics } from "@/utils/segment";
import { hasConsent } from "@/utils/consent";

/**
 * Sends a website form submission through /api/forms/submit, which
 * delivers the Inngest event (lead routing) and the Segment event from
 * the server. Works whatever the visitor chose in the cookie banner; the
 * visitor's anonymous IDs are only attached when consent allows it.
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

async function segmentAnonymousId(): Promise<string | null> {
  if (!hasConsent("performance")) return null;
  try {
    const user = await Promise.race([
      analytics.user(),
      new Promise<null>((resolve) => setTimeout(() => resolve(null), 1500)),
    ]);
    return user?.anonymousId() ?? null;
  } catch {
    return null;
  }
}

/** True when the submission was delivered. Never throws. */
export async function submitForm(submission: FormSubmission): Promise<boolean> {
  const anonymousId = await segmentAnonymousId();
  const inngestAnon = inngestAnonymousId();
  const body = {
    ...submission,
    inngest: {
      ...submission.inngest,
      user: {
        ...submission.inngest.user,
        ...(inngestAnon ? { anonymous_id: inngestAnon } : {}),
      },
    },
    ...(anonymousId ? { anonymousId } : {}),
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
