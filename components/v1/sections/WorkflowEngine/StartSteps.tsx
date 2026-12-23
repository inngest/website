const STEPS = [
  {
    number: "01",
    title: "Pick the job",
    body: "Move one job that has caused a double charge or a stuck record.",
  },
  {
    number: "02",
    title: "Wrap each operation",
    body: "Put each operation in step.run so Inngest can checkpoint and retry it.",
  },
  {
    number: "03",
    title: "Read the trace",
    body: "Open the run and confirm each step, retry, and wait is recorded.",
  },
] as const;

export default function StartSteps() {
  return (
    <ol className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      {STEPS.map((step) => (
        <li
          key={step.number}
          className="flex flex-col gap-3 border-2 border-v1-frost p-6 sm:p-8"
        >
          <p className="font-v1Mono text-[20px] tracking-[-0.01em] text-v1-frost">
            {step.number}
          </p>
          <p className="text-v1-heading-sm text-v1-frost">{step.title}</p>
          <p className="text-v1-body-md text-v1-frost/75">{step.body}</p>
        </li>
      ))}
    </ol>
  );
}
