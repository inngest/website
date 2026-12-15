"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import ButtonLink from "@/components/v1/ButtonLink";
import Chip from "@/components/v1/sections/shared/Chip";
import Section from "@/components/v1/sections/shared/Section";
import SectionHeader from "@/components/v1/sections/shared/SectionHeader";
import { CURSOR_SPOTLIGHT_SEED, onCursorSpotlightMove } from "@/utils/v1/cursorFx";
import { PLAN_NAMES, getPlan, type PlanName } from "./plans";

// "Which plan is right for me?" Workload and limits on the left, the
// plan that fits — and why — on the right. Price is evidence for the
// choice. Executions and sandbox compute spend a monthly commitment.
// Concurrency, seats, and workers can require a higher plan on their own.

const PRO_COMMITMENT = 99;
const BIZ_COMMITMENT = 499;
const FREE_EXECUTIONS = 50_000;
const PRO_CONCURRENCY = 100;
const BIZ_CONCURRENCY = 500;
// Pro and Business can buy concurrency up to this backend cap.
// Past it, only Enterprise can run more concurrent steps.
const SELF_SERVE_CONCURRENCY = 1_000;
const ENTERPRISE_EXECUTIONS = 40_000_000;

// Evenly spaced stops, denser through 1M so 50k, 100k, 500k, and 1M
// are exact positions instead of a sliver of a 0–30M linear track.
const RUN_STOPS = [
  0, 10_000, 20_000, 30_000, 40_000, 50_000, 60_000, 70_000, 80_000, 90_000,
  100_000, 150_000, 200_000, 250_000, 300_000, 400_000, 500_000, 600_000,
  700_000, 800_000, 900_000, 1_000_000, 1_500_000, 2_000_000, 3_000_000,
  4_000_000, 5_000_000, 7_500_000, 10_000_000, 15_000_000, 20_000_000,
];

// Default sandbox in the calculator: 2 vCPU / 4 GB, the highlighted
// size on the rate card. Memory is $0.000003 per GB-second.
const SANDBOX_VCPU = 2;
const SANDBOX_GB = 4;
const CPU_PER_SECOND = 0.000011;
const GB_PER_SECOND = 0.000003;

interface Inputs {
  runs: number;
  steps: number;
  concurrency: number;
  users: number;
  workers: number;
  sandboxHours: number;
}

interface Priced {
  usage: number;
  capacityCost: number;
  concCost: number;
  seatCost: number;
  workerCost: number;
  total: number;
}

interface Recommendation {
  plan: PlanName;
  priceText: string;
  priceCaption: string;
  showPeriod: boolean;
  reason: string;
}

function executionCount(inputs: Inputs): number {
  return inputs.runs * (inputs.steps + 1);
}

function computeCost(hours: number): number {
  const seconds = hours * 3600;
  return seconds * (SANDBOX_VCPU * CPU_PER_SECOND + SANDBOX_GB * GB_PER_SECOND);
}

function proExecutionDollars(executions: number): number {
  const first = Math.min(executions, 1_000_000);
  const rest = Math.max(0, executions - 1_000_000);
  return (first / 1_000_000) * 99 + (rest / 1_000_000) * 50;
}

function blocks(extra: number, size: number, price: number): number {
  if (extra <= 0) return 0;
  return Math.ceil(extra / size) * price;
}

function money(n: number): string {
  return `$${Math.round(n).toLocaleString()}`;
}

function formatExec(n: number): string {
  if (n < 1_000_000) return n.toLocaleString();
  const millions = n / 1_000_000;
  const rounded =
    millions >= 10 ? Math.round(millions) : Math.round(millions * 10) / 10;
  return rounded === 1 ? "1 million" : `${rounded} million`;
}

function pricePro(executions: number, compute: number, inputs: Inputs): Priced {
  const metered = proExecutionDollars(executions) + compute;
  const usage = Math.max(PRO_COMMITMENT, metered);
  const concCost = blocks(
    Math.max(0, inputs.concurrency - PRO_CONCURRENCY),
    25,
    25,
  );
  const seatCost = blocks(Math.max(0, inputs.users - 15), 1, 10);
  const workerCost = blocks(Math.max(0, inputs.workers - 20), 1, 10);
  const capacityCost = concCost + seatCost + workerCost;
  return {
    usage,
    capacityCost,
    concCost,
    seatCost,
    workerCost,
    total: usage + capacityCost,
  };
}

