import type { Metadata } from "next";
import { Hero } from "../_components/Hero";
import { Section, SectionHeading, Prose } from "../_components/Section";
import { RouteCta } from "../_components/Cta";
import { JsonLd } from "../_components/JsonLd";
import { ROUTES } from "../_lib/site";
import { buildMetadata, webpageSchema, breadcrumbSchema } from "../_lib/seo";

export const metadata: Metadata = buildMetadata("privateWealth");

const CHANNELS = [
  {
    name: "Aviation",
    arabic: "الطيران الخاص",
    body: "UAE aviation infrastructure, private terminals and fixed-base operators, aircraft ownership structures, charter economics and the airport connectivity that makes the federation a global aviation address.",
  },
  {
    name: "Golf",
    arabic: "الغولف",
    body: "The emirate’s premium golf destinations and club ecosystems — course architecture, membership structures and the residential economics that orbit great courses.",
  },
  {
    name: "Automotive",
    arabic: "السيارات",
    body: "Luxury automotive markets, collectible vehicles, ownership economics, depreciation behaviour, import and registration considerations — the market mechanics behind the showroom culture.",
  },
  {
    name: "Maritime assets",
    arabic: "الأصول البحرية",
    body: "Marinas, vessel ownership and berthing structures, and the waterfront infrastructure — from Dubai Harbour to the eastern coasts — that carries the UAE’s yachting life.",
  },
  {
    name: "Hospitality",
    arabic: "الضيافة",
    body: "Five-star hotels, resorts, private members’ clubs and branded hospitality — the institutions where the UAE’s private wealth meets its social architecture.",
  },
  {
    name: "Architecture",
    arabic: "العمارة",
    body: "Landmark projects and architectural innovation — the buildings and master plans through which the Emirates express ambition in built form.",
  },
  {
    name: "Art and collectibles",
    arabic: "الفن والمقتنيات",
    body: "Art markets, auctions, collectible assets and the wealth-preservation considerations that surround them — the cultural economy as an asset class.",
  },
  {
    name: "Private residences",
    arabic: "المساكن الخاصة",
    body: "Branded residences, estates, waterfront homes and the residential wealth infrastructure of the Emirates — read as assets, not as listings.",
  },
];

export default function PrivateWealthPage() {
  return (
    <article>
      <JsonLd
        data={[
          webpageSchema(ROUTES.privateWealth, "UAE Private Wealth Intelligence"),
          breadcrumbSchema(ROUTES.privateWealth),
        ]}
      />

      {/* §6.9 — LOCKED HERO with positioning note */}
      <Hero
        eyebrow="Pillar Five · Private Wealth"
        h1="The Private Wealth Ecosystem."
        subheading="Aviation, golf, automotive, hospitality, architecture, maritime assets, art and private banking — the wider ecosystem in which UAE wealth is created, deployed, preserved and experienced."
        positionNote="This section is an editorial extension of Murivest UAE. It does not constitute the firm’s commercial business, which remains commercial real estate services and capital markets intelligence."
        size="tall"
      />

      <Section className="bg-ivory" eyebrow="Editorial channels" title="How wealth lives in the Emirates">
        <p className="max-w-[78ch] text-[14px] sm:text-[15px] leading-[1.85] text-grey -mt-4 mb-10">
          These are editorial intelligence channels — published with the same source discipline as
          the research programme, and presented as sophisticated analysis rather than a sales
          directory. The underlying angle is constant: how wealth is created, deployed, preserved
          and experienced in the UAE.
        </p>
        <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
          {CHANNELS.map((c) => (
            <div key={c.name} className="mvx-card group p-5 sm:p-8 transition-transform duration-200 will-change-transform hover:-translate-y-0.5">
              <div className="flex items-baseline justify-between">
                <p className="font-display text-[clamp(20px,3.4vw,26px)] text-charcoal group-hover:text-forest transition-colors">
                  {c.name}
                </p>
                <span lang="ar" dir="rtl" className="font-arabic text-[clamp(14.5px,2.1vw,16px)] text-gold">
                  {c.arabic}
                </span>
              </div>
              <div className="rule-gold my-4 w-12" aria-hidden="true" />
              <p className="text-[13.5px] leading-relaxed text-grey">{c.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section dark className="bg-charcoal" tight>
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr] items-center">
          <SectionHeading
            eyebrow="Murivest UAE"
            title="Private banking sits at the centre of the ecosystem"
            dark
          />
          <Prose className="text-ivory/75">
            <p>
              Private banking is the connective institution of the ecosystem — the channel through
              which aviation, art, hospitality and property decisions are financed, structured and
              preserved. Murivest UAE writes about it as intelligence, and engages with it only
              through the confidential channel: mandate-only, non-pooled, subject to KYC/AML
              verification.
            </p>
            <div className="mt-6">
              <RouteCta label="Confidential engagement" route={ROUTES.privateClient} variant="champagne" />
            </div>
          </Prose>
        </div>
      </Section>
    </article>
  );
}
