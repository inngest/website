import { type ReactNode } from "react";
import { SIGN_UP_URL } from "@/components/v1/nav-config";
import { appendRef } from "@/utils/v1/ref";
import { REVIEW_TIME_LABEL } from "./program";

// Sign up first, then apply: approved startups need an account anyway,
// and anyone who signs up starts building on the Free plan while their
// application is reviewed. Shown as a light left-to-right flow right above
// the form, where the sign-up-first instruction matters.
const STEPS: { title: string; body: ReactNode }[] = [
  {
    title: "Create a free account",
    body: (
      <>
        It&apos;s free and takes a couple of minutes.{" "}
        <a
          href={appendRef(SIGN_UP_URL, "startups-apply")}
          target="_blank"
          rel="noopener noreferrer"
          className="whitespace-nowrap text-v1-accent-salmon underline hover:text-v1-accent-salmon-light"
        >
          Sign up free &rarr;
        </a>
      </>
    ),
  },
  {
    title: "Apply",
    body: (
      <>
        Use your Inngest account email in the form below. We&apos;ll reply
        within {REVIEW_TIME_LABEL}.
      </>
    ),
  },
  {
    title: "Upgrade at 50% off",
    body: (
      <>
        Once approved, add a card and we&apos;ll apply your discount. Then
        upgrade to Pro.
      </>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section
      aria-labelledby="startups-how-heading"
      className="mt-16 lg:mt-20 lg:px-[70px]"
    >
      <h2
        id="startups-how-heading"
        className="text-v1-heading-sm text-v1-frost"
      >
        Start free
      </h2>
      <ol className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6">
        {STEPS.map((step, i) => (
          <li key={step.title} className="relative flex gap-4 sm:flex-col">
            {/* Connector to the next step: down the left on mobile, across
                to the next node on sm+. */}
            {i < STEPS.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute left-[17px] top-10 h-[calc(100%-8px)] w-px bg-v1-steel/50 sm:-right-6 sm:left-12 sm:top-[17px] sm:h-px sm:w-auto"
              />
            )}
            <span className="relative z-10 flex size-9 shrink-0 items-center justify-center rounded-full border border-v1-accent-salmon bg-v1-canvasBase font-v1Mono text-[13px] text-v1-accent-salmon">
              {i + 1}
            </span>
            <div className="flex flex-col gap-2 sm:pr-6">
              <h3 className="text-v1-body-md text-v1-frost">{step.title}</h3>
              <p className="text-v1-body-sm-loose text-v1-frost/80">
                {step.body}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
