"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { clearHeroPanel, setHeroPanel } from "@/utils/v1/heroNav";
import { tweens } from "@/utils/v1/springs";
import { refLinkProps } from "@/utils/v1/ref";
import {
  BUILDATHON_CLOSES_AT,
  lessonsDone,
  COLORS,
  HERO,
  LIVESTREAM,
} from "@/components/v1/sections/TwelveDays/data";
import {
  buttonClass,
  Chip,
  POSTER_HUGE,
  POSTER_MONO,
} from "@/components/v1/sections/TwelveDays/poster";

// Same entry as the city campaign heroes: SSR at the from-state, then
// animate in on hydration with no snap.
const entry = (delayMs: number) => ({
  style: {
    opacity: 0,
    transform: "translateY(14px)",
    willChange: "transform, opacity",
  } as const,
  initial: false as const,
  animate: { opacity: 1, y: 0 } as const,
  transition: { ...tweens.entry, delay: delayMs / 1000 },
});

/**
 * Poster-style hero: salmon field, a huge white line, a mono line, a
 * huge black line — set like the "Huge day for people who refuse to
 * stop running" posters — with the cat-and-rats wreath on the right.
 */
/**
 * The hero's second button, by the page clock: the build-a-thon until
 * submissions close, then the livestream sign-up, then the stream itself
 * while it's on, then nothing. Before the clock has ticked (the first
 * render), the build-a-thon button.
 */
function secondButton(now: Date | null) {
  if (!now || now < BUILDATHON_CLOSES_AT) return HERO.build;
  const start = new Date(LIVESTREAM.start).getTime();
  const end = start + LIVESTREAM.minutes * 60_000;
  if (now.getTime() < start) return HERO.livestream;
  if (now.getTime() < end) return HERO.watchLive;
  return null;
}

/**
 * Both hero buttons, by the page clock:
 * - Lessons still coming: the email sign-up, then secondButton.
 * - Every lesson out, submissions still open: "Submit your workflow",
 *   then "Watch the finale".
 * - Submissions closed: "Watch the lessons", then secondButton
 *   (the livestream sign-up, the stream, then nothing).
 */
function heroButtons(now: Date | null) {
  if (!lessonsDone(now)) return [HERO.signup, secondButton(now)] as const;
  if (now && now < BUILDATHON_CLOSES_AT)
    return [HERO.build, HERO.finale] as const;
  return [HERO.lessons, secondButton(now)] as const;
}

export default function Hero({ now }: { now: Date | null }) {
  const [first, second] = heroButtons(now);
  // Tell the fixed header it sits on salmon, so its nav-hover wipe goes
  // dark instead of vanishing (same signal SplitHero publishes).
  const heroToken = useRef<object>({});
  useEffect(() => {
    const token = heroToken.current;
    setHeroPanel("salmon", token);
    return () => clearHeroPanel(token);
  }, []);

  return (
    <section
      aria-labelledby="twelve-days-hero-heading"
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: COLORS.salmon, color: COLORS.ink }}
    >
      <div className="relative mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-x-10 px-6 pb-16 pt-24 sm:px-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,34%)] lg:px-8 lg:pb-0 lg:pt-36">
        <div className="flex flex-col lg:pb-24">
          <motion.ul
            {...entry(40)}
            className="flex list-none flex-wrap gap-2 pl-0"
          >
            {HERO.chips.map((c) => (
              <li key={c} className="list-none">
                <Chip>{c}</Chip>
              </li>
            ))}
          </motion.ul>

          {/* Read as one heading; the three poster lines are visual. */}
          <h1
            id="twelve-days-hero-heading"
            aria-label={HERO.label}
            className="mt-8 flex flex-col lg:mt-10"
          >
            <motion.span
              {...entry(120)}
              aria-hidden="true"
              className={`${POSTER_HUGE} block text-white`}
            >
              {HERO.titleTop}
            </motion.span>
            <motion.span
              {...entry(220)}
              aria-hidden="true"
              className={`${POSTER_MONO} my-3 block max-w-[22ch]`}
            >
              {HERO.titleMid}
            </motion.span>
            <motion.span
              {...entry(320)}
              aria-hidden="true"
              // "Workflows" is too long for the poster size: scaled to
              // fill the text column's width instead.
              className={`${POSTER_HUGE} block !text-[12.4vw] lg:!text-[min(8.4vw,121px)]`}
            >
              {HERO.titleBottom}
            </motion.span>
          </h1>

          <motion.p
            {...entry(440)}
            className="mt-8 max-w-[560px] text-[18px] leading-[28px] sm:text-[20px] sm:leading-[30px]"
          >
            {lessonsDone(now) ? HERO.bodyDone : HERO.body}
          </motion.p>

          <motion.div
            {...entry(540)}
            className="mt-8 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center"
          >
            <a href={first.href} className={buttonClass("ink")}>
              {first.label}
            </a>
            {/* Second button: changes with the date (secondButton). */}
            {second && (
              <a
                {...refLinkProps(second.href)}
                className={buttonClass("outline")}
              >
                {second.label}
              </a>
            )}
          </motion.div>
        </div>

        {/* The wreath: a grinning black cat ringed by scarfed rats. */}
        <motion.div
          {...entry(380)}
          className="relative mx-auto mt-12 w-full max-w-[360px] lg:mt-[69px] lg:max-w-none lg:self-start"
        >
          <Image
            src="/assets/v1/12-days/wreath.webp"
            alt="A grinning black cat with a lit candle on its head, ringed by a wreath of green and yellow rats in striped scarfs, tied off with a bow and mistletoe."
            width={1400}
            height={1842}
            priority
            sizes="(max-width: 1024px) 360px, 34vw"
            className="h-auto w-full"
          />
          {/* The candle flame, cut out of the wreath art (wreath-flame.webp,
              3KB) and laid exactly over it, flickers on a loop. CSS
              transform only, and it only ever grows from its base, so the
              flame painted underneath never peeks out. Still for anyone
              who prefers reduced motion. */}
          <Image
            src="/assets/v1/12-days/wreath-flame.webp"
            alt=""
            aria-hidden="true"
            draggable={false}
            width={40}
            height={73}
            quality={95}
            sizes="16px"
            className="pointer-events-none absolute h-auto max-w-none select-none motion-safe:animate-flame-flicker"
            style={{
              left: `${(664 / 1400) * 100}%`,
              top: `${(284 / 1842) * 100}%`,
              width: `${(40 / 1400) * 100}%`,
              transformOrigin: "48.75% 100%",
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}
