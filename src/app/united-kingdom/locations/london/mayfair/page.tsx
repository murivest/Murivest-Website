/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — LONDON DISTRICT: MAYFAIR (private-office grade)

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
const PAGE_PATH = '/united-kingdom/locations/london/mayfair';
const PAGE_NAME = 'Mayfair Property, London';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Mayfair Property, London | Murivest United Kingdom',
  description: 'Mayfair property through Murivest Group Ltd. Prime central London positioning, luxury residential market, offices, retail and investment considerations.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/locations/london/mayfair' },
  openGraph: {
    title: 'Mayfair Property, London | Murivest United Kingdom',
    description: 'Mayfair property through Murivest Group Ltd. Prime central London positioning, luxury residential market, offices, retail and investment considerations.',
    url: 'https://murivest.com/united-kingdom/locations/london/mayfair',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mayfair Property, London | Murivest United Kingdom',
    description: 'Mayfair property through Murivest Group Ltd. Prime central London positioning, luxury residential market, offices, retail and investment considerations.',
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
  { tag: 'London district', title: 'Docklands', desc: 'The surrounding waterfront district and its converted and new-build stock.', href: '/united-kingdom/locations/london/docklands' },
  { tag: 'London district', title: 'West End', desc: 'The neighbouring district’s offices, retail, hospitality and residential markets.', href: '/united-kingdom/locations/london/west-end' },
  { tag: 'London district', title: 'Stratford', desc: 'The growth district to the north-east, linked by the light railway.', href: '/united-kingdom/locations/london/stratford' },
  { tag: 'London district', title: 'Chelsea', desc: 'The neighbouring district of the Royal Borough, held between the King’s Road and the river.', href: '/united-kingdom/locations/london/chelsea' },
  { tag: 'London district', title: 'Knightsbridge', desc: 'The district between Hyde Park and Belgravia, along the Brompton Road corridor.', href: '/united-kingdom/locations/london/knightsbridge' },
];

const STOCK_ROWS = [
  { k: 'Residential stock', v: 'Georgian and Victorian terraces front the principal streets; mansion blocks hold lateral apartments of a scale the modern market rarely builds; converted townhouses and discreet new infill schemes make up the remainder.' },
  { k: 'Office stock', v: 'The stock is characteristically older and finer — townhouses converted to offices, floors above the retail streets, and a small number of modern infill buildings — and the floors are small by City standards.' },
  { k: 'Retail', v: 'The trade is luxury goods, jewellery, art and antiques, held to the standard that the district’s visitors expect, alongside the hotels, restaurants and private clubs that serve them.' },
  { k: 'Ownership', v: 'Flats are held on leasehold, and the length of the term, the ground rent and the service charge are terms of record that deserve reading in full before commitment; houses may be freehold or leasehold according to their title.' },
  { k: 'Engagement', v: 'Murivest Group Ltd engages by mandate with KYC and AML verification, does not provide regulated financial advice, and publishes nothing confidential in any listing or structured data.' },
];

/* ─── MAIN PAGE ───────────────────────────────────────────────── */

