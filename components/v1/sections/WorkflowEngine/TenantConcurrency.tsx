"use client";

import { useEffect, useState } from "react";

const TENANTS = [
  { id: "acme", tone: "bg-v1-accent-green" },
  { id: "globex", tone: "bg-[#7EB6FF]" },
  { id: "initech", tone: "bg-[#C8F54A]" },
] as const;

const [ACME, GLOBEX, INITECH] = TENANTS;

// Both panels show the same scenario: Acme has a backlog, the others don't.
const SHARED_RUNNING = [ACME, ACME];
const SHARED_WAITING = [ACME, GLOBEX, INITECH];

const KEYED_LIMIT = 5;
// Runs each tenant has in progress or waiting, per animation frame. Anything
// over KEYED_LIMIT is queued.
const KEYED_DEMAND = [
  { tenant: ACME, runs: [9, 8, 7, 8, 9, 10] },
  { tenant: GLOBEX, runs: [2, 3, 2, 1, 2, 3] },
  { tenant: INITECH, runs: [1, 1, 2, 3, 2, 2] },
];
const FRAME_COUNT = 6;

function Chip({
  tenant,
  muted = false,
}: {
  tenant: typeof TENANTS[number];
  muted?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-md border border-v1-frost/20 px-2.5 py-1.5 font-mono text-[12px] text-v1-frost ${
        muted ? "opacity-45" : ""
      }`}
    >
      <span className={`h-2 w-2 rounded-full ${tenant.tone}`} />
      {tenant.id}
    </span>
  );
}

export default function TenantConcurrency() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;
    const id = window.setInterval(() => {
      setTick((value) => (value + 1) % FRAME_COUNT);
    }, 900);
    return () => window.clearInterval(id);
  }, []);

  const keyedRows = KEYED_DEMAND.map(({ tenant, runs }) => ({
    tenant,
    running: Math.min(runs[tick], KEYED_LIMIT),
    queued: Math.max(runs[tick] - KEYED_LIMIT, 0),
  }));

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <article className="flex flex-col gap-5 border-2 border-v1-frost p-6 sm:p-8">
        <div className="flex flex-col gap-2">
          <p className="font-v1Label text-[13px] uppercase tracking-[0.04em] text-v1-frost/55">
            Shared allowance
          </p>
          <p className="font-mono text-[13px] text-v1-frost/70">
            concurrency: {"{ limit: 2 }"}
          </p>
        </div>
        <p className="text-v1-body-md text-v1-frost/75">
          Every tenant shares one queue. Two runs from Acme can fill the limit
          while Globex and Initech wait.
        </p>
        <div className="flex flex-col gap-3">
          <p className="text-v1-body-sm uppercase tracking-[0.04em] text-v1-frost/45">
            Running
          </p>
          <div className="flex flex-wrap gap-2">
            {SHARED_RUNNING.map((tenant, i) => (
              <Chip key={`${tenant.id}-${i}`} tenant={tenant} />
            ))}
          </div>
          <p className="text-v1-body-sm uppercase tracking-[0.04em] text-v1-frost/45">
            Waiting
          </p>
          <div className="flex flex-wrap gap-2">
            {SHARED_WAITING.map((tenant) => (
              <Chip key={tenant.id} tenant={tenant} muted />
            ))}
          </div>
        </div>
      </article>

      <article className="flex flex-col gap-5 border-2 border-v1-frost p-6 sm:p-8">
        <div className="flex flex-col gap-2">
          <p className="font-v1Label text-[13px] uppercase tracking-[0.04em] text-v1-accent-green">
            Keyed on tenant ID
          </p>
          <p className="font-mono text-[13px] text-v1-frost/70">
            concurrency: {'{ limit: 5, key: "event.data.tenantId" }'}
          </p>
        </div>
        <p className="text-v1-body-md text-v1-frost/75">
          Each tenant gets its own limit of five, so Acme&apos;s runs don&apos;t
          use up the slots for Globex or Initech.
        </p>
        <div className="flex flex-col gap-3">
          {keyedRows.map(({ tenant, running, queued }) => (
            <div
              key={tenant.id}
              className="flex items-center justify-between gap-3 rounded-md border border-v1-frost/15 px-3 py-2"
            >
              <Chip tenant={tenant} />
              <span className="flex flex-wrap justify-end gap-x-3 font-mono text-[12px] text-v1-frost/60">
                <span className="whitespace-nowrap">
                  {running}/{KEYED_LIMIT} running
                </span>
                {queued > 0 ? (
                  <span className="whitespace-nowrap">{queued} queued</span>
                ) : null}
              </span>
            </div>
          ))}
        </div>
      </article>
    </div>
  );
}
