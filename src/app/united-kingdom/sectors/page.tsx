import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/sectors';
const PAGE_NAME = 'Property Sectors in the United Kingdom';

export const metadata: Metadata = {
  title: 'Property Sectors in the United Kingdom | Murivest',
  description: 'Property sectors in the United Kingdom — offices, retail, industrial, warehousing, hospitality, residential, build-to-rent, mixed-use and development land guides.',
  alternates: { canonical: `${SITE_URL}${PAGE_PATH}` },
  openGraph: {
    title: 'Property Sectors in the United Kingdom | Murivest',
    description: 'Property sectors in the United Kingdom — offices, retail, industrial, warehousing, hospitality, residential, build-to-rent, mixed-use and development land guides.',
    url: `${SITE_URL}${PAGE_PATH}`,
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Property Sectors in the United Kingdom | Murivest',
    description: 'Property sectors in the United Kingdom — offices, retail, industrial, warehousing, hospitality, residential, build-to-rent, mixed-use and development land guides.',
  },
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', name: 'Murivest Group Ltd', url: SITE_URL, slogan: 'Principal Intelligence in Institutional Real Estate' },
    { '@type': 'WebPage', name: PAGE_NAME, url: `${SITE_URL}${PAGE_PATH}` },
    { '@type': 'CollectionPage', name: PAGE_NAME, url: `${SITE_URL}${PAGE_PATH}` },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'United Kingdom', item: `${SITE_URL}/united-kingdom` },
      { '@type': 'ListItem', position: 3, name: PAGE_NAME, item: `${SITE_URL}${PAGE_PATH}` },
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
const STANDFIRST_REMAINDER =
  'The pages are written for both audiences at once: the occupier searching for premises and the investor weighing an income position.';

const READING_RAIL = [
  {
    title: 'The occupier’s reading',
    desc: 'An occupier reads for premises — specification, terms and the availability behind the enquiry.',
  },
  {
    title: 'The investor’s reading',
    desc: 'An investor reads for income — covenant, tenure, costs and exit.',
  },
  {
    title: 'One structure, nine sectors',
    desc: 'Each page carries the subject from definition to transaction, arranged so that both readers find their answers without either reading being diluted.',
  },
];

const COMMERCIAL_SECTORS = [
  {
    title: 'Offices',
    desc: 'Specification, leases, covenant and the occupier markets behind the rent.',
    href: '/united-kingdom/sectors/offices',
  },
  {
    title: 'Retail',
    desc: 'High street units and larger formats, and the trade that supports them.',
    href: '/united-kingdom/sectors/retail',
  },
  {
    title: 'Industrial and logistics',
    desc: 'Estates and distribution buildings: specification, occupation and income durability.',
    href: '/united-kingdom/sectors/industrial-logistics',
  },
  {
    title: 'Warehousing',
    desc: 'Warehouse space and what occupiers read before committing to a building.',
    href: '/united-kingdom/sectors/warehousing',
  },
  {
    title: 'Hospitality',
    desc: 'Hotels and hospitality assets: trading character, tenure and ownership.',
    href: '/united-kingdom/sectors/hospitality',
  },
  {
    title: 'Mixed use',
    desc: 'Buildings combining uses — commercial below, residential above — and how they are read.',
    href: '/united-kingdom/sectors/mixed-use',
  },
];

const RESIDENTIAL_SECTORS = [
  {
    title: 'Residential',
    desc: 'Residential assets held for income or sale, and the regulation that shapes them.',
    href: '/united-kingdom/sectors/residential',
  },
  {
    title: 'Build to rent',
    desc: 'Purpose-built rented schemes: management, service charges and income structure.',
    href: '/united-kingdom/sectors/build-to-rent',
  },
  {
    title: 'Development land',
    desc: 'Land held for building rather than occupation: planning risk, option structures and the path from site to scheme.',
    href: '/united-kingdom/sectors/development-land',
  },
];

