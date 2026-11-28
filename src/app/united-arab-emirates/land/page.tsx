import type { Metadata } from "next";
import landImg from "../_assets/land.jpg";
import { Hero } from "../_components/Hero";
import { Section, Prose } from "../_components/Section";
import { RouteCta } from "../_components/Cta";
import { DisclosureBlock } from "../_components/Disclosures";
import { JsonLd } from "../_components/JsonLd";
import { ROUTES } from "../_lib/site";
import { buildMetadata, webpageSchema, breadcrumbSchema } from "../_lib/seo";

export const metadata: Metadata = buildMetadata("land");

const TENURE_LADDER = [
  {
    title: "Emirate-controlled ownership frameworks",
    body: "Land law is emirate law. Abu Dhabi, Dubai and Sharjah each maintain their own registration authorities, ownership categories and planning regimes; the northern emirates administer their own frameworks. There is no single federal freehold rule.",
  },
  {
    title: "Designated freehold areas",
    body: "Dubai permits non-Emirati freehold ownership in designated areas — a policy dating from 2002 — while Abu Dhabi channels non-Emirati ownership through designated investment zones, and Sharjah and the northern emirates operate their own designated-area systems. Eligibility is location-specific.",
  },
  {
    title: "Leasehold and usufruct structures",
    body: "Outside designated areas, non-Emirati interests typically take the form of long leaseholds or usufruct rights with defined terms. The distinction between freehold, leasehold and usufruct changes the risk profile, financing terms and exit liquidity of every asset.",
  },
  {
    title: "Registration and title verification",
    body: "Registration runs through emirate-level land departments and registries. Title verification, encumbrance checks and plot identification are asset-specific formal steps — never assumptions.",
  },
];

/* Ownership intelligence — the fifteen questions of tenure.
   Every topic below discusses ownership rights and carries the
   section-level legal review flag. */

const LEGAL_FLAG = "Legal review required";

