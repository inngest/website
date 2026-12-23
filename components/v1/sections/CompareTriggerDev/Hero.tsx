"use client";

import { useEffect } from "react";
import { motion } from "motion/react";
import ButtonLink from "@/components/v1/ButtonLink";
import HeroDashboard from "@/components/v1/sections/CompareTemporal/HeroDashboard";
import CompareTriggerDevTestimonials from "@/components/v1/sections/CompareTriggerDev/Testimonials";
import { setHeroPanel, clearHeroPanel } from "@/utils/v1/heroNav";
import { tweens } from "@/utils/v1/springs";

/**
 * Ivory hero matching /compare-to-temporal: ivory band, grain, ink
 * headline, the runs dashboard on the right, and quote cards floated
 * over that dashboard in a different arrangement.
 */

const IVORY = "#F3F1EA";
const INK = "#1A1A1A";
const SUBINK = "#2E2C28";

const entry = (delay: number, color?: string) => {
  const style: React.CSSProperties = {
    opacity: 0,
    transform: "translateY(14px)",
    willChange: "transform, opacity",
    ...(color ? { color } : {}),
  };
  return {
    style,
    initial: false as const,
    animate: { opacity: 1, y: 0 } as const,
    transition: { ...tweens.entry, delay: delay / 1000 },
  };
};

const SIGNUP_URL = "/sign-up?ref=compare-to-trigger-dev";

const NOISE_BG =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

export default function Hero() {
  useEffect(() => {
    const token = {};
    setHeroPanel("ivory", token);
    return () => clearHeroPanel(token);
  }, []);

  return (
    <section
      aria-labelledby="ctd-hero-headline"
      className="relative overflow-x-clip"
      style={{ backgroundColor: IVORY }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 mix-blend-soft-light"
        style={{ backgroundImage: NOISE_BG, opacity: 0.45 }}
      />

      <div className="relative z-[1] flex flex-col lg:flex-row lg:items-center lg:gap-12 xl:gap-16">
        <div className="flex flex-col gap-8 px-6 pb-12 pt-[120px] sm:gap-10 sm:px-9 sm:pt-[140px] lg:min-w-0 lg:flex-1 lg:py-[155px] lg:pl-[max(2rem,calc((100vw-1440px)/2+2rem))] lg:pr-6">
          <motion.h1
            id="ctd-hero-headline"
            className="flex max-w-[640px] flex-col gap-5"
            {...entry(60)}
          >
            <span
              className="text-v1-eyebrow uppercase"
              style={{ color: SUBINK }}
            >
              Trigger.dev alternatives
            </span>
            <span
              className="text-v1-display-hero uppercase lg:!text-[clamp(2.15rem,3.4vw,3.5rem)] lg:leading-[1.08] lg:tracking-[-0.025em]"
              style={{ color: INK }}
            >
              Inngest vs Trigger.dev: Durable Execution With or Without Your Own
              Compute
            </span>
          </motion.h1>

          <motion.p
            className="text-v1-body-lg max-w-[480px] [font-size:clamp(0.95rem,1.2vw,1.0625rem)] [line-height:1.55]"
            {...entry(280, SUBINK)}
          >
            Inngest and Trigger.dev both make TypeScript background work
            durable. Inngest can call your functions inside the app you already
            deploy, so your hosting, dependencies, secrets and region stay as
            they are. Inngest compute, in early access for select new accounts,
            can run that app for you. Trigger.dev deploys your tasks to its own
            machines by default and bills for the compute seconds they use.
          </motion.p>

          <motion.div
            className="flex flex-col gap-[18px] sm:flex-row sm:flex-wrap sm:items-center"
            {...entry(460)}
          >
            <ButtonLink
              href={SIGNUP_URL}
              variant="accent"
              className="!w-full sm:!w-auto"
            >
              Start building free
            </ButtonLink>
            <ButtonLink
              href="#where-code-runs"
              variant="secondaryLight"
              className="!w-full sm:!w-auto"
            >
              Comparison
            </ButtonLink>
          </motion.div>
        </div>

        <motion.div
          className="w-full px-6 pb-12 sm:px-9 lg:w-[51%] lg:min-w-0 lg:max-w-[920px] lg:overflow-visible lg:px-0 lg:pb-20 lg:pr-12 lg:pt-[140px]"
          {...entry(360)}
        >
          {/* Extra padding is the positioning box so quote cards can
              hang off the dashboard without covering the UI. */}
          <div className="relative lg:px-10 lg:pb-24 lg:pt-12">
            <HeroDashboard flushRight={false} />
            <CompareTriggerDevTestimonials />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
