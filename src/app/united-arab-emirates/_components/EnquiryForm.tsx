"use client";

import { useState } from "react";
import { DISCLOSURES } from "../_lib/site";
import { LEGAL_DOCUMENTS } from "../_lib/legalDocs";

const PRIVACY_DOC = LEGAL_DOCUMENTS.find((d) => d.id === "privacy");

const ENQUIRY_CATEGORIES = [
  "Commercial property acquisition interest",
  "Commercial asset disposal interest",
  "Commercial property market research",
  "Investment analysis",
  "Differential Underwriting review",
  "Institutional research access",
  "Prospective engagement",
  "Other enquiry",
];

const CLASSIFICATIONS = [
  "Private individual (UHNW)",
  "Family office",
  "Institutional investor",
  "Sovereign or government-linked entity",
  "Private bank or wealth manager",
  "Corporate occupier",
  "Other",
];

const CAPITAL_RANGES = [
  "Below AED 10 million",
  "AED 10–50 million",
  "AED 50–250 million",
  "AED 250 million – 1 billion",
  "Above AED 1 billion",
  "Prefer not to state",
];

const OBJECTIVES = [
  "Income",
  "Capital appreciation",
  "Development",
  "Owner occupation",
  "Portfolio diversification",
  "Research only",
  "Other objective",
];

const EMIRATE_PREFERENCES = [
  "Abu Dhabi",
  "Dubai",
  "Sharjah",
  "Ajman",
  "Umm Al Quwain",
  "Ras Al Khaimah",
  "Fujairah",
  "Multiple emirates",
  "Undecided — advise me",
];

const ASSET_INTERESTS = [
  "Office",
  "Industrial and logistics",
  "Retail",
  "Hospitality",
  "Mixed-use",
  "Residential income",
  "Development land",
  "Data centres",
  "Undecided — advise me",
];

const HOLDING_PERIODS = [
  "Under 3 years",
  "3–5 years",
  "5–10 years",
  "10 years and above",
];

const inputCls =
  "mvx-input w-full px-3.5 py-2.5 sm:px-4 sm:py-3 text-[16px] sm:text-[14px] text-charcoal placeholder:text-grey/70";
const labelCls = "mb-2 block text-[10.5px] sm:text-[11px] tracking-[0.16em] uppercase text-grey";

