"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CarouselArrow } from "@/components/v1/sections/shared/CarouselArrow";
import { cn } from "@/utils/v1/cn";
import { refLinkProps } from "@/utils/v1/ref";
import { V1_CYCLE_MS } from "@/utils/v1/springs";

// Rotating startup quotes for the /startups hero, in the site's own
// testimonial vocabulary: logo tabs (as in TestimonialsCarousel), the quote
// in the heading face (as in SocialQuote/FormTestimonial), and the shared
// segmented progress rail with arrows on the site-wide 7s cadence. Quotes
// are copied word for word from the customer stories already on the site.
const QUOTES = [
  {
    id: "ordinal",
    label: "Ordinal",
    logo: { src: "/assets/customers/ordinal-logo-white.svg", width: 109, height: 30 },
    quote:
      "Inngest let us outsource all the infrastructure under our orchestration, to continue to scale Ordinal with just two engineers. Defining what needs to happen in code just makes sense to me.",
    author: "Francisco Delgado",
    role: "Co-founder, Ordinal",
    href: "/customers/ordinal?ref=startups-hero",
  },
  {
    id: "day-ai",
    label: "Day AI",
    logo: { src: "/assets/v1/logos/day-ai.svg", width: 159, height: 50 },
    quote:
      "Inngest is like the nervous system of Day AI, it makes things reliable by default so we can focus on building.",
    author: "Erik Munson",
    role: "Founding Engineer, Day AI",
    href: "/customers/day-ai?ref=startups-hero",
  },
  {
    id: "outtake",
    label: "Outtake",
    logo: { src: "/assets/v1/logos/outtake.svg", width: 181, height: 32 },
    quote:
      "Inngest gives us fine-grained control over errors, and how they propagate, so we can just focus on what the agents should do, not what to do when they fail.",
    author: "Diego Escobedo",
    role: "Founding Engineer, Outtake",
    href: "/customers/outtake?ref=startups-hero",
  },
  {
    id: "featured",
    label: "Featured",
    logo: {
      src: "https://cdn.inngest.com/customers/featured/04_Featured_Main%20Logo_White_RGB.png",
      width: 155,
      height: 32,
    },
    quote:
      "Inngest helps our trains (workflows) run; without losing sleep or manually shoveling coal into an engine.",
    author: "Brett Farmiloe",
    role: "CTO, Featured",
    href: "/customers/featured?ref=startups-hero",
  },
];

// Logos share one max height and shrink to fit their column, so the tab
// row stays on one line at narrow widths.
const LOGO_HEIGHT = 22;

export default function HeroQuotes() {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = QUOTES.length;
  const go = (i: number) => setActive((i + total) % total);
  const q = QUOTES[active];
  const running = !paused && !reduceMotion;

  return (
    <figure
      aria-roledescription="carousel"
      aria-label="What startups say about Inngest"
      className="flex w-full flex-col gap-8"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Logo tabs: active logo full strength, the rest dimmed. */}
      <div
        role="tablist"
        aria-label="Choose a customer"
        className="grid grid-cols-4 items-center gap-x-6"
      >
        {QUOTES.map((item, i) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-label={item.label}
            onClick={() => go(i)}
            className="flex min-w-0 cursor-pointer items-center"
          >
            <img
              src={item.logo.src}
              alt=""
              aria-hidden="true"
              width={Math.round((item.logo.width / item.logo.height) * LOGO_HEIGHT)}
              height={LOGO_HEIGHT}
              className={cn(
                "block h-auto max-w-full object-contain object-left motion-safe:transition-opacity motion-safe:duration-500",
                i === active ? "opacity-100" : "opacity-25 hover:opacity-60"
              )}
              style={{ maxHeight: LOGO_HEIGHT }}
            />
          </button>
        ))}
      </div>

      <div className="relative min-h-[220px] sm:min-h-[190px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={q.id}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col gap-6"
          >
            <blockquote className="font-v1Heading text-[20px] leading-[1.45] tracking-[-0.01em] text-v1-frost lg:text-[22px]">
              &ldquo;{q.quote}&rdquo;
            </blockquote>
            <figcaption className="flex flex-col gap-1 font-v1Body text-[14px] leading-[1.5]">
              <span className="text-v1-frost">{q.author}</span>
              <span className="text-v1-frost/70">{q.role}</span>
              <a
                {...refLinkProps(q.href)}
                className="text-v1-body-sm mt-2 w-fit text-v1-frost/60 underline hover:text-v1-accent-salmon"
              >
                Read the story
              </a>
            </figcaption>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Shared segmented rail + arrows, same as the testimonials carousel. */}
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => go(active - 1)}
          aria-label="Previous quote"
          className="inline-flex shrink-0 items-center justify-center rounded-full bg-v1-frost/[0.04] text-v1-frost hover:bg-v1-frost/[0.12]"
        >
          <CarouselArrow className="size-8 rotate-180" />
        </button>
        <div className="flex flex-1 gap-1.5">
          {QUOTES.map((item, i) => (
            <div
              key={item.id}
              className="relative h-1 flex-1 overflow-hidden bg-v1-frost/20"
            >
              {(i < active || (i === active && reduceMotion)) && (
                <div className="absolute inset-0 bg-v1-frost" />
              )}
              {i === active && !reduceMotion && (
                <div
                  key={active}
                  onAnimationEnd={() => go(active + 1)}
                  className="absolute inset-0 origin-left bg-v1-frost"
                  style={{
                    animation: `v1-carousel-progress ${V1_CYCLE_MS}ms linear forwards`,
                    animationPlayState: running ? "running" : "paused",
                  }}
                />
              )}
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(active + 1)}
          aria-label="Next quote"
          className="inline-flex shrink-0 items-center justify-center rounded-full bg-v1-frost/[0.04] text-v1-frost hover:bg-v1-frost/[0.12]"
        >
          <CarouselArrow className="size-8" />
        </button>
      </div>
    </figure>
  );
}
