/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — COMMERCIAL PROPERTY FOR SALE IN THE UNITED KINGDOM (hub)

   Restyled 1:1 with the delivered United Kingdom hub page: dark page hero,
   dark manifesto with right rail, hairline subsections, numbered IndexRow
   routes, ListingCard grid with quiet empty state, closing desk section.
   All original content, Sanity query and JSON-LD preserved verbatim.

   Fonts:   The Seasons (headings) — self-hosted via @font-face.
            Times New Roman (body copy) — system font.
            Jost 300/400 (breadcrumb, eyebrows, labels, buttons).
   Palette: hero #17251D · ivory #F8F7F4 · border #E5E2DC · ink #2C2C2C ·
            muted #5A5A5A · bronze #8B7355 · gold #C9A87C · deep green #0B3D2E.
─────────────────────────────────────────────────────────────────────────────── */

import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';
import { client } from '@/sanity/lib/client';
import { urlFor } from '@/sanity/lib/image';

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400'],
  display: 'swap',
});

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/commercial-property-for-sale';
const PAGE_NAME = 'Commercial property for sale in the United Kingdom';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Commercial Property for Sale in the United Kingdom | Murivest',
  description: 'Offices, retail, industrial, logistics, hospitality and mixed-use assets for sale across the United Kingdom, sourced and qualified by acquisition mandate.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/commercial-property-for-sale' },
  openGraph: {
    title: 'Commercial Property for Sale in the United Kingdom | Murivest',
    description: 'Offices, retail, industrial, logistics, hospitality and mixed-use assets for sale across the United Kingdom, sourced and qualified by acquisition mandate.',
    url: 'https://murivest.com/united-kingdom/commercial-property-for-sale',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Commercial Property for Sale in the United Kingdom | Murivest',
    description: 'Offices, retail, industrial, logistics, hospitality and mixed-use assets for sale across the United Kingdom, sourced and qualified by acquisition mandate.',
  },
};

const COMMERCIAL_FOR_SALE_QUERY = `*[_type == "ukProperty" && country == "united-kingdom" && assetType in ["office","hotel","retail","industrial","mixed-use","commercial"] && listingType == "for-sale" && status == "Available" && (!(defined(publicationStatus)) || publicationStatus != "archived")] | order(coalesce(publicationDate, _createdAt) desc) [0...6]`;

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

