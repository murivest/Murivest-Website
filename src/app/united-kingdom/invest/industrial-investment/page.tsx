import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/invest/industrial-investment';
const PAGE_NAME = 'Industrial Investment in the United Kingdom';

export const metadata: Metadata = {
  title: 'Industrial Investment in the United Kingdom | Murivest',
  description: 'Industrial and logistics investment in the United Kingdom — income structures, lease terms, specification, covenant and exits, explained for investors.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/invest/industrial-investment' },
  openGraph: {
    title: 'Industrial Investment in the United Kingdom | Murivest',
    description: 'Industrial and logistics investment in the United Kingdom — income structures, lease terms, specification, covenant and exits, explained for investors.',
    url: 'https://murivest.com/united-kingdom/invest/industrial-investment',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Industrial Investment in the United Kingdom | Murivest',
    description: 'Industrial and logistics investment in the United Kingdom — income structures, lease terms, specification, covenant and exits, explained for investors.',
  },
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', name: 'Murivest Group Ltd', url: SITE_URL, slogan: 'Principal Intelligence in Institutional Real Estate' },
    { '@type': 'WebPage', name: PAGE_NAME, url: `${SITE_URL}${PAGE_PATH}` },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'United Kingdom', item: `${SITE_URL}/united-kingdom` },
      { '@type': 'ListItem', position: 3, name: 'Invest', item: `${SITE_URL}/united-kingdom/invest` },
      { '@type': 'ListItem', position: 4, name: PAGE_NAME, item: `${SITE_URL}${PAGE_PATH}` },
    ] },
  ],
};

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

const LINK_LIGHT =
  'text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]';
const LINK_DARK =
  'text-[#C9A87C] underline decoration-[#C9A87C]/50 underline-offset-4 transition-colors hover:text-[#F8F7F4]';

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

/* ─── PAGE CONTENT ────────────────────────────────────────────── */
const RAIL = [
  {
    title: 'Specification-led',
    desc: 'Clear internal height, floor loading, power supply, yard depth, door configuration and access are what occupiers buy, and the rent a building commands follows its ability to serve a modern operation.',
  },
  {
    title: 'Estimates labelled',
    desc: 'A target rent, achievable only on re-letting, is never presented as contracted rent.',
  },
  {
    title: 'Mandate-only engagement',
    desc: 'Engagements are mandate-only and subject to KYC and AML verification, and Murivest does not pool capital or operate collective investment schemes.',
  },
];

const RELATED: { title: string; desc: string; href: string }[] = [
  {
    title: 'Commercial property',
    desc: 'The commercial investment class as a whole — income, leases, covenant and exits.',
    href: '/united-kingdom/invest/commercial-property',
  },
  {
    title: 'Office investment',
    desc: 'Office assets as income investments — specification, covenant and obsolescence.',
    href: '/united-kingdom/invest/office-investment',
  },
  {
    title: 'Retail investment',
    desc: 'High street, shopping centre and retail park income and the trade behind the rent.',
    href: '/united-kingdom/invest/retail-investment',
  },
  {
    title: 'Industrial and logistics sector',
    desc: 'The industrial building types of the United Kingdom portfolio, described in detail.',
    href: '/united-kingdom/sectors/industrial-logistics',
  },
  {
    title: 'Warehousing sector',
    desc: 'Logistics and distribution buildings — loading, storage and yard geometry.',
    href: '/united-kingdom/sectors/warehousing',
  },
  {
    title: 'Renting warehouses',
    desc: 'The occupier’s side of the logistics market — requirements and specifications.',
    href: '/united-kingdom/rent/warehouses',
  },
  {
    title: 'Off-market',
    desc: 'Discreet introductions under owner authorisation, with disclosure controls explained.',
    href: '/united-kingdom/invest/off-market',
  },
  {
    title: 'Investment property listings',
    desc: 'The live record of investment properties from the managed dataset.',
    href: '/united-kingdom/listings/investment-properties',
  },
];

