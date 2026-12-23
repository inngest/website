import { PLAN_NAMES, getPlan } from "@/components/v1/sections/Pricing/plans";

const STEPS = 5;
const SECONDS = 30;
const MIN_RUNS = 25_000;
const MAX_RUNS = 1_000_000;
const RUN_INCREMENT = 5_000;

const INNGEST_GREEN = "#0BDD48";
const INNGEST_COMPUTE = "#8AF5B0";
const TRIGGER_RED = "#F65C4F";

// Usage-based plan rates. Keep in sync with /pricing (see
// Pricing/PricingCalculator.tsx and Pricing/ComputePricing.tsx).
const PRO_FIRST_MILLION = 99;
const PRO_PER_MILLION = 50;
const BUSINESS_PER_MILLION = 35;
const COMPUTE_PER_RUN = SECONDS * (0.000011 + 0.000003);

// Published Trigger.dev rates: https://trigger.dev/pricing
const TRIGGER_PER_RUN = SECONDS * 0.0000338 + 0.000025;
const TRIGGER_MIN_PLAN = 10;

const PRO_COMMITMENT = Number(getPlan(PLAN_NAMES.pro).cost.basePrice);
const BUSINESS_COMMITMENT = Number(getPlan(PLAN_NAMES.business).cost.basePrice);

/** Executions and compute both draw down the plan's monthly commitment, so
 *  the bill is the larger of the commitment and total usage. Charts the
 *  cheaper of Pro and Business. Every volume here is past Free. */
function usageBill(runs: number, compute: number) {
  const millions = (runs * (STEPS + 1)) / 1_000_000;
  const pro =
    Math.min(millions, 1) * PRO_FIRST_MILLION +
    Math.max(0, millions - 1) * PRO_PER_MILLION +
    compute;
  const business = millions * BUSINESS_PER_MILLION + compute;
  return Math.min(
    Math.max(PRO_COMMITMENT, pro),
    Math.max(BUSINESS_COMMITMENT, business)
  );
}

function inngestBill(runs: number) {
  return usageBill(runs, 0);
}

function inngestComputeBill(runs: number) {
  return usageBill(runs, runs * COMPUTE_PER_RUN);
}

function triggerBill(runs: number) {
  return Math.max(TRIGGER_MIN_PLAN, runs * TRIGGER_PER_RUN);
}

const SERIES = [
  { label: "Inngest, your hosting", color: INNGEST_GREEN, bill: inngestBill },
  {
    label: "Inngest compute, 1 vCPU / 1 GB",
    color: INNGEST_COMPUTE,
    bill: inngestComputeBill,
    dashed: true,
  },
  { label: "Trigger.dev Small 1x", color: TRIGGER_RED, bill: triggerBill },
];

const SAMPLES = Array.from(
  { length: (MAX_RUNS - MIN_RUNS) / RUN_INCREMENT + 1 },
  (_, i) => MIN_RUNS + i * RUN_INCREMENT
);

const CROSSOVER = SAMPLES.find(
  (runs) =>
    triggerBill(runs) > inngestBill(runs) &&
    triggerBill(runs) > inngestComputeBill(runs)
);

const Y_MAX = 1_100;
const Y_TICKS = [0, 250, 500, 750, 1_000];

const TITLE = "Estimated monthly bill as runs grow";
const CAPTION =
  "Same workload at every point: a five-step run with 30 seconds of compute. Inngest on your own hosting is billed for executions, and the line does not include what you pay your host. Inngest compute is in early access. Its line adds $0.000011 per vCPU-second and $0.000003 per GB-second, at 1 vCPU and 1 GB. Executions and compute both draw down the plan's monthly commitment. Trigger.dev is billed for Small 1x compute seconds plus $0.000025 per run.";

function compactRuns(runs: number) {
  if (runs >= 1_000_000) return `${runs / 1_000_000}M`;
  return runs === 0 ? "0" : `${runs / 1000}k`;
}

