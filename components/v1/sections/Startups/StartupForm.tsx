"use client";

import { useState, type FormEvent } from "react";
import Button from "@/components/v1/Button";
import { SelectField, TextField, TextareaField } from "@/components/v1/forms";
import { SIGN_UP_URL } from "@/components/v1/nav-config";
import { calculateSpamScore } from "@/utils/v1/contactSubmit";
import { appendRef, refLinkProps } from "@/utils/v1/ref";
import { getPageRef } from "@/utils/v1/refHandoff";
import { attributionAllowed, submitForm } from "@/utils/v1/formSubmit";
import { readFirstTouch } from "src/shared/firstTouch";
import { FORM_TYPE } from "src/components/ContactForm.constants";
import {
  FOUNDED_OPTIONS,
  FUNDING_STAGE_OPTIONS,
  HEADCOUNT_OPTIONS,
  TOTAL_RAISED_OPTIONS,
  ineligibilityReasons,
  REVIEW_TIME_LABEL,
} from "./program";

// Modeled on `YCForm` (same honeypot, spam scoring, analytics/GTM
// pattern), with the YC badge field swapped for the Startup Program
// eligibility questions. Sends its own event so the downstream handler
// (Stripe review + Attio) can route startup leads separately from YC.
const EVENT_NAME = "website/startup-program.submitted";
const EVENT_VERSION = "2026-11-02.1";
const GTM_EVENT_NAME = "Startup Program Form Submitted";
const DEBUG = process.env.NEXT_PUBLIC_HOST?.match(/localhost/) ? true : false;

type Status = "idle" | "sending" | "sent" | "rejected";