function Select({
  name,
  label,
  options,
  placeholder,
  required = true,
}: {
  name: string;
  label: string;
  options: string[];
  placeholder: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className={labelCls}>{label}</span>
      <select name={name} required={required} className={inputCls} defaultValue="">
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

type SubmitState =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "received"; reference: string };

function makeReference(): string {
  const year = new Date().getFullYear();
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `MVA-${year}-${rand}`;
}

export function EnquiryForm() {
  const [state, setState] = useState<SubmitState>({ kind: "idle" });

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setState({ kind: "sending" });
    /* Static deployment: the form validates locally and issues a session
       reference for the confidential channel. No network, no storage. */
    await new Promise((r) => setTimeout(r, 400));
    const reference = makeReference();
    setState({ kind: "received", reference });
    form.reset();
    const el = document.getElementById("enquiry");
    if (el) el.scrollIntoView({ block: "start" });
  };

  if (state.kind === "received") {
    return (
      <div id="enquiry" className="mvx-card p-5 sm:p-8 md:p-10">
        <p className="eyebrow mb-4">Enquiry structured — session reference issued</p>
        <p className="font-display text-[clamp(22px,4vw,28px)] text-charcoal">Reference {state.reference}</p>
        <p className="mt-4 text-[14.5px] leading-relaxed text-grey max-w-[64ch]">
          Thank you. Your enquiry has been structured and validated locally: nothing has been
          transmitted or stored online. The private client desk engages through secure channels —
          present the reference above when you initiate contact, and verification proceeds from
          there. An enquiry is not a mandate, and no engagement exists until it is established in
          writing.
        </p>
        <p className="mt-4 text-[13px] italic text-grey">
          Please retain your reference. Engagements are triaged in the order of verification
          completion, not enquiry time.
        </p>
      </div>
    );
  }

  return (
    <form id="enquiry" onSubmit={onSubmit} className="mvx-card p-5 sm:p-8 md:p-10">
      <p className="eyebrow mb-5 sm:mb-6">Confidential enquiry</p>
      <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
        <label className="block">
          <span className={labelCls}>Full name</span>
          <input name="fullName" required className={inputCls} placeholder="As it appears on identification" />
        </label>
        <label className="block">
          <span className={labelCls}>Professional email</span>
          <input name="email" type="email" required className={inputCls} placeholder="name@organisation.com" />
        </label>
        <label className="block">
          <span className={labelCls}>Organisation</span>
          <input name="organisation" className={inputCls} placeholder="Family office, institution or company" />
        </label>
        <label className="block">
          <span className={labelCls}>Country</span>
          <input name="country" required className={inputCls} placeholder="Country of residence or domicile" />
        </label>
        <Select
          name="enquiryCategory"
          label="Enquiry category"
          options={ENQUIRY_CATEGORIES}
          placeholder="Select enquiry category"
        />
        <Select
          name="classification"
          label="Investor classification"
          options={CLASSIFICATIONS}
          placeholder="Select classification"
        />
        <Select
          name="capital"
          label="Indicative acquisition budget"
          options={CAPITAL_RANGES}
          placeholder="Select range"
        />
        <Select
          name="assetClass"
          label="Preferred asset class"
          options={ASSET_INTERESTS}
          placeholder="Select asset class"
        />
        <Select
          name="objective"
          label="Investment objective"
          options={OBJECTIVES}
          placeholder="Select objective"
        />
        <Select
          name="emirate"
          label="Preferred emirate"
          options={EMIRATE_PREFERENCES}
          placeholder="Select emirate"
        />
        <Select name="horizon" label="Preferred holding period" options={HOLDING_PERIODS} placeholder="Select horizon" />
        <label className="block">
          <span className={labelCls}>Districts or cities of interest</span>
          <input name="geography" className={inputCls} placeholder="Districts, free zones or cities" />
        </label>
        <label className="block md:col-span-2">
          <span className={labelCls}>Mandate description</span>
          <textarea
            name="mandate"
            rows={5}
            className={inputCls}
            placeholder="Additional requirements and mandate scope: acquisition, disposal, management or research. Do not include documents or personal identity numbers in this form."
          />
        </label>
        <p className="md:col-span-2 -mt-2 text-[11.5px] italic text-grey/80">
          Indicative budgets convert at the AED peg of 3.6725 per USD. Do not submit identity
          documents, account details or personal identification data through this form — such
          material moves only through secured channels after engagement.
        </p>
        <label className="flex items-start gap-3 md:col-span-2">
          <input name="consent" type="checkbox" required className="mt-1.5 h-4 w-4" />
          <span className="text-[12px] sm:text-[12.5px] leading-relaxed text-grey">
            I consent to Murivest UAE processing this enquiry under its privacy terms —{" "}
            {PRIVACY_DOC ? `Privacy Policy version ${PRIVACY_DOC.version}, published ${PRIVACY_DOC.publicationDate}` : "the current Privacy Policy"}{" "}
            — and understand the confidentiality notice below.
          </span>
        </label>
      </div>
      <p className="mt-5 sm:mt-6 border-l-2 hairline pl-4 sm:pl-5 text-[12px] sm:text-[12.5px] leading-relaxed text-grey italic">
        {DISCLOSURES.privateClientForm}
      </p>
      <button
        type="submit"
        disabled={state.kind === "sending"}
        className="mvx-btn-primary mt-6 sm:mt-8 w-full sm:w-auto disabled:opacity-60"
      >
        {state.kind === "sending" ? "Structuring…" : "Structure confidential enquiry"}
      </button>
    </form>
  );
}
