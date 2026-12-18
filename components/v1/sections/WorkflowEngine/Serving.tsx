"use client";

import { motion } from "motion/react";
import Link from "next/link";
import GradientFrame from "@/components/v1/sections/shared/GradientFrame";
import Section from "@/components/v1/sections/shared/Section";
import SectionHeader from "@/components/v1/sections/shared/SectionHeader";
import { V1_HEADER_CONTENT_MT } from "@/components/v1/sections/shared/sectionShell";
import { reveals } from "@/utils/v1/reveals";
import { refLinkProps } from "@/utils/v1/ref";

const SERVE = "/docs/learn/serving-inngest-functions?ref=workflow-engine";

const RUNTIMES = [
  {
    id: "next",
    name: "Next.js",
    href: `${SERVE}#framework-next-js`,
  },
  {
    id: "express",
    name: "Express",
    href: `${SERVE}#framework-express`,
  },
  {
    id: "fastify",
    name: "Fastify",
    href: `${SERVE}#framework-fastify`,
  },
  {
    id: "nestjs",
    name: "NestJS",
    href: `${SERVE}#framework-nest-js`,
  },
  {
    id: "hono",
    name: "Hono",
    href: `${SERVE}#framework-hono`,
  },
  {
    id: "connect",
    name: "Connect",
    href: "/docs/durable-execution/deploying-functions/connect?ref=workflow-engine",
  },
];

export default function Serving() {
  return (
    <Section aria-labelledby="wf-engine-serve-heading" className="relative">
      <GradientFrame
        variant="black"
        className="rounded-[8px]"
        innerClassName="flex flex-col px-6 py-10 sm:px-8 lg:px-10 lg:py-16"
      >
        <SectionHeader
          id="wf-engine-serve-heading"
          titleClassName="normal-case text-balance max-w-[14em]"
          title="Serving workflows from Next.js, Express, Fastify, NestJS or Hono"
          body="Serve functions from your existing app over HTTP, or from a Connect worker on a container host."
          bodyClassName="max-w-[640px]"
        />

        <ul
          className={`${V1_HEADER_CONTENT_MT} flex list-none flex-wrap gap-3 pl-0`}
        >
          {RUNTIMES.map((runtime, i) => (
            <motion.li
              key={runtime.id}
              {...reveals.item(i)}
              className="list-none"
            >
              <Link
                {...refLinkProps(runtime.href)}
                prefetch={false}
                className="inline-flex items-center rounded border border-v1-frost/20 px-4 py-2 font-v1Mono text-[13px] uppercase tracking-[0.08em] text-v1-frost hover:border-v1-accent-salmon hover:text-v1-accent-salmon motion-safe:transition-colors motion-safe:duration-200"
              >
                {runtime.name}
              </Link>
            </motion.li>
          ))}
        </ul>
      </GradientFrame>
    </Section>
  );
}
