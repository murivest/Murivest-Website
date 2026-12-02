import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';
import { client } from '@/sanity/lib/client';
import { urlFor } from '@/sanity/lib/image';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/listings';
const PAGE_NAME = 'Property Listings in the United Kingdom';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'UK Property Listings | Murivest United Kingdom',
  description:
    "Browse UK property listings from Murivest Group Ltd’s managed dataset — commercial, residential, for sale, to let, investment, off-market and auction records.",
  alternates: { canonical: `${SITE_URL}${PAGE_PATH}` },
  openGraph: {
    title: 'UK Property Listings | Murivest United Kingdom',
    description:
      "Browse UK property listings from Murivest Group Ltd’s managed dataset — commercial, residential, for sale, to let, investment, off-market and auction records.",
    url: `${SITE_URL}${PAGE_PATH}`,
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'UK Property Listings | Murivest United Kingdom',
    description:
      "Browse UK property listings from Murivest Group Ltd’s managed dataset — commercial, residential, for sale, to let, investment, off-market and auction records.",
  },
};

const LISTINGS_QUERY = `*[_type == "ukProperty" && country == "united-kingdom" && (!(defined(publicationStatus)) || publicationStatus != "archived")] | order(coalesce(publicationDate, _createdAt) desc) [0...24] {
  title,
  slug,
  subtitle,
  location,
  city,
  region,
  type,
  assetType,
  listingType,
  status,
  price,
  "netYield": yield,
  sqft,
  mainImage,
  publicationDate
}`;

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: 'Murivest Group Ltd',
      url: SITE_URL,
      slogan: 'Principal Intelligence in Institutional Real Estate',
    },
    {
      '@type': 'WebPage',
      name: PAGE_NAME,
      url: `${SITE_URL}${PAGE_PATH}`,
    },
    {
      '@type': 'CollectionPage',
      name: PAGE_NAME,
      url: `${SITE_URL}${PAGE_PATH}`,
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'United Kingdom',
          item: `${SITE_URL}/united-kingdom`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Listings',
          item: `${SITE_URL}${PAGE_PATH}`,
        },
      ],
    },
  ],
};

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

/* ─── STYLES ───────────────────────────────────────────────────── */

const STYLE_BLOCK = `
  :root {
    --charcoal: #2C2C2C;
    --ivory: #F8F7F4;
    --brass: #8B7355;
    --brass-light: #C9A87C;
    --grey: #5A5A5A;
    --hairline: #E5E2DC;
    --white: #FFFFFF;
    --dark: #17251D;
  }
  .seasons { font-family: 'The Seasons', Georgia, 'Times New Roman', serif; }
  .tnr { font-family: 'Times New Roman', Times, Georgia, serif; }
  .font-sans { font-family: 'Montserrat', 'Inter', 'Helvetica Neue', Arial, sans-serif; }

  .hover-lift {
    transition: box-shadow 0.35s ease, transform 0.35s ease, border-color 0.35s ease;
  }
  .hover-lift:hover {
    box-shadow: 0 12px 32px rgba(44, 44, 44, 0.08);
    transform: translateY(-2px);
    border-color: var(--brass);
  }

  .filter-chip {
    transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease;
  }
  .filter-chip:hover {
    background-color: #F8F7F4;
    border-color: var(--brass);
    color: var(--charcoal);
  }
  .filter-chip.active {
    background-color: var(--dark);
    border-color: var(--dark);
    color: #F8F7F4;
  }

  .placard-img {
    transition: transform 0.6s ease;
  }
  .group:hover .placard-img {
    transform: scale(1.04);
  }

  details > summary::-webkit-details-marker { display: none; }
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
`;

const FOCUS =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B7355] focus-visible:ring-offset-2';

/* ─── HELPERS ──────────────────────────────────────────────────── */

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
    console.error(`Invalid Sanity mainImage reference for UK listing "${itemName}".`);
    return null;
  }
  return urlFor(source).width(640).height(420).url();
}

