import ButtonLink from "@/components/v1/ButtonLink";
import InlineCode from "@/components/v1/sections/shared/InlineCode";
import StippleCtaSection from "@/components/v1/sections/shared/StippleCtaSection";

export default function StartWithOne() {
  return (
    <StippleCtaSection
      headingId="wf-engine-start-heading"
      headingClassName="normal-case"
      heading="Start with one workflow, not a migration"
      body={
        <>
          Move one job that has caused a double charge or a stuck record, wrap
          each operation in <InlineCode>step.run</InlineCode>, and read the
          trace.
        </>
      }
    >
      <ButtonLink
        href="/sign-up?ref=workflow-engine"
        prefetch={false}
        variant="primary"
      >
        Create a free account
      </ButtonLink>
    </StippleCtaSection>
  );
}
