import PageShell from "@/components/v1/PageShell";
import ButtonLink from "@/components/v1/ButtonLink";
import Hero from "@/components/v1/sections/WorkflowEngine/Hero";
import CheckpointDiagram from "@/components/v1/sections/WorkflowEngine/CheckpointDiagram";
import QueueVsWorkflow from "@/components/v1/sections/WorkflowEngine/QueueVsWorkflow";
import CodeSample from "@/components/v1/sections/WorkflowEngine/CodeSample";
import ServingPaths from "@/components/v1/sections/WorkflowEngine/ServingPaths";
import TenantConcurrency from "@/components/v1/sections/WorkflowEngine/TenantConcurrency";
import WorkflowKitDiagram from "@/components/v1/sections/WorkflowEngine/WorkflowKitDiagram";
import StartSteps from "@/components/v1/sections/WorkflowEngine/StartSteps";
import CopyLink from "@/components/v1/sections/WorkflowEngine/CopyLink";
import ProductShot from "@/components/v1/sections/WorkflowEngine/ProductShot";
import Section from "@/components/v1/sections/shared/Section";
import SectionHeader from "@/components/v1/sections/shared/SectionHeader";
import StippleCtaSection from "@/components/v1/sections/shared/StippleCtaSection";
import { V1_HEADER_CONTENT_MT } from "@/components/v1/sections/shared/sectionShell";

const REF = "workflow-engine";

