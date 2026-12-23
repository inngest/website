"use client";

import { useEffect } from "react";
import { motion } from "motion/react";
import ButtonLink from "@/components/v1/ButtonLink";
import ProductShot from "@/components/v1/sections/WorkflowEngine/ProductShot";
import { setHeroPanel, clearHeroPanel } from "@/utils/v1/heroNav";
import { tweens } from "@/utils/v1/springs";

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

const SIGNUP_URL = "/sign-up?ref=workflow-engine";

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
      aria-labelledby="we-hero-headline"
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
            id="we-hero-headline"
            className="flex max-w-[680px] flex-col gap-5"
            {...entry(60)}
          >
            <span
              className="text-v1-eyebrow uppercase"
              style={{ color: SUBINK }}
            >
              Workflow engine
            </span>
            <span
              className="text-v1-display-hero uppercase max-sm:!text-[clamp(1.75rem,9.4vw,2.5rem)] max-sm:!leading-none lg:!text-[clamp(2.15rem,3.4vw,3.5rem)] lg:leading-[1.08] lg:tracking-[-0.025em]"
              style={{ color: INK }}
            >
              A Workflow Engine for TypeScript and Node.js, Without the
              Infrastructure
            </span>
          </motion.h1>

          <motion.p
            className="text-v1-body-lg max-w-[520px] [font-size:clamp(0.95rem,1.2vw,1.0625rem)] [line-height:1.55]"
            {...entry(280, SUBINK)}
          >
            A workflow engine runs a multi-step job to completion across crashes
            and retries. Inngest runs one as TypeScript functions inside the app
            you already deploy, with no cluster or worker fleet to stand up.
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
              Create a free account
            </ButtonLink>
            <ButtonLink
              href="#how-inngest-runs"
              variant="secondaryLight"
              className="!w-full sm:!w-auto"
            >
              See a TypeScript workflow
            </ButtonLink>
          </motion.div>
        </div>

        <motion.div
          className="w-full px-6 pb-12 sm:px-9 lg:w-[51%] lg:min-w-0 lg:max-w-[920px] lg:overflow-visible lg:px-0 lg:pb-20 lg:pr-12 lg:pt-[140px]"
          {...entry(360)}
        >
          <ProductShot
            src="/assets/blog/what-is-workflow-orchestration/01-run-detail-success.png"
            alt="Inngest Dev Server trace for a completed Process order run, with load, charge, receipt, and wait steps on a timeline."
            width={1024}
            height={640}
            priority
            sizes="(max-width: 1024px) 100vw, 51vw"
            className="[&_figcaption]:text-[#2E2C28]/70"
          />
        </motion.div>
      </div>
    </section>
  );
}
