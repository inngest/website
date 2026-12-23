"use client";

import { useEffect, useState } from "react";

const TENANTS = [
  { id: "acme", tone: "bg-v1-accent-green" },
  { id: "globex", tone: "bg-[#7EB6FF]" },
  { id: "initech", tone: "bg-[#C8F54A]" },
] as const;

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
      setTick((value) => (value + 1) % 6);
    }, 900);
    return () => window.clearInterval(id);
  }, []);

  const sharedRunning = [TENANTS[tick % 3], TENANTS[(tick + 1) % 3]];
  const keyedRunning = TENANTS.map((tenant, i) => ({
    tenant,
    busy: (tick + i) % 2 === 0,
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
            {sharedRunning.map((tenant, i) => (
              <Chip key={`${tenant.id}-${i}`} tenant={tenant} />
            ))}
          </div>
          <p className="text-v1-body-sm uppercase tracking-[0.04em] text-v1-frost/45">
            Waiting
          </p>
          <div className="flex flex-wrap gap-2">
            {TENANTS.map((tenant) => (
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
          Each tenant gets its own allowance, so one customer&apos;s backlog
          doesn&apos;t hold up the rest.
        </p>
        <div className="flex flex-col gap-3">
          {keyedRunning.map(({ tenant, busy }) => (
            <div
              key={tenant.id}
              className="flex items-center justify-between gap-3 rounded-md border border-v1-frost/15 px-3 py-2"
            >
              <Chip tenant={tenant} />
              <span className="font-mono text-[12px] text-v1-frost/60">
                {busy ? "running" : "queued"}
              </span>
            </div>
          ))}
        </div>
      </article>
    </div>
  );
}
