import Logo from "@/components/v1/Logo";

const MACHINES = [
  { name: "micro", size: "0.25" },
  { name: "small-1x", size: "0.5" },
  { name: "small-2x", size: "1" },
  { name: "medium-1x", size: "1" },
  { name: "medium-2x", size: "2" },
  { name: "large-1x", size: "4" },
  { name: "large-2x", size: "8" },
] as const;

function Box({
  label,
  detail,
  accent = false,
}: {
  label: string;
  detail: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`rounded-md border px-3 py-3 ${
        accent ? "border-v1-accent-green/50" : "border-v1-frost/25"
      }`}
    >
      <p className="font-mono text-[13px] text-v1-frost">{label}</p>
      <p className="text-v1-body-sm text-v1-frost/55">{detail}</p>
    </div>
  );
}

export default function TradeoffVisual() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <article className="flex flex-col gap-5 border-2 border-v1-frost p-6">
        <div className="flex flex-col gap-3">
          <p className="font-v1Label text-[13px] uppercase tracking-[0.04em] text-v1-accent-green">
            Inngest, your app
          </p>
          <h3 className="text-v1-heading-sm flex items-center gap-2 text-v1-frost">
            <Logo logomarkOnly width={22} className="text-v1-accent-green" />
            Execution stays inside your boundary
          </h3>
        </div>

        <div className="flex flex-col gap-3 rounded-md border border-dashed border-v1-accent-green/40 p-4">
          <p className="font-v1Label text-[12px] uppercase tracking-[0.04em] text-v1-accent-green">
            Your region
          </p>
          <div className="grid grid-cols-1 gap-2">
            <Box
              label="Your app"
              detail="Existing packages and runtime"
              accent
            />
            <Box
              label="Secrets"
              detail="Stay in the environment you already run"
            />
            <Box label="Database and APIs" detail="Reached from the same app" />
          </div>
          <p className="font-mono text-[12px] text-v1-frost/55">
            Inngest calls each step, then leaves
          </p>
        </div>

        <dl className="mt-auto flex flex-col gap-3">
          <div>
            <dt className="font-v1Label text-[12px] uppercase tracking-[0.04em] text-v1-accent-green">
              You keep
            </dt>
            <dd className="text-v1-body-sm text-v1-frost/75">
              Dependencies, secrets, region, and the compliance boundary. No
              separate worker fleet.
            </dd>
          </div>
          <div>
            <dt className="font-v1Label text-[12px] uppercase tracking-[0.04em] text-v1-frost/55">
              You give up
            </dt>
            <dd className="text-v1-body-sm text-v1-frost/75">
              You still host the app, size capacity, and ship deployments.
            </dd>
          </div>
        </dl>
      </article>

      <article className="flex flex-col gap-5 border-2 border-v1-frost p-6">
        <div className="flex flex-col gap-3">
          <p className="font-v1Label text-[13px] uppercase tracking-[0.04em] text-v1-accent-green">
            {" "}
            Inngest compute, early access{" "}
          </p>
          <h3 className="text-v1-heading-sm flex items-center gap-2 text-v1-frost">
            <Logo logomarkOnly width={22} className="text-v1-accent-green" />
            Same app, Inngest hosts it
          </h3>
        </div>

        <div className="flex flex-col gap-3">
          <Box
            label="inngest deploy"
            detail="Builds and uploads the app image"
          />
          <p
            aria-hidden="true"
            className="pl-1 font-mono text-[13px] text-v1-frost/40"
          >
            ↓
          </p>
          <Box
            label="Inngest compute"
            detail="Runs Inngest functions only. No public URL."
            accent
          />
          <Box
            label="Outbound calls"
            detail="The app can still reach your database or another API"
          />
        </div>

        <dl className="mt-auto flex flex-col gap-3">
          <div>
            <dt className="font-v1Label text-[12px] uppercase tracking-[0.04em] text-v1-accent-green">
              You keep
            </dt>
            <dd className="text-v1-body-sm text-v1-frost/75">
              The same function code, without managing the host.
            </dd>
          </div>
          <div>
            <dt className="font-v1Label text-[12px] uppercase tracking-[0.04em] text-v1-frost/55">
              You give up
            </dt>
            <dd className="text-v1-body-sm text-v1-frost/75">
              The app no longer runs on your host. Early access is limited to
              select new accounts.
            </dd>
          </div>
        </dl>
      </article>

      <article className="flex flex-col gap-5 border-2 border-v1-frost p-6">
        <div className="flex flex-col gap-3">
          <p className="font-v1Label text-[13px] uppercase tracking-[0.04em] text-v1-frost/55">
            Trigger.dev
          </p>
          <h3 className="text-v1-heading-sm text-v1-frost">
            Tasks run on their machines
          </h3>
        </div>

        <div className="flex flex-col gap-3">
          <Box
            label="Task code"
            detail="Packaged and deployed with their CLI"
          />
          <p
            aria-hidden="true"
            className="pl-1 font-mono text-[13px] text-v1-frost/40"
          >
            ↓
          </p>
          <Box
            label="Trigger.dev machines"
            detail="They run hosting, capacity, and deployments"
          />
          <div className="flex flex-col gap-2">
            <p className="font-mono text-[12px] text-v1-frost/55">
              Machine size per task, vCPU
            </p>
            <ul className="grid grid-cols-4 gap-1.5 sm:grid-cols-7 lg:grid-cols-4">
              {MACHINES.map((machine) => (
                <li
                  key={machine.name}
                  className="rounded-md border border-v1-frost/25 px-1.5 py-2 text-center"
                >
                  <p className="font-mono text-[12px] text-v1-frost">
                    {machine.size}
                  </p>
                  <p className="text-[10px] leading-tight text-v1-frost/45">
                    {machine.name}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <dl className="mt-auto flex flex-col gap-3">
          <div>
            <dt className="font-v1Label text-[12px] uppercase tracking-[0.04em] text-v1-frost/55">
              You keep
            </dt>
            <dd className="text-v1-body-sm text-v1-frost/75">
              A machine size from 0.25 vCPU to 8 vCPU, chosen per task.
            </dd>
          </div>
          <div>
            <dt className="font-v1Label text-[12px] uppercase tracking-[0.04em] text-v1-frost/55">
              You give up
            </dt>
            <dd className="text-v1-body-sm text-v1-frost/75">
              Execution leaves your app. Task secrets are set in the Trigger.dev
              environment, and runs execute in the project region.
            </dd>
          </div>
        </dl>
      </article>
    </div>
  );
}
