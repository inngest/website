"use client";

import { motion } from "motion/react";
import { reveals } from "@/utils/v1/reveals";
import {
  COLORS,
  lessonsDone,
  PARTICIPATE,
} from "@/components/v1/sections/TwelveDays/data";
import { POSTER_EYEBROW } from "@/components/v1/sections/TwelveDays/poster";

/**
 * "How to participate", right under the hero: the three ways in (learn,
 * daily prizes, build-a-thon) side by side, so nobody has to scroll the
 * whole page to work out what's what. Each links to where it happens.
 */
export default function HowToParticipate({ now }: { now: Date | null }) {
  // Once every lesson is out, the Learn and Daily prizes cards stop
  // asking people to sign up or enter.
  const done = lessonsDone(now);
  return (
    <section
      id="how-to-participate"
      aria-labelledby="twelve-days-participate-heading"
      className="w-full scroll-mt-20"
      style={{ backgroundColor: COLORS.yellow, color: COLORS.ink }}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-5 px-6 py-10 sm:px-9 lg:px-8 lg:py-12">
        <h2 id="twelve-days-participate-heading" className={POSTER_EYEBROW}>
          {PARTICIPATE.title}
        </h2>
        <ol className="grid grid-cols-1 gap-4 pl-0 md:grid-cols-3">
          {PARTICIPATE.tracks.map((track, i) => (
            <motion.li
              key={track.name}
              {...reveals.item(i)}
              className="flex list-none flex-col gap-2 rounded-xl border-[3px] border-[#020202] bg-white p-5 shadow-[6px_6px_0_#020202]"
            >
              <p className="font-v1Label text-[13px]">{track.when}</p>
              <h3 className="font-sans text-[24px] font-black leading-[1.05] tracking-[-0.01em]">
                {track.name}
              </h3>
              <p className="text-[15px] leading-[22px]">
                {done && "done" in track && "body" in track.done
                  ? track.done.body
                  : track.body}
              </p>
              <a
                href={track.href}
                className="mt-auto inline-flex items-center gap-2 pt-1 font-v1Label text-[13px] underline underline-offset-4 hover:no-underline"
              >
                {done && "done" in track && "cta" in track.done
                  ? track.done.cta
                  : track.cta}{" "}
                <span aria-hidden="true">↓</span>
              </a>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
