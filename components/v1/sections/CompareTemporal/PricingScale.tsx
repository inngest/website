"use client";

import { motion } from "motion/react";
import { reveals } from "@/utils/v1/reveals";
import Section from "@/components/v1/sections/shared/Section";
import SectionHeader from "@/components/v1/sections/shared/SectionHeader";

/**
 * "Cheap to start, then what?"
 *
 * One agent run, as written: 8 steps. Six are long enough to record one
 * heartbeat, one of those six is retried once, one sleeps, one waits.
 *
 * Inngest executions = runs × (steps + 1) = 9 per run.
 *   Pro is $99 with 1M included and up to 100 concurrent steps.
 *   Business is $499 with 10M included and 500 concurrent steps.
 *
 * Temporal Actions per run = 16:
 *   1 workflow start + 6 activities + 1 retry + 6 heartbeats + 1 timer + 1 signal.
 *   Developer is $50 / million Actions at every volume, plus 10% support.
 *   Business includes 2.5M Actions, then the published overage tiers
 *   ($50, $45, $40, $35, $30, $25 per million) and a plan fee of the
 *   greater of $500 and 10% of usage.
 *   The figure is whichever plan is cheaper. Storage and workers are excluded.
 *
 * The cards start from Inngest execution volume, then convert the same
 * workload to Temporal Actions using the 9:16 ratio above.
 *
 * 100k executions → ~177.8k Actions
 * ($99 Pro vs ~$10 Temporal Developer).
 * 1M executions → ~1.78M Actions
 * ($99 Pro vs ~$98 Temporal Developer).
 * 10M executions → ~17.78M Actions
 * ($499 Business vs ~$978 Temporal Developer).
 */

const INNGEST_UNITS = 9;
const TEMPORAL_UNITS = 16;

const VOLUMES: {
  volume: string;
  label: string;
  temporal: string;
  inngest: string;
  scenario: string;
  painful?: boolean;
}[] = [
  {
    volume: "100,000 executions",
    label: "Where teams start",
    temporal: "$10",
    inngest: "$99",
    scenario: "On Inngest · equivalent to ~178K Temporal Actions",
  },
  {
    volume: "1 million executions",
    label: "Growth",
    temporal: "$98",
    inngest: "$99",
    scenario: "On Inngest · equivalent to ~1.78M Temporal Actions",
  },
  {
    volume: "10 million executions",
    label: "At scale",
    temporal: "$978",
    inngest: "$499",
    scenario: "On Inngest · equivalent to ~17.8M Temporal Actions",
    painful: true,
  },
];

function Meter({
  units,
  max,
  tone,
}: {
  units: number;
  max: number;
  tone: "frost" | "salmon";
}) {
  return (
    <span className="mt-3 block h-[6px] w-full bg-v1-frost/10">
      <span
        className={
          tone === "salmon"
            ? "block h-full bg-v1-accent-salmon"
            : "block h-full bg-v1-frost"
        }
        style={{ width: `${(units / max) * 100}%` }}
      />
    </span>
  );
}

