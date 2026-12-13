import { type Metadata } from "next";

import { generateMetadata } from "src/utils/social";
import ChangelogV1 from "@/components/v1/pages/Changelog";
import {
  JsonLdScript,
  pageSchemas,
  schemaGraph,
} from "@/utils/v1/structuredData";

const title = "Changelog - Latest Updates & Releases";
const description =
  "Follow every Inngest product update: new SDK releases, platform features, integrations, and improvements shipped continuously.";

export const metadata: Metadata = generateMetadata({ title, description });

const structuredData = schemaGraph(
  pageSchemas({
    path: "/changelog",
    title,
    description,
    crumb: "Changelog",
    type: "CollectionPage",
  })
);

export default function Page() {
  return (
    <>
      <JsonLdScript data={structuredData} />
      <ChangelogV1 />
    </>
  );
}