export default function WorkflowEngine() {
  return (
    <PageShell>
      <div className="overflow-x-clip">
        <Hero />

        <Section
          id="what-a-workflow-engine-is"
          aria-labelledby="we-what-heading"
          className="relative scroll-mt-32"
          containerClassName="flex flex-col"
        >
          <SectionHeader
            id="we-what-heading"
            title="What a workflow engine is, and what it replaces in a Node.js backend"
            titleClassName="lg:max-w-[1100px]"
            body="A workflow engine is software that executes a defined multi-step process and records the state of each step, so a run completes across crashes, deploys and restarts instead of starting over."
            bodyClassName="max-w-[760px]"
          />
          <div className={`${V1_HEADER_CONTENT_MT} flex flex-col gap-10`}>
            <CheckpointDiagram />
            <p className="text-v1-body-lg-loose max-w-[760px]">
              <CopyLink
                href={`/blog/how-durable-workflow-engines-work?ref=${REF}`}
              >
                How a durable workflow engine works
              </CopyLink>{" "}
              goes through the mechanism in more depth.
            </p>
          </div>
        </Section>

        <Section
          id="workflow-engine-vs-job-queue"
          aria-labelledby="we-queue-heading"
          className="relative scroll-mt-32"
          containerClassName="flex flex-col"
        >
          <SectionHeader
            id="we-queue-heading"
            title="Workflow engine vs job queue: where BullMQ and cron stop being enough"
            titleClassName="lg:max-w-[1100px]"
            body="A queue is the right tool when each job is independent. Once jobs depend on each other's results or wait on outside events, you're building a workflow engine by hand."
            bodyClassName="max-w-[760px]"
          />
          <div className={`${V1_HEADER_CONTENT_MT} flex flex-col gap-10`}>
            <QueueVsWorkflow />
          </div>
        </Section>

        <Section
          id="how-inngest-runs"
          aria-labelledby="we-how-heading"
          className="relative scroll-mt-32"
          containerClassName="flex flex-col"
        >
          <SectionHeader
            id="we-how-heading"
            title="How Inngest runs durable workflows as TypeScript functions: steps, retries and waits"
            titleClassName="lg:max-w-[1100px]"
            body={
              <>
                An Inngest function is a TypeScript function whose operations
                are wrapped in step.run. Inngest&apos;s{" "}
                <CopyLink href={`/platform/durable-execution?ref=${REF}`}>
                  Durable Execution
                </CopyLink>{" "}
                saves each step&apos;s result as a checkpoint, retries a failed
                step on its own, and reuses completed results instead of running
                them again. Step state stays with Inngest, so there&apos;s no
                step value in your job payload to maintain.
              </>
            }
            bodyClassName="max-w-[760px]"
          />
          <div className={`${V1_HEADER_CONTENT_MT} flex flex-col gap-10`}>
            <CodeSample />
            <p className="text-v1-body-lg-loose max-w-[760px]">
              If one step fails, Inngest retries that step alone, and waits such
              as step.sleep and step.waitForEvent pause a run without a polling
              loop. The{" "}
              <CopyLink href={`/docs/durable-execution/limits?ref=${REF}`}>
                limits page
              </CopyLink>{" "}
              covers how long a step, a sleep and a run can last.
            </p>
            <ProductShot
              src="/assets/blog/what-is-workflow-orchestration/02-failed-and-restart.png"
              alt="Inngest Dev Server trace retrying a failed upsert-salesforce step after a 503, then continuing to later steps."
              width={1024}
              height={640}
              caption="A failed step retries on its own. Completed steps keep their saved results."
            />
          </div>
        </Section>

        <Section
          id="serving-workflows"
          aria-labelledby="we-serve-heading"
          className="relative scroll-mt-32"
          containerClassName="flex flex-col"
        >
          <SectionHeader
            id="we-serve-heading"
            title="Serving workflows from Next.js, Express, Fastify, NestJS or Hono"
            titleClassName="lg:max-w-[1100px]"
            body="Serve functions from your existing app over HTTP, or from a Connect worker on a container host."
            bodyClassName="max-w-[760px]"
          />
          <div className={`${V1_HEADER_CONTENT_MT} flex flex-col gap-10`}>
            <ServingPaths />
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-8">
              <CopyLink
                href={`/docs/learn/serving-inngest-functions?ref=${REF}`}
              >
                Serve functions over HTTP →
              </CopyLink>
              <CopyLink
                href={`/docs/durable-execution/deploying-functions/connect?ref=${REF}`}
              >
                Set up a Connect worker →
              </CopyLink>
            </div>
          </div>
        </Section>

        <Section
          id="multi-tenant-workflows"
          aria-labelledby="we-tenant-heading"
          className="relative scroll-mt-32"
          containerClassName="flex flex-col"
        >
          <SectionHeader
            id="we-tenant-heading"
            title="Per-tenant concurrency and throttling for multi-tenant workflows"
            titleClassName="lg:max-w-[1100px]"
            body="Key concurrency and throttle on your tenant ID, and each tenant gets its own allowance, so one customer's backlog doesn't hold up the rest."
            bodyClassName="max-w-[760px]"
          />
          <div className={`${V1_HEADER_CONTENT_MT} flex flex-col gap-10`}>
            <TenantConcurrency />
            <p className="text-v1-body-lg-loose max-w-[760px]">
              Concurrency and throttle can share the same tenant key, so each
              customer&apos;s runs stay within their own allowance.{" "}
              <CopyLink
                href={`/docs/durable-execution/flow-control/multi-tenancy?ref=${REF}`}
              >
                See multi-tenant flow control
              </CopyLink>
              .
            </p>
          </div>
        </Section>

        <Section
          id="workflow-kit"
          aria-labelledby="we-kit-heading"
          className="relative scroll-mt-32"
          containerClassName="flex flex-col"
        >
          <SectionHeader
            id="we-kit-heading"
            title="Workflow Kit: a workflow builder for your own users"
            titleClassName="lg:max-w-[1100px]"
            body="Workflow Kit gives your users a workflow editor built from pre-built React components, running on the same TypeScript SDK as your functions."
            bodyClassName="max-w-[760px]"
          />
          <div className={`${V1_HEADER_CONTENT_MT} flex flex-col gap-10`}>
            <WorkflowKitDiagram />
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,320px)]">
              <div className="flex flex-col gap-6">
                <p className="text-v1-body-lg-loose">
                  <CopyLink href={`/customers/florian-works?ref=${REF}`}>
                    Florian Works
                  </CopyLink>{" "}
                  built its own engine for fire-department HR workflows on the
                  same primitives.
                </p>
                <CopyLink href={`/docs/reference/workflow-kit?ref=${REF}`}>
                  Read the Workflow Kit docs →
                </CopyLink>
              </div>
              <ProductShot
                src="/assets/florianworks.jpg"
                alt="Florian Works firefighters using Inngest-backed software in a fire engine."
                width={2160}
                height={1260}
                sizes="(max-width: 1024px) 100vw, 320px"
                className="mx-auto w-full max-w-[320px] lg:mx-0"
              />
            </div>
          </div>
        </Section>

        <Section
          id="start-with-one-workflow"
          aria-labelledby="we-start-heading"
          className="relative scroll-mt-32"
          containerClassName="flex flex-col"
        >
          <SectionHeader
            id="we-start-heading"
            title="Start with one workflow, not a migration"
            titleClassName="lg:max-w-[1100px]"
            body="Move one job that has caused a double charge or a stuck record, wrap each operation in step.run, and read the trace."
            bodyClassName="max-w-[760px]"
          />
          <div className={`${V1_HEADER_CONTENT_MT} flex flex-col gap-10`}>
            <StartSteps />
            <div>
              <ButtonLink href={`/sign-up?ref=${REF}-start`} variant="primary">
                Create a free account
              </ButtonLink>
            </div>
          </div>
        </Section>

        <StippleCtaSection
          headingId="we-final-cta-heading"
          heading={
            <>
              Start with one
              <br />
              workflow.
            </>
          }
          body="Create a free account, wrap one job in steps, and read the trace."
          bodyClassName="max-w-[480px] text-v1-frost"
          footnote="No credit card required · Free tier · Deploy in minutes"
        >
          <ButtonLink
            href={`/sign-up?ref=${REF}-final`}
            prefetch={false}
            variant="primary"
            className="max-sm:!min-w-0 max-sm:!flex-1"
          >
            Create a free account
          </ButtonLink>
          <ButtonLink
            href={`/docs/getting-started/nextjs-quick-start?ref=${REF}-final`}
            variant="secondary"
            className="max-sm:!min-w-0 max-sm:!flex-1"
          >
            Quick start guide
          </ButtonLink>
        </StippleCtaSection>
      </div>
    </PageShell>
  );
}
