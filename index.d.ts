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
      cookieOptions?: { gtm_key: string; isEnabled: boolean }[];
    };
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
  }
}

declare module "deterministic-split";
