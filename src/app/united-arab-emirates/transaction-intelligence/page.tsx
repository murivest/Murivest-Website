import type { Metadata } from "next";
import { Hero } from "../_components/Hero";
import { Section, SectionHeading, Prose } from "../_components/Section";
import { RouteCta } from "../_components/Cta";
import { DisclosureBlock } from "../_components/Disclosures";
import { JsonLd } from "../_components/JsonLd";
import { ROUTES } from "../_lib/site";
import { buildMetadata, webpageSchema, breadcrumbSchema } from "../_lib/seo";
import {
  TRANSACTION_STAGES,
  DUBAI_STANDARD_FORMS,
  DUBAI_FORMS_NOTE,
  DD_CHECKLIST,
  DD_CHECKLIST_GROUPS,
  DD_STATUS_MODEL,
  DD_STATUS_NOTE,
} from "../_lib/transaction";

export const metadata: Metadata = buildMetadata("transaction");

const ENGAGEMENT_MODES = [
  {
    name: "Research engagement",
    body: "Analysis only. The client receives market intelligence, asset screening or Differential Underwriting analysis on defined questions. No property is offered, no transaction is executed, and no brokerage role arises.",
  },
  {
    name: "Brokerage appointment",
    body: "A documented appointment to act in a transaction — identifying counterparties, structuring the process and handling the applicable contractual documentation. Where brokerage documentation applies, the emirate's standard forms govern the appointment.",
  },
  {
    name: "Property transaction",
    body: "The acquisition or disposal itself: offers, contracts, payment, completion and registration. A transaction proceeds only after the due diligence programme below is complete — and ownership passes at registration, not at signature.",
  },
];

