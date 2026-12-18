import { type Metadata } from "next";
import { generateMetadata } from "src/utils/social";

import WorkflowEngine from "@/components/v1/pages/WorkflowEngine";
import engineDotsData from "@/public/assets/v1/durable-execution-hero/dots.json";
import {
  JsonLdScript,
  pageSchemas,
  schemaGraph,
} from "@/utils/v1/structuredData";

// WorkflowEngineDotsCanvas reads this manifest on mount; inline it in
// the SSR HTML so the swirl paints on the first frame.
const ENGINE_DOTS_JSON = JSON.stringify(engineDotsData);

const title =
  "A Workflow Engine for TypeScript and Node.js, Without the Infrastructure";
const description =
  "A workflow engine runs a multi-step job to completion across crashes and retries. Inngest runs one as TypeScript functions inside the app you already deploy, with no cluster or worker fleet to stand up.";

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

// Static route — takes precedence over /uses/[case] for this slug.
// Not in the header nav; indexable and listed in the sitemap.
export default function Page() {
  return (
    <>
      <JsonLdScript data={structuredData} />
      <script
        id="wf-engine-dots-data"
        type="application/json"
        dangerouslySetInnerHTML={{ __html: ENGINE_DOTS_JSON }}
      />
      <WorkflowEngine />
    </>
  );
}
