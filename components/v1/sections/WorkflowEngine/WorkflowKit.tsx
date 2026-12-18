import ButtonLink from "@/components/v1/ButtonLink";
import Link from "@/components/v1/Link";
import Section from "@/components/v1/sections/shared/Section";
import SectionHeader from "@/components/v1/sections/shared/SectionHeader";
import StoryCard from "@/components/v1/sections/shared/StoryCard";

export default function WorkflowKit() {
  return (
    <Section aria-labelledby="wf-engine-kit-heading" className="relative">
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <SectionHeader
          id="wf-engine-kit-heading"
          titleClassName="normal-case text-balance"
          title="Workflow Kit: a workflow builder for your own users"
          body={
            <>
              <Link
                href="/docs/reference/workflow-kit?ref=workflow-engine"
                underline
              >
                Workflow Kit
              </Link>{" "}
              gives your users a workflow editor built from pre-built React
              components, running on the same TypeScript SDK as your functions.{" "}
              <Link
                href="/customers/florian-works?ref=workflow-engine"
                underline
              >
                Florian Works
              </Link>{" "}
              built its own engine for fire-department HR workflows on the same
              primitives.
            </>
          }
          actions={
            <ButtonLink
              href="/docs/reference/workflow-kit?ref=workflow-engine"
              variant="primary"
            >
              Workflow Kit docs →
            </ButtonLink>
          }
        />
        <StoryCard
          href="/customers/florian-works?ref=workflow-engine"
          logo="/assets/customers/florian-works-logotype.svg"
          brand="Florian Works"
          tags={["SaaS"]}
          title="Building a mission-critical workflow engine on top of Inngest"
          body="Fire-department HR workflows, built on the same primitives."
        />
      </div>
    </Section>
  );
}
