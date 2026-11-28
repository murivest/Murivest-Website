import type { Metadata } from "next";
import { Hero } from "../_components/Hero";
import { Section, SectionHeading, Prose } from "../_components/Section";
import { JsonLd } from "../_components/JsonLd";
import { CORPORATE_DISCLOSURE, DISCLOSURES, DICTIONARY_ENTRY, REVIEW_DATE } from "../_lib/site";
import { buildMetadata, webpageSchema, breadcrumbSchema } from "../_lib/seo";
import { ROUTES } from "../_lib/site";
import { LEGAL_DOCUMENTS, LEGAL_REGISTER_NOTE, type LegalDoc } from "../_lib/legalDocs";

export const metadata: Metadata = buildMetadata("legal");

function DocumentSection({ doc, index }: { doc: LegalDoc; index: number }) {
  const dark = index % 2 === 1;
  return (
    <Section
      id={doc.id}
      dark={dark}
      className={dark ? "bg-forest" : "bg-ivory"}
      eyebrow={`Document ${String(index + 1).padStart(2, "0")} · ${doc.kind}`}
      title={doc.name}
    >
      <p className={`-mt-4 mb-6 max-w-[86ch] text-[12.5px] leading-relaxed ${dark ? "text-ivory/55" : "text-grey/85"}`}>
        Version {doc.version} · Published {doc.publicationDate} · Effective {doc.effectiveDate} · Last reviewed{" "}
        {doc.lastReviewed} · {doc.jurisdiction}
      </p>
      <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
        {doc.points.map((p) => (
          <div
            key={p.t}
            className={
              dark
                ? "rounded-[var(--mvx-r-card)] border border-white/10 bg-white/[0.04] p-5 sm:p-7"
                : "mvx-card p-5 sm:p-7"
            }
          >
            <p className={`font-display text-[clamp(17px,2.6vw,20px)] ${dark ? "text-champagne" : "text-charcoal"}`}>
              {p.t}
            </p>
            <p className={`mt-2.5 text-[13px] leading-[1.8] ${dark ? "text-ivory/70" : "text-grey"}`}>{p.d}</p>
          </div>
        ))}
      </div>
      <p
        className={`mt-6 inline-block border px-3 py-1 text-[10px] tracking-[0.18em] uppercase ${
          dark ? "border-champagne/40 bg-champagne/10 text-champagne" : "hairline-grey bg-white text-grey"
        }`}
      >
        {doc.status}
      </p>
    </Section>
  );
}

export default function LegalPage() {
  return (
    <article>
      <JsonLd
        data={[webpageSchema(ROUTES.legal, "Legal and Disclosures"), breadcrumbSchema(ROUTES.legal)]}
      />

      <Hero
        eyebrow="Murivest UAE · Legal"
        h1="Legal and Disclosures."
        subheading="Privacy, terms, mandatory disclosures and regulatory information for murivest.com/united-arab-emirates."
        size="mid"
      />

      {/* Document register */}
      <Section className="bg-tint" eyebrow="Document register" title="Twelve documents, carried with their metadata">
        <p className="max-w-[86ch] text-[13.5px] leading-[1.85] text-grey">
          The disclosure documents of this platform are carried with their version, publication
          date, effective date, review status and applicable jurisdiction. Anchors below lead to
          each document in full.
        </p>
        <div className="mt-8 overflow-x-auto">
          <div className="min-w-[760px] border hairline">
            <div className="grid grid-cols-[2fr_0.6fr_0.9fr_1.4fr] border-b hairline bg-forest/5">
              {["Document", "Version", "Last reviewed", "Review status"].map((h) => (
                <p key={h} className="px-5 py-3 text-[10.5px] tracking-[0.22em] uppercase text-charcoal/70">
                  {h}
                </p>
              ))}
            </div>
            {LEGAL_DOCUMENTS.map((d) => (
              <div key={d.id} className="grid grid-cols-[2fr_0.6fr_0.9fr_1.4fr] border-b hairline last:border-b-0">
                <a
                  href={`#${d.id}`}
                  className="px-5 py-3.5 text-[13.5px] font-medium text-forest underline decoration-gold/40 underline-offset-4"
                >
                  {d.name}
                </a>
                <p className="px-5 py-3.5 text-[12.5px] tabular text-grey">{d.version}</p>
                <p className="px-5 py-3.5 text-[12.5px] tabular text-grey">{d.lastReviewed}</p>
                <p className="px-5 py-3.5 text-[12px] text-grey/85">{d.status}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-6 max-w-[92ch] text-[12.5px] italic leading-relaxed text-grey/85">
          {LEGAL_REGISTER_NOTE}
        </p>
      </Section>

      {/* The twelve documents */}
      {LEGAL_DOCUMENTS.map((doc, i) => (
        <DocumentSection key={doc.id} doc={doc} index={i} />
      ))}

      {/* Mandatory disclosures */}
      <Section className="bg-ivory" eyebrow="Disclosures" title="Mandatory disclosures">
        <div className="space-y-8 max-w-[86ch]">
          {[
            ["Private client engagement", DISCLOSURES.privateClientForm],
            ["Asset-class research", DISCLOSURES.assetClassPage],
            ["Tax and legal structures", DISCLOSURES.taxLegal],
            ["Calculators", DISCLOSURES.calculator],
            ["Research methodology", DISCLOSURES.methodology],
            ["Property library", DISCLOSURES.properties],
          ].map(([label, text]) => (
            <div key={label}>
              <p className="text-[11px] tracking-[0.18em] uppercase text-grey mb-2">{label}</p>
              <p className="text-[13.5px] leading-relaxed text-charcoal/85">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section dark className="bg-charcoal" eyebrow="Corporate" title="Corporate disclosure">
        <div className="max-w-[86ch]">
          <Prose className="text-ivory/75">
            <p>{CORPORATE_DISCLOSURE}</p>
            <p>
              The registered office, registration number and regulatory position of Murivest Group
              Ltd apply to all Division engagements and are maintained in the Company&rsquo;s
              constitutional documents and filings.
            </p>
            <p className="text-[12px] italic text-ivory/60">Last reviewed {REVIEW_DATE}.</p>
          </Prose>
        </div>
      </Section>

      <Section className="bg-ivory" tight>
        <SectionHeading eyebrow="Reference" title="Dictionary entry" />
        <p className="mt-6 max-w-[92ch] text-[13.5px] leading-[1.85] text-charcoal/80 italic">
          {DICTIONARY_ENTRY}
        </p>
      </Section>
    </article>
  );
}
