"use client";

import { useMemo, useState } from "react";
import { SectionHeading } from "./Section";
import { RouteCta } from "./Cta";
import { EMIRATES, EMIRATE_BY_SLUG } from "../_lib/emirates";
import { ROUTES } from "../_lib/site";

type Marker = {
  x: number;
  y: number;
  label: string;
  emirate: string;
  layer: LayerKey;
};

type LayerKey = "cities" | "zones" | "ports" | "airports" | "corridors";

const LAYERS: { key: LayerKey; label: string; note: string }[] = [
  { key: "cities", label: "Cities and districts", note: "Principal urban and economic districts" },
  { key: "zones", label: "Economic zones", note: "Free zones, financial centres and industrial parks" },
  { key: "ports", label: "Ports", note: "Deep-water, container and bulk facilities" },
  { key: "airports", label: "Airports", note: "International passenger and cargo gateways" },
  { key: "corridors", label: "Connectivity", note: "Highway and rail corridors" },
];

const MARKERS: Marker[] = [
  // Cities
  { x: 318, y: 318, label: "Abu Dhabi city · Al Maryah · Saadiyat", emirate: "abu-dhabi", layer: "cities" },
  { x: 508, y: 452, label: "Al Ain", emirate: "abu-dhabi", layer: "cities" },
  { x: 438, y: 282, label: "DIFC · Downtown · Business Bay", emirate: "dubai", layer: "cities" },
  { x: 452, y: 316, label: "Dubai Marina · JLT", emirate: "dubai", layer: "cities" },
  { x: 462, y: 262, label: "Sharjah city", emirate: "sharjah", layer: "cities" },
  { x: 534, y: 196, label: "Ajman city", emirate: "ajman", layer: "cities" },
  { x: 488, y: 168, label: "Umm Al Quwain city", emirate: "umm-al-quwain", layer: "cities" },
  { x: 588, y: 138, label: "Ras Al Khaimah city", emirate: "ras-al-khaimah", layer: "cities" },
  { x: 712, y: 306, label: "Fujairah city", emirate: "fujairah", layer: "cities" },
  // Economic zones
  { x: 328, y: 332, label: "ADGM · Al Maryah Island", emirate: "abu-dhabi", layer: "zones" },
  { x: 296, y: 358, label: "KIZAD", emirate: "abu-dhabi", layer: "zones" },
  { x: 336, y: 372, label: "Masdar City", emirate: "abu-dhabi", layer: "zones" },
  { x: 430, y: 296, label: "DIFC", emirate: "dubai", layer: "zones" },
  { x: 408, y: 340, label: "JAFZA", emirate: "dubai", layer: "zones" },
  { x: 428, y: 366, label: "Dubai South", emirate: "dubai", layer: "zones" },
  { x: 462, y: 250, label: "SAIF Zone", emirate: "sharjah", layer: "zones" },
  { x: 560, y: 236, label: "Hamriyah Free Zone", emirate: "sharjah", layer: "zones" },
  { x: 546, y: 210, label: "Ajman Free Zone", emirate: "ajman", layer: "zones" },
  { x: 500, y: 180, label: "UAQ Free Trade Zone", emirate: "umm-al-quwain", layer: "zones" },
  { x: 604, y: 164, label: "RAKEZ", emirate: "ras-al-khaimah", layer: "zones" },
  { x: 736, y: 322, label: "Fujairah Free Zone", emirate: "fujairah", layer: "zones" },
  // Ports
  { x: 396, y: 326, label: "Jebel Ali Port", emirate: "dubai", layer: "ports" },
  { x: 440, y: 300, label: "Port Rashid", emirate: "dubai", layer: "ports" },
  { x: 292, y: 350, label: "Khalifa Port", emirate: "abu-dhabi", layer: "ports" },
  { x: 312, y: 312, label: "Mina Zayed", emirate: "abu-dhabi", layer: "ports" },
  { x: 568, y: 230, label: "Hamriyah Port", emirate: "sharjah", layer: "ports" },
  { x: 592, y: 124, label: "Saqr Port", emirate: "ras-al-khaimah", layer: "ports" },
  { x: 742, y: 296, label: "Fujairah Port", emirate: "fujairah", layer: "ports" },
  { x: 700, y: 272, label: "Khor Fakkan", emirate: "sharjah", layer: "ports" },
  // Airports
  { x: 448, y: 274, label: "Dubai International", emirate: "dubai", layer: "airports" },
  { x: 418, y: 374, label: "Al Maktoum International", emirate: "dubai", layer: "airports" },
  { x: 304, y: 344, label: "Zayed International", emirate: "abu-dhabi", layer: "airports" },
  { x: 470, y: 240, label: "Sharjah International", emirate: "sharjah", layer: "airports" },
  { x: 578, y: 148, label: "Ras Al Khaimah International", emirate: "ras-al-khaimah", layer: "airports" },
  { x: 728, y: 336, label: "Fujairah International", emirate: "fujairah", layer: "airports" },
  { x: 514, y: 468, label: "Al Ain International", emirate: "abu-dhabi", layer: "airports" },
];

