/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — LONDON DISTRICT: CHELSEA (private-office grade)

   Restyled to align 1:1 with the delivered United Kingdom design system: dark
   page hero, dark district manifesto with key-facts rail, hairline district
   analysis, gap-px district grid, listing and development record grids,
   details/summary FAQ, numbered related-pages index, closing desk block. All
   original content, Sanity queries and JSON-LD preserved verbatim.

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
const PAGE_PATH = '/united-kingdom/locations/london/chelsea';
const PAGE_NAME = 'Chelsea Prime Property';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Chelsea Prime Property | Murivest United Kingdom',
  description: 'Chelsea prime property through Murivest Group Ltd. District character, residential stock, tenure, service charges, considerations and discreet enquiry routes.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/locations/london/chelsea' },
  openGraph: {
    title: 'Chelsea Prime Property | Murivest United Kingdom',
    description: 'Chelsea prime property through Murivest Group Ltd. District character, residential stock, tenure, service charges, considerations and discreet enquiry routes.',
    url: 'https://murivest.com/united-kingdom/locations/london/chelsea',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Chelsea Prime Property | Murivest United Kingdom',
    description: 'Chelsea prime property through Murivest Group Ltd. District character, residential stock, tenure, service charges, considerations and discreet enquiry routes.',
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

const FAQS = [
  {
    q: 'What kind of property is found in Chelsea?',
    a: 'The stock is predominantly period residential fabric protected within conservation areas: terraces on the principal streets, mansion blocks holding lateral apartments, and flats overlooking the garden squares. Houses are few relative to flats, new stock is limited to infill and conversion, and the commercial premises — mostly along the King’s Road — are modest in scale against the residential market. Flats are held on leasehold under the law of England and Wales.',
  },
  {
    q: 'Is Chelsea suited to investors?',
    a: 'It can be, under its own disciplines. Service charges in managed buildings and on the squares are material and recur for as long as the property is held; leasehold obligations are read in the documentation before commitment; and resale liquidity is deepest for the formats the district favours — lateral apartments and garden-square flats — and thinner at the very top of the market. Any rental figure attached to an asset is an estimate until a tenancy is contracted, and nothing on this page is a forecast.',
  },
  {
    q: 'How is discretion handled for prime requirements?',
    a: 'A prime requirement is handled through the confidential route: interest is registered, the engagement is qualified, and KYC and AML verification is completed before particulars are shared. Engagements are mandate-only, disclosure follows owner authorisation, and nothing confidential is published in any listing or structured data. The visible market is a partial one, and the private route exists because of it.',
  },
  {
    q: 'How does an engagement for Chelsea property begin?',
    a: 'It begins with a stated requirement — the format in view, the scale, the position within the district, the timing — registered through the confidential route or drawn from a published listing. An enquiry is acknowledged and qualified, and answered with matching availability or an honest description of the gap. Where it becomes an engagement, Murivest Group Ltd works it by mandate with verification, and the client receives what the record supplies and nothing invented to fill it.',
  },
];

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
    { '@type': 'FAQPage', mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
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
  { tag: 'London district', title: 'Mayfair', desc: 'The prime district north of the parks, held within the City of Westminster.', href: '/united-kingdom/locations/london/mayfair' },
  { tag: 'London district', title: 'West End', desc: 'The neighbouring district’s offices, retail, hospitality and residential markets.', href: '/united-kingdom/locations/london/west-end' },
  { tag: 'London district', title: 'Stratford', desc: 'The growth district to the north-east, linked by the light railway.', href: '/united-kingdom/locations/london/stratford' },
  { tag: 'London district', title: 'Knightsbridge', desc: 'The district between Hyde Park and Belgravia, along the Brompton Road corridor.', href: '/united-kingdom/locations/london/knightsbridge' },
];

const STOCK_ROWS = [
  { k: 'Residential stock', v: 'Period terraces front the principal streets; mansion blocks hold lateral apartments of a scale the modern market rarely builds; flats over the garden squares give their buildings the outside space a central district cannot otherwise offer; and converted houses and discreet infill schemes make up the remainder.' },
  { k: 'Commercial premises', v: 'The commercial offering is modest in scale against the residential market, and it is concentrated on the King’s Road.' },
  { k: 'Ownership', v: 'Flats are held on leasehold, and the length of the term, the ground rent and the service charge are terms of record that deserve reading in full before commitment.' },
  { k: 'Service charges', v: 'Service charges in managed blocks and on the squares are material, and their governance — who manages, to what standard, at whose cost — is part of the asset as much as the fabric.' },
  { k: 'Liquidity', v: 'Resale liquidity is deepest for the formats the district favours, the lateral apartments and the garden-square flats, and thinner at the very top of the market.' },
  { k: 'Jurisdiction', v: 'Property in Chelsea sits under the law of England and Wales; the frameworks of Scotland and Northern Ireland differ and are not extended here.' },
];

/* ─── MAIN PAGE ───────────────────────────────────────────────── */

export default async function ChelseaLocationPage() {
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
              <span className="text-white/80">Chelsea</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>London — Royal Borough</Eyebrow>
              <h1 className={H1}>Chelsea prime property</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Chelsea is a prime residential district of the Royal Borough of Kensington and Chelsea, held between the King’s Road and the Thames in south-west central London. This page reads the district as a property market in the register its buyers prefer — evidence before adjectives: the fabric and its protection, the residential stock, the commercial premises, position and daily life, and the considerations that govern a private acquisition there.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link href="/united-kingdom/register-interest" className={BTN_ON_DARK}>
                  Register interest discreetly
                </Link>
                <Link href="/united-kingdom/locations/london" className={BTN_GHOST_DARK}>
                  All London districts
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            DISTRICT MANIFESTO — identity, key facts, the district line.
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Identity</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>
              District identity
            </h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Chelsea sits on the north bank of the Thames, its spine the King’s Road — the historic street that carries the district’s retail and hospitality life — and its residential fabric spreading from that spine in terraces, mansion blocks and garden squares. The river forms the district’s southern edge, and the Embankment along it gives the district its most open aspect; to the north and east lie South Kensington, Belgravia and the rest of the Royal Borough. The district is residential first: the commercial quarter serves the households, not the reverse.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  What distinguishes the fabric is its protection. Much of Chelsea is held within conservation areas, and the designation holds the streets to the character that drew their builders: the rhythm of the terraces, the facades of the mansion blocks, the garden squares at their centres. Change is deliberate and slow, new building is limited to infill and conversion, and a buyer here is buying into a fabric that is held rather than reinvented. That is a genuine quality of the market — and, as the considerations below set out, it concentrates attention on the quality of the individual asset within the protected whole.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  For property purposes the identity has one practical consequence: the ground cannot be added to in kind. The district’s stock is what inheritance and careful intervention make of it, so the market is thin at its best and selection matters more within Chelsea than the address alone would suggest.
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {[
                    {
                      title: 'Ground',
                      desc: 'Chelsea sits on the north bank of the Thames, its spine the King’s Road — the historic street that carries the district’s retail and hospitality life — and its residential fabric spreading from that spine in terraces, mansion blocks and garden squares.',
                    },
                    {
                      title: 'Protection',
                      desc: 'Much of Chelsea is held within conservation areas, and the designation holds the streets to the character that drew their builders.',
                    },
                    {
                      title: 'Residential first',
                      desc: 'The district is residential first: the commercial quarter serves the households, not the reverse.',
                    },
                    {
                      title: 'The market',
                      desc: 'The district’s stock is what inheritance and careful intervention make of it, so the market is thin at its best and selection matters more within Chelsea than the address alone would suggest.',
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
                In Chelsea the streets are protected by designation; the titles, charges and terms beneath them are not, and it is there that the reading is done.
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
                The residential market
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>The residential stock is inherited and protected. Period terraces front the principal streets; mansion blocks hold lateral apartments of a scale the modern market rarely builds; flats over the garden squares give their buildings the outside space a central district cannot otherwise offer; and converted houses and discreet infill schemes make up the remainder. Houses are few relative to flats, and the largest of them trade least often of all.</p>
                <p>Ownership follows the patterns of prime central London under the law of England and Wales. Flats are held on leasehold, and the length of the term, the ground rent and the service charge are terms of record that deserve reading in full before commitment. Service charges in managed blocks and on the squares are material, and their governance — who manages, to what standard, at whose cost — is part of the asset as much as the fabric; the accounts and the lease are read before exchange, not after.</p>
                <p>The buyers are domestic and international, and many transact privately. Discretion shapes the market’s visible depth: a substantial share of the best stock is offered quietly, to parties already known to the market, and the published listings are the visible fraction of a deeper set of engagements. The households that acquire here are pursuing a holding of consequence — a protected fabric, used now and held for the family — and the pursuit rewards documentation read as carefully as the address is chosen.</p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Commercial premises
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>The commercial offering is modest in scale against the residential market, and it is concentrated on the King’s Road. Retail units serve a trade of fashion, interiors, food and daily provision — part local, part visitor — and the character of the frontage is maintained deliberately, with landlords and estate management curating the mix rather than letting it form at random.</p>
                <p>Offices sit above the shops and in converted buildings: small floors, character spaces and the occasional modern infill, occupied by professional practices and businesses that serve private clients and want an address to match. Hospitality completes the quarter — restaurants, public houses and hotels that trade on the district’s name — and the floors behind the frontage are few, let early and rarely vacant for long.</p>
                <p>Leasing follows the commercial patterns of England and Wales — term, rent review, service charge and repairing obligation — with terms shaped by the character of the buildings. For an investor, the commercial market here is a niche within a niche: lots are small, demand is occupier-led and location-specific, and the reading that matters is the trade behind the unit as much as the unit itself.</p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Position and access
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>The district’s position is a matter of record. Sloane Square stands at its north-eastern corner; the King’s Road runs west from it through the heart of the district; the Embankment and the river bound it to the south; and South Kensington, Belgravia and Knightsbridge lie to the north and east. The map is legible on foot, and the district’s edges are streets a visitor can name rather than a planner’s abstraction.</p>
                <p>Access is carried by the underground station at Sloane Square on the Circle and District lines, by the bus corridors along the King’s Road and the Embankment, and by river services on the Thames. Road connections run eastward toward the West End and the City and westward through Fulham toward the airport corridor to the west. These are structural connections, stated as they stand; the journey a specific buyer or occupier makes is verified for that requirement rather than quoted in general terms.</p>
                <p>For buyers, the access question is the daily journey — the West End, the City, the schools and the airports — and the district’s answer is its position rather than any single connection: everything is reached from a compact ground, and much of it without crossing the river. For the commercial occupiers along the King’s Road, the same position is the trade: local households first, and the wider traffic of west central London behind them.</p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Amenity and daily life
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>Daily life is answered at a scale the district set for itself generations ago. The King’s Road and the smaller streets off it carry the shopping, the food and the provision of everyday services; the garden squares — held for the residents whose buildings surround them — give the flats their outside space; and the river walk along the Embankment adds the long, open route the compact interior cannot. The royal parks lie within reach to the north, and the park across the river completes the green.</p>
                <p>The district’s draw for families is a matter of record rather than promotion: the schools of the Royal Borough, state and independent, sit within and around the district, and the residential population has kept the fabric of daily provision — medical, civic, cultural — close to the streets it serves. Amenity here is inherited and maintained rather than developed, and the reading for a buyer is how well a particular building sits within it: the square behind it, the street before it and the walk between.</p>
                <p>None of this requires embellishment in a market of this kind; the evidence is the fabric itself, and it can be walked in an afternoon. What requires diligence is everything the walk cannot show — the condition behind the facade, the terms of the title, the trajectory of the service charge — and that reading is set out in the considerations below.</p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Investment considerations
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>The considerations that govern an acquisition here are specific, and naming them is the discipline that protects the purchase. Privacy and discretion come first: the district’s deeper market transacts privately, disclosure follows owner authorisation, and a buyer whose requirement is quiet is served by a process that is structured rather than improvised. Asset selection follows, because the protected fabric varies more within itself than the address suggests — aspect, condition, the square behind the building, the terms of the title.</p>
                <p>The documentary readings carry the weight. Service charges in managed buildings and on the squares are material, recur for as long as the property is held and deserve their trajectory read from the accounts; leasehold obligations — term, ground rent, the rights and duties of the lease — bind under the law of England and Wales, and are read in the documentation before commitment. Resale liquidity is deepest for the formats the district favours, the lateral apartments and the garden-square flats, and thinner at the very top of the market; the pace at which comparable assets have changed hands is evidence that can be verified before a purchase rather than discovered after it. International buyers add currency exposure and a tax regime of their own to understand with their own advisers. Any rental figure attached to an asset here is an estimate until a tenancy is contracted, and nothing on this page is a forecast or a promise of performance.</p>
                <p>Property in Chelsea sits under the law of England and Wales; the frameworks of Scotland and Northern Ireland differ and are not extended here. Murivest Group Ltd engages by mandate with KYC and AML verification, does not provide regulated financial advice, and publishes nothing confidential in any listing or structured data. The route for a private enquiry is the <Link href="/united-kingdom/register-interest" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">register-interest page</Link>; the district context sits on the <Link href="/united-kingdom/locations/london" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">London city page</Link> and the <Link href="/united-kingdom/market-outlook/london" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">London market outlook</Link>.</p>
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
                <p>The records below are drawn from Murivest Group Ltd’s managed dataset for the city and are the properties currently published as available. Particulars state what is offered and on what basis, and each record links to a detail page carrying the fuller information held for it. The grid is refreshed as instructions are added, transacted or withdrawn, so it is a live view rather than a catalogue of the district.</p>
                <p>Because the query runs at city level, the grid shows the wider London availability, from which Chelsea records are identified by their stated location. Readers of this page should hold one fact in view: the district’s deeper market transacts privately, under authorisation, and a published absence is not a market absence. Where a district-specific requirement is in view — a lateral apartment facing a square, a house on a particular street — the confidential route applies the requirement against the dataset and the private market directly.</p>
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
                <p>The development records currently published for the city are set out below, with status, completion and pricing as supplied by each record. For Chelsea specifically, the schemes of interest are the managed residential buildings described earlier in this page, whose configurations and documentation are carried in full on their own pages. A buyer committing to a scheme from plan is committing to a process — stage payments, build completion, warranty and the service charge structure of a managed building — and the developments pages set those points out for each record.</p>
                <p>Where a scheme of a particular character is sought and none is published, the requirement is registered through the confidential route and worked against the pipeline as authorised. No scheme is described on this page beyond what its record supplies.</p>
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
            FAQ (details/summary)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-4">
                <Eyebrow>Questions</Eyebrow>
                <h2 className={`${H2} mb-6`}>Frequently asked questions</h2>
              </div>

              <div className="lg:col-span-8">
                {FAQS.map((faq) => (
                  <details key={faq.q} className="group border-b border-[#E5E2DC] py-6 first:border-t">
                    <summary
                      className={`flex list-none cursor-pointer items-start justify-between gap-4 [&::-webkit-details-marker]:hidden ${FOCUS}`}
                    >
                      <span
                        className={`${SEASONS} text-[17px] leading-snug text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8B7355] md:text-[18px]`}
                      >
                        {faq.q}
                      </span>
                      <span
                        aria-hidden="true"
                        className="mt-0.5 text-lg font-light leading-none text-[#8B7355] transition-transform duration-300 group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <p className="tnr mt-4 max-w-2xl text-[14px] leading-[1.85] text-[#5A5A5A]">
                      {faq.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            RELATED PAGES — Chelsea routes
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Chelsea routes</Eyebrow>
              <h2 className={H2}>Related pages</h2>
            </div>

            <div className="mt-16">
              {[
                { title: 'Apartments for sale', desc: 'Apartment configurations published for sale across London developments.', href: '/united-kingdom/apartments-for-sale/london' },
                { title: 'London market outlook', desc: 'The evidence view of the London market, with sources stated and dated.', href: '/united-kingdom/market-outlook/london' },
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
