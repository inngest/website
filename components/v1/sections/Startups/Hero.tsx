import Image from "next/image";
import ButtonLink from "@/components/v1/ButtonLink";
import { refLinkProps } from "@/utils/v1/ref";
import LogoStrip from "@/components/v1/sections/Home/LogoStrip";
import FormTestimonial from "@/components/v1/sections/shared/FormTestimonial";
import {
  FEATURES,
  PLAN_NAMES,
  getPlan,
} from "@/components/v1/sections/Pricing/plans";
import HowItWorks from "./HowItWorks";
import StartupForm from "./StartupForm";
import { PROGRAM_RULES } from "./program";

const linkClassName = "underline hover:text-v1-frost/80";

/** 1_000_000 → "1M", 100 → "100". */
function compact(n: number | string): string {
  if (typeof n !== "number") return n;
  if (n >= 1_000_000) return `${n / 1_000_000}M`;
  if (n >= 1_000) return `${n / 1_000}K`;
  return String(n);
}

// Headline offer, with Pro's included limits from the same plan data as
// /pricing so the page can't drift from the plan.
const pro = getPlan(PLAN_NAMES.pro).cost;
// Pro's max run length, from the pricing comparison table ("90 days").
const runLengthCell = FEATURES.find((f) => f.name === "Maximum run length")
  ?.plans[PLAN_NAMES.pro];
const runLengthText =
  typeof runLengthCell === "string"
    ? runLengthCell
    : runLengthCell && typeof runLengthCell === "object"
      ? runLengthCell.value
      : null;
// "90 days" → "90-day", to read as "90-day max run length".
const PRO_RUN_LENGTH = runLengthText?.replace(/^(\d+)\s+days?$/i, "$1-day") ?? null;

const OFFER = [
  "50% off Pro for 12 months",
  `${compact(pro.includedRuns)} executions a month`,
  `${compact(pro.includedConcurrency)} concurrent steps`,
];