type EmirateShape = { slug: string; path: string };

/* Schematic representation — boundaries simplified for editorial clarity.
   Not an authoritative survey or legal map. */
const SHAPES: EmirateShape[] = [
  { slug: "ras-al-khaimah", path: "M540,150 L560,168 L588,152 L616,120 L656,92 L688,72 L700,84 L712,108 L700,142 L676,168 L648,186 L612,196 L576,190 L556,176 Z" },
  { slug: "umm-al-quwain", path: "M470,178 L492,190 L516,200 L540,152 L556,172 L544,196 L520,214 L496,210 L474,196 Z" },
  { slug: "ajman", path: "M526,208 L544,214 L556,226 L546,242 L528,236 L518,220 Z" },
  { slug: "dubai", path: "M368,300 L398,286 L424,272 L444,262 L452,252 L470,244 L480,262 L468,282 L452,300 L436,318 L420,342 L404,360 L384,352 L372,330 Z" },
  { slug: "sharjah", path: "M452,252 L470,244 L480,262 L508,248 L530,232 L556,240 L576,254 L596,270 L616,292 L636,320 L648,352 L652,384 L636,404 L604,412 L568,402 L536,384 L504,368 L472,350 L448,330 L432,310 L424,292 L436,272 Z" },
  { slug: "fujairah", path: "M676,168 L700,142 L712,108 L724,124 L732,158 L740,196 L748,236 L752,274 L744,310 L728,342 L706,368 L680,388 L656,398 L648,384 L636,352 L616,292 L640,252 L658,210 Z" },
  { slug: "abu-dhabi", path: "M368,300 L372,330 L384,352 L404,360 L420,342 L436,318 L452,300 L468,282 L480,262 L496,278 L512,296 L528,318 L540,344 L552,376 L558,410 L568,442 L584,470 L596,496 L580,516 L544,528 L500,534 L456,528 L412,520 L368,528 L320,540 L272,548 L224,552 L176,548 L132,540 L104,520 L92,488 L96,452 L112,420 L136,392 L168,368 L204,348 L244,332 L284,320 L324,312 L348,306 Z" },
];

const COMPARISON_ROWS = [
  { label: "Position", values: ["Capital, west and south", "Central west coast", "Central, two coasts", "Coast north of Sharjah", "Coast between Sharjah and RAK", "Northernmost", "East coast, Gulf of Oman"] },
  { label: "Land area (approx.)", values: ["67,340 km²", "3,885 km²", "2,590 km²", "259 km²", "777 km²", "2,486 km²", "1,165 km²"] },
  { label: "Signature platforms", values: ["ADGM · KIZAD", "DIFC · JAFZA · Dubai South", "SAIF · Hamriyah", "Ajman Free Zone", "UAQ FTZ", "RAKEZ · Saqr Port", "Fujairah Port · FZ"] },
  { label: "Economic centre of gravity", values: ["Energy, sovereign capital, industry", "Trade, aviation, finance", "Industry, education, culture", "Light industry, services", "Maritime, light industry", "Manufacturing, tourism", "Marine logistics, bunkering"] },
  { label: "Foreign ownership channel", values: ["Designated investment zones", "Designated freehold areas (since 2002)", "Designated zones and structures", "Designated freehold areas", "Location-specific", "Designated areas (e.g. Al Marjan)", "Location-specific"] },
  { label: "Market depth", values: ["Deep, institutional", "Deepest, most liquid", "Moderate", "Compact", "Early-cycle", "Growing", "Specialised"] },
];

type PanelSection = { heading: string; lines: { k: string; v: string; pending?: boolean }[] };

