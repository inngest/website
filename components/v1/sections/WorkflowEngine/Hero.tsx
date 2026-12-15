"use client";

import SplitHero from "@/components/v1/sections/shared/SplitHero";
import WorkflowEngineDotsCanvas from "@/components/v1/sections/WorkflowEngine/WorkflowEngineDotsCanvas";

export default function Hero() {
  return (
    <SplitHero
      docsHref="/docs/durable-execution/durable-workflows?ref=workflow-engine"
      signupHref="/sign-up?ref=workflow-engine"
      breadcrumbs={[{ label: "Use Cases" }, { label: "Workflow Engine" }]}
      headlineId="wf-engine-hero-headline"
      headlineCase="sentence"
      srHeadline="A workflow engine for TypeScript and Node.js, without the infrastructure."
      leftHeadlineLines={[
        "A workflow engine",
        "for TypeScript",
        "and Node.js",
      ]}
      rightHeadline={
        <>
          <span className="block">Without the</span>
          <span className="block">infrastructure.</span>
        </>
      }
      bodyLines={[
        "A workflow engine runs a multi-step job to",
        "completion across crashes and retries.",
        "Inngest runs one as TypeScript functions",
        "inside the app you already deploy, with no",
        "cluster or worker fleet to stand up.",
      ]}
      canvas={({ isDesktop }) =>
        isDesktop && (
          <WorkflowEngineDotsCanvas className="block h-full w-full" />
        )
      }
    />
  );
}
