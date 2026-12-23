import PageShell from "@/components/v1/PageShell";
import ButtonLink from "@/components/v1/ButtonLink";
import Hero from "@/components/v1/sections/CompareTriggerDev/Hero";
import ComparisonTable from "@/components/v1/sections/CompareTriggerDev/ComparisonTable";
import CopyLink from "@/components/v1/sections/CompareTriggerDev/CopyLink";
import ArchitectureCards from "@/components/v1/sections/CompareTriggerDev/ArchitectureCards";
import TradeoffVisual from "@/components/v1/sections/CompareTriggerDev/TradeoffVisual";
import SdkVisual from "@/components/v1/sections/CompareTriggerDev/SdkVisual";
import { HostingCostChart } from "@/components/v1/sections/CompareTriggerDev/CostChart";
import ConcurrencyKeys from "@/components/v1/sections/CompareTriggerDev/ConcurrencyKeys";
import LogoStrip from "@/components/v1/sections/Home/LogoStrip";
import Section from "@/components/v1/sections/shared/Section";
import SectionHeader from "@/components/v1/sections/shared/SectionHeader";
import StippleCtaSection from "@/components/v1/sections/shared/StippleCtaSection";
import { V1_HEADER_CONTENT_MT } from "@/components/v1/sections/shared/sectionShell";

const REF = "compare-to-trigger-dev";

const WHERE_CODE_RUNS = [
  {
    label: "Where code runs",
    inngest:
      "Your app, on the hosting you already use, or on Inngest compute (early access)",
    trigger: "Trigger.dev's managed machines, or a self-hosted instance",
  },
  {
    label: "What you manage",
    inngest: "The app you already deploy",
    trigger: "Task code, packaged and deployed with the Trigger.dev CLI",
  },
  {
    label: "What you're billed for",
    inngest:
      "Executions: each run plus each step. Compute only on Inngest compute.",
    trigger: "Compute seconds by machine size, plus a fee per run",
  },
];

const TIMEOUT_LIMITS = [
  {
    label: "Where the work runs",
    inngest: "Your app, over HTTP serve or Connect",
    compute: "The same app, hosted by Inngest. No public URL.",
    trigger: "Trigger.dev machines",
  },
  {
    label: "Host request timeout",
    inngest:
      "HTTP serve follows your host timeout. Connect is not bound by it.",
    compute:
      "Your host timeout is not in the path. Serve still uses HTTP. Connect is not bound by an HTTP request timeout.",
    trigger: "Your host timeout is not in the path",
  },
  {
    label: "One step or task",
    inngest: "Up to 2 hours, or less if the host timeout is shorter",
    compute: "Up to 2 hours",
    trigger: "Until maxDuration, or no maximum with timeout.None",
  },
  {
    label: "Sleep or wait",
    inngest: "Pauses the run without holding a worker",
    compute: "Pauses the run without holding a worker",
    trigger: "Waits over 5 seconds pause and do not count toward maxDuration",
  },
  {
    label: "Whole run",
    inngest: "30, 90, or 366 days, including sleep and wait",
    compute: "30, 90, or 366 days, including sleep and wait",
    trigger: "No maximum unless you set one",
  },
];

const CONCURRENCY_CEILINGS = [
  {
    label: "Free",
    inngest: "5 concurrent steps",
    trigger: "20 concurrent runs",
  },
  {
    label: "Entry paid plan",
    inngest: "100 concurrent steps on Pro",
    trigger: "50 concurrent runs on Hobby",
  },
  {
    label: "Next plan up",
    inngest: "500 concurrent steps on Business",
    trigger: "200 or more concurrent runs on Pro",
  },
];

const PLAN_PRICES = [
  {
    label: "Free",
    inngest: "$0, with 50,000 executions",
    compute:
      "$0, with 50,000 executions and 100 hours of 1 vCPU / 1 GiB compute",
    trigger: "$0, with $5 of usage credit",
  },
  {
    label: "Entry paid plan",
    inngest: "Pro, $99 monthly commitment, which covers 1 million executions",
    compute:
      "Same $99 commitment, spent on executions and on compute at $0.000011 per vCPU-second and $0.000003 per GB-second",
    trigger: "Hobby, $10 a month, with $10 of usage credit",
  },
  {
    label: "Next plan up",
    inngest:
      "Business, $499 monthly commitment, with executions at $35 per million",
    compute:
      "Same $499 commitment, spent on executions and on compute at the same rates",
    trigger: "Pro, $50 a month, with $50 of usage credit",
  },
];

