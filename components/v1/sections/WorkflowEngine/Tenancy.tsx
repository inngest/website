import ButtonLink from "@/components/v1/ButtonLink";
import Link from "@/components/v1/Link";
import Section from "@/components/v1/sections/shared/Section";
import SectionHeader from "@/components/v1/sections/shared/SectionHeader";

export default function Tenancy() {
  return (
    <Section aria-labelledby="wf-engine-tenancy-heading" className="relative">
      <SectionHeader
        id="wf-engine-tenancy-heading"
        titleClassName="normal-case text-balance max-w-[14em]"
        title="Per-tenant concurrency and throttling for multi-tenant workflows"
        body={
          <>
            Key{" "}
            <Link
              href="/docs/durable-execution/flow-control/concurrency?ref=workflow-engine"
              underline
            >
              concurrency
            </Link>{" "}
            and{" "}
            <Link
              href="/docs/durable-execution/flow-control/throttling?ref=workflow-engine"
              underline
            >
              throttle
            </Link>{" "}
            on your tenant ID, and each tenant gets its own allowance, so one
            customer&rsquo;s backlog doesn&rsquo;t hold up the rest.
          </>
        }
        bodyClassName="max-w-[760px]"
        actions={
          <ButtonLink
            href="/docs/durable-execution/flow-control/multi-tenancy?ref=workflow-engine"
            variant="primary"
          >
            Multi-tenancy guide →
          </ButtonLink>
        }
      />
    </Section>
  );
}
