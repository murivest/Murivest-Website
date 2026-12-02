import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';
import { client } from '@/sanity/lib/client';
import { urlFor } from '@/sanity/lib/image';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/sectors/industrial-logistics';
const PAGE_NAME = 'Industrial and Logistics Property in the United Kingdom';

export const metadata: Metadata = {
  title: 'Industrial and Logistics Property in the United Kingdom | Murivest',
  description: 'Industrial and logistics property in the United Kingdom — manufacturing and distribution assets, occupiers, income, drivers, risks and available industrial property.',
  alternates: { canonical: `${SITE_URL}${PAGE_PATH}` },
  openGraph: {
    title: 'Industrial and Logistics Property in the United Kingdom | Murivest',
    description: 'Industrial and logistics property in the United Kingdom — manufacturing and distribution assets, occupiers, income, drivers, risks and available industrial property.',
    url: `${SITE_URL}${PAGE_PATH}`,
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Industrial and Logistics Property in the United Kingdom | Murivest',
    description: 'Industrial and logistics property in the United Kingdom — manufacturing and distribution assets, occupiers, income, drivers, risks and available industrial property.',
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
const INLINE_LINK =
  'text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]';
const DARK_INLINE_LINK =
  'text-[#C9A87C] underline decoration-[#C9A87C]/50 underline-offset-4 transition-colors hover:text-[#F8F7F4]';

const CHARACTERISTICS_RAIL = [
  {
    title: 'Operational specification',
    desc: 'Power, floor loading, yard depth and network access decide what a building can run, hold and serve.',
  },
  {
    title: 'Derived demand',
    desc: 'Occupiers are locked to locations by customers, labour and transport economics, so demand follows supply chains rather than footfall.',
  },
  {
    title: 'Income',
    desc: 'Full repairing and insuring leases, shorter terms than offices, and the choice between single-occupier concentration and multi-let management.',
  },
  {
    title: 'The land question',
    desc: 'Urban industrial land competes with residential redevelopment, so investors hold what the building earns beside what the land would be worth without it.',
  },
];

const INCOME_NOTES = [
  {
    k: 'Repairing terms',
    v: 'Income is commonly reserved on full repairing and insuring terms, and gross figures do not establish a net return once voids, non-recoverables and the repairing burden are counted.',
  },
  {
    k: 'Concentration',
    v: 'A single-occupier building carries its whole income on one covenant, while a multi-let estate trades covenant concentration for management workload; each prices differently.',
  },
  {
    k: 'Occupier stickiness',
    v: 'Relocation is expensive and disruptive because machinery, racking and processes move with difficulty, so industrial occupation can be stickier than its lease lengths imply.',
  },
];

const RELATED_ROUTES = [
  { title: 'Industrial investment', desc: 'Acquisition frames for industrial and logistics assets, covenant to exit.', href: '/united-kingdom/invest/industrial-investment' },
  { title: 'Industrial to let', desc: 'Leasing industrial premises — uses, terms and the occupier process.', href: '/united-kingdom/rent/industrial' },
  { title: 'Warehousing', desc: 'The building-stock page — specification, height, power and yards.', href: '/united-kingdom/sectors/warehousing' },
  { title: 'Commercial property for sale', desc: 'The disposal side of the dataset across commercial categories.', href: '/united-kingdom/commercial-property-for-sale' },
  { title: 'Market outlook', desc: 'The structural view of the year, with its sources attached.', href: '/united-kingdom/market-outlook' },
  { title: 'Contact the United Kingdom desk', desc: 'State an industrial requirement and receive a response built around it.', href: '/united-kingdom/contact' },
];

export default async function IndustrialLogisticsSectorPage() {
  const records = await client.fetch<ListingSummary[]>(SECTOR_QUERY, { t: 'Industrial', a: 'industrial' });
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
              <span className="text-white/80">Industrial and logistics</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Sectors — Industrial and logistics</Eyebrow>
              <h1 className={H1}>Industrial and Logistics Property in the United Kingdom</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Industrial and logistics property is the wider asset class of making and moving
                goods — factories, processing plants, distribution centres, urban light-industrial
                units and multi-let trading estates occupied by the businesses that manufacture,
                store, repair and distribute. This page treats the asset class as a whole: its
                occupiers, its income, the supply chains that drive it and the risks that attach
                to it.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                  Discuss an industrial requirement or acquisition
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
              What the asset class covers, and how it is structured
            </h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  The specification of the warehouse building itself is treated separately on the{' '}
                  <Link href="/united-kingdom/sectors/warehousing" className={DARK_INLINE_LINK}>
                    warehousing page
                  </Link>
                  , where the building stock is the subject rather than the class.
                </p>

                <h3 className={`${SEASONS} mb-5 mt-12 text-xl leading-[1.3] text-[#F8F7F4] md:text-2xl`}>
                  What the sector covers
                </h3>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Industrial and logistics property is defined by what happens inside it:
                  manufacturing, processing, assembly, storage at scale, distribution, trade
                  servicing and repair. The class spans an enormous range of scale — from small
                  multi-let estates of light-industrial units occupied by local trades, through
                  urban last-mile facilities serving city populations, to regional distribution
                  centres positioned on motorway corridors and ports. Unlike most commercial
                  property, its demand is derived from production and supply chains rather than
                  from consumer footfall or office headcount.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  That derived demand gives the class its character. An industrial occupier is often
                  locked to a location by its customers, its labour and its transport economics,
                  which makes industrial leases operational documents rather than prestige
                  statements. The class also carries uses — waste, recycling, chemicals, food
                  processing — that bring consents and environmental obligations with them, and
                  those obligations belong in the diligence as surely as the roof does.
                </p>

                <h3 className={`${SEASONS} mb-5 mt-12 text-xl leading-[1.3] text-[#F8F7F4] md:text-2xl`}>
                  Asset characteristics
                </h3>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Industrial assets are judged on operational capability. Power capacity decides
                  what processes a building can run; floor loading decides what it can hold; yard
                  depth and circulation decide what vehicles it can handle; and access to the
                  motorway, port or rail network decides where its occupiers can serve.
                  Manufacturing premises add plant, extraction and process infrastructure that
                  either transfers with the building or becomes a cost of clearing it.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  The land beneath is half the asset. Urban industrial land competes with
                  residential redevelopment for its future, and the balance between an
                  income-producing use and a consented alternative use runs beneath every valuation
                  in the sector. Investors therefore hold two questions at once: what the building
                  earns, and what the land would be worth if the building were not there.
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
              <h2 className={H2}>Who occupies the class, and how the income behaves</h2>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Tenant and occupier profile
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  The occupier base is broader than the sector’s reputation suggests. Manufacturers
                  and processors occupy production premises with machinery fixed in place;
                  third-party logistics operators run distribution on behalf of retailers and
                  manufacturers; wholesalers, builders’ merchants and trade-counter businesses sell
                  and dispatch from the same floor; and small light-industrial tenants — engineers,
                  printers, caterers, workshops — fill multi-let estates. Covenant depth varies
                  accordingly, from listed logistics businesses to sole traders, and the lease must
                  be read with the occupier behind it.
                </p>
                <p>
                  Occupier behaviour differs from the office pattern in one important respect:
                  relocation is expensive and disruptive, because machinery, racking and processes
                  move with difficulty. Staying put is often the economic choice, which is why
                  industrial occupation can be stickier than its lease lengths imply — and why
                  lease-end churn concentrates on exactly those occupiers whose processes have
                  outgrown the building.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Income structures
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Industrial income is reserved on lease, commonly on full repairing and insuring
                  terms that place the building’s upkeep with the occupier. Lease terms in the
                  class tend to be shorter than office conventions, with reviews whose mechanics
                  again depend on the jurisdiction in which the building sits. Multi-let estates
                  add service charges for common parts, estate roads and security, and the quality
                  of their administration is a real income question rather than a detail.
                </p>
                <p>
                  Two readings discipline the income. Gross figures do not establish a net return
                  once voids, non-recoverables and the repairing burden implied by full repairing
                  leases are counted; and a single-occupier building carries its whole income on
                  one covenant, while a multi-let estate trades covenant concentration for
                  management workload. Neither structure is better — each prices differently, and
                  the analysis must say which one is being bought.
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
                  The class is driven by how goods move. E-commerce fulfilment continues to demand
                  buildings close to the customers they serve, pulling last-mile space into cities.
                  Supply chains reshaped by trade policy and by the search for resilience have
                  pushed manufacturers and distributors to hold more capacity closer to end markets.
                  The scarcity of urban industrial land — squeezed by residential redevelopment on
                  exactly the sites occupiers want — compounds the pressure from the supply side.
                </p>
                <p>
                  Infrastructure completes the picture. Motorway junctions, ports and rail freight
                  interchanges define the corridors where regional distribution wants to sit, and
                  improvements to those networks move the map. None of these forces is a forecast
                  of rents; each is a structural direction observable in where occupiers go and
                  why, and each is best read against a specific building and catchment rather than
                  a headline.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Investment considerations
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Industrial investment appeals to a particular aspiration: wealth built from the
                  unglamorous machinery of the economy, where income follows the physical movement
                  of goods rather than fashion. The underwriting order runs — covenant depth first,
                  because occupiers range widely; building condition and the repairing obligations
                  second, because full repairing leases only protect income when the occupier can
                  actually maintain; environmental legacy third, because contamination discovered
                  late is a cost discovered late; and the land question fourth, because alternative
                  use value shapes both the downside and the exit.
                </p>
                <p>
                  Single-occupier versus multi-let is the portfolio decision the class keeps
                  offering. A big-box distribution asset is a covenant trade with management
                  simplicity; a multi-let urban estate is a management trade with granular income.
                  The{' '}
                  <Link href="/united-kingdom/invest/industrial-investment" className={INLINE_LINK}>
                    industrial investment page
                  </Link>{' '}
                  develops the frame, and the{' '}
                  <Link href="/united-kingdom/rent/industrial" className={INLINE_LINK}>
                    industrial leasing page
                  </Link>{' '}
                  carries the occupier’s side of the market.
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
                  Obsolescence in this class is operational rather than cosmetic. A building can be
                  structurally sound and still unlettable if its power, height, floor or yard no
                  longer meet the processes occupiers now run, and bringing it back to relevance is
                  capital expenditure without certainty. Tenant dependency is the second exposure:
                  a single-occupier asset loses all of its income at one default, and
                  machinery-dependent occupiers can fail quickly when their own order books turn.
                </p>
                <p>
                  Environmental liability deserves its own caution. Historic uses leave
                  contamination in the ground, remediation obligations in the schedules and
                  insurances that must be read before exchange rather than after. Lease-end
                  dilapidations and make-good can be contested and slow, and vacant industrial
                  buildings attract squatting, theft and deterioration faster than most commercial
                  stock. The class also faces competition from land: the same attributes that make
                  an urban site valuable to an occupier make it valuable to a housebuilder, and
                  that tension cuts both ways across a holding period.
                </p>
                <p>
                  The jurisdictional note applies here as everywhere. Lease law, repairing
                  conventions and environmental enforcement differ across England, Wales, Scotland
                  and Northern Ireland, and the regime governing a specific asset is confirmed in
                  transaction work rather than assumed from a page.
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
              <h2 className={H2}>Where the class operates</h2>
              <p className={`${BODY} mt-6`}>
                Industrial and logistics assets sit where the geography of moving goods puts them:
                along motorway corridors, around ports and airports, beside rail freight routes,
                and in the urban fringes where last-mile economics work. The desk’s city pages
                reflect that geography, with{' '}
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
                <Link href="/united-kingdom/locations/liverpool" className={INLINE_LINK}>
                  Liverpool
                </Link>{' '}
                each combining their industrial heritage with the dataset recorded for the city
                today, and{' '}
                <Link href="/united-kingdom/locations/bristol" className={INLINE_LINK}>
                  Bristol
                </Link>{' '}
                carrying the corridor toward the south-west.
              </p>
            </div>

            <div className={`${BODY} mt-14 max-w-2xl space-y-6`}>
              <p>
                The{' '}
                <Link href="/united-kingdom/locations" className={INLINE_LINK}>
                  locations hub
                </Link>{' '}
                indexes the full coverage. Within any city, the choice between urban estate,
                last-mile unit and corridor distribution is a choice about the occupier’s economics
                rather than the postcode’s prestige, and it is made asset by asset.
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
              <h2 className={H2}>Available industrial and logistics properties in the dataset</h2>
              <p className={`${BODY} mt-6`}>
                The grid below is filtered to industrial records in Murivest Group Ltd’s managed
                dataset whose status is recorded as available. It is a schedule of instructions
                rather than a census of the market: buildings appear as they are mandated and are
                amended or withdrawn as engagements progress. Because the dataset’s industrial
                filter also serves the warehousing page, readers comparing the two should read the
                records themselves rather than the category label.
              </p>
            </div>

            <div className={`${BODY} mt-14 max-w-2xl space-y-6`}>
              <p>
                Premises to lease, with terms and process explained for occupiers, sit on the{' '}
                <Link href="/united-kingdom/rent/industrial" className={INLINE_LINK}>
                  industrial leasing page
                </Link>
                ; the commercial category as a whole sits on the{' '}
                <Link href="/united-kingdom/listings/commercial-property" className={INLINE_LINK}>
                  commercial property listings
                </Link>{' '}
                page. A stated requirement — use class, power, area, corridor — reaches the desk’s
                instructed set faster than browsing.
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
                  The page stays qualitative on purpose: no rent, take-up or pipeline figures appear
                  here, because figures without their source and date mislead rather than inform.
                  Sector commentary with its references attached is published on the{' '}
                  <Link href="/united-kingdom/research" className={INLINE_LINK}>
                    research pages
                  </Link>
                  , and the structural view of the year — including how supply chains are reshaping
                  demand — sits on the{' '}
                  <Link href="/united-kingdom/market-outlook" className={INLINE_LINK}>
                    market outlook
                  </Link>{' '}
                  page. Read the numbers there, where they carry their provenance.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Murivest and the industrial and logistics sector
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Murivest Group Ltd works in the class by mandate: acquisition and disposal
                  representation for investors, and search and negotiation for occupiers, with each
                  engagement accepted individually and verified through KYC and AML checks. The
                  firm does not pool capital and does not provide regulated financial advice; its
                  work is representation, research and transaction management carried out by the
                  United Kingdom desk.
                </p>
                <p>
                  Whether the requirement is a multi-let estate, a single distribution building or
                  an urban unit for a growing trade, the first step is a stated requirement and a
                  conversation. Assets instructed but not yet published are discussed through the
                  desk rather than shown on a page.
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
                  “Industrial value begins with what the land allows — power, access and space
                  cannot be retrofitted cheaply.”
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
