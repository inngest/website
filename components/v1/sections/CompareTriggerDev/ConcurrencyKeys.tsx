"use client";

import { useEffect, useState } from "react";

const STORES = {
  acme: "bg-v1-accent-green",
  globex: "bg-[#7EB6FF]",
  initech: "bg-[#C8F54A]",
} as const;

type StoreId = keyof typeof STORES;

const LIMIT = 2;

/** One shared first-in, first-out queue. Acme's backlog arrived first. */
const SHARED_QUEUE: StoreId[] = [
  "acme",
  "acme",
  "acme",
  "acme",
  "globex",
  "initech",
];
const FRAMES = SHARED_QUEUE.length / LIMIT;

/** The same six runs, split into one lane per store. */
const LANES = (Object.keys(STORES) as StoreId[]).map((store) => {
  const total = SHARED_QUEUE.filter((id) => id === store).length;
  const running = Math.min(total, LIMIT);
  return { store, running, waiting: total - running };
});

function Chip({ store, muted = false }: { store: StoreId; muted?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-md border border-v1-frost/20 px-2.5 py-1.5 font-mono text-[12px] text-v1-frost ${
        muted ? "opacity-45" : ""
      }`}
    >
      <span className={`h-2 w-2 rounded-full ${STORES[store]}`} />
      {store}
    </span>
  );
}

export default function ConcurrencyKeys() {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;
    const id = window.setInterval(() => {
      setFrame((value) => (value + 1) % FRAMES);
    }, 1800);
    return () => window.clearInterval(id);
  }, []);

  // Each frame, the two running runs finish and rejoin the back of the queue.
  const start = frame * LIMIT;
  const queue = [...SHARED_QUEUE.slice(start), ...SHARED_QUEUE.slice(0, start)];
  const running = queue.slice(0, LIMIT);
  const waiting = queue.slice(LIMIT);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <article className="flex flex-col gap-5 border-2 border-v1-frost p-6 sm:p-8">
        <div className="flex flex-col gap-2">
          <p className="font-v1Label text-[13px] uppercase tracking-[0.04em] text-v1-frost/55">
            Without a key
          </p>
          <p className="font-mono text-[13px] text-v1-frost/70">
            concurrency: {`{ limit: ${LIMIT} }`}
          </p>
        </div>
        <p className="text-v1-body-md text-v1-frost/75">
          Every store shares one queue. Two runs from Acme can fill the limit
          while Globex and Initech wait.
        </p>
        <div className="flex flex-col gap-3">
          <p className="text-v1-body-sm uppercase tracking-[0.04em] text-v1-frost/45">
            Running
          </p>
          <div className="flex flex-wrap gap-2">
            {running.map((store, i) => (
              <Chip key={i} store={store} />
            ))}
          </div>
          <p className="text-v1-body-sm uppercase tracking-[0.04em] text-v1-frost/45">
            Waiting
          </p>
          <div className="flex flex-wrap gap-2">
            {waiting.map((store, i) => (
              <Chip key={i} store={store} muted />
            ))}
          </div>
        </div>
      </article>

      <article className="flex flex-col gap-5 border-2 border-v1-frost p-6 sm:p-8">
        <div className="flex flex-col gap-2">
          <p className="font-v1Label text-[13px] uppercase tracking-[0.04em] text-v1-accent-green">
            With a key
          </p>
          <p className="font-mono text-[13px] text-v1-frost/70">
            concurrency: {`{ limit: ${LIMIT}, key: "event.data.storeId" }`}
          </p>
        </div>
        <p className="text-v1-body-md text-v1-frost/75">
          Each store gets its own limit of two, so Acme&apos;s backlog does not
          hold up Globex or Initech.
        </p>
        <div className="flex flex-col gap-3">
          {LANES.map((lane) => (
            <div
              key={lane.store}
              className="flex items-center justify-between gap-3 rounded-md border border-v1-frost/15 px-3 py-2"
            >
              <Chip store={lane.store} />
              <span className="font-mono text-[12px] text-v1-frost/60">
                {lane.running} running
                {lane.waiting > 0 ? `, ${lane.waiting} waiting` : ""}
              </span>
            </div>
          ))}
        </div>
      </article>
    </div>
  );
}
