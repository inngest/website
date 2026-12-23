"use client";

import SplitHero from "@/components/v1/sections/shared/SplitHero";
import DurableExecutionDotsCanvas from "@/components/v1/sections/DurableExecution/DurableExecutionDotsCanvas";

export default function Hero() {
  return (
    <SplitHero
      breadcrumbs={[{ label: "What is Durable Execution?" }]}
      palette="blue"
      desktopMinHeightClassName="lg:min-h-[880px]"
      headlineId="de-hero-headline"
      srHeadline="Code that finishes, without extra workers."
      leftHeadlineLines={["Code That", "Finishes,"]}
      rightHeadline={
        <>
          <span className="block">Without</span>
          <span className="block">Extra</span>
          <span className="block">Workers.</span>
        </>
      }
      bodyLines={[
        "Durable execution means background jobs that",
        "survive failure, with Inngest managing their",
        "state. When an LLM outage, an API timeout,",
        "a server restart, or a traffic spike interrupts",
        "a run, the run picks up where it stopped",
        "instead of starting over. Inngest makes every",
        "function durable without leaving your codebase.",
      ]}
      docsHref="/docs/durable-execution/durable-workflows?ref=durable-execution"
      signupHref="/sign-up?ref=durable-execution"
      canvas={({ isDesktop }) =>
        isDesktop && (
          <DurableExecutionDotsCanvas className="block h-full w-full" />
        )
      }
    />
  );
}
