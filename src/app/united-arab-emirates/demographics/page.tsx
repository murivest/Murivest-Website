import type { Metadata } from "next";
import { Hero } from "../_components/Hero";
import { Section, Prose } from "../_components/Section";
import { RouteCta } from "../_components/Cta";
import { DisclosureBlock } from "../_components/Disclosures";
import { JsonLd } from "../_components/JsonLd";
import { ROUTES } from "../_lib/site";
import { buildMetadata, webpageSchema, breadcrumbSchema } from "../_lib/seo";

export const metadata: Metadata = buildMetadata("demographics");

const DEMAND_CHAIN = [
  { step: "Population growth", detail: "Resident population expands through employment-driven migration; the UAE’s demographic base is overwhelmingly an expatriate labour force and their households." },
  { step: "Household formation", detail: "New and migrating households form the residential demand base, with tenure choices shaped by income, nationality composition and emirate-level ownership rules." },
  { step: "Housing demand", detail: "Residential demand locates households relative to employment centres along the E11 and E311 corridors — and re-prices the residential income portfolios that serve them." },
  { step: "Retail consumption", detail: "Household spending forms the demand base for neighbourhood retail, community malls and the super-regional destinations that anchor commercial districts." },
  { step: "Office employment", detail: "Employment growth in services, trade and finance converts into office occupier demand, concentrated in the business districts of Dubai and Abu Dhabi." },
  { step: "Logistics demand", detail: "Consumption and trade volumes convert into warehousing, distribution and last-mile logistics demand across the ports, free zones and corridor land." },
];

export default function DemographicsPage() {
  return (
    <article>
      <JsonLd
        data={[
          webpageSchema(ROUTES.demographics, "UAE Population and Demographics"),
          breadcrumbSchema(ROUTES.demographics),
        ]}
      />

      {/* §6.4 — LOCKED HERO */}
      <Hero
        eyebrow="Pillar One · Population and Demographics"
        h1="The Population Profile."
        subheading="Growth, migration, household formation and the demographic forces that underpin commercial property demand."
        size="mid"
      />

      {/* Structure */}
      <Section eyebrow="The demographic structure" title="A young, mobile, employment-driven population">
        <div className="grid gap-12 md:grid-cols-[1.1fr_0.9fr]">
          <Prose>
            <p>
              The UAE’s demography is unusual in three respects. First, the population is
              predominantly expatriate: the resident base is composed largely of an international
              labour force and their households, organised around employment rather than
              hereditary settlement. Second, the population is young, with a working-age share
              that is among the highest of any economy — a direct consequence of
              employment-driven migration policy. Third, the population is mobile: flows of
              workers, executives, families and visitors respond quickly to economic conditions,
              visa reforms and global cycles.
            </p>
            <p>
              These characteristics make demographics the single most reliable lens on commercial
              property demand — and the least forgiving of lazy analysis. Population growth does
              not translate automatically into property returns. The translation runs through
              household formation, spending, employment and the specific locational choices of
              each demand stream. A growing population concentrated in one corridor can coexist
              with vacancy in another.
            </p>
          </Prose>
          <aside className="border hairline p-5 sm:p-7 bg-pure">
            <p className="eyebrow mb-4">Research agenda</p>
            <ul className="divide-y hairline-grey">
              {[
                "Total population and annual growth",
                "Emirati and expatriate composition",
                "Age distribution and working-age share",
                "Labour force participation",
                "Household formation and size",
                "Migration flows and visa policy",
                "Population density and urbanisation",
                "Movement between the seven Emirates",
              ].map((t) => (
                <li key={t} className="py-3 text-[13px] text-grey">
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[12px] leading-relaxed text-grey italic">
              Verified series publish through the Economic Observatory when bound to primary
              sources; composition and income distributions are analysed only where official
              statistics support them.
            </p>
          </aside>
        </div>
      </Section>

      {/* Demand chain */}
      <Section dark className="bg-forest" eyebrow="The demand chain" title="How demography becomes property demand">
        <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {DEMAND_CHAIN.map((d, i) => (
            <div key={d.step} className="rounded-[var(--mvx-r-card)] border border-white/10 bg-white/[0.04] p-5 sm:p-7">
              <p className="font-display text-[clamp(23px,5vw,30px)] leading-none text-gold">
                {String(i + 1).padStart(2, "0")}
              </p>
              <p className="mt-4 font-display text-[clamp(17px,2.9vw,21px)] text-ivory">{d.step}</p>
              <p className="mt-2 text-[13px] leading-relaxed text-ivory/70">{d.detail}</p>
            </div>
          ))}
        </div>
        <Prose className="mt-10 text-ivory/75">
          <p>
            The chain is not automatic. Each link carries assumptions — about migration policy,
            employment composition, affordability and the supply response — that a disciplined
            underwriter tests rather than assumes. Differential Underwriting treats the demand
            chain as a set of competing explanations to be evidenced, not a conveyor belt.
          </p>
        </Prose>
      </Section>

      {/* Implications */}
      <Section className="bg-ivory" eyebrow="Commercial property implications" title="What demographics mean for capital">
        <div className="grid gap-10 md:grid-cols-2">
          <Prose>
            <p>
              For residential income portfolios, the expatriate employment base implies deep
              rental demand with tenure determined by policy and affordability — and a tenant
              base that renews or churns with employment cycles. For retail, household formation
              and visitor volumes define the spending base by catchment and season. For offices,
              the working-age composition feeds occupier demand only where the industries
              employing that workforce expand.
            </p>
            <p>
              For logistics, the most durable demographic signal is consumption per household
              combined with trade throughput — which is why the corridor geography of ports,
              airports and population density matters more than headline population counts.
            </p>
          </Prose>
          <Prose>
            <p>
              The discipline: do not assume every population increase automatically produces
              investment returns. Underwrite the specific demand stream, its location, its
              tenure and its sensitivity to policy — migration rules, visa reforms and
              emirate-level planning decisions — before treating demography as a yield argument.
            </p>
            <p className="text-[13px] italic">
              This page is analytical. Verified demographic series publish through the Economic
              Observatory with source, reference period and last-updated date.
            </p>
          </Prose>
        </div>
        <div className="mt-8">
          <DisclosureBlock kind="taxLegal" />
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <RouteCta label="Explore UAE intelligence" route={ROUTES.home} anchor="pillars" variant="outline" />
          <RouteCta label="The Capital Atlas" route={ROUTES.mapIndex} variant="quiet" />
        </div>
      </Section>
    </article>
  );
}
