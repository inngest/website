"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { refLinkProps } from "@/utils/v1/ref";

// Rotating customer quotes for the /startups hero (same pattern as
// neon.com/startups). Quotes are copied word for word from the customer
// stories and testimonials already on the site; `highlight` is the phrase
// picked out in salmon and must appear exactly in `quote`.
const QUOTES = [
  {
    id: "ordinal",
    quote:
      "Inngest let us outsource all the infrastructure under our orchestration, to continue to scale Ordinal with just two engineers. Defining what needs to happen in code just makes sense to me.",
    highlight: "scale Ordinal with just two engineers",
    author: "Francisco Delgado",
    role: "Co-founder, Ordinal",
    href: "/customers/ordinal?ref=startups-hero",
  },
  {
    id: "day-ai",
    quote:
      "Inngest is like the nervous system of Day AI, it makes things reliable by default so we can focus on building.",
    highlight: "reliable by default so we can focus on building",
    author: "Erik Munson",
    role: "Founding Engineer, Day AI",
    href: "/customers/day-ai?ref=startups-hero",
  },
  {
    id: "outtake",
    quote:
      "Inngest gives us fine-grained control over errors, and how they propagate, so we can just focus on what the agents should do, not what to do when they fail.",
    highlight: "focus on what the agents should do",
    author: "Diego Escobedo",
    role: "Founding Engineer, Outtake",
    href: "/customers/outtake?ref=startups-hero",
  },
  {
    id: "featured",
    quote:
      "Inngest helps our trains (workflows) run; without losing sleep or manually shoveling coal into an engine.",
    highlight: "without losing sleep",
    author: "Brett Farmiloe",
    role: "CTO, Featured",
    href: "/customers/featured?ref=startups-hero",
  },
];

const HOLD_MS = 7000;
const TICK_MS = 100;

function Highlighted({ text, phrase }: { text: string; phrase: string }) {
  const i = text.indexOf(phrase);
  if (i === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <mark className="bg-v1-accent-salmon/15 px-0.5 text-v1-accent-salmon">
        {phrase}
      </mark>
      {text.slice(i + phrase.length)}
    </>
  );
}

export default function HeroQuotes() {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);

  // Auto-advance, paused on hover/focus and off entirely for reduced motion.
  useEffect(() => {
    if (reduceMotion || paused) return;
    const id = window.setInterval(() => {
      setProgress((p) => {
        const next = p + TICK_MS / HOLD_MS;
        if (next >= 1) {
          setActive((a) => (a + 1) % QUOTES.length);
          return 0;
        }
        return next;
      });
    }, TICK_MS);
    return () => window.clearInterval(id);
  }, [reduceMotion, paused]);

  const select = (i: number) => {
    setActive(i);
    setProgress(0);
  };

  const q = QUOTES[active];

  return (
    <figure
      aria-roledescription="carousel"
      aria-label="What startups say about Inngest"
      className="flex w-full flex-col gap-6"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative min-h-[200px] sm:min-h-[180px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={q.id}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col gap-5"
          >
            <blockquote className="font-v1Mono text-[15px] leading-[1.6] text-v1-frost sm:text-[16px]">
              &ldquo;
              <Highlighted text={q.quote} phrase={q.highlight} />
              &rdquo;
            </blockquote>
            <figcaption className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-v1Mono text-[13px] text-v1-frost/60">
              <span>
                {q.author}, {q.role}
              </span>
              <a
                {...refLinkProps(q.href)}
                className="text-v1-frost underline hover:text-v1-accent-salmon"
              >
                Read the story
              </a>
            </figcaption>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* One segment per quote; the active one fills while it's shown. */}
      <div className="flex gap-2" role="tablist" aria-label="Choose a quote">
        {QUOTES.map((item, i) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-label={`Quote from ${item.role.split(", ").pop()}`}
            onClick={() => select(i)}
            className="group relative h-6 flex-1 cursor-pointer"
          >
            <span className="absolute inset-x-0 top-1/2 block h-[2px] -translate-y-1/2 overflow-hidden bg-v1-frost/15 group-hover:bg-v1-frost/30">
              <span
                className="block h-full bg-v1-frost"
                style={{
                  width:
                    i < active
                      ? "100%"
                      : i === active
                        ? `${reduceMotion ? 100 : progress * 100}%`
                        : "0%",
                }}
              />
            </span>
          </button>
        ))}
      </div>
    </figure>
  );
}
