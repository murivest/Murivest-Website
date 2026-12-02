import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/invest/office-investment';
const PAGE_NAME = 'Office Investment in the United Kingdom';

export const metadata: Metadata = {
  title: 'Office Investment in the United Kingdom | Murivest',
  description: 'Office investment in the United Kingdom — income characteristics, tenant covenant, specification, lease events and exit considerations, explained for investors.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/invest/office-investment' },
  openGraph: {
    title: 'Office Investment in the United Kingdom | Murivest',
    description: 'Office investment in the United Kingdom — income characteristics, tenant covenant, specification, lease events and exit considerations, explained for investors.',
    url: 'https://murivest.com/united-kingdom/invest/office-investment',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Office Investment in the United Kingdom | Murivest',
    description: 'Office investment in the United Kingdom — income characteristics, tenant covenant, specification, lease events and exit considerations, explained for investors.',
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
    title: 'Legible income',
    desc: 'The rent is set by lease, so the income is legible; the value, however, moves with the building’s standing against newer stock.',
  },
  {
    title: 'Estimates labelled',
    desc: 'Where an income figure is a target — a rent the building could achieve on re-letting — it is labelled as a target and never presented as contracted rent.',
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
    title: 'Retail investment',
    desc: 'High street, shopping centre and retail park income and the trade behind the rent.',
    href: '/united-kingdom/invest/retail-investment',
  },
  {
    title: 'Industrial investment',
    desc: 'Industrial and logistics stock — specification, estates and lease patterns.',
    href: '/united-kingdom/invest/industrial-investment',
  },
  {
    title: 'Offices sector',
    desc: 'The office building types of the United Kingdom portfolio, described in detail.',
    href: '/united-kingdom/sectors/offices',
  },
  {
    title: 'Renting offices',
    desc: 'The occupier’s side of the office market — requirements, leases and fit-out.',
    href: '/united-kingdom/rent/offices',
  },
  {
    title: 'Off-market',
    desc: 'Discreet introductions under owner authorisation, with disclosure controls explained.',
    href: '/united-kingdom/invest/off-market',
  },
  {
    title: 'Locations',
    desc: 'Cities and districts published by Murivest Group Ltd across the United Kingdom.',
    href: '/united-kingdom/locations',
  },
  {
    title: 'Investment property listings',
    desc: 'The live record of investment properties from the managed dataset.',
    href: '/united-kingdom/listings/investment-properties',
  },
];

