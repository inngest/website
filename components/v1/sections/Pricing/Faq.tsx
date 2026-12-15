import SharedFaq, { type Faq as FaqItem } from "@/components/v1/sections/AI/Faq";

const FAQS: FaqItem[] = [
  {
    id: "what-is-execution",
    question: 'What counts as one "execution"?',
    answer:
      "An execution is metered per function run and per step inside that run. A function with 5 step.run() calls uses 6 executions total — 1 for the run, 5 for the steps. If you're estimating usage, count steps, not just runs.",
  },
  {
    id: "typical-workflow-executions",
    question: "How many executions does a typical workflow use?",
    answer:
      "It depends heavily on step count. A simple 2-3 step job might use 3-4 executions per run. A multi-step AI agent with tool calls, retries, or sub-agent handoffs can use significantly more — often 10+ executions per run. Model your usage against your actual step count, not the headline execution number.",
  },
  {
    id: "exceed-included-runs",
    question: "What happens when I exceed my plan's included executions?",
    answer:
      "You always pay at least the plan's monthly commitment. Usage past that commitment is billed at the plan's execution rate: $50 per million on Pro after the first million, and a flat $35 per million on Business. Pro and Business do not get a further discount as volume grows. That lower rate is the reason to move up a plan, and Enterprise is where executions discount from $25 per million down to $15. On Free, execution pauses at 50k for the month.",
  },
  {
    id: "which-limits",
    question: "Which limits are most likely to affect me?",
    answer:
      "Executions are the usual one, and concurrency is the other. A team can need Business or Enterprise for concurrent steps even when execution volume is still small. Pro and Business stop at 1,000 concurrent steps. Seats and workers work the same way. Events are free up to 10 per execution, and scores are free up to 10 per run.",
  },
  {
    id: "bill-change",
    question: "Can my bill change from month to month?",
    answer:
      "Yes. You pay at least the monthly commitment. Executions and sandbox compute above it, plus any add-ons, change the total from month to month.",
  },
  {
    id: "included-vs-addon",
    question: "What's included versus billed as an add-on?",
    answer:
      "The monthly commitment covers executions and sandbox compute. Seats, extra concurrency, workers, and span data are add-ons, billed separately. Advanced observability and HIPAA are Business add-ons. Events and scores are included up to 10 per execution and 10 per run.",
  },
  {
    id: "compare-temporal-trigger",
    question:
      "How does Inngest's pricing model compare to Temporal's or Trigger.dev's?",
    answer:
      'The three vendors bill on different units. Temporal charges per "action" — a workflow start plus one charge for every step (called an activity) inside it, so cost rises directly with how many steps a run has. Trigger.dev charges a flat per-run fee plus metered wall-clock compute time, so a slower step (a bigger file, a slow API call) raises the bill even at the same step count.',
  },
  {
    id: "which-vendor-cheapest",
    question: "Which vendor is cheapest for my workload?",
    answer:
      "It depends on how many steps your typical run has and how long each step takes to execute — that's the number to check before comparing sticker prices, not the headline monthly rate. A third-party cost comparison modeled 500,000 runs/month at 4 steps each against each vendor's published rates and found the ranking can flip depending on step count and compute duration per step — so we'd recommend running your own numbers against your actual workflow shape rather than relying on any one published comparison, including this one.",
  },
  {
    id: "why-cost-differs",
    question:
      "Why might the same workload cost different amounts on different platforms?",
    answer:
      'Because "cost per run" depends on three separate variables that each vendor weights differently: step count, compute time per step, and whether overage is metered continuously or in fixed tiers. A workflow with few, fast steps and one with many, slow steps won\'t rank vendors the same way.',
  },
  {
    id: "swap-plans",
    question: "Can I switch plans later?",
    answer:
      "Yes. You can upgrade from Free to Pro or Business at any time, and switch to Enterprise once you need custom scale, SAML, or dedicated support. Plan changes take effect immediately and prorate the current billing cycle.",
  },
  {
    id: "self-host",
    question: "Can I self-host Inngest?",
    answer:
      "Yes. Inngest is open-source and can be self-hosted. The cloud product adds managed infrastructure, observability, and reliability on top — but the core engine is yours to run.",
  },
  {
    id: "billing-questions",
    question: "I have other billing questions. How do I get in touch?",
    answer:
      "Email us at support@inngest.com or open a support ticket from the dashboard. Pro and Enterprise customers get faster SLAs on billing and account questions.",
    link: { label: "Contact sales", href: "/contact?ref=pricing-faq" },
  },
];

export default function Faq() {
  return (
    <SharedFaq
      faqs={FAQS}
      heading="FAQ"
      refTag="pricing"
      className="!pt-20 sm:!pt-24 lg:!pt-16"
    />
  );
}
