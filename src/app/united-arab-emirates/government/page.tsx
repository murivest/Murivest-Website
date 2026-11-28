import type { Metadata } from "next";
import { Hero } from "../_components/Hero";
import { Section, SectionHeading, Prose } from "../_components/Section";
import { RouteCta } from "../_components/Cta";
import { DisclosureBlock } from "../_components/Disclosures";
import { JsonLd } from "../_components/JsonLd";
import { ROUTES } from "../_lib/site";
import { buildMetadata, webpageSchema, breadcrumbSchema } from "../_lib/seo";

export const metadata: Metadata = buildMetadata("government");

const STRATEGIES = [
  {
    name: "UAE Vision 2031",
    body: "The national agenda “We the UAE 2031” directs the federation toward a diversified, knowledge-based economy — doubling GDP targets, expanding non-oil trade and positioning the country as a global hub for talent, capital and companies.",
  },
  {
    name: "UAE Centennial 2071",
    body: "The long-horizon framework aims for the UAE to lead the world by its centennial year — a statement of intent that anchors education, innovation and governance reform across decades, not electoral cycles.",
  },
  {
    name: "Dubai Economic Agenda D33",
    body: "Dubai’s agenda targets deepening the emirate’s position as a top-three global city and economic hub — expanding foreign direct investment, consolidating the status of DIFC and the free zones, and doubling the emirate’s foreign trade.",
  },
  {
    name: "Abu Dhabi Economic Vision",
    body: "The capital’s vision diversifies the economy through manufacturing, financial services, tourism and culture — with sovereign institutions steering long-horizon capital into infrastructure and industry.",
  },
];

export default function GovernmentPage() {
  return (
    <article>
      <JsonLd
        data={[
          webpageSchema(ROUTES.government, "UAE Government and National Strategy"),
          breadcrumbSchema(ROUTES.government),
        ]}
      />

      {/* §6.3 — LOCKED HERO */}
      <Hero
        eyebrow="Pillar One · Government and National Strategy"
        h1="The Policy Architecture."
        subheading="Federal structure, emirate-level strategy, free zones, land authorities and the policy decisions that shape commercial real estate."
        size="mid"
      />

      {/* Federal structure */}
      <Section eyebrow="Federal structure" title="How the federation governs">
        <div className="grid gap-12 md:grid-cols-[1.1fr_0.9fr]">
          <Prose>
            <p>
              The United Arab Emirates is a federation of seven emirates established on 2 December
              1971. Constitutional authority is divided: foreign affairs, defence, federal
              taxation and monetary policy sit at the federal level, while each emirate retains
              substantial control over land, planning, municipal regulation and economic
              development within its territory.
            </p>
            <p>
              That division is the first principle of UAE commercial real estate: land law,
              ownership eligibility, planning permission and transaction process are determined
              emirate by emirate, not federally. Abu Dhabi, Dubai and Sharjah each maintain their
              own land departments and real estate regulatory frameworks; the northern emirates
              administer their own municipalities and free zones.
            </p>
            <p>
              Above this sits a federal commercial architecture — the Federal Tax Authority, the
              Central Bank of the UAE, the Ministry of Economy and the Federal Competitiveness and
              Statistics Centre — that sets taxation, monetary conditions, company law and the
              statistical base on which all market analysis rests.
            </p>
          </Prose>
          <aside className="border hairline p-5 sm:p-7 bg-pure">
            <p className="eyebrow mb-5">Authorities relevant to commercial property</p>
            <ul className="divide-y hairline-grey">
              {[
                "Federal ministries and the Federal Tax Authority",
                "Emirate-level land departments and planning authorities",
                "Real estate regulators in Dubai and Abu Dhabi",
                "Municipalities of the seven emirates",
                "Free-zone authorities and their licensing regimes",
                "Financial centres — DIFC and ADGM",
                "Investment promotion agencies",
              ].map((t) => (
                <li key={t} className="py-3 text-[13px] leading-relaxed text-grey">
                  {t}
                </li>
              ))}
            </ul>
            <a
              href={ROUTES.regulatoryDirectory}
              className="mt-5 inline-block text-[13px] text-gold underline decoration-gold/40 underline-offset-4"
            >
              Open the regulatory directory — the full register with verification status
            </a>
          </aside>
        </div>
      </Section>

      {/* Strategies */}
      <Section dark className="bg-forest" eyebrow="National strategies" title="The programmes that direct capital">
        <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
          {STRATEGIES.map((s) => (
            <div key={s.name} className="rounded-[var(--mvx-r-card)] border border-white/10 bg-white/[0.04] p-5 sm:p-8">
              <p className="font-display text-[clamp(19px,3.2vw,24px)] text-champagne">{s.name}</p>
              <p className="mt-3 text-[13.5px] leading-relaxed text-ivory/75">{s.body}</p>
            </div>
          ))}
        </div>
        <Prose className="mt-10 text-ivory/75">
          <p>
            National and emirate-level policy decisions reach commercial real estate through four
            channels: the release and zoning of land; the licensing and ownership frameworks that
            determine who can hold what; the infrastructure programme — ports, airports, rail and
            energy — that re-prices districts; and the fiscal framework that sets transaction
            costs, corporate tax and the treatment of qualifying income.
          </p>
        </Prose>
      </Section>

      {/* Free zones */}
      <Section className="bg-ivory" eyebrow="Free zones" title="The licensing geography">
        <Prose>
          <p>
            The UAE’s free-zone system is a defining feature of its commercial geography. Each
            zone is a jurisdiction with its own authority, licensing regime and regulatory
            perimeter — from DIFC’s common-law financial framework and ADGM’s equivalent in the
            capital, to JAFZA’s port-adjacent trading scale, the airport-linked zones, and the
            industrial platforms of KIZAD, RAKEZ and Hamriyah.
          </p>
          <p>
            Free zones shape property demand directly: they determine where international firms
            incorporate, where their employees live, and where the warehouses, offices and data
            infrastructure that serve them must be built. Free-zone corporate tax treatment —
            including the qualifying income framework — is a federal matter administered with
            emirate-level zoning, and it is asset- and activity-specific in application.
          </p>
          <p className="text-[13px] italic">
            Regulatory position, thresholds and qualifying conditions change. Verify the current
            position with the Federal Tax Authority, the relevant free-zone authority and
            independent professional advice.
          </p>
        </Prose>
        <div className="mt-8">
          <DisclosureBlock kind="taxLegal" />
        </div>
      </Section>

      <Section dark className="bg-charcoal" tight>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <SectionHeading eyebrow="Murivest UAE" title="Follow the policy into the markets" dark />
          <div className="flex flex-wrap gap-4">
            <RouteCta label="Explore UAE intelligence" route={ROUTES.home} anchor="pillars" variant="champagne" />
            <RouteCta label="Population and demographics" route={ROUTES.demographics} variant="quiet" />
          </div>
        </div>
      </Section>
    </article>
  );
}
