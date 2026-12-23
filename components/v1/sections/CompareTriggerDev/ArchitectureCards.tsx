import Logo from "@/components/v1/Logo";

const PATHS = [
  {
    eyebrow: "Inngest",
    title: "Your app, your host",
    body: "Inngest calls the function in the app you already deploy. Secrets, region, and dependencies stay there.",
    steps: [
      { label: "Your app", detail: "localhost or your cloud" },
      { label: "Inngest", detail: "orchestrates each step" },
    ],
    accent: true,
  },
  {
    eyebrow: "Inngest, early access",
    title: "Same app, Inngest compute",
    body: "Deploy that app with inngest deploy. Inngest runs the image. The app has no public URL.",
    steps: [
      { label: "inngest deploy", detail: "same function code" },
      { label: "Inngest compute", detail: "runs the image" },
    ],
    accent: true,
  },
  {
    eyebrow: "Trigger.dev",
    title: "Their machines",
    body: "Tasks deploy to Trigger.dev machines by default. Self-hosting is a separate path.",
    steps: [
      { label: "Task code", detail: "packaged by their CLI" },
      { label: "Trigger.dev", detail: "runs it on their machines" },
    ],
    accent: false,
  },
] as const;

export default function ArchitectureCards() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      {PATHS.map((path) => (
        <article
          key={path.title}
          className="flex flex-col gap-6 border-2 border-v1-frost p-6 sm:p-8"
        >
          <div className="flex flex-col gap-3">
            <p
              className={`font-v1Label text-[13px] uppercase tracking-[0.04em] ${
                path.accent ? "text-v1-accent-green" : "text-v1-frost/55"
              }`}
            >
              {path.eyebrow}
            </p>
            <h3 className="text-v1-heading-sm flex min-h-[2.4em] items-start gap-2 text-v1-frost">
              <span className="mt-[0.2em] inline-flex w-[22px] shrink-0 justify-center">
                {path.accent ? (
                  <Logo
                    logomarkOnly
                    width={22}
                    className="text-v1-accent-green"
                  />
                ) : null}
              </span>
              {path.title}
            </h3>
          </div>
          <ol className="flex flex-col gap-3">
            {path.steps.map((step, i) => (
              <li key={step.label} className="flex flex-col gap-3">
                <div className="flex items-center gap-3 rounded-md border border-v1-frost/25 px-4 py-3">
                  {path.accent && i === 1 ? (
                    <Logo
                      logomarkOnly
                      width={18}
                      className="text-v1-accent-green"
                    />
                  ) : null}
                  <div className="min-w-0">
                    <p className="font-mono text-[13px] text-v1-frost">
                      {step.label}
                    </p>
                    <p className="text-v1-body-sm text-v1-frost/55">
                      {step.detail}
                    </p>
                  </div>
                </div>
                {i < path.steps.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="pl-4 font-mono text-[13px] text-v1-frost/40"
                  >
                    ↓
                  </span>
                ) : null}
              </li>
            ))}
          </ol>
          <p className="text-v1-body-md mt-auto text-v1-frost/75">
            {path.body}
          </p>
        </article>
      ))}
    </div>
  );
}
