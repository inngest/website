import type { FaqSchemaInput } from "@/utils/v1/structuredData";

/**
 * FAQPage structured data for /compare-to-trigger-dev. The page answers
 * these in its section headers and copy rather than an accordion, so every
 * sentence here must also appear on the page. Update both together.
 */
export const FAQS: FaqSchemaInput[] = [
  {
    question: "Where does your code run?",
    answer:
      "Inngest can call your functions inside the app you already deploy, so your hosting, dependencies, secrets and region stay as they are. Inngest compute, in early access for select new accounts, can run that app for you. Trigger.dev deploys your tasks to its own machines by default and bills for the compute seconds they use. Trigger.dev can also be self-hosted if you'd rather not use its managed machines.",
  },
  {
    question: "Can Inngest run steps longer than your host's request timeout?",
    answer:
      "Yes. With Connect, steps can run for up to two hours without being subject to your host's HTTP request timeout. Serving functions over HTTP ties each step to your host's request timeout. A whole run can still span many steps and last up to 30 days on Free, 90 days on Pro and 366 days on Business, including time spent sleeping or waiting. Trigger.dev tasks run on Trigger.dev machines, so your host's request timeout is not in the path. Runs have no maximum duration unless you set one.",
  },
  {
    question: "How does each platform manage multi-tenant workloads?",
    answer:
      "You set flow control on each Inngest function, with options for step concurrency, throttling, rate limiting, batching, singleton, debounce, priority and multi-tenancy. A concurrency key scoped to a tenant ID caps that tenant's share, so one customer's backlog doesn't hold up everyone else's. Waiting runs don't use a concurrency slot. Trigger.dev also supports per-tenant concurrency keys, and its plans cap concurrent runs.",
  },
  {
    question: "What do Inngest and Trigger.dev cost?",
    answer:
      "Paid plans start at $99 a month on Inngest and $10 a month on Trigger.dev, but the two platforms use different billing models. Inngest bills for executions: each run plus each step. Inngest compute, in early access, also bills for vCPU and memory, and both draw down the plan's monthly commitment. Trigger.dev bills for compute seconds by machine size, plus a fee per run.",
  },
  {
    question: "Which one should you choose?",
    answer:
      "Choose Inngest if you want durable execution in the app you already run, with flow control declared in code. Choose Trigger.dev if you'd rather use managed compute and choose a machine size per task.",
  },
];
