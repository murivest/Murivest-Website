import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';
import { client } from '@/sanity/lib/client';
import { urlFor } from '@/sanity/lib/image';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/sectors/retail';
const PAGE_NAME = 'Retail Property in the United Kingdom';

export const metadata: Metadata = {
  title: 'Retail Property in the United Kingdom | Murivest',
  description: 'Retail property in the United Kingdom — shops, centres and parks, occupier trade, turnover rents, investment considerations, risks and available retail units.',
  alternates: { canonical: `${SITE_URL}${PAGE_PATH}` },
  openGraph: {
    title: 'Retail Property in the United Kingdom | Murivest',
    description: 'Retail property in the United Kingdom — shops, centres and parks, occupier trade, turnover rents, investment considerations, risks and available retail units.',
    url: `${SITE_URL}${PAGE_PATH}`,
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Retail Property in the United Kingdom | Murivest',
    description: 'Retail property in the United Kingdom — shops, centres and parks, occupier trade, turnover rents, investment considerations, risks and available retail units.',
  },
};

export const revalidate = 300;

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', name: 'Murivest Group Ltd', url: SITE_URL, slogan: 'Principal Intelligence in Institutional Real Estate' },
    { '@type': 'WebPage', name: PAGE_NAME, url: `${SITE_URL}${PAGE_PATH}` },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'United Kingdom', item: `${SITE_URL}/united-kingdom` },
      { '@type': 'ListItem', position: 3, name: 'Sectors', item: `${SITE_URL}/united-kingdom/sectors` },
      { '@type': 'ListItem', position: 4, name: PAGE_NAME, item: `${SITE_URL}${PAGE_PATH}` },
    ] },
  ],
};

const SECTOR_QUERY = `*[_type == "ukProperty" && country == "united-kingdom" && status == "Available" && (!(defined(publicationStatus)) || publicationStatus != "archived") && (type == $t || assetType == $a)] [0...6] { title, slug, subtitle, location, city, region, type, assetType, listingType, status, price, "netYield": yield, sqft, mainImage, publicationDate }`;