export default function PricingScale() {
  return (
    <Section
      aria-labelledby="ct-pricing-heading"
      className="relative"
      containerClassName="flex flex-col"
    >
      <SectionHeader
        id="ct-pricing-heading"
        title="Cheap to start, then what?"
        titleClassName="lg:max-w-[1100px]"
        body={
          'Temporal intentionally makes it easy to get stuck in—literally. "Actions" burn down at nearly double the rate for the same work on Inngest, making scale painful.'
        }
        bodyClassName="max-w-[640px]"
      />

      <div className="mt-6 flex flex-col gap-8 lg:mt-8">
        <motion.div
          {...reveals.item(0)}
          className="grid grid-cols-1 gap-8 border-2 border-v1-frost p-6 sm:grid-cols-2 sm:p-8"
        >
          <div>
            <p className="font-v1Label text-[13px] uppercase tracking-[0.04em] text-v1-frost/60">
              One run, Inngest
            </p>
            <p className="mt-3 font-v1Heading text-[40px] leading-none tracking-[-0.03em] text-v1-frost">
              {INNGEST_UNITS}
            </p>
            <Meter units={INNGEST_UNITS} max={TEMPORAL_UNITS} tone="frost" />
            <p className="text-v1-body-sm mt-4 text-v1-frost/70">
              Executions: The run, plus the eight steps you wrote.
            </p>
          </div>
          <div>
            <p className="font-v1Label text-[13px] uppercase tracking-[0.04em] text-v1-frost/60">
              The same run, Temporal
            </p>
            <p className="mt-3 font-v1Heading text-[40px] leading-none tracking-[-0.03em] text-v1-accent-salmon">
              {TEMPORAL_UNITS}
            </p>
            <Meter units={TEMPORAL_UNITS} max={TEMPORAL_UNITS} tone="salmon" />
            <p className="text-v1-body-sm mt-4 text-v1-frost/70">
              Actions: Workflow start, six steps, six heartbeats, a retry, timer,
              and signal.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {VOLUMES.map((volume, i) => (
            <motion.div
              key={volume.volume}
              {...reveals.item(i + 1)}
              className="flex flex-col gap-6 border-2 border-v1-frost p-6 sm:p-8"
            >
              <div className="flex flex-col gap-2">
                <p className="font-v1Label text-[13px] uppercase tracking-[0.04em] text-v1-accent-salmon">
                  {volume.label}
                </p>
                <h3 className="font-v1Heading text-[28px] leading-[1.15] tracking-[-0.02em] text-v1-frost">
                  {volume.volume}
                </h3>
                <p className="text-v1-body-sm mt-2 text-v1-frost/70">
                  {volume.scenario}
                </p>
              </div>
              <dl className="flex flex-col gap-4">
                <div className="flex items-baseline justify-between gap-4 border-b border-v1-frost/20 pb-4">
                  <dt className="text-v1-body-md text-v1-frost/60">
                    Temporal
                    <span className="mt-1 block font-v1Label text-[10px] uppercase tracking-[0.04em] text-v1-frost/50">
                      Actions + support
                    </span>
                  </dt>
                  <dd
                    className={
                      volume.painful
                        ? "font-v1Heading text-[40px] leading-none tracking-[-0.03em] text-v1-accent-salmon"
                        : "font-v1Heading text-[40px] leading-none tracking-[-0.03em] text-v1-frost"
                    }
                  >
                    {volume.temporal}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-v1-body-md text-v1-frost">Inngest</dt>
                  <dd className="font-v1Heading text-[40px] leading-none tracking-[-0.03em] text-v1-frost">
                    {volume.inngest}
                  </dd>
                </div>
              </dl>
            </motion.div>
          ))}
        </div>

        <motion.div
          {...reveals.item(4)}
          className="border border-v1-accent-salmon/70 bg-transparent px-4 py-3 sm:px-5 lg:flex lg:items-center lg:gap-6"
        >
          <p className="shrink-0 font-v1Label text-[12px] font-semibold uppercase tracking-[0.04em] text-v1-accent-salmon">
            Not included in Temporal’s price
          </p>
          <p className="mt-2 font-v1Body text-[14px] leading-5 text-v1-frost lg:mt-0">
            Active and Retained Storage, plus the compute and operations for the
            worker fleet that executes every workflow and activity. Inngest uses
            your existing HTTP deployment—no separate workers required.
          </p>
        </motion.div>

        <p className="max-w-[820px] font-v1Body text-[12px] leading-4 text-v1-frost/60">
          Scenario assumptions: one 8-step run with six heartbeats, one retry, a
          sleep, and a wait. Temporal Actions are Inngest executions × 16 ÷ 9.
          Figures use the applicable published plan and round to the nearest
          dollar.
        </p>
      </div>
    </Section>
  );
}
