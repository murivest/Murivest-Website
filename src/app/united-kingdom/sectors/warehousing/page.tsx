import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';
import { client } from '@/sanity/lib/client';
import { urlFor } from '@/sanity/lib/image';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/sectors/warehousing';
const PAGE_NAME = 'Warehousing Property in the United Kingdom';

export const metadata: Metadata = {
  title: 'Warehousing Property in the United Kingdom | Murivest',
  description: 'Warehousing property in the United Kingdom — building specification, storage and fulfilment occupiers, income, drivers, risks and available warehouse space.',
  alternates: { canonical: `${SITE_URL}${PAGE_PATH}` },
  openGraph: {
    title: 'Warehousing Property in the United Kingdom | Murivest',
    description: 'Warehousing property in the United Kingdom — building specification, storage and fulfilment occupiers, income, drivers, risks and available warehouse space.',
    url: `${SITE_URL}${PAGE_PATH}`,
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Warehousing Property in the United Kingdom | Murivest',
    description: 'Warehousing property in the United Kingdom — building specification, storage and fulfilment occupiers, income, drivers, risks and available warehouse space.',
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
    title: 'Clear height',
    desc: 'Racking, mezzanines and automation all scale with it, which is why height is the headline specification.',
  },
  {
    title: 'Doors and yards',
    desc: 'Dock doors, level access and yard circulation decide how quickly vehicles turn around.',
  },
  {
    title: 'The envelope',
    desc: 'Insulation, roof condition and energy performance now shape running costs and the rent conversation directly.',
  },
  {
    title: 'Fit',
    desc: 'A building whose height, grid and doors match an operator’s processes is hard to leave; one that only just serves the operation is vacated the moment a better box appears.',
  },
];

const INCOME_NOTES = [
  {
    k: 'Review mechanics',
    v: 'Open market, index-linked or fixed steps — the mechanism chosen materially changes the shape of the income over the term.',
  },
  {
    k: 'Energy in the rent',
    v: 'Buildings with poor envelopes face occupier pressure on heat, light and refrigeration economics, and that pressure arrives through the rent conversation.',
  },
  {
    k: 'Single-let or multi-let',
    v: 'A big shed on one covenant is simple to manage and concentrated in risk; subdivided stock spreads the covenant but adds partitions, shared yards and administration.',
  },
];

const RELATED_ROUTES = [
  { title: 'Warehouses to let', desc: 'Leasing warehouse space — specification, terms and the operator process.', href: '/united-kingdom/rent/warehouses' },
  { title: 'Industrial investment', desc: 'The acquisition frame that covers warehouse assets within the class.', href: '/united-kingdom/invest/industrial-investment' },
  { title: 'Industrial and logistics', desc: 'The wider asset-class page — occupiers, supply chains and land.', href: '/united-kingdom/sectors/industrial-logistics' },
  { title: 'Commercial property for sale', desc: 'The disposal side of the dataset across commercial categories.', href: '/united-kingdom/commercial-property-for-sale' },
  { title: 'Research', desc: 'Sourced, dated commentary on logistics demand and buildings.', href: '/united-kingdom/research' },
  { title: 'Contact the United Kingdom desk', desc: 'State an operational requirement and reach the instructed set.', href: '/united-kingdom/contact' },
];

