import { type Metadata } from "next";
import { generateMetadata } from "src/utils/social";
import WorkflowEngine from "@/components/v1/pages/WorkflowEngine";
import {
  JsonLdScript,
  pageSchemas,
  schemaGraph,
} from "@/utils/v1/structuredData";

const title = "Workflow Engine for TypeScript and Node.js";
const description =
  "A workflow engine runs multi-step work to completion across crashes and retries. See how Inngest does it in TypeScript, on the Node.js stack you run.";

const structuredData = schemaGraph(
  pageSchemas({
    path: "/uses/workflow-engine",
    title,
    description,
    crumb: "Workflow Engine",
  })
);

export const metadata: Metadata = generateMetadata({
  title,
  description,
});

export default function Page() {
  return (
    <>
      <JsonLdScript data={structuredData} />
      <WorkflowEngine />
    </>
  );
}
