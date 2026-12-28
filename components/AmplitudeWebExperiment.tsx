// Amplitude Web Experiment: A/B tests built in Amplitude's visual editor
// (Experiment > Create Experiment > Web Experiment), with no deploy per test.
//
// Rendered at the top of <head> as a synchronous script so variants apply
// before the page paints (no flicker). Don't move it into GTM or make it
// async: Amplitude's docs warn that loading it asynchronously causes flicker.
//
// Consent: the script starts as "pending", so it applies variants but keeps
// its storage and impression events in memory until utils/consent.ts tells it
// the visitor allowed Performance (granted) or declined it (denied).
//
// Impressions go to Amplitude through Segment (`?integration=segment`), which
// reads `window.analytics`; utils/segment.ts sets that once Segment loads.
//
// Renders nothing until NEXT_PUBLIC_AMPLITUDE_WEB_EXPERIMENT_API_KEY is set
// (the API key of the "Inngest" Amplitude project), so previews and forks
// without it are unaffected.
const apiKey = process.env.NEXT_PUBLIC_AMPLITUDE_WEB_EXPERIMENT_API_KEY;

export default function AmplitudeWebExperiment() {
  if (!apiKey) return null;
  return (
    <>
      <script
        id="amplitude-web-experiment-config"
        dangerouslySetInnerHTML={{
          __html: `window.experimentConfig={consentOptions:{consentRequired:true}};`,
        }}
      />
      {/* eslint-disable-next-line @next/next/no-sync-scripts */}
      <script
        src={`https://cdn.amplitude.com/script/${apiKey}.experiment.js?integration=segment`}
      />
    </>
  );
}
