import { AnalyticsBrowser } from "@segment/analytics-next";
import { hasConsent } from "@/utils/consent";

const writeKey = process.env.NEXT_PUBLIC_SEGMENT_WRITE_KEY;

// In dev (or any environment) without a Segment write key, loading
// fetches the analytics CDN with an `undefined` write key and the CDN
// responds with "Cannot GET — Invalid path or write key provided",
// filling the console with noise. Without a key, expose a Proxy stub
// whose every method is a no-op returning a resolved promise. Same
// surface, silent.
const stubAnalytics = new Proxy(
  {},
  {
    get: () => () => Promise.resolve(null),
  }
) as unknown as AnalyticsBrowser;

/**
 * The site's Segment client. It's created unloaded: calls made before
 * `loadSegment()` (page, track, user) are queued and sent once it loads.
 * It only loads once the visitor allows Performance (see
 * components/Analytics.tsx and utils/consent.ts), so without consent
 * nothing is stored or sent. Form submissions don't depend on it; they
 * go through /api/forms/submit.
 */
export const analytics: AnalyticsBrowser = writeKey
  ? new AnalyticsBrowser()
  : stubAnalytics;

/**
 * Segment is categorized as Performance, but two of its destinations are
 * marketing tools (Customer.io email, Attio CRM). When the visitor hasn't
 * allowed Marketing, events are marked so Segment doesn't forward them
 * there. Keys must match the destination names Segment uses for these
 * destinations; verify in Segment (Event Delivery for each destination)
 * that a Performance-only visitor's events are filtered. Unknown keys are
 * ignored, so a few likely variants are listed.
 */
const MARKETING_DESTINATIONS: Record<string, false> = {
  "Customer.io": false,
  "Customer.io (Actions)": false,
  "Actions Customer.io": false,
  "Customer.io Data Pipelines": false,
  Attio: false,
  "Attio (Actions)": false,
  "Actions Attio": false,
};

let loaded = false;

/** Loads Segment. Call only after the visitor allows Performance. */
export function loadSegment() {
  if (!writeKey || loaded) return;
  loaded = true;
  analytics.addSourceMiddleware(({ payload, next }) => {
    if (!hasConsent("marketing")) {
      payload.obj.integrations = {
        ...(payload.obj.integrations ?? {}),
        ...MARKETING_DESTINATIONS,
      };
    }
    next(payload);
  });
  analytics.load(
    {
      writeKey,
      cdnURL: "https://analytics-cdn.inngest.com",
    },
    {
      integrations: {
        "Segment.io": {
          apiHost:
            process.env.NODE_ENV === "production"
              ? "analytics.inngest.com/v1"
              : null,
          protocol: "https",
        },
      },
    }
  );
  // Amplitude Web Experiment's Segment integration (see
  // components/AmplitudeWebExperiment.tsx) reads the standard
  // `window.analytics` global, which the npm client doesn't set.
  void analytics.then(([instance]) => {
    window.analytics = instance;
  });
}