/** Drawn once per breakpoint so labels stay legible on small screens. */
function Plot({
  width,
  height,
  fontSize,
  xTicks,
  className,
}: {
  width: number;
  height: number;
  fontSize: number;
  xTicks: number[];
  className: string;
}) {
  const pad = {
    top: 16,
    right: fontSize * 1.5,
    bottom: fontSize * 3,
    left: fontSize * 4.5,
  };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const xAt = (runs: number) => pad.left + (plotW * runs) / MAX_RUNS;
  const yAt = (value: number) => pad.top + plotH * (1 - value / Y_MAX);
  const text = {
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
    fontSize,
  };

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={`h-auto w-full ${className}`}
      role="img"
      aria-label={TITLE}
    >
      {Y_TICKS.map((tick) => (
        <g key={tick}>
          <line
            x1={pad.left}
            x2={width - pad.right}
            y1={yAt(tick)}
            y2={yAt(tick)}
            stroke="rgba(255,255,255,0.08)"
          />
          <text
            {...text}
            x={pad.left - 8}
            y={yAt(tick) + fontSize / 3}
            textAnchor="end"
            fill="rgba(255,255,255,0.6)"
          >
            ${tick.toLocaleString("en-US")}
          </text>
        </g>
      ))}

      {xTicks.map((runs) => (
        <text
          {...text}
          key={runs}
          x={xAt(runs)}
          y={height - fontSize}
          textAnchor="middle"
          fill="rgba(255,255,255,0.6)"
        >
          {compactRuns(runs)}
        </text>
      ))}

      {CROSSOVER ? (
        <g>
          <line
            x1={xAt(CROSSOVER)}
            x2={xAt(CROSSOVER)}
            y1={pad.top}
            y2={pad.top + plotH}
            stroke="rgba(255,255,255,0.28)"
            strokeDasharray="4 4"
          />
          <text {...text} fill="rgba(255,255,255,0.7)">
            <tspan x={xAt(CROSSOVER) + 8} y={pad.top + fontSize}>
              Trigger.dev passes both
            </tspan>
            <tspan x={xAt(CROSSOVER) + 8} dy={fontSize * 1.4}>
              at about {compactRuns(CROSSOVER)} runs
            </tspan>
          </text>
        </g>
      ) : null}

      {SERIES.map((item) => (
        <polyline
          key={item.label}
          fill="none"
          stroke={item.color}
          strokeWidth={fontSize / 5}
          strokeDasharray={item.dashed ? "7 5" : undefined}
          points={SAMPLES.map(
            (runs) =>
              `${xAt(runs).toFixed(1)},${yAt(item.bill(runs)).toFixed(1)}`
          ).join(" ")}
        />
      ))}
    </svg>
  );
}

export function HostingCostChart() {
  return (
    <figure className="flex flex-col gap-4 border-2 border-v1-frost p-4 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <p className="font-v1Label text-[13px] uppercase tracking-[0.04em] text-v1-frost/60">
          {TITLE}
        </p>
        <ul className="flex flex-wrap gap-x-4 gap-y-2">
          {SERIES.map((item) => (
            <li
              key={item.label}
              className="flex items-center gap-2 font-mono text-[12px] text-v1-frost"
            >
              <span
                className={
                  item.dashed
                    ? "h-0.5 w-4 rounded-full"
                    : "h-2.5 w-2.5 rounded-full"
                }
                style={{
                  background: item.dashed
                    ? `repeating-linear-gradient(90deg, ${item.color} 0 5px, transparent 5px 8px)`
                    : item.color,
                }}
              />
              {item.label}
            </li>
          ))}
        </ul>
      </div>

      <Plot
        width={320}
        height={280}
        fontSize={11}
        xTicks={[0, 500_000, 1_000_000]}
        className="sm:hidden"
      />
      <Plot
        width={920}
        height={380}
        fontSize={13}
        xTicks={[0, 200_000, 400_000, 600_000, 800_000, 1_000_000]}
        className="hidden sm:block"
      />

      <figcaption className="text-v1-body-sm text-v1-frost/60">
        {CAPTION}
      </figcaption>
    </figure>
  );
}
