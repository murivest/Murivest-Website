import { SectionHeading } from "./Section";

/* The Observatory metadata model. Every published row carries the full
   attribution chain required by the editorial specification: displayed
   value, unit, reporting period, publication date, source organisation,
   source URL, retrieval date, classification and last-updated timestamp.
   Rows that cannot yet be bound to a cited release sit in the verification
   queue with the same structure held ready. */

export type IndicatorClassification =
  | "Structural fact"
  | "Actual"
  | "Provisional"
  | "Forecast"
  | "Verification in progress";

export type IndicatorRow = {
  label: string;
  definition: string;
  source: string;
  sourceUrl?: string;
  status: IndicatorClassification;
  value?: string;
  unit?: string;
  reportingPeriod?: string;
  publishedAt?: string;
  retrievedAt?: string;
  lastUpdated?: string;
  note?: string;
};

const RETRIEVED = "24 November 2026";

/* Structural facts are long-established public facts of the federation.
   Series marked "Actual" are bound to a cited official release. Rows marked
   "Verification in progress" identify the data gap instead of presenting
   illustrative figures as actual performance. */

export const STRUCTURAL_INDICATORS: IndicatorRow[] = [
  {
    label: "Federation establishment",
    definition: "Date of formation of the United Arab Emirates as a federation of emirates",
    source: "UAE Government Portal (u.ae)",
    sourceUrl: "https://u.ae",
    status: "Structural fact",
    value: "2 December 1971",
    reportingPeriod: "Not applicable",
    retrievedAt: RETRIEVED,
    lastUpdated: RETRIEVED,
    note: "Ras Al Khaimah acceded to the federation on 10 February 1972.",
  },
  {
    label: "Number of emirates",
    definition: "Constituent emirates of the federation",
    source: "UAE Government Portal (u.ae)",
    sourceUrl: "https://u.ae",
    status: "Structural fact",
    value: "Seven",
    reportingPeriod: "Not applicable",
    retrievedAt: RETRIEVED,
    lastUpdated: RETRIEVED,
    note: "Abu Dhabi, Dubai, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah, Fujairah.",
  },
  {
    label: "AED/USD exchange-rate peg",
    definition: "Official peg of the United Arab Emirates dirham to the United States dollar",
    source: "Central Bank of the UAE",
    sourceUrl: "https://www.centralbank.ae",
    status: "Structural fact",
    value: "AED 3.6725 per USD",
    unit: "AED per USD",
    reportingPeriod: "Standing since 1997",
    retrievedAt: RETRIEVED,
    lastUpdated: RETRIEVED,
    note: "Peg maintained since 1997; monetary policy follows the US dollar cycle.",
  },
  {
    label: "Federal corporate tax",
    definition: "Federal corporate tax rate on taxable income above the registration threshold",
    source: "Federal Tax Authority",
    sourceUrl: "https://tax.gov.ae",
    status: "Structural fact",
    value: "9 per cent",
    unit: "Per cent of taxable income",
    reportingPeriod: "Financial years from 1 June 2023",
    retrievedAt: RETRIEVED,
    lastUpdated: RETRIEVED,
    note: "Applicable to financial years starting on or after 1 June 2023; free-zone qualifying income may be treated differently, subject to conditions. Verify against the Federal Tax Authority.",
  },
  {
    label: "Value added tax",
    definition: "Federal VAT rate applicable on most goods and services",
    source: "Federal Tax Authority",
    sourceUrl: "https://tax.gov.ae",
    status: "Structural fact",
    value: "5 per cent",
    unit: "Per cent of taxable supply",
    reportingPeriod: "Effective from 1 January 2018",
    retrievedAt: RETRIEVED,
    lastUpdated: RETRIEVED,
    note: "Property-related VAT treatment varies by asset and transaction; verify against the Federal Tax Authority.",
  },
  {
    label: "Nominal GDP",
    definition: "Market value of final goods and services produced annually",
    source: "Federal Competitiveness and Statistics Centre (FCSC)",
    sourceUrl: "https://fcsc.gov.ae/press-release",
    status: "Actual",
    value: "AED 1.9 trillion",
    unit: "AED, headline total",
    reportingPeriod: "Calendar year 2025",
    publishedAt: "30 May 2026 (FCSC release, reported by WAM)",
    retrievedAt: RETRIEVED,
    lastUpdated: RETRIEVED,
    note: "Headline total from the FCSC annual release. Release commentary reports real growth of 6.2 per cent alongside; see the growth row below.",
  },
  {
    label: "Real GDP growth",
    definition: "Annual percentage change in output at constant prices",
    source: "Federal Competitiveness and Statistics Centre (FCSC)",
    sourceUrl: "https://fcsc.gov.ae/press-release",
    status: "Actual",
    value: "6.2 per cent",
    unit: "Per cent, year-on-year",
    reportingPeriod: "2025 against 2024",
    publishedAt: "30 May 2026 (FCSC release, reported by WAM)",
    retrievedAt: RETRIEVED,
    lastUpdated: RETRIEVED,
    note: "Supersedes the IMF Article IV staff projection of 4.8 per cent for 2025, which was a forecast rather than an outturn.",
  },
  {
    label: "Non-oil GDP",
    definition: "Non-hydrocarbon output and its annual growth",
    source: "Federal Competitiveness and Statistics Centre (FCSC)",
    sourceUrl: "https://fcsc.gov.ae/press-release",
    status: "Actual",
    value: "AED 1.5 trillion · +6.8 per cent",
    unit: "AED; per cent year-on-year",
    reportingPeriod: "Calendar year 2025",
    publishedAt: "30 May 2026 (FCSC release, reported by WAM)",
    retrievedAt: RETRIEVED,
    lastUpdated: RETRIEVED,
    note: "Non-hydrocarbon activity continues to carry the expansion; the diversification record is analysed in the research library.",
  },
  {
    label: "Commercial property transaction volume",
    definition: "Aggregate transaction activity by emirate and asset class",
    source: "Dubai Land Department — annual data review",
    sourceUrl: "https://dubailand.gov.ae",
    status: "Actual",
    value: "Dubai 2025: 270,328 transactions · AED 917 billion",
    unit: "Registered transaction count; AED value",
    reportingPeriod: "Calendar year 2025",
    publishedAt: "January 2026",
    retrievedAt: RETRIEVED,
    lastUpdated: RETRIEVED,
    note: "Q1 2026: AED 252 billion across 57,744 transactions, +31 per cent year-on-year (DLD). Abu Dhabi and northern-emirate registries: series binding in progress.",
  },
  {
    label: "Population",
    definition: "Total resident population and annual growth",
    source: "Federal Competitiveness and Statistics Centre · Dubai Statistics Center",
    status: "Verification in progress",
    note: "Official estimates vary by methodology; the UAE-wide series publishes when bound to a cited release. Dubai reached 4.58 million residents at end-2025, +7.5 per cent for the year (Dubai Digital Authority, July 2026).",
  },
  {
    label: "Foreign direct investment",
    definition: "Annual FDI inflows to the UAE",
    source: "UNCTAD World Investment Report · Ministry of Economy",
    status: "Verification in progress",
    note: "Figure publishes when bound to a cited release with reference period and retrieval date.",
  },
  {
    label: "Office market vacancy",
    definition: "Vacancy and absorption across Grade A commercial districts",
    source: "International commercial research providers",
    status: "Verification in progress",
    note: "Figure publishes when bound to a cited release with reference period and retrieval date.",
  },
];

