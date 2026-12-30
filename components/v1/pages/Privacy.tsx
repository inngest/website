import { type ReactNode } from "react";
import {
  RiBarChart2Line,
  RiBillLine,
  RiExchangeLine,
  RiMailOpenLine,
  RiMegaphoneLine,
  RiPuzzle2Line,
  RiShieldCheckLine,
  RiToggleLine,
  RiUserLine,
  type RemixiconComponentType,
} from "@remixicon/react";
import PageShell from "@/components/v1/PageShell";
import PrivacyChoicesLink from "@/components/v1/PrivacyChoicesLink";
import LogoMarquee from "@/components/v1/sections/Home/LogoMarquee";
import { refLinkProps } from "@/utils/v1/ref";

// Privacy Policy — an 800px content column centred on the page: title, a
// list of data-processing services, the cookies / tracking / privacy
// choices section, contact info, and the iubenda footer note. Section
// rhythm is the content column's 44px gap; lines are #7A7A7A
// hairlines.

interface Service {
  icon: RemixiconComponentType;
  /** Service category (Heading/Xs, beside the icon). */
  name: string;
  /** The named tool/provider. */
  provider: string;
  /** "Personal Data: …" detail line. */
  data: string;
}

// The lower four services reuse the bill-line icon.
const SERVICES: Service[] = [
  {
    icon: RiBarChart2Line,
    name: "Analytics",
    provider: "Google Analytics 4",
    data: "Personal Data: browser information",
  },
  {
    icon: RiMailOpenLine,
    name: "Contacting the User",
    provider: "Contact form",
    data: "Personal Data: email address",
  },
  {
    icon: RiBillLine,
    name: "Tag Management",
    provider: "Google Tag Manager",
    data: "Personal Data: Trackers; Usage Data",
  },
  {
    icon: RiBillLine,
    name: "Handling payments",
    provider: "Stripe",
    data: "Personal Data: billing address; email address; first name; last name; payment info; purchase history; various types of Data as specified in the privacy policy of the service",
  },
  {
    icon: RiBillLine,
    name: "Registration and authentication provided directly by this Application",
    provider: "Direct Registration",
    data: "Personal Data: email address; password; workplace",
  },
  {
    icon: RiBillLine,
    name: "Hosting and backend infrastructure",
    provider: "Amazon Web Services (AWS)",
    data: "Personal Data: various types of Data as specified in the privacy policy of the service",
  },
];

const FULL_POLICY_URL =
  "https://www.iubenda.com/app/privacy-policy/26885259/legal";

interface CookieCategory {
  icon: RemixiconComponentType;
  name: string;
  /** What the category is for. */
  purpose: string;
  /** Example providers. The full, current list lives in the DataGrail
   * "Your Privacy Choices" panel, which is the source of truth. */
  examples: string;
}

// Mirrors the categories configured in DataGrail Consent Management.
const COOKIE_CATEGORIES: CookieCategory[] = [
  {
    icon: RiShieldCheckLine,
    name: "Essential (always on)",
    purpose: "Keep the site working and remember your privacy choices.",
    examples: "DataGrail and Vercel",
  },
  {
    icon: RiPuzzle2Line,
    name: "Functional",
    purpose: "Embedded content and sign-up features.",
    examples: "YouTube and X",
  },
  {
    icon: RiBarChart2Line,
    name: "Performance",
    purpose: "Help us understand how the site is used so we can improve it.",
    examples: "Google Analytics, Segment, and Amplitude",
  },
  {
    icon: RiMegaphoneLine,
    name: "Marketing",
    purpose:
      "Measure our ads, show you relevant ads on other sites, understand which companies and business contacts visit our site, and connect website activity to our marketing tools.",
    examples: "Google Ads, LinkedIn, Meta, Reddit, TikTok, X, and Vector",
  },
];

function Divider() {
  return <hr className="h-px w-full border-0 bg-v1-steel" />;
}

// Icon + heading row (Heading/Xs). The cap-trimmed heading collapses to
// the glyph height so the row hugs the 24px icon.
function IconRow({
  icon: Icon,
  gap,
  children,
}: {
  icon: RemixiconComponentType;
  gap: string;
  children: ReactNode;
}) {
  return (
    <div className={`flex items-center ${gap}`}>
      <Icon aria-hidden className="h-6 w-6 shrink-0 text-v1-frost" />
      <h3 className="text-v1-heading-xs text-white">{children}</h3>
    </div>
  );
}

function FootnoteLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      {...refLinkProps(href)}
      target="_blank"
      rel="noreferrer"
      className="underline underline-offset-2 hover:text-v1-frost/70 motion-safe:transition-colors"
    >
      {children}
    </a>
  );
}

export default function Privacy() {
  return (
    <PageShell>
      <div className="overflow-x-clip">
        {/* 800px reading column: 44px section gap. max-w 864 + lg:px-8
            lands the content at exactly 800 on desktop while keeping the
            v1 px-6/sm:px-9/lg:px-8 gutter idiom. Top padding clears the
            fixed header (~76px desktop) and scales down on mobile; bottom
            is a flat 80px before the closing lockup. */}
        <section className="mx-auto flex w-full max-w-[864px] flex-col gap-11 px-6 pb-20 pt-24 text-v1-frost sm:px-9 sm:pt-[120px] lg:px-8 lg:pt-[156px]">
          {/* Title block — gap 20. */}
          <header className="flex flex-col gap-5">
            <h1 className="font-v1Display uppercase leading-[1.25] tracking-[-0.01em] text-white [font-size:clamp(2.5rem,5.4vw,4rem)] [text-box-edge:cap_alphabetic] [text-box-trim:trim-both]">
              Privacy Policy
            </h1>
            <p className="text-v1-body-xs text-white">
              This Application collects some Personal Data from its Users
            </p>
          </header>

          <Divider />

          {/* Services — gap 24. */}
          <div className="flex flex-col gap-6">
            <h2 className="text-v1-heading-sm text-white">
              Personal Data processed for the following purposes and using the
              following services:
            </h2>
            <ul className="flex flex-col gap-6">
              {SERVICES.map((s) => (
                <li key={s.name} className="flex flex-col gap-4">
                  <IconRow icon={s.icon} gap="gap-3">
                    {s.name}
                  </IconRow>
                  {/* Detail block — pl 36 (icon 24 + gap 12), gap 16. The
                      token (cap-trim) sits on each <p>, not the flex
                      wrapper, so both lines hug their glyph box. */}
                  <div className="flex flex-col gap-4 pl-9">
                    <p className="text-v1-body-lg text-white">{s.provider}</p>
                    <p className="text-v1-body-lg text-v1-frost/50">{s.data}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <Divider />

          {/* Cookies, tracking, and privacy choices — gap 24. Keep in sync
              with the DataGrail consent setup (categories, GPC handling). */}
          <div id="cookies" className="flex scroll-mt-28 flex-col gap-6">
            <h2 className="text-v1-heading-sm text-white">
              Cookies, tracking, and your privacy choices
            </h2>
            <p className="text-v1-body-lg text-v1-frost/50">
              This section explains how inngest.com, our docs, and our sign-up
              pages use cookies and similar technologies, and the choices you
              have. Our{" "}
              <FootnoteLink href={FULL_POLICY_URL}>
                full Privacy Policy
              </FootnoteLink>{" "}
              covers how we handle personal data in the Inngest service.
            </p>
            <p className="text-v1-body-lg text-v1-frost/50">
              We also use Vercel Web Analytics, which doesn&rsquo;t use cookies
              and only counts visits in aggregate, so it runs for all visitors.
            </p>
            <ul className="flex flex-col gap-6">
              {COOKIE_CATEGORIES.map((c) => (
                <li key={c.name} className="flex flex-col gap-4">
                  <IconRow icon={c.icon} gap="gap-3">
                    {c.name}
                  </IconRow>
                  <div className="flex flex-col gap-4 pl-9">
                    <p className="text-v1-body-lg text-white">{c.purpose}</p>
                    <p className="text-v1-body-lg text-v1-frost/50">
                      Includes providers such as {c.examples}.
                    </p>
                  </div>
                </li>
              ))}
              <li>
                <p className="text-v1-body-lg pl-9 text-v1-frost/50">
                  For the full, current list of providers in each category, open{" "}
                  <PrivacyChoicesLink
                    refSource="privacy-page"
                    className="text-white underline underline-offset-2 hover:text-v1-frost/70 motion-safe:transition-colors"
                  />
                  .
                </p>
              </li>
              <li className="flex flex-col gap-4">
                <IconRow icon={RiExchangeLine} gap="gap-3">
                  &ldquo;Sale&rdquo; and &ldquo;sharing&rdquo;
                </IconRow>
                <p className="text-v1-body-lg pl-9 text-v1-frost/50">
                  When Marketing cookies are on, our advertising and data
                  partners may receive device and browser identifiers, your IP
                  address, pages you visit, and ad click IDs. If you sign up,
                  they may also receive a hashed version of your email address.
                  Some US state privacy laws treat this as &ldquo;selling&rdquo;
                  or &ldquo;sharing&rdquo; personal information, or
                  &ldquo;targeted advertising.&rdquo; We don&rsquo;t sell
                  personal information for money.
                </p>
                <p className="text-v1-body-lg pl-9 text-v1-frost/50">
                  This includes visitor-identification partners, which may match
                  your IP address and browser identifiers to the company you
                  work for or to a business contact profile.
                </p>
              </li>
              <li className="flex flex-col gap-4">
                <IconRow icon={RiToggleLine} gap="gap-3">
                  Your choices
                </IconRow>
                <ul className="text-v1-body-lg flex list-disc flex-col gap-3 pl-14 text-v1-frost/50 marker:text-v1-frost/50">
                  <li>
                    Change your choices anytime with{" "}
                    <PrivacyChoicesLink
                      refSource="privacy-page"
                      className="text-white underline underline-offset-2 hover:text-v1-frost/70 motion-safe:transition-colors"
                    />{" "}
                    (also in the site footer).
                  </li>
                  <li>
                    In the EU, UK, and other regions that require it, we only
                    use non-Essential cookies after you opt in.
                  </li>
                  <li>
                    We honor Global Privacy Control and Do Not Track as an
                    opt-out of Marketing cookies on the browser that sends them.
                  </li>
                  <li>
                    To access, correct, or delete your personal information, or
                    to appeal a decision, email{" "}
                    <a
                      href="mailto:hello@inngest.com"
                      className="underline underline-offset-2 hover:text-v1-frost motion-safe:transition-colors"
                    >
                      hello@inngest.com
                    </a>
                    . Exercising your privacy rights won&rsquo;t affect the
                    service or prices you get from us.
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          <Divider />

          {/* Contact Information — gap 24. */}
          <div className="flex flex-col gap-6">
            <h2 className="text-v1-heading-sm text-white">
              Contact Information
            </h2>
            <div className="flex flex-col gap-4">
              <IconRow icon={RiUserLine} gap="gap-[10px]">
                Owner &amp; Data Controller
              </IconRow>
              <div className="flex flex-col gap-4 pl-9 text-v1-frost/50">
                <p className="text-v1-body-lg">
                  Inngest Inc - 600 California St Suite 1200 San Francisco, CA
                  94109, USA
                </p>
                <p className="text-v1-body-lg">
                  Owner Contact Email:{" "}
                  <a
                    href="mailto:hello@inngest.com"
                    className="underline underline-offset-2 hover:text-v1-frost motion-safe:transition-colors"
                  >
                    hello@inngest.com
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Footer note — divider + note, gap 44. */}
          <div className="flex flex-col gap-11">
            <Divider />
            {/* gap-[27px] = the blank line between the two paragraphs
                (one body-lg-loose line box). */}
            <div className="text-v1-body-lg-loose flex flex-col gap-[27px] text-white">
              <p>Last updated: December 30, 2026</p>
              <p>
                This document has been created with the iubenda{" "}
                <FootnoteLink href="https://www.iubenda.com/en/privacy-and-cookie-policy-generator">
                  Privacy and Cookie Policy Generator
                </FootnoteLink>
                . See also the{" "}
                <FootnoteLink href="https://www.iubenda.com/en/terms-and-conditions-generator">
                  Terms and Conditions Generator
                </FootnoteLink>
                .{" "}
                <FootnoteLink href="https://www.iubenda.com/en/">
                  iubenda
                </FootnoteLink>{" "}
                hosts this content and only collects{" "}
                <FootnoteLink href="https://www.iubenda.com/privacy-policy/65675001">
                  the Personal Data strictly necessary
                </FootnoteLink>{" "}
                for it to be provided.{" "}
                <FootnoteLink href={FULL_POLICY_URL}>
                  Show the complete Privacy Policy
                </FootnoteLink>
                .
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Closing stippled "Inngest" lockup above the footer, shared with
          the Home/Events pages. */}
      <LogoMarquee />
    </PageShell>
  );
}
