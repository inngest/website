import { type Metadata } from "next";
import { generateMetadata } from "src/utils/social";

import CompareToTriggerDev from "@/components/v1/pages/CompareToTriggerDev";
import { FAQS } from "@/components/v1/sections/CompareTriggerDev/faqs";
import {
  JsonLdScript,
  faqSchema,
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
  faqSchema("/compare-to-trigger-dev", FAQS)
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