export default function OfficeInvestmentPage() {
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
              <span className="text-white/80">Office investment</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>Office investment</Eyebrow>
              <h1 className={H1}>Office Investment in the United Kingdom</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Office investment is the acquisition of buildings let to business occupiers for the rent their leases produce. In the United Kingdom the stock ranges from city-centre towers to business parks and suburban professional buildings, and the income it produces is contractual, long and legible — provided the lease, the covenant and the specification are read before the price. This page sets out how office assets are analysed as investments, from income structures to exit, with the risks stated openly.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link href="/united-kingdom/acquisition-mandate" className={BTN_ON_DARK}>
                  Discuss an acquisition mandate
                </Link>
                <Link href="/united-kingdom/sectors/offices" className={BTN_GHOST_DARK}>
                  Explore the office sector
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
              In offices, the specification is the covenant’s partner: the rent is only
              as durable as the <em className="italic text-[#C9A87C]">building</em>{' '}
              behind it.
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
                  Offices are buildings occupied by businesses to work from, and the United Kingdom stock divides by setting and quality rather than by a single national label: city-centre buildings, campus and business-park stock, and suburban professional premises each behave differently as investments. Within any market, buildings are described by their specification — floorplates, floor-to-ceiling heights, lifts, connectivity and amenity — and quality tiers such as Grade A and Grade B are shorthand for that specification, not a regulated standard. The{' '}
                  <Link href="/united-kingdom/sectors/offices" className={LINK_DARK}>offices sector page</Link>{' '}
                  describes the building types in detail.
                </p>
                <h4 className="mt-10 text-[11px] font-medium uppercase tracking-[0.25em] text-[#C9A87C]">
                  Investment characteristics
                </h4>
                <p className="tnr mt-4 text-[14px] leading-[1.95] text-white/75">
                  As investments, offices combine contractual income with a specification-sensitive asset. The rent is set by lease, so the income is legible; the value, however, moves with the building’s standing against newer stock, because occupiers competing for staff and clients prefer the better environment. A multi-let building spreads its covenant across several occupiers and several lease events; a single-let building concentrates both. For many investors the aspiration is an asset that pays a documented rent through a long hold and remains lettable at the end of it — an outcome the specification, as much as the lease, decides.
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
                  The income of an office investment begins with the rent passing under each lease, payable on the schedule the lease defines. Around it sit the adjustments that determine what the investor keeps: rent reviews that reset the rent during the term; service charges that recover the running costs of the building, which in offices are substantial — plant, cleaning, security, management; and the incentives granted at lettings, such as rent-free periods or fitting-out contributions, which shape the income of the early years. Where an income figure is a target — a rent the building could achieve on re-letting — it is labelled as a target and never presented as contracted rent.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Lease structures
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Office leases set the term, the review pattern, the break rights and the repairing allocation, and these four points are the operating manual of the investment. A lease with a break can end early, which is flexibility for the occupier and uncertainty for the income; a full repairing lease keeps the building’s fabric with the tenant, while lighter covenants leave it with the landlord. Terms and review mechanics differ in detail across the market, and the legal framework differs by jurisdiction.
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
                  Office yields express the relationship between the rent an asset produces and the price asked for it, and they are read with their assumptions attached rather than alone. Gross and net are shown separately and always: a gross yield is read before transaction costs, a net yield after them, and the difference between the two is not decoration — it is the part of the return that costs consume. In offices, the quality of the income matters as much as its size: a yield supported by a long lease and a strong covenant carries different risk from the same number supported by a short term and a thin one.
                </p>
                <p>
                  The assumptions that travel with an office yield include the purchaser’s costs, which differ by jurisdiction; the void the figure assumes or ignores; the service charges recovered and the costs not recovered; the capital works the building will need during the hold, which in offices can be significant where specification is ageing; and the financing structure where there is one. A yield quoted without these assumptions explains nothing, and no yield is guaranteed — it describes a position at a moment, not an outcome. Views on price and yield are views, not formal valuations; where a formal valuation is required it is obtained and stated explicitly with its basis, purpose and limitations.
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
                  Covenant is the strength of the occupier that owes the rent, read through its financial standing, its stake in the premises and the record of its occupation. In offices the industry behind the covenant matters as much as its size: an occupier whose own trade is durable supports the income differently from one whose trade is volatile. Where a lease is supported by a rent deposit or a third-party surety, those supports are read alongside the covenant they underwrite. Covenant is assessed on evidence gathered during due diligence, not on the familiarity of a name.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Occupancy
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Occupancy in an office building describes how much space is producing income today and when the leases behind it end. A multi-let building reports occupancy floor by floor, with a spread of expiries that staggers the risk; a single-let building reports one occupancy against one lease expiry, and the analysis prices that concentration honestly. Vacant floors carry costs of their own — running costs the landlord cannot recover, and the expenditure of keeping the space lettable. Both sides of occupancy, the income and the cost, enter the analysis.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Capital expenditure
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Offices spend money on themselves continuously. Planned works — plant replacement, common parts, the refit of floors between lettings — can be scheduled and priced; reactive works cannot. Buildings with ageing specification carry the heavier programme, because the works are not only repairs but the effort of remaining lettable against newer stock, including compliance works as standards move. Capital expenditure is stated separately from income, because a return that blends the two flatters the asset.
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
                  Office assets are assessed against the income they produce and the evidence of comparable transactions — what similar buildings, with similar leases and covenants, have achieved. In offices the comparable has to match on specification as well as location, because the market prices the building’s standing, not only its rent. The analysis at Murivest Group Ltd treats valuation as a view built on stated assumptions; where a client requires a formal valuation it is obtained and stated explicitly with its basis, purpose and limitations, and views on price and yield are never offered as a substitute for one.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Exit considerations
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  The exit is planned at the entry. The future buyer of an office building will read the unexpired terms, the covenants, the review pattern and the specification, and will price what those documents say against the stock then competing for occupiers. Expiries falling inside the exit window, deferred works and a specification slipping behind the market all discount an exit; a staggered lease schedule and a completed works programme support one. Liquidity varies by lot size, town and jurisdiction, and exit liquidity is treated as a criterion of the acquisition rather than an afterthought of the disposal.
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
                  The risks of office investment are specific and worth naming plainly. Tenant default stops the income; vacancy between occupiers carries costs while producing none; rents can fall at review or re-letting, and a lease expiry concentrates several exposures into one date. Overpaying is a risk of the entry, and offices punish it more visibly than many classes, because the price of a building is closely tied to its specification — an asset bought on momentum can be repriced the day the market distinguishes it from better stock.
                </p>
                <p>
                  Obsolescence is the office risk that deserves its own sentence. Buildings age against newer competitors, and standards of amenity, technology and compliance move; a building that stops competing for occupiers stops commanding its rent, whatever the lease says for the moment. Beyond it sit the capital and financing exposures: unexpected expenditure, illiquidity at exit, and refinancing risk where the acquisition is levered — leverage magnifies losses as readily as gains. Fiscal and regulatory frameworks move over a hold and differ across England, Wales, Scotland and Northern Ireland.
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
                  Office investment properties are published from Murivest Group Ltd’s managed dataset as instructions and authorisations permit. The live record of investment stock is on the{' '}
                  <Link href="/united-kingdom/listings/investment-properties" className={LINK_LIGHT}>investment properties</Link>{' '}
                  listings page, and the{' '}
                  <Link href="/united-kingdom/sectors/offices" className={LINK_LIGHT}>offices sector page</Link>{' '}
                  carries the building types, specification and market context in detail. The{' '}
                  <Link href="/united-kingdom/locations" className={LINK_LIGHT}>locations pages</Link>{' '}
                  set out the cities and districts published.
                </p>
                <p>
                  Some office engagements never reach the open record. Where an owner authorises a discrete introduction, qualifying mandate clients are introduced directly; the{' '}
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
