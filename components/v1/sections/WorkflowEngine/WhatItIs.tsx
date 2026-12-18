import Link from "@/components/v1/Link";
import Section from "@/components/v1/sections/shared/Section";
import SectionHeader from "@/components/v1/sections/shared/SectionHeader";

export default function WhatItIs() {
  return (
    <Section aria-labelledby="wf-engine-what-heading" className="relative">
      <SectionHeader
        id="wf-engine-what-heading"
        titleClassName="normal-case text-balance max-w-[18em]"
        title="What a workflow engine is, and what it replaces in a Node.js backend"
        body={
          <>
            A workflow engine is software that executes a defined multi-step
            process and records the state of each step, so a run completes
            across crashes, deploys and restarts instead of starting over.{" "}
            <Link
              href="/blog/how-durable-workflow-engines-work?ref=workflow-engine"
              underline
            >
              How a durable workflow engine works
            </Link>{" "}
            goes through the mechanism in more depth.
          </>
        }
        bodyClassName="max-w-[760px]"
      />
    </Section>
  );
}