export default async function MayfairLocationPage() {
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
              <span className="text-white/80">Mayfair</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>London — Prime central</Eyebrow>
              <h1 className={H1}>Mayfair Property, London</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Mayfair is the prime residential and commercial district of central London, held within the City of Westminster between Hyde Park, Oxford Street and Regent Street. This page reads the district as a property market in the register its buyers prefer — evidence before adjectives: the position and what it confers, the residential stock, the offices, the retail character and the considerations that govern a private acquisition there.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link href="/united-kingdom/register-interest" className={BTN_ON_DARK}>
                  Register interest discreetly
                </Link>
                <Link href="/united-kingdom/locations/london/west-end" className={BTN_GHOST_DARK}>
                  West End
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            DISTRICT MANIFESTO — position, key facts, the district line.
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Position</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>
              Prime central London positioning
            </h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Mayfair sits within the City of Westminster, bounded by Hyde Park to the west, Oxford Street to the north, Regent Street to the east and St James’s toward the south. The ground it holds is among the earliest streets in the west of London to have been laid out for the families who moved there, and the plan survives: terraces arranged around private garden squares, the green of Mount Street and Berkeley Square, and the park at the district’s western edge. Position, in Mayfair, is a matter of record rather than of invention — the squares, the park and the neighbouring districts can be walked in an afternoon.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  What the position confers is access with quiet. Green Park and Bond Street stations serve the district, the Elizabeth line calls at Bond Street, and the park, the West End retail streets and the financial quarter of St James’s and the City beyond are within a short journey. Yet the interior streets hold little through-traffic, the gardens are held for residents’ keys, and the district keeps a residential hush that its central position would not lead a visitor to expect.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  For property purposes, that combination is the district’s case: ground that cannot be added to, held in a legal and architectural inheritance, within reach of everything the capital offers and removed from most of what it imposes. It is the reason the district has held its standing across generations of buyers, and the reason asset selection within it rewards care.
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {[
                    {
                      title: 'Bounds',
                      desc: 'Bounded by Hyde Park to the west, Oxford Street to the north, Regent Street to the east and St James’s toward the south.',
                    },
                    {
                      title: 'Access with quiet',
                      desc: 'Green Park and Bond Street stations serve the district, the Elizabeth line calls at Bond Street, and the park, the West End retail streets and the financial quarter of St James’s and the City beyond are within a short journey.',
                    },
                    {
                      title: 'The case',
                      desc: 'Ground that cannot be added to, held in a legal and architectural inheritance, within reach of everything the capital offers and removed from most of what it imposes.',
                    },
                    {
                      title: 'Market depth',
                      desc: 'A substantial share of the best stock is offered quietly, to parties already known to the market, and the published listings are the visible fraction of a deeper set of engagements.',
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
                In a district where the best assets rarely reach the open market, the relationship is the inventory.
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
                The luxury residential market
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>The residential stock is inherited rather than generated. Georgian and Victorian terraces front the principal streets; mansion blocks hold lateral apartments of a scale the modern market rarely builds; converted townhouses and discreet new infill schemes make up the remainder. The garden squares — accessible by residents’ key — give the flats around them the outside space a central district cannot otherwise offer, and the apartments overlooking them trade accordingly. Houses are few relative to flats, and the largest of them rarely reach the open market at all.</p>
                <p>Ownership follows the patterns of prime central London under the law of England and Wales. Flats are held on leasehold, and the length of the term, the ground rent and the service charge are terms of record that deserve reading in full before commitment; houses may be freehold or leasehold according to their title. Service charges in managed buildings and on the squares are material, and their governance — who manages, to what standard, at whose cost — is part of the asset as much as the plasterwork.</p>
                <p>The buyers are domestic and international in roughly equal measure, and many transact privately. Discretion shapes the market’s visible depth: a substantial share of the best stock is offered quietly, to parties already known to the market, and the published listings are the visible fraction of a deeper set of engagements. Buyers who read only the open market read a partial one, which is why the confidential route at the foot of this page exists.</p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                The office environment
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>Offices in Mayfair occupy a quieter register than the City’s. The stock is characteristically older and finer — townhouses converted to offices, floors above the retail streets, and a small number of modern infill buildings — and the floors are small by City standards. The occupiers match the stock: private banks and wealth managers, legal and accounting practices serving private clients, family investment vehicles, and the galleries and dealers whose trade belongs to the district. Occupiers who need large floors or deep technical services take them in the City or the West End fringe; occupiers who need address, privacy and a client-facing room take them here.</p>
                <p>Occupation follows the lease patterns of England and Wales — term, review, service charge and repair — with terms shaped by the character of the building. Serviced and managed space has grown in the district as elsewhere, letting firms commit for shorter terms in buildings whose running costs are handled for them. The reading for an occupier is straightforward and evidential: what use the building holds, what the lease commits, what the service charge covers, and whether the address earns its cost for the practice in view.</p>
                <p>For investors, the district’s office income behaves like its residential market in one respect: buildings of character, let to stable private-client occupiers, change hands less often than the wider market and reward documentation read carefully. The commercial listings and letting routes carry what is currently published; the desk carries the rest under its disclosure rules.</p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Retail character
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>The retail character of Mayfair is set by Bond Street and by the quieter streets around Mount Street and the squares. The trade is luxury goods, jewellery, art and antiques, held to the standard that the district’s visitors expect, alongside the hotels, restaurants and private clubs that serve them. The galleries and auction rooms belong to the same economy: the district trades in objects of consequence as well as in clothing and watches, and the property market for retail units reflects the rarity of the ground they sit on.</p>
                <p>Leasing in this tier works differently from the high street. Units are few, commitments are long, and the fit-out standard expected of an occupier is part of the transaction. Landlords curate the mix — a street character is maintained deliberately — and an occupier is admitted to it as much as let to it. The trading test is the district’s own: the clientele the address brings, the neighbours it holds and the rent the trade can carry, read together.</p>
                <p>For the residential market, the retail character is an amenity rather than a neighbour: the shops and galleries answer daily life at the standard the district’s residents expect, and the visitor economy they draw gives the restaurants and hotels their week. It is part of what the position confers, and part of what a buyer is buying into.</p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Investment considerations
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>The households that acquire here are pursuing something specific: a holding of consequence in one of the few districts where ground cannot be added, held for use now and for the family later. The pursuit is legitimate and the market is real; the discipline that protects it is documentary. The considerations below are stated plainly, in the order a careful buyer meets them.</p>
                <p>Asset selection comes first, because the district’s stock varies more than its address: building quality, aspect, floor, the terms of the title. Ownership clarity follows — lease length, ground rent, service charge, the governance of the building and the squares — all read in the documentation before commitment, under the law of England and Wales. Privacy is handled structurally rather than incidentally: many of the best assets trade off-market, disclosure follows authorisation, and an acquisition conducted quietly is conducted well when the process around it is disciplined. Resale liquidity at this tier is thinner than the wider market’s, and the evidence of that is the pace at which comparable assets change hands, which can be verified before a purchase rather than discovered after. International buyers carry currency exposure and a tax regime of their own to understand, and estimates attached to any asset — rental or otherwise — remain estimates until facts replace them.</p>
                <p>Murivest Group Ltd engages by mandate with KYC and AML verification, does not provide regulated financial advice, and publishes nothing confidential in any listing or structured data. The route for a private enquiry is the <Link href="/united-kingdom/register-interest" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">register-interest page</Link>; the district context sits on the <Link href="/united-kingdom/locations/london" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">London city page</Link> and the <Link href="/united-kingdom/market-outlook/london" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">London market outlook</Link>.</p>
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
                <p>The records below are the properties currently published as available from Murivest Group Ltd’s managed dataset for the city, shown as supplied and linking to their detail pages. Readers of this page should hold one fact in view: the district’s deeper market transacts privately, under authorisation, and a published absence is not a market absence. The residential and commercial listings carry the wider published record, and the confidential route carries the rest for readers whose interest is qualified.</p>
                <p>A stated requirement — a house facing a square, a lateral apartment of a given scale, a floor above the retail core — is worked against the full dataset and the private market as instructed, which is how searches at this tier are properly run.</p>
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
                <p>The development records currently published for the city are set out below, with status, completion and pricing as supplied by each record. Prime schemes in central districts appear here only as their records authorise publication; a development’s own page carries its configurations, availability and documentation in full. Buying from plan at this tier adds the developer’s record and the build’s completion to the documentary reading, and the developments pages set out what each scheme supplies.</p>
                <p>Where a scheme of a particular character is sought and none is published, the requirement is registered and worked against the pipeline under the same discipline of authorisation and verification.</p>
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
            RELATED PAGES — Mayfair routes
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Mayfair routes</Eyebrow>
              <h2 className={H2}>Related pages</h2>
            </div>

            <div className="mt-16">
              {[
                { title: 'Residential listings', desc: 'Residential property currently published across the United Kingdom.', href: '/united-kingdom/listings/residential-property' },
                { title: 'Commercial listings', desc: 'Commercial property currently published across the United Kingdom.', href: '/united-kingdom/listings/commercial-property' },
                { title: 'Register interest', desc: 'The confidential route for private enquiries, held under disclosure controls.', href: '/united-kingdom/register-interest' },
              ].map((r, i) => (
                <IndexRow
                  key={r.href}
                  n={i + 1}
                  title={r.title}
                  desc={r.desc}
                  href={r.href}
                  last={i === 2}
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
