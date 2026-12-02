import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/invest/residential-investment';
const PAGE_NAME = 'Residential Investment in the United Kingdom';

export const metadata: Metadata = {
  title: 'Residential Investment in the United Kingdom | Murivest',
  description: 'Residential investment and buy-to-let in the United Kingdom — yields, voids, regulatory change and financing considerations, presented by Murivest Group Ltd.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/invest/residential-investment' },
  openGraph: {
    title: 'Residential Investment in the United Kingdom | Murivest',
    description: 'Residential investment and buy-to-let in the United Kingdom — yields, voids, regulatory change and financing considerations, presented by Murivest Group Ltd.',
    url: 'https://murivest.com/united-kingdom/invest/residential-investment',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Residential Investment in the United Kingdom | Murivest',
    description: 'Residential investment and buy-to-let in the United Kingdom — yields, voids, regulatory change and financing considerations, presented by Murivest Group Ltd.',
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
    title: 'Letting versus leasing',
    desc: 'Residential letting and commercial leasing are different disciplines, and the difference matters to the analysis.',
  },
  {
    title: 'Estimates labelled',
    desc: 'Where a figure describes what a home could achieve on letting — a market estimate — it is labelled as an estimate or a target, never presented as contracted rent.',
  },
  {
    title: 'Mandate-only engagement',
    desc: 'Engagements are mandate-only and subject to KYC and AML verification, and Murivest does not pool capital or operate collective investment schemes.',
  },
];

const SOURCES = ['Source: House of Commons Library.', 'Source: GOV.UK.'];

