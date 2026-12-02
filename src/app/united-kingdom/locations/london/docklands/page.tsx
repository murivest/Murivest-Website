/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — LONDON DISTRICT: DOCKLANDS (private-office grade)

   Restyled to align 1:1 with the delivered United Kingdom design system: dark
   page hero, dark district manifesto with key-facts rail, hairline district
   analysis, gap-px district grid, listing and development record grids,
   numbered related-pages index, closing desk block. All original content,
   Sanity queries and JSON-LD preserved verbatim.

   Fonts:   The Seasons (headings) — self-hosted via @font-face with a serif
            fallback stack. Times New Roman (body copy) — system font.
            Jost 300/400 (eyebrows, labels, buttons, breadcrumb, FAQ chrome).
   Palette: hero #17251D · ivory #F8F7F4 · border #E5E2DC · ink #2C2C2C ·
            muted #5A5A5A · bronze #8B7355 · gold #C9A87C · deep green #0B3D2E.
─────────────────────────────────────────────────────────────────────────────── */

import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';
import { client } from '@/sanity/lib/client';
import { urlFor } from '@/sanity/lib/image';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/locations/london/docklands';
const PAGE_NAME = 'Docklands Property, London';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Docklands Property, London | Murivest United Kingdom',
  description: 'Docklands property through Murivest Group Ltd. Waterfront location, commercial history, residential development, transport links and property characteristics.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/locations/london/docklands' },
  openGraph: {
    title: 'Docklands Property, London | Murivest United Kingdom',
    description: 'Docklands property through Murivest Group Ltd. Waterfront location, commercial history, residential development, transport links and property characteristics.',
    url: 'https://murivest.com/united-kingdom/locations/london/docklands',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Docklands Property, London | Murivest United Kingdom',
    description: 'Docklands property through Murivest Group Ltd. Waterfront location, commercial history, residential development, transport links and property characteristics.',
  },
};

const cityName = 'London';

const PROPERTY_QUERY = `*[_type == "ukProperty" && country == "united-kingdom" && city == $city && status == "Available" && (!(defined(publicationStatus)) || publicationStatus != "archived")] | order(coalesce(publicationDate, _createdAt) desc) [0...6] { title, slug, subtitle, location, city, region, type, assetType, listingType, status, price, "netYield": yield, sqft, mainImage, publicationDate }`;

const DEVELOPMENT_QUERY = `*[_type == "ukDevelopment" && city == $city && (!(defined(publicationStatus)) || publicationStatus != "archived")] [0...6] { developmentName, slug, developerName, developmentType, city, region, developmentStatus, expectedCompletionDate, startingPrice, currency, pricingDescription, mainImage, "configCount": count(configurations) }`;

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

type DevelopmentSummary = {
  developmentName: string;
  slug: { current: string };
  developerName?: string | null;
  developmentType?: string | null;
  city?: string | null;
  region?: string | null;
  developmentStatus?: string | null;
  expectedCompletionDate?: string | null;
  startingPrice?: number | string | null;
  currency?: string | null;
  pricingDescription?: string | null;
  mainImage?: unknown;
  configCount?: number | null;
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', name: 'Murivest Group Ltd', url: SITE_URL, slogan: 'Principal Intelligence in Institutional Real Estate' },
    { '@type': 'WebPage', name: PAGE_NAME, url: `${SITE_URL}${PAGE_PATH}` },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'United Kingdom', item: `${SITE_URL}/united-kingdom` },
      { '@type': 'ListItem', position: 3, name: 'Locations', item: `${SITE_URL}/united-kingdom/locations` },
      { '@type': 'ListItem', position: 4, name: 'London', item: `${SITE_URL}/united-kingdom/locations/london` },
      { '@type': 'ListItem', position: 5, name: PAGE_NAME, item: `${SITE_URL}${PAGE_PATH}` },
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

/* ─── NON-GOOGLE FONTS ────────────────────────────────────────── */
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

/* ─── HERO MOTION ─────────────────────────────────────────────── */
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

/* ─── PRESENTATIONAL PIECES ───────────────────────────────────── */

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

