// v1 Pricing plans + comparison-table feature rows.
// Paid plans are a monthly usage commitment. Executions and sandbox
// compute spend it; add-ons are billed separately. See PricingCalculator.tsx.

export const PLAN_NAMES = {
  hobby: "Free",
  pro: "Pro",
  business: "Business",
  enterprise: "Enterprise",
} as const;

export type PlanName = typeof PLAN_NAMES[keyof typeof PLAN_NAMES];

export interface Plan {
  name: PlanName;
  description: string;
  cost: {
    startsAt?: boolean;
    basePrice: number | string;
    period?: string;
    includedRuns: number | string;
    additionalRunsPrice: number | string | null;
    additionalRunsRate?: number | null;
    includedSteps: number | string;
    additionalStepsPrice: number | string | null;
    additionalStepsRate?: number | null;
    includedConcurrency: number | string;
    additionalConcurrencyPrice: number | string | null;
    additionalConcurrencyRate?: number | null;
    includedUsers: number | string;
    additionalUsersPrice: number | string | null;
    additionalUsersRate?: number | null;
    includedWorkers?: number | string;
    additionalWorkersPrice?: number | string | null;
    additionalWorkersRate?: number | null;
  };
  /** Caption beneath the price (e.g. "No credit card required"). */
  priceCaption: string;
  /**
   * Rate strip under the card CTA. `emphasis` is the dollar amount.
   * `lead` sits before it, `tail` after.
   */
  rateBand?: { lead?: string; emphasis: string; tail?: string };
  cta: { href: string; text: string };
  /** Feature bullets below the CTA, grouped by `category` on the card.
   *  `value`, when set, renders bold before the label — e.g. **50k**
   *  executions. `note`, when set, renders below in a smaller, lighter
   *  weight. */
  features: {
    category: "Usage" | "Included" | "Add-ons";
    value?: string;
    text: string;
    note?: string;
  }[];
  /** Tags / badges (e.g. "POPULAR"). */
  badge?: string;
}

const SIGNUP =
  process.env.NEXT_PUBLIC_SIGNUP_URL ?? "https://app.inngest.com/sign-up";