const RELATED: { title: string; desc: string; href: string }[] = [
  {
    title: 'Commercial property',
    desc: 'The commercial investment class — income, leases, covenant and exits.',
    href: '/united-kingdom/invest/commercial-property',
  },
  {
    title: 'Buy-to-let guide',
    desc: 'The buy-to-let acquisition path, from requirement to completion.',
    href: '/united-kingdom/buy/buy-to-let',
  },
  {
    title: 'Buying an investment property',
    desc: 'Costs, process and diligence for investment acquisitions of all kinds.',
    href: '/united-kingdom/buy/investment-property',
  },
  {
    title: 'Residential sector',
    desc: 'The residential building types of the United Kingdom portfolio, described in detail.',
    href: '/united-kingdom/sectors/residential',
  },
  {
    title: 'Renting residential',
    desc: 'The letting path from the tenant’s side — agreements, deposits and management.',
    href: '/united-kingdom/rent/residential-property',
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

export default function ResidentialInvestmentPage() {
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
              <span className="text-white/80">Residential investment</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>Residential investment</Eyebrow>
              <h1 className={H1}>Residential Investment in the United Kingdom</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Residential investment is the holding of homes — flats and houses — to let to private tenants, for the rent those tenancies produce and the capital value behind them. It is a different discipline from commercial property investment: the lots are smaller and more numerous, the documentation is a tenancy agreement rather than a lease, management is continuous, and the regulatory framework moves with legislation. This page explains how residential investments are analysed for the buy-to-let investor, with yields, voids, regulation and financing treated honestly.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link href="/united-kingdom/acquisition-mandate" className={BTN_ON_DARK}>
                  Discuss an acquisition mandate
                </Link>
                <Link href="/united-kingdom/buy/buy-to-let" className={BTN_GHOST_DARK}>
                  Read the buy-to-let guide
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
              A residential income is built in the months{' '}
              <em className="italic text-[#C9A87C]">between tenancies</em>: the voids
              budgeted, the compliance kept and the financing stress-tested.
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
                  Residential investment stock spans single flats and houses let individually, blocks of flats held whole, and portfolios assembled lot by lot. The{' '}
                  <Link href="/united-kingdom/sectors/residential" className={LINK_DARK}>residential sector page</Link>{' '}
                  describes the building types, and the{' '}
                  <Link href="/united-kingdom/buy/investment-property" className={LINK_DARK}>investment property</Link>{' '}
                  buying guide covers the same ground from the transaction side. The lots are granular, which is the class’s distinguishing strength and its distinguishing cost: a portfolio of small lots spreads risk across many tenancies, and each tenancy brings its own management, compliance and turnover.
                </p>
                <h4 className="mt-10 text-[11px] font-medium uppercase tracking-[0.25em] text-[#C9A87C]">
                  Investment characteristics, and letting versus leasing
                </h4>
                <p className="tnr mt-4 text-[14px] leading-[1.95] text-white/75">
                  Residential letting and commercial leasing are different disciplines, and the difference matters to the analysis. A commercial lease is a contract between businesses, measured in years, with rent reviews and obligations that travel with the occupation. A residential tenancy is an agreement with a private tenant over a home, with deposits, references and notice periods, and rent that arrives in shorter cycles. The two must not be blended: a yield read as though a tenancy behaved like a lease will misstate both the risk and the costs.
                </p>
                <p className="tnr mt-6 text-[14px] leading-[1.95] text-white/75">
                  For many investors the aspiration behind a residential holding is income from a necessity — homes are needed in every market condition — compounded over years into a store of value that can be handed on. That aspiration is real, and it is earned through the unglamorous parts of the discipline: the voids that are budgeted for, the compliance that is kept current and the financing that is stress-tested before it is signed.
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
            INCOME STRUCTURES AND YIELD ANALYSIS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Structure</Eyebrow>
              <h2 className={H2}>Income structures and yield analysis</h2>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Income structures
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  The income of a residential letting is the rent agreed in the tenancy, payable on the schedule the agreement defines, supported by the deposit held against the condition of the property. Unlike a commercial lease, the income does not run long by default: tenancies end and renew, and the rent is reset at each renewal. Where a figure describes what a home could achieve on letting — a market estimate — it is labelled as an estimate or a target, never presented as contracted rent. The{' '}
                  <Link href="/united-kingdom/rent/residential-property" className={LINK_LIGHT}>residential letting pages</Link>{' '}
                  describe the tenancy path from the occupier’s side.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Yield analysis
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Yields in residential investment are read gross and net, separately and always. A gross yield relates the rent to the price before costs; a net yield relates it after them, and the gap between the two is wider in residential than in most classes because the costs are continuous — management, maintenance, compliance, voids and the cost of financing. The assumptions are stated beside every figure: what the void allowance assumes, what maintenance is priced, how financing is treated. No yield is guaranteed, and no figure on this site is a forecast of performance; views on price and yield are views, not formal valuations, and where a formal valuation is required it is obtained and stated explicitly with its basis, purpose and limitations.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            REGULATION AND COMPLIANCE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Regulation</Eyebrow>
              <h2 className={H2}>Regulation and compliance</h2>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                The tenancy regime in England
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Regulation is a live variable in residential investment, and the honest treatment of it is to state the position as published. In England, the new tenancy regime under the Renters' Rights Act took effect on 1 May 2026. (source: House of Commons Library) The regime changes the ground rules of letting in England, and investors there read their tenancy documentation, their processes and their business plans against it rather than against the arrangements that preceded it.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Energy standards
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Compliance also reaches the physical condition of the stock. The government’s published EPC policy sets an October 2030 compliance deadline for the higher private-rental standard, subject to exemptions and applicable provisions. (source: GOV.UK) For an investor holding property in England, works of energy performance are therefore a planned capital item with a published deadline attached, not an optional improvement — and the analysis prices them as such.
                </p>
                <p>
                  Which jurisdiction: the regimes cited above apply in England. Scotland, Wales and Northern Ireland operate their own tenancy regulation, safety requirements and registration regimes, which differ materially. Transaction taxes, tenure law and letting rules differ across all four nations, and the jurisdiction-specific position of any property is confirmed during transaction work rather than assumed on this page.
                </p>
              </div>

              <ul className="mt-8 max-w-3xl space-y-3">
                {SOURCES.map((item) => (
                  <li key={item} className="flex gap-4">
                    <span className="mt-[0.85em] h-[1px] w-6 shrink-0 bg-[#C9A87C]" aria-hidden="true" />
                    <span className="tnr text-[13px] leading-[1.9] text-[#5A5A5A]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            OCCUPANCY, TENANTS AND CAPITAL EXPENDITURE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>The rent</Eyebrow>
              <h2 className={H2}>Occupancy, tenants and capital expenditure</h2>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Occupancy and voids
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Occupancy in residential investment is a rhythm rather than a state: tenancies end, homes are turned around and re-let, and the gaps between them are the voids that shape the net income. A void is not merely absent rent — the running costs, the council tax where it falls on the owner and the cost of preparing the home for the next tenancy continue. The analysis budgets voids explicitly, by the market the property lets into and the seasonality of demand for it, rather than assuming a full year of income because a full year is preferred.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Tenant quality
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  The residential equivalent of covenant is tenant quality: the references, the affordability check and the record of occupation that establish whether a tenancy will perform. There is no lease-scale covenant in a private tenancy; there is an assessment made before letting and a management practice that sustains it afterwards. Deposits, references and the handling of problems during a tenancy are the instruments, and their quality shows up years later in the income record.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Capital expenditure
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Homes spend on themselves continuously. Maintenance — repairs, replacements, the wear of occupation — runs through every holding year, and works between tenancies keep a home lettable. Flats add the service charge of the building, which the owner pays through or bears directly, and the analysis reads it as a recurring cost with its own governance. Planned works, including the energy-performance works described above where they apply, are priced in advance; reactive works follow failures and arrive unbidden. Capital expenditure is stated separately from income in every analysis, because a return that blends the two flatters the asset.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            FINANCING, VALUATION AND EXIT
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Entry and exit</Eyebrow>
              <h2 className={H2}>Financing, valuation and exit</h2>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Financing
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Most residential acquisitions are financed, and financing is where a sound acquisition quietly becomes an unsound one. The risk is mismatch: borrowing structured for conditions that change — rates resetting, terms ending, covenants on lending that move with regulation — against an income that does not reset on the same schedule. The analysis stress-tests the financing against higher cost assumptions before it is relied upon, treats the financing cost as a first-order input to the net yield, and never presents a levered return without showing the leverage that produced it. Where lending is involved, independent advice from a regulated mortgage adviser is obtained separately; nothing on this site is financial advice.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Valuation considerations
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Residential assets are assessed against comparable sales evidence — what similar homes, in similar condition and location, have sold for — and, for let holdings, against the rent the local market supports. The two readings answer different questions, and an investment analysis shows both: the price of the home and the income it can be let for, with the costs between them visible. The analysis at Murivest Group Ltd treats valuation as a view built on stated assumptions; where a client requires a formal valuation it is obtained and stated explicitly with its basis, purpose and limitations.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Exit considerations
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  The buyer pool for residential property is broad, which supports liquidity relative to commercial stock, and exits can be staged lot by lot across a portfolio rather than taken all at once. But the exit is still planned at the entry: tenancies in place at the time of sale, compliance current, works completed and the local market’s direction all shape what the asset realises. A portfolio sold with documented records achieves its market; one sold with gaps invites the buyer’s discount. Exit liquidity is treated as a criterion of the acquisition, not an afterthought of the disposal.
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
                  The risks of residential investment are specific, and naming them is the beginning of managing them. Voids interrupt income; a tenant may default and an occupation may need to be ended through the processes the law provides; maintenance and building costs arrive whether or not the rent arrives. Regulatory change is a standing exposure of the class: tenancy regimes, safety requirements, energy standards and registration rules move with legislation, and the moves can be material to a business plan built on the previous rules.
                </p>
                <p>
                  The financial exposures sit alongside. Financing mismatch — borrowing reset against an income that is not — can turn a viable holding into a strained one; illiquidity varies by market and season; depreciation of the asset is continuous and must be funded from the income rather than discovered at exit. Tax treatment is personal to the holder and changes with policy, so it is confirmed with the appropriate professional adviser for the holder’s own circumstances and jurisdiction. Fiscal and letting rules differ across England, Wales, Scotland and Northern Ireland.
                </p>
                <p>
                  None of these risks is eliminated by selection; they are weighed, priced and documented. No rental level, yield or outcome is guaranteed, and figures presented on this site are estimates with their assumptions attached, not promises of performance.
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
                  Residential investment properties are published from Murivest Group Ltd’s managed dataset as instructions and authorisations permit. The live record of investment stock is on the{' '}
                  <Link href="/united-kingdom/listings/investment-properties" className={LINK_LIGHT}>investment properties</Link>{' '}
                  listings page, with sector context on the{' '}
                  <Link href="/united-kingdom/sectors/residential" className={LINK_LIGHT}>residential sector page</Link>{' '}
                  and the transaction-side guides on the{' '}
                  <Link href="/united-kingdom/buy/buy-to-let" className={LINK_LIGHT}>buy-to-let</Link>{' '}
                  and{' '}
                  <Link href="/united-kingdom/buy/investment-property" className={LINK_LIGHT}>investment property</Link>{' '}
                  pages. The{' '}
                  <Link href="/united-kingdom/locations" className={LINK_LIGHT}>locations pages</Link>{' '}
                  set out the cities and districts published.
                </p>
                <p>
                  Some residential engagements never reach the open record. Where an owner authorises a discrete introduction, qualifying mandate clients are introduced directly; the{' '}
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
