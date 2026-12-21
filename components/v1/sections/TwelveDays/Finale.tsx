"use client";

import Image from "next/image";
import { motion } from "motion/react";
import Link from "next/link";
import { reveals } from "@/utils/v1/reveals";
import {
  buildathonClosed,
  COLORS,
  FINALE,
  LIVESTREAM,
  replayUp,
} from "@/components/v1/sections/TwelveDays/data";
import LivestreamForm from "@/components/v1/sections/TwelveDays/LivestreamForm";
import { refLinkProps } from "@/utils/v1/ref";
import {
  buttonClass,
  Chip,
  POSTER_TITLE,
} from "@/components/v1/sections/TwelveDays/poster";

/**
 * The finale: a live CodeTV episode building a Rube Goldberg machine
 * out of everything behind the doors, where the build-a-thon winners
 * are picked. The art sits in a YouTube-style player so it's obvious
 * this is a livestream, on our channel with CodeTV.
 *
 * TODO: swap the art for Jason's photo inside the player once CodeTV
 * sends one we're cleared to use.
 */
export default function Finale({ now }: { now: Date | null }) {
  // From the morning after, the story is in the past tense and a button
  // to the replay takes the sign-up form's place.
  const replay = replayUp(now);
  const { chips, title } = replay ? FINALE.replay : FINALE;
  const body = replay
    ? FINALE.replay.body
    : buildathonClosed(now)
    ? FINALE.bodyClosed
    : FINALE.body;
  return (
    <section
      id="finale"
      aria-labelledby="twelve-days-finale-heading"
      className="relative w-full scroll-mt-20 overflow-hidden"
      style={{ backgroundColor: COLORS.salmon, color: COLORS.ink }}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-6 py-16 sm:px-9 sm:py-20 lg:gap-12 lg:px-8 lg:py-24">
        {/* The heading runs the full width; the story, the sign-up and
            the player sit side by side under it. */}
        <div className="flex flex-col gap-6">
          <motion.ul
            {...reveals.body}
            className="flex list-none flex-wrap gap-2 pl-0"
          >
            {chips.map((c, i) => (
              <li key={c} className="list-none">
                <Chip tone={i === 0 ? "dark" : "light"}>{c}</Chip>
              </li>
            ))}
          </motion.ul>
          <motion.h2
            {...reveals.heading}
            id="twelve-days-finale-heading"
            className={POSTER_TITLE}
          >
            <span className="block text-white">{title[0]}</span>
            <span className="block">{title[1]}</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start">
          <div className="flex flex-col gap-6">
            {body.map((p) => (
              <motion.p
                key={p}
                {...reveals.body}
                className="max-w-[560px] text-[18px] leading-[28px] sm:text-[20px] sm:leading-[30px]"
              >
                {p}
              </motion.p>
            ))}
            {/* Registering here adds them to the livestream list: reminders
              and the calendar invite go out from Customer.io. */}
            <motion.div
              {...reveals.body}
              id="register"
              className="flex max-w-[520px] scroll-mt-24 flex-col gap-3"
            >
              {replay ? (
                <Link
                  {...refLinkProps(FINALE.replay.cta.href)}
                  className={buttonClass("ink") + " self-start"}
                >
                  {FINALE.replay.cta.label}
                </Link>
              ) : (
                <>
                  <p className="font-v1Label text-[15px]">
                    {LIVESTREAM.form.title} · {LIVESTREAM.when}
                  </p>
                  <LivestreamForm />
                </>
              )}
            </motion.div>
          </div>

          <motion.div
            {...reveals.item(0)}
            className="flex w-full flex-col gap-6"
          >
            {/* A YouTube-style player: video area, then the title row. The
              whole thing links to the livestream page. */}
            <Link
              href={FINALE.watch.href}
              aria-label={`${
                replay ? FINALE.replay.cta.label : FINALE.watch.label
              }: ${FINALE.player.title}`}
              className="group block overflow-hidden rounded-xl border-[3px] border-[#020202] bg-white shadow-[8px_8px_0_#020202] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#F7DA10] motion-safe:transition-transform motion-safe:hover:-translate-y-1"
            >
              <div className="relative aspect-video overflow-hidden bg-[#F65C4F]">
                <Image
                  src={FINALE.image}
                  alt={FINALE.imageAlt}
                  width={1300}
                  height={1405}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="absolute left-1/2 top-0 h-auto w-[78%] -translate-x-1/2 -translate-y-[6%]"
                />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded bg-[#020202] px-2 py-0.5 font-v1Label text-[12px] font-semibold text-white">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-white"
                  />
                  {replay ? FINALE.replay.badge : FINALE.player.live}
                </span>
                {/* Play button */}
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 flex h-12 w-[68px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[14px] bg-[#020202] group-hover:scale-110 motion-safe:transition-transform"
                >
                  <span className="ml-1 block h-0 w-0 border-y-[10px] border-l-[17px] border-y-transparent border-l-white" />
                </span>
              </div>
              <div className="flex items-center gap-3 border-t-[3px] border-[#020202] p-4">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#020202] font-v1Label text-[11px] font-semibold text-[#F7DA10]"
                >
                  TV
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="truncate font-sans text-[16px] font-black leading-[1.2]">
                    {FINALE.player.title}
                  </span>
                  <span className="font-v1Label text-[13px] text-[#020202]/60">
                    {FINALE.player.channel}
                  </span>
                </span>
              </div>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