const COMMERCIAL_SUMMARIES = [
  'Office property is the sector of business occupation — headquarters, regional suites and serviced floors let to professional, financial, technology and public-sector occupiers. Its income is held on documented leases, and its value turns on specification, covenant and the unexpired term. The sector page sets out the buildings, the occupiers, the income mechanics and the risks in full.',
  'Retail property is the sector of trade — high street shops, shopping centres, retail parks and foodstores whose rents are ultimately a claim on the occupier’s turnover. It spans small units let to independents and large food-anchored parks let to national operators. The sector page covers trading covenants, turnover-linked rents and the exposures the sector carries, stated honestly.',
  'Industrial and logistics property is the wider asset class of making and moving goods — factories, processing plants, distribution centres and multi-let trading estates. Demand follows supply chains rather than consumer footfall, and income sits on leases that are typically shorter and more operational than office leases. The sector page treats the asset class as a whole, from urban workshops to regional distribution.',
  'Warehousing is the building-stock dimension of that class — the sheds themselves, defined by clear height, floor loading, power, yards and dock provision. Specification is the sector’s currency: buildings that meet modern operational thresholds let to storage and fulfilment operators, while older stock must compete on price and flexibility. The sector page reads the building in detail and separates it clearly from the wider class.',
  'Hospitality property is the sector of short-stay accommodation — hotels, boutique houses and serviced apartments in which property income and trading income are closely intertwined. The operator matters as much as the building, and valuations lean on trading performance rather than on rent alone. The sector page explains operator structures, income mechanics and the diligence they demand.',
  'Mixed-use property holds more than one use under one ownership — shops beneath offices, flats above retail, or estate-scale schemes that layer homes, workspace and leisure. The sector’s defining feature is layered income: commercial leases and residential tenancies held within a single asset. The sector page explains how that layering is managed, valued and financed.',
];

const RESIDENTIAL_SUMMARIES = [
  'Residential property, read as an investment sector, is the stock of houses and flats held to let — individual buy-to-let holdings, portfolios and purpose-built blocks. Income arrives through tenancies rather than leases, and management quality shapes the return as much as the purchase does. The sector page covers tenancies, costs, regulation and the cities where rental demand concentrates.',
  'Build-to-rent is purpose-built rental housing held in single institutional ownership and managed as a long-term rental operation. The model differs from the wider residential sector in its covenant, its management platform and the granularity of many tenancies held under one owner. The sector page sets out that operational model and how institutional readers assess it.',
  'Development land is land held for building rather than occupation — from brownfield sites awaiting remediation to consented schemes ready to start on site. It produces no income while it is held, and the planning decision, not a lease, is what sets its value. The sector page covers planning risk, option structures and the path from site to scheme.',
];

const RELATED_ROUTES = [
  { title: 'Offices', desc: 'Business occupation, lease income and specification across the office sector.', href: '/united-kingdom/sectors/offices' },
  { title: 'Retail', desc: 'Shops, centres and parks where rents trace the occupier’s trade.', href: '/united-kingdom/sectors/retail' },
  { title: 'Industrial and logistics', desc: 'The wider asset class of making and moving goods across the country.', href: '/united-kingdom/sectors/industrial-logistics' },
  { title: 'Listings', desc: 'The full dataset across categories, with each filter explained.', href: '/united-kingdom/listings' },
  { title: 'Locations', desc: 'The cities and districts published in the United Kingdom section.', href: '/united-kingdom/locations' },
  { title: 'Research', desc: 'Sector commentary and market intelligence from the desk.', href: '/united-kingdom/research' },
];