// Hero: label, H1, intro and CTA on the left; the offer on the right (like
// braintrust.dev/startups). Then the logo strip, the steps as a flow right
// above the form, and the form with the criteria and one quote beside it.
export default function Hero() {
  return (
    <section
      aria-labelledby="startups-hero-heading"
      className="mx-auto w-full max-w-[1440px] px-6 pb-20 pt-[88px] text-v1-frost sm:px-9 sm:pb-[100px] sm:pt-[104px] lg:px-0 lg:pb-[10px] lg:pt-[144px]"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:px-[70px]">
        <div className="flex flex-col items-start gap-6">
          <p className="text-v1-eyebrow uppercase text-v1-accent-salmon">
            Startup Program
          </p>
          <h1
            id="startups-hero-heading"
            className="font-v1Display uppercase leading-[1.1] tracking-[-0.01em] text-v1-frost [font-size:clamp(2.5rem,6vw,4.5rem)]"
          >
            Durable from day one.
          </h1>
          <p className="text-v1-body-lg-loose max-w-[560px] text-v1-frost">
            Ship reliable workflows and agents without building the
            infrastructure underneath. Bootstrapped or venture-backed, the
            offer is the same.
          </p>
          <ButtonLink href="#apply" variant="accent" size="md">
            Apply now
          </ButtonLink>
        </div>

        <div className="flex flex-col gap-6 lg:border-l lg:border-v1-steel/35 lg:pl-12">
          <ul className="flex flex-col gap-3">
            {OFFER.map((item) => (
              <li
                key={item}
                className="flex items-baseline gap-3 text-v1-frost [font-size:clamp(1.5rem,2.6vw,2rem)] leading-[1.2] tracking-[-0.01em]"
              >
                <span
                  aria-hidden="true"
                  className="font-v1Mono text-[0.75em] text-v1-accent-salmon"
                >
                  +
                </span>
                {item}
              </li>
            ))}
          </ul>
          <p className="text-v1-caption max-w-[440px] text-v1-frost/70">
            For new customers founded in the last{" "}
            {PROGRAM_RULES.maxCompanyAgeYears} years with{" "}
            {PROGRAM_RULES.minEmployees} to {PROGRAM_RULES.maxEmployees}{" "}
            employees, bootstrapped or raised {PROGRAM_RULES.minRaisedLabel} to{" "}
            {PROGRAM_RULES.maxRaisedLabel}. Usage above Pro limits is billed at
            standard rates.{" "}
            <a {...refLinkProps("/pricing?ref=startups")} className={linkClassName}>
              Compare plans
            </a>
          </p>
        </div>
      </div>

      <div className="mt-16 lg:mt-20 lg:px-[70px]">
        <div className="border-t border-v1-frost/[0.08] pt-6 lg:pt-8">
          <LogoStrip label="Trusted in production by" />
        </div>
      </div>

      <HowItWorks />

      {/* Hairline + extra space so the "Start free" steps read as their own band,
          matching the divider above the logo strip. */}
      <div className="mt-16 lg:mt-20 lg:px-[70px]">
        <div className="border-t border-v1-frost/[0.08]" />
      </div>

      <div className="mt-12 grid grid-cols-1 gap-y-12 lg:mt-16 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-x-12 lg:gap-y-0 lg:px-[70px]">
        <div
          id="apply"
          className="max-w-[600px] scroll-mt-28 rounded-[4px] border border-v1-steel/20 bg-v1-surfaceElevated p-6 sm:p-8"
        >
          <StartupForm />
        </div>

        <div className="flex flex-col gap-10">
          {/* Offer details the hero doesn't cover: what happens after the
              12 months, and Pro limits beyond executions and concurrency. */}
          <div className="flex flex-col gap-4">
            <h2 className="text-v1-heading-sm text-v1-frost">What you get</h2>
            <ul className="text-v1-body-sm-loose flex list-disc flex-col gap-2 pl-5 text-v1-frost/80">
              <li>
                50% off the Pro plan&apos;s base fee for your first 12 months,
                then standard Pro pricing
              </li>
              <li>
                All Pro features and limits, including{" "}
                {compact(pro.includedUsers)} seats
                {PRO_RUN_LENGTH ? ` and ${PRO_RUN_LENGTH} max run length` : ""}
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-4 border-t border-v1-steel/20 pt-8">
            <h2 className="text-v1-heading-sm text-v1-frost">Who qualifies</h2>
            <ul className="text-v1-body-sm-loose flex list-disc flex-col gap-2 pl-5 text-v1-frost/80">
              <li>
                Founded in the last {PROGRAM_RULES.maxCompanyAgeYears} years
              </li>
              <li>
                {PROGRAM_RULES.minEmployees} to {PROGRAM_RULES.maxEmployees}{" "}
                employees
              </li>
              <li>
                Bootstrapped, or raised between {PROGRAM_RULES.minRaisedLabel}{" "}
                and {PROGRAM_RULES.maxRaisedLabel}
              </li>
              <li>Not a current or past paying Inngest customer</li>
            </ul>
            <p className="text-v1-body-sm-loose text-v1-frost/80">
              In Y Combinator?{" "}
              <a {...refLinkProps("/yc?ref=startups")} className={linkClassName}>
                Request the YC deal
              </a>{" "}
              instead.
            </p>
            <p className="text-v1-caption text-v1-frost/60">
              Inngest may change or end the Startup Program at any time.
              Approvals are at Inngest&apos;s discretion, and we may remove the
              discount if application details turn out to be inaccurate.
            </p>
          </div>

          <div className="border-t border-v1-steel/20 pt-8">
            <FormTestimonial
              logo={{
                src: "/assets/customers/ordinal-logo-white.svg",
                alt: "Ordinal",
                width: 109,
                height: 30,
              }}
              quote={
                <>
                  Inngest let us outsource all the infrastructure under our
                  orchestration, to continue to scale Ordinal with just two
                  engineers. Defining what needs to happen in code just makes
                  sense to me.
                </>
              }
              link={{ href: "/customers/ordinal?ref=startups-testimonial" }}
              caption={
                <>
                  <span className="block">Francisco Delgado</span>
                  <span className="block">Co-founder, Ordinal</span>
                </>
              }
            />
          </div>

          <div className="flex flex-row items-center gap-4 border-t border-v1-steel/20 pt-8">
            <Image
              src="/assets/v1/aicpa-soc2.png"
              alt="AICPA SOC 2 Type II compliance badge"
              width={64}
              height={64}
              className="shrink-0"
            />
            <p className="text-v1-caption text-v1-frost">
              Inngest is SOC 2 Type II compliant.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
