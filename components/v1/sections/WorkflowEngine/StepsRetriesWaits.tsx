import Link from "@/components/v1/Link";
import CodeBlock, {
  type Line,
} from "@/components/v1/sections/shared/CodeBlock";
import InlineCode from "@/components/v1/sections/shared/InlineCode";
import Section from "@/components/v1/sections/shared/Section";
import SectionHeader from "@/components/v1/sections/shared/SectionHeader";
import { V1_HEADER_CONTENT_MT } from "@/components/v1/sections/shared/sectionShell";

// Same syntax palette as the other solution-page code panels.
const TOKEN_COLORS = {
  kw: "#fb5536",
  fn: "#5f7df0",
  id: "#0bdd48",
  str: "#77f19a",
  cmt: "#7c7c7c",
  punc: "#7c7c7c",
} as const;

const PROCESS_ORDER: Line[] = [
  [
    ["import", "kw"],
    [" { ", "punc"],
    ["inngest", "id"],
    [" } ", "punc"],
    ["from", "kw"],
    [" ", "punc"],
    ['"./client"', "str"],
    [";", "punc"],
  ],
  [],
  [
    ["export", "kw"],
    [" const ", "kw"],
    ["processOrder", "id"],
    [" = ", "punc"],
    ["inngest", "id"],
    [".", "punc"],
    ["createFunction", "fn"],
    ["(", "punc"],
  ],
  [
    ["  { ", "punc"],
    ["id", "fn"],
    [": ", "punc"],
    ['"process-order"', "str"],
    [", ", "punc"],
    ["triggers", "fn"],
    [": { ", "punc"],
    ["event", "fn"],
    [": ", "punc"],
    ['"shop/order.placed"', "str"],
    [" } },", "punc"],
  ],
  [
    ["  ", "punc"],
    ["async", "kw"],
    [" ({ ", "punc"],
    ["event", "id"],
    [", ", "punc"],
    ["step", "id"],
    [" }) => {", "punc"],
  ],
  [
    ["    ", "punc"],
    ["const", "kw"],
    [" ", "punc"],
    ["order", "id"],
    [" = ", "punc"],
    ["await", "kw"],
    [" ", "punc"],
    ["step", "id"],
    [".", "punc"],
    ["run", "fn"],
    ["(", "punc"],
    ['"load-order"', "str"],
    [", () =>", "punc"],
  ],
  [
    ["      ", "punc"],
    ["loadOrder", "fn"],
    ["(", "punc"],
    ["event", "id"],
    [".", "punc"],
    ["data", "id"],
    [".", "punc"],
    ["orderId", "id"],
    [")", "punc"],
  ],
  [["    );", "punc"]],
  [
    ["    ", "punc"],
    ["await", "kw"],
    [" ", "punc"],
    ["step", "id"],
    [".", "punc"],
    ["run", "fn"],
    ["(", "punc"],
    ['"charge-card"', "str"],
    [", () => ", "punc"],
    ["chargeCard", "fn"],
    ["(", "punc"],
    ["order", "id"],
    [")", "punc"],
    [");", "punc"],
  ],
  [
    ["    ", "punc"],
    ["await", "kw"],
    [" ", "punc"],
    ["step", "id"],
    [".", "punc"],
    ["run", "fn"],
    ["(", "punc"],
    ['"send-receipt"', "str"],
    [", () => ", "punc"],
    ["sendReceipt", "fn"],
    ["(", "punc"],
    ["order", "id"],
    [")", "punc"],
    [");", "punc"],
  ],
  [["  }", "punc"]],
  [[");", "punc"]],
];

export default function StepsRetriesWaits() {
  return (
    <Section
      aria-labelledby="wf-engine-steps-heading"
      className="relative"
      containerClassName="flex flex-col"
    >
      <SectionHeader
        id="wf-engine-steps-heading"
        titleClassName="normal-case text-balance max-w-[16em]"
        title="How Inngest runs durable workflows as TypeScript functions: steps, retries and waits"
        body={
          <>
            An Inngest function is a TypeScript function whose operations are
            wrapped in <InlineCode>step.run</InlineCode>. Inngest&rsquo;s
            Durable Execution saves each step&rsquo;s result as a checkpoint,
            retries a failed step on its own, and reuses completed results
            instead of running them again. Step state stays with Inngest, so
            there&rsquo;s no step value in your job payload to maintain.
          </>
        }
        bodyClassName="max-w-[760px]"
      />

      <div className={`${V1_HEADER_CONTENT_MT} max-w-[760px]`}>
        <CodeBlock
          label="process-order.ts"
          lines={PROCESS_ORDER}
          gutter={false}
          animate={false}
          caret={false}
          fontSize="16px"
          maxHeight="480px"
          maxWidth="100%"
          lgUncapHeight={false}
          tokenColors={TOKEN_COLORS}
        />
      </div>

      <p className="text-v1-body-lg-loose mt-10 max-w-[760px]">
        If one step fails, Inngest retries that step alone, and waits such as{" "}
        <InlineCode>step.sleep</InlineCode> and{" "}
        <InlineCode>step.waitForEvent</InlineCode> pause a run without a polling
        loop.{" "}
        <Link
          href="/docs/durable-execution/limits?ref=workflow-engine"
          underline
        >
          The limits page
        </Link>{" "}
        covers how long a step, a sleep and a run can last.
      </p>
    </Section>
  );
}
