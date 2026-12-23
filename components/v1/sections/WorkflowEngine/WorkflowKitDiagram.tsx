import Logo from "@/components/v1/Logo";

function ActionCard({
  id,
  title,
  detail,
}: {
  id: string;
  title: string;
  detail: string;
}) {
  return (
    <div className="rounded border border-v1-frost/25 bg-[#111] px-2.5 py-2">
      <div className="flex items-start justify-between gap-2">
        <p className="text-[12px] leading-4 text-v1-frost">{title}</p>
        <p className="shrink-0 font-mono text-[10px] text-v1-frost/40">
          id: {id}
        </p>
      </div>
      <p className="mt-1 text-[11px] leading-4 text-v1-frost/55">{detail}</p>
    </div>
  );
}

function Connector({
  label,
  bidirectional = false,
}: {
  label?: string;
  bidirectional?: boolean;
}) {
  return (
    <div className="flex min-w-[88px] flex-col items-center justify-center gap-1 px-1">
      {label ? (
        <p className="whitespace-nowrap text-center font-v1Label text-[9px] uppercase tracking-[0.08em] text-v1-frost/45">
          {label}
        </p>
      ) : null}
      <div className="flex w-full items-center text-v1-frost/55">
        {bidirectional ? <span aria-hidden="true">←</span> : null}
        <span className="h-px flex-1 bg-v1-frost/40" />
        <span aria-hidden="true">→</span>
      </div>
    </div>
  );
}

function FrontEnd() {
  return (
    <div className="rounded-md border border-v1-frost/20 p-3">
      <p className="mb-2 text-center text-[12px] text-v1-frost">Front End</p>
      <div className="flex flex-col gap-2">
        <ActionCard
          id="1232"
          title="Send email"
          detail="Send to our audience"
        />
        <p
          aria-hidden="true"
          className="text-center text-[11px] text-v1-frost/40"
        >
          ↓
        </p>
        <ActionCard
          id="1233"
          title="Request approval"
          detail="Publish article on socials"
        />
        <p
          aria-hidden="true"
          className="text-center text-[11px] text-v1-frost/40"
        >
          ↓
        </p>
        <ActionCard id="1234" title="Send to Slack" detail="Inform the team" />
      </div>
    </div>
  );
}

function BackEnd() {
  return (
    <div className="flex flex-col rounded-md border border-v1-frost/20 p-3">
      <p className="mb-2 text-center text-[12px] text-v1-frost">Back end</p>
      <div className="flex flex-col items-center gap-1.5 rounded border border-v1-frost/25 bg-[#111] px-2 py-3">
        <Logo logomarkOnly width={20} className="text-v1-frost" />
        <p className="text-center text-[12px] text-v1-frost">
          Inngest Function
        </p>
      </div>
      <p className="py-1 text-center font-v1Label text-[9px] uppercase tracking-[0.08em] text-v1-frost/45">
        Invokes ↓
      </p>
      <div className="rounded border border-v1-frost/25 bg-[#111] px-2 py-3 text-center">
        <p className="text-[12px] text-v1-frost">Workflow Definition</p>
        <p className="mt-1 text-[11px] text-v1-frost/55">Actions & Loader</p>
      </div>
      <p className="py-1 text-center font-v1Label text-[9px] uppercase tracking-[0.08em] text-v1-frost/45">
        Loads user workflow ↑
      </p>
      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#8b7cff]/70 bg-[#6d5efc]/25 text-[10px] text-v1-frost">
        DB
      </div>
      <p className="mt-1 text-center text-[11px] text-v1-frost/70">Database</p>
    </div>
  );
}

function Engine() {
  return (
    <div className="flex w-full flex-col items-center gap-2 rounded-md border border-v1-frost/25 px-3 py-4 text-center lg:w-[132px] lg:shrink-0">
      <Logo width={96} className="text-v1-frost" />
      <p className="text-[12px] leading-4 text-v1-frost/75">
        Durable Execution Engine
      </p>
    </div>
  );
}

export default function WorkflowKitDiagram() {
  return (
    <figure className="mx-auto w-full max-w-[920px]">
      <div className="rounded-md border border-v1-frost/15 bg-[#0b0b0b] p-4 sm:p-6">
        <div className="flex flex-col gap-3 lg:hidden">
          <div className="mx-auto flex w-[92px] flex-col items-center gap-2 rounded-md border border-v1-frost/25 px-2 py-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-v1-frost/30 text-[11px] text-v1-frost/70">
              U
            </div>
            <p className="text-[12px] text-v1-frost">User</p>
          </div>
          <p className="text-center font-v1Label text-[9px] uppercase tracking-[0.08em] text-v1-frost/45">
            Interacts with ↓
          </p>
          <div className="rounded-md border border-dashed border-v1-frost/35 p-3">
            <p className="mb-3 text-center text-[13px] text-v1-frost">
              Your application
            </p>
            <div className="flex flex-col gap-3">
              <FrontEnd />
              <BackEnd />
            </div>
          </div>
          <p className="text-center font-v1Label text-[9px] uppercase tracking-[0.08em] text-v1-frost/45">
            Runs on ↓
          </p>
          <Engine />
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <div className="flex w-[92px] shrink-0 flex-col items-center gap-2 rounded-md border border-v1-frost/25 px-2 py-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-v1-frost/30 text-[11px] text-v1-frost/70">
              U
            </div>
            <p className="text-[12px] text-v1-frost">User</p>
          </div>

          <Connector label="Interacts with" />

          <div className="min-w-0 flex-1 rounded-md border border-dashed border-v1-frost/35 p-3">
            <p className="mb-3 text-center text-[13px] text-v1-frost">
              Your application
            </p>
            <div className="grid grid-cols-[minmax(0,1.15fr)_minmax(0,0.95fr)] gap-3">
              <FrontEnd />
              <BackEnd />
            </div>
            <div className="mt-3 flex items-center justify-between gap-3 px-1 text-[10px] uppercase tracking-[0.08em] text-v1-frost/40">
              <span>Imports actions →</span>
              <span>← Updates</span>
            </div>
          </div>

          <Connector bidirectional />

          <Engine />
        </div>
      </div>
      <figcaption className="text-v1-body-sm mt-3 text-v1-frost/60">
        Users edit workflows in your product. Inngest runs them on the same
        engine as your functions.
      </figcaption>
    </figure>
  );
}