export const PLANS: Plan[] = [
  {
    name: PLAN_NAMES.hobby,
    description: "Start free and prove it before production.",
    cost: {
      basePrice: 0,
      period: "mo",
      includedRuns: 50_000,
      additionalRunsPrice: null,
      additionalRunsRate: null,
      includedSteps: 5,
      additionalStepsPrice: null,
      additionalStepsRate: null,
      includedConcurrency: 5,
      additionalConcurrencyPrice: null,
      additionalConcurrencyRate: null,
      includedUsers: 5,
      additionalUsersPrice: null,
      additionalUsersRate: null,
      includedWorkers: 3,
      additionalWorkersPrice: null,
      additionalWorkersRate: null,
    },
    priceCaption: "No credit card required",
    rateBand: { emphasis: "50k", tail: "executions per month" },
    cta: {
      href: `${SIGNUP}?ref=pricing-card-hobby`,
      text: "Start Free",
    },
    features: [
      { category: "Included", value: "5", text: "seats" },
      { category: "Included", value: "5", text: "concurrent steps" },
      { category: "Included", value: "Free", text: "Outcome-Based Scoring" },
      { category: "Included", value: "50", text: "realtime connections" },
      { category: "Included", value: "24 hour", text: "trace history" },
      { category: "Included", value: "2", text: "key queues" },
    ],
  },
  {
    name: PLAN_NAMES.pro,
    description: "Everything you need for your first production project.",
    cost: {
      startsAt: true,
      basePrice: 99,
      period: "mo",
      includedRuns: 1_000_000,
      additionalRunsPrice: 50,
      additionalRunsRate: 1_000_000,
      includedSteps: 5,
      additionalStepsPrice: 4,
      additionalStepsRate: 200_000,
      includedConcurrency: 100,
      additionalConcurrencyPrice: 25,
      additionalConcurrencyRate: 25,
      includedUsers: 15,
      additionalUsersPrice: 10,
      additionalUsersRate: 1,
      includedWorkers: 20,
      additionalWorkersPrice: 10,
      additionalWorkersRate: 1,
    },
    priceCaption: "",
    rateBand: { emphasis: "$50/M", tail: "executions from 2M+" },
    cta: {
      href: `${SIGNUP}?ref=pricing-card-pro`,
      text: "Get Started",
    },
    features: [
      { category: "Included", value: "15", text: "seats" },
      { category: "Included", value: "100", text: "concurrent steps" },
      { category: "Included", value: "Free", text: "Outcome-Based Scoring" },
      { category: "Included", value: "1000", text: "realtime connections" },
      { category: "Included", value: "7 day", text: "trace history" },
      { category: "Included", value: "100", text: "concurrent sandboxes" },
      { category: "Included", value: "8", text: "key queues" },
      { category: "Add-ons", text: "Concurrency, workers, seats, spans" },
    ],
    badge: "POPULAR",
  },
  {
    name: PLAN_NAMES.business,
    description: "For growing teams that want greater cost efficiency.",
    cost: {
      startsAt: true,
      basePrice: 499,
      period: "mo",
      includedRuns: 10_000_000,
      additionalRunsPrice: 35,
      additionalRunsRate: 1_000_000,
      includedSteps: 5,
      additionalStepsPrice: 4,
      additionalStepsRate: 200_000,
      includedConcurrency: 500,
      additionalConcurrencyPrice: 25,
      additionalConcurrencyRate: 25,
      includedUsers: 30,
      additionalUsersPrice: 10,
      additionalUsersRate: 1,
      includedWorkers: 100,
      additionalWorkersPrice: 10,
      additionalWorkersRate: 1,
    },
    priceCaption: "",
    rateBand: { emphasis: "$35/M", tail: "executions" },
    cta: {
      href: `${SIGNUP}?ref=pricing-card-business`,
      text: "Get Started",
    },
    features: [
      { category: "Included", value: "30", text: "seats" },
      { category: "Included", value: "500", text: "concurrent steps" },
      { category: "Included", value: "Free", text: "Outcome-Based Scoring" },
      { category: "Included", value: "5000", text: "realtime connections" },
      { category: "Included", value: "14 day", text: "trace history" },
      { category: "Included", value: "1,000", text: "concurrent sandboxes" },
      { category: "Included", value: "16", text: "key queues" },
      { category: "Add-ons", text: "Concurrency, workers, seats, spans, HIPAA" },
      { category: "Add-ons", text: "Datadog / advanced observability" },
    ],
  },
  {
    name: PLAN_NAMES.enterprise,
    description: "Additional security and support with greatest savings.",
    cost: {
      basePrice: "Custom",
      includedRuns: "Custom",
      additionalRunsPrice: "Custom",
      additionalRunsRate: null,
      includedSteps: "Custom",
      additionalStepsPrice: "Custom",
      additionalStepsRate: null,
      includedConcurrency: 500,
      additionalConcurrencyPrice: "Custom",
      additionalConcurrencyRate: null,
      includedUsers: "Custom",
      additionalUsersPrice: "Custom",
      additionalUsersRate: null,
      includedWorkers: "Unlimited",
      additionalWorkersPrice: "Custom",
      additionalWorkersRate: null,
    },
    priceCaption: "Contact us to learn more",
    rateBand: {
      lead: "discounts to",
      emphasis: "$15/M",
      tail: "executions",
    },
    cta: {
      href: "/contact?ref=pricing-card-enterprise",
      text: "Contact Us",
    },
    features: [
      { category: "Included", value: "Custom", text: "seats" },
      { category: "Included", value: "Custom", text: "concurrent steps" },
      { category: "Included", value: "Free", text: "Outcome-Based Scoring" },
      { category: "Included", value: "Custom", text: "realtime connections" },
      { category: "Included", value: "90 day", text: "trace history" },
      { category: "Included", value: "Custom", text: "concurrent sandboxes" },
      { category: "Included", value: "Custom", text: "key queues" },
      { category: "Included", text: "Datadog and advanced observability included" },
      { category: "Included", text: "SAML, RBAC, audit trails" },
      { category: "Included", text: "HIPAA included" },
      { category: "Included", text: "Dedicated Slack channel" },
      { category: "Included", text: "Dedicated account management" },
    ],
  },
];

