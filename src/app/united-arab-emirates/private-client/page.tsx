import type { Metadata } from "next";
import privateLobby from "../_assets/private-lobby.jpg";
import { Hero } from "../_components/Hero";
import { Section, SectionHeading, Prose } from "../_components/Section";
import { RouteCta } from "../_components/Cta";
import { EnquiryForm } from "../_components/EnquiryForm";
import { JsonLd } from "../_components/JsonLd";
import { ROUTES } from "../_lib/site";
import { buildMetadata, webpageSchema, breadcrumbSchema } from "../_lib/seo";

export const metadata: Metadata = buildMetadata("privateClient");

const ENGAGEMENT_CAPABILITIES = [
  "Private investor briefs",
  "Mandate information and scope documentation",
  "Investment criteria and asset analysis",
  "Differential underwriting",
  "Financial calculators",
  "Private research access",
  "Investment documents and NDA execution",
  "Secure document exchange after verification",
  "Confidential enquiries",
];

export default function PrivateClientPage() {
  return (
    <article>
      <JsonLd
        data={[
          webpageSchema(ROUTES.privateClient, "Private Client — Confidential Engagement"),
          breadcrumbSchema(ROUTES.privateClient),
        ]}
      />

      {/* §6.10 — LOCKED HERO */}
      <Hero
        eyebrow="Pillar Six · Private Client"
        h1="Confidential Engagement."
        subheading="Private briefs, mandates, research access and secure document exchange."
        image={privateLobby}
        imageAlt="Private interior corridor with warm lighting"
        size="tall"
      >
        <RouteCta
          label="Begin a confidential enquiry"
          route={ROUTES.privateClient}
          anchor="enquiry"
        />
      </Hero>

      {/* The confidential channel */}
      <Section className="bg-ivory" eyebrow="Private client" title="The confidential channel">
        <div className="grid gap-12 md:grid-cols-[1.1fr_0.9fr]">
          <Prose>
            <p>
              Confidential engagement is the firm’s relationship infrastructure — the channel
              through which qualified investors receive private briefs, mandate information,
              asset analysis and document exchange, handled directly by the private client desk.
              The public website never exposes private investor data; engagement records are
              kept formally apart from the public platform.
            </p>
            <p>
              Assets are presented to qualified investors under executed NDA. Engagements are
              mandate-only and non-pooled: the firm connects institutional firms, institutional
              investors and private clients to Grade A income-producing commercial assets on a
              direct, non-pooled basis, under fiduciary standards and formal scope documentation.
            </p>
          </Prose>
          <aside className="border hairline p-5 sm:p-7 bg-pure">
            <p className="eyebrow mb-5">Engagement capabilities</p>
            <ul className="grid gap-2.5 sm:grid-cols-2 md:grid-cols-1">
              {ENGAGEMENT_CAPABILITIES.map((c) => (
                <li key={c} className="flex items-start gap-3 text-[13px] text-grey">
                  <span className="text-gold mt-0.5" aria-hidden="true">
                    —
                  </span>
                  {c}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <RouteCta
                label="Confidential enquiry"
                route={ROUTES.privateClient}
                anchor="enquiry"
                variant="outline"
                className="w-full justify-center"
              />
            </div>
          </aside>
        </div>
      </Section>

      {/* Mandates */}
      <Section dark className="bg-forest" eyebrow="Mandates" title="How engagements are structured">
        <div className="grid gap-4 sm:gap-5 md:grid-cols-3">
          {[
            {
              t: "Acquisition mandates",
              d: "Search, selection, differential analysis and negotiation across the commercial asset classes, executed by Murivest Group Ltd under formal scope documentation.",
            },
            {
              t: "Disposal and management mandates",
              d: "Disposal strategy, positioning and transaction management, together with property and asset management for owners and investors.",
            },
            {
              t: "Research and counsel mandates",
              d: "Private briefs, market intelligence, asset selection counsel and investment structuring support, delivered under confidentiality.",
            },
          ].map((m) => (
            <div key={m.t} className="rounded-[var(--mvx-r-card)] border border-white/10 bg-white/[0.04] p-5 sm:p-8">
              <p className="font-display text-[clamp(18px,3.1vw,23px)] text-champagne">{m.t}</p>
              <p className="mt-3 text-[13.5px] leading-relaxed text-ivory/70">{m.d}</p>
            </div>
          ))}
        </div>
        <Prose className="mt-10 text-ivory/75">
          <p>
            Every engagement is subject to know-your-customer and anti-money-laundering
            verification, formal scope documentation and transparent fee structures. The Division
            is not authorised to contract on behalf of Murivest Group Ltd except as expressly
            delegated; formal engagements are executed by the Company.
          </p>
        </Prose>
      </Section>

      {/* Form */}
      <Section id="enquiry" className="bg-ivory" eyebrow="Begin the relationship" title="Confidential enquiry">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <Prose>
            <p>
              Introduce your requirement in the form. The form structures and validates your
              enquiry in the browser and issues a session reference — nothing is transmitted or
              stored online. The private client desk engages through secure channels, and
              qualified investors proceed to verification and NDA before any asset-level
              conversation. An enquiry is confidential and does not create a mandate or an
              engagement by itself.
            </p>
            <p className="text-[13px] italic">
              Do not include identity documents, account numbers or personal identification data in
              this form. Document exchange occurs through the secure channel after verification.
            </p>
          </Prose>
          <EnquiryForm />
        </div>
      </Section>

      <Section dark className="bg-charcoal" tight>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <SectionHeading eyebrow="Murivest UAE" title="Private briefs and research access" dark />
          <div className="flex flex-wrap gap-4">
            <RouteCta
              label="Begin a confidential enquiry"
              route={ROUTES.privateClient}
              anchor="enquiry"
            />
            <RouteCta label="Institutional research" route={ROUTES.research} variant="champagne" />
          </div>
        </div>
      </Section>
    </article>
  );
}
