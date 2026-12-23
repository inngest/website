const STEPS = 5;
const SECONDS = 30;
const RUNS = [
  25_000, 50_000, 75_000, 100_000, 150_000, 200_000, 300_000, 500_000, 750_000,
  1_000_000,
] as const;

const INNGEST_GREEN = "#0BDD48";
const INNGEST_COMPUTE = "#8AF5B0";
const TRIGGER_RED = "#F65C4F";
const COMPUTE_PER_RUN = SECONDS * (0.000011 + 0.000003);

function executions(runs: number) {
  return runs * (STEPS + 1);
}

function proExecutionDollars(count: number) {
  const first = Math.min(count, 1_000_000);
  const rest = Math.max(0, count - 1_000_000);
  return (first / 1_000_000) * 99 + (rest / 1_000_000) * 50;
}

function inngestBill(runs: number, compute: number) {
  const count = executions(runs);
  if (count <= 50_000 && compute === 0) return 0;
  const pro = Math.max(99, proExecutionDollars(count) + compute);
  const business = Math.max(499, (count / 1_000_000) * 35 + compute);
  return Math.min(pro, business);
}

function triggerBill(runs: number, perSecond: number) {
  const usage = runs * (SECONDS * perSecond + 0.000025);
  return Math.max(10, usage);
}

function money(value: number) {
  if (value >= 1000) {
    return `$${Math.round(value).toLocaleString()}`;
  }
  return `$${value.toFixed(value >= 100 ? 0 : 2).replace(/\.00$/, "")}`;
}

function compactRuns(runs: number) {
  if (runs >= 1_000_000) return "1M";
  if (runs >= 1000) return `${runs / 1000}k`;
  return String(runs);
}

type Series = {
  label: string;
  color: string;
  values: number[];
  dashed?: boolean;
};

function Chart({
  title,
  caption,
  series,
  crossoverLabel,
}: {
  title: string;
  caption: string;
  series: Series[];
  crossoverLabel: string;
}) {
  const width = 920;
  const height = 380;
  const pad = { top: 28, right: 24, bottom: 52, left: 64 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const maxY = Math.max(...series.flatMap((item) => item.values)) * 1.08;
  const xAt = (index: number) => pad.left + (plotW * index) / (RUNS.length - 1);
  const yAt = (value: number) => pad.top + plotH - (plotH * value) / maxY;
  const trigger = series[series.length - 1];
  const inngestSeries = series.slice(0, -1);

  const crossoverIndex = RUNS.findIndex((_, index) =>
    inngestSeries.every((item) => trigger.values[index] > item.values[index])
  );

  const ticks = [0, 0.25, 0.5, 0.75, 1].map((part) => maxY * part);

  return (
    <figure className="flex flex-col gap-4 border-2 border-v1-frost p-4 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <p className="font-v1Label text-[13px] uppercase tracking-[0.04em] text-v1-frost/60">
          {title}
        </p>
        <ul className="flex flex-wrap gap-4">
          {series.map((item) => (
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

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full"
        role="img"
        aria-label={caption}
      >
        {ticks.map((tick) => {
          const y = yAt(tick);
          return (
            <g key={tick}>
              <line
                x1={pad.left}
                x2={width - pad.right}
                y1={y}
                y2={y}
                stroke="rgba(255,255,255,0.08)"
              />
              <text
                x={pad.left - 10}
                y={y + 4}
                textAnchor="end"
                fill="rgba(255,255,255,0.45)"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                fontSize="12"
              >
                {money(tick)}
              </text>
            </g>
          );
        })}

        {RUNS.map((runs, index) =>
          [25_000, 100_000, 200_000, 500_000, 1_000_000].includes(runs) ? (
            <text
              key={runs}
              x={xAt(index)}
              y={height - 18}
              textAnchor="middle"
              fill="rgba(255,255,255,0.45)"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              fontSize="12"
            >
              {compactRuns(runs)}
            </text>
          ) : null
        )}

        {series.map((item) => {
          const points = item.values
            .map((value, index) => `${xAt(index)},${yAt(value)}`)
            .join(" ");
          return (
            <g key={item.label}>
              <polyline
                fill="none"
                stroke={item.color}
                strokeWidth="3"
                strokeDasharray={item.dashed ? "7 5" : undefined}
                points={points}
              />
              {item.values.map((value, index) => (
                <circle
                  key={`${item.label}-${RUNS[index]}`}
                  cx={xAt(index)}
                  cy={yAt(value)}
                  r="4"
                  fill={item.color}
                />
              ))}
            </g>
          );
        })}

        {crossoverIndex > 0 ? (
          <g>
            <line
              x1={xAt(crossoverIndex)}
              x2={xAt(crossoverIndex)}
              y1={pad.top}
              y2={pad.top + plotH}
              stroke="rgba(255,255,255,0.28)"
              strokeDasharray="4 4"
            />
            <text
              x={xAt(crossoverIndex) + 8}
              y={pad.top + 16}
              fill="rgba(255,255,255,0.7)"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              fontSize="12"
            >
              {crossoverLabel}
            </text>
          </g>
        ) : null}
      </svg>

      <figcaption className="text-v1-body-sm text-v1-frost/60">
        {caption}
      </figcaption>
    </figure>
  );
}

export function HostingCostChart() {
  const inngest = RUNS.map((runs) => inngestBill(runs, 0));
  const compute = RUNS.map((runs) => inngestBill(runs, runs * COMPUTE_PER_RUN));
  const trigger = RUNS.map((runs) => triggerBill(runs, 0.0000338));

  return (
    <Chart
      title="Monthly bill as runs grow"
      series={[
        {
          label: "Inngest, your hosting",
          color: INNGEST_GREEN,
          values: inngest,
        },
        {
          label: "Inngest compute, 1 vCPU / 1 GB",
          color: INNGEST_COMPUTE,
          values: compute,
          dashed: true,
        },
        {
          label: "Trigger.dev Small 1x",
          color: TRIGGER_RED,
          values: trigger,
        },
      ]}
      crossoverLabel="Trigger.dev passes both Inngest options"
      caption="Same workload at every point: a five-step run with 30 seconds of compute. Inngest on your own hosting is billed for executions. Inngest compute adds $0.000011 per vCPU-second and $0.000003 per GB-second at 1 vCPU and 1 GB. Trigger.dev is billed for Small 1x compute seconds plus $0.000025 per run. Trigger.dev starts cheaper, then passes both Inngest options as volume grows."
    />
  );
}