function EmptyNote() {
  return (
    <div className="mt-14 max-w-2xl border-l-2 border-[#8B7355] bg-white p-8 lg:p-10">
      <p className="tnr text-[13px] leading-[1.9] text-[#5A5A5A]">
        Records for this category are published from Murivest Group Ltd’s managed
        dataset as engagements and authorisations permit. Registered clients
        receive fuller access through the Investor Suite. To discuss current
        availability,{' '}
        <Link
          href="/united-kingdom/contact"
          className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
        >
          contact the United Kingdom desk
        </Link>
        .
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

const MANIFESTO_RAIL: { title: string; desc: string }[] = [
  {
    title: 'Investors',
    desc: 'An investor building durable income reads a building through its tenants — covenant strength, unexpired lease term and the review pattern that governs how rent moves.',
  },
  {
    title: 'Owner-occupiers',
    desc: 'An owner-occupier reads the same building through its operations — power, floor plates, access and the cost of running the business from it.',
  },
  {
    title: 'Mandate-only',
    desc: 'Engagements are mandate-only and subject to KYC and AML verification, which means the search is built around a stated requirement rather than around whatever happens to be advertised.',
  },
];

const ASSET_CATEGORIES: { title: string; body: string }[] = [
  {
    title: 'Offices',
    body: 'Office acquisitions range from single lettings in city centres to multi-let headquarters buildings. The questions that decide quality are specification, floor-plate efficiency and the depth of occupier demand in the district, because an office is worth holding only while businesses want to work from it. Obsolescence is the risk to price into: buildings that cannot meet modern expectations of connectivity and energy performance face rising capital demands.',
  },
  {
    title: 'Retail',
    body: 'Retail assets include high-street units, neighbourhood parades, shopping centres and standalone trading premises. Income quality varies with the trade a location supports, so the analysis starts with footfall, catchment and the covenant of the tenants in place. Leisure and food uses have broadened the tenant base of many schemes, and mixed configurations can spread exposure across several occupiers rather than concentrating it in one.',
  },
  {
    title: 'Industrial',
    body: 'Industrial premises — manufacturing facilities, trade units and estates — are bought on specification rather than on decoration: power supply, clear height, floor loading and yard geometry decide what an occupier can do there. Estates of multiple small units provide granular income across many covenants; single large facilities provide concentrated income at higher covenant strength. Both are legible investments where the specification matches the demand.',
  },
  {
    title: 'Logistics',
    body: 'Logistics and distribution buildings serve the movement of goods, and their value sits in location: road access, labour catchments and the economics of the final leg of delivery. Modern large-format distribution facilities and urban last-mile depots answer different mandates, and the difference shows in rent levels, covenant and exit liquidity. Condition and configuration matter, because retrofitting an inefficient building is rarely economical.',
  },
  {
    title: 'Hospitality',
    body: 'Hotel and hospitality assets trade on operating performance as much as on property fundamentals. Buyers read management arrangements, brand covenants and the durability of leisure and business demand alongside the fabric of the building itself. The asset class is more operationally intensive than an office or an industrial estate, which suits owners prepared to engage with the operation as well as the property.',
  },
  {
    title: 'Mixed-use',
    body: 'Mixed-use schemes combine uses — commonly ground-floor retail beneath offices or residential — and their attraction is the diversification inside a single holding. The analysis is additive: each element is assessed on its own income, covenant and management burden, and the whole is tested against the cost of running a more complex building. Managed well, the parts support one another’s footfall and amenity.',
  },
];

const PROCESS: { title: string; body: string }[] = [
  {
    title: 'Enquiry and requirement',
    body: 'The engagement begins with the requirement stated plainly: the use in view, the locations, the budget and the timing. Nothing needs to be precise at the outset, but every element present at the start narrows the field faster than a month of browsing.',
  },
  {
    title: 'Verification',
    body: 'New relationships complete KYC and AML verification before the search begins. Identity and source-of-funds checks are administrative rather than onerous, and they are applied to every mandate without exception.',
  },
  {
    title: 'Mandate documentation',
    body: 'Once verified, the mandate is documented: search criteria, the sourcing routes to be worked, the reporting rhythm and the decision points. The document is the reference against which the search is run and the client is kept current.',
  },
  {
    title: 'Search and shortlist',
    body: 'The market is worked through listed screening, off-market introductions and research screens. Candidates are qualified against the criteria and a shortlist is presented with the reasoning attached — income, condition and exit tested, exclusions explained.',
  },
  {
    title: 'Due diligence and exchange',
    body: 'On an agreed asset, legal, technical and commercial due diligence confirm the position before contracts are exchanged. Costs and transaction tax are modelled with jurisdiction-correct inputs, and completion transfers the interest on the terms negotiated.',
  },
];

const COST_HEADS: string[] = [
  'Transaction tax in the relevant jurisdiction',
  'Legal fees for conveyancing and lease review',
  'Survey and technical due diligence',
  'Lender arrangement and valuation costs where debt is used',
  'The apportionments — rent, service charge and insurance — that settle at completion',
];

const RELATED: { title: string; desc: string; href: string }[] = [
  { title: 'London', desc: 'Acquisition considerations, asset classes and live availability in London.', href: '/united-kingdom/commercial-property-for-sale/london' },
  { title: 'Manchester', desc: 'Acquisition considerations, asset classes and live availability in Manchester.', href: '/united-kingdom/commercial-property-for-sale/manchester' },
  { title: 'Birmingham', desc: 'Acquisition considerations, asset classes and live availability in Birmingham.', href: '/united-kingdom/commercial-property-for-sale/birmingham' },
  { title: 'Locations', desc: 'The cities, districts and areas published across the United Kingdom section.', href: '/united-kingdom/locations' },
  { title: 'Sectors', desc: 'Sector pages for offices, retail, industrial and logistics, warehousing and more.', href: '/united-kingdom/sectors' },
  { title: 'Investment Advisory', desc: 'Acquisition and disposition representation for private and institutional investors.', href: '/united-kingdom/services/investment-advisory' },
  { title: 'Available properties', desc: 'The live schedule of properties published across the United Kingdom dataset.', href: '/united-kingdom/listings' },
  { title: 'Research', desc: 'Published research on sectors, locations and market conditions.', href: '/united-kingdom/research' },
  { title: 'Contact', desc: 'Start an enquiry with the United Kingdom desk.', href: '/united-kingdom/contact' },
];

/* ─── MAIN PAGE ───────────────────────────────────────────────── */

export default async function CommercialForSalePage() {
  const records = (await client.fetch(COMMERCIAL_FOR_SALE_QUERY)) as ListingSummary[];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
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
              <span className="text-white/80">Commercial property for sale</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Commercial Acquisitions</Eyebrow>
              <h1 className={H1}>Commercial Property for Sale in the United Kingdom</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Commercial property for sale in the United Kingdom spans offices, retail, industrial and logistics buildings, hotels and mixed-use assets offered to investors and owner-occupiers. Murivest Group Ltd works this market by mandate: availability is screened against a stated requirement, assets are qualified before they are shown and acquisitions are run through a documented process. This page sets out the asset categories, the sourcing routes and the mandate steps, and hands the city-level detail to the pages that follow it.
              </p>
              <div className="hero-reveal-delayed mt-10 flex flex-wrap gap-4">
                <Link href="/united-kingdom/acquisition-mandate" className={BTN_ON_DARK}>
                  Open an acquisition mandate
                </Link>
                <Link href="/united-kingdom/listings" className={BTN_GHOST_DARK}>
                  View available properties
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            THE MARKET — dark manifesto
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>The market</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>Acquisition opportunities</h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Acquiring commercial property in the United Kingdom means buying an interest in a building a business occupies, an income stream a tenant pays for, or both at once. The asset classes are offices, retail, industrial and logistics buildings, hotels and mixed-use schemes, and each behaves differently as an income and as a holding. What unites them is the structure of the purchase: a price agreed on the evidence of income and condition, a contract negotiated between parties, and a completion that transfers the interest on defined terms.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Buyers come to this market for different reasons, and the reason shapes the search. An investor building durable income reads a building through its tenants — covenant strength, unexpired lease term and the review pattern that governs how rent moves. An owner-occupier reads the same building through its operations — power, floor plates, access and the cost of running the business from it. Both are pursuing the same underlying objective: an asset that earns its place on the balance sheet, in income or in productivity, for years rather than seasons.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  Murivest Group Ltd represents buyers on both paths. Engagements are mandate-only and subject to KYC and AML verification, which means the search is built around a stated requirement rather than around whatever happens to be advertised. Availability published on this page and on the city pages that follow it is drawn from the managed dataset; the wider market is worked as the mandate directs.
                </p>
              </div>
              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {MANIFESTO_RAIL.map((pr) => (
                    <div key={pr.title} className="py-6 first:pt-0 last:pb-0">
                      <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#C9A87C]">{pr.title}</p>
                      <p className="tnr mt-3 text-[13px] leading-[1.85] text-white/60">{pr.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            ASSET CATEGORIES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Asset categories</Eyebrow>
              <h2 className={H2}>What can be acquired</h2>
              <p className={`${BODY} mt-6`}>
                Each commercial asset class answers a different mandate, and each carries its own analysis. The categories below are the ones the United Kingdom section publishes, and the sector pages carry the depth behind each summary.
              </p>
            </div>
            {ASSET_CATEGORIES.map((cat) => (
              <div key={cat.title} className="mt-16 border-t border-[#E5E2DC] pt-10">
                <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>{cat.title}</h3>
                <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                  <p>{cat.body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            SOURCING
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Sourcing</Eyebrow>
              <h2 className={H2}>How Murivest sources</h2>
              <p className={`${BODY} mt-6`}>
                Sourcing runs on three routes worked in parallel. Listed stock is screened continuously against the mandate criteria, so instructed buildings are read for fit rather than browsed. Off-market introductions arrive through owner and professional relationships, and they are handled under disclosure controls: only the fact that a publicly authorised engagement exists is used in a search, and nothing confidential is exposed. Research screens test sectors and locations before capital is committed, which keeps a mandate from drifting toward whatever is easiest to find.
              </p>
            </div>
            <div className={`${BODY} mt-10 max-w-2xl space-y-6`}>
              <p>
                Qualification happens before a shortlist is shown. An asset is read for income durability — the covenant of the tenant, the unexpired term and the review structure; for condition — specification, visible capital expenditure and the regulatory requirements attached to the building; and for exit — the liquidity of the lot size and the district. Assets that fail these tests are excluded with reasons, because a shortlist that can be defended is worth more than a long list that has to be filtered.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            PROCESS — numbered mandate steps
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Process</Eyebrow>
              <h2 className={H2}>The mandate process</h2>
            </div>
            <div className="mt-14">
              {PROCESS.map((step, i) => (
                <IndexRow key={step.title} n={i + 1} title={step.title} desc={step.body} last={i === PROCESS.length - 1} />
              ))}
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            BUDGETING
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Budgeting</Eyebrow>
              <h2 className={H2}>Costs and jurisdiction</h2>
              <p className={`${BODY} mt-6`}>
                The cost of an acquisition runs wider than the price. Beyond the purchase sum, a buyer should budget for:
              </p>
              <ul className="tnr mt-6 space-y-3 text-[14px] leading-[1.9] text-[#5A5A5A]">
                {COST_HEADS.map((item) => (
                  <li key={item} className="flex gap-4">
                    <span className="mt-[0.85em] h-[1px] w-6 shrink-0 bg-[#C9A87C]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className={`${BODY} mt-10 max-w-2xl space-y-6`}>
              <p>
                None of these items is optional, and each is estimated before an offer is made rather than discovered after it.
              </p>
              <p>
                Jurisdiction matters, because England, Wales, Scotland and Northern Ireland each apply their own property law, land registration and transaction tax regimes, and a budget built on the wrong nation’s rules misleads before it is spent. The city pages in this section — London, Manchester and Birmingham — address acquisitions in England directly, and jurisdiction-specific points on any asset are confirmed during due diligence rather than assumed on the page.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            AVAILABILITY — listing grid
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Availability</Eyebrow>
              <h2 className={H2}>Available properties</h2>
              <p className={`${BODY} mt-6`}>
                Availability is presented from a managed dataset rather than assembled for display. Commercial assets published as for sale appear below as instructed, with particulars that state what is offered and on what basis. The schedule changes as instructions are added, sold or withdrawn, so the listings page remains the live record between refreshes of this page.
              </p>
            </div>
            {records.length > 0 ? (
              <div className="mt-14 grid gap-8 border-t border-[#E5E2DC] pt-14 md:grid-cols-3 lg:gap-10">
                {records.map((p) => <ListingCard key={p.slug.current} p={p} />)}
              </div>
            ) : (
              <EmptyNote />
            )}
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            RISKS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Risks</Eyebrow>
              <h2 className={H2}>Risks and considerations</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-2xl space-y-6`}>
              <p>
                The genuine risks of commercial ownership deserve stating plainly. Tenant default converts an income asset into a letting problem, and vacancy extends the exposure: between tenants, the owner carries the running costs without the rent that was meant to pay for them. Overpaying is the quieter risk — it shows itself not in the purchase but in the exit, when the price achieved must justify the entry.
              </p>
              <p>
                Capital expenditure and obsolescence are structural rather than incidental. Buildings age: plant reaches the end of its life, specification falls behind what occupiers expect, and regulatory requirements attach new standards to ownership. Illiquidity is the third structural exposure — commercial lots trade less frequently than residential ones, and the time between deciding to sell and completing a sale is measured in months rather than weeks. Refinancing risk follows where debt is in place, because the terms available when a facility ends are set when it is replaced, not when it was written.
              </p>
              <p>
                None of these risks argues against commercial ownership; they argue for qualification before commitment. The mandate process exists to surface them early — covenant read before offer, capital expenditure priced before exchange, liquidity tested against the exit in view. What is weighed before purchase rarely has to be discovered after it.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            RELATED PAGES — numbered index
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Commercial acquisitions</Eyebrow>
              <h2 className={H2}>Related pages</h2>
            </div>
            <div className="mt-14">
              {RELATED.map((r, i) => (
                <IndexRow key={r.href} n={i + 1} title={r.title} desc={r.desc} href={r.href} last={i === RELATED.length - 1} />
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
