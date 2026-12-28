export {};

/**
 * The parts of DataGrail Consent's browser API we call. consent.js (loaded
 * through GTM) defines `window.DG_BANNER_API`; it's absent when GTM or the
 * DataGrail tag isn't on the page.
 */
interface DataGrailBannerApi {
  /** Opens a specific banner layer by its Layer ID. */
  showLayer?: (layerId: string) => void;
  /** Opens the banner's first layer based on the visitor's policy. */
  showConsentBanner?: () => void;
}

declare global {
  /** What DataGrail's preference callbacks receive (see utils/consent.ts). */
  type DataGrailPreferences = {
    consentPreferences?: {
      /** False until the visitor makes a choice in the banner. */
      isCustomised?: boolean;
      cookieOptions?: { gtm_key: string; isEnabled: boolean }[];
    };
    /**
     * What produced these preferences: "page_load" on load, the banner's
     * "accept_all" / "essential_only" / "custom", or "GPC" / "DNT" when
     * DataGrail applies a browser privacy signal.
     */
    action?: string;
  };

  interface Window {
    DG_BANNER_API?: DataGrailBannerApi;
    /** DataGrail's callback queue; see utils/consent.ts. */
    dgEvent?: {
      event: "initial_preference_callback" | "preference_callback";
      params: (preferences: DataGrailPreferences) => void;
    }[];
    Inngest: any;
    _inngestQueue: { [key: string]: any }[];
    dataLayer: any[]; // Google Tag Manager
    /** Segment, set once it loads (utils/segment.ts). */
    analytics?: import("@segment/analytics-next").Analytics;
    /** Amplitude Web Experiment (components/AmplitudeWebExperiment.tsx). */
    webExperiment?: {
      setConsentStatus?: (status: "granted" | "denied") => void;
    };
  }
}

declare module "deterministic-split";
