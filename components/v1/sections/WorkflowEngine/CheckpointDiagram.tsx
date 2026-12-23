const STEPS = [
  { id: "01", label: "Load order", state: "saved" },
  { id: "02", label: "Charge card", state: "saved" },
  { id: "03", label: "Send receipt", state: "resume" },
] as const;

function StepChip({
  id,
  label,
  tone,
}: {
  id: string;
  label: string;
  tone: "saved" | "crash" | "resume" | "rerun";
}) {
  const styles = {
    saved: "border-v1-accent-green/50 text-v1-frost",
    crash: "border-v1-accent-salmon/60 text-v1-accent-salmon",
    resume: "border-v1-accent-green text-v1-accent-green",
    rerun: "border-v1-frost/25 text-v1-frost/70",
  } as const;

  return (
    <div
      className={`flex items-center justify-between gap-3 rounded-md border px-3 py-2.5 ${styles[tone]}`}
    >
      <span className="font-mono text-[12px]">{id}</span>
      <span className="text-v1-body-sm">{label}</span>
    </div>
  );
}

export default function CheckpointDiagram() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <article className="flex flex-col gap-5 border-2 border-v1-frost p-6 sm:p-8">
        <p className="font-v1Label text-[13px] uppercase tracking-[0.04em] text-v1-frost/55">
          Without recorded step state
        </p>
        <p className="text-v1-body-md text-v1-frost/75">
          A crash after the charge leaves no checkpoint. The next attempt starts
          the job over, including the charge.
        </p>
        <div className="flex flex-col gap-2">
          <StepChip id="01" label="Load order" tone="rerun" />
          <StepChip id="02" label="Charge card" tone="rerun" />
          <StepChip id="crash" label="Process crashes" tone="crash" />
          <StepChip id="01" label="Load order again" tone="rerun" />
          <StepChip id="02" label="Charge card again" tone="crash" />
        </div>
      </article>

      <article className="flex flex-col gap-5 border-2 border-v1-frost p-6 sm:p-8">
        <p className="font-v1Label text-[13px] uppercase tracking-[0.04em] text-v1-accent-green">
          With a workflow engine
        </p>
        <p className="text-v1-body-md text-v1-frost/75">
          Each completed step is saved. After a crash, deploy, or restart, the
          run continues from the last recorded result.
        </p>
        <div className="flex flex-col gap-2">
          {STEPS.map((step) => (
            <StepChip
              key={step.id}
              id={step.id}
              label={
                step.state === "saved"
                  ? `${step.label} · checkpointed`
                  : `${step.label} · resumes here`
              }
              tone={step.state}
            />
          ))}
        </div>
      </article>
    </div>
  );
}