export default function TransactionIntelligencePage() {
  return (
    <article>
      <JsonLd
        data={[
          webpageSchema(ROUTES.transaction, "UAE Property Transaction Intelligence"),
          breadcrumbSchema(ROUTES.transaction),
        ]}
      />

      <Hero
        eyebrow="Pillar Two · Transaction Process"
        h1="Transaction Intelligence."
        subheading="How a commercial property transaction actually proceeds — from written criteria to registered title, and what each stage must prove."
        size="mid"
      />

      {/* Three modes of engagement */}
      <Section eyebrow="The three modes of engagement" title="Research is not brokerage, and neither is the transaction">
        <Prose>
          <p>
            Most confusion in UAE property arises from treating three different things as one.
            A research engagement produces analysis. A brokerage appointment produces a documented
            mandate to act. A property transaction produces a change of registered ownership. The
            discipline of this platform is to keep the three separated: an enquiry is not a
            mandate, an analysis is not an offer, and a signed contract is not a transfer.
          </p>
        </Prose>
        <div className="mt-8 grid gap-4 sm:gap-5 md:grid-cols-3">
          {ENGAGEMENT_MODES.map((m, i) => (
            <div key={m.name} className="rounded-[var(--mvx-r-card)] border hairline bg-white/60 p-5 sm:p-7">
              <p className="text-[11px] tracking-[0.22em] uppercase text-charcoal/50">
                Mode {String(i + 1).padStart(2, "0")}
              </p>
              <p className="mt-2 font-display text-[clamp(18px,3vw,23px)] text-charcoal">{m.name}</p>
              <p className="mt-3 text-[13px] leading-[1.8] text-grey">{m.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Sixteen stages */}
      <Section dark className="bg-forest" eyebrow="The workflow" title="Sixteen stages, criteria to registration">
        <p className="max-w-[74ch] text-[13.5px] leading-[1.85] text-ivory/70">
          The sequence below is the institutional workflow for a commercial acquisition. Stages
          compress or overlap on fast transactions, but skipping a stage does not remove its
          risk — it only removes the stage where the risk would have been found.
        </p>
        <div className="mt-8 grid gap-4 sm:gap-5 md:grid-cols-2">
          {TRANSACTION_STAGES.map((s) => (
            <div key={s.stage} className="rounded-[var(--mvx-r-card)] border border-white/10 bg-white/[0.04] p-5 sm:p-7">
              <div className="flex items-baseline gap-4">
                <span className="text-[22px] tabular text-champagne/80">{s.stage}</span>
                <p className="font-display text-[clamp(17px,2.6vw,21px)] text-ivory">{s.title}</p>
              </div>
              <p className="mt-3 text-[13px] leading-[1.8] text-ivory/70">{s.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Dubai standard contracts */}
      <Section className="bg-ivory" eyebrow="Dubai standard contracts" title="Form A, Form B and Form F">
        <Prose>
          <p>
            Dubai&rsquo;s brokerage process runs on standard documentation associated with the
            Dubai Land Department and the Real Estate Regulatory Agency. Three forms carry most
            of the structure. Understanding what each one does — and who signs it — prevents the
            most common procedural failures before they happen.
          </p>
        </Prose>
        <div className="mt-8 grid gap-4 sm:gap-5 md:grid-cols-3">
          {DUBAI_STANDARD_FORMS.map((f) => (
            <div key={f.code} className="rounded-[var(--mvx-r-card)] border hairline bg-white/60 p-5 sm:p-7">
              <p className="font-display text-[clamp(19px,3.2vw,25px)] text-forest">{f.code}</p>
              <p className="mt-1.5 text-[12.5px] font-medium leading-relaxed text-charcoal/80">{f.name}</p>
              <p className="mt-3 text-[13px] leading-[1.8] text-grey">{f.purpose}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 border-l-2 border-gold bg-white/70 p-5 sm:p-6">
          <p className="text-[13px] leading-[1.85] text-grey">{DUBAI_FORMS_NOTE}</p>
        </div>
      </Section>

      {/* Due diligence checklist */}
      <Section className="bg-tint" eyebrow="Verification discipline" title="The property due diligence checklist">
        <Prose>
          <p>
            The checklist below is the standing programme of verification for a commercial
            acquisition. Each item is carried into the transaction file and marked with one of
            four statuses. Items enter as pending and earn their status through evidence — the
            register, the executed document or the issuing authority — never through marketing
            material.
          </p>
        </Prose>

        <div className="mt-8 grid gap-4 sm:gap-5 md:grid-cols-2">
          {DD_CHECKLIST_GROUPS.map((g) => (
            <div key={g.name} className="rounded-[var(--mvx-r-card)] border hairline bg-white/60 p-5 sm:p-7">
              <p className="font-display text-[clamp(17px,2.6vw,21px)] text-charcoal">{g.name}</p>
              <p className="mt-1 text-[12px] italic leading-relaxed text-grey/85">{g.description}</p>
              <ul className="mt-4 divide-y hairline-grey">
                {DD_CHECKLIST.filter((i) => i.group === g.name).map((i) => (
                  <li key={i.item} className="flex items-center justify-between gap-4 py-2.5">
                    <span className="text-[13px] leading-relaxed text-grey">{i.item}</span>
                    <span className="inline-block shrink-0 border hairline-grey bg-white px-2 py-0.5 text-[9px] tracking-[0.18em] uppercase text-grey">
                      Pending
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-[var(--mvx-r-card)] border hairline bg-pure p-5 sm:p-8">
          <p className="eyebrow">The four statuses</p>
          <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {DD_STATUS_MODEL.map((s) => (
              <div key={s.status}>
                <p className="font-display text-[17px] text-forest">{s.status}</p>
                <p className="mt-1.5 text-[12.5px] leading-[1.75] text-grey">{s.meaning}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 border-t hairline-grey pt-4 text-[12.5px] italic leading-relaxed text-grey/85">
            {DD_STATUS_NOTE}
          </p>
        </div>
      </Section>

      <Section className="bg-ivory" tight>
        <DisclosureBlock kind="taxLegal" />
      </Section>

      <Section dark className="bg-charcoal" tight>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <SectionHeading eyebrow="Murivest UAE" title="Interrogate the asset before the contract" dark />
          <div className="flex flex-wrap gap-4">
            <RouteCta label="Differential Underwriting" route={ROUTES.differential} variant="champagne" />
            <RouteCta label="Conditions of sale and costs" route={ROUTES.conditions} variant="quiet" />
          </div>
        </div>
      </Section>
    </article>
  );
}