export function getPlan(name: PlanName): Plan {
  const plan = PLANS.find((p) => p.name === name);
  if (!plan) throw new Error(`Unknown plan ${name}`);
  return plan;
}

// ─────────────────────────────────────────────────────────────────
//  Comparison table
// ─────────────────────────────────────────────────────────────────

export type FeatureCell =
  | string
  | boolean
  | { value: string; description?: string };

export interface FeatureSection {
  key: string;
  name: string;
}

export interface Feature {
  name: string;
  description?: string;
  section: string;
  plans: Partial<Record<PlanName, FeatureCell>>;
}

export const FEATURE_SECTIONS: FeatureSection[] = [
  { key: "platform", name: "Platform" },
  { key: "events", name: "Events" },
  { key: "realtime", name: "Realtime" },
  { key: "observability", name: "Observability" },
  { key: "sandboxes", name: "Sandboxes" },
];

export const FEATURES: Feature[] = [
  {
    name: "Monthly commitment",
    description: "Minimum monthly spend. Executions and sandbox compute draw it down.",
    section: "platform",
    plans: {
      [PLAN_NAMES.hobby]: "$0",
      [PLAN_NAMES.pro]: "$99 /mo",
      [PLAN_NAMES.business]: "$499 /mo",
      [PLAN_NAMES.enterprise]: "Custom",
    },
  },
  {
    name: "Executions",
    description: "A run or a step.",
    section: "platform",
    plans: {
      [PLAN_NAMES.hobby]: "50k / month",
      [PLAN_NAMES.pro]: {
        value: "$99 per million",
        description: "then $50 per million",
      },
      [PLAN_NAMES.business]: "$35 per million",
      [PLAN_NAMES.enterprise]: {
        value: "From $25 per million",
        description: "down to $15 per million",
      },
    },
  },
  {
    name: "Sandbox compute",
    description: "vCPU and memory. Same rate on Pro and Business, spent from the commitment.",
    section: "sandboxes",
    plans: {
      [PLAN_NAMES.hobby]: false,
      [PLAN_NAMES.pro]: {
        value: "$0.000011 / vCPU-sec",
        description: "$0.000003 / GB-sec",
      },
      [PLAN_NAMES.business]: {
        value: "$0.000011 / vCPU-sec",
        description: "$0.000003 / GB-sec",
      },
      [PLAN_NAMES.enterprise]: {
        value: "Same rates",
        description: "volume discounts available",
      },
    },
  },
  {
    name: "Events",
    description: "Received and processed with each execution",
    section: "events",
    plans: {
      [PLAN_NAMES.hobby]: "Free, up to 10 per execution.",
      [PLAN_NAMES.pro]: "Free, up to 10 per execution.",
      [PLAN_NAMES.business]: "Free, up to 10 per execution.",
      [PLAN_NAMES.enterprise]: "Free, up to 10 per execution.",
    },
  },
  {
    name: "Outcome-based scoring",
    section: "observability",
    plans: {
      [PLAN_NAMES.hobby]: "Free, up to 10 per run.",
      [PLAN_NAMES.pro]: "Free, up to 10 per run.",
      [PLAN_NAMES.business]: "Free, up to 10 per run.",
      [PLAN_NAMES.enterprise]: "Free, up to 10 per run.",
    },
  },
  {
    name: "Seats",
    description: "Develop with your entire team",
    section: "platform",
    plans: {
      [PLAN_NAMES.hobby]: "5 included",
      [PLAN_NAMES.pro]: { value: "15 included", description: "then $10/seat" },
      [PLAN_NAMES.business]: { value: "30 included", description: "then $10/seat" },
      [PLAN_NAMES.enterprise]: "Custom",
    },
  },
  {
    name: "Extra concurrency",
    description: "Concurrent steps above the amount included on the plan, up to 1,000",
    section: "platform",
    plans: {
      [PLAN_NAMES.hobby]: false,
      [PLAN_NAMES.pro]: "$25 per 25",
      [PLAN_NAMES.business]: "$25 per 25",
      [PLAN_NAMES.enterprise]: "Custom",
    },
  },
  {
    name: "Workers",
    description: "Low latency always-connected workers",
    section: "platform",
    plans: {
      [PLAN_NAMES.hobby]: "3 included",
      [PLAN_NAMES.pro]: { value: "20 included", description: "then $10 each" },
      [PLAN_NAMES.business]: { value: "100 included", description: "then $10 each" },
      [PLAN_NAMES.enterprise]: "Custom",
    },
  },
  {
    name: "Span data",
    description: "Included trace data, then an add-on",
    section: "observability",
    plans: {
      [PLAN_NAMES.hobby]: "500 MB included",
      [PLAN_NAMES.pro]: { value: "5 GB included", description: "then add-on" },
      [PLAN_NAMES.business]: { value: "25 GB included", description: "then add-on" },
      [PLAN_NAMES.enterprise]: "Custom",
    },
  },
  {
    name: "Advanced observability",
    description: "Integration with Datadog, etc",
    section: "observability",
    plans: {
      [PLAN_NAMES.hobby]: false,
      [PLAN_NAMES.pro]: false,
      [PLAN_NAMES.business]: "$300",
      [PLAN_NAMES.enterprise]: true,
    },
  },
  {
    name: "HIPAA",
    description: "BAAs for healthcare compliance",
    section: "platform",
    plans: {
      [PLAN_NAMES.hobby]: false,
      [PLAN_NAMES.pro]: false,
      [PLAN_NAMES.business]: "Add-on",
      [PLAN_NAMES.enterprise]: true,
    },
  },
  {
    name: "Key queues",
    description: "Separate scheduling per concurrency key",
    section: "platform",
    plans: {
      [PLAN_NAMES.hobby]: "2",
      [PLAN_NAMES.pro]: "8",
      [PLAN_NAMES.business]: "16",
      [PLAN_NAMES.enterprise]: "Custom",
    },
  },
  {
    name: "Concurrent steps",
    description: "Steps running at the same time. Pro and Business can add more, up to 1,000.",
    section: "platform",
    plans: {
      [PLAN_NAMES.hobby]: "5 included",
      [PLAN_NAMES.pro]: "100 included",
      [PLAN_NAMES.business]: "500 included",
      [PLAN_NAMES.enterprise]: "Custom",
    },
  },
  {
    name: "Maximum run length",
    description: "Total lifetime of a function run, including sleeps and waits",
    section: "platform",
    plans: {
      [PLAN_NAMES.hobby]: "30 days",
      [PLAN_NAMES.pro]: "90 days",
      [PLAN_NAMES.business]: "366 days",
      [PLAN_NAMES.enterprise]: "Custom",
    },
  },
  {
    name: "Serverless workers",
    description: "Serverless endpoints for your apps",
    section: "platform",
    plans: {
      [PLAN_NAMES.hobby]: "Unlimited",
      [PLAN_NAMES.pro]: "Unlimited",
      [PLAN_NAMES.business]: "Unlimited",
      [PLAN_NAMES.enterprise]: "Unlimited",
    },
  },
  {
    name: "SAML, RBAC, and audit trails",
    section: "platform",
    plans: {
      [PLAN_NAMES.hobby]: false,
      [PLAN_NAMES.pro]: false,
      [PLAN_NAMES.business]: false,
      [PLAN_NAMES.enterprise]: true,
    },
  },
  {
    name: "Dedicated slack channel",
    description: "Direct P0 support from our team",
    section: "platform",
    plans: {
      [PLAN_NAMES.hobby]: false,
      [PLAN_NAMES.pro]: false,
      [PLAN_NAMES.business]: false,
      [PLAN_NAMES.enterprise]: true,
    },
  },
  {
    name: "Queue depth",
    description: "Maximum events queued awaiting execution",
    section: "events",
    plans: {
      [PLAN_NAMES.hobby]: "100k included",
      [PLAN_NAMES.pro]: "1m included",
      [PLAN_NAMES.business]: "10m included",
      [PLAN_NAMES.enterprise]: "Custom",
    },
  },
  {
    name: "Event size",
    description: "Size of a single event",
    section: "events",
    plans: {
      [PLAN_NAMES.hobby]: "256 KiB",
      [PLAN_NAMES.pro]: "3 MiB",
      [PLAN_NAMES.business]: "3 MiB",
      [PLAN_NAMES.enterprise]: "Custom",
    },
  },
  {
    name: "Batch capacity",
    description: "Number of events in a single batch",
    section: "events",
    plans: {
      [PLAN_NAMES.hobby]: "5",
      [PLAN_NAMES.pro]: "100",
      [PLAN_NAMES.business]: "500",
      [PLAN_NAMES.enterprise]: "Custom",
    },
  },
  {
    name: "Batch timeout",
    description: "Time to wait for a batch to be full",
    section: "events",
    plans: {
      [PLAN_NAMES.hobby]: "30 seconds",
      [PLAN_NAMES.pro]: "5 minutes",
      [PLAN_NAMES.business]: "5 minutes",
      [PLAN_NAMES.enterprise]: "Custom",
    },
  },
  {
    name: "Realtime connections",
    section: "realtime",
    plans: {
      [PLAN_NAMES.hobby]: "50",
      [PLAN_NAMES.pro]: "1000",
      [PLAN_NAMES.business]: "5000",
      [PLAN_NAMES.enterprise]: "Custom",
    },
  },
  {
    name: "Realtime messages",
    section: "realtime",
    plans: {
      [PLAN_NAMES.hobby]: "250k per day",
      [PLAN_NAMES.pro]: "1m per day",
      [PLAN_NAMES.business]: "5m per day",
      [PLAN_NAMES.enterprise]: "Custom",
    },
  },
  {
    name: "Metrics granularity",
    description: "Real-time function metrics",
    section: "observability",
    plans: {
      [PLAN_NAMES.hobby]: "30 minutes",
      [PLAN_NAMES.pro]: "15 minutes",
      [PLAN_NAMES.business]: "1 minute",
      [PLAN_NAMES.enterprise]: "1 minute",
    },
  },
  {
    name: "Trace and log history",
    description: "Tracing for every function run",
    section: "observability",
    plans: {
      [PLAN_NAMES.hobby]: "24 hours",
      [PLAN_NAMES.pro]: "7 days",
      [PLAN_NAMES.business]: "14 days",
      [PLAN_NAMES.enterprise]: "90 days",
    },
  },
  {
    name: "Trace and log exports",
    description: "Push traces and logs to other systems",
    section: "observability",
    plans: {
      [PLAN_NAMES.hobby]: false,
      [PLAN_NAMES.pro]: false,
      [PLAN_NAMES.business]: false,
      [PLAN_NAMES.enterprise]: true,
    },
  },
  {
    name: "Max sandbox duration",
    description: "Longest a single sandbox can run",
    section: "sandboxes",
    plans: {
      [PLAN_NAMES.hobby]: false,
      [PLAN_NAMES.pro]: "24 hours",
      [PLAN_NAMES.business]: "24 hours",
      [PLAN_NAMES.enterprise]: "Custom",
    },
  },
  {
    name: "Concurrent sandboxes",
    description: "Sandboxes running at the same time",
    section: "sandboxes",
    plans: {
      [PLAN_NAMES.hobby]: false,
      [PLAN_NAMES.pro]: "100",
      [PLAN_NAMES.business]: "1,000",
      [PLAN_NAMES.enterprise]: "Custom",
    },
  },
];