const OWNERSHIP_TOPICS: { topic: string; emirate: string; body: string; flagged?: boolean }[] = [
  {
    topic: "Freehold ownership",
    emirate: "All emirates — eligibility differs per emirate",
    body: "Freehold is perpetual registered ownership of a defined parcel or unit. Non-Emirati freehold eligibility exists only where the emirate has opened it — in designated areas of Dubai, designated investment zones of Abu Dhabi, and the zones operated under Sharjah's and the northern emirates' own systems.",
  },
  {
    topic: "Leasehold ownership",
    emirate: "All emirates",
    body: "Leasehold conveys defined-term rights to use and income rather than title itself. Long lease terms can function economically like ownership, but financing, renewal and exit all price the remaining term — which is why the lease is read, not assumed.",
  },
  {
    topic: "Usufruct",
    emirate: "Notably Sharjah; frameworks differ per emirate",
    body: "Usufruct grants the right to use and enjoy a property and its income for a defined period without transferring title. Sharjah grants long-term usufruct of up to 100 years to eligible foreign buyers in designated areas; confirm the instrument and area eligibility before reliance.",
    flagged: true,
  },
  {
    topic: "Long-term property rights",
    emirate: "All emirates",
    body: "Beyond freehold, the market offers long registered terms — century usufructs, long leases, and registered development rights. Each is a different bundle: what transfers, what reverts, what can be financed and what an exit actually sells.",
  },
  {
    topic: "Foreign ownership eligibility",
    emirate: "Set per emirate, per area, per buyer profile",
    body: "Eligibility is the product of three variables that must all be checked: the buyer's profile, the emirate, and the specific area. Never state that all foreign investors can purchase all types of UAE property — the opposite assumption has ended many transactions.",
    flagged: true,
  },
  {
    topic: "Designated investment areas",
    emirate: "Dubai — designated areas; Abu Dhabi — investment zones",
    body: "Dubai's designated areas opened non-Emirati freehold from 2002; Abu Dhabi's ownership amendments of 2019–2020 opened designated investment zones. The lists of qualifying areas are maintained by the emirate authorities and change — verify the current designation of any specific plot.",
    flagged: true,
  },
  {
    topic: "Title deeds",
    emirate: "Issued by each emirate's registry",
    body: "The title deed is the registry's own evidence of ownership. In Dubai, title verification runs through Dubai Land Department services including the official verification e-service and the Dubai REST application; freeholds inside the DIFC register with the DIFC Registrar of Real Property under the Centre's own legal system.",
  },
  {
    topic: "Land registration",
    emirate: "All emirates — registry differs per emirate",
    body: "Registration is the act that perfects ownership. Until a transfer is registered, a buyer holds contractual rights, not title. Each emirate's registry defines its own procedure, fees and documentation; the transaction intelligence page maps the workflow.",
  },
  {
    topic: "Ownership restrictions",
    emirate: "All emirates",
    body: "Restrictions attach by buyer category and asset type — GCC versus non-GCC eligibility, entity-ownership conditions, designated-area boundaries and sector-specific rules. Restrictions are discovered from the register and the authority, not from marketing material.",
    flagged: true,
  },
  {
    topic: "Land use and zoning",
    emirate: "All emirates",
    body: "Permitted use runs through emirate master plans and plot-level controls — designation, floor area ratio, coverage, height and infrastructure reservations. A change of use is an authority process with its own consent, not a contractual clause.",
  },
  {
    topic: "Property encumbrances",
    emirate: "All emirates",
    body: "Mortgages, easements, utility reservations and registered restrictions attach to the title, not to the seller's story. Encumbrance search against the register is a pre-offer item in every emirate, and undisclosed encumbrances surface at registration when they are most expensive.",
  },
  {
    topic: "Mortgage registration",
    emirate: "Dubai — 0.25 per cent of the loan + AED 290; other emirates differ",
    body: "Registered security follows registered title: a mortgage is registered against the property, carries its registration cost, and must be discharged at or before transfer. In Dubai the registration charge is 0.25 per cent of the loan amount plus AED 290; confirm current schedules with each registry.",
  },
  {
    topic: "Joint ownership",
    emirate: "All emirates",
    body: "Co-ownership raises the questions that single ownership hides: how shares are recorded, how a transfer of one share works, what happens on death or divorce, and how the registry records joint holders. Structure before purchase; restructuring after is slower.",
    flagged: true,
  },
  {
    topic: "Off-plan ownership",
    emirate: "Dubai — Oqood initial registration and escrow; other emirates differ",
    body: "Until completion and registration, an off-plan buyer owns a contract, not a unit. Dubai's protection framework rests on project registration with the DLD, Oqood initial registration at 4 per cent plus AED 1,050 administration, and escrow accounts under Law No. 8 of 2007. Verify registration and escrow status per project.",
    flagged: true,
  },
  {
    topic: "Inheritance and succession",
    emirate: "All emirates — treatment depends on personal law and domicile",
    body: "Ownership passes on death under the succession framework applicable to the deceased, which can differ materially from a buyer's assumptions and from the laws of their home jurisdiction. Structured ownership and professional succession planning are standard institutional practice; obtain legal advice before purchase, not after.",
    flagged: true,
  },
];