function priceBusiness(
  executions: number,
  compute: number,
  inputs: Inputs,
): Priced {
  const metered = (executions / 1_000_000) * 35 + compute;
  const usage = Math.max(BIZ_COMMITMENT, metered);
  const concCost = blocks(
    Math.max(0, inputs.concurrency - BIZ_CONCURRENCY),
    25,
    25,
  );
  const seatCost = blocks(Math.max(0, inputs.users - 30), 1, 10);
  const workerCost = blocks(Math.max(0, inputs.workers - 100), 1, 10);
  const capacityCost = concCost + seatCost + workerCost;
  return {
    usage,
    capacityCost,
    concCost,
    seatCost,
    workerCost,
    total: usage + capacityCost,
  };
}

function freeFits(inputs: Inputs, executions: number): boolean {
  return (
    executions <= FREE_EXECUTIONS &&
    inputs.concurrency <= 5 &&
    inputs.users <= 5 &&
    inputs.workers <= 3 &&
    inputs.sandboxHours === 0
  );
}

function capacityDriver(
  pro: Priced,
): "concurrency" | "seats" | "workers" | null {
  const ranked: ["concurrency" | "seats" | "workers", number][] = [
    ["concurrency", pro.concCost],
    ["seats", pro.seatCost],
    ["workers", pro.workerCost],
  ];
  ranked.sort((a, b) => b[1] - a[1]);
  if (ranked[0][1] <= 0) return null;
  return ranked[0][0];
}

function workloadPhrase(executions: number, hours: number): string {
  const exec = `${formatExec(executions)} executions`;
  if (hours <= 0) return exec;
  return `${exec} and ${hours.toLocaleString()} sandbox hours`;
}

function concurrencyReason(
  concurrency: number,
  proPrice: string,
  bizPrice: string,
  same: boolean,
  winner: "pro" | "business",
): string {
  const steps = concurrency.toLocaleString();
  if (concurrency > BIZ_CONCURRENCY) {
    const addon = `Business includes ${BIZ_CONCURRENCY}, then $25 per 25`;
    if (same) {
      return `${steps} concurrent steps. ${addon}. That add-on brings both plans to ${bizPrice}.`;
    }
    if (winner === "business") {
      return `${steps} concurrent steps. ${addon}, about ${bizPrice}. On Pro, the add-on brings the bill to about ${proPrice}.`;
    }
    return `${steps} concurrent steps. Pro's add-on is about ${proPrice}. ${addon}, about ${bizPrice}.`;
  }
  if (same) {
    return `${steps} concurrent steps is included on Business. On Pro, the add-on brings the bill to about ${proPrice}, the same as Business, which also prices executions at $35 per million.`;
  }
  if (winner === "business") {
    return `${steps} concurrent steps is included on Business. On Pro, the add-on brings the bill to about ${proPrice}. Business is ${bizPrice} and includes ${BIZ_CONCURRENCY} concurrent steps.`;
  }
  return `${steps} concurrent steps is a Pro add-on. About ${proPrice} at this usage. Business includes ${BIZ_CONCURRENCY} concurrent steps at ${bizPrice}.`;
}