export default async function WarehousingSectorPage() {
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
              <span className="text-white/80">Warehousing</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Sectors — Warehousing</Eyebrow>
              <h1 className={H1}>Warehousing Property in the United Kingdom</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Warehousing is the building-stock dimension of the industrial sector — the sheds
                themselves: bulk storage buildings, distribution warehouses, fulfilment centres,
                cold stores and self-storage facilities, each defined above all by its
                specification.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                  Discuss a warehouse requirement or acquisition
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            I — THE STOCK DEFINED (dark manifesto)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>The stock defined</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>
              What warehousing covers, and how the buildings are specified
            </h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Where the{' '}
                  <Link
                    href="/united-kingdom/sectors/industrial-logistics"
                    className={DARK_INLINE_LINK}
                  >
                    industrial and logistics page
                  </Link>{' '}
                  treats the wider asset class of making and moving goods, this page is about the
                  box: its height, its floor, its power, its doors and its yards, and the standards
                  the modern occupier expects those features to meet.
                </p>

                <h3 className={`${SEASONS} mb-5 mt-12 text-xl leading-[1.3] text-[#F8F7F4] md:text-2xl`}>
                  What the stock covers
                </h3>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  The warehousing stock spans several distinct building types that share little
                  beyond keeping goods under cover. Bulk storage buildings hold palletised goods
                  with minimal handling; distribution warehouses add sorting, staging and vehicle
                  movement around the storage; fulfilment centres compress the same functions
                  around people and pick lines; cold stores wrap the whole in refrigeration; and
                  self-storage divides a building into hundreds of small let spaces run as an
                  operating business. Each type prices on different features, and treating them as
                  one undifferentiated category is the first mistake the sector punishes.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  What the types share is the discipline of specification. A warehouse is measured
                  from the floor to the underside of its structure and priced against the
                  operations its dimensions can still serve, which is why two buildings of
                  identical footprint can differ sharply in what they are worth to an occupier.
                </p>

                <h3 className={`${SEASONS} mb-5 mt-12 text-xl leading-[1.3] text-[#F8F7F4] md:text-2xl`}>
                  Asset characteristics — reading the specification
                </h3>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Clear internal height is the headline specification, because racking, mezzanines
                  and automation all scale with it. Floor loading and flatness decide what the
                  floor can carry; column grids decide whether the space works or fights its user;
                  dock doors, level-access doors and the ratio of doors to floor area decide how
                  quickly vehicles turn around. Yards — their depth, circulation and parking —
                  determine whether articulated vehicles operate safely, and power capacity
                  determines whether the building can support modern handling equipment and
                  refrigeration at all.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  The envelope matters increasingly as well. Insulation, roof condition and energy
                  performance now shape running costs directly, and the gap between the newest
                  stock and the older generation is measured in both specification and energy
                  bills. Reading a warehouse is therefore a technical exercise — survey, measure,
                  cost — and the particulars are the beginning of that exercise rather than its
                  conclusion.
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
              <h2 className={H2}>Who runs warehouses, and how the income is structured</h2>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Tenant and occupier profile
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Warehouse occupiers are operators of logistics rather than tenants of space in
                  the passive sense. Retailers occupy their own distribution sheds directly;
                  third-party logistics companies run buildings on behalf of those retailers and on
                  their own account; fulfilment operators manage people-intensive operations built
                  around the building’s doors and columns; cold-chain specialists take refrigerated
                  stock on long, technical leases; and self-storage companies occupy as operating
                  businesses whose income is the customer, not the lease. Covenant quality ranges
                  from household names to local operators, and it is read accordingly.
                </p>
                <p>
                  Occupier attachment follows the fit between operation and specification. A
                  building whose height, grid and doors match an operator’s processes is hard to
                  leave, because replacing that fit is expensive; a building that only just serves
                  the operation is vacated the moment a better box appears. The lease-end question
                  in warehousing is therefore a specification question in disguise.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Income structures
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Income is reserved on lease, typically on full repairing and insuring terms, with
                  the occupier carrying the operational costs of the building it runs. Reviews
                  follow the lease’s mechanism — open market, index-linked where agreed, or fixed
                  steps — and the mechanism chosen materially changes the shape of the income over
                  the term. Energy costs have entered the negotiation directly: buildings with poor
                  envelopes face occupier pressure on heat, light and refrigeration economics, and
                  that pressure arrives through the rent conversation.
                </p>
                <p>
                  The structural choice, again, is single-occupier against multi-let. A big shed on
                  one covenant is simple to manage and concentrated in risk; subdivided stock
                  spreads the covenant but adds partitions, shared yards and administration. Gross
                  figures do not establish a net return in either structure until voids, recoveries
                  and the repairing reality behind full repairing leases are counted — the same
                  discipline that governs the wider sector, applied to a building type where the
                  repairing reality is large.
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
                  Demand for the stock follows the modernisation of logistics operations.
                  Automation needs height and power; e-commerce needs throughput measured in doors
                  and yards rather than square area alone; energy performance standards and cost
                  pressure reward the well-insulated envelope; and the supply of buildings that
                  meet the full modern threshold remains limited relative to the demand for them.
                  Older stock does not disappear from the market — it migrates to occupiers for
                  whom price outweighs specification, which keeps both ends of the market working,
                  at different rents and with different risks.
                </p>
                <p>
                  Location enters through operations rather than prestige: motorway junctions,
                  ports and rail terminals define where large stock wants to sit, while urban
                  fulfilment wants proximity to the people it serves. Both patterns are structural
                  and observable in occupier behaviour, and neither substitutes for reading a
                  specific building against its own market.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Investment considerations
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  The aspiration behind warehouse investment is income durability through
                  usefulness — a building that earns because an operator’s processes genuinely fit
                  it. Underwriting therefore runs through the specification in a fixed order:
                  height, floor, grid, doors, yards and power first, because they decide the
                  occupier pool; covenant and lease mechanics second; the building’s energy profile
                  and the capital programme it implies third; and the exit depth of the format
                  fourth, because big-box stock trades to a different buyer pool than multi-let
                  urban units.
                </p>
                <p>
                  Two disciplines protect the position. Measure the building rather than trust the
                  brochure, because specification errors compound through the whole model; and
                  judge the rent against the operator’s economics, because a rent that the
                  occupier’s operation cannot carry is a vacancy on a delay. The{' '}
                  <Link href="/united-kingdom/invest/industrial-investment" className={INLINE_LINK}>
                    industrial investment page
                  </Link>{' '}
                  frames the acquisition, and the{' '}
                  <Link href="/united-kingdom/rent/warehouses" className={INLINE_LINK}>
                    warehouse leasing page
                  </Link>{' '}
                  carries the occupier’s process.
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
                  The sector’s defining risk is specification obsolescence. Stock below the modern
                  thresholds of height, power and efficiency does not let to the operators driving
                  the market, and lifting an older building to relevance is a capital programme
                  whose return depends on a demand that may not reach the building’s location.
                  Energy cost is the quieter version of the same risk: a poor envelope turns every
                  movement in energy prices into a negotiation with the occupier.
                </p>
                <p>
                  Occupier churn concentrates at lease end, where the fit between operation and
                  specification is retested; make-good and dilapidations disputes in technical
                  buildings are slow and contested; and new development can oversupply a corridor,
                  leaving competing sheds to compete on terms rather than specification. Asbestos
                  and other legacy materials in older structures carry survey and removal costs
                  that must be priced before exchange, not after. The jurisdictional note applies
                  as throughout the sector: lease law and repairing conventions differ across
                  England, Wales, Scotland and Northern Ireland, and the governing regime is
                  confirmed in transaction work.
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
              <h2 className={H2}>Where the stock sits and why</h2>
              <p className={`${BODY} mt-6`}>
                Warehousing clusters where vehicle economics put it: beside motorway junctions,
                around ports and airports, and along the ring routes of the large conurbations.
                The desk’s city pages reflect that pattern —{' '}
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
                each combine corridor position with the dataset recorded for the city, and the{' '}
                <Link href="/united-kingdom/locations" className={INLINE_LINK}>
                  locations hub
                </Link>{' '}
                indexes the full coverage.
              </p>
            </div>

            <div className={`${BODY} mt-14 max-w-2xl space-y-6`}>
              <p>
                Within a city, the choice between a big-box shed on the corridor and an urban unit
                inside the conurbation is a choice between two different occupier economies. Both
                belong to the stock; they are bought, let and managed differently, and the pages
                and records treat them as what they are — different assets in one category.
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
              <h2 className={H2}>Available warehousing in the dataset</h2>
              <p className={`${BODY} mt-6`}>
                The grid below is filtered to industrial records in Murivest Group Ltd’s managed
                dataset whose status is recorded as available — the same dataset filter that serves
                the industrial and logistics page, because the records themselves carry the detail
                that distinguishes a warehouse from a factory. Read the particulars, and the
                specification, rather than the category label. Availability reflects instructions
                as engagements permit, and records are amended or withdrawn as engagements
                progress.
              </p>
            </div>

            <div className={`${BODY} mt-14 max-w-2xl space-y-6`}>
              <p>
                Warehouse space to lease, with the occupier’s process and terms set out, sits on
                the{' '}
                <Link href="/united-kingdom/rent/warehouses" className={INLINE_LINK}>
                  warehouse leasing page
                </Link>
                ; the commercial category as a whole is on the{' '}
                <Link href="/united-kingdom/listings/commercial-property" className={INLINE_LINK}>
                  commercial property listings
                </Link>{' '}
                page. For a specific operational requirement — height, power, doors, location —
                the desk is the faster route than browsing.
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
                  No market statistics appear on this page, by design and on principle: figures
                  without their source and date mislead rather than inform, and specification
                  commentary is poorer for borrowed numbers. The desk’s published work — including
                  commentary on logistics demand and building standards — sits on the{' '}
                  <Link href="/united-kingdom/research" className={INLINE_LINK}>
                    research pages
                  </Link>
                  , each item with its references attached, and the structural view of the year is
                  on the{' '}
                  <Link href="/united-kingdom/market-outlook" className={INLINE_LINK}>
                    market outlook
                  </Link>{' '}
                  page. Read figures there, where their provenance travels with them.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Murivest and the warehousing sector
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Murivest Group Ltd works in the stock by mandate — acquisition and disposal
                  representation for investors, and search and negotiation for operators — with
                  engagements accepted individually, verified through KYC and AML checks, and
                  worked by the United Kingdom desk. The firm does not pool capital and does not
                  provide regulated financial advice; its contribution is representation, research
                  and transaction management.
                </p>
                <p>
                  Because specification is the sector’s currency, the desk’s first questions are
                  technical ones, and its first answers are measured rather than quoted. A stated
                  operational requirement, brought to the desk, reaches the instructed set —
                  including buildings not yet published — faster than any search page can.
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
                  “A warehouse is measured from the floor to the underside of its frame — and
                  priced against the operations its specification can still serve.”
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
