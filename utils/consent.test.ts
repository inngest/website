import { describe, it } from "node:test";
import assert from "node:assert/strict";

/**
 * Regression tests for the DataGrail callback handling in utils/consent.ts.
 * Each test loads a fresh copy of the module (it keeps state at module level)
 * against fake browser globals, then replays the callbacks DataGrail sends.
 */

type Prefs = {
  action?: string;
  consentPreferences?: {
    isCustomised?: boolean;
    cookieOptions?: { gtm_key: string; isEnabled: boolean }[];
  };
};

const WITHDRAWAL_RELOAD_DELAY_MS = 250;

function prefs(
  action: string,
  marketing: boolean,
  isCustomised = action !== "page_load"
): Prefs {
  return {
    action,
    consentPreferences: {
      isCustomised,
      cookieOptions: [
        { gtm_key: "dg-category-essential", isEnabled: true },
        { gtm_key: "dg-category-functional", isEnabled: true },
        { gtm_key: "dg-category-performance", isEnabled: true },
        { gtm_key: "dg-category-marketing", isEnabled: marketing },
      ],
    },
  };
}

let loads = 0;

async function setup(signal: { gpc?: boolean; dnt?: boolean } = {}) {
  const timers: { fn: () => void; ms: number }[] = [];
  let reloads = 0;
  const g = globalThis as any;
  g.window = {
    dgEvent: [] as { event: string; params: (p: Prefs) => void }[],
    setTimeout: (fn: () => void, ms: number) => {
      timers.push({ fn, ms });
      return timers.length;
    },
    location: { reload: () => reloads++ },
  };
  Object.defineProperty(globalThis, "navigator", {
    value: {
      globalPrivacyControl: signal.gpc === true,
      doNotTrack: signal.dnt ? "1" : null,
    },
    configurable: true,
    writable: true,
  });
  g.document = { cookie: "" };
  // The fallback must never be what decides these tests.
  g.fetch = async () => ({ ok: false });

  const consent = await import(`./consent.ts?load=${++loads}`);
  let marketingAllowed = false;
  consent.whenConsented("marketing", () => {
    marketingAllowed = true;
  });

  const fire = (event: string, p: Prefs) => {
    for (const entry of g.window.dgEvent) {
      if (entry.event === event) entry.params(p);
    }
  };

  return {
    consent,
    initial: (p: Prefs) => fire("initial_preference_callback", p),
    update: (p: Prefs) => fire("preference_callback", p),
    marketingAllowed: () => marketingAllowed,
    /** Runs any scheduled reload and returns how many reloads happened. */
    reloads: () => {
      timers
        .filter((t) => t.ms === WITHDRAWAL_RELOAD_DELAY_MS)
        .forEach((t) => t.fn());
      return reloads;
    },
  };
}

describe("consent: browser privacy signals", () => {
  for (const [name, signal, action] of [
    ["GPC", { gpc: true }, "GPC"],
    ["DNT", { dnt: true }, "DNT"],
    ["GPC (lowercase action)", { gpc: true }, "gpc"],
  ] as const) {
    it(`${name}: Marketing never allowed and no reload on a first visit`, async () => {
      const t = await setup(signal);
      // DataGrail reports the policy defaults (Marketing on), then applies the signal.
      t.initial(prefs("page_load", true, false));
      t.update(prefs(action, false));
      assert.equal(t.marketingAllowed(), false);
      assert.equal(t.consent.hasConsent("marketing"), false);
      assert.equal(t.consent.hasConsent("performance"), true);
      assert.equal(t.reloads(), 0);
    });
  }

  it("no reload when the signal update comes without our early override", async () => {
    // Browser sends GPC but DataGrail's page-load answer already has Marketing on
    // from a saved choice; DataGrail then applies GPC on top of it.
    const t = await setup({ gpc: true });
    t.initial(prefs("page_load", true, true));
    t.update(prefs("GPC", false));
    assert.equal(t.consent.hasConsent("marketing"), false);
    assert.equal(t.reloads(), 0);
  });

  it("a saved custom choice is kept as is, even with GPC on", async () => {
    const t = await setup({ gpc: true });
    t.initial(prefs("page_load", true, true));
    assert.equal(t.consent.hasConsent("marketing"), true);
    assert.equal(t.marketingAllowed(), true);
  });
});

describe("consent: visitor choices", () => {
  it("withdrawing Marketing in the banner still reloads", async () => {
    const t = await setup();
    t.initial(prefs("page_load", true, false));
    assert.equal(t.consent.hasConsent("marketing"), true);
    t.update(prefs("custom", false));
    assert.equal(t.consent.hasConsent("marketing"), false);
    assert.equal(t.reloads(), 1);
  });

  it("essential_only after opt-out defaults reloads", async () => {
    const t = await setup();
    t.initial(prefs("page_load", true, false));
    t.update(prefs("essential_only", false));
    assert.equal(t.reloads(), 1);
  });

  it("granting Marketing does not reload", async () => {
    const t = await setup();
    t.initial(prefs("page_load", false, false));
    t.update(prefs("accept_all", true));
    assert.equal(t.marketingAllowed(), true);
    assert.equal(t.reloads(), 0);
  });

  it("no signal: policy defaults apply as reported", async () => {
    const t = await setup();
    t.initial(prefs("page_load", true, false));
    assert.equal(t.consent.hasConsent("marketing"), true);
  });
});