export default function IndustrialInvestmentPage() {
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
                href="/united-kingdom/invest"
                className="transition-colors duration-300 hover:text-[#C9A87C]"
              >
                Invest
              </Link>
              <span aria-hidden="true" className="h-px w-5 bg-white/25" />
              <span className="text-white/80">Industrial investment</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>Industrial investment</Eyebrow>
              <h1 className={H1}>Industrial Investment in the United Kingdom</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Industrial investment is the acquisition of working buildings — manufacturing facilities, trade units, multi-let industrial estates and warehousing occupied by logistics operators — for the rent their occupiers pay. In this class the specification of the building decides what it can let for, the lease decides how long the income runs, and the covenant decides how much of the rent is safe to underwrite. This page explains how industrial and logistics assets are analysed as investments in the United Kingdom, with the risks stated openly.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link href="/united-kingdom/acquisition-mandate" className={BTN_ON_DARK}>
                  Discuss an acquisition mandate
                </Link>
                <Link href="/united-kingdom/sectors/industrial-logistics" className={BTN_GHOST_DARK}>
                  Explore the industrial sector
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            THE STOCK (manifesto)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>The stock</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>
              An industrial rent is earned by the building: what the specification
              serves, the lease contracts, and the{' '}
              <em className="italic text-[#C9A87C]">covenant</em> underwrites.
            </h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#F8F7F4] md:text-2xl`}>
                  The asset class and its characteristics
                </h3>
                <h4 className="mt-8 text-[11px] font-medium uppercase tracking-[0.25em] text-[#C9A87C]">
                  Asset class
                </h4>
                <p className="tnr mt-4 text-[14px] leading-[1.95] text-white/75">
                  Industrial and logistics property in the United Kingdom covers several families of working stock: manufacturing facilities built around process; trade and light-industrial units, often let in multiples on estates; and warehousing and distribution buildings, from regional sheds to large logistics facilities. The{' '}
                  <Link href="/united-kingdom/sectors/industrial-logistics" className={LINK_DARK}>industrial and logistics sector page</Link>{' '}
                  and the{' '}
                  <Link href="/united-kingdom/sectors/warehousing" className={LINK_DARK}>warehousing sector page</Link>{' '}
                  describe the building types in detail. What unites them as an investment class is that the building exists to serve an operation, and its value follows the specification that the operation needs.
                </p>
                <h4 className="mt-10 text-[11px] font-medium uppercase tracking-[0.25em] text-[#C9A87C]">
                  Investment characteristics
                </h4>
                <p className="tnr mt-4 text-[14px] leading-[1.95] text-white/75">
                  Industrial investments are specification-led. Clear internal height, floor loading, power supply, yard depth, door configuration and access are what occupiers buy, and the rent a building commands follows its ability to serve a modern operation. Compared with offices and retail, lease patterns in the class tend to run shorter with more frequent breaks, which trades income certainty for reversion opportunity — the prospect of re-letting at the market level, which carries its own estimate and its own risk. The occupier base for well-specified space is broad, and a multi-let estate can spread its income across many small covenants at once.
                </p>
                <p className="tnr mt-6 text-[14px] leading-[1.95] text-white/75">
                  For many investors the aspiration is income with a working engine behind it: rent paid by businesses that need the building to operate, in assets whose specification keeps them lettable without constant reinvention. That aspiration depends on the specification being read as carefully as the lease.
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {RAIL.map((pr) => (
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

        {/* ═════════════════════════════════════════════════════════
            INCOME STRUCTURES AND LEASE FRAMEWORKS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Structure</Eyebrow>
              <h2 className={H2}>Income structures and lease frameworks</h2>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Income structures
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  The income of an industrial asset begins with the rent passing under each lease. Around it sit the structures that shape what the investor keeps: rent reviews; service charges on estates, recovering the cost of common parts across the tenants; and the incentives granted at lettings, which shape the early years of income. In a multi-let estate the income is the sum of many small leases, each with its own term and review pattern; in a single-let warehouse it is one rent under one lease, and the analysis reads it accordingly. A target rent, achievable only on re-letting, is never presented as contracted rent.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Lease structures
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Industrial leases set the term, the review pattern, the breaks and the repairing allocation. Terms in the class are frequently shorter than in offices or retail, and break rights appear more often; a full repairing lease is common, with the tenant carrying the fabric of the building. The shorter pattern gives the landlord more opportunities to reset the rent — and the occupier more opportunities to leave — and both sides of that trade are priced in the analysis. The legal framework differs by jurisdiction.
                </p>
                <p>
                  Which jurisdiction: England, Wales, Scotland and Northern Ireland each carry their own property law, lease regime and transaction tax. What follows is general; the jurisdiction-specific points of any particular asset are confirmed during transaction work rather than assumed on this page.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            YIELD ANALYSIS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Analysis</Eyebrow>
              <h2 className={H2}>Yield analysis</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Industrial yields express the relationship between the rent and the price, and in this class they are read against two variables above all: the unexpired term and the covenant behind it. Gross and net are shown separately and always — a gross yield is read before transaction costs, a net yield after them — and only the net figure begins to describe what an investor keeps. A yield on a short lease with a break is a different proposition from the same number on a long lease without one, and the analysis states which is which rather than averaging them into a headline.
                </p>
                <p>
                  The assumptions that travel with an industrial yield include the purchaser’s costs, which differ by jurisdiction; the reversion assumptions — what the building is assumed to let for, and when, if a lease ends or a break is exercised; the voids the figure assumes or ignores; the costs recovered through service charges and those not recovered; the capital works the building and its yard will need; and the financing structure where there is one. No yield is guaranteed — it describes a position at a moment, not an outcome. Views on price and yield are views, not formal valuations; where a formal valuation is required it is obtained and stated explicitly with its basis, purpose and limitations.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            COVENANT, OCCUPANCY AND CAPITAL EXPENDITURE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>The rent</Eyebrow>
              <h2 className={H2}>Tenant covenant, occupancy and capital expenditure</h2>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Tenant covenant
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Covenant in industrial property ranges widely, from large corporate occupiers to small trade tenants, and the analysis reads each occupier on evidence: its financial standing, its stake in the premises, the supports the lease provides — rent deposits, sureties — and how central the building is to the operation it houses. On a multi-let estate the covenant question is one of spread rather than depth: many small covenants with staggered terms behave differently from one large one, and the analysis prices the difference rather than assuming either is safer.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Occupancy
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Occupancy describes how much of the asset is producing income today. On an estate it is read unit by unit — the proportion let, the expiries and breaks ahead, and the cost a vacant unit carries while it waits for an occupier. In a single-let building it is one occupancy against one lease, with the concentration that implies. Industrial voids are rarely passive: vacant units may need works before they can let, and a vacancy on an estate affects the character of the whole. Both the income of occupancy and the cost of its absence enter the analysis.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Capital expenditure
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Industrial buildings carry a physical programme: roofs and cladding, yard surfacing and drainage, power supply, doors and plant. A full repairing lease pushes much of this to the tenant for the term, but the building returns to the landlord at lease end, and the dilapidations and works of that return are part of the investment’s arithmetic. Older stock carries the heavier programme, and works between lettings — whether to keep a unit lettable or to lift it to the current specification — are priced as capital expenditure, stated separately from income.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VALUATION AND EXIT
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Entry and exit</Eyebrow>
              <h2 className={H2}>Valuation and exit considerations</h2>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Valuation considerations
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Industrial assets are assessed against the income they produce and the evidence of comparable transactions — other buildings of similar specification, location and lease profile. In this class the comparable must match on specification, because clear height, power and yard geometry separate buildings that look alike from the road; location enters through access rather than address alone. The analysis at Murivest Group Ltd treats valuation as a view built on stated assumptions; where a client requires a formal valuation it is obtained and stated explicitly with its basis, purpose and limitations, and views on price and yield are never offered as a substitute. Where an urban site may carry value in an alternative use, that potential is noted and priced as a separate, conditional estimate — never folded silently into the income valuation.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Exit considerations
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  The exit is planned at the entry. Future buyers will read the lease schedule, the covenant, the specification and the works completed, and price the asset against the stock then competing for occupiers. Small trade units and estates trade across a broad buyer pool; larger logistics buildings concentrate the exit in fewer hands, and their liquidity reflects it. Expiries and breaks falling inside the exit window, deferred works and ageing specification discount an outcome; a staggered lease schedule and a maintained building support one. Exit liquidity is treated as a criterion of the acquisition, not an afterthought of the disposal.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            RISKS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Risks</Eyebrow>
              <h2 className={H2}>Risks and considerations</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  The risks of industrial investment are concrete. Smaller occupiers fail more often than large ones, and on a multi-let estate the income is a chain of such businesses; a building may stand vacant between occupiers, and vacant industrial space often needs works before it can let. Rents can fall at review or re-letting; a break exercised at the wrong moment converts a full building into an empty one at a stroke; and a lease expiry concentrates several exposures into one date. Overpaying — for a specification the market will not pay for twice — is a risk of the entry.
                </p>
                <p>
                  The physical risks sit alongside the financial ones. Obsolescence follows specification: a building that cannot serve a modern operation loses its occupier base whatever its location; the capital programme — roofs, yards, power — arrives on its own schedule; and some assets carry environmental and compliance questions that diligence must answer before, not after, exchange. Illiquidity at exit and refinancing risk where the acquisition is levered complete the picture, since leverage magnifies losses as readily as gains. Fiscal and regulatory frameworks move over a hold and differ across England, Wales, Scotland and Northern Ireland.
                </p>
                <p>
                  None of these risks is eliminated by selection; they are weighed, priced and documented. No income level or yield is guaranteed, and figures presented on this site are estimates with their assumptions attached, not promises of performance.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            AVAILABILITY
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Availability</Eyebrow>
              <h2 className={H2}>Relevant investment opportunities</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Industrial and logistics investment properties are published from Murivest Group Ltd’s managed dataset as instructions and authorisations permit. The live record of investment stock is on the{' '}
                  <Link href="/united-kingdom/listings/investment-properties" className={LINK_LIGHT}>investment properties</Link>{' '}
                  listings page, with sector context on the{' '}
                  <Link href="/united-kingdom/sectors/industrial-logistics" className={LINK_LIGHT}>industrial and logistics</Link>{' '}
                  and{' '}
                  <Link href="/united-kingdom/sectors/warehousing" className={LINK_LIGHT}>warehousing</Link>{' '}
                  sector pages. The{' '}
                  <Link href="/united-kingdom/locations" className={LINK_LIGHT}>locations pages</Link>{' '}
                  set out the cities, towns and districts published.
                </p>
                <p>
                  Some industrial engagements never reach the open record. Where an owner authorises a discrete introduction, qualifying mandate clients are introduced directly; the{' '}
                  <Link href="/united-kingdom/invest/off-market" className={LINK_LIGHT}>off-market</Link>{' '}
                  page explains the disclosure controls that govern this. Engagements are mandate-only and subject to KYC and AML verification, and Murivest does not pool capital or operate collective investment schemes.
                </p>
                <p>
                  Where nothing published fits a requirement, the requirement itself becomes the search — registered through the{' '}
                  <Link href="/united-kingdom/acquisition-mandate" className={LINK_LIGHT}>acquisition mandate</Link>{' '}
                  and worked against the market as instructed.
                </p>
              </div>
            </div>

            <div className="mt-14 max-w-2xl border-l-2 border-[#8B7355] bg-white p-8 lg:p-10">
              <Link
                href="/united-kingdom/listings/investment-properties"
                className={`inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#8B7355] transition-colors duration-300 hover:text-[#2C2C2C] ${FOCUS}`}
              >
                <span>View investment property listings</span>
                <span aria-hidden="true" className="h-[1px] w-6 bg-current" />
              </Link>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            RELATED PAGES (numbered index)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Related</Eyebrow>
              <h2 className={H2}>Related pages</h2>
            </div>

            <div className="mt-16">
              {RELATED.map((r, i) => (
                <IndexRow
                  key={r.href}
                  n={i + 1}
                  title={r.title}
                  desc={r.desc}
                  href={r.href}
                  last={i === RELATED.length - 1}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            CLOSING — slogan, desk routes, compliance.
        ═══════════════════════════════════════════════════════════ */}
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
