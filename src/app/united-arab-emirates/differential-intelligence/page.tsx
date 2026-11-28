import type { Metadata } from "next";
import { Hero } from "../_components/Hero";
import { Section, Prose } from "../_components/Section";
import { RouteCta } from "../_components/Cta";
import { JsonLd } from "../_components/JsonLd";
import { ROUTES, REVIEW_DATE } from "../_lib/site";
import { buildMetadata, webpageSchema, breadcrumbSchema } from "../_lib/seo";

export const metadata: Metadata = buildMetadata("differential");

const ANALYSES = [
  { t: "Differential property analysis", d: "The same building under competing explanations: why would this asset disappoint, and what evidence would tell us early?" },
  { t: "Differential location analysis", d: "Corridor economics, adjacency and the alternative locations that could absorb the same demand." },
  { t: "Differential yield analysis", d: "What the quoted yield assumes about costs, covenant and exit — and the yield that survives reconciliation." },
  { t: "Differential rental analysis", d: "Reversion, incentives, WAULT and the lease structures that convert headline rents into durable income." },
  { t: "Differential tenant analysis", d: "Covenant quality read from the lease and the occupier’s economics, not from the nameplate." },
  { t: "Differential valuation", d: "A research and analytical framework — explicitly not a valuation, and never relied upon as one." },
  { t: "Differential development analysis", d: "Residual land value under competing cost, programme and absorption assumptions." },
  { t: "Differential exit strategy", d: "Exits underwritten before entry: who buys this asset in each scenario, and at what evidence?" },
  { t: "Differential risk assessment", d: "Downside scenarios given the same weight as the base case — with disconfirming evidence sought, not avoided." },
];

export default function DifferentialPage() {
  return (
    <article>
      <JsonLd
        data={[
          webpageSchema(ROUTES.differential, "Differential Underwriting"),
          breadcrumbSchema(ROUTES.differential),
        ]}
      />

      {/* §6.8 — LOCKED HERO */}
      <Hero
        eyebrow="Pillar Four · Differential Intelligence"
        h1="Differential Underwriting."
        subheading="A commercial property is not evaluated through a single projected return. It is evaluated through competing explanations, alternative assumptions, downside scenarios and disconfirming evidence."
        size="tall"
      >
        <RouteCta label="Open the Financial Laboratory" route={ROUTES.calculators} variant="champagne" />
      </Hero>

      <Section eyebrow="The methodology" title="One methodology, applied everywhere">
        <div className="grid gap-12 md:grid-cols-[1.2fr_0.8fr]">
          <Prose>
            <p>
              Conventional underwriting asks one question: what return does this asset produce?
              Differential Underwriting asks a harder set: what would have to be true for the
              return to fail, which explanation of the asset’s prospects best survives the
              evidence, and what would we expect to observe — early — if the thesis were breaking?
            </p>
            <p>
              The framework is applied to every asset, location and scenario. It structures each
              analysis as a thesis, alternative hypotheses, evidence, disconfirming evidence,
              scenario testing and a final conclusion. It disciplines optimism by giving the
              downside scenario equal analytical standing — and it disciplines modelling by
              separating what is verified from what is assumed, at every line of the model.
            </p>
            <p className="text-[13px] italic">
              Differential Underwriting is a research and analytical framework; it does not
              constitute a valuation and must not be relied upon as such.
            </p>
          </Prose>
          <aside className="border hairline p-5 sm:p-7 bg-pure">
            <p className="eyebrow mb-5">The structure of every analysis</p>
            <ol className="divide-y hairline-grey">
              {[
                "Structured investment thesis",
                "The alternative explanation",
                "The downside scenario",
                "The disconfirming evidence",
                "The most important unknown",
                "The exit risk",
                "Final investment conclusion",
              ].map((s, i) => (
                <li key={s} className="flex items-baseline gap-4 py-3">
                  <span className="font-display text-[clamp(17px,2.6vw,20px)] text-gold">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[13.5px] text-charcoal">{s}</span>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-[11.5px] italic leading-relaxed text-grey/80">
              Six competing tests before one conclusion. The final conclusion is written only after
              the six tests are answered — and it must state what is verified versus what is
              assumed.
            </p>
          </aside>
        </div>
      </Section>

      <Section dark className="bg-forest" eyebrow="The instruments" title="Nine differential lenses">
        <div className="grid gap-4 sm:gap-5 md:grid-cols-3">
          {ANALYSES.map((a) => (
            <div key={a.t} className="rounded-[var(--mvx-r-card)] border border-white/10 bg-white/[0.04] p-5 sm:p-7">
              <p className="font-display text-[clamp(17px,2.6vw,20px)] leading-snug text-champagne">{a.t}</p>
              <p className="mt-3 text-[13px] leading-relaxed text-ivory/70">{a.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-ivory" eyebrow="Use the framework" title="The working instruments">
        <div className="max-w-[80ch]">
          <p className="text-[14px] sm:text-[15px] leading-[1.85] text-grey">
            The Financial Laboratory implements the framework: twelve instruments, from the income
            cascade and financed returns to the sensitivity grid that tests rental reduction,
            vacancy increase, cost inflation, acquisition-price changes and exit-yield expansion
            against the base case. The differential assessment worksheet runs the six tests in
            writing — thesis, alternative explanation, downside, disconfirming evidence, the most
            important unknown and exit risk — before any offer. Entries in the worksheet remain in
            the browser; nothing is transmitted.
          </p>
          <p className="mt-3 text-[12px] text-grey italic">Last reviewed {REVIEW_DATE}.</p>
        </div>
        <div className="mt-8 flex flex-wrap gap-4">
          <RouteCta label="Open the calculators" route={ROUTES.calculators} />
          <RouteCta label="The research programme" route={ROUTES.research} variant="outline" />
        </div>
      </Section>
    </article>
  );
}