const PANELS: Record<string, { intro: string; sections: PanelSection[] }> = Object.fromEntries(
  EMIRATES.map((e) => [
    e.slug,
    {
      intro: e.tagline,
      sections: [
        {
          heading: "Location intelligence",
          lines: [
            { k: "Overview", v: e.introEn[0] },
            {
              k: "Land area (approx.)",
              v:
                (e.facts.find((f) => f.label === "Land area")?.value ?? "—") +
                ". " +
                (e.facts.find((f) => f.label === "Land area")?.note ?? ""),
            },
            { k: "Economic anchors", v: e.facts.find((f) => f.label === "Key economic anchors")?.value ?? "—" },
          ],
        },
        {
          heading: "Commercial property intelligence",
          lines: [
            { k: "Property profile", v: e.property.body[0] },
            { k: "Rental and capital-value benchmarks", v: "Verification in progress — benchmarks publish when bound to cited sources with reference periods.", pending: true },
            { k: "Vacancy and absorption", v: "Verification in progress — series publish through the Economic Observatory.", pending: true },
            { k: "Development pipeline", v: "Verification in progress — pipeline coverage is assembled emirate by emirate.", pending: true },
          ],
        },
        {
          heading: "Investment considerations",
          lines: [{ k: "Considerations", v: e.considerations.body[0] }],
        },
        {
          heading: "Sources and updates",
          lines: [
            { k: "Profile", v: "Murivest UAE research desk — qualitative and structural content." },
            { k: "Quantitative series", v: "Publish only with primary source, reference period and retrieval date." },
          ],
        },
      ],
    },
  ])
);

export function CapitalAtlas() {
  const [active, setActive] = useState<Record<string, boolean>>({
    cities: true,
    zones: true,
    ports: false,
    airports: false,
    corridors: false,
  });
  const [selected, setSelected] = useState<string | null>("dubai");
  const [hovered, setHovered] = useState<string | null>(null);

  const visible = useMemo(() => MARKERS.filter((m) => active[m.layer]), [active]);

  const panel = selected ? PANELS[selected] : null;

  return (
    <div>
      <SectionHeading eyebrow="Pillar Two · Geographic Intelligence" title="The Capital Atlas" />
      <p className="mt-5 md:mt-6 max-w-[80ch] text-[14px] sm:text-[15px] leading-[1.85] text-grey">
        An interactive geographic intelligence system covering all seven Emirates, cities,
        districts, economic zones, infrastructure corridors and investment locations. Select a
        layer, then select an emirate to open its intelligence panel. Where a dataset is not yet
        verified, the panel identifies the gap rather than presenting an estimate.
      </p>
      <p className="mt-3 max-w-[80ch] text-[11.5px] sm:text-[12px] leading-relaxed text-grey italic">
        Schematic representation. Boundaries are simplified for editorial clarity; this is not an
        authoritative survey or legal map. Benchmarks shown on this page carry the
        illustrative-versus-verified distinction.
      </p>

      <div className="mt-10">
        {/* Mobile: tap-friendly emirate selector (map regions are small on phones) */}
        <div className="md:hidden mb-5">
          <p className="text-[10.5px] tracking-[0.22em] uppercase text-grey mb-2.5">Select an emirate</p>
          <div className="flex flex-wrap gap-2">
            {EMIRATES.map((e) => (
              <button
                key={e.slug}
                type="button"
                onClick={() => setSelected(e.slug)}
                className="mvx-filter-pill mvx-tap"
                data-active={selected === e.slug}
                aria-pressed={selected === e.slug}
              >
                {e.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.35fr_0.65fr]">
        {/* Map */}
        <div>
          <div className="flex flex-wrap gap-2 sm:gap-2.5 pb-4 sm:pb-5">
            {LAYERS.map((l) => (
              <button
                key={l.key}
                type="button"
                onClick={() => setActive((s) => ({ ...s, [l.key]: !s[l.key] }))}
                title={l.note}
                className="mvx-filter-pill mvx-tap"
                data-active={active[l.key]}
                aria-pressed={active[l.key]}
              >
                {l.label}
              </button>
            ))}
          </div>

          <div className="border hairline bg-forest">
            <svg
              viewBox="0 0 800 600"
              className="w-full h-auto"
              role="img"
              aria-label="Schematic map of the seven Emirates with selectable intelligence layers"
            >
              {/* sea */}
              <rect x="0" y="0" width="800" height="600" fill="#102B21" />
              {/* neighbour labels */}
              <text className="atlas-sea-label" x="790" y="60" fill="#858780" fontSize="13" letterSpacing="3" textAnchor="end">SAUDI ARABIA / OMAN INTERIOR</text>
              <text className="atlas-sea-label" x="60" y="560" fill="#858780" fontSize="13" letterSpacing="3">ARABIAN GULF</text>
              <text className="atlas-sea-label" x="785" y="470" fill="#858780" fontSize="13" letterSpacing="3" textAnchor="end">GULF OF OMAN</text>

              {SHAPES.map((s) => {
                const isSel = selected === s.slug;
                const isHov = hovered === s.slug;
                return (
                  <path
                    key={s.slug}
                    d={s.path}
                    className="atlas-region"
                    fill={isSel ? "rgba(184,149,107,0.5)" : isHov ? "rgba(184,149,107,0.3)" : "rgba(216,197,160,0.14)"}
                    stroke="#B8956B"
                    strokeWidth={isSel ? 2 : 1}
                    onClick={() => setSelected(s.slug)}
                    onMouseEnter={() => setHovered(s.slug)}
                    onMouseLeave={() => setHovered(null)}
                  />
                );
              })}

              {/* corridor lines */}
              {active.corridors && (
                <g>
                  <path d="M320,310 C380,300 420,290 470,260 C520,230 560,210 600,180 C640,150 680,120 700,100" fill="none" stroke="#D8C5A0" strokeWidth="1.6" strokeDasharray="5 4" opacity="0.9" />
                  <path d="M340,370 C400,352 460,330 520,290 C580,250 620,220 660,190" fill="none" stroke="#D8C5A0" strokeWidth="1.2" strokeDasharray="2 4" opacity="0.7" />
                  <path d="M300,360 C380,350 460,330 540,300 C620,270 690,240 730,220" fill="none" stroke="#B8956B" strokeWidth="1.2" strokeDasharray="8 3" opacity="0.8" />
                  <text className="atlas-corridor-label" x="356" y="392" fill="#D8C5A0" fontSize="11">E11</text>
                  <text className="atlas-corridor-label" x="500" y="316" fill="#D8C5A0" fontSize="11">E311</text>
                  <text className="atlas-corridor-label" x="596" y="238" fill="#B8956B" fontSize="11">Etihad Rail</text>
                </g>
              )}

              {/* markers */}
              {visible.map((m) => (
                <g key={m.label} onClick={() => setSelected(m.emirate)} className="atlas-region">
                  <circle className="atlas-marker-dot" cx={m.x} cy={m.y} r="4.5" fill="#B8956B" stroke="#102B21" strokeWidth="1" />
                  <text className="atlas-marker-label" x={m.x + 8} y={m.y + 4} fill="#F8F6F0" fontSize="11">
                    {m.label}
                  </text>
                </g>
              ))}

              {/* emirate labels */}
              {[
                { x: 200, y: 450, t: "ABU DHABI" },
                { x: 380, y: 390, t: "DUBAI" },
                { x: 520, y: 330, t: "SHARJAH" },
                { x: 528, y: 224, t: "AJMAN" },
                { x: 460, y: 190, t: "UAQ" },
                { x: 600, y: 110, t: "RAK" },
                { x: 700, y: 240, t: "FUJAIRAH" },
              ].map((l) => (
                <text key={l.t} className="atlas-emirate-label" x={l.x} y={l.y} fill="#D8C5A0" fontSize="13" letterSpacing="2.5">
                  {l.t}
                </text>
              ))}
            </svg>
          </div>
          <p className="mt-3 text-[11px] sm:text-[11.5px] text-grey">
            Selected layers:{" "}
            {Object.entries(active)
              .filter(([, v]) => v)
              .map(([k]) => LAYERS.find((l) => l.key === k)?.label)
              .join(" · ") || "none"}
          </p>
        </div>

        {/* Intelligence panel */}
        <div className="border hairline bg-pure">
          {panel && selected ? (
            <div>
              <div className="bg-forest px-5 sm:px-6 py-5 sm:py-6">
                <p className="eyebrow mb-2">Intelligence panel</p>
                <p className="font-display text-[clamp(21px,4.5vw,26px)] text-ivory">{EMIRATE_BY_SLUG[selected].name}</p>
                <p lang="ar" dir="rtl" className="font-arabic text-champagne text-[15px] sm:text-[16px] mt-1 text-right">
                  {EMIRATE_BY_SLUG[selected].arabicName}
                </p>
                <p className="mt-2 text-[12px] sm:text-[12.5px] text-ivory/70">{panel.intro}</p>
              </div>
              <div className="px-5 sm:px-6 py-4 sm:py-5 max-h-[520px] overflow-y-auto">
                {panel.sections.map((s) => (
                  <div key={s.heading} className="mb-5">
                    <p className="text-[10.5px] tracking-[0.22em] uppercase text-gold mb-2.5">{s.heading}</p>
                    <dl className="divide-y hairline-grey">
                      {s.lines.map((l) => (
                        <div key={l.k} className="py-2.5">
                          <dt className="text-[11px] tracking-[0.14em] uppercase text-grey">{l.k}</dt>
                          <dd
                            className={`mt-1 text-[13px] leading-relaxed ${l.pending ? "text-grey italic" : "text-charcoal"}`}
                          >
                            {l.v}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
                <RouteCta
                  label={`Open the ${EMIRATE_BY_SLUG[selected].name} profile`}
                  route={ROUTES.emirate(selected)}
                  variant="outline"
                />
              </div>
            </div>
          ) : (
            <div className="px-5 sm:px-6 py-8 sm:py-10 text-[13px] sm:text-[13.5px] text-grey">
              Select an emirate on the map to open its intelligence panel.
            </div>
          )}
        </div>
        </div>
      </div>

      {/* Comparison table — desktop */}
      <div className="hidden md:block mt-14">
        <SectionHeading eyebrow="Comparison" title="The seven Emirates, side by side" />
        <div className="mt-8 overflow-x-auto border hairline">
          <table className="w-full min-w-[880px] border-collapse">
            <thead>
              <tr className="bg-forest/5">
                <th className="px-4 py-3 text-left text-[10.5px] tracking-[0.2em] uppercase text-charcoal/70 border-b hairline">
                  Dimension
                </th>
                {EMIRATES.map((e) => (
                  <th key={e.slug} className="px-4 py-3 text-left text-[13px] font-bold text-forest border-b hairline">
                    {e.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.label} className="align-top">
                  <td className="px-4 py-3.5 border-b hairline text-[11px] tracking-[0.14em] uppercase text-grey">
                    {row.label}
                  </td>
                  {row.values.map((v, i) => (
                    <td
                      key={EMIRATES[i].slug}
                      className="px-4 py-3.5 border-b hairline text-[12.5px] leading-relaxed text-charcoal/85"
                    >
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Comparison — stacked per-emirate cards on small screens */}
      <div className="md:hidden mt-14">
        <SectionHeading eyebrow="Comparison" title="The seven Emirates, side by side" />
        <div className="mt-8 space-y-px border hairline bg-gold/30">
          {EMIRATES.map((e, i) => (
            <details key={e.slug} className="bg-ivory" open={i < 2}>
              <summary className="flex min-h-[56px] cursor-pointer items-center justify-between px-4 py-3 text-[15px] font-medium text-forest select-none">
                <span className="font-display text-[19px]">{e.name}</span>
                <span lang="ar" dir="rtl" className="font-arabic text-[14px] text-gold">
                  {e.arabicName}
                </span>
              </summary>
              <dl className="divide-y hairline-grey border-t hairline">
                {COMPARISON_ROWS.map((row) => (
                  <div key={row.label} className="px-4 py-3">
                    <dt className="text-[9.5px] tracking-[0.18em] uppercase text-grey">{row.label}</dt>
                    <dd className="mt-1 text-[13px] leading-relaxed text-charcoal/85">{row.values[i]}</dd>
                  </div>
                ))}
              </dl>
            </details>
          ))}
        </div>
      </div>

      <div className="mt-6 md:mt-8">
        <p className="text-[12px] text-grey italic">
          Land areas are approximate gazetteer figures. Market-depth descriptors are qualitative
          research classifications, not benchmarks.
        </p>
        <div className="mt-6 md:mt-8 flex flex-wrap gap-3 md:gap-4">
          <RouteCta label="Land intelligence" route={ROUTES.land} variant="outline" />
          <RouteCta label="Commercial capital markets" route={ROUTES.capitalMarkets} variant="quiet" />
        </div>
      </div>
    </div>
  );
}