function MetaLine({ r }: { r: IndicatorRow }) {
  const parts: string[] = [];
  if (r.publishedAt) parts.push(`Published ${r.publishedAt}`);
  if (r.reportingPeriod && r.reportingPeriod !== "Not applicable")
    parts.push(`Period ${r.reportingPeriod}`);
  if (r.retrievedAt) parts.push(`Retrieved ${r.retrievedAt}`);
  if (r.lastUpdated) parts.push(`Updated ${r.lastUpdated}`);
  if (parts.length === 0) return null;
  return (
    <p className="md:col-span-5 px-4 sm:px-5 pt-1 text-[10.5px] sm:text-[11px] tracking-[0.06em] uppercase text-charcoal/45">
      {parts.join("  ·  ")}
    </p>
  );
}

function Chip({ status }: { status: IndicatorClassification }) {
  const pending = status === "Verification in progress";
  return (
    <span
      className={`inline-block border px-2.5 py-1 text-[9.5px] sm:text-[10px] tracking-[0.18em] uppercase ${
        pending
          ? "hairline-grey bg-white text-grey"
          : "border-forest/30 bg-forest/5 text-forest"
      }`}
    >
      {status}
    </span>
  );
}

export function IndicatorFramework({
  compact = false,
  id = "observatory",
}: {
  compact?: boolean;
  id?: string;
}) {
  const rows = compact ? STRUCTURAL_INDICATORS.slice(0, 8) : STRUCTURAL_INDICATORS;
  const published = rows.filter((r) => r.status !== "Verification in progress");
  const pending = rows.filter((r) => r.status === "Verification in progress");

  return (
    <div id={id} className="scroll-mt-32">
      <SectionHeading
        eyebrow="Murivest UAE Economic Observatory"
        title="The indicator framework"
      />
      <p className="mt-5 md:mt-6 max-w-[74ch] text-[14px] sm:text-[15px] leading-[1.85] text-grey">
        The Observatory publishes an indicator only when the figure is bound to a primary source,
        a reporting period and a retrieval date. Structural facts of the federation and the first
        bound series are stated below; the remaining indicators sit in a verification queue — the
        gap is identified rather than filled with estimates. Every row carries its classification
        and its attribution chain: source organisation, source location, publication date,
        reporting period, retrieval date and last-updated timestamp. No illustrative data is
        presented as actual UAE economic performance.
      </p>

      <div className="mt-8 md:mt-10 border hairline">
        <div className="hidden md:grid grid-cols-[1.15fr_1.3fr_0.85fr_1.05fr_0.75fr] border-b hairline bg-forest/5">
          {["Indicator", "Value and unit", "Reporting period", "Source attribution", "Classification"].map((h) => (
            <p key={h} className="px-5 py-3 text-[10.5px] tracking-[0.22em] uppercase text-charcoal/70">
              {h}
            </p>
          ))}
        </div>
        {published.map((r) => (
          <div
            key={r.label}
            className="grid border-b hairline last:border-b-0 md:grid-cols-[1.15fr_1.3fr_0.85fr_1.05fr_0.75fr]"
          >
            <div className="px-4 sm:px-5 py-3.5 sm:py-4">
              <p className="font-display text-[17px] sm:text-[19px] text-charcoal">{r.label}</p>
              <p className="mt-1 text-[11.5px] sm:text-[12px] leading-relaxed text-grey md:hidden">{r.definition}</p>
            </div>
            <div className="px-4 sm:px-5 py-3.5 sm:py-4">
              {r.value && <p className="text-[13.5px] sm:text-[14px] text-forest font-bold tabular">{r.value}</p>}
              {r.unit && <p className="mt-0.5 text-[11px] sm:text-[11.5px] text-grey/80">{r.unit}</p>}
            </div>
            <p className="px-4 sm:px-5 py-3.5 sm:py-4 text-[12px] sm:text-[12.5px] text-grey tabular">
              {r.reportingPeriod ?? "—"}
            </p>
            <div className="px-4 sm:px-5 py-3.5 sm:py-4">
              <p className="text-[12px] sm:text-[12.5px] text-grey">{r.source}</p>
              {r.sourceUrl && (
                <a
                  href={r.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 inline-block text-[11px] text-gold underline decoration-gold/40 underline-offset-4"
                >
                  Official source
                </a>
              )}
              <p className="mt-1 text-[11.5px] sm:text-[12px] leading-relaxed text-grey md:hidden">{r.definition}</p>
            </div>
            <p className="px-4 sm:px-5 py-3.5 sm:py-4">
              <Chip status={r.status} />
            </p>
            <MetaLine r={r} />
            {r.note && (
              <p className="md:col-span-5 px-4 sm:px-5 pb-3.5 sm:pb-4 text-[11.5px] sm:text-[12px] text-grey/80 italic">
                {r.note}
              </p>
            )}
          </div>
        ))}
        {pending.map((r) => (
          <div
            key={r.label}
            className="grid border-b hairline last:border-b-0 md:grid-cols-[1.15fr_1.3fr_0.85fr_1.05fr_0.75fr] bg-white/40"
          >
            <div className="px-4 sm:px-5 py-3.5 sm:py-4">
              <p className="font-display text-[17px] sm:text-[19px] text-charcoal/90">{r.label}</p>
            </div>
            <p className="px-4 sm:px-5 py-3.5 sm:py-4 text-[13px] text-grey/70 tabular">—</p>
            <p className="px-4 sm:px-5 py-3.5 sm:py-4 text-[12px] sm:text-[12.5px] text-grey/70 tabular">—</p>
            <p className="px-4 sm:px-5 py-3.5 sm:py-4 text-[12px] sm:text-[12.5px] text-grey">{r.source}</p>
            <p className="px-4 sm:px-5 py-3.5 sm:py-4">
              <Chip status={r.status} />
            </p>
            {r.note && (
              <p className="md:col-span-5 px-4 sm:px-5 pb-3.5 sm:pb-4 text-[11.5px] sm:text-[12px] text-grey/80 italic">
                {r.note}
              </p>
            )}
          </div>
        ))}
      </div>

      <p className="mt-6 text-[12px] text-grey italic max-w-[92ch]">
        Reference periods, publication dates, retrieval dates and definitions accompany every
        published figure. Where a definition is not shown on wide viewports it appears inline
        beneath the indicator. Sources are prioritised in the following order: federal and
        emirate authorities, then international institutions, then commercial research providers.
        Murivest analysis is labelled as analysis, never as data.
      </p>
    </div>
  );
}
