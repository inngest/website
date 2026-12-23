import { type Metadata } from "next";
import { generateMetadata } from "src/utils/social";

import CompareToTriggerDev from "@/components/v1/pages/CompareToTriggerDev";
import {
  JsonLdScript,
  pageSchemas,
  schemaGraph,
} from "@/utils/v1/structuredData";

const title = "Inngest vs Trigger.dev: Optionality in Where Your Code Runs";
const description =
  "Inngest vs Trigger.dev, compared on where your code runs, steps that outlast your host timeout, multi-tenant flow control, and what each plan really costs.";

const structuredData = schemaGraph(
  pageSchemas({
    path: "/compare-to-trigger-dev",
    title,
    description,
    crumb: "Inngest vs Trigger.dev",
  }),
  {
    "@type": "FAQPage",
    "@id": "https://www.inngest.com/compare-to-trigger-dev#faq",
    mainEntity: [
      {
        "@type": "Question",
        name: "Where does your code run?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Inngest can call your functions inside the app you already deploy, so your hosting, dependencies, secrets and region stay as they are, or run that app on Inngest compute. Trigger.dev deploys your tasks to its own machines by default, or you can self-host. Inngest bills for executions: each run plus each step. Trigger.dev bills for compute seconds by machine size, plus a fee per run.",
        },
      },
      {
        "@type": "Question",
        name: "Can Inngest run steps longer than your host's request timeout?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. With Connect, steps can run for up to two hours without being subject to your host's HTTP request timeout. Serving functions over HTTP ties each step to your host's request timeout. A whole run can still span many steps and last up to 30 days on Free, 90 days on Pro and 366 days on Business, including time spent sleeping or waiting. Inngest compute can host that same app, so your host's request timeout is not in the path. A step can still run for up to two hours. Trigger.dev tasks run on Trigger.dev machines, so your host's request timeout is not in the path. Runs have no maximum duration unless you set one.",
        },
      },
      {
        "@type": "Question",
        name: "How does each platform manage multi-tenant workloads?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You set flow control on each Inngest function, with options for step concurrency, throttling, rate limiting, batching, singleton, debounce, priority and multi-tenancy. A concurrency key scoped to a tenant ID caps that tenant's share, so one customer's backlog doesn't hold up everyone else's. Waiting runs don't use a concurrency slot. Trigger.dev also supports per-tenant concurrency keys, and its plans cap concurrent runs.",
        },
      },
      {
        "@type": "Question",
        name: "What do Inngest and Trigger.dev cost?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Paid plans start at $99 a month on Inngest and $10 a month on Trigger.dev, but the two platforms use different billing models. Inngest bills executions: each run plus each step. On your own hosting, that is the Inngest bill. On Inngest compute, Inngest also bills $0.000011 per vCPU-second and $0.000003 per GB-second. Trigger.dev bills compute seconds by machine size, plus a fee per run.",
        },
      },
      {
        "@type": "Question",
        name: "Which one should you choose?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Choose Inngest if you want durable execution in the app you already run, or on Inngest compute, with flow control declared in code. Choose Trigger.dev if you'd rather use managed compute and choose a machine size per task.",
        },
      },
    ],
  }
);

export const metadata: Metadata = generateMetadata({
  title,
  description,
});

export default function Page() {
  return (
    <>
      <JsonLdScript data={structuredData} />
      <CompareToTriggerDev />
    </>
  );
}
