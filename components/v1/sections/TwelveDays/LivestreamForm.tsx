"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { analytics } from "@/utils/segment";
import { readFirstTouch } from "src/shared/firstTouch";
import { getPageRef } from "@/utils/v1/refHandoff";
import { LIVESTREAM, REF } from "@/components/v1/sections/TwelveDays/data";
import { buttonClass } from "@/components/v1/sections/TwelveDays/poster";
import {
  EmailTypoHint,
  useEmailTypoCheck,
} from "@/components/v1/sections/TwelveDays/EmailTypoHint";

/** Sends the registration to Segment from the server. */
const SUBMIT_URL = "/api/12-days/livestream";

/**
 * Segment event for registrations, sent by the server route (which
 * repeats this name) and pushed to GTM here. Needs a Segment mapping to
 * Customer.io before the reminder emails can go out.
 */
export const REGISTERED_EVENT = "12 Days Livestream Registered";

const REGISTERED_KEY = "12-days-of-workflows:livestream-registered";

/** "20261229T180000Z": the UTC form calendar links and .ics files use. */
function calendarTime(date: Date): string {
  return date
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "");
}

/**
 * Google Calendar and .ics links for the stream, or null until
 * `LIVESTREAM.start` is set. The event links to the watch page.
 */
function calendarLinks(origin: string) {
  if (!LIVESTREAM.start) return null;
  const start = new Date(LIVESTREAM.start);
  if (Number.isNaN(start.getTime())) return null;
  const end = new Date(start.getTime() + LIVESTREAM.minutes * 60_000);
  const title = LIVESTREAM.live.title;
  const url = `${origin}${LIVESTREAM.watch.href}`;
  const details = `${LIVESTREAM.body}\n\nWatch: ${url}`;
  const dates = `${calendarTime(start)}/${calendarTime(end)}`;
  const google =
    "https://calendar.google.com/calendar/render?" +
    new URLSearchParams({
      action: "TEMPLATE",
      text: title,
      dates,
      details,
      location: url,
    }).toString();
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Inngest//12 Days of Workflows//EN",
    "BEGIN:VEVENT",
    `UID:12-days-of-workflows-finale@inngest.com`,
    `DTSTAMP:${calendarTime(new Date())}`,
    `DTSTART:${calendarTime(start)}`,
    `DTEND:${calendarTime(end)}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${details.replace(/\n/g, "\\n").replace(/[,;]/g, "\\$&")}`,
    `URL:${url}`,
    `LOCATION:${url}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  return {
    google,
    ics: `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`,
  };
}

const INPUT =
  "h-[42px] w-full min-w-0 rounded-md border-2 border-[#020202] bg-white px-4 text-[16px] text-[#020202] placeholder:text-[#020202]/40 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#020202]";

/**
 * Name and email for the finale livestream. Track only, no identify, like
 * the other 12 Days forms. Remembered in this browser, so a return visit
 * shows the confirmation instead of the form.
 */
export default function LivestreamForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">(
    "idle"
  );
  const [rejected, setRejected] = useState<string | null>(null);
  const typo = useEmailTypoCheck(email, setEmail);
  const copy = LIVESTREAM.form;

  useEffect(() => {
    try {
      if (window.localStorage.getItem(REGISTERED_KEY)) setStatus("sent");
    } catch {
      // Blocked storage: show the form.
    }
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setRejected(null);
    if (!typo.okToSend()) {
      document.getElementById("livestream-email")?.focus();
      return;
    }
    setStatus("sending");

    // The URL's ?ref= or, for a tagged internal link, its click handoff.
    const ref = getPageRef()?.ref ?? "";

    // The browser's Segment ID, so the server's event joins this visitor's
    // page views. A blocked or slow analytics client just means no ID.
    let anonymousId: string | null = null;
    try {
      const user = await Promise.race([
        analytics.user(),
        new Promise<null>((resolve) => setTimeout(() => resolve(null), 1500)),
      ]);
      anonymousId = user?.anonymousId() ?? null;
    } catch {
      // noop
    }

    try {
      const res = await fetch(SUBMIT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          website: honeypot,
          ref,
          campaign: REF,
          firstTouch: readFirstTouch(),
          anonymousId,
        }),
      });
      if (res.status === 400 || res.status === 403) {
        const data = (await res.json().catch(() => null)) as {
          error?: string;
        } | null;
        setRejected(data?.error ?? null);
      }
      if (!res.ok) throw new Error(`Register failed: ${res.status}`);
    } catch (err) {
      console.warn("12 Days livestream registration not sent", err);
      setStatus("failed");
      return;
    }

    window.dataLayer?.push({ event: REGISTERED_EVENT, ref });
    try {
      window.localStorage.setItem(REGISTERED_KEY, "1");
    } catch {
      // Still registered; the form just shows again next visit.
    }
    setStatus("sent");
  }

  if (status === "sent") {
    const calendar =
      typeof window === "undefined"
        ? null
        : calendarLinks(window.location.origin);
    return (
      <div
        role="status"
        className="flex flex-col gap-3 rounded-xl border-[3px] border-[#020202] bg-[#0BDD48] p-6 text-[#020202] shadow-[8px_8px_0_#020202]"
      >
        <p className="font-v1Label text-[16px] leading-[1.4]">{copy.sent}</p>
        <Link
          href={LIVESTREAM.watch.href}
          className="self-start font-v1Label text-[14px] underline underline-offset-4 hover:no-underline"
        >
          {LIVESTREAM.watch.label} <span aria-hidden="true">→</span>
        </Link>
        {calendar && (
          <span className="flex flex-wrap gap-x-4 gap-y-1 font-v1Label text-[14px]">
            <a
              href={calendar.google}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:no-underline"
            >
              Add to Google Calendar
            </a>
            <a
              href={calendar.ics}
              download="12-days-of-workflows-finale.ics"
              className="underline underline-offset-4 hover:no-underline"
            >
              Add to Apple or Outlook (.ics)
            </a>
          </span>
        )}
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="relative flex flex-col gap-5 rounded-xl border-[3px] border-[#020202] bg-[#F7DA10] p-6 shadow-[8px_8px_0_#020202] sm:p-8"
    >
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
      >
        <label htmlFor="livestream-website">
          Leave this empty (spam check)
        </label>
        <input
          id="livestream-website"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="livestream-name"
          className="font-v1Label text-[13px] text-[#020202]"
        >
          {copy.name}
        </label>
        <input
          id="livestream-name"
          required
          maxLength={300}
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={INPUT}
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="livestream-email"
          className="font-v1Label text-[13px] text-[#020202]"
        >
          {copy.email}
        </label>
        <input
          id="livestream-email"
          type="email"
          required
          maxLength={300}
          autoComplete="email"
          aria-invalid={typo.problem ? true : undefined}
          aria-describedby={typo.problem ? "livestream-email-typo" : undefined}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          className={INPUT}
        />
        <EmailTypoHint
          id="livestream-email-typo"
          problem={typo.problem}
          onApplySuggestion={typo.applySuggestion}
          className="text-[#020202]"
        />
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === "sending"}
          className={buttonClass("ink") + " w-full sm:w-auto"}
        >
          {status === "sending" ? copy.sending : copy.button}
        </button>
        {status === "failed" && (
          <p role="alert" className="font-v1Label text-[12px] text-[#F65C4F]">
            {rejected ?? copy.failed}
          </p>
        )}
      </div>
    </form>
  );
}