function recommend(inputs: Inputs): Recommendation {
  const executions = executionCount(inputs);
  const compute = computeCost(inputs.sandboxHours);
  const pro = pricePro(executions, compute, inputs);
  const biz = priceBusiness(executions, compute, inputs);
  const work = workloadPhrase(executions, inputs.sandboxHours);

  if (inputs.concurrency > SELF_SERVE_CONCURRENCY) {
    return {
      plan: PLAN_NAMES.enterprise,
      priceText: "Custom",
      priceCaption: "above 1,000 concurrent steps",
      showPeriod: false,
      reason: `More than ${SELF_SERVE_CONCURRENCY.toLocaleString()} concurrent steps is past Pro and Business. That limit is an Enterprise plan.`,
    };
  }

  if (executions >= ENTERPRISE_EXECUTIONS) {
    return {
      plan: PLAN_NAMES.enterprise,
      priceText: "Custom",
      priceCaption: "from $25 per million",
      showPeriod: false,
      reason: `At ${work}, Enterprise volume pricing starts at $25 per million, down to $15. Business at this volume is about ${money(biz.total)}.`,
    };
  }

  if (freeFits(inputs, executions)) {
    return {
      plan: PLAN_NAMES.hobby,
      priceText: "$0",
      priceCaption: "No credit card required",
      showPeriod: true,
      reason:
        "This fits on Free: 50k executions, 5 concurrent steps, 5 seats, and 3 workers.",
    };
  }

  const businessWins = biz.total <= pro.total;
  const proPrice = money(pro.total);
  const bizPrice = money(biz.total);
  const same = Math.round(pro.total) === Math.round(biz.total);
  const driver = capacityDriver(pro);
  const rateGap = pro.usage - biz.usage;

  if (businessWins) {
    const rateDecides = rateGap > 0 && rateGap >= pro.capacityCost;
    if (!rateDecides && driver) {
      const reason =
        driver === "concurrency"
          ? concurrencyReason(inputs.concurrency, proPrice, bizPrice, same, "business")
          : driver === "seats"
            ? `${inputs.users} seats. Pro includes 15, then $10 per seat, about ${proPrice} at this usage. Business includes 30 and is ${bizPrice}.`
            : `${inputs.workers} workers. Pro includes 20, then $10 each, about ${proPrice} at this usage. Business includes 100 and is ${bizPrice}.`;
      return {
        plan: PLAN_NAMES.business,
        priceText: bizPrice,
        priceCaption:
          Math.round(biz.total) <= BIZ_COMMITMENT
            ? "monthly commitment"
            : "at this usage",
        showPeriod: true,
        reason,
      };
    }
    return {
      plan: PLAN_NAMES.business,
      priceText: bizPrice,
      priceCaption:
        Math.round(biz.total) <= BIZ_COMMITMENT
          ? "monthly commitment"
          : "at this usage",
      showPeriod: true,
      reason: `At ${work}, Business is ${bizPrice}. Pro at this volume is about ${proPrice}.`,
    };
  }

  if (driver === "concurrency") {
    return {
      plan: PLAN_NAMES.pro,
      priceText: proPrice,
      priceCaption: "at this usage",
      showPeriod: true,
      reason: concurrencyReason(inputs.concurrency, proPrice, bizPrice, false, "pro"),
    };
  }
  if (driver === "seats") {
    return {
      plan: PLAN_NAMES.pro,
      priceText: proPrice,
      priceCaption: "at this usage",
      showPeriod: true,
      reason: `${inputs.users} seats is 15 included on Pro, then $10 per seat. About ${proPrice} at this usage. Business includes 30 at ${bizPrice}.`,
    };
  }
  if (driver === "workers") {
    return {
      plan: PLAN_NAMES.pro,
      priceText: proPrice,
      priceCaption: "at this usage",
      showPeriod: true,
      reason: `${inputs.workers} workers is 20 included on Pro, then $10 each. About ${proPrice} at this usage. Business includes 100 at ${bizPrice}.`,
    };
  }

  if (Math.round(pro.total) <= PRO_COMMITMENT) {
    const overFree: string[] = [];
    if (executions > FREE_EXECUTIONS) overFree.push(`${formatExec(executions)} executions`);
    if (inputs.concurrency > 5)
      overFree.push(`${inputs.concurrency.toLocaleString()} concurrent steps`);
    if (inputs.users > 5) overFree.push(`${inputs.users} seats`);
    if (inputs.workers > 3) overFree.push(`${inputs.workers} workers`);
    if (inputs.sandboxHours > 0) overFree.push("sandbox compute");
    const because =
      overFree.length > 0
        ? `${overFree.slice(0, 2).join(" and ")} ${overFree.length > 1 ? "are" : "is"} past Free.`
        : "This is past Free.";
    const next =
      executions >= 5_000_000 || inputs.concurrency >= 80
        ? " Business is a $499 commitment."
        : "";
    return {
      plan: PLAN_NAMES.pro,
      priceText: money(PRO_COMMITMENT),
      priceCaption: "monthly commitment",
      showPeriod: true,
      reason: `${because} This fits on Pro, inside the $99 commitment.${next}`,
    };
  }

  return {
    plan: PLAN_NAMES.pro,
    priceText: proPrice,
    priceCaption: "at this usage",
    showPeriod: true,
    reason: `Pro is about ${proPrice} at ${work}. Business would be ${bizPrice}.`,
  };
}

