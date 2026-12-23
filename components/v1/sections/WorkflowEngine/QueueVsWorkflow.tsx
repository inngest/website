function Job({
  label,
  detail,
  waiting = false,
}: {
  label: string;
  detail: string;
  waiting?: boolean;
}) {
  return (
    <div
      className={`rounded-md border px-3 py-3 ${
        waiting
          ? "border-dashed border-v1-frost/30 text-v1-frost/60"
          : "border-v1-frost/25 text-v1-frost"
      }`}
    >
      <p className="font-mono text-[13px]">{label}</p>
      <p className="text-v1-body-sm mt-1 text-v1-frost/60">{detail}</p>
    </div>
  );
}

export default function QueueVsWorkflow() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <article className="flex flex-col gap-5 border-2 border-v1-frost p-6 sm:p-8">
        <p className="font-v1Label text-[13px] uppercase tracking-[0.04em] text-v1-frost/55">
          Job queue · BullMQ or cron
        </p>
        <p className="text-v1-heading-sm text-v1-frost">
          Each job stands alone
        </p>
        <p className="text-v1-body-md text-v1-frost/75">
          A queue is the right tool when every job can finish without another
          job&apos;s result.
        </p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <Job label="resize-image" detail="Independent" />
          <Job label="send-email" detail="Independent" />
          <Job label="nightly-sync" detail="Cron tick" />
        </div>
      </article>

      <article className="flex flex-col gap-5 border-2 border-v1-frost p-6 sm:p-8">
        <p className="font-v1Label text-[13px] uppercase tracking-[0.04em] text-v1-accent-green">
          Workflow engine
        </p>
        <p className="text-v1-heading-sm text-v1-frost">
          Steps depend on each other
        </p>
        <p className="text-v1-body-md text-v1-frost/75">
          Once a later step needs an earlier result, or the run has to wait on
          an outside event, you are building a workflow engine by hand.
        </p>
        <div className="flex flex-col gap-2">
          <Job label="load-order" detail="Result saved for later steps" />
          <Job label="charge-card" detail="Uses the loaded order" />
          <Job
            label="wait-for-fraud-review"
            detail="Pauses until an outside event"
            waiting
          />
          <Job label="send-receipt" detail="Runs after the wait" />
        </div>
      </article>
    </div>
  );
}
