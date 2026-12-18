"use client";

import { motion } from "motion/react";
import Logo from "@/components/v1/Logo";
import Section from "@/components/v1/sections/shared/Section";
import SectionHeader from "@/components/v1/sections/shared/SectionHeader";
import { reveals } from "@/utils/v1/reveals";

/**
 * Where a queue stops being enough — same table chrome as the
 * background-jobs comparison.
 */

interface ComparisonRow {
  capability: string;
  queue: string;
  inngest: string;
}

const ROWS: ComparisonRow[] = [
  {
    capability: "Steps depend on earlier results",
    queue: "Build it by hand",
    inngest: "Checkpoint on step.run",
  },
  {
    capability: "Wait on an outside event",
    queue: "A polling loop",
    inngest: "step.waitForEvent",
  },
  {
    capability: "One step fails midway",
    queue: "The run starts over",
    inngest: "That step retries alone",
  },
  {
    capability: "Where step results live",
    queue: "In the job payload",
    inngest: "No payload to maintain",
  },
  {
    capability: "Infrastructure to stand up",
    queue: "A cluster or worker fleet",
    inngest: "The app you already deploy",
  },
];

const CheckIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M5 12.5 L 10 17 L 19 7"
      stroke="rgb(var(--color-v1-green-200))"
      strokeWidth="1.75"
      fill="none"
      strokeLinecap="square"
    />
  </svg>
);

export default function VsQueue() {
  return (
    <Section aria-labelledby="wf-engine-queue-heading" className="relative">
      <SectionHeader
        id="wf-engine-queue-heading"
        titleClassName="normal-case text-balance max-w-[16em]"
        title="Workflow engine vs job queue: where BullMQ and cron stop being enough"
        body="A queue is the right tool when each job is independent. Once jobs depend on each other's results or wait on outside events, you're building a workflow engine by hand."
        bodyClassName="max-w-[760px]"
      />

      <div className="-mx-6 mt-v1-stack overflow-x-auto sm:-mx-9 lg:mx-0 lg:overflow-visible">
        <motion.div
          {...reveals.item(3)}
          role="table"
          aria-label="Where BullMQ and cron stop and a workflow engine takes over"
          className="min-w-[800px] px-6 sm:px-9 lg:min-w-0 lg:px-0"
        >
          <div
            role="row"
            className="grid grid-cols-3 border-b border-solid border-v1-strong"
          >
            <HeaderCell tone="frost">Capability</HeaderCell>
            <HeaderCell tone="dim">BullMQ / cron</HeaderCell>
            <HeaderCell
              tone="frost"
              icon={<Logo logomarkOnly width={30} />}
              iconGap={6}
            >
              Inngest
            </HeaderCell>
          </div>
          {ROWS.map((row) => (
            <div
              key={row.capability}
              role="row"
              className="grid grid-cols-3 border-b border-solid border-v1-strong/[0.4]"
            >
              <Cell>{row.capability}</Cell>
              <Cell dim>{row.queue}</Cell>
              <Cell icon={<CheckIcon />}>{row.inngest}</Cell>
            </div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}

function HeaderCell({
  children,
  tone,
  icon,
  iconGap = 8,
}: {
  children: React.ReactNode;
  tone: "frost" | "dim";
  icon?: React.ReactNode;
  iconGap?: number;
}) {
  return (
    <div
      role="columnheader"
      className="flex h-[52px] items-center px-6"
      style={{ columnGap: iconGap }}
    >
      {icon}
      <span
        className="whitespace-nowrap font-v1Mono text-[14px] uppercase leading-[16px] lg:text-[18px]"
        style={{
          color:
            tone === "dim"
              ? "rgb(var(--color-v1-carbon-100) / 0.7)"
              : "rgb(var(--color-v1-frost))",
        }}
      >
        {children}
      </span>
    </div>
  );
}

function Cell({
  children,
  dim = false,
  icon,
}: {
  children: React.ReactNode;
  dim?: boolean;
  icon?: React.ReactNode;
}) {
  return (
    <div
      role="cell"
      className="flex min-h-[52px] items-center gap-[10px] px-6 py-3"
    >
      {icon}
      <span
        className="font-v1Body text-[14px] leading-[20px] lg:text-[16px] lg:leading-[24px]"
        style={{
          color: dim
            ? "rgb(var(--color-v1-carbon-100) / 0.7)"
            : "rgb(var(--color-v1-frost))",
        }}
      >
        {children}
      </span>
    </div>
  );
}