export default function PricingCalculator() {
  const [users, setUsers] = useState(5);
  const [concurrency, setConcurrency] = useState(20);
  const [runs, setRuns] = useState(200_000);
  const [steps, setSteps] = useState(4);
  const [workers, setWorkers] = useState(3);
  const [sandboxHours, setSandboxHours] = useState(0);

  const inputs: Inputs = {
    runs,
    steps,
    users,
    concurrency,
    workers,
    sandboxHours,
  };

  const result = useMemo(
    () => recommend(inputs),
    [runs, steps, users, concurrency, workers, sandboxHours],
  );
  const plan = getPlan(result.plan);
  const executions = executionCount(inputs);

  return (
    <Section
      aria-labelledby="pricing-calc-heading"
      className="relative !pt-16 sm:!pt-20 lg:!pt-24"
      containerClassName="flex flex-col gap-v1-stack"
    >
      <SectionHeader
        id="pricing-calc-heading"
        title="Which plan is right for me?"
        body="Executions, sandbox compute, and the limits you need — including concurrency — pick the plan. The price is what that plan costs at this usage."
      />

      <div
        className="grid grid-cols-1 items-start gap-y-6 overflow-hidden rounded-md border border-v1-contrast px-5 py-5 sm:px-8 lg:grid-cols-[1.05fr_minmax(0,0.95fr)] lg:gap-x-10 lg:py-5"
        style={{
          backgroundImage:
            "linear-gradient(-38.4355deg, rgba(2, 2, 2, 0) 1.4608%, rgb(33, 33, 33) 50.427%)",
        }}
      >
        <div className="flex flex-col gap-3">
          <h3 className="text-v1-label-sm uppercase tracking-[0.04em] text-v1-frost">
            Your workload
          </h3>

          <div className="flex flex-col gap-3">
            <SliderRow
              id="calc-runs"
              label="Runs per month"
              hint="Function runs per month."
              value={runs}
              stops={RUN_STOPS}
              onChange={setRuns}
              displayValue={runs.toLocaleString()}
            />
            <SliderRow
              id="calc-steps"
              label="Steps per run"
              hint="step.run() calls in a typical run."
              value={steps}
              min={1}
              max={40}
              step={1}
              onChange={setSteps}
              displayValue={steps.toLocaleString()}
            />
            <p className="text-v1-body-xs text-v1-frost/70">
              <span className="font-medium tabular-nums text-v1-accent-salmon">
                {executions.toLocaleString()}
              </span>{" "}
              executions. Only runs and the steps within them count. Events
              and scores are free.
            </p>
            <SliderRow
              id="calc-concurrency"
              label="Concurrent steps"
              hint="Steps running at the same time. Pro and Business stop at 1,000."
              value={concurrency}
              min={0}
              max={2_000}
              step={1}
              onChange={setConcurrency}
              displayValue={concurrency.toLocaleString()}
            />
            <SliderRow
              id="calc-sandbox"
              label="Sandbox hours"
              hint="Hours of a 2 vCPU / 4 GB sandbox. Spent from the monthly commitment."
              value={sandboxHours}
              min={0}
              max={2_000}
              step={10}
              onChange={setSandboxHours}
              displayValue={sandboxHours.toLocaleString()}
            />
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
            <NumberStepper
              id="calc-users"
              label="Seats"
              value={users}
              min={0}
              onChange={setUsers}
            />
            <NumberStepper
              id="calc-workers"
              label="Workers"
              value={workers}
              min={0}
              onChange={setWorkers}
            />
          </div>
        </div>

        <div
          className="group/plancard relative isolate flex min-w-0 cursor-pointer flex-col items-start gap-3 rounded-md border border-v1-contrast px-5 py-4 motion-safe:transition-colors hover:border-v1-frost/40 lg:px-6 lg:py-4"
          onPointerMove={onCursorSpotlightMove}
          style={{
            ...CURSOR_SPOTLIGHT_SEED,
            backgroundImage:
              "linear-gradient(-53.5859deg, rgba(33, 33, 33, 0) 2.2521%, rgb(2, 2, 2) 46.831%)",
          }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-md opacity-0 motion-safe:transition-opacity motion-safe:duration-[500ms] motion-safe:ease-out group-hover/plancard:opacity-100 group-focus-within/plancard:opacity-100"
            style={{
              background:
                "radial-gradient(420px circle at var(--mx) var(--my), rgba(255, 210, 195, 0.18), transparent 65%)",
            }}
          />

          <div className="flex flex-wrap items-center gap-3">
            <h3 className="font-v1Display text-[28px] uppercase leading-[1.15] tracking-[-0.01em] text-v1-frost sm:text-[32px]">
              {plan.name.toUpperCase()}
            </h3>
            <Chip size="sm" variant="solid">
              Recommended
            </Chip>
          </div>

          <p className="max-w-[440px] text-v1-body-sm leading-6 text-v1-frost/85">
            {result.reason}
          </p>

          <div className="flex flex-col items-start gap-1">
            <p className="flex items-baseline gap-1 text-v1-frost">
              <span className="font-v1Display text-[28px] leading-[1.15] tracking-[-0.01em] sm:text-[32px]">
                {result.priceText}
              </span>
              {result.showPeriod && (
                <span className="font-v1Body text-[14px] leading-[1.15] tracking-[-0.01em] text-v1-frost/70">
                  /mo
                </span>
              )}
            </p>
            <p className="text-v1-body-xs text-v1-frost/50">
              {result.priceCaption}
            </p>
          </div>

          <ButtonLink
            href={plan.cta.href}
            variant="accent"
            size="sm"
            wide
            className="cursor-pointer before:absolute before:inset-0 before:rounded-md before:content-['']"
          >
            {plan.cta.text}
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}

function SliderRow({
  id,
  label,
  hint,
  value,
  min = 0,
  max = 0,
  step = 1,
  stops,
  onChange,
  displayValue,
}: {
  id: string;
  label: string;
  hint: string;
  value: number;
  min?: number;
  max?: number;
  step?: number;
  /** When set, each slider tick is one of these values. */
  stops?: readonly number[];
  onChange: (n: number) => void;
  displayValue: string;
}) {
  const stopIndex =
    stops == null
      ? -1
      : stops.reduce(
          (best, stop, i) =>
            Math.abs(stop - value) < Math.abs(stops[best] - value) ? i : best,
          0,
        );
  const rangeMin = stops ? 0 : min;
  const rangeMax = stops ? stops.length - 1 : max;
  const rangeStep = stops ? 1 : step;
  const rangeValue = stops ? stopIndex : value;
  const pct = ((rangeValue - rangeMin) / (rangeMax - rangeMin)) * 100;
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-baseline justify-between gap-3 text-v1-body-xs text-v1-frost">
        <label htmlFor={id}>{label}</label>
        <span className="shrink-0 font-medium tracking-[-0.01em]">
          {displayValue}
        </span>
      </div>
      <p id={`${id}-hint`} className="text-[11px] leading-4 text-v1-frost/50">
        {hint}
      </p>
      <input
        id={id}
        type="range"
        min={rangeMin}
        max={rangeMax}
        step={rangeStep}
        value={rangeValue}
        onChange={(e) => {
          const raw = parseInt(e.target.value, 10);
          onChange(stops ? stops[raw] : raw);
        }}
        className="v1-pricing-slider w-full appearance-none bg-transparent"
        style={
          {
            ["--pct" as string]: `${pct}%`,
          } as React.CSSProperties
        }
        aria-label={label}
        aria-valuetext={displayValue}
        aria-describedby={`${id}-hint`}
      />
    </div>
  );
}

function NumberStepper({
  id,
  label,
  value,
  min,
  onChange,
}: {
  id: string;
  label: string;
  value: number;
  min: number;
  onChange: (n: number) => void;
}) {
  // Internal draft string so a cleared field doesn't snap back to 0
  // mid-edit; commit to the numeric `value` on blur (or whenever the
  // draft parses cleanly). Kept in sync when `value` changes from
  // outside (e.g. press-and-hold steppers).
  const [draft, setDraft] = useState<string>(String(value));
  useEffect(() => {
    setDraft(String(value));
  }, [value]);

  const valueRef = useRef(value);
  valueRef.current = value;
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  // Press-and-hold: 400ms delay → 150ms tick → accelerates to 50ms.
  // Step itself grows from 1 → 5 → 25 as the hold continues so very
  // long holds reach big numbers quickly without overshooting on a
  // short tap.
  const holdRef = useRef<{ timer: number | null; cancelled: boolean }>({
    timer: null,
    cancelled: false,
  });
  const clearHold = useCallback(() => {
    if (holdRef.current.timer !== null) {
      window.clearTimeout(holdRef.current.timer);
      holdRef.current.timer = null;
    }
    holdRef.current.cancelled = true;
  }, []);
  const startHold = useCallback(
    (direction: 1 | -1) => {
      holdRef.current.cancelled = false;
      const apply = (step: number) => {
        const next =
          direction === 1
            ? valueRef.current + step
            : Math.max(min, valueRef.current - step);
        if (next !== valueRef.current) onChangeRef.current(next);
      };
      apply(1);
      let ticks = 0;
      const tick = () => {
        if (holdRef.current.cancelled) return;
        ticks += 1;
        const step = ticks < 8 ? 1 : ticks < 20 ? 5 : 25;
        const delay = ticks < 8 ? 150 : ticks < 20 ? 80 : 50;
        apply(step);
        holdRef.current.timer = window.setTimeout(tick, delay);
      };
      holdRef.current.timer = window.setTimeout(tick, 400);
    },
    [min],
  );
  useEffect(() => clearHold, [clearHold]);

  const holdHandlers = (direction: 1 | -1) => ({
    onPointerDown: (e: React.PointerEvent<HTMLButtonElement>) => {
      if (e.button !== 0) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      startHold(direction);
    },
    onPointerUp: clearHold,
    onPointerCancel: clearHold,
    onPointerLeave: clearHold,
  });

  const commitDraft = () => {
    const parsed = parseInt(draft.replace(/[^0-9-]/g, ""), 10);
    const next = Number.isNaN(parsed) ? min : Math.max(min, parsed);
    if (next !== value) onChange(next);
    setDraft(String(next));
  };

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-v1-body-xs text-v1-frost">
        {label}
      </label>
      <div className="flex items-center justify-between gap-2 border-b border-v1-strong py-1 pl-[10px] pr-1 focus-within:border-v1-accent-salmon motion-safe:transition-colors">
        <input
          id={id}
          type="text"
          inputMode="numeric"
          value={draft}
          onChange={(e) => {
            const next = e.target.value.replace(/[^0-9]/g, "");
            setDraft(next);
            if (next !== "") {
              const parsed = parseInt(next, 10);
              if (!Number.isNaN(parsed) && parsed >= min) onChange(parsed);
            }
          }}
          onBlur={commitDraft}
          onKeyDown={(e) => {
            if (e.key === "Enter") commitDraft();
            if (e.key === "ArrowUp") {
              e.preventDefault();
              onChange(value + (e.shiftKey ? 10 : 1));
            }
            if (e.key === "ArrowDown") {
              e.preventDefault();
              onChange(Math.max(min, value - (e.shiftKey ? 10 : 1)));
            }
          }}
          aria-label={label}
          className="w-full min-w-0 bg-transparent font-v1Body text-[18px] leading-[24px] tracking-[-0.01em] text-v1-frost outline-none focus:outline-none focus-visible:outline-none focus:ring-0 focus-visible:ring-0"
        />
        <div className="flex flex-col items-center">
          <button
            type="button"
            aria-label={`Increase ${label}`}
            {...holdHandlers(1)}
            className="flex h-[10px] touch-manipulation items-center justify-center text-v1-frost hover:text-v1-accent-salmon"
          >
            <svg
              viewBox="0 0 8 5"
              className="h-[5px] w-[8px] fill-current"
              aria-hidden="true"
            >
              <path d="M0 5 L4 0 L8 5 Z" />
            </svg>
          </button>
          <button
            type="button"
            aria-label={`Decrease ${label}`}
            {...holdHandlers(-1)}
            className="flex h-[10px] touch-manipulation items-center justify-center text-v1-frost hover:text-v1-accent-salmon"
          >
            <svg
              viewBox="0 0 8 5"
              className="h-[5px] w-[8px] fill-current"
              aria-hidden="true"
            >
              <path d="M0 0 L4 5 L8 0 Z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
