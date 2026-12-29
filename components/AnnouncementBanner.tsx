"use client";

import React, { useSyncExternalStore } from "react";
import { refLinkProps } from "@/utils/v1/ref";

type Props = {
  href: string;
  children: React.ReactNode;
  className?: string;
  target?: string;
  rel?: string;
};

/**
  Hide the page banner on specific pages by including this at the top of page.tsx:

  <style global>{`
    .page-banner {
      display: none;
    }
  `}</style>
 */

// Matches the v1 feature card salmon: bg-v1-accent-salmon-gradient = rgb(247, 98, 70).
// Set as a literal (not a Tailwind `bg-v1-*` utility) so it renders correctly on
// every caller of this shared component, including legacy/pages-router routes
// that don't load styles/v1.css (where `--color-v1-*` custom properties are undefined).
const BANNER_BG = "rgb(247, 98, 70)";

// Inline SVG feTurbulence noise — zero network request, seamlessly tileable at any scale.
const NOISE_BG =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.72' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.18'/%3E%3C/svg%3E\")";

const Banner: React.FC<Props> = ({
  href,
  children,
  className,
  target,
  rel,
}) => (
  <a
    {...refLinkProps(href)}
    target={target}
    rel={rel}
    // use the .page-banner class to hide it on select pages via CSS
    // hidden on mobile/tablet, flex on desktop (lg+) — matches the v1 redesign's
    // own banner breakpoint from the prior global-promo-banner work
    className={`page-banner group relative hidden w-full items-center justify-center gap-1.5 overflow-hidden
                px-6 py-1.5 font-v1Heading text-sm text-white
                transition-opacity hover:opacity-90 lg:flex ${className}`}
    style={{ backgroundColor: BANNER_BG }}
  >
    {/* Inline SVG noise overlay — soft-light grain with zero added bytes or requests */}
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{
        backgroundImage: NOISE_BG,
        backgroundSize: "200px 200px",
        mixBlendMode: "soft-light",
      }}
    />
    <span className="relative">{children}</span>
  </a>
);

type ScheduledBanner = {
  /** When this banner takes over from the one before it (ISO, Eastern). */
  from: string;
  href: string;
  /** Bold opening line. */
  lead?: string;
  body?: string;
  /** Underlined, before the arrow. */
  cta: string;
  emoji?: string;
};

const PAGE = "/12-days-of-workflows?ref=site-banner";

/**
 * The 12 Days of Workflows banners, oldest first. Each one runs from
 * midnight Eastern on its date until the next takes over; the last one
 * stays up until this list is replaced.
 */
const SCHEDULE: ScheduledBanner[] = [
  {
    // BRAND-142
    from: "2026-12-19T00:00:00-05:00",
    href: `${PAGE}#build-a-thon`,
    lead: "One simple task. Twelve workflow patterns.",
    body: "Submit your weird workflow by December 23.",
    cta: "See the challenge",
  },
  {
    // BRAND-143
    from: "2026-12-23T00:00:00-05:00",
    href: `${PAGE}#finale`,
    lead: "Come see what everyone built.",
    body: "Join Jason for the weird workflow finale on December 29.",
    cta: "Get finale details",
  },
  {
    from: "2026-12-24T00:00:00-05:00",
    href: `${PAGE}#register`,
    emoji: "📺",
    cta: "12 Days of Workflows finale: live with CodeTV, Dec 29 at 10am PT. Register free",
  },
  {
    // BRAND-144
    from: "2026-12-29T00:00:00-05:00",
    href: "/12-days-of-workflows/live?ref=site-banner",
    lead: "Join us for the 12 Days of [weird] Workflows finale at 10am PT/1pm ET.",
    cta: "Watch the livestream",
  },
  {
    // BRAND-145: straight to the player on /live
    from: "2026-12-30T00:00:00-05:00",
    href: "/12-days-of-workflows/live?ref=site-banner",
    lead: "Meet the winner. See the weirdness.",
    body: "Watch the 12 Days of Workflows finale.",
    cta: "Watch the replay",
  },
];

/**
 * Index of the banner that's up now. Off production, `?now=<ISO time>`
 * previews any date, as on the 12 Days page.
 */
function currentIndex(): number {
  let t = Date.now();
  if (process.env.NEXT_PUBLIC_VERCEL_ENV !== "production") {
    const override = new URLSearchParams(window.location.search).get("now");
    const parsed = override ? Date.parse(override) : NaN;
    if (!Number.isNaN(parsed)) t = parsed;
  }
  const started = SCHEDULE.filter((b) => Date.parse(b.from) <= t).length;
  return Math.max(0, started - 1);
}

/** Check once a minute, so a tab left open changes over too. */
function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(id);
}

/** Pages are built ahead of time, so the server can't know the date. */
const onServer = () => null;

export default function AnnouncementBanner() {
  const index = useSyncExternalStore(subscribe, currentIndex, onServer);
  const banner = SCHEDULE[index ?? 0];
  return (
    <Banner href={banner.href}>
      {/* Until the browser says which banner is up, the bar holds its
          height with the text hidden, so an old one never flashes. */}
      <span
        className={
          "inline-flex flex-wrap items-center justify-center gap-x-1.5 " +
          (index === null ? "invisible" : "")
        }
      >
        {banner.emoji && <span aria-hidden="true">{banner.emoji}</span>}
        {banner.lead && <span className="font-semibold">{banner.lead}</span>}
        {banner.body && <span className="font-normal">{banner.body}</span>}
        <span className="inline-flex items-center gap-1">
          <span className="font-normal underline underline-offset-2">
            {banner.cta}
          </span>
          <span aria-hidden="true">→</span>
        </span>
      </span>
    </Banner>
  );
}