type ListingSummary = {
  title: string;
  slug: { current: string };
  subtitle?: string | null;
  location?: string | null;
  city?: string | null;
  region?: string | null;
  type?: string | null;
  assetType?: string | null;
  listingType?: string | null;
  status?: string | null;
  price?: string | null;
  netYield?: string | null;
  sqft?: string | null;
  mainImage?: unknown;
  publicationDate?: string | null;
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

function EmptyNote() {
  return (
    <div className="mt-14 max-w-2xl border-l-2 border-[#8B7355] bg-white p-8 lg:p-10">
      <p className="tnr text-[13px] leading-[1.9] text-[#5A5A5A]">
        Records for this category are published from Murivest Group Ltd’s managed
        dataset as engagements and authorisations permit. Registered clients
        receive fuller access through the Investor Suite. To discuss current
        availability, contact the United Kingdom desk.
      </p>
    </div>
  );
}

function hasValidSanityImageAsset(source: unknown): source is Parameters<typeof urlFor>[0] {
  if (!source || typeof source !== 'object' || !('asset' in source)) return false;
  const asset = source.asset;
  if (!asset || typeof asset !== 'object' || !('_ref' in asset)) return false;
  const ref = asset._ref;
  return typeof ref === 'string' && /^image-[A-Za-z0-9]+-\d+x\d+-[A-Za-z0-9]+$/.test(ref);
}

function safeImageUrl(source: unknown, itemName: string): string | null {
  if (source == null) return null;
  if (!hasValidSanityImageAsset(source)) {
    console.error(`Invalid Sanity mainImage reference for UK homepage item "${itemName}".`);
    return null;
  }
  return urlFor(source).width(900).height(560).url();
}

function ListingCard({ p }: { p: ListingSummary }) {
  const img = safeImageUrl(p.mainImage, p.title);
  return (
    <Link
      href={`/united-kingdom/listings/${p.slug.current}`}
      className={`group block ${FOCUS}`}
    >
      <div className="relative mb-6 aspect-[16/10] overflow-hidden border border-[#E5E2DC] bg-[#EAE7DF]">
        {img ? (
          <img
            src={img}
            alt={p.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : null}
      </div>
      <div className="mb-3 flex items-center gap-3">
        <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#8B7355]">
          {p.status ?? p.type ?? 'Property'}
        </span>
        <span className="h-[1px] w-3 bg-[#E5E2DC]" aria-hidden="true" />
        <span className="text-[11px] text-[#5A5A5A]/70">
          {p.listingType === 'for-lease' ? 'To let' : p.listingType === 'for-sale' ? 'For sale' : p.assetType ?? 'United Kingdom'}
        </span>
      </div>
      <h3
        className={`${SEASONS} mb-3 text-[19px] leading-[1.35] text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8B7355]`}
      >
        {p.title}
      </h3>
      <p className="tnr text-[13px] leading-[1.7] text-[#5A5A5A]">
        {[p.location, p.city, p.region].filter(Boolean).join(' · ') || 'United Kingdom'}
      </p>
      <p className="tnr mt-1 text-[13px] leading-[1.7] text-[#5A5A5A]">
        {[
          p.price,
          p.netYield ? `Net yield ${p.netYield}` : null,
          p.sqft,
        ]
          .filter(Boolean)
          .join(' · ')}
      </p>
    </Link>
  );
}

/* ─── PAGE CONTENT ────────────────────────────────────────────── */
const STANDFIRST_REMAINDER =
  'This page explains the sector for occupiers choosing premises and investors weighing a position built on other people’s trade.';

const CHARACTERISTICS_RAIL = [
  {
    title: 'Trade',
    desc: 'Rent is ultimately paid from turnover, so the first diligence in retail is the occupier’s trade, not the building’s fabric.',
  },
  {
    title: 'Formats',
    desc: 'High street units, centres, parks and foodstores each carry their own occupier base, lease conventions and management burden.',
  },
  {
    title: 'Lease craft',
    desc: 'Turnover-linked arrangements, reviews, breaks and short flexible terms appear more often than in offices, and centre service charges carry real weight.',
  },
  {
    title: 'Selectivity',
    desc: 'Position by position — catchment, covenant, configuration and cost — is how the sector is worked.',
  },
];

const INCOME_NOTES = [
  {
    k: 'Trade first',
    v: 'Because rent is ultimately paid from turnover, a strong unit let to a failing concept is a weaker position than an ordinary unit let to a resilient one.',
  },
  {
    k: 'Turnover rents',
    v: 'A rent that depends partly on turnover is an estimate until the trade that supports it is verified; presenting projected trading as contracted income is the classic error of the sector.',
  },
  {
    k: 'Gross to net',
    v: 'A headline figure does not establish a net return until non-recoverable costs, vacated units and the trading position of each occupier are counted.',
  },
];

const RELATED_ROUTES = [
  { title: 'Retail investment', desc: 'Acquisition frames for shops, centres and parks, from trade to exit.', href: '/united-kingdom/invest/retail-investment' },
  { title: 'Retail to let', desc: 'Leasing retail units — pitch, terms, turnover structures and charges.', href: '/united-kingdom/rent/retail' },
  { title: 'Commercial property for sale', desc: 'The disposal side of the dataset across commercial categories.', href: '/united-kingdom/commercial-property-for-sale' },
  { title: 'Hospitality', desc: 'The neighbouring sector where trade and property also intertwine.', href: '/united-kingdom/sectors/hospitality' },
  { title: 'Research', desc: 'Sourced, dated sector commentary rather than unsourced figures.', href: '/united-kingdom/research' },
  { title: 'Contact the United Kingdom desk', desc: 'State a retail requirement and receive a response built around it.', href: '/united-kingdom/contact' },
];

const INLINE_LINK =
  'text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]';

export default async function RetailSectorPage() {
  const records = await client.fetch<ListingSummary[]>(SECTOR_QUERY, { t: 'Retail', a: 'retail' });
  const items = Array.isArray(records) ? records : [];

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
                href="/united-kingdom/sectors"
                className="transition-colors duration-300 hover:text-[#C9A87C]"
              >
                Sectors
              </Link>
              <span aria-hidden="true" className="h-px w-5 bg-white/25" />
              <span className="text-white/80">Retail</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Sectors — Retail</Eyebrow>
              <h1 className={H1}>Retail Property in the United Kingdom</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Retail property comprises the buildings and units occupied by shops, foodstore
                operators, cafés and leisure brands — high street shops, shopping centres, retail
                parks, supermarkets and standalone stores. It is the sector where a tenant’s
                trading performance and a property’s income are most directly connected, and that
                connection shapes everything from lease design to valuation.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                  Discuss a retail requirement or acquisition
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            I — THE SECTOR DEFINED (dark manifesto)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>The sector defined</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>
              What retail property is, and how its formats differ
            </h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  {STANDFIRST_REMAINDER}
                </p>

                <h3 className={`${SEASONS} mb-5 mt-12 text-xl leading-[1.3] text-[#F8F7F4] md:text-2xl`}>
                  What the sector covers
                </h3>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Retail property is defined by use: buildings where goods and services are sold to
                  the public. The formats differ more within this sector than in any other. A high
                  street unit trades on passing footfall; a shopping centre manufactures footfall
                  under one management; a retail park trades on car-borne convenience visits; a
                  foodstore draws from a defined catchment; a standalone store may trade on
                  destination pull alone. Each format carries its own occupier base, lease
                  conventions and management burden.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  The sector also shades into leisure — cafés, restaurants, gyms and entertainment
                  operators now sit alongside traditional shops in schemes and on high streets
                  alike. Where that blending happens, the planning position and the tenancy
                  structure matter as much as the trade, and both are inspected rather than
                  assumed.
                </p>

                <h3 className={`${SEASONS} mb-5 mt-12 text-xl leading-[1.3] text-[#F8F7F4] md:text-2xl`}>
                  Asset characteristics
                </h3>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Retail buildings are judged by features that have no equivalent in the office
                  sector. Frontage and visibility decide whether passing trade sees the unit at
                  all; floor configuration determines how much of the space actually sells; storage
                  and goods access decide whether deliveries work; and car parking, or its absence,
                  shapes the catchment of everything beyond the high street. Foodstores add
                  site-level characteristics — large footprints, service yards and parking ratios —
                  that make them closer to industrial buildings dressed as shops than to street
                  retail.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  Condition and configuration are the quiet variables. A unit that subdivides well
                  can follow its occupier market up or down; a unit designed around a single
                  retailer must wait for that market to return. Investors therefore read
                  adaptability — the ease of splitting, merging or converting a unit — as part of
                  the asset rather than as an afterthought.
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {CHARACTERISTICS_RAIL.map((pr) => (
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
            II — OCCUPIERS AND INCOME
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Occupiers and income</Eyebrow>
              <h2 className={H2}>Who occupies retail space, and how the rent is earned</h2>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Tenant and occupier profile
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  The occupier base runs from national multiples with standardised requirements to
                  independent traders whose covenant is the proprietor’s own balance sheet.
                  Foodstore operators and food-anchored park tenants bring the deepest covenants;
                  convenience and service retailers — pharmacies, hairdressers, clinics, gyms —
                  occupy the middle; independents give high streets their character and their
                  variability. Each group reads a unit differently, and each prices its occupation
                  from its own projected trade.
                </p>
                <p>
                  Because rent is ultimately paid from turnover, the first diligence in retail is
                  the occupier’s trade, not the building’s fabric. A strong unit let to a failing
                  concept is a weaker position than an ordinary unit let to a resilient one, and
                  the difference shows at rent review, at lease expiry and at exit.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Income structures
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Retail rents are reserved on lease like other commercial income, but the sector’s
                  lease craft is distinctive. Turnover-linked arrangements — in which part of the
                  rent follows the occupier’s sales — are an established part of the market,
                  particularly where tenants insist that the landlord share trading risk. Reviews,
                  breaks and short flexible terms appear more often than in offices, and service
                  charges on centres carry the cost of common parts, marketing and management that
                  a single shop does not bear.
                </p>
                <p>
                  The disciplines follow. Income shown as a headline figure does not establish a
                  net return until non-recoverable costs, vacated units and the trading position of
                  each occupier are counted; and a rent that depends partly on turnover is an
                  estimate until the trade that supports it is verified. Presenting projected
                  trading as if it were contracted income is the classic error of the sector, and
                  this page declines to make it.
                </p>
              </div>
            </div>

            <KVTable className="mt-14" rows={INCOME_NOTES} />
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            III — MARKET DRIVERS AND THE INVESTMENT CASE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Demand and money</Eyebrow>
              <h2 className={H2}>Market drivers and the investment case</h2>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Market drivers
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Retail demand follows household spending, but it follows it unevenly. Convenience
                  spending — food, pharmacy, everyday services — holds steadier and anchors the
                  resilient end of the sector. Comparison spending, the buying of goods once bought
                  chiefly in shops, has migrated substantially online, and the physical formats
                  that depended on it have had to earn visits through experience, food and leisure.
                  Regeneration has pulled in the same direction, converting underused retail
                  frontage to homes and workspace where trade no longer supports it.
                </p>
                <p>
                  The structural consequence is a barbell. Well-located, food-anchored or
                  experience-led formats hold their occupier markets; undifferentiated space
                  between the two poles competes hardest. Neither observation is a forecast, and
                  neither replaces reading the catchment of a specific unit — but both explain why
                  the sector’s outcomes diverge more widely than its headline reputation suggests.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Investment considerations
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  A well-chosen shop puts a business where its customers already pass, and it does
                  something subtler: it fixes the brand in a place people walk through daily. For
                  an investor the aspiration is sturdier than sentiment — an income built from
                  leases whose rents trace real trade, in a sector where buying well is inseparable
                  from reading occupiers well. Underwrite the covenant, verify the trade behind any
                  turnover element, test the service charge, and judge the unit on how it re-lets
                  if the incumbent leaves.
                </p>
                <p>
                  Management intensity is the sector’s hidden cost line. Centres and multi-let
                  parades earn income only through constant tenancy work — lease administration,
                  arrears control, unit reconfiguration and marketing. The{' '}
                  <Link href="/united-kingdom/invest/retail-investment" className={INLINE_LINK}>
                    retail investment page
                  </Link>{' '}
                  sets out the acquisition frame in full, and the{' '}
                  <Link href="/united-kingdom/rent/retail" className={INLINE_LINK}>
                    retail leasing page
                  </Link>{' '}
                  carries the occupier’s side.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IV — RISKS, STATED OPENLY
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Risks</Eyebrow>
              <h2 className={H2}>Risks and considerations, stated openly</h2>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                The exposures to weigh
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Retail’s risks begin with its occupiers. Retailers restructure, and when they do,
                  leases are renegotiated or surrendered — a position built on a single fragile
                  concept can lose its income quickly. Units re-let slowly when the format no
                  longer fits the market, and secondary high streets can drift for years between
                  occupiers. Service charges on centres are substantial and occasionally disputed,
                  and their burden falls on occupancy levels that may already be strained.
                </p>
                <p>
                  Building-level risks follow the trade. Obsolescent centres carry heavy capital
                  programmes with uncertain returns; change of use — retail to residential above or
                  instead of — depends on planning consent and, once again, on the jurisdiction,
                  since the planning regimes of England, Wales, Scotland and Northern Ireland each
                  run their own rules. None of this is hidden from anyone who works in the sector;
                  the failure would be to underwrite as though it were.
                </p>
                <p>
                  The honest summary is that retail rewards selectivity more than breadth. Position
                  by position — catchment, covenant, configuration and cost — is how the sector is
                  worked, and this page exists to frame that work rather than to promise its
                  outcome.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            V — LOCATION RELEVANCE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Location relevance</Eyebrow>
              <h2 className={H2}>Where retail trade concentrates</h2>
              <p className={`${BODY} mt-6`}>
                Retail trade concentrates where populations concentrate, with the sharpest footfall
                in the centres of the largest cities. London’s high streets and districts are
                described on the{' '}
                <Link href="/united-kingdom/locations/london" className={INLINE_LINK}>
                  London page
                </Link>
                , and the regional centres each support their own hierarchy of city-centre pitches,
                neighbourhood parades and out-of-town provision.
              </p>
            </div>

            <div className={`${BODY} mt-14 max-w-2xl space-y-6`}>
              <p>
                The desk’s published city coverage includes{' '}
                <Link href="/united-kingdom/locations/manchester" className={INLINE_LINK}>
                  Manchester
                </Link>
                ,{' '}
                <Link href="/united-kingdom/locations/birmingham" className={INLINE_LINK}>
                  Birmingham
                </Link>
                ,{' '}
                <Link href="/united-kingdom/locations/leeds" className={INLINE_LINK}>
                  Leeds
                </Link>{' '}
                and{' '}
                <Link href="/united-kingdom/locations/glasgow" className={INLINE_LINK}>
                  Glasgow
                </Link>
                , each combining economic context with the dataset recorded for that city; the{' '}
                <Link href="/united-kingdom/locations" className={INLINE_LINK}>
                  locations hub
                </Link>{' '}
                indexes the rest. Catchment, pitch and competition are the three local questions
                that decide a retail position, and they are answered street by street rather than
                city by city.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VI — CURRENT AVAILABILITY (dataset grid)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Current availability</Eyebrow>
              <h2 className={H2}>Available retail properties in the dataset</h2>
              <p className={`${BODY} mt-6`}>
                The grid below is filtered to retail records in Murivest Group Ltd’s managed
                dataset whose status is recorded as available. It reflects instructions rather than
                the whole market: units appear as they are mandated, and records are amended or
                withdrawn as engagements progress. Particulars, prices and sizes are shown as
                supplied and are confirmed during due diligence.
              </p>
            </div>

            <div className={`${BODY} mt-14 max-w-2xl space-y-6`}>
              <p>
                Retail units to lease, with terms and incentives explained for occupiers, are
                described on the{' '}
                <Link href="/united-kingdom/rent/retail" className={INLINE_LINK}>
                  retail leasing page
                </Link>
                , and the commercial category as a whole sits on the{' '}
                <Link href="/united-kingdom/listings/commercial-property" className={INLINE_LINK}>
                  commercial property listings
                </Link>{' '}
                page. A stated requirement — pitch, size, catchment — reaches the desk’s wider
                instruction set faster than browsing does.
              </p>
            </div>

            {items.length > 0 ? (
              <div className="mt-14 grid gap-8 border-t border-[#E5E2DC] pt-14 md:grid-cols-3 lg:gap-10">
                {items.map((p) => (
                  <ListingCard key={p.slug.current} p={p} />
                ))}
              </div>
            ) : null}

            <EmptyNote />
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VII — MARKET INTELLIGENCE, AND MURIVEST’S ROLE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Intelligence and role</Eyebrow>
              <h2 className={H2}>Market intelligence, and Murivest’s role in the sector</h2>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Relevant market intelligence
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  This page carries no market statistics by design. Retail commentary invites
                  numbers, and numbers detached from their source and date invite mistakes; the
                  desk publishes its sector work on the{' '}
                  <Link href="/united-kingdom/research" className={INLINE_LINK}>
                    research pages
                  </Link>
                  , where each item carries its own references and its own date, and the structural
                  picture of the year sits on the{' '}
                  <Link href="/united-kingdom/market-outlook" className={INLINE_LINK}>
                    market outlook
                  </Link>{' '}
                  page. Read the figures there, with their provenance attached, before relying on
                  any of them.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Murivest and the retail sector
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Murivest Group Ltd works in the retail sector by mandate — acquisition and
                  disposal representation for investors, and search and lease negotiation for
                  occupiers — with engagements accepted individually and verified through KYC and
                  AML checks. The firm does not pool capital and does not provide regulated
                  financial advice; its contribution is representation, research and transaction
                  management worked by the United Kingdom desk.
                </p>
                <p>
                  Whether the position is a single parade unit, a food-anchored park or a lease
                  renewal on a city pitch, the first step is the same: a stated requirement, honest
                  about trade and cost, and a conversation through the desk. Availability that is
                  instructed but unpublished is discussed there rather than on a page.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            PULLQUOTE — the sector’s discipline
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-20 lg:py-28`}>
            <figure className="max-w-4xl">
              <blockquote>
                <p
                  className={`${SEASONS} text-2xl italic leading-[1.35] text-[#F8F7F4] md:text-3xl lg:text-[2.5rem]`}
                >
                  “In retail property the rent is a claim on trade — and trade must be verified
                  before it is underwritten.”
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