function DevelopmentCard({ d }: { d: DevelopmentSummary }) {
  const img = safeImageUrl(d.mainImage, d.developmentName);
  const price =
    typeof d.startingPrice === 'number'
      ? new Intl.NumberFormat('en-GB', {
          style: 'currency',
          currency: d.currency || 'GBP',
          maximumFractionDigits: 0,
        }).format(d.startingPrice)
      : d.startingPrice
        ? String(d.startingPrice)
        : null;
  const completion = d.expectedCompletionDate
    ? new Date(d.expectedCompletionDate).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : null;
  return (
    <Link
      href={`/united-kingdom/developments/${d.slug.current}`}
      className={`group block ${FOCUS}`}
    >
      <div className="relative mb-6 aspect-[16/10] overflow-hidden border border-[#E5E2DC] bg-[#EAE7DF]">
        {img ? (
          <img
            src={img}
            alt={d.developmentName}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : null}
      </div>
      <div className="mb-3 flex items-center gap-3">
        <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#8B7355]">
          {d.developmentStatus ?? 'Development'}
        </span>
        <span className="h-[1px] w-3 bg-[#E5E2DC]" aria-hidden="true" />
        <span className="text-[11px] text-[#5A5A5A]/70">
          {d.developmentType ?? 'United Kingdom'}
        </span>
      </div>
      <h3
        className={`${SEASONS} mb-3 text-[19px] leading-[1.35] text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8B7355]`}
      >
        {d.developmentName}
      </h3>
      <p className="tnr text-[13px] leading-[1.7] text-[#5A5A5A]">
        {[d.developerName, d.city, d.region].filter(Boolean).join(' · ') || 'United Kingdom'}
      </p>
      <p className="tnr mt-1 text-[13px] leading-[1.7] text-[#5A5A5A]">
        {[
          price ? `From ${price}` : null,
          completion ? `Completion ${completion}` : null,
          typeof d.configCount === 'number' && d.configCount > 0
            ? `${d.configCount} configuration${d.configCount === 1 ? '' : 's'}`
            : null,
        ]
          .filter(Boolean)
          .join(' · ')}
      </p>
    </Link>
  );
}

/* ─── CONTENT DATA ────────────────────────────────────────────── */

const SIBLING_DISTRICTS = [
  { tag: 'Capital', title: 'London', desc: 'The parent city page: markets, districts and city-wide availability.', href: '/united-kingdom/locations/london' },
  { tag: 'London district', title: 'Canary Wharf', desc: 'The financial district within Docklands, read in depth.', href: '/united-kingdom/locations/london/canary-wharf' },
  { tag: 'London district', title: 'Mayfair', desc: 'The prime district north of the parks, held within the City of Westminster.', href: '/united-kingdom/locations/london/mayfair' },
  { tag: 'London district', title: 'West End', desc: 'The neighbouring district’s offices, retail, hospitality and residential markets.', href: '/united-kingdom/locations/london/west-end' },
  { tag: 'London district', title: 'Stratford', desc: 'The growth district to the north-east, linked by the light railway.', href: '/united-kingdom/locations/london/stratford' },
  { tag: 'London district', title: 'Chelsea', desc: 'The neighbouring district of the Royal Borough, held between the King’s Road and the river.', href: '/united-kingdom/locations/london/chelsea' },
  { tag: 'London district', title: 'Knightsbridge', desc: 'The district between Hyde Park and Belgravia, along the Brompton Road corridor.', href: '/united-kingdom/locations/london/knightsbridge' },
];

const STOCK_ROWS = [
  { k: 'Converted stock', v: 'Converted warehouse lofts carry the industrial inheritance — masonry and iron structure, deep plans, generous heights — and trade on character that cannot be rebuilt.' },
  { k: 'Purpose-built stock', v: 'Purpose-built apartment schemes range from low-rise blocks around the basins to the towers of the central district, and their specification, amenity and service charge vary accordingly.' },
  { k: 'Ownership', v: 'Flats predominate and are commonly leasehold; houses, where they exist, may be freehold or leasehold; and the managed schemes carry estate and building service charges that deserve reading line by line before commitment.' },
  { k: 'Riverside positions', v: 'The riverside positions — facing open water rather than a street — form their own tier within each format, and the difference between a basin-facing and a road-facing apartment in the same building is a real one in both sale and letting.' },
  { k: 'Rental market', v: 'Rental figures attached to any scheme are estimates until a tenancy is contracted, and gross figures never establish net outcomes — the costs of management, service charge and void sit between them.' },
];

/* ─── MAIN PAGE ───────────────────────────────────────────────── */

export default async function DocklandsLocationPage() {
  const properties = (await client.fetch<ListingSummary[]>(PROPERTY_QUERY, { city: cityName })) ?? [];
  const developments = (await client.fetch<DevelopmentSummary[]>(DEVELOPMENT_QUERY, { city: cityName })) ?? [];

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
                href="/united-kingdom/locations"
                className="transition-colors duration-300 hover:text-[#C9A87C]"
              >
                Locations
              </Link>
              <span aria-hidden="true" className="h-px w-5 bg-white/25" />
              <Link
                href="/united-kingdom/locations/london"
                className="transition-colors duration-300 hover:text-[#C9A87C]"
              >
                London
              </Link>
              <span aria-hidden="true" className="h-px w-5 bg-white/25" />
              <span className="text-white/80">Docklands</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>London — East</Eyebrow>
              <h1 className={H1}>Docklands Property, London</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Docklands is the riverside quarter of east London built around the enclosed docks — Wapping and Limehouse along the river, the Isle of Dogs at the bend, and the Royal Docks to the east. This page describes the district as a property market: the waterfront that organises it, the commercial history that shaped it, the residential development that repopulated it and the characteristics a buyer or investor reads before committing there.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                  Enquire about Docklands
                </Link>
                <Link href="/united-kingdom/listings/residential-property" className={BTN_GHOST_DARK}>
                  Residential listings
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            DISTRICT MANIFESTO — location, key facts, the district line.
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Location</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>
              A waterfront location
            </h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Docklands occupies the east bank of the Thames between the City and the lower reaches of the river. Its geography is made of water: the enclosed docks and basins cut for shipping, the river itself along the western and southern edges, and the inlets and marinas that came with them. Wapping and Limehouse run along the north bank; the Isle of Dogs sits inside the great southern bend of the river; and the Royal Docks extend the district eastward. Streets, bridges and views in the district organise themselves around that water in a way few other parts of London do.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  The waterfront is the district’s property asset and its organising principle. Apartments are positioned to face basins and the river; restaurants and cafés trade on the water edges; footpaths and cycle routes follow the towpath around the docks; and the open character of the water gives lower-density parts of the district a spaciousness their ground area alone would not suggest. The premium attached to a water view is one of the most consistent readings in the local market, and it applies to both sales and lettings.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  Canary Wharf, the financial district, sits within this geography at its centre — a commercial campus built on the same dock land. This page treats the wider Docklands around it; the district page for Canary Wharf carries that market in depth.
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {[
                    {
                      title: 'Geography',
                      desc: 'The enclosed docks and basins cut for shipping, the river itself along the western and southern edges, and the inlets and marinas that came with them.',
                    },
                    {
                      title: 'The water premium',
                      desc: 'The premium attached to a water view is one of the most consistent readings in the local market, and it applies to both sales and lettings.',
                    },
                    {
                      title: 'Canary Wharf',
                      desc: 'The financial district sits within this geography at its centre — a commercial campus built on the same dock land.',
                    },
                    {
                      title: 'The regeneration',
                      desc: 'That circumstance — obsolete commercial infrastructure on irreplaceable ground — is what made the regeneration of Docklands possible.',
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

            <figure className="mt-14 max-w-3xl border-l-2 border-[#C9A87C] pl-8">
              <blockquote
                className={`${SEASONS} text-2xl italic leading-[1.45] text-[#F8F7F4]/90 md:text-3xl`}
              >
                Docklands is the part of London where the water still organises the map.
              </blockquote>
            </figure>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            DISTRICT ANALYSIS — hairline subsections and stock notes.
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>District analysis</Eyebrow>
              <h2 className={H2}>The district in detail</h2>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Commercial history
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>The enclosed docks were built to serve the port of London, and for generations they were among the busiest commercial ground in the world: warehouses, bonded stores, and the trades that lived on shipping. As containerisation moved the port downstream to facilities better suited to it, the enclosed docks declined, and by the late twentieth century the district held vast, empty, water-bound industrial land within reach of the City. That circumstance — obsolete commercial infrastructure on irreplaceable ground — is what made the regeneration of Docklands possible.</p>
                <p>The regeneration that followed rewrote the district’s commercial character. New office districts rose on the old dock land, the largest of them the financial campus at Canary Wharf; warehouses were converted to offices, studios and homes; and the Docklands Light Railway was built to connect ground that the older transport map had never served. Media and publishing businesses moved east along the river as well, taking converted printing and industrial buildings for their own use. What had been single-purpose commercial land became a mixed district.</p>
                <p>Today the commercial economy of Docklands is service-based: the finance and professional employment concentrated at Canary Wharf, the smaller offices and studios across the converted stock, and the retail and hospitality that serve the district’s residents and workers. The commercial history is not past tense, though — it is visible in the buildings, and it is the reason the district holds the ground it does.</p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Residential development
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>Residential development is what brought the population back. The first wave converted the warehouses themselves — lofts with high ceilings, exposed structure and the water views the buildings were never designed to sell. The second wave built new: apartment schemes around the basins and along the river, later rising into the tower developments that now share ground with the office campus. Between the two waves sit the established residential streets and estates that never left the district, which a buyer should read alongside the waterfront stock rather than instead of it.</p>
                <p>For a household, the district offers a particular exchange of city life: high-density, well-connected apartments by the water, within reach of the City and Canary Wharf employment, in return for the management obligations of flat living. Service charges on dock-side and tower schemes are material, tenure is commonly leasehold under the law of England and Wales, and the managed buildings carry the governance that comes with them. Buyers who weigh those obligations at the outset hold them well.</p>
                <p>For investors, the rental market rests on the district’s own employment and on the transport links that widen its catchment. Proximity to work is the product the district rents; the depth of demand follows the occupier base, and concentration risk follows the depth. Rental figures attached to any scheme are estimates until a tenancy is contracted, and gross figures never establish net outcomes — the costs of management, service charge and void sit between them.</p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Transport links
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>The Docklands Light Railway is the district’s own network, built with the regeneration to serve ground the older map had missed: it threads through Wapping, Limehouse, the Isle of Dogs and the Royal Docks and connects them to the City and to Lewisham, Woolwich and Stratford. The Jubilee line serves the district at its eastern edge; the Elizabeth line stations at Canary Wharf and Custom House add direct central connections; London City Airport sits beside the Royal Docks for the short-haul traveller; and river buses run the Thames as the district’s most scenic commute.</p>
                <p>The reading for property is consistent across the district. Access is the variable that made regeneration possible, and access remains the variable that prices the ground: stations on the newer lines carry the deepest catchments, and locations a walk from a station trade differently from those that rely on the bus. For a renter whose workplace is Canary Wharf or the City, the district’s proposition is measured in the journey; for an investor, the same journey is the demand line behind the tenancy.</p>
                <p>Two cautions belong in any transport reading. First, the district’s connectivity is good but asymmetric — some basins and river corners remain a walk from rail, and the walk is part of the price. Second, capacity is shared with the growth the district itself has generated, so the local reading includes what is planned as well as what exists. Both cautions are resolved by the practical route: read the specific location, and confirm the journey it implies.</p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Property characteristics of the district
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>The stock is unusual for London in its variety of provenance. Converted warehouse lofts carry the industrial inheritance — masonry and iron structure, deep plans, generous heights — and trade on character that cannot be rebuilt. Purpose-built apartment schemes range from low-rise blocks around the basins to the towers of the central district, and their specification, amenity and service charge vary accordingly. Around both sit terraces, mansion blocks and estates from the district’s residential past, which carry family housing and lower-rise living the waterfront schemes do not.</p>
                <p>Ownership characteristics follow the stock. Flats predominate and are commonly leasehold; houses, where they exist, may be freehold or leasehold; and the managed schemes carry estate and building service charges that deserve reading line by line before commitment. The riverside positions — facing open water rather than a street — form their own tier within each format, and the difference between a basin-facing and a road-facing apartment in the same building is a real one in both sale and letting.</p>
                <p>For any buyer or investor, the district reading ends in the same place: the specific building, its tenure and its costs, verified before commitment rather than assumed from the district label. The residential and commercial listings carry the current stock; the developments pages carry the schemes being added to it; and the desk applies a stated requirement against both.</p>
              </div>
            </div>

            <KVTable className="mt-14" rows={STOCK_ROWS} />
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            LONDON DISTRICTS (gap-px grid)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Where the desk works</Eyebrow>
              <h2 className={H2}>London districts</h2>
            </div>

            <div className="mt-14 grid gap-px border border-[#E5E2DC] bg-[#E5E2DC] sm:grid-cols-2 lg:grid-cols-4">
              {SIBLING_DISTRICTS.map((l) => (
                <CellCard key={l.href} tag={l.tag} title={l.title} desc={l.desc} href={l.href} />
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            AVAILABILITY
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Availability</Eyebrow>
              <h2 className={H2}>Available properties</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>The records below are the properties currently published as available from Murivest Group Ltd’s managed dataset for the city. Each states what is offered and on what basis and links to its detail page; the grid refreshes as instructions are added, transacted or withdrawn. Docklands records are identified within the city-wide view by their stated location, and the listings routes for residential and commercial property carry the fuller record for each category.</p>
                <p>Where a requirement is specific — a basin-facing apartment, a converted loft, a floor in a managed building — the requirement route through the <Link href="/united-kingdom/contact" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">contact desk</Link> applies it against the dataset and the market directly rather than against what happens to be published at a moment in time.</p>
              </div>
            </div>

            {properties.length > 0 ? (
              <div className="mt-14 grid gap-8 border-t border-[#E5E2DC] pt-14 md:grid-cols-3 lg:gap-10">
                {properties.map((p) => (
                  <ListingCard key={p.slug.current} p={p} />
                ))}
              </div>
            ) : (
              <EmptyNote />
            )}
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            NEW DEVELOPMENTS
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>New build</Eyebrow>
              <h2 className={H2}>Relevant developments</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>The development records currently published for the city are set out below, with status, completion and pricing as supplied by each record. Schemes of interest to Docklands readers — apartment developments around the water and the eastern districts — are identified by their stated location within the city-wide view, and each links to its own page where configurations and documentation are carried in full.</p>
                <p>Buying from plan carries its own considerations — stage payments, build completion, warranty and the service charge structure of a managed building — which the developments pages set out for each scheme. Where a scheme of a particular type is sought and none is published, the requirement route applies as it does for standing stock.</p>
              </div>
            </div>

            {developments.length > 0 ? (
              <div className="mt-14 grid gap-8 border-t border-[#E5E2DC] pt-14 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
                {developments.map((d) => (
                  <DevelopmentCard key={d.slug.current} d={d} />
                ))}
              </div>
            ) : (
              <EmptyNote />
            )}
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            RELATED PAGES — Docklands routes
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Docklands routes</Eyebrow>
              <h2 className={H2}>Related pages</h2>
            </div>

            <div className="mt-16">
              {[
                { title: 'Residential listings', desc: 'Residential property currently published across the United Kingdom.', href: '/united-kingdom/listings/residential-property' },
                { title: 'Commercial listings', desc: 'Commercial property currently published across the United Kingdom.', href: '/united-kingdom/listings/commercial-property' },
              ].map((r, i) => (
                <IndexRow
                  key={r.href}
                  n={i + 1}
                  title={r.title}
                  desc={r.desc}
                  href={r.href}
                  last={i === 1}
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