function formatListingType(lt?: string | null) {
  if (lt === 'for-lease') return 'To let';
  if (lt === 'for-sale') return 'For sale';
  return lt ?? 'Property';
}

/* ─── INLINE COMPONENTS ────────────────────────────────────────── */

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <span
        className={`w-7 h-px ${light ? 'bg-[#C9A87C]' : 'bg-[#8B7355]'}`}
        aria-hidden="true"
      />
      <p
        className={`text-[10px] tracking-[0.32em] uppercase font-medium ${
          light ? 'text-[#C9A87C]' : 'text-[#8B7355]'
        }`}
      >
        {children}
      </p>
    </div>
  );
}

function ListingPlacard({ p }: { p: ListingSummary }) {
  const img = safeImageUrl(p.mainImage, p.title);
  const locationLine = [p.location, p.city, p.region].filter(Boolean).join(', ') || 'United Kingdom';
  const metaLine = [p.price, p.netYield ? `Net yield ${p.netYield}` : null, p.sqft]
    .filter(Boolean)
    .join(' · ');

  return (
    <Link
      href={`/united-kingdom/listings/${p.slug.current}`}
      className={`group block border border-[#E5E2DC] bg-white hover-lift ${FOCUS}`}
    >
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden bg-[#EAE7DF]">
        {img ? (
          <img
            src={img}
            alt={p.title}
            loading="lazy"
            className="placard-img h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-[11px] uppercase tracking-[0.2em] text-[#8B7355]/60">
            No image
          </div>
        )}
        {/* Status badge */}
        <div className="absolute left-3 top-3 flex gap-2">
          <span className="bg-[#17251D]/90 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.18em] text-[#F8F7F4]">
            {p.status ?? formatListingType(p.listingType)}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="p-4">
        <div className="mb-2 flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-[#8B7355]">
          <span>{p.assetType ?? p.type ?? 'Property'}</span>
          <span className="h-px w-3 bg-[#E5E2DC]" />
          <span className="text-[#5A5A5A]/70">{formatListingType(p.listingType)}</span>
        </div>

        <h3 className="seasons mb-1.5 text-[17px] leading-[1.3] text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8B7355]">
          {p.title}
        </h3>

        <p className="tnr text-[12.5px] leading-[1.55] text-[#5A5A5A]">{locationLine}</p>

        {metaLine ? (
          <p className="tnr mt-2 text-[13px] font-medium leading-[1.5] text-[#2C2C2C]">{metaLine}</p>
        ) : null}
      </div>
    </Link>
  );
}

/* ─── CATEGORY / FILTER DATA ───────────────────────────────────── */

const QUICK_FILTERS = [
  { label: 'All listings', href: '/united-kingdom/listings' },
  { label: 'Commercial', href: '/united-kingdom/listings/commercial-property' },
  { label: 'Residential', href: '/united-kingdom/listings/residential-property' },
  { label: 'For sale', href: '/united-kingdom/listings/for-sale' },
  { label: 'To let', href: '/united-kingdom/listings/to-let' },
  { label: 'Investment', href: '/united-kingdom/listings/investment-properties' },
  { label: 'New developments', href: '/united-kingdom/listings/new-developments' },
  { label: 'Off-market', href: '/united-kingdom/listings/off-market' },
  { label: 'Auctions', href: '/united-kingdom/listings/auctions' },
  { label: 'Recently added', href: '/united-kingdom/listings/recently-added' },
];

const LISTING_ROUTES = [
  {
    title: 'Commercial property',
    desc: 'Office, retail, industrial, hotel and mixed-use records.',
    href: '/united-kingdom/listings/commercial-property',
  },
  {
    title: 'Residential property',
    desc: 'Houses, flats and apartments for sale and to rent.',
    href: '/united-kingdom/listings/residential-property',
  },
  {
    title: 'For sale',
    desc: 'Acquisition opportunities across commercial and residential.',
    href: '/united-kingdom/listings/for-sale',
  },
  {
    title: 'To let',
    desc: 'Commercial leases and residential tenancies.',
    href: '/united-kingdom/listings/to-let',
  },
  {
    title: 'Investment properties',
    desc: 'Income-producing assets with recorded indicators.',
    href: '/united-kingdom/listings/investment-properties',
  },
  {
    title: 'New developments',
    desc: 'Schemes with developer, location and configuration counts.',
    href: '/united-kingdom/listings/new-developments',
  },
  {
    title: 'Off-market',
    desc: 'Authorised engagements with controlled disclosure.',
    href: '/united-kingdom/listings/off-market',
  },
  {
    title: 'Auctions',
    desc: 'Auction entries with the fields the records supply.',
    href: '/united-kingdom/listings/auctions',
  },
];

/* ─── MAIN PAGE ────────────────────────────────────────────────── */

export default async function ListingsHubPage() {
  const records = await client.fetch<ListingSummary[]>(LISTINGS_QUERY);
  const items = Array.isArray(records) ? records : [];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <style>{STYLE_BLOCK}</style>
      <style>{FONT_CSS}</style>

      <main className="min-h-screen bg-[#F8F7F4] text-[#2C2C2C]">
        {/* ═══════════════════════════════════════════════════════
            TOP BAR — Search + primary filters (LoopNet pattern)
        ═══════════════════════════════════════════════════════ */}
        <div className="sticky top-0 z-40 border-b border-[#E5E2DC] bg-white/95 backdrop-blur-md">
          <div className="mx-auto max-w-[1440px] px-4 py-3 md:px-6 lg:px-8">
            {/* Breadcrumb + title row */}
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <nav
                aria-label="Breadcrumb"
                className={`${jost.className} flex items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-[#5A5A5A]`}
              >
                <Link href="/united-kingdom" className="hover:text-[#8B7355] transition-colors">
                  United Kingdom
                </Link>
                <span className="text-[#E5E2DC]">/</span>
                <span className="text-[#2C2C2C]">Listings</span>
              </nav>
              <p className="text-[11px] tracking-[0.15em] uppercase text-[#8B7355]">
                Managed dataset · Murivest Group Ltd
              </p>
            </div>

            {/* Search row */}
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
              <div className="relative flex-1">
                <input
                  type="search"
                  placeholder="Search by location, asset type, or keyword…"
                  className={`w-full border border-[#E5E2DC] bg-[#F8F7F4] px-4 py-3 text-[14px] text-[#2C2C2C] placeholder:text-[#5A5A5A]/60 ${FOCUS}`}
                  disabled
                  aria-label="Search listings"
                />
                <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[11px] uppercase tracking-[0.15em] text-[#8B7355]">
                  Search
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                <select
                  className={`border border-[#E5E2DC] bg-white px-3 py-3 text-[12px] text-[#2C2C2C] ${FOCUS}`}
                  defaultValue=""
                  aria-label="Property category"
                >
                  <option value="">Category</option>
                  <option>Commercial</option>
                  <option>Residential</option>
                </select>
                <select
                  className={`border border-[#E5E2DC] bg-white px-3 py-3 text-[12px] text-[#2C2C2C] ${FOCUS}`}
                  defaultValue=""
                  aria-label="Transaction type"
                >
                  <option value="">Transaction</option>
                  <option>For sale</option>
                  <option>To let</option>
                  <option>Investment</option>
                </select>
                <select
                  className={`border border-[#E5E2DC] bg-white px-3 py-3 text-[12px] text-[#2C2C2C] ${FOCUS}`}
                  defaultValue=""
                  aria-label="Price range"
                >
                  <option value="">Price</option>
                  <option>Under £1m</option>
                  <option>£1m – £5m</option>
                  <option>£5m – £15m</option>
                  <option>£15m+</option>
                </select>
                <Link
                  href="/united-kingdom/contact"
                  className={`inline-flex items-center bg-[#17251D] px-5 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F8F7F4] hover:bg-[#8B7355] transition-colors ${FOCUS}`}
                >
                  Enquire
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════
            QUICK CATEGORY CHIPS
        ═══════════════════════════════════════════════════════ */}
        <div className="border-b border-[#E5E2DC] bg-white">
          <div className="mx-auto max-w-[1440px] px-4 py-3 md:px-6 lg:px-8">
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
              {QUICK_FILTERS.map((f, i) => (
                <Link
                  key={f.href}
                  href={f.href}
                  className={`filter-chip shrink-0 border px-3.5 py-1.5 text-[11px] uppercase tracking-[0.14em] ${
                    i === 0
                      ? 'active border-[#17251D] bg-[#17251D] text-[#F8F7F4]'
                      : 'border-[#E5E2DC] bg-white text-[#5A5A5A]'
                  } ${FOCUS}`}
                >
                  {f.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════
            RESULTS HEADER
        ═══════════════════════════════════════════════════════ */}
        <div className="border-b border-[#E5E2DC] bg-[#F8F7F4]">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-4 py-4 md:px-6 lg:px-8">
            <div>
              <h1 className="seasons text-2xl leading-tight text-[#2C2C2C] md:text-[1.75rem]">
                Property Listings in the United Kingdom
              </h1>
              <p className="tnr mt-1 text-[13px] text-[#5A5A5A]">
                {items.length > 0
                  ? `${items.length} recent records shown · Ordered by publication date`
                  : 'Records published as engagements and authorisations permit'}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[11px] uppercase tracking-[0.15em] text-[#5A5A5A]">Sort</span>
              <select
                className={`border border-[#E5E2DC] bg-white px-3 py-2 text-[12px] text-[#2C2C2C] ${FOCUS}`}
                defaultValue="newest"
                aria-label="Sort results"
              >
                <option value="newest">Newest first</option>
                <option value="price-asc">Price (low–high)</option>
                <option value="price-desc">Price (high–low)</option>
              </select>
            </div>
          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════
            MAIN SPLIT: RESULTS + MAP (LoopNet orientation)
        ═══════════════════════════════════════════════════════ */}
        <div className="mx-auto max-w-[1440px] px-4 py-6 md:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-12">
            {/* ── Results column ── */}
            <div className="lg:col-span-7 xl:col-span-8">
              {items.length > 0 ? (
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {items.map((p) => (
                    <ListingPlacard key={p.slug.current} p={p} />
                  ))}
                </div>
              ) : (
                <div className="border border-[#E5E2DC] bg-white p-10">
                  <p className="tnr text-[14px] leading-[1.8] text-[#5A5A5A]">
                    Records for this category are published from Murivest Group Ltd’s managed
                    dataset as engagements and authorisations permit. Registered clients receive
                    fuller access through the Investor Suite. To discuss current availability,
                    contact the United Kingdom desk.
                  </p>
                  <Link
                    href="/united-kingdom/contact"
                    className={`mt-6 inline-flex items-center bg-[#17251D] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F8F7F4] hover:bg-[#8B7355] transition-colors ${FOCUS}`}
                  >
                    Contact the desk
                  </Link>
                </div>
              )}

              {/* Dataset note */}
              <div className="mt-10 border-l-2 border-[#8B7355] bg-white p-6">
                <p className="tnr text-[13px] leading-[1.85] text-[#5A5A5A]">
                  This page presents records Murivest Group Ltd maintains in its managed dataset
                  for the United Kingdom. A record appears when an owner or their representatives
                  instruct the firm; particulars are prepared and checked at publication. Prices,
                  sizes, yields and availability are shown as the instruction records them. Fields
                  a record does not carry are not shown.
                </p>
              </div>
            </div>

            {/* ── Map / side panel ── */}
            <div className="lg:col-span-5 xl:col-span-4">
              <div className="sticky top-[140px] space-y-5">
                {/* Map placeholder */}
                <div className="relative aspect-[4/3] overflow-hidden border border-[#E5E2DC] bg-[#EAE7DF]">
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center">
                    <div className="h-10 w-10 rounded-full border border-[#8B7355]/40 flex items-center justify-center">
                      <span className="text-[18px] text-[#8B7355]">⌖</span>
                    </div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#8B7355]">
                      Map view
                    </p>
                    <p className="tnr max-w-[200px] text-[12px] leading-[1.6] text-[#5A5A5A]">
                      Location coverage follows instructions rather than administrative boundaries.
                    </p>
                    <Link
                      href="/united-kingdom/locations"
                      className={`mt-1 text-[11px] uppercase tracking-[0.18em] text-[#8B7355] underline decoration-[#C9A87C]/50 underline-offset-4 hover:text-[#2C2C2C] ${FOCUS}`}
                    >
                      Browse by location
                    </Link>
                  </div>
                </div>

                {/* How the dataset works — compact */}
                <div className="border border-[#E5E2DC] bg-white p-5">
                  <Eyebrow>How search works</Eyebrow>
                  <p className="tnr text-[13px] leading-[1.8] text-[#5A5A5A]">
                    Search narrows a managed dataset rather than the open market. Eight primary
                    filters organise the records: category, asset type, location, transaction type,
                    price, size, configuration and availability. Each filter maps to a field on the
                    record itself.
                  </p>
                </div>

                {/* Quick links */}
                <div className="border border-[#E5E2DC] bg-white p-5">
                  <Eyebrow>Browse by category</Eyebrow>
                  <ul className="space-y-2.5">
                    {LISTING_ROUTES.map((r) => (
                      <li key={r.href}>
                        <Link
                          href={r.href}
                          className={`group flex items-baseline justify-between gap-3 text-[13px] text-[#2C2C2C] hover:text-[#8B7355] transition-colors ${FOCUS}`}
                        >
                          <span className="seasons">{r.title}</span>
                          <span className="h-px flex-1 bg-[#E5E2DC] transition-colors group-hover:bg-[#8B7355]/40" />
                          <span className="text-[10px] uppercase tracking-[0.15em] text-[#8B7355]">
                            View
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════
            CATEGORY INDEX (full width, denser)
        ═══════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white">
          <div className="mx-auto max-w-[1440px] px-4 py-16 md:px-6 lg:px-8 lg:py-20">
            <div className="max-w-2xl">
              <Eyebrow>Listings section</Eyebrow>
              <h2 className="seasons text-3xl leading-[1.15] text-[#2C2C2C] md:text-[2.4rem]">
                All listing categories
              </h2>
              <p className="tnr mt-4 text-[14px] leading-[1.85] text-[#5A5A5A]">
                Each category presents the instruction set that matches its filter. Records are
                shown as supplied.
              </p>
            </div>

            <div className="mt-12 grid gap-px bg-[#E5E2DC] sm:grid-cols-2 lg:grid-cols-4">
              {LISTING_ROUTES.map((r) => (
                <Link
                  key={r.href}
                  href={r.href}
                  className={`group bg-white p-6 transition-colors hover:bg-[#F8F7F4] ${FOCUS}`}
                >
                  <h3 className="seasons text-lg text-[#2C2C2C] transition-colors group-hover:text-[#8B7355]">
                    {r.title}
                  </h3>
                  <p className="tnr mt-2 text-[13px] leading-[1.7] text-[#5A5A5A]">{r.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#8B7355]">
                    Open
                    <span className="h-px w-5 bg-current transition-all group-hover:w-8" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            SLOGAN
        ═══════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className="mx-auto max-w-[1440px] px-4 py-16 md:px-6 lg:px-8 lg:py-20">
            <p className="seasons max-w-3xl text-3xl italic leading-[1.25] md:text-4xl">
              Principal Intelligence in Institutional Real Estate.
            </p>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            CLOSING / FOOTER BLOCK
        ═══════════════════════════════════════════════════════ */}
        <section className="bg-[#17251D] text-[#F8F7F4]">
          <div className="mx-auto max-w-[1440px] px-4 py-16 md:px-6 lg:px-8 lg:py-24">
            <div className="flex flex-col gap-12 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <Eyebrow light>Murivest Group Ltd — United Kingdom desk</Eyebrow>
                <p className="seasons text-3xl italic leading-[1.2] md:text-4xl lg:text-[2.6rem]">
                  Principal Intelligence in Institutional Real Estate.
                </p>
                <div className="mt-5 h-px w-14 bg-[#C9A87C]/60" aria-hidden="true" />
                <p className="tnr mt-5 max-w-xl text-[14px] leading-[1.9] text-white/70">
                  Engagements open with a stated requirement or asset, followed by a written
                  mandate. Advisory-only: Murivest does not pool capital, operates no collective
                  investment schemes, and verifies every counterparty through KYC/AML before work
                  begins.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/united-kingdom/contact"
                  className={`inline-flex items-center justify-center bg-[#F8F7F4] px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#17251D] hover:bg-[#C9A87C] transition-colors ${FOCUS}`}
                >
                  Contact the United Kingdom desk
                </Link>
                <Link
                  href="/united-kingdom/locations"
                  className={`inline-flex items-center justify-center border border-white/35 px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F8F7F4] hover:border-[#C9A87C] hover:text-[#C9A87C] transition-colors ${FOCUS}`}
                >
                  Search by location
                </Link>
              </div>
            </div>

            <div className="mt-14 grid gap-10 border-t border-white/10 pt-10 sm:grid-cols-3">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#C9A87C]">
                  United Kingdom
                </p>
                <ul className="mt-4 space-y-2">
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
                        className="text-[11px] uppercase tracking-[0.18em] text-white/55 transition-colors hover:text-[#C9A87C]"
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
                <ul className="mt-4 space-y-2">
                  {[
                    { label: 'Invest', href: '/united-kingdom/invest' },
                    { label: 'Sell', href: '/united-kingdom/sell' },
                    { label: 'Contact', href: '/united-kingdom/contact' },
                    { label: 'Book consultation', href: '/united-kingdom/book-consultation' },
                    { label: 'FAQ', href: '/united-kingdom/faq' },
                    {
                      label: 'Regulatory disclosures',
                      href: '/united-kingdom/legal/regulatory-disclosures',
                    },
                  ].map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="text-[11px] uppercase tracking-[0.18em] text-white/55 transition-colors hover:text-[#C9A87C]"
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
                <p className="tnr mt-4 text-[13px] leading-[1.85] text-white/55">
                  Commercial real estate services across East Africa, the United Kingdom, the
                  United Arab Emirates and international markets.
                </p>
                <p className="mt-4 text-[10px] uppercase tracking-[0.28em] text-white/40">
                  London · United Kingdom
                </p>
              </div>
            </div>

            <div className="mt-12 border-t border-white/10 pt-8">
              <p className="tnr max-w-4xl text-[12px] leading-[1.9] text-white/50">
                <strong className="text-white/75">Murivest Group Ltd</strong> provides commercial
                real estate services — brokerage, property and asset management, and investment
                property services — across East Africa, the United Kingdom, the United Arab
                Emirates and international markets. Murivest does not pool capital, operate
                collective investment schemes, or offer unlicensed financial products. All
                engagements are by mandate only and subject to KYC/AML verification.
              </p>
              <p className="tnr mt-4 max-w-4xl border-l-2 border-[#C9A87C]/50 pl-4 text-[11px] leading-[1.8] text-white/40">
                Views on price and yield are not formal valuations and must not be relied upon as
                such. Formal advice will be explicitly stated with its basis, purpose and
                limitations.
              </p>
              <p className="mt-6 text-[10px] uppercase tracking-[0.28em] text-white/35">
                Advisory-only engagement · No pooled capital · Written mandate · KYC/AML verified ·
                Not tax, legal or investment advice
              </p>
              <p className="mt-3 text-[10px] uppercase tracking-[0.28em] text-white/35">
                © {new Date().getFullYear()} Murivest Group Ltd. All rights reserved.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}