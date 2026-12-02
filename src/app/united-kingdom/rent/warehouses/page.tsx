import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/rent/warehouses';
const PAGE_NAME = 'Warehouses to let in the United Kingdom';

export const metadata: Metadata = {
  title: 'Warehouses To Let in the United Kingdom | Murivest',
  description: 'Warehouses to let across the United Kingdom: logistics and distribution facilities, storage premises, loading and eaves considerations, yard space and transport connectivity.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/rent/warehouses' },
  openGraph: {
    title: 'Warehouses To Let in the United Kingdom | Murivest',
    description: 'Warehouses to let across the United Kingdom: logistics and distribution facilities, storage premises, loading and eaves considerations, yard space and transport connectivity.',
    url: 'https://murivest.com/united-kingdom/rent/warehouses',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Warehouses To Let in the United Kingdom | Murivest',
    description: 'Warehouses to let across the United Kingdom: logistics and distribution facilities, storage premises, loading and eaves considerations, yard space and transport connectivity.',
  },
};

const FAQS = [
  {
    q: 'What specification details decide a warehouse requirement?',
    a: 'The details that decide the requirement are the operational ones: clear internal height, floor loading, the ratio of yard depth to building footprint, dock and level door provision, power capacity and office content. Two buildings of identical floor area can serve entirely different operations because of these dimensions, which is why the brief captures them before locations are shortlisted.',
  },
  {
    q: 'How do distribution and storage requirements differ?',
    a: 'A distribution operation is built around throughput — rapid vehicle turnaround, generous parking and circulation, and high doors relative to footprint — while a storage use is built around capacity, and tolerates slower access in exchange for cost. The same building rarely serves both optimally, so the first task of a search is to be honest about which operation the business is actually running.',
  },
  {
    q: 'What should be checked before committing to a lease?',
    a: 'Permitted use under planning, the repairing and insuring obligations, service charge arrangements, power capacity confirmed with the network operator, and any condition issues that will become the tenant\u2019s responsibility. Each of these is verified during due diligence rather than assumed from particulars, and the lease should be reviewed by the occupier\u2019s own solicitor.',
  },
];

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', name: 'Murivest Group Ltd', url: SITE_URL, slogan: 'Principal Intelligence in Institutional Real Estate' },
    { '@type': 'WebPage', name: PAGE_NAME, url: `${SITE_URL}${PAGE_PATH}` },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'United Kingdom', item: `${SITE_URL}/united-kingdom` },
      { '@type': 'ListItem', position: 3, name: 'Rent', item: `${SITE_URL}/united-kingdom/rent` },
      { '@type': 'ListItem', position: 4, name: PAGE_NAME, item: `${SITE_URL}${PAGE_PATH}` },
    ] },
    { '@type': 'FAQPage', mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ],
};
const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const STYLE_BLOCK = `
  :root {
    --charcoal: #2C2C2C;
    --ivory: #F8F7F4;
    --brass: #8B7355;
    --grey: #5A5A5A;
    --hairline: #E5E2DC;
    --white: #FFFFFF;
  }
  .m-charcoal { color: var(--charcoal); }
  .bg-[#0B3D2E] { background-color: var(--charcoal); }
  .m-brass { color: var(--brass); }
  .m-brass-bg { background-color: var(--brass); }
  .m-ivory { color: var(--ivory); }
  .m-ivory-bg { background-color: var(--ivory); }
  .m-cream-dark-bg { background-color: #F5F4F0; }
  .m-grey { color: var(--grey); }
  .m-hairline { border-color: var(--hairline); }
  .font-serif {
    font-family: 'Playfair Display', 'Cormorant Garamond', 'Libre Baskerville', Georgia, 'Times New Roman', serif;
  }
  .font-sans {
    font-family: 'Montserrat', 'Inter', 'Helvetica Neue', Arial, sans-serif;
  }

  .eyebrow {
    font-family: 'Montserrat', 'Inter', 'Helvetica Neue', Arial, sans-serif;
    font-size: 0.75rem;
    font-weight: 500;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--brass);
    margin-bottom: 1rem;
    display: block;
  }

  .hover-lift {
    transition: box-shadow 0.4s ease, transform 0.4s ease, border-color 0.4s ease;
  }
  .hover-lift:hover {
    box-shadow: 0 16px 48px rgba(44, 44, 44, 0.06);
    transform: translateY(-3px);
    border-color: var(--brass);
  }

  .market-cell {
    transition: background-color 0.3s ease;
  }
  .market-cell:hover {
    background-color: rgba(255, 255, 255, 0.04);
  }

  .investor-cell {
    transition: background-color 0.3s ease, border-color 0.3s ease;
  }
  .investor-cell:hover {
    background-color: rgba(248, 247, 244, 0.04);
    border-color: rgba(139, 115, 85, 0.4);
  }

  .link-hover {
    transition: color 0.3s ease;
  }
  .link-hover:hover {
    color: var(--brass);
  }

  .footer-link {
    color: rgba(248, 247, 244, 0.6);
    transition: color 0.3s ease;
    text-decoration: none;
    font-size: 0.8rem;
  }
  .footer-link:hover {
    color: var(--ivory);
  }

  .leadership-card {
    transition: transform 0.4s ease, box-shadow 0.4s ease, border-color 0.4s ease;
  }
  .leadership-card:hover {
    transform: translateY(-3px);
    box-shadow: 0 16px 48px rgba(44, 44, 44, 0.06);
    border-color: var(--brass);
  }
`;

const FONT_CSS = `
@font-face {
  font-family: 'The Seasons';
  src: url('/fonts/TheSeasons-Regular.woff2') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'The Seasons';
  src: url('/fonts/TheSeasons-Italic.woff2') format('woff2');
  font-weight: 400;
  font-style: italic;
  font-display: swap;
}
@font-face {
  font-family: 'The Seasons';
  src: url('/fonts/TheSeasons-Bold.woff2') format('woff2');
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}
.seasons { font-family: 'The Seasons', Georgia, 'Times New Roman', serif; }
.tnr { font-family: 'Times New Roman', Times, Georgia, serif; }
`;

const HERO_CSS = `
@keyframes mrFadeUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
.hero-reveal { animation: mrFadeUp .9s cubic-bezier(.25,.1,.25,1) .05s both; }
.hero-reveal-delayed { animation: mrFadeUp .9s cubic-bezier(.25,.1,.25,1) .3s both; }
@keyframes mrCue { 0%, 100% { opacity: .35; transform: scaleY(.45); } 50% { opacity: 1; transform: scaleY(1); } }
.mr-cue { animation: mrCue 2.6s ease-in-out infinite; transform-origin: top; }
@media (prefers-reduced-motion: reduce) {
  .hero-reveal, .hero-reveal-delayed, .mr-cue { animation: none; }
}
details > summary::-webkit-details-marker { display: none; }
`;

/* ─── SHARED STYLES ───────────────────────────────────────────── */
const SEASONS = 'seasons';

const SECTION_PAD = 'mx-auto max-w-[1400px] px-6 md:px-12 lg:px-16';
const H2 = `${SEASONS} text-3xl md:text-4xl lg:text-[2.75rem] text-[#2C2C2C] leading-[1.15] tracking-[0.005em]`;
const H2_DARK = `${SEASONS} text-3xl md:text-4xl lg:text-[2.75rem] text-[#F8F7F4] leading-[1.15] tracking-[0.005em]`;
const BODY = 'tnr text-[14px] leading-[1.9] text-[#5A5A5A]';
const H1 = `${SEASONS} text-[2.1rem] leading-[1.12] tracking-[0.005em] text-[#F8F7F4] md:text-5xl lg:text-[3.4rem]`;
const FOCUS =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B7355] focus-visible:ring-offset-2';

const BTN_ON_DARK = `inline-flex items-center justify-center px-8 py-4 bg-[#F8F7F4] text-[#0B3D2E] text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#C9A87C] hover:text-[#17251D] transition-colors duration-500 ${FOCUS}`;
const BTN_GHOST_DARK = `inline-flex items-center justify-center px-8 py-4 border border-white/40 text-[#F8F7F4] text-[11px] tracking-[0.2em] uppercase font-medium hover:border-[#C9A87C] hover:text-[#C9A87C] transition-colors duration-500 ${FOCUS}`;
const BTN_PRIMARY = `inline-flex items-center justify-center px-8 py-4 bg-[#0B3D2E] text-[#F8F7F4] text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#8B7355] transition-colors duration-500 shrink-0 ${FOCUS}`;

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span
        className={`w-8 h-[1px] ${light ? 'bg-[#C9A87C]' : 'bg-[#8B7355]'}`}
        aria-hidden="true"
      />
      <p
        className={`text-[10px] tracking-[0.35em] uppercase font-medium ${
          light ? 'text-[#C9A87C]' : 'text-[#8B7355]'
        }`}
      >
        {children}
      </p>
    </div>
  );
}

function KVTable({ rows, className = '' }: { rows: { k: string; v: string }[]; className?: string }) {
  return (
    <div className={`border-b border-[#E5E2DC] ${className}`}>
      {rows.map((r) => (
        <div
          key={r.k}
          className="grid grid-cols-1 gap-2 border-t border-[#E5E2DC] py-6 transition-colors duration-300 hover:bg-[#F8F7F4]/60 sm:grid-cols-12 sm:gap-8"
        >
          <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355] sm:col-span-3 lg:col-span-2">
            {r.k}
          </p>
          <p className="tnr text-[13.5px] leading-[1.8] text-[#5A5A5A] sm:col-span-9 lg:col-span-10">
            {r.v}
          </p>
        </div>
      ))}
    </div>
  );
}

function IndexRow({
  n,
  title,
  desc,
  href,
  last = false,
}: {
  n: number;
  title: string;
  desc: string;
  href?: string;
  last?: boolean;
}) {
  const inner = (
    <>
      <p className={`${SEASONS} text-[15px] text-[#8B7355] lg:col-span-1`}>
        {String(n).padStart(2, '0')}
      </p>
      <h3
        className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8B7355] md:text-2xl lg:col-span-4`}
      >
        {title}
      </h3>
      <p className="tnr text-[13.5px] leading-[1.8] text-[#5A5A5A] lg:col-span-5">{desc}</p>
      {href ? (
        <span className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#8B7355] lg:col-span-2 lg:justify-end">
          <span className="hidden lg:inline">Learn More</span>
          <span className="w-6 h-[1px] bg-current transition-all duration-300 group-hover:w-10" />
        </span>
      ) : null}
    </>
  );
  const cls = `group grid grid-cols-1 gap-3 border-t border-[#E5E2DC] py-10 transition-colors duration-300 hover:bg-[#F8F7F4]/60 lg:grid-cols-12 lg:items-baseline lg:gap-8 lg:px-4 ${
    last ? 'border-b' : ''
  } ${FOCUS}`;
  return href ? (
    <Link href={href} className={cls}>{inner}</Link>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

function CellCard({
  tag,
  title,
  desc,
  href,
}: {
  tag: string;
  title: string;
  desc: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className={`group block bg-white p-8 transition-colors duration-500 hover:bg-[#F8F7F4] lg:p-10 ${FOCUS}`}
    >
      <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]">
        {tag}
      </p>
      <h3
        className={`${SEASONS} mt-4 mb-4 text-[1.15rem] leading-[1.3] text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8B7355]`}
      >
        {title}
      </h3>
      <p className="tnr mb-6 text-[13px] leading-[1.8] text-[#5A5A5A]">{desc}</p>
      <span className="group/link inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.2em] text-[#8B7355]/80 transition-colors duration-300 hover:text-[#8B7355]">
        <span>Read More</span>
        <span className="h-[1px] w-4 bg-current transition-all duration-300 group-hover/link:w-8" />
      </span>
    </Link>
  );
}

/* ─── PAGE CONTENT ────────────────────────────────────────────── */

const RELATED_ROUTES = [
  { title: 'Warehousing sector', desc: 'The asset class, its occupiers and its market drivers.', href: '/united-kingdom/sectors/warehousing' },
  { title: 'Industrial & logistics sector', desc: 'The wider industrial and logistics market context.', href: '/united-kingdom/sectors/industrial-logistics' },
  { title: 'Locations', desc: 'City and regional analysis to test a warehouse location properly.', href: '/united-kingdom/locations' },
  { title: 'Commercial property to let', desc: 'Leasing structures, rent reviews, incentives and break clauses.', href: '/united-kingdom/rent/commercial-property' },
  { title: 'Contact', desc: 'Register a warehouse requirement with the desk.', href: '/united-kingdom/contact' },
];

const AVAILABILITY_ROUTES = [
  { title: 'Listings to let', desc: 'Current availability across all letting categories.', href: '/united-kingdom/listings/to-let' },
  { title: 'Industrial property to let', desc: 'Manufacturing, trade and industrial estate premises.', href: '/united-kingdom/rent/industrial' },
];

/* ─── MAIN PAGE ───────────────────────────────────────────────── */

export default function WarehousesToLetPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <style>{STYLE_BLOCK}</style>
      <style>{FONT_CSS}</style>
      <style>{HERO_CSS}</style>

      <main className="m-ivory-bg">
        {/* ═════════════════════════════════════════════════════════
            PAGE HERO
        ═════════════════════════════════════════════════════════ */}
        <section className="relative overflow-hidden bg-[#17251D]">
          <div
            className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/30"
            aria-hidden="true"
          />
          <div className={`${SECTION_PAD} relative py-20 lg:py-28`}>
            <nav
              aria-label="Breadcrumb"
              className={`${jost.className} mb-10 flex flex-wrap items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-white/50`}
            >
              <Link
                href="/united-kingdom"
                className="transition-colors duration-300 hover:text-[#C9A87C]"
              >
                United Kingdom
              </Link>
              <span aria-hidden="true" className="h-px w-5 bg-white/25" />
              <Link
                href="/united-kingdom/rent"
                className="transition-colors duration-300 hover:text-[#C9A87C]"
              >
                Rent
              </Link>
              <span aria-hidden="true" className="h-px w-5 bg-white/25" />
              <span className="text-white/80">Warehouses</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>Occupier — Logistics and Storage</Eyebrow>
              <h1 className={H1}>Warehouses to let in the United Kingdom</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Warehouses to let in the United Kingdom serve operations from regional distribution to long-term storage, and the difference between a good and a poor building is measured in clear height, yard depth and door ratios. This page describes how an occupier brief is built and which specification details decide the search.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                  Register an occupier requirement
                </Link>
                <Link href="/united-kingdom/listings/to-let" className={BTN_GHOST_DARK}>
                  Availability to let
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            I — LOGISTICS FACILITIES (manifesto)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Understanding the subject</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>
              Logistics facilities, judged by how goods <em className="italic text-[#C9A87C]">move</em>
            </h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  A warehouse is judged by how efficiently goods move through it. Logistics facilities are designed around that test: generous clear internal height for racking, deep and well-configured yards for vehicle manoeuvring, dock-level doors for rapid loading, floor loading suited to the intended storage, and office content proportionate to the operation. The best buildings make throughput effortless; the poor ones tax every pallet.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  The aspiration behind most warehouse searches is operational rather than sentimental: reliable fulfilment at a predictable cost, from premises that do not constrain the business as volumes grow. A building that handles the operation of today and the seasonality of the next two years — without constant compromise over circulation or storage density — is worth the diligence it takes to find.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  Because the requirement is operational, the brief comes first. Murivest Group Ltd captures the operational profile before the search begins: throughput patterns, vehicle types and dwell expectations, racking strategy, power demands, staffing levels and the geography the operation serves. Premises are then assessed against that profile rather than against floor area alone.
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {[
                    {
                      title: 'Clear height',
                      desc: 'Generous clear internal height for racking — the single specification that shapes warehouse capacity most directly.',
                    },
                    {
                      title: 'Yard depth',
                      desc: 'Deep, well-configured yards for vehicle manoeuvring, trailer parking and peak-day queueing.',
                    },
                    {
                      title: 'Door ratios',
                      desc: 'Dock-level doors and their arrangement relative to the floor plate determine how many vehicles can be processed at once.',
                    },
                    {
                      title: 'The brief first',
                      desc: 'The operational profile is captured before the search begins; premises are assessed against it rather than against floor area alone.',
                    },
                  ].map((pr) => (
                    <div key={pr.title} className="py-6 first:pt-0 last:pb-0">
                      <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#C9A87C]">
                        {pr.title}
                      </p>
                      <p className="tnr mt-3 text-[13px] leading-[1.85] text-white/60">
                        {pr.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            II — DISTRIBUTION REQUIREMENTS
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Operations</Eyebrow>
              <h2 className={H2}>Distribution requirements</h2>
              <p className={`${BODY} mt-6`}>
                Distribution premises are throughput machines. Their defining characteristics are rapid vehicle turnaround — sufficient doors relative to floor area, well-arranged docks, and yard space that lets vehicles queue, load and leave without conflict — together with the circulation for staff and vehicles on the busiest day of the year, not the average one.
              </p>
              <p className={`${BODY} mt-6`}>
                Location is judged by journey economics rather than geography alone: the trunk routes the fleet actually uses, the labour catchment for shift patterns, and the proximity of the operation to the population it serves. Regional distribution networks balance those forces differently from urban last-mile depots, and the two should be briefed as the distinct requirements they are.
              </p>
              <p className={`${BODY} mt-6`}>
                The lease dimension matters for distribution as much as the specification. Hours of operation, yard rights, lorry parking permissions and any planning constraints on movement all shape the operation, and each is checked in the documentation rather than assumed from the particulars.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            III — STORAGE PREMISES
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Operations</Eyebrow>
              <h2 className={H2}>Storage premises</h2>
              <p className={`${BODY} mt-6`}>
                Storage uses invert the priority: capacity and cost per pallet position matter more than turnaround speed. A storage requirement tolerates slower access and simpler door provision in exchange for lower occupancy cost, provided the building&rsquo;s condition, security and environment are adequate for the goods held — which for some stock classes means damp, temperature and security deserve specific attention.
              </p>
              <p className={`${BODY} mt-6`}>
                Storage requirements also raise compliance questions that the brief should settle early. Permitted use under planning must accommodate the goods and the operation; hazardous or regulated stock classes carry their own obligations; and the building&rsquo;s insurance arrangements must reflect what is actually stored. None of these is difficult to verify, and all of them are cheaper to check than to discover.
              </p>
              <p className={`${BODY} mt-6`}>
                Because storage economics are cost-driven, the comparison across candidate buildings should be built on total occupancy cost — rent, service charge and the works each building would need — rather than on rent alone. A building needing significant works is rarely the cheaper one at year end.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            IV — LOADING
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Specification</Eyebrow>
              <h2 className={H2}>Loading</h2>
              <p className={`${BODY} mt-6`}>
                Loading provision is where a building either serves an operation or constrains it. Dock-level doors allow vehicles to load at floor height, which is the backbone of rapid turnaround; level-access doors serve operations handling goods by other means. The count, spacing and arrangement of doors relative to the floor plate determine how many vehicles can be processed at once, and that arithmetic should be tested against the operation&rsquo;s busiest pattern.
              </p>
              <p className={`${BODY} mt-6`}>
                Internal configuration matters alongside the doors. Column grids affect racking layout; floor flatness and loading affect the storage systems a building can carry; clear height determines stack heights and therefore how much capacity each square foot yields. Cross-dock configurations — doors on opposing elevations — suit flow-through operations, and they are worth identifying explicitly where throughput is the objective.
              </p>
              <p className={`${BODY} mt-6`}>
                Each of these dimensions is recorded on the listing records where the owner has supplied them, and verified on inspection where a requirement is serious. An occupier brief that specifies them in advance saves weeks of wasted inspections.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            V — EAVES HEIGHT, YARD SPACE AND CIRCULATION
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Specification</Eyebrow>
              <h2 className={H2}>Eaves height, yard space and circulation</h2>
              <p className={`${BODY} mt-6`}>
                Clear internal height is the single specification that shapes warehouse capacity most directly: it sets racking heights, and racking height sets how much storage each square foot of floor yields. Two buildings of identical area but different clear height are not equivalent premises, and the comparison should be made on cubic capacity as well as area.
              </p>
              <p className={`${BODY} mt-6`}>
                Yard space is the second decisive dimension. Yard depth governs vehicle manoeuvring, trailer parking and peak-day queueing; yard configuration governs whether vehicles can circulate without cross-conflict; and the surfacing, drainage and lighting of the yard determine whether it works in winter as well as summer. Secure, well-drained yards are operational infrastructure, not surplus tarmac.
              </p>
              <p className={`${BODY} mt-6`}>
                Circulation completes the picture — the paths people and vehicles take from gate to dock to office. Estates where pedestrian and vehicle routes cross, or where visitor parking blocks the loading apron, generate friction that no lease clause repairs. Walking the busiest hypothetical day through each candidate building is the most reliable test Murivest knows.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            VI — TRANSPORT CONNECTIVITY
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Connectivity</Eyebrow>
              <h2 className={H2}>Transport connectivity</h2>
              <p className={`${BODY} mt-6`}>
                A warehouse&rsquo;s location is its connectivity. The routes that matter are the ones the fleet drives: trunk roads and motorway junctions for regional distribution, arterial routes and population proximity for last-mile depots, and port or airport corridors where the supply chain touches them. Journey-time evidence, not distance in miles, is the measure worth recording in the brief.
              </p>
              <p className={`${BODY} mt-6`}>
                Connectivity also has a labour dimension. Shift-based operations need catchments that can staff the pattern, and public transport provision matters for warehouse employment as much as road access matters for vehicles. The location pages for each city examine these characteristics in their regional context, and the transport section of a warehouse brief should draw on them.
              </p>
              <p className={`${BODY} mt-6`}>
                Where power demand, charging or fleet transition features in the operation&rsquo;s plans, connectivity extends to the electricity network and the practicality of upgrades. That conversation should be had with the network operator early, and the answer recorded in the requirement.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            VII — WHAT TO RESOLVE BEFORE COMMITTING
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Risks and considerations</Eyebrow>
              <h2 className={H2}>What to resolve before committing</h2>
              <p className={`${BODY} mt-6`}>
                Warehouse leasing concentrates its risks in specification and documentation, and each is resolvable before commitment rather than after.
              </p>
            </div>

            <KVTable
              className="mt-14"
              rows={[
                { k: 'Specification limits', v: 'Clear height, floor loading, power and door provision cannot be negotiated around after signing. Verify each against the operation&rsquo;s requirements before the lease is drafted.' },
                { k: 'Planning constraints on use', v: 'Permitted use must accommodate the operation, including hours and movements; confirm the position with the local planning authority where any doubt exists.' },
                { k: 'Repairing and service charge exposure', v: 'Full repairing and insuring leases transfer building risk to the tenant, and service charges on large estates can be material. Read the schedule, the service charge history and any cap provisions.' },
                { k: 'Infrastructure dependence', v: 'Power capacity, drainage and yard condition fail quietly and expensively. Confirm capacity with the network operator and inspect the yard in poor weather where possible.' },
                { k: 'Lease inflexibility', v: 'Break conditions, alienation provisions and reinstatement obligations shape exit options. Review the lease with the occupier&rsquo;s own solicitor before heads of terms harden.' },
              ]}
            />
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            STATEMENT — pullquote
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-20 lg:py-28`}>
            <div className="mx-auto max-w-4xl text-center">
              <p className={`${SEASONS} text-2xl italic leading-[1.4] text-[#F8F7F4] md:text-3xl`}>
                A warehouse is judged on the busiest day it must survive, not the average day it will serve.
              </p>
              <p
                className={`${jost.className} mt-6 text-[10px] font-medium uppercase tracking-[0.3em] text-white/50`}
              >
                Murivest Group Ltd — occupier briefs
              </p>
              <div className="mx-auto mt-8 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            VIII — AVAILABLE PROPERTIES
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Availability</Eyebrow>
              <h2 className={H2}>Available properties</h2>
              <p className={`${BODY} mt-6`}>
                Current availability to let is published on the listings pages from Murivest Group Ltd&rsquo;s managed dataset, with specification details shown per record where the owner has supplied them. Requirements of a confidential character are handled directly through the desk, and occupiers are encouraged to register a brief so that suitable premises are surfaced as they become available.
              </p>
            </div>

            <div className="mt-14 grid gap-px border border-[#E5E2DC] bg-[#E5E2DC] sm:grid-cols-2">
              {AVAILABILITY_ROUTES.map((r) => (
                <CellCard key={r.href} tag="Availability" title={r.title} desc={r.desc} href={r.href} />
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            IX — FAQ (details/summary)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-4">
                <Eyebrow>Questions</Eyebrow>
                <h2 className={`${H2} mb-6`}>Frequently asked questions</h2>
              </div>

              <div className="lg:col-span-8">
                {FAQS.map((f) => (
                  <details key={f.q} className="group border-b border-[#E5E2DC] py-6 first:border-t">
                    <summary
                      className={`flex list-none cursor-pointer items-start justify-between gap-4 [&::-webkit-details-marker]:hidden ${FOCUS}`}
                    >
                      <span
                        className={`${SEASONS} text-[17px] leading-snug text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8B7355] md:text-[18px]`}
                      >
                        {f.q}
                      </span>
                      <span
                        aria-hidden="true"
                        className="mt-0.5 text-lg font-light leading-none text-[#8B7355] transition-transform duration-300 group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <p className="tnr mt-4 max-w-2xl text-[14px] leading-[1.85] text-[#5A5A5A]">
                      {f.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            RELATED — numbered hairline index
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Related</Eyebrow>
              <h2 className={H2}>Related pages</h2>
            </div>

            <div className="mt-16">
              {RELATED_ROUTES.map((r, i) => (
                <IndexRow
                  key={r.title}
                  n={i + 1}
                  title={r.title}
                  desc={r.desc}
                  href={r.href}
                  last={i === RELATED_ROUTES.length - 1}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════════
            CLOSING — slogan, desk routes, compliance.
        ═════════════════════════════════════════════════════════════ */}
        <section className="bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-32`}>
            <div className="flex flex-col gap-12 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <Eyebrow light>Murivest Group Ltd — United Kingdom desk</Eyebrow>
                <p
                  className={`${SEASONS} text-3xl italic leading-[1.2] text-[#F8F7F4] md:text-4xl lg:text-[2.75rem]`}
                >
                  Principal Intelligence in Institutional Real Estate.
                </p>
                <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
                <p className="tnr mt-6 max-w-xl text-[14px] leading-[1.9] text-white/70">
                  Engagements open with a stated requirement or asset, followed by a
                  written mandate. Advisory-only: Murivest does not pool capital,
                  operates no collective investment schemes, and verifies every
                  counterparty through KYC/AML before work begins.
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row lg:items-end">
                <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                  Contact the United Kingdom desk
                </Link>
                <Link href="/united-kingdom/listings" className={BTN_GHOST_DARK}>
                  Browse UK listings
                </Link>
              </div>
            </div>

            <div className="mt-16 grid gap-10 border-t border-white/10 pt-12 sm:grid-cols-3">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#C9A87C]">
                  United Kingdom
                </p>
                <ul className="mt-4 space-y-2.5">
                  {[
                    { label: 'About', href: '/united-kingdom/about' },
                    { label: 'Services', href: '/united-kingdom/services' },
                    { label: 'Listings', href: '/united-kingdom/listings' },
                    { label: 'Locations', href: '/united-kingdom/locations' },
                    { label: 'Sectors', href: '/united-kingdom/sectors' },
                    { label: 'Research', href: '/united-kingdom/research' },
                  ].map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="text-[11px] uppercase tracking-[0.2em] text-white/55 transition-colors duration-300 hover:text-[#C9A87C]"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#C9A87C]">
                  Engagement
                </p>
                <ul className="mt-4 space-y-2.5">
                  {[
                    { label: 'Invest', href: '/united-kingdom/invest' },
                    { label: 'Sell', href: '/united-kingdom/sell' },
                    { label: 'Contact', href: '/united-kingdom/contact' },
                    { label: 'Book consultation', href: '/united-kingdom/book-consultation' },
                    { label: 'Frequently asked questions', href: '/united-kingdom/faq' },
                    { label: 'Regulatory disclosures', href: '/united-kingdom/legal/regulatory-disclosures' },
                  ].map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="text-[11px] uppercase tracking-[0.2em] text-white/55 transition-colors duration-300 hover:text-[#C9A87C]"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#C9A87C]">
                  The desk
                </p>
                <p className="tnr mt-4 text-[13px] leading-[1.9] text-white/55">
                  Commercial real estate services across East Africa, the United
                  Kingdom, the United Arab Emirates and international markets.
                </p>
                <p className="mt-4 text-[10px] uppercase tracking-[0.3em] text-white/40">
                  London · United Kingdom
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-white/10 pt-8">
              <p className="tnr max-w-4xl text-[12px] leading-[1.9] text-white/50">
                <strong className="text-white/75">Murivest Group Ltd</strong> provides
                commercial real estate services — brokerage, property and asset
                management, and investment property services — across East Africa, the
                United Kingdom, the United Arab Emirates and international markets.
                Murivest does not pool capital, operate collective investment schemes,
                or offer unlicensed financial products. All engagements are by mandate
                only and subject to KYC/AML verification.
              </p>
              <p className="tnr mt-4 max-w-4xl border-l-2 border-[#C9A87C]/50 pl-4 text-[11px] leading-[1.8] text-white/40">
                Views on price and yield are not formal valuations and must not be
                relied upon as such. Formal advice will be explicitly stated with its
                basis, purpose and limitations.
              </p>
              <p className="mt-6 text-[10px] uppercase tracking-[0.3em] text-white/35">
                Advisory-only engagement · No pooled capital · Written mandate ·
                KYC/AML verified · Not tax, legal or investment advice
              </p>
              <p className="mt-4 text-[10px] uppercase tracking-[0.3em] text-white/35">
                © {new Date().getFullYear()} Murivest Group Ltd. All rights reserved.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
