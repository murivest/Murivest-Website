import type { Metadata } from "next";
import { Hero } from "../_components/Hero";
import { Section, SectionHeading, Prose } from "../_components/Section";
import { RouteCta } from "../_components/Cta";
import { DisclosureBlock } from "../_components/Disclosures";
import { JsonLd } from "../_components/JsonLd";
import { ROUTES } from "../_lib/site";
import { buildMetadata, webpageSchema, breadcrumbSchema } from "../_lib/seo";
import {
  EMIRATE_REGULATIONS,
  FEDERAL_AUTHORITIES,
  REGISTRY_VERIFICATION_DATE,
  DIRECTORY_STANDING_NOTE,
  type RegulatoryAuthority,
} from "../_lib/regulatory";

export const metadata: Metadata = buildMetadata("regulatoryDirectory");

function AuthorityCard({ authority }: { authority: RegulatoryAuthority }) {
  const verified = authority.websiteStatus === "Verified";
  return (
    <div className="rounded-[var(--mvx-r-card)] border hairline bg-white/60 p-5 sm:p-7">
      <p className="font-display text-[clamp(18px,3vw,23px)] text-charcoal">{authority.name}</p>
      <p className="mt-1 text-[11px] tracking-[0.2em] uppercase text-charcoal/55">{authority.role}</p>

      <ul className="mt-4 space-y-2">
        {authority.responsibilities.map((r) => (
          <li key={r} className="flex gap-3 text-[13px] leading-relaxed text-grey">
            <span aria-hidden className="mt-[9px] h-px w-4 shrink-0 bg-gold" />
            <span>{r}</span>
          </li>
        ))}
      </ul>

      <dl className="mt-5 space-y-3 border-t hairline-grey pt-4">
        <div>
          <dt className="text-[10.5px] tracking-[0.2em] uppercase text-charcoal/55">Relevant regulations</dt>
          <dd className="mt-1.5 space-y-1">
            {authority.regulations.map((r) => (
              <p key={r} className="text-[12.5px] leading-relaxed text-grey">{r}</p>
            ))}
          </dd>
        </div>
        {authority.licensing && (
          <div>
            <dt className="text-[10.5px] tracking-[0.2em] uppercase text-charcoal/55">Licensing requirements</dt>
            <dd className="mt-1.5 text-[12.5px] leading-relaxed text-grey">{authority.licensing}</dd>
          </div>
        )}
        {authority.advertising && (
          <div>
            <dt className="text-[10.5px] tracking-[0.2em] uppercase text-charcoal/55">Advertising requirements</dt>
            <dd className="mt-1.5 text-[12.5px] leading-relaxed text-grey">{authority.advertising}</dd>
          </div>
        )}
        <div>
          <dt className="text-[10.5px] tracking-[0.2em] uppercase text-charcoal/55">Official channel</dt>
          <dd className="mt-1.5 flex flex-wrap items-center gap-2.5">
            {authority.website ? (
              <a
                href={authority.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[13px] text-gold underline decoration-gold/40 underline-offset-4"
              >
                {authority.websiteLabel ?? authority.website}
              </a>
            ) : (
              <span className="text-[13px] text-grey">Not listed — confirm directly with the authority</span>
            )}
            <span
              className={`inline-block border px-2 py-0.5 text-[9px] tracking-[0.18em] uppercase ${
                verified
                  ? "border-forest/30 bg-forest/5 text-forest"
                  : "hairline-grey bg-white text-grey"
              }`}
            >
              {verified ? `Verified ${REGISTRY_VERIFICATION_DATE}` : "Verification pending"}
            </span>
          </dd>
        </div>
        {authority.reviewNote && (
          <div className="border-t hairline-grey pt-3">
            <p className="text-[12px] italic leading-relaxed text-grey/85">{authority.reviewNote}</p>
          </div>
        )}
      </dl>
    </div>
  );
}

export default function RegulatoryDirectoryPage() {
  return (
    <article>
      <JsonLd
        data={[
          webpageSchema(ROUTES.regulatoryDirectory, "UAE Regulatory Directory"),
          breadcrumbSchema(ROUTES.regulatoryDirectory),
        ]}
      />

      <Hero
        eyebrow="Pillar One · Jurisdictional Register"
        h1="The Regulatory Directory."
        subheading="The land and real estate authorities of the seven Emirates and the federal layer — official channels, responsibilities and verification status."
        size="mid"
      />

      {/* Register discipline */}
      <Section eyebrow="How this register is maintained" title="Verification before citation">
        <div className="grid gap-12 md:grid-cols-[1.1fr_0.9fr]">
          <Prose>
            <p>
              Commercial real estate in the United Arab Emirates is governed emirate by emirate.
              Land registration, ownership eligibility, brokerage licensing and advertising
              permission are set by each emirate&rsquo;s own authorities, inside a federal
              framework that handles taxation, monetary policy, company law and official
              statistics. A framework valid in Dubai proves nothing in Sharjah, Ajman or Fujairah
              — and this directory is built so that no reader can miss that fact.
            </p>
            <p>
              Every entry records the authority&rsquo;s official name, its role, its
              responsibilities, its official channel and its verification status. Official domains
              listed as verified were checked on {REGISTRY_VERIFICATION_DATE}. Entries whose
              enabling instruments, licensing detail or exact remit could not be independently
              confirmed in this verification pass are marked as requiring legal verification
              rather than filled with assumption.
            </p>
            <p>
              The register is maintained as editorial information. It is not legal advice, not a
              licensing claim by Murivest, and not a substitute for confirmation with the
              authority itself before any transaction or advertisement.
            </p>
          </Prose>
          <aside className="border hairline bg-pure p-5 sm:p-7">
            <p className="eyebrow mb-4">Standing note</p>
            <p className="text-[13px] leading-[1.85] text-grey">{DIRECTORY_STANDING_NOTE}</p>
            <p className="mt-4 border-t hairline-grey pt-4 text-[11px] tracking-[0.14em] uppercase text-charcoal/50">
              Last registry verification — {REGISTRY_VERIFICATION_DATE}
            </p>
          </aside>
        </div>
      </Section>

      {/* Federal layer */}
      <Section dark className="bg-forest" eyebrow="The federal layer" title="Authorities above the emirates">
        <p className="max-w-[74ch] text-[13.5px] leading-[1.85] text-ivory/70">
          Federal institutions set the monetary, fiscal and statistical conditions under which
          every emirate&rsquo;s property market operates. They do not register property or licence
          brokers; that authority sits with the emirates.
        </p>
        <div className="mt-8 grid gap-4 sm:gap-5 md:grid-cols-2">
          {FEDERAL_AUTHORITIES.map((a) => (
            <div key={a.name} className="rounded-[var(--mvx-r-card)] border border-white/10 bg-white/[0.04] p-5 sm:p-7">
              <p className="font-display text-[clamp(18px,3vw,23px)] text-champagne">{a.name}</p>
              <p className="mt-1 text-[11px] tracking-[0.2em] uppercase text-ivory/50">{a.role}</p>
              <ul className="mt-4 space-y-2">
                {a.responsibilities.map((r) => (
                  <li key={r} className="flex gap-3 text-[13px] leading-relaxed text-ivory/75">
                    <span aria-hidden className="mt-[9px] h-px w-4 shrink-0 bg-champagne/70" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-4">
                {a.website && (
                  <a
                    href={a.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[13px] text-champagne underline decoration-champagne/40 underline-offset-4"
                  >
                    {a.websiteLabel ?? a.website}
                  </a>
                )}
                <span
                  className={`inline-block border px-2 py-0.5 text-[9px] tracking-[0.18em] uppercase ${
                    a.websiteStatus === "Verified"
                      ? "border-champagne/40 bg-champagne/10 text-champagne"
                      : "border-white/15 bg-white/[0.03] text-ivory/50"
                  }`}
                >
                  {a.websiteStatus === "Verified" ? `Verified ${REGISTRY_VERIFICATION_DATE}` : "Verification pending"}
                </span>
              </div>
              {a.reviewNote && (
                <p className="mt-3 text-[12px] italic leading-relaxed text-ivory/55">{a.reviewNote}</p>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* Seven emirates */}
      {EMIRATE_REGULATIONS.map((e, i) => (
        <Section
          key={e.slug}
          className={i % 2 === 0 ? "bg-tint" : "bg-ivory"}
          eyebrow={`Emirate register · ${String(i + 1).padStart(2, "0")}`}
          title={e.name}
        >
          <div className="grid gap-10 lg:grid-cols-[0.42fr_0.58fr]">
            <div>
              <p className="eyebrow">Ownership channel</p>
              <p className="mt-3 max-w-[58ch] text-[14px] leading-[1.85] text-grey">{e.ownershipChannel}</p>
              <div className="mt-5">
                <RouteCta label={`${e.name} profile`} route={ROUTES.emirate(e.slug)} variant="outline" />
              </div>
              {e.reviewNote && (
                <p className="mt-5 border-t hairline-grey pt-4 text-[12.5px] italic leading-relaxed text-grey/85">
                  {e.reviewNote}
                </p>
              )}
            </div>
            <div className="space-y-4">
              {e.authorities.map((a) => (
                <AuthorityCard key={a.name} authority={a} />
              ))}
            </div>
          </div>
        </Section>
      ))}

      {/* Methodology */}
      <Section className="bg-ivory" eyebrow="Register methodology" title="How the verification pass works">
        <Prose>
          <p>
            Each verification pass checks three things: that the authority exists under the stated
            name and remit; that the official domain resolves and belongs to that authority; and
            that the regulation names quoted are established public instruments. Anything that
            fails or cannot be confirmed is downgraded to an explicit verification flag — the
            register would rather show a gap than a guess.
          </p>
          <p>
            The pass is repeated before any republishing of this directory. Regulation names,
            fee schedules and licensing requirements change; the verification date on each entry
            is part of the information, not a decoration. Where a transaction depends on a
            regulatory position, confirm it with the authority and with qualified UAE counsel.
          </p>
          <p className="text-[13px] italic">
            Murivest UAE does not represent that it is licensed or authorised by the Dubai Land
            Department, the Real Estate Regulatory Agency, the Abu Dhabi Real Estate Centre or any
            other UAE regulatory authority. This directory describes authorities; it does not
            describe Murivest&rsquo;s own regulatory status. See the legal and disclosures page.
          </p>
        </Prose>
        <div className="mt-8">
          <DisclosureBlock kind="taxLegal" />
        </div>
      </Section>

      <Section dark className="bg-charcoal" tight>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <SectionHeading eyebrow="Murivest UAE" title="Follow the register into the land" dark />
          <div className="flex flex-wrap gap-4">
            <RouteCta label="Land intelligence" route={ROUTES.land} variant="champagne" />
            <RouteCta label="Transaction intelligence" route={ROUTES.transaction} variant="quiet" />
          </div>
        </div>
      </Section>
    </article>
  );
}