export default function SectorsHubPage() {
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
              <span className="text-white/80">Sectors</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Sectors</Eyebrow>
              <h1 className={H1}>Property Sectors in the United Kingdom</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Property sectors are the divisions of the built environment by use — the offices,
                shops, industrial buildings, hotels, homes and development sites in which occupiers
                trade, investors hold income and cities grow. This hub introduces each of the nine
                sectors Murivest Group Ltd covers in the United Kingdom, with a dedicated page for
                every sector that carries the subject from definition to transaction.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                  Discuss a sector requirement with the desk
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            I — HOW THE SECTOR PAGES ARE ORGANISED (manifesto)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>The framework</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>
              How the sector pages are organised
            </h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  {STANDFIRST_REMAINDER}
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Each sector page follows the same structure, because sector decisions are made in
                  the same order however the asset is used. A page opens by defining the sector and
                  describing the asset characteristics that distinguish its buildings. It then
                  profiles the occupiers and sets out the income structures — the leases, tenancies
                  or operating arrangements through which the property pays its way.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  From there, each page turns to demand and to money: the market drivers behind the
                  sector and the considerations an investor weighs before committing. The risks
                  section is deliberately frank, because a sector description that hides its
                  exposures is not a description anyone can act on. Location relevance, current
                  available properties from the managed dataset, market intelligence and Murivest’s
                  own role in the sector complete the page.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  The two intended readings differ. An occupier reads for premises — specification,
                  terms and the availability behind the enquiry. An investor reads for income —
                  covenant, tenure, costs and exit. The sector pages are arranged so that both
                  readers find their answers without either reading being diluted.
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {READING_RAIL.map((pr) => (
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
            II — THE COMMERCIAL SECTORS (gap-px grid)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Commercial use</Eyebrow>
              <h2 className={H2}>The commercial sectors</h2>
            </div>

            <div className="mt-14 grid gap-px border border-[#E5E2DC] bg-[#E5E2DC] sm:grid-cols-2 lg:grid-cols-3">
              {COMMERCIAL_SECTORS.map((s) => (
                <CellCard key={s.title} tag="Sector" title={s.title} desc={s.desc} href={s.href} />
              ))}
            </div>

            <div className={`${BODY} mt-14 max-w-2xl space-y-6`}>
              {COMMERCIAL_SUMMARIES.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            III — THE RESIDENTIAL AND DEVELOPMENT SECTORS (gap-px grid)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Homes and land</Eyebrow>
              <h2 className={H2}>The residential and development sectors</h2>
            </div>

            <div className="mt-14 grid gap-px border border-[#E5E2DC] bg-[#E5E2DC] sm:grid-cols-2 lg:grid-cols-3">
              {RESIDENTIAL_SECTORS.map((s) => (
                <CellCard key={s.title} tag="Sector" title={s.title} desc={s.desc} href={s.href} />
              ))}
            </div>

            <div className={`${BODY} mt-14 max-w-2xl space-y-6`}>
              {RESIDENTIAL_SUMMARIES.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IV — CHOOSING BETWEEN SECTORS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Reading the pages</Eyebrow>
              <h2 className={H2}>Choosing between sectors</h2>
              <p className={`${BODY} mt-6`}>
                Occupiers arrive at this hub with an operational question — what kind of building
                does the business need, and where. Investors arrive with a portfolio question —
                which income streams behave the way the capital needs them to behave, and which
                risks attach to each. The same nine sectors answer both questions, and the answer
                is rarely the same one.
              </p>
            </div>

            <div className={`${BODY} mt-14 max-w-2xl space-y-6`}>
              <p>
                Behind every sector search sits an aspiration worth naming plainly. For an investor
                it may be wealth creation, an income that outlasts the working years, or
                diversification across borders and currencies; for an occupier it is the standing
                and effectiveness a well-chosen building lends the operation it houses. Sector
                choice is where that aspiration is matched to evidence — the lease structures, the
                occupier profiles and the risks each page sets out. The pages exist so that the
                match is made on documents rather than on impressions.
              </p>
              <p>
                Where a requirement spans sectors — a mixed-use acquisition, a portfolio holding
                offices and warehousing, a scheme that begins as land — the desk works across the
                pages rather than within one. A conversation through the{' '}
                <Link
                  href="/united-kingdom/contact"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  contact page
                </Link>{' '}
                is the route for requirements that do not sit neatly in a single category.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            V — AVAILABILITY AND INTELLIGENCE BEHIND THE SECTOR PAGES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>The dataset</Eyebrow>
              <h2 className={H2}>Availability and intelligence behind the sector pages</h2>
              <p className={`${BODY} mt-6`}>
                Each sector page carries an availability grid drawn from Murivest Group Ltd’s
                managed dataset, filtered to the sector and to records whose status is recorded as
                available. The grids are a schedule of instructions rather than a survey of the
                market: a building appears when it is mandated, and records are added, amended and
                withdrawn as engagements progress. Where a grid is narrow at the time of reading,
                the honest reading is that the instruction set is narrow — not that the market has
                no buildings.
              </p>
            </div>

            <div className={`${BODY} mt-14 max-w-2xl space-y-6`}>
              <p>
                Registered clients receive fuller access through the Investor Suite, and any
                requirement stated through the desk receives a considered response built around
                that requirement. The{' '}
                <Link
                  href="/united-kingdom/listings"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  listings hub
                </Link>{' '}
                explains how the dataset is organised across categories, and the{' '}
                <Link
                  href="/united-kingdom/locations"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  locations
                </Link>{' '}
                pages carry the same dataset filtered by city. Qualitative market context sits on
                the{' '}
                <Link
                  href="/united-kingdom/research"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  research
                </Link>{' '}
                and{' '}
                <Link
                  href="/united-kingdom/market-outlook"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  market outlook
                </Link>{' '}
                pages, which the sector pages reference rather than duplicate.
              </p>
              <p>
                One discipline runs through every sector page. Figures are shown as recorded or not
                at all; nothing on these pages is a formal valuation, and views on price and yield
                carry their limitations with them. The dataset reports what is instructed; the
                pages explain what it means.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            PULLQUOTE — the discipline each sector demands
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-20 lg:py-28`}>
            <figure className="max-w-4xl">
              <blockquote>
                <p
                  className={`${SEASONS} text-2xl italic leading-[1.35] text-[#F8F7F4] md:text-3xl lg:text-[2.5rem]`}
                >
                  “Every sector rewards a different discipline — the pages below name the
                  discipline each one demands.”
                </p>
              </blockquote>
              <figcaption className="mt-6 text-[10px] font-medium uppercase tracking-[0.3em] text-[#C9A87C]">
                Murivest Group Ltd — United Kingdom desk
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            RELATED PAGES — numbered routes
        ═════════════════════════════════════════════════════════ */}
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
