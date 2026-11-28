import type { Metadata } from "next";
import { Hero } from "../_components/Hero";
import { Section, SectionHeading, Prose } from "../_components/Section";
import { RouteCta } from "../_components/Cta";
import { DisclosureBlock } from "../_components/Disclosures";
import { JsonLd } from "../_components/JsonLd";
import { ROUTES } from "../_lib/site";
import { buildMetadata, webpageSchema, breadcrumbSchema } from "../_lib/seo";
import {
  TRANSACTION_CONDITIONS,
  TRANSACTION_COSTS,
  COSTS_STANDING_NOTE,
  COSTS_NOTE,
  COSTS_REVIEW_DATE,
  OFF_PLAN_TOPICS,
  OFF_PLAN_NOTE,
} from "../_lib/transaction";

export const metadata: Metadata = buildMetadata("conditions");

export default function ConditionsOfSalePage() {
  return (
    <article>
      <JsonLd
        data={[
          webpageSchema(ROUTES.conditions, "Conditions of Sale and Transaction Costs"),
          breadcrumbSchema(ROUTES.conditions),
        ]}
      />

      <Hero
        eyebrow="Pillar Two · Transaction Conditions"
        h1="Conditions of Sale."
        subheading="What the contract governs, what registration costs, and how off-plan protection is engineered — presented as source-tagged information, never as universal rates."
        size="mid"
      />

      {/* Transaction conditions */}
      <Section eyebrow="The contractual surface" title="What the sale contract governs">
        <Prose>
          <p>
            A sale contract is a machine for allocating risk between buyer and seller. The
            conditions below are the moving parts found in most UAE sale agreements — and the
            ones where institutional buyers spend their negotiation effort before signing,
            because the contract is the only place they can be changed.
          </p>
        </Prose>
        <div className="mt-8 grid gap-4 sm:gap-5 md:grid-cols-2">
          {TRANSACTION_CONDITIONS.map((c) => (
            <div key={c.condition} className="rounded-[var(--mvx-r-card)] border hairline bg-white/60 p-5 sm:p-7">
              <p className="font-display text-[clamp(17px,2.6vw,21px)] text-charcoal">{c.condition}</p>
              <p className="mt-2.5 text-[13px] leading-[1.8] text-grey">{c.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Financial costs */}
      <Section dark className="bg-forest" eyebrow="The cost structure" title="Registration fees and transaction costs">
        <p className="max-w-[80ch] text-[13.5px] leading-[1.85] text-ivory/70">{COSTS_STANDING_NOTE}</p>
        <div className="mt-8 overflow-x-auto">
          <div className="min-w-[720px] border border-white/10">
            <div className="grid grid-cols-[1.2fr_1.7fr_0.55fr_0.9fr] border-b border-white/10 bg-white/[0.06]">
              {["Item", "Charge", "Emirate", "Source"].map((h) => (
                <p key={h} className="px-5 py-3 text-[10.5px] tracking-[0.22em] uppercase text-champagne/80">
                  {h}
                </p>
              ))}
            </div>
            {TRANSACTION_COSTS.map((c) => (
              <div key={c.item} className="grid grid-cols-[1.2fr_1.7fr_0.55fr_0.9fr] border-b border-white/10 last:border-b-0">
                <p className="px-5 py-3.5 text-[13px] font-medium leading-relaxed text-ivory">{c.item}</p>
                <div className="px-5 py-3.5">
                  <p className="text-[12.5px] leading-[1.7] text-ivory/80 tabular">{c.charge}</p>
                  {c.note && <p className="mt-1 text-[11.5px] italic text-ivory/50">{c.note}</p>}
                </div>
                <p className="px-5 py-3.5 text-[12px] text-ivory/60">{c.emirate}</p>
                <p className="px-5 py-3.5 text-[12px] text-ivory/60">{c.source}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-6 max-w-[92ch] text-[12px] italic leading-relaxed text-ivory/55">
          {COSTS_NOTE} Last review of the fee register: {COSTS_REVIEW_DATE}.
        </p>
      </Section>

      {/* Off-plan module */}
      <Section className="bg-tint" eyebrow="Off-plan investment" title="How off-plan protection is engineered">
        <Prose>
          <p>
            Off-plan purchases are protected by structure, not by sentiment: registration of the
            developer and the project, escrow accounts that hold buyer funds against certified
            construction progress, and contractual milestones that only pay when the work exists.
            The topics below are the ones to verify before any off-plan commitment — starting
            with whether the project is registered at all.
          </p>
        </Prose>
        <div className="mt-8 grid gap-4 sm:gap-5 md:grid-cols-2">
          {OFF_PLAN_TOPICS.map((t) => (
            <div key={t.topic} className="rounded-[var(--mvx-r-card)] border hairline bg-white/60 p-5 sm:p-7">
              <p className="font-display text-[clamp(17px,2.6vw,21px)] text-charcoal">{t.topic}</p>
              <p className="mt-2.5 text-[13px] leading-[1.8] text-grey">{t.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 border-l-2 border-gold bg-white/70 p-5 sm:p-6">
          <p className="text-[13px] leading-[1.85] text-grey">{OFF_PLAN_NOTE}</p>
        </div>
      </Section>

      <Section className="bg-ivory" tight>
        <DisclosureBlock kind="taxLegal" />
      </Section>

      <Section dark className="bg-charcoal" tight>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <SectionHeading eyebrow="Murivest UAE" title="Read the process before the price" dark />
          <div className="flex flex-wrap gap-4">
            <RouteCta label="Transaction intelligence" route={ROUTES.transaction} variant="champagne" />
            <RouteCta label="Regulatory directory" route={ROUTES.regulatoryDirectory} variant="quiet" />
          </div>
        </div>
      </Section>
    </article>
  );
}
