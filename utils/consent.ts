import { useEffect, useSyncExternalStore } from "react";

/**
 * Consent for the site's own tracking (scripts that are in this codebase,
 * not in Google Tag Manager): Segment, the Inngest website tracker, the
 * `inngest_anonymous_id` / `inngest_first_touch` cookies, and FullStory.
 *
 * DataGrail (loaded through GTM) is the source of truth. Its
 * `initial_preference_callback` fires on page load with the visitor's
 * saved choice, or with their region's defaults if they haven't chosen
 * yet (opt-out regions: everything on; GDPR-style opt-in regions: only
 * Essential). `preference_callback` fires when they change it.
 *
 * Fallback: if DataGrail hasn't answered after FALLBACK_AFTER_MS (usually
 * because an ad blocker stopped GTM or DataGrail), we look up the visitor's
 * country and treat opt-out regions as allowed, matching DataGrail's own
 * defaults there. Visitors in opt-out regions who send Global Privacy
 * Control or Do Not Track get everything except Marketing, matching the
 * GPC/DNT setting on DataGrail's US policies. Opt-in regions, visitors with
 * a saved DataGrail choice, and unknown locations stay off.
 *
 * Browser signals: on a first visit with GPC or DNT, DataGrail's page-load
 * callback reports the policy defaults (Marketing on) and then sends a second
 * callback with action "GPC"/"DNT" that turns Marketing off. We turn Marketing
 * off from the start in that case, so nothing gated on Marketing runs for a
 * moment first, and we never reload for a signal-driven change.
 */

export type ConsentCategory = "functional" | "performance" | "marketing";
type ConsentState = Record<ConsentCategory, boolean>;

const NONE: ConsentState = {
  functional: false,
  performance: false,
  marketing: false,
};
const ALL: ConsentState = {
  functional: true,
  performance: true,
  marketing: true,
};
/** What DataGrail's US policies allow when a GPC or DNT signal is present. */
const GPC: ConsentState = { ...ALL, marketing: false };

const DATAGRAIL_CATEGORIES: Record<string, ConsentCategory> = {
  "dg-category-functional": "functional",
  "dg-category-performance": "performance",
  "dg-category-marketing": "marketing",
};

const FALLBACK_AFTER_MS = 3000;

/**
 * Regions where tracking needs opt-in consent. Keep in sync with the
 * DataGrail policies set to opt-in: GDPR (EEA), UK-GDPR, LGPD (Brazil),
 * PIPL (China), PIPEDA (Canada) and Quebec 64. Switzerland is included to
 * be safe.
 */
const OPT_IN_COUNTRIES = new Set([
  // EU
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR",
  "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK",
  "SI", "ES", "SE",
  // Rest of the EEA, UK, Switzerland
  "IS", "LI", "NO", "GB", "CH",
  // Brazil, China, Canada
  "BR", "CN", "CA",
]);
/** `${country}-${subdivision}` for opt-in subdivisions of otherwise opt-out countries. */
const OPT_IN_SUBDIVISIONS = new Set(["CA-QC"]);

let state: ConsentState | null = null;
let fromDataGrail = false;
let started = false;
/**
 * Whether DataGrail's answer reflects something the visitor (or their
 * browser's privacy signal) actually chose, not just their region's policy
 * defaults on a first visit. See syncWebExperiment().
 */
let visitorChose = false;
const listeners = new Set<() => void>();

const CATEGORIES: ConsentCategory[] = ["functional", "performance", "marketing"];

/**
 * How long to wait before reloading after a withdrawal, so DataGrail has
 * saved the new choice before the page loads again.
 */
const WITHDRAWAL_RELOAD_DELAY_MS = 250;

function setState(
  next: ConsentState,
  source: "datagrail" | "fallback",
  fromBrowserSignal = false
) {
  // DataGrail always wins; the fallback only fills in when nothing has
  // answered yet.
  if (source === "fallback" && (fromDataGrail || state)) return;
  const previous = state;
  const previousFromDataGrail = fromDataGrail;
  if (source === "datagrail") fromDataGrail = true;
  state = next;
  listeners.forEach((listener) => listener());
  syncWebExperiment(next, source);

  // Scripts that already loaded (Segment, FullStory, ad pixels) can't be
  // unloaded, and we block DataGrail's own reload so accepting doesn't cost
  // the visit's referrer. So when the visitor turns off a category they'd
  // allowed, reload: the page comes back with only what they now allow.
  // Only for a change DataGrail reports after an earlier DataGrail answer,
  // so a late DataGrail answer that overrides the fallback can't loop.
  // Not for a change DataGrail makes because of a GPC/DNT signal: the visitor
  // didn't choose anything, and reloading there made the browser-signal notice
  // disappear (DataGrail QA, Dec 2026).
  const withdrew =
    source === "datagrail" &&
    !fromBrowserSignal &&
    previousFromDataGrail &&
    previous !== null &&
    CATEGORIES.some((category) => previous[category] && !next[category]);
  if (withdrew) {
    window.setTimeout(
      () => window.location.reload(),
      WITHDRAWAL_RELOAD_DELAY_MS
    );
  }
}