export default function LandPage() {
  return (
    <article>
      <JsonLd
        data={[webpageSchema(ROUTES.land, "UAE Land Intelligence"), breadcrumbSchema(ROUTES.land)]}
      />

      {/* §6.5 — LOCKED HERO */}
      <Hero
        eyebrow="Pillar Two · The Land"
        h1="The Land Question."
        subheading="Where the land is, who controls it, how it is allocated, its permitted use, development potential and ownership structures."
        image={landImg}
        imageAlt="Aerial view of desert terrain and tracks in the United Arab Emirates"
      />

      {/* Geography */}
      <Section eyebrow="Geography" title="A small federation with a large strategic surface">
        <div className="grid gap-12 md:grid-cols-[1.15fr_0.85fr]">
          <Prose>
            <p>
              The UAE occupies approximately 83,600 square kilometres — a land area comparable to
              Austria or Portugal — arranged along a two-sea geography: the Gulf coast to the
              west and north, and the Gulf of Oman to the east, with the Hajar mountains and
              their wadi belts dividing the two. Abu Dhabi holds the overwhelming share of the
              land — roughly 87 per cent of the federation’s area — while Dubai, Sharjah and the
              northern emirates occupy the compact, dense coastal corridor that carries most of
              its population and commerce.
            </p>
            <p>
              Land scarcity, in the commercial sense, is therefore a corridor phenomenon. The
              desert west and south of the urban band is abundant; the scarce commodity is
              entitled, serviced, corridor-adjacent land — parcels with infrastructure access,
              planning permission and the demand adjacency that makes development economics work.
              That is where land value concentrates, and that is where underwriting earns its
              fee.
            </p>
          </Prose>
          <aside className="border hairline p-5 sm:p-7 bg-pure">
            <p className="eyebrow mb-4">Land facts — structural</p>
            <dl className="divide-y hairline-grey">
              {[
                ["Federation land area", "Approximately 83,600 km²"],
                ["Abu Dhabi share of land area", "Approximately 87 per cent"],
                ["Coastline", "Two coasts — the Arabian Gulf and the Gulf of Oman"],
                ["Highest terrain", "The Hajar mountain system in the north and east"],
              ].map(([k, v]) => (
                <div key={k} className="py-3.5">
                  <dt className="text-[11px] tracking-[0.18em] uppercase text-grey">{k}</dt>
                  <dd className="mt-1 text-[14px] text-charcoal">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-[12px] text-grey italic">
              Approximate gazetteer figures; verify against the Federal Competitiveness and
              Statistics Centre and emirate land authorities.
            </p>
          </aside>
        </div>
      </Section>

      {/* Ownership ladder */}
      <Section dark className="bg-forest" eyebrow="Ownership and tenure" title="The tenure ladder">
        <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
          {TENURE_LADDER.map((t, i) => (
            <div key={t.title} className="rounded-[var(--mvx-r-card)] border border-white/10 bg-white/[0.04] p-5 sm:p-8">
              <p className="font-display text-[clamp(20px,3.4vw,26px)] text-gold">{String(i + 1).padStart(2, "0")}</p>
              <p className="mt-3 font-display text-[clamp(17px,2.9vw,21px)] text-ivory">{t.title}</p>
              <p className="mt-3 text-[13.5px] leading-relaxed text-ivory/70">{t.body}</p>
            </div>
          ))}
        </div>
        <Prose className="mt-10 text-ivory/75">
          <p>
            Never treat all UAE land as available for foreign freehold ownership. The correct
            question is always threefold: who owns the land, under which emirate’s law, and with
            what entitlements. Federal rules frame ownership, planning and environmental
            constraints at the level of principle; emirate-specific statutes decide the rest.
          </p>
        </Prose>
        <div className="mt-8">
          <DisclosureBlock kind="taxLegal" />
        </div>
      </Section>

      {/* Ownership intelligence — fifteen topics */}
      <Section className="bg-tint" eyebrow="Ownership intelligence" title="The fifteen questions of tenure">
        <Prose>
          <p>
            Ownership in the United Arab Emirates is not one system; it is a set of emirate
            frameworks inside a federal frame. The fifteen questions below are the ones every
            serious acquisition must answer for its specific emirate and area — and the register
            shows which of them carry a legal review flag, because a written answer to an
            ownership question is never a substitute for counsel.
          </p>
        </Prose>
        <div className="mt-8 grid gap-4 sm:gap-5 md:grid-cols-3">
          {[
            {
              layer: "Federal law",
              body: "Frames ownership at the level of principle — constitutional division of authority, federal taxation, companies, and the monetary system in which property is financed.",
            },
            {
              layer: "Emirate legislation",
              body: "Decides the substance: who may own, where, in what form, and through which registration authority. Dubai's Law No. 7 of 2006 is Dubai law — it is not the law of the other six emirates.",
            },
            {
              layer: "Free-zone regulations",
              body: "Operate as their own jurisdictions — the DIFC registers its freeholds with its own Registrar of Real Property under its own legal system, and each free zone conditions the land inside its boundaries.",
            },
          ].map((l) => (
            <div key={l.layer} className="rounded-[var(--mvx-r-card)] border hairline bg-white/60 p-5 sm:p-7">
              <p className="text-[11px] tracking-[0.2em] uppercase text-charcoal/55">{l.layer}</p>
              <p className="mt-2.5 text-[13px] leading-[1.8] text-grey">{l.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-4 sm:gap-5 md:grid-cols-2">
          {OWNERSHIP_TOPICS.map((t) => (
            <div key={t.topic} className="rounded-[var(--mvx-r-card)] border hairline bg-white/60 p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <p className="font-display text-[clamp(17px,2.6vw,20px)] text-charcoal">{t.topic}</p>
                <span className="text-[10px] tracking-[0.16em] uppercase text-grey/70">{t.emirate}</span>
              </div>
              <p className="mt-2.5 text-[13px] leading-[1.8] text-grey">{t.body}</p>
              {t.flagged && (
                <p className="mt-3 inline-block border border-gold/50 bg-gold/10 px-2.5 py-1 text-[9px] tracking-[0.18em] uppercase text-forest">
                  {LEGAL_FLAG}
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 border-l-2 border-gold bg-white/70 p-5 sm:p-6">
          <p className="text-[13px] leading-[1.85] text-grey">
            Standing legal review flag: every topic on this page discusses ownership rights. The
            summaries describe how the frameworks are structured; they are not legal opinions, and
            they do not substitute for verification with the relevant emirate authority and
            qualified UAE counsel. The regulatory directory lists each authority and its official
            channel with its verification status.
          </p>
        </div>
        <div className="mt-8 flex flex-wrap gap-4">
          <RouteCta label="Regulatory directory" route={ROUTES.regulatoryDirectory} variant="outline" />
          <RouteCta label="Transaction intelligence" route={ROUTES.transaction} variant="quiet" />
        </div>
      </Section>

      {/* Planning */}
      <Section className="bg-ivory" eyebrow="Planning and development" title="From allocation to development rights">
        <div className="grid gap-10 md:grid-cols-2">
          <Prose>
            <p>
              Land allocation follows emirate master plans that designate residential,
              commercial, industrial, agricultural and protected uses. Development rights are
              expressed through plot-level controls: permitted floor area ratio, plot coverage,
              height limits, setback and parking requirements, and the infrastructure
              reservations that condition what can be built.
            </p>
            <p>
              Industrial and logistics land adds a further layer — free-zone boundaries, port and
              airport adjacency, utility capacity and environmental permitting — that determines
              whether the land can serve the occupier demand it is priced for.
            </p>
          </Prose>
          <Prose>
            <p>
              Murivest UAE’s land intelligence therefore treats every parcel as a bundle of
              entitlements: location, designation, ownership category, development rights,
              infrastructure access and planning status. The residual value of land is computed
              from those entitlements against development cost and achievable value — never from
              a headline price per square foot.
            </p>
            <p className="text-[13px] italic">
              The Financial Laboratory includes a residual land value calculator with the
              illustrative-versus-verified distinction applied throughout.
            </p>
          </Prose>
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <RouteCta label="Open the Capital Atlas" route={ROUTES.mapIndex} variant="outline" />
          <RouteCta label="Conditions of sale and costs" route={ROUTES.conditions} variant="quiet" />
          <RouteCta label="The Financial Laboratory" route={ROUTES.calculators} variant="quiet" />
        </div>
      </Section>
    </article>
  );
}
