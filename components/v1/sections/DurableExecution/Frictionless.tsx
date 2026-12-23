"use client";

import { motion } from "motion/react";
import ButtonLink from "@/components/v1/ButtonLink";
import Section from "@/components/v1/sections/shared/Section";
import SectionHeader from "@/components/v1/sections/shared/SectionHeader";
import { reveals } from "@/utils/v1/reveals";

const BOX = {
  border: "1px solid #ffffff",
  borderRadius: 0,
} as const;

export default function Frictionless() {
  return (
    <Section
      aria-label="Frictionless setup for humans and agents"
      className="relative"
    >
      <SectionHeader
        eyebrow="Why modern teams use Inngest for durable execution"
        title="Frictionless setup for humans and agents."
        body="Inngest pushes work to your code over HTTP. Deploy to whatever you're already running."
        bodyClassName="max-w-[760px]"
        titleAside={
          <ButtonLink
            href="/docs/getting-started/nextjs-quick-start?ref=durable-execution"
            variant="primary"
          >
            See QuickStart Guides
          </ButtonLink>
        }
      />

      <motion.div
        {...reveals.body}
        className="mt-v1-stack bg-[#0a0a0a] p-6 sm:p-8"
        style={BOX}
      >
        <div className="bg-[#0a0a0a]" style={BOX}>
          <div
            className="px-5 py-3"
            style={{ borderBottom: "1px solid #ffffff" }}
          >
            <span className="font-mono text-[12px] text-v1-frost/75">
              Terminal — human setup
            </span>
          </div>
          <pre className="overflow-x-auto whitespace-pre px-5 py-5 font-mono text-[12px] leading-[1.7] text-v1-frost/85 sm:text-[13px]">
            <span className="text-v1-frost/55">$ </span>
            <span>npx --ignore-scripts=false inngest-cli@latest dev</span>
            {"\n\n"}
            <span className="text-[#7CE6A0]">✓</span>{" "}
            <span>Connected to your functions</span>
            {"\n"}
            <span className="text-[#7CE6A0]">✓</span>{" "}
            <span>Traces available at localhost:8288</span>
            {"\n\n"}
            <span className="text-v1-frost/55">
              No cluster. No workers. No config.
            </span>
          </pre>
        </div>
      </motion.div>
    </Section>
  );
}