/**
 * Amplitude Web Experiment (components/AmplitudeWebExperiment.tsx) loads
 * with consent "pending": it applies variants but keeps its storage and
 * impressions in memory. It's analytics, so it follows Performance, like
 * Segment. Grant as soon as Performance is allowed. Deny only when the
 * visitor actually declined: on a first visit in an opt-in region, DataGrail's
 * page-load answer is the policy default (Performance off), not a refusal.
 * Denying then would erase the impressions buffered for this page, so a
 * visitor who accepts the banner a moment later would lose them. Until they
 * choose, it stays pending, which stores and sends nothing. The location
 * fallback never denies either.
 */
function syncWebExperiment(
  next: ConsentState,
  source: "datagrail" | "fallback"
) {
  const webExperiment = window.webExperiment;
  if (!webExperiment?.setConsentStatus) return;
  if (next.performance) {
    webExperiment.setConsentStatus("granted");
  } else if (source === "datagrail" && visitorChose) {
    webExperiment.setConsentStatus("denied");
  }
}

function fromPreferences(
  preferences: DataGrailPreferences | undefined
): ConsentState | null {
  const options = preferences?.consentPreferences?.cookieOptions;
  if (!Array.isArray(options)) return null;
  const next = { ...NONE };
  for (const option of options) {
    const category = DATAGRAIL_CATEGORIES[option.gtm_key];
    if (category) next[category] = option.isEnabled === true;
  }
  return next;
}

// DataGrail names this cookie `datagrail_consent_preferences_s` when
// Subdomain Sharing is on (shared across inngest.com subdomains), and
// `datagrail_consent_preferences` when it's off.
function hasSavedDataGrailChoice(): boolean {
  return document.cookie
    .split("; ")
    .some(
      (cookie) =>
        cookie.startsWith("datagrail_consent_preferences=") ||
        cookie.startsWith("datagrail_consent_preferences_s=")
    );
}

/** Whether the browser sends Global Privacy Control or Do Not Track. */
function sendsPrivacySignal(): boolean {
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  return nav.globalPrivacyControl === true || nav.doNotTrack === "1";
}

/** Whether DataGrail sent these preferences because of a GPC/DNT signal. */
function isBrowserSignalAction(preferences: DataGrailPreferences): boolean {
  const action = preferences?.action?.toLowerCase();
  return action === "gpc" || action === "dnt";
}

async function applyFallback() {
  if (fromDataGrail || state) return;
  // A saved choice means "respect what they said": keep waiting for
  // DataGrail rather than guessing.
  if (hasSavedDataGrailChoice()) return;
  try {
    const res = await fetch("/api/consent-region", { cache: "no-store" });
    if (!res.ok) return;
    const { country, region } = (await res.json()) as {
      country?: string;
      region?: string;
    };
    if (!country) return; // unknown location: stay off
    const optIn =
      OPT_IN_COUNTRIES.has(country) ||
      OPT_IN_SUBDIVISIONS.has(`${country}-${region ?? ""}`);
    if (optIn) return;
    setState(sendsPrivacySignal() ? { ...GPC } : { ...ALL }, "fallback");
  } catch {
    // Network error: stay off.
  }
}

/** Registers the DataGrail callbacks and the fallback timer, once. */
export function startConsent() {
  if (typeof window === "undefined" || started) return;
  started = true;
  const handleInitial = (preferences: DataGrailPreferences) => {
    const next = fromPreferences(preferences);
    if (!next) return;
    // First visit with GPC/DNT: DataGrail reports the policy defaults here and
    // applies the signal right after. Apply it now so Marketing never starts on.
    const policyDefaults =
      preferences?.action === "page_load" &&
      preferences?.consentPreferences?.isCustomised !== true;
    if (policyDefaults && sendsPrivacySignal()) next.marketing = false;
    if (!policyDefaults) visitorChose = true;
    setState(next, "datagrail");
  };
  const handleUpdate = (preferences: DataGrailPreferences) => {
    const next = fromPreferences(preferences);
    if (!next) return;
    visitorChose = true;
    setState(next, "datagrail", isBrowserSignalAction(preferences));
  };
  window.dgEvent = window.dgEvent || [];
  window.dgEvent.push({
    event: "initial_preference_callback",
    params: handleInitial,
  });
  window.dgEvent.push({ event: "preference_callback", params: handleUpdate });
  window.setTimeout(() => void applyFallback(), FALLBACK_AFTER_MS);
}

/** Whether the visitor currently allows `category`. False until known. */
export function hasConsent(category: ConsentCategory): boolean {
  return state?.[category] === true;
}

/**
 * Runs `run` once, as soon as `category` is allowed (immediately if it
 * already is). Returns a function that cancels a pending run.
 */
export function whenConsented(
  category: ConsentCategory,
  run: () => void
): () => void {
  if (typeof window === "undefined") return () => {};
  startConsent();
  if (hasConsent(category)) {
    run();
    return () => {};
  }
  const listener = () => {
    if (!hasConsent(category)) return;
    listeners.delete(listener);
    run();
  };
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** React hook: true once the visitor allows `category`. */
export function useConsent(category: ConsentCategory): boolean {
  useEffect(() => startConsent(), []);
  return useSyncExternalStore(
    subscribe,
    () => hasConsent(category),
    () => false
  );
}
