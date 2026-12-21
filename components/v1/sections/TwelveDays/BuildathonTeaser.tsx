"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { reveals } from "@/utils/v1/reveals";
import BuildathonForm from "@/components/v1/sections/TwelveDays/BuildathonForm";
import {
  BUILDATHON,
  buildathonClosed,
  BUILDATHON_TEASER,
  COLORS,
  COURSE_REPO,
  DAYS,
  replayUp,
} from "@/components/v1/sections/TwelveDays/data";
import { refLinkProps } from "@/utils/v1/ref";
import {
  buttonClass,
  POSTER_EYEBROW,
  POSTER_TITLE,
} from "@/components/v1/sections/TwelveDays/poster";

/**
 * The build-a-thon, all on the main page: the brief, the rules, the
 * twelve primitives, the prizes and the entry form (#submit). The old
 * /12-days-of-workflows/build-a-thon page redirects here.
 */
export default function BuildathonTeaser({ now }: { now: Date | null }) {
  // After December 23 the form gives way to a closed note. Before the
  // clock mounts, the form shows (as on the server render).
  const closed = buildathonClosed(now);
  const closedNote = replayUp(now)
    ? BUILDATHON.closed.replay
    : BUILDATHON.closed;

  return (
    <section
      id="build-a-thon"
      aria-labelledby="twelve-days-buildathon-heading"
      className="relative w-full scroll-mt-20"
      style={{ backgroundColor: COLORS.white, color: COLORS.ink }}
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-12 px-6 py-16 sm:px-9 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:items-start lg:px-8 lg:py-24">
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-6">
            <motion.p
              {...reveals.body}
              className={`${POSTER_EYEBROW} text-[#F65C4F]`}
            >
              {BUILDATHON_TEASER.eyebrow}
            </motion.p>
            <motion.h2
              {...reveals.heading}
              id="twelve-days-buildathon-heading"
              className={POSTER_TITLE}
            >
              <span className="block text-[#F65C4F]">
                {BUILDATHON_TEASER.title[0]}
              </span>
              <span className="block">{BUILDATHON_TEASER.title[1]}</span>
            </motion.h2>
            <motion.p
              {...reveals.body}
              className="max-w-[560px] text-[18px] leading-[28px] sm:text-[20px] sm:leading-[30px]"
            >
              {BUILDATHON.body}
            </motion.p>
          </div>

          {/* The prizes, compact: amount and place on one line each. */}
          <motion.div
            {...reveals.item(0)}
            className="flex flex-col gap-4 rounded-xl border-[3px] border-[#020202] bg-white p-6 shadow-[8px_8px_0_#020202]"
          >
            <h3 className={`${POSTER_EYEBROW} text-[#F65C4F]`}>
              {BUILDATHON_TEASER.prizesTitle}
            </h3>
            <ul className="flex flex-col pl-0">
              {BUILDATHON.prizes.map((p, i) => (
                <li
                  key={p.place}
                  className={
                    "flex list-none flex-col gap-1 py-3 " +
                    (i > 0 ? "border-t-2 border-[#020202]" : "pt-0")
                  }
                >
                  <span className="font-v1Label text-[14px]">{p.place}</span>
                  <span
                    className={
                      "font-sans font-black tracking-[-0.02em] " +
                      (p.prize.startsWith("$")
                        ? "text-[40px] leading-[1]"
                        : "text-[20px] leading-[1.15]")
                    }
                  >
                    {p.prize}
                  </span>
                  {"note" in p && (
                    <span className="text-[15px] leading-[1.3]">{p.note}</span>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div {...reveals.body} className="flex flex-col gap-4">
            <h3 className={POSTER_EYEBROW}>{BUILDATHON.primitivesTitle}</h3>
            <ol className="grid grid-cols-1 gap-2 pl-0 sm:grid-cols-2">
              {DAYS.map((d) => (
                <li
                  key={d.day}
                  className="flex list-none items-center gap-3 rounded-md border-2 border-[#020202] bg-white px-3 py-2"
                >
                  <span className="shrink-0 whitespace-nowrap font-v1Label text-[12px] text-[#020202]/60">
                    Day {d.day}
                  </span>
                  <Link
                    href={d.docs.href}
                    className="text-[16px] underline decoration-[#F65C4F] decoration-2 underline-offset-4 hover:decoration-[#020202]"
                  >
                    {d.primitive}
                  </Link>
                </li>
              ))}
            </ol>
            <a
              href={COURSE_REPO.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-v1Label text-[14px] underline underline-offset-4 hover:no-underline"
            >
              {COURSE_REPO.buildLabel} <span aria-hidden="true">↗</span>
            </a>
          </motion.div>
        </div>

        {/* The entry form. The four requirements, the example entry and
            the raffle note fold into a toggle above it, so the form isn't
            pushed down by a wall of text. */}
        <div id="submit" className="flex scroll-mt-24 flex-col gap-5">
          <div className="flex flex-col gap-2">
            <p className={`${POSTER_EYEBROW} text-[#F65C4F]`}>
              {BUILDATHON.chips[0]}
            </p>
            <h3 className="font-sans text-[clamp(36px,4.4vw,56px)] font-black leading-[0.95] tracking-[-0.02em]">
              {closed ? BUILDATHON.closed.title : BUILDATHON.formTitle}
            </h3>
            {!closed && (
              <p className="font-v1Label text-[15px]">{BUILDATHON.when}</p>
            )}
          </div>
          {closed ? (
            <div
              role="status"
              className="flex flex-col gap-4 rounded-xl border-[3px] border-[#020202] bg-[#F7DA10] p-6 shadow-[8px_8px_0_#020202]"
            >
              <p className="text-[16px] leading-[24px]">{closedNote.body}</p>
              <a
                {...refLinkProps(closedNote.cta.href)}
                className={buttonClass("ink") + " self-start"}
              >
                {closedNote.cta.label}
              </a>
            </div>
          ) : (
            <>
              <details className="group rounded-xl border-[3px] border-[#020202] bg-white">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-3 font-v1Label text-[14px] text-[#F65C4F] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#020202] sm:px-6 [&::-webkit-details-marker]:hidden">
                  <span className="underline underline-offset-4">
                    {BUILDATHON.rulesToggle}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-[#020202] transition-transform group-open:rotate-180"
                  >
                    ↓
                  </span>
                </summary>
                <div className="flex flex-col gap-3 border-t-2 border-[#020202] p-5 sm:p-6">
                  <ol className="flex flex-col gap-2 pl-0">
                    {BUILDATHON.rules.map((r, i) => (
                      <li
                        key={r}
                        className="flex list-none gap-3 text-[16px] leading-[24px]"
                      >
                        <span className="font-v1Label text-[#F65C4F]">
                          {i + 1}.
                        </span>
                        {r}
                      </li>
                    ))}
                  </ol>
                  <p className="text-[13px] italic leading-[20px] text-[#020202]/70">
                    {BUILDATHON.rulesFootnote}
                  </p>
                  <div className="flex flex-col gap-1 border-t-2 border-[#020202] pt-3">
                    <p className="font-v1Label text-[13px]">
                      {BUILDATHON.example.title}
                    </p>
                    <p className="text-[15px] leading-[22px]">
                      {BUILDATHON.example.body}
                    </p>
                  </div>
                  <p className="border-t-2 border-[#020202] pt-3 font-v1Label text-[13px]">
                    {BUILDATHON.separate}
                  </p>
                </div>
              </details>
              <BuildathonForm />
            </>
          )}
        </div>
      </div>
    </section>
  );
}
