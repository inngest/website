import { type Metadata } from "next";
import { generateMetadata } from "src/utils/social";
import TwelveDaysOfWorkflows from "@/components/v1/pages/TwelveDaysOfWorkflows";
import {
  JsonLdScript,
  pageSchemas,
  schemaGraph,
} from "@/utils/v1/structuredData";

const title = "12 Days of [weird] workflows";
const description =
  "Twelve doors. Twelve lessons to make all your weird workflows durable. A new door opens every day, December 7–18.";

const structuredData = schemaGraph(
  pageSchemas({
    path: "/12-days-of-workflows",
    title,
    description,
    crumb: "12 Days of Workflows",
  })
);

/**
 * Live and indexable, and listed in the sitemap. Its subpages (/live,
 * /raffle-rules, /team) stay noindex in their own metadata and out of
 * the sitemap.
 */
export const metadata: Metadata = {
  ...generateMetadata({
    title,
    // 16:9 share image from the "Luma - coral A" doors art in the Long
    // Running Campaign Figma file (1920 × 1080).
    image: "/assets/v1/12-days/og.jpg",
    description,
  }),
};

export default function Page() {
  return (
    <>
      <JsonLdScript data={structuredData} />
      <TwelveDaysOfWorkflows />
    </>
  );
}