export default function StartupForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [website, setWebsite] = useState("");
  const [accountEmail, setAccountEmail] = useState("");
  const [foundedYear, setFoundedYear] = useState("");
  const [headcount, setHeadcount] = useState("");
  const [fundingStage, setFundingStage] = useState("");
  const [totalRaised, setTotalRaised] = useState("");
  const [investor, setInvestor] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [githubUrl, setGithubUrl] = useState("");
  const [crunchbaseUrl, setCrunchbaseUrl] = useState("");
  const [survey, setSurvey] = useState("");
  const [message, setMessage] = useState("");
  const [honeyPot, setHoneyPot] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [status, setStatus] = useState<Status>("idle");

  const isBootstrapped = fundingStage === "bootstrapped";
  const raised = isBootstrapped ? "" : totalRaised;
  const reasons = ineligibilityReasons({
    foundedYear,
    headcount,
    fundingStage,
    totalRaised: raised,
  });
  const isIneligible = reasons.length > 0;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending" || status === "sent" || isIneligible || !confirmed)
      return;
    setStatus("sending");

    if (honeyPot.length > 0) {
      setStatus("rejected");
      return;
    }

    const spamScore = calculateSpamScore(name, message, survey, email);
    if (DEBUG) console.log("Spam score:", spamScore);
    if (spamScore >= 3) {
      setStatus("rejected");
      return;
    }

    // Attribution (ref, first touch) only with Marketing consent.
    const tracking = attributionAllowed();
    const ref = tracking ? getPageRef()?.ref ?? "" : "";
    const firstTouch = tracking ? readFirstTouch() : null;

    const application = {
      company,
      website,
      accountEmail,
      foundedYear,
      headcount,
      fundingStage,
      totalRaised: raised,
      investor,
      linkedinUrl,
      githubUrl,
      crunchbaseUrl,
      confirmedAccurate: confirmed,
    };

    try {
      // Delivered from the server (app/api/forms/submit), so the
      // application arrives whatever the visitor chose in the cookie banner.
      // Segment: no identify, as this is an unauthenticated submission.
      // Company fields are included so the Attio mapping can key off
      // `form_type: "startup_lead"`.
      const delivered = await submitForm({
        inngest: {
          name: EVENT_NAME,
          data: {
            email,
            name,
            message,
            survey,
            ref,
            ...application,
            ...(firstTouch || {}),
          },
          user: { email, name },
          v: EVENT_VERSION,
        },
        segment: {
          event: "Form Submitted",
          properties: {
            email,
            form_type: FORM_TYPE.STARTUP_LEAD_FORM,
            name,
            how_did_you_hear_about_us: survey,
            what_can_we_help_you_with: message,
            form_source: "website",
            ref,
            submitted_company_name: company,
            company_website: website,
            inngest_account_email: accountEmail,
            founded_year: foundedYear,
            headcount,
            funding_stage: fundingStage,
            total_raised: raised,
            investor_or_accelerator: investor,
            linkedin_url: linkedinUrl,
            github_url: githubUrl,
            crunchbase_url: crunchbaseUrl,
            ...(firstTouch || {}),
          },
        },
      });
      if (!delivered) throw new Error("Application not delivered");

      // GTM
      window.dataLayer?.push({
        event: GTM_EVENT_NAME,
        ref,
        survey,
        ...(firstTouch || {}),
      });

      setStatus("sent");
    } catch (err) {
      console.warn("Application not sent", err);
      setStatus("rejected");
    }
  }

  if (status === "sent") {
    return (
      <div className="flex flex-col gap-4 rounded-[4px] border border-v1-steel/35 bg-v1-surfaceBase p-6">
        <h2 className="text-v1-heading-sm text-v1-frost">
          Thanks, we got your application
        </h2>
        <p className="text-v1-body-sm-loose text-v1-frost/70">
          Our team will review it against the program criteria and email you at{" "}
          {email} within {REVIEW_TIME_LABEL}.
        </p>
        <p className="text-v1-body-sm-loose text-v1-frost/70">
          Please stay on the Free plan until you hear from us. If you&apos;re
          approved, we apply your discount once your card is added, and then you
          upgrade to Pro.
        </p>
        <p className="text-v1-body-sm-loose text-v1-frost/70">
          While you wait, start building on the Free plan.{" "}
          <a
            {...refLinkProps("/docs?ref=startups-confirmation")}
            className="underline hover:text-v1-frost"
          >
            Read the docs
          </a>
        </p>
      </div>
    );
  }

  // Same denser sizing as the YC form card.
  const fieldClassName = "h-[38px] text-[14px]";
  const labelClassName = "text-v1-body-sm-loose";
  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="flex flex-col gap-5">
        <TextField
          id="startup-name"
          label="Your name"
          required
          value={name}
          onChange={setName}
          autoComplete="name"
          className={fieldClassName}
          labelClassName={labelClassName}
        />

        <TextField
          id="startup-email"
          type="email"
          label="Work email"
          required
          value={email}
          onChange={setEmail}
          autoComplete="email"
          className={fieldClassName}
          labelClassName={labelClassName}
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <TextField
            id="startup-company"
            label="Company name"
            required
            value={company}
            onChange={setCompany}
            autoComplete="organization"
            className={fieldClassName}
            labelClassName={labelClassName}
          />

          <TextField
            id="startup-website"
            type="url"
            label="Company website"
            required
            placeholder="https://"
            value={website}
            onChange={setWebsite}
            autoComplete="url"
            className={fieldClassName}
            labelClassName={labelClassName}
          />
        </div>

        <TextField
          id="startup-account-email"
          type="email"
          label={
            <>
              Inngest account email{" "}
              <a
                className="ml-1 font-v1Body text-[12px] normal-case text-v1-frost/70 underline hover:text-v1-frost"
                target="_blank"
                rel="noopener noreferrer"
                href={appendRef(SIGN_UP_URL, "startups-form")}
              >
                No account yet? Sign up free
              </a>
            </>
          }
          required
          value={accountEmail}
          onChange={setAccountEmail}
          className={fieldClassName}
          labelClassName={labelClassName}
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <SelectField
            id="startup-founded"
            label="Year founded"
            required
            value={foundedYear}
            onChange={setFoundedYear}
            options={FOUNDED_OPTIONS}
            className={fieldClassName}
            labelClassName={labelClassName}
          />

          <SelectField
            id="startup-headcount"
            label="Employees"
            required
            value={headcount}
            onChange={setHeadcount}
            options={HEADCOUNT_OPTIONS}
            className={fieldClassName}
            labelClassName={labelClassName}
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <SelectField
            id="startup-funding-stage"
            label="Funding"
            required
            value={fundingStage}
            onChange={setFundingStage}
            options={FUNDING_STAGE_OPTIONS}
            className={fieldClassName}
            labelClassName={labelClassName}
          />

          {!isBootstrapped && (
            <SelectField
              id="startup-total-raised"
              label="Total raised"
              required
              value={totalRaised}
              onChange={setTotalRaised}
              options={TOTAL_RAISED_OPTIONS}
              className={fieldClassName}
              labelClassName={labelClassName}
            />
          )}
        </div>

        {!isBootstrapped && (
          <TextField
            id="startup-investor"
            label="Lead investor or accelerator (optional)"
            value={investor}
            onChange={setInvestor}
            className={fieldClassName}
            labelClassName={labelClassName}
          />
        )}

        <TextField
          id="startup-linkedin"
          type="url"
          label="LinkedIn company page (optional, speeds up review)"
          placeholder="https://www.linkedin.com/company/..."
          value={linkedinUrl}
          onChange={setLinkedinUrl}
          className={fieldClassName}
          labelClassName={labelClassName}
        />

        {/* Fallback for teams without a LinkedIn page: support checks
            team size here instead. */}
        <TextField
          id="startup-github"
          type="url"
          label="GitHub org or team page (optional)"
          placeholder="https://github.com/..."
          value={githubUrl}
          onChange={setGithubUrl}
          className={fieldClassName}
          labelClassName={labelClassName}
        />

        <TextField
          id="startup-crunchbase"
          type="url"
          label="Crunchbase page (optional)"
          placeholder="https://"
          value={crunchbaseUrl}
          onChange={setCrunchbaseUrl}
          className={fieldClassName}
          labelClassName={labelClassName}
        />

        <TextField
          id="startup-survey"
          label="How did you hear about us?"
          required
          value={survey}
          onChange={setSurvey}
          className={fieldClassName}
          labelClassName={labelClassName}
        />

        <TextareaField
          id="startup-message"
          label="What are you building with Inngest?"
          value={message}
          onChange={setMessage}
          rows={3}
          className="text-[14px]"
          labelClassName={labelClassName}
        />
      </div>

      {/* Applicants confirm their answers instead of support verifying
          every detail by hand; the page terms note the discount can be
          removed if details turn out to be inaccurate. */}
      <label
        htmlFor="startup-confirm"
        className="text-v1-body-sm-loose flex cursor-pointer items-start gap-3 text-v1-frost/80"
      >
        <input
          id="startup-confirm"
          type="checkbox"
          required
          checked={confirmed}
          onChange={(e) => setConfirmed(e.target.checked)}
          className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-v1-accent-salmon"
        />
        <span>I confirm the information above is accurate.</span>
      </label>

      {isIneligible && (
        <div
          role="status"
          className="flex flex-col gap-2 rounded-[4px] border border-v1-steel/35 p-4"
        >
          <p className="text-v1-body-sm-loose text-v1-frost">
            Based on your answers, your company is outside the Startup Program
            criteria.
          </p>
          <ul className="text-v1-body-sm-loose list-disc pl-5 text-v1-frost/70">
            {reasons.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <p className="text-v1-body-sm-loose text-v1-frost">
            <a
              {...refLinkProps("/contact?ref=startups-form")}
              className="underline hover:text-v1-frost/80"
            >
              Talk to our team
            </a>{" "}
            about a plan that fits.
          </p>
        </div>
      )}

      {/* Honeypot — bots fill hidden fields; a non-empty value is rejected
          client-side as spam. Kept out of the tab order and a11y tree. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={honeyPot}
        onChange={(e) => setHoneyPot(e.target.value)}
        className="hidden"
      />

      <div className="flex flex-col gap-3">
        <Button
          type="submit"
          variant="accent"
          size="sm"
          className="!w-full sm:!w-auto"
          disabled={status === "sending" || isIneligible}
        >
          {status === "sending" ? "Sending…" : "Apply now"}
        </Button>
        {status === "rejected" && (
          <p role="alert" className="text-v1-body-sm-loose text-v1-frost/70">
            Application not sent. Please check your details and try again.
          </p>
        )}
      </div>
    </form>
  );
}