/**
 * /compare-to-trigger-dev — Inngest vs Trigger.dev comparison.
 * Original SEO headers and copy, updated where Inngest compute
 * changed the facts. Visual system matches /compare-to-temporal.
 */
export default function CompareToTriggerDev() {
  return (
    <PageShell>
      <div data-wcag-cta className="compare-trigger-dev overflow-x-clip">
        <Hero />
        <LogoStrip />

        <Section
          id="where-code-runs"
          aria-labelledby="ctd-where-heading"
          className="relative scroll-mt-32"
          containerClassName="flex flex-col"
        >
          <SectionHeader
            id="ctd-where-heading"
            title="Where does your code run?"
            body="Inngest can keep execution in your app. Inngest compute, in early access for select new accounts, can run that app for you. Trigger.dev can also be self-hosted if you'd rather not use its managed machines."
            bodyClassName="max-w-[720px]"
          />
          <div className={`${V1_HEADER_CONTENT_MT} flex flex-col gap-10`}>
            <ArchitectureCards />
            <ComparisonTable
              caption="Table: Where code runs on each platform, what you manage, and what each vendor bills for."
              labelHeader=" "
              rows={WHERE_CODE_RUNS}
            />
            <CopyLink href={`/customers?ref=${REF}`}>
              See how Inngest runs in production →
            </CopyLink>
          </div>
        </Section>

        <Section
          aria-labelledby="ctd-tradeoff-heading"
          className="relative"
          containerClassName="flex flex-col"
        >
          <SectionHeader
            id="ctd-tradeoff-heading"
            title="What you gain and give up by keeping execution in your own app"
            titleClassName="lg:max-w-[1100px]"
          />
          <div className={`${V1_HEADER_CONTENT_MT} flex flex-col gap-10`}>
            <div className="flex max-w-[760px] flex-col gap-6">
              <p className="text-v1-body-lg-loose">
                Running functions in your own app lets you retain your existing
                dependencies, secrets, region and compliance boundary without
                provisioning or scaling a separate worker fleet.
              </p>
              <p className="text-v1-body-lg-loose">
                You manage hosting, capacity and deployments. Trigger.dev
                manages the infrastructure for you and lets you choose a machine
                size per task, from 0.25 vCPU to 8 vCPU. If you would rather not
                host the app yourself, Inngest compute can run that same app,
                with no public URL. It is in early access and only available to
                select new accounts.
              </p>
            </div>
            <TradeoffVisual />
            <div className="flex max-w-[760px] flex-col gap-6">
              <h3 className="text-v1-heading-md mt-4 text-v1-frost">
                TypeScript first, with Python and Go
              </h3>
              <p className="text-v1-body-lg-loose">
                Inngest has official SDKs for TypeScript, Python and Go, and
                TypeScript gets new features first. Trigger.dev tasks are
                written in TypeScript.
              </p>
            </div>
            <SdkVisual />
            <CopyLink href={`/docs/local-development?ref=${REF}`}>
              Run the Inngest Dev Server locally →
            </CopyLink>
          </div>
        </Section>

        <Section
          aria-labelledby="ctd-timeout-heading"
          className="relative"
          containerClassName="flex flex-col"
        >
          <SectionHeader
            id="ctd-timeout-heading"
            title="Can Inngest run steps longer than your host's request timeout?"
            titleClassName="lg:max-w-[1100px]"
            body="Yes. With Connect, steps can run for up to two hours without being subject to your host's HTTP request timeout."
            bodyClassName="max-w-[720px]"
          />
          <div className={`${V1_HEADER_CONTENT_MT} flex flex-col gap-10`}>
            <ComparisonTable
              caption="Table: How long work can run on your host, on Inngest compute, and on Trigger.dev. Inngest compute is in early access."
              labelHeader=" "
              rows={TIMEOUT_LIMITS}
            />
            <div className="flex max-w-[760px] flex-col gap-6">
              <p className="text-v1-body-lg-loose">
                Serving functions over HTTP ties each step to your host&apos;s
                request timeout. A whole run can still span many steps and last
                up to 30 days on Free, 90 days on Pro and 366 days on Business,
                including time spent sleeping or waiting. Those sleeps and waits
                do not keep a worker running.
              </p>
              <p className="text-v1-body-lg-loose">
                Inngest compute, in early access, can host that same app, so
                your host&apos;s request timeout is not in the path. Serve still
                uses HTTP inside the machine. Connect on Inngest compute is not
                bound by an HTTP request timeout. A step can still run for up to
                two hours.
              </p>
              <p className="text-v1-body-lg-loose">
                Trigger.dev tasks run on Trigger.dev machines, so your
                host&apos;s request timeout is not in the path. Runs have no
                maximum duration unless you set one.
              </p>
              <h3 className="text-v1-heading-md mt-4 text-v1-frost">
                What Connect needs
              </h3>
              <p className="text-v1-body-lg-loose">
                Connect runs on an always-on server, such as Render, Fly.io or
                Kubernetes. Serverless runtimes like AWS Lambda and Vercel
                aren&apos;t supported. The Free plan includes 3 worker
                connections, and paid plans start at 20. On Inngest compute,
                Connect apps are TypeScript only for now. Python and Go apps can
                use serve there.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-8">
                <CopyLink
                  href={`/docs/durable-execution/deploying-functions/connect?ref=${REF}`}
                >
                  Set up a Connect worker →
                </CopyLink>
                <CopyLink href={`/docs/durable-execution/limits?ref=${REF}`}>
                  Check the limits →
                </CopyLink>
              </div>
            </div>
          </div>
        </Section>

        <Section
          aria-labelledby="ctd-tenancy-heading"
          className="relative"
          containerClassName="flex flex-col"
        >
          <SectionHeader
            id="ctd-tenancy-heading"
            title="How does each platform manage multi-tenant workloads?"
            titleClassName="lg:max-w-[1100px]"
            body="You set flow control on each Inngest function, with options for step concurrency, throttling, rate limiting, batching, singleton, debounce, priority and multi-tenancy."
            bodyClassName="max-w-[760px]"
          />
          <div className={`${V1_HEADER_CONTENT_MT} flex flex-col gap-10`}>
            <p className="text-v1-body-lg-loose max-w-[760px]">
              A concurrency key scoped to a tenant ID caps that tenant&apos;s
              share, so one customer&apos;s backlog doesn&apos;t hold up
              everyone else&apos;s. Waiting runs don&apos;t use a concurrency
              slot.
            </p>
            <ConcurrencyKeys />
            <div className="flex max-w-[760px] flex-col gap-6">
              <p className="text-v1-body-lg-loose">
                Per-key limits are available on every plan. Enterprise customers
                can request key-queue scheduling, which reduces blocking between
                keys. Trigger.dev also supports per-tenant concurrency keys, and
                its plans cap concurrent runs.
              </p>
              <p className="text-v1-body-lg-loose">
                See how{" "}
                <CopyLink
                  href={`/blog/multi-tenant-ai-platform-flow-control?ref=${REF}`}
                >
                  multi-tenant AI platforms use flow control
                </CopyLink>{" "}
                and how{" "}
                <CopyLink
                  href={`/blog/fixing-multi-tenant-queueing-concurrency-problems?ref=${REF}`}
                >
                  concurrency keys fix multi-tenant queueing
                </CopyLink>
                .
              </p>
              <CopyLink
                href={`/docs/durable-execution/flow-control?ref=${REF}`}
              >
                See every flow control option →
              </CopyLink>
            </div>
            <ComparisonTable
              caption="Table: Plan-level concurrency ceilings on each platform. Inngest counts executing steps and Trigger.dev counts runs."
              labelHeader="Plan ceiling"
              rows={CONCURRENCY_CEILINGS}
            />
          </div>
        </Section>

        <Section
          aria-labelledby="ctd-cost-heading"
          className="relative"
          containerClassName="flex flex-col"
        >
          <SectionHeader
            id="ctd-cost-heading"
            title="What do Inngest and Trigger.dev cost?"
            titleClassName="lg:max-w-[1100px]"
            body="Paid plans start at $99 a month on Inngest and $10 a month on Trigger.dev, but the two platforms use different billing models. Inngest bills for executions: each run plus each step. Inngest compute, in early access, also bills for vCPU and memory, and both draw down the plan's monthly commitment. Trigger.dev bills for compute seconds by machine size, plus a fee per run."
            bodyClassName="max-w-[760px]"
          />
          <div className={`${V1_HEADER_CONTENT_MT} flex flex-col gap-10`}>
            <ComparisonTable
              caption="Table: Plan prices and what each covers. You pay an Inngest plan's commitment or your usage, whichever is larger. Inngest compute is in early access."
              labelHeader="Plan"
              inngestHeader="Inngest, your hosting"
              rows={PLAN_PRICES}
            />
            <HostingCostChart />
            <div className="flex max-w-[760px] flex-col gap-6">
              <h3 className="text-v1-heading-md text-v1-frost">
                One workload, priced three ways
              </h3>
              <p className="text-v1-body-lg-loose">
                Take 100,000 runs a month of a five-step function, with 30
                seconds of active compute per run.
              </p>
              <p className="text-v1-body-lg-loose">
                Inngest, your hosting: Each run counts as 6 executions, the run
                plus its five steps, for 600,000 in total. Events and scores are
                not executions. It fits within Pro&apos;s 1 million, making the
                bill $99, plus the existing hosting fees for your app.
              </p>
              <p className="text-v1-body-lg-loose">
                Inngest compute: The same 600,000 executions cost $59.40 on Pro.
                At 1 vCPU and 1 GB, 3 million compute seconds cost $42. Usage
                comes to $101.40, just above the $99 commitment. Inngest compute
                is in early access.
              </p>
              <p className="text-v1-body-lg-loose">
                Trigger.dev: On the default Small 1x machine, 3 million compute
                seconds cost $101.40, plus $2.50 in run fees. Total usage comes
                to approximately $104 before applying the plan&apos;s included
                credit. Waits longer than five seconds aren&apos;t billed as
                compute.
              </p>
              <p className="text-v1-body-lg-loose">
                At this volume, the three are within about $5 of each other,
                before your own hosting fees. Below it, Trigger.dev costs the
                least for this workload. Above it, Trigger.dev costs the most.
              </p>
              <CopyLink href={`/pricing?ref=${REF}`}>
                Compare Inngest plans →
              </CopyLink>
            </div>
          </div>
        </Section>

        <Section
          aria-labelledby="ctd-choose-heading"
          className="relative"
          containerClassName="flex flex-col"
        >
          <SectionHeader
            id="ctd-choose-heading"
            title="Which one should you choose?"
            body="Choose Inngest if you want durable execution in the app you already run, with flow control declared in code. Choose Trigger.dev if you'd rather use managed compute and choose a machine size per task."
            bodyClassName="max-w-[760px]"
          />
          <div
            className={`${V1_HEADER_CONTENT_MT} flex max-w-[760px] flex-col gap-6`}
          >
            <p className="text-v1-body-lg-loose">
              Inngest fits when your code has to stay in your own cloud and
              region, you serve many tenants who need a fair share, or you work
              in Python or Go as well as TypeScript.
            </p>
            <p className="text-v1-body-lg-loose">
              Trigger.dev fits when single tasks run for hours on one machine,
              you want to choose machine sizes, or you need a paid plan under
              $99.
            </p>
            <p className="text-v1-body-lg-loose">
              Replacing a custom job queue? Learn{" "}
              <CopyLink href={`/platform/durable-execution?ref=${REF}`}>
                what durable execution requires beyond queueing
              </CopyLink>
              ,{" "}
              <CopyLink href={`/platform/flow-control?ref=${REF}`}>
                compare Inngest with legacy queues
              </CopyLink>
              , or{" "}
              <CopyLink href={`/blog/best-job-queue-alternatives?ref=${REF}`}>
                explore job queue alternatives
              </CopyLink>
              .
            </p>
            <p className="text-v1-body-lg-loose">
              Start with Inngest&apos;s free plan and deploy your first durable
              function on the hosting you already use. Want Inngest to run the
              app too?{" "}
              <CopyLink
                href={`/docs/durable-execution/deploying-functions/inngest-compute?ref=${REF}`}
              >
                See who can use Inngest compute
              </CopyLink>
              .
            </p>
            <div>
              <ButtonLink href={`/sign-up?ref=${REF}-choose`} variant="primary">
                Start building free
              </ButtonLink>
            </div>
          </div>
        </Section>

        <StippleCtaSection
          headingId="ctd-final-cta-heading"
          heading={
            <>
              Start with Inngest&apos;s
              <br /> free plan.
            </>
          }
          body="Deploy your first durable function on the hosting, secrets, and region you already use."
          bodyClassName="max-w-[480px] text-v1-frost"
          footnote="No credit card required · Free tier · Deploy in minutes"
        >
          <ButtonLink
            href={`/sign-up?ref=${REF}-final`}
            prefetch={false}
            variant="primary"
            className="max-sm:!min-w-0 max-sm:!flex-1"
          >
            Start building free
          </ButtonLink>
          <ButtonLink
            href={`/docs?ref=${REF}-final`}
            variant="secondary"
            className="max-sm:!min-w-0 max-sm:!flex-1"
          >
            Read the docs
          </ButtonLink>
        </StippleCtaSection>
      </div>
    </PageShell>
  );
}
