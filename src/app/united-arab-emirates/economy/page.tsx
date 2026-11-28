import type { Metadata } from "next";
import economyPort from "../_assets/economy-port.jpg";
import { Hero } from "../_components/Hero";
import { Section, Prose } from "../_components/Section";
import { RouteCta } from "../_components/Cta";
import { IndicatorFramework } from "../_components/IndicatorFramework";
import { DisclosureBlock } from "../_components/Disclosures";
import { JsonLd } from "../_components/JsonLd";
import { ROUTES, REVIEW_DATE } from "../_lib/site";
import { buildMetadata, webpageSchema, breadcrumbSchema, datasetSchema } from "../_lib/seo";

export const metadata: Metadata = buildMetadata("economy");

export default function EconomyPage() {
  return (
    <article>
      <JsonLd
        data={[
          webpageSchema(ROUTES.economy, "UAE Economic Intelligence"),
          breadcrumbSchema(ROUTES.economy),
          datasetSchema(
            "Murivest UAE Economic Observatory",
            "Sourced indicator framework for the UAE economy: GDP, fiscal position, population, inflation, foreign direct investment and commercial property series, each published with source, reference period, retrieval date and definition.",
            "2015/2026"
          ),
        ]}
      />

      {/* §6.2 — LOCKED HERO */}
      <Hero
        eyebrow="Pillar One · The UAE Economy"
        h1="The Economic Engine."
        subheading="GDP composition, fiscal position, trade, diversification and the forces that determine commercial property demand."
        image={economyPort}
        imageAlt="Container terminal operations at a major United Arab Emirates port"
      >
        <RouteCta label="Read the full economic intelligence" route={ROUTES.economy} anchor="observatory" />
      </Hero>

      {/* Economic structure */}
      <Section eyebrow="Economic structure" title="A diversified federation with an energy foundation">
        <div className="grid gap-12 md:grid-cols-[1.2fr_0.8fr]">
          <Prose>
            <p>
              The United Arab Emirates operates one of the most strategically positioned economies
              in the world: a federation of seven emirates sitting between the capital pools of
              Europe, Asia and Africa, with a fiscal foundation built on hydrocarbons and an
              economic programme built on diversification.
            </p>
            <p>
              The structure matters for commercial real estate because property demand is a derived
              demand — it follows trade flows, company formation, employment, visitor volumes and
              the fiscal capacity of governments to invest in infrastructure. The UAE combines
              sovereign-scale energy revenues with an unusually deep non-oil economy: trade and
              re-export activity through Jebel Ali and the northern ports, aviation through Dubai
              and Abu Dhabi, financial services through DIFC and ADGM, manufacturing across the
              industrial free zones, and a visitor economy of global scale.
            </p>
            <p>
              Monetary policy follows the United States dollar through the dirham peg — a structural
              fact maintained since 1997 — which aligns the UAE interest-rate cycle with the
              Federal Reserve and anchors currency confidence for international capital. The
              property-market consequence is direct: financing costs and yield thresholds move with
              the dollar cycle, not with a local monetary policy.
            </p>
          </Prose>
          <aside className="border hairline p-5 sm:p-7 bg-pure">
            <p className="eyebrow mb-4">Demand chain</p>
            <ul className="space-y-3 text-[13.5px] text-grey">
              {[
                "Economic growth and company formation",
                "Employment and inward migration",
                "Household formation and residential demand",
                "Retail consumption and visitor spend",
                "Office and logistics occupier demand",
                "Rents, yields and capital values",
              ].map((s, i, arr) => (
                <li key={s} className="flex items-start gap-3">
                  <span className="font-display text-gold text-[clamp(14.5px,2.1vw,16px)] leading-none mt-0.5">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    {s}
                    {i < arr.length - 1 && (
                      <span className="block text-gold mt-1" aria-hidden="true">
                        ↓
                      </span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Section>

      {/* Observatory */}
      <Section className="bg-pure" eyebrow="Murivest UAE Economic Observatory">
        <IndicatorFramework />
      </Section>

      {/* Diversification and policy */}
      <Section dark className="bg-forest" eyebrow="Diversification" title="The policy-driven growth agenda">
        <div className="grid gap-12 md:grid-cols-2">
          <Prose className="text-ivory/80">
            <p>
              Federal and emirate-level strategies — including the national Vision 2031 agenda,
              Dubai’s Economic Agenda D33 and Abu Dhabi’s Economic Vision — direct capital toward
              non-oil growth engines: financial services, technology and artificial intelligence,
              advanced manufacturing, tourism, logistics and the green transition.
            </p>
            <p>
              For the commercial property market these strategies translate into district-scale
              demand: financial districts, industrial and logistics platforms, hospitality
              expansion, and the specialised free zones that package licensing, ownership and
              infrastructure for international firms.
            </p>
          </Prose>
          <Prose className="text-ivory/80">
            <p>
              Comparative context sharpens the proposition. Against peer investment centres —
              Saudi Arabia, Qatar, Singapore, Hong Kong and the United Kingdom — the UAE offers a
              combination of tax structure, free-zone ownership frameworks, connectivity and
              sovereign fiscal capacity that shapes where occupier and investor demand forms.
            </p>
            <p>
              Murivest UAE publishes comparative claims only in qualitative, sourced form. Where a
              ranking or league table is referenced, the source, reference period and methodology
              accompany it; where they are not yet verified, the comparison is identified as a gap
              rather than asserted.
            </p>
          </Prose>
        </div>
        <DisclosureBlock kind="taxLegal" className="mt-12" />
      </Section>

      {/* Research standards */}
      <Section className="bg-ivory" eyebrow="Research standards">
        <div className="max-w-[80ch]">
          <p className="text-[14px] sm:text-[15px] leading-[1.85] text-grey">
            Every economic claim on this page is structural, qualitative or explicitly marked as
            pending verification. The Economic Observatory publishes each indicator with its
            source, reference period and last-updated date; nothing is presented as actual
            performance until it is bound to a primary source. Methodology, source architecture
            and review dates are maintained with the research programme.
          </p>
          <p className="mt-4 text-[12px] text-grey italic">
            Methodology note and source list available with the research programme. Last reviewed{" "}
            {REVIEW_DATE}.
          </p>
        </div>
        <div className="mt-8 flex flex-wrap gap-4">
          <RouteCta label="View the research programme" route={ROUTES.research} variant="outline" />
          <RouteCta label="Government and national strategy" route={ROUTES.government} variant="quiet" />
        </div>
      </Section>
    </article>
  );
}
