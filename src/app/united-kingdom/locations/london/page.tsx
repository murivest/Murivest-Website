/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — LONDON CITY HUB (private-office grade)

   Restyled 1:1 with the delivered United Kingdom hub reference: dark page hero,
   dark manifesto with key-characteristics rail, hairline long-form sections,
   gap-px district grid, kit listing/development cards, details/summary FAQ and
   the closing desk block. All original content, Sanity queries and JSON-LD
   preserved verbatim.

   Fonts:   The Seasons (headings) — self-hosted via @font-face with a serif
            fallback stack.
            Times New Roman (all body copy) — system font.
            Jost 300/400 (breadcrumb, labels, buttons).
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
const PAGE_PATH = '/united-kingdom/locations/london';
const PAGE_NAME = 'London Commercial and Residential Property';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'London Commercial Property | Murivest United Kingdom',
  description: 'London commercial and residential property through Murivest Group Ltd. Market structure, business districts, investment considerations and available listings.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/locations/london' },
  openGraph: {
    title: 'London Commercial Property | Murivest United Kingdom',
    description: 'London commercial and residential property through Murivest Group Ltd. Market structure, business districts, investment considerations and available listings.',
    url: 'https://murivest.com/united-kingdom/locations/london',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'London Commercial Property | Murivest United Kingdom',
    description: 'London commercial and residential property through Murivest Group Ltd. Market structure, business districts, investment considerations and available listings.',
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
      { '@type': 'ListItem', position: 4, name: PAGE_NAME, item: `${SITE_URL}${PAGE_PATH}` },
    ] },
    { '@type': 'FAQPage', mainEntity: [
      { '@type': 'Question', name: 'Does Murivest Group Ltd act across both commercial and residential property in London?', acceptedAnswer: { '@type': 'Answer', text: 'Murivest Group Ltd acts across both. The commercial side covers offices, retail, industrial and logistics space, transacted by mandate for occupiers, landlords and investors; the residential side covers sales, acquisitions and new developments, together with the letting path for private tenants. The two paths are kept separate throughout the site because the documentation, obligations and processes differ in kind, and each reader is routed to the pages built for the requirement in view.' } },
      { '@type': 'Question', name: 'How is availability in London published and refreshed?', acceptedAnswer: { '@type': 'Answer', text: 'Availability is drawn from a managed dataset. Properties appear as they are instructed, with particulars stating what is offered and on what basis, and they leave the dataset as they are sold, let or withdrawn. This page carries the London records currently published; the listings pages carry the fuller record for the United Kingdom. Where nothing current fits a stated requirement, the requirement is registered with the desk and worked against the market as instructed.' } },
      { '@type': 'Question', name: 'Which London districts have their own pages?', acceptedAnswer: { '@type': 'Answer', text: 'Five district pages sit beneath this one: Canary Wharf, Docklands, Mayfair, the West End and Stratford. Each covers its own market in depth — identity, commercial and residential character, transport and investment considerations — and each links back here. The city page carries the market-wide picture; the district pages carry the detail that the city summary compresses.' } },
      { '@type': 'Question', name: 'Which legal framework applies to property in London?', acceptedAnswer: { '@type': 'Answer', text: 'London property sits under the law of England and Wales, which governs tenure, registration, landlord and tenant matters and transaction taxes. That framework differs materially from the systems of Scotland and Northern Ireland, so no assumption made on this page is extended to markets elsewhere in the United Kingdom. Jurisdiction-specific points are confirmed during transaction work, and readers moving between markets should expect the legal framework, not only the market, to change.' } },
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

const DISTRICTS = [
  { title: 'Canary Wharf', desc: 'The financial district: office campus, residential towers and transport on the Isle of Dogs.', href: '/united-kingdom/locations/london/canary-wharf' },
  { title: 'Docklands', desc: 'The waterfront district, from commercial history to converted and new-build stock.', href: '/united-kingdom/locations/london/docklands' },
  { title: 'Mayfair', desc: 'Prime central London residential and commercial property, read for a private audience.', href: '/united-kingdom/locations/london/mayfair' },
  { title: 'West End', desc: 'Offices, retail, hospitality, leisure and residential across the West End districts.', href: '/united-kingdom/locations/london/west-end' },
  { title: 'Stratford', desc: 'The growth district: transport connectivity, regeneration and new residential development.', href: '/united-kingdom/locations/london/stratford' },
];

const RELATED = [
  { title: 'Commercial property for sale', desc: 'Commercial assets currently published for sale in the London market.', href: '/united-kingdom/commercial-property-for-sale/london' },
  { title: 'Commercial property to let', desc: 'Offices, retail and industrial space currently published to let in London.', href: '/united-kingdom/commercial-property-to-let/london' },
  { title: 'Investment opportunities', desc: 'How investment engagements are structured, qualified and taken forward under mandate.', href: '/united-kingdom/invest' },
  { title: 'London market outlook', desc: 'The evidence view of the London market, with sources stated and dated.', href: '/united-kingdom/market-outlook/london' },
  { title: 'Research', desc: 'Published market reports, sector studies and economic commentary for the United Kingdom.', href: '/united-kingdom/research' },
  { title: 'Contact', desc: 'The London desk route for requirements, enquiries and engagement.', href: '/united-kingdom/contact' },
];

const FAQS: { question: string; answer: React.ReactNode }[] = [
  {
    question: 'Does Murivest Group Ltd act across both commercial and residential property in London?',
    answer:
      'Murivest Group Ltd acts across both. The commercial side covers offices, retail, industrial and logistics space, transacted by mandate for occupiers, landlords and investors; the residential side covers sales, acquisitions and new developments, together with the letting path for private tenants. The two paths are kept separate throughout the site because the documentation, obligations and processes differ in kind, and each reader is routed to the pages built for the requirement in view.',
  },
  {
    question: 'How is availability in London published and refreshed?',
    answer:
      'Availability is drawn from a managed dataset. Properties appear as they are instructed, with particulars stating what is offered and on what basis, and they leave the dataset as they are sold, let or withdrawn. This page carries the London records currently published; the listings pages carry the fuller record for the United Kingdom. Where nothing current fits a stated requirement, the requirement is registered with the desk and worked against the market as instructed.',
  },
  {
    question: 'Which London districts have their own pages?',
    answer:
      'Five district pages sit beneath this one: Canary Wharf, Docklands, Mayfair, the West End and Stratford. Each covers its own market in depth — identity, commercial and residential character, transport and investment considerations — and each links back here. The city page carries the market-wide picture; the district pages carry the detail that the city summary compresses.',
  },
  {
    question: 'Which legal framework applies to property in London?',
    answer:
      'London property sits under the law of England and Wales, which governs tenure, registration, landlord and tenant matters and transaction taxes. That framework differs materially from the systems of Scotland and Northern Ireland, so no assumption made on this page is extended to markets elsewhere in the United Kingdom. Jurisdiction-specific points are confirmed during transaction work, and readers moving between markets should expect the legal framework, not only the market, to change.',
  },
];

export default async function LondonLocationPage() {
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
              <span className="text-white/80">London</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>London</Eyebrow>
              <h1 className={H1}>London Commercial and Residential Property</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                London property is a set of connected markets rather than a single one:
                commercial districts with distinct occupier bases, residential
                neighbourhoods with distinct price disciplines, and a transport network
                that binds them together. This page sets out how the capital’s market
                works, district by district and sector by sector, and links to the
                listings and developments currently published for the city.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                  Speak to the London desk
                </Link>
                <Link href="/united-kingdom/market-outlook/london" className={BTN_GHOST_DARK}>
                  London market outlook
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            MANIFESTO — London overview
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Overview</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>London overview</h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  London is the capital of the United Kingdom and its largest property market. Its built form spans a historic financial core, a West End grown around retail, media and creative occupiers, waterfront districts transformed by regeneration, and outer neighbourhoods that grade from dense town centres into suburbs. The market that results is best understood as a federation of submarkets: each district carries its own occupier base, its own residential price discipline and its own character, and the differences between them matter more than the label they share.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  It helps to hold two markets in view at once. The commercial market — offices, retail, industrial and logistics space, hotels and mixed-use schemes — is transacted in leases and investment lots and is read through occupier demand, covenant strength and the terms of the lease. The residential market — private sales, private renting and purpose-built rental — runs at a different scale and under different rules, and is read through households, employment and the cost and availability of housing finance.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  Murivest Group Ltd publishes London as a city page with district pages beneath it, because a single summary misleads. Canary Wharf and Mayfair sit within the same administrative city yet answer different questions for an occupier, a renter or an investor. The structure of this page follows that logic: a market-wide reading first, then the districts, then the availability that is currently published for the city.
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {[
                    {
                      title: 'A federation of submarkets',
                      desc: 'Each district carries its own occupier base, its own residential price discipline and its own character, and the differences between them matter more than the label they share.',
                    },
                    {
                      title: 'Two markets in view',
                      desc: 'The commercial market is transacted in leases and investment lots and read through occupier demand, covenant strength and the terms of the lease; the residential market runs at a different scale and under different rules.',
                    },
                    {
                      title: 'District pages beneath',
                      desc: 'London is published as a city page with district pages beneath it, because a single summary misleads.',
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
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            ECONOMY
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Economy</Eyebrow>
              <h2 className={H2}>Economic profile</h2>
              <p className={`${BODY} mt-6`}>
                London’s economy is overwhelmingly a services economy. Financial and professional services, law, technology, media and the creative industries account for much of the employment in the central districts; hospitality, retail and the visitor economy support them; higher education, healthcare and public administration anchor employment across the wider city. The labour market draws from a commuter region that extends well beyond the administrative boundary, which is why transport capacity and employment growth in the capital are read together.
              </p>
              <p className={`${BODY} mt-6`}>
                The economy is also international in its connections. Firms locate in London to reach capital, clients, talent and time zones, and the occupier base of the commercial districts reflects that reach: banks and investment houses in the financial core, law and accountancy firms across the midtown and City fringes, technology and creative businesses in the eastern clusters and the West End fringes. Consumer-facing sectors — retail, hotels, restaurants, culture — draw on both residents and one of the largest visitor flows of any city.
              </p>
              <p className={`${BODY} mt-6`}>
                For property, the profile matters in a specific way. Demand for space in London is unusually broad across sectors, so the market rarely depends on a single industry; but the breadth cuts both ways, because different sectors expand and consolidate on different cycles. A reader assessing any London district benefits from identifying which sectors drive it before asking what the property there is worth.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            COMMERCIAL MARKETS — hairline subsections
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Commercial</Eyebrow>
              <h2 className={H2}>The commercial property market</h2>
              <p className={`${BODY} mt-6`}>
                The commercial market operates on two sides at once. On the occupational side, businesses take space under lease: offices in the business districts, shops and restaurants in the retail locations, industrial and logistics premises along the corridors, and mixed floors in the schemes that combine them. On the investment side, those income streams are owned as assets, and the price of an asset reflects the rent, the covenant behind it, the lease terms and the costs of ownership.
              </p>
              <p className={`${BODY} mt-6`}>
                Lease structures carry much of the practical weight. A London commercial lease sets the term, the rent and its review pattern, the incentives granted at the outset, the service charge through which the running costs of the building are recovered, and the repairing obligation that determines what is handed back at the end. Occupiers read flexibility — break rights, assignment, subletting — as carefully as rent; investors read the same clauses as the durability of their income. Neither side is well served by skipping the other’s reading.
              </p>
              <p className={`${BODY} mt-6`}>
                The submarket structure is the other constant. Central London commercial districts, the regeneration districts of the east and the industrial corridors behave differently in occupier demand, in stock and in the way value moves. The discipline this site applies everywhere holds here: understand the occupier base first, the stock second and the terms third, and treat any headline figure as an output of those three inputs rather than a starting point.
              </p>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                The office market
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Offices are the largest single commercial occupation in the capital, and they are spread across a set of distinct districts rather than one. The City remains the centre of gravity for financial and professional occupiers; Canary Wharf concentrates banking and finance in a purpose-built campus; the West End hosts media, creative and advisory practices alongside its retail streets; midtown and the South Bank carry a blend of professional and institutional occupiers; and the eastern clusters have grown around technology and creative businesses.
                </p>
                <p>
                  Within those districts, competition between buildings has sharpened around quality. Occupiers weighing a commitment read specification, amenity, energy performance and the working environment alongside rent, because the office now has to attract their own people as well as house their operations. Landlords of older stock face the same test from the other side: where a building no longer answers the brief, the choices are refurbishment, repositioning or a change of use, and each carries cost and planning considerations of its own.
                </p>
                <p>
                  For an occupier, the practical path is a stated requirement — use, area, location, specification, timing — worked against what is available. For an investor, the equivalent discipline is the durability of the income: the covenant, the lease term, the review pattern and the capital that the building will need over the holding. Both paths run through the offices sector page and the commercial letting routes linked at the foot of this page.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                The retail market
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Retail in London is layered. At the top sits the West End, whose principal streets are known internationally as a trading location and whose unit mix spans flagship stores, established brands and specialist traders. Beneath it sit the district high streets that serve neighbourhoods across the city, the regional shopping centres in the outer centres, and the retail parks and warehouse formats that serve bulk and convenience needs. Each layer has a different occupier test and a different landlord model.
                </p>
                <p>
                  The test for a retail occupier is the trading environment: the footfall a street or centre generates, the customer it matches, the neighbouring uses that support it and the rent that the trade can carry. Leisure has become a weight within the mix as well — restaurants, cafés and entertainment uses now sit alongside shops in most successful centres, and landlords curate the combination rather than let units in isolation. Lease structures reflect the same shift, with terms and incentives shaped case by case.
                </p>
                <p>
                  For owners, the questions are structural: which of their locations match the customer of today, what alternative uses exist where they do not, and how the running costs of centres and parades are managed. For occupiers and their advisers, the questions are more immediate — the right location, the right unit, terms that survive the trade cycle. The retail pages of this site carry that detail by sector and by district.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                The industrial and logistics market
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  London’s industrial and logistics stock serves the densest consumer market in the country. Inner-urban estates hold the last-mile functions that city delivery requires; corridor locations along the arterial routes carry wholesale, light industrial and trade-counter uses; and the larger distribution buildings that serve the capital sit beyond its boundary, reading London from the logistics belt rather than from within it. The geography is set by roads, rail freight and the river, not by the administrative map.
                </p>
                <p>
                  The market has a structural tension worth naming. Industrial land in the city competes with higher-value uses — residential and mixed-use schemes in particular — so estates come under pressure for redevelopment precisely where their location is most valuable. Owners weigh the strength of existing income against the value of alternative use; occupiers weigh the security of their tenure against the scarcity of the formats they need. Planning policy, which seeks to protect industrial capacity in places, shapes how that tension resolves.
                </p>
                <p>
                  Newer formats have emerged in response, including intensification of existing estates and industrial accommodation built into mixed schemes. For occupiers, specification — power, clear height, loading, yard depth — leads the reading; for investors, the covenant and the replacement cost of the format lead it. The industrial and warehousing sector pages carry the asset-level detail; the location pages carry where the stock sits.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            RESIDENTIAL
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Residential</Eyebrow>
              <h2 className={H2}>The residential property market</h2>
              <p className={`${BODY} mt-6`}>
                The residential market runs on three parallel tracks. Owner-occupiers buy homes, financed where mortgages are involved through the lending market; private renters occupy homes let by landlords under tenancy agreements; and purpose-built rental adds professionally managed buildings in which the landlord is an institution rather than an individual. The tracks interact — rental demand follows employment, sales demand follows finance and confidence — but each carries its own documentation, costs and regulation.
              </p>
              <p className={`${BODY} mt-6`}>
                Geographically, the market is layered from the centre outward. The prime central districts read against international as well as domestic demand, and the properties there are frequently held under leasehold; the inner districts mix conversion stock with newer apartment schemes; the outer districts and suburbs carry the greater share of family housing. New development adds to all layers, from apartment schemes on regeneration sites to build-to-rent neighbourhoods run as managed operations.
              </p>
              <p className={`${BODY} mt-6`}>
                For buyers, the practical reading is the neighbourhood: transport, schools, green space, the character of the streets and the tenure and service charge attached to the specific property. For renters, it is the agreement and the management: what the tenancy sets, how the deposit is held and how repairs are handled. For investors, it is the occupier base beneath the rent and the costs between gross and net. The residential routes of this site — buying, letting, apartments and developments — are structured around those readings.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            INVESTMENT CONSIDERATIONS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Investment</Eyebrow>
              <h2 className={H2}>Investment considerations</h2>
              <p className={`${BODY} mt-6`}>
                For many readers, London stands for two ambitions at once: the patient creation of wealth through property held well, and the diversification of holdings across currencies, economies and legal systems. Both ambitions are legitimate, and neither is served by skipping the discipline between ambition and acquisition. The paragraphs that follow name the exposures openly, because an investment case that cannot survive its risks was never an investment case.
              </p>
              <p className={`${BODY} mt-6`}>
                The exposures are structural. Entry values in the capital are high, so the arithmetic of acquisition costs, transaction taxes and financing bears heavily on net outcomes — gross figures never establish a net return. Obsolescence and capital expenditure sit in wait for older commercial stock; service charges attach to most leased and managed occupation; leases expire and voids happen; planning consent is a process with an outcome that is sought, never assumed. International holders add currency exposure and the obligation to understand a tax regime that differs from their own and changes over time. Rental estimates, where they appear, are estimates — never contracted rents — and nothing on this page is a forecast or a promise of performance.
              </p>
              <p className={`${BODY} mt-6`}>
                Which jurisdiction applies should be stated plainly: London property sits under the law of England and Wales, and the tenure, registration and transaction tax rules of Scotland and Northern Ireland differ. Murivest Group Ltd works by mandate, with KYC and AML verification, and does not provide regulated financial advice; engagement begins on the{' '}
                <Link href="/united-kingdom/invest" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">investment pages</Link>{' '}
                or through the confidential{' '}
                <Link href="/united-kingdom/register-interest" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">register-interest route</Link>, and evidence is carried by the{' '}
                <Link href="/united-kingdom/market-outlook/london" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">London market outlook</Link>{' '}
                rather than by assertion here.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            DESK VIEW — pullquote
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-20 lg:py-24`}>
            <div className="max-w-3xl border-l-2 border-[#8B7355] pl-8 lg:pl-10">
              <p className={`${SEASONS} text-2xl italic leading-[1.45] text-[#2C2C2C] md:text-[1.75rem]`}>
                London rewards the reader who takes its districts one at a time.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            TRANSPORT
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Transport</Eyebrow>
              <h2 className={H2}>Transport infrastructure</h2>
              <p className={`${BODY} mt-6`}>
                Transport is the infrastructure that makes a federated market workable. The Underground carries the greatest share of the city’s movements; the Elizabeth line added an east–west spine through the centre; the Docklands Light Railway serves the eastern districts; the Overground and national rail lines knit the suburbs to the termini; buses and cycle routes fill the gaps; and the airports sit at the edges of the region. No single district depends on a single line, and the resilience of the network is itself part of what occupiers and residents buy into.
              </p>
              <p className={`${BODY} mt-6`}>
                The property implication runs in both directions. For commercial occupiers, access for staff and clients shapes the district choice before the building choice; a well-connected building in a lesser location routinely competes with a finer building that is harder to reach. For residential buyers and renters, the journey to work is one of the first questions asked, and the quality of the local stations — capacity, frequency, reliability — weighs alongside the character of the neighbourhood.
              </p>
              <p className={`${BODY} mt-6`}>
                History suggests the pattern will continue: infrastructure improvements have repeatedly reshaped where demand concentrates, and the districts served by newer capacity have absorbed growth that older cores could not house. The direction of that effect is structural; its timing and magnitude belong to the research and outlook pages, which carry sourced evidence rather than assertion.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            DISTRICTS — prose reading
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Districts</Eyebrow>
              <h2 className={H2}>Business districts of the capital</h2>
              <p className={`${BODY} mt-6`}>
                The City of London is the historic financial core, dense with banks, insurers and the professional practices that serve them, and read closely by investors for the quality of its income. Canary Wharf, to the east, is a purpose-built financial district whose campus form differs from the City’s; its identity, stock and residential activity are covered on the district page. The West End combines offices with the strongest retail streets in the country, and its occupier base leans media, creative and professional. Midtown and the South Bank carry institutional, professional and creative occupiers between the larger districts.
              </p>
              <p className={`${BODY} mt-6`}>
                Away from the centre, the eastern clusters have grown around technology and creative businesses, taking converted buildings and newer schemes within reach of the financial districts. Stratford, further east, is the clearest example of a growth district: a transport hub whose regeneration has added commercial space, housing and education uses at a scale few parts of the capital have seen in the modern period. Alongside them sit the specialised enclaves — the medical and life-science quarter in the east, the legal quarter of midtown — whose occupiers give their districts a distinct rhythm.
              </p>
              <p className={`${BODY} mt-6`}>
                The five districts Murivest Group Ltd publishes in depth — Canary Wharf, Docklands, Mayfair, the West End and Stratford — follow below, each with its own page. The rest are described here in structure rather than in detail, and the sectors pages carry the asset-class view that cuts across all of them.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            LONDON DISTRICTS — gap-px grid
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>London districts</Eyebrow>
              <h2 className={H2}>District pages for London</h2>
            </div>

            <div className="mt-14 grid gap-px border border-[#E5E2DC] bg-[#E5E2DC] sm:grid-cols-2 lg:grid-cols-4">
              {DISTRICTS.map((d) => (
                <CellCard key={d.href} tag="District" title={d.title} desc={d.desc} href={d.href} />
              ))}
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            SECTORS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Sectors</Eyebrow>
              <h2 className={H2}>Major economic sectors and their property footprints</h2>
              <p className={`${BODY} mt-6`}>
                Financial services remain the anchor occupier of the central districts, taking offices at scale and setting the tone for covenant quality across the City and Canary Wharf. Professional services — law, accountancy, consulting — occupy a similar footprint with a broader spread, from the City fringes to midtown. Technology businesses cluster in the eastern districts and the West End fringes, favouring character buildings and flexible space as often as corporate stock. The creative industries — media, advertising, fashion, film and television — thread through Soho and the fringe districts, and their demand shapes the older building stock as much as the new.
              </p>
              <p className={`${BODY} mt-6`}>
                Alongside them sit the sectors whose footprints are larger than their office demand suggests. Life sciences and higher education concentrate in specialist quarters and drive purpose-built demand that behaves differently from mainstream offices. Hospitality and the visitor economy support hotels, restaurants and the retail streets; logistics and the delivery economy run through the industrial estates; the public sector, healthcare and utilities occupy a stable institutional footprint across the city.
              </p>
              <p className={`${BODY} mt-6`}>
                Reading sectors alongside districts is the practical skill in London. The same postcode behaves differently when its dominant occupier consolidates, expands or changes nature, and the sector pages of this site exist so that an occupier or investor can follow that thread deliberately rather than infer it from the street.
              </p>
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
              <h2 className={H2}>Available properties in London</h2>
              <p className={`${BODY} mt-6`}>
                The properties below are drawn from Murivest Group Ltd’s managed dataset for the city and are the records currently published as available. Each listing states what is offered and on what basis — sale or lease, price as supplied, size where recorded — and links to a detail page that carries the fuller particulars. The grid is refreshed as instructions are added, transacted or withdrawn, so it is a live record rather than a catalogue.
              </p>
              <p className={`${BODY} mt-6`}>
                Two notes on reading it. First, the dataset is a floor, not a ceiling: instructions are added continuously, and off-market engagements authorised for publication appear through their own routes, so the absence of a record is not the absence of a market. Second, where a requirement is specific — a district, a size, a lease structure — the{' '}
                <Link href="/united-kingdom/contact" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">contact desk</Link>{' '}
                is the faster route, because the response is built around the requirement rather than around browsing.
              </p>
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

        {/* ═════════════════════════════════════════════════════════
            DEVELOPMENTS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>New build</Eyebrow>
              <h2 className={H2}>Relevant developments</h2>
              <p className={`${BODY} mt-6`}>
                Developments are published separately from single-asset listings because the decision they invite is different: a buyer commits to a scheme at a stage of its build, against completion information, configuration pricing and the developer’s record rather than against a standing building. The schemes below are the development records currently published for the city, with status, completion dates and pricing shown as supplied by the record.
              </p>
              <p className={`${BODY} mt-6`}>
                Each development links to its own page, where the configurations, availability and documentation are set out in full. New-build purchase carries its own considerations — stage payments, build completion, warranty and the service charge structure of a managed building — and the developments pages carry those points for each scheme. Where a scheme of a particular type is sought and none is published, the requirement route through the desk applies as it does for single assets.
              </p>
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

        {/* ═════════════════════════════════════════════════════════
            RESEARCH
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Evidence</Eyebrow>
              <h2 className={H2}>Market research for London</h2>
              <p className={`${BODY} mt-6`}>
                This page is deliberately qualitative: it describes structure, occupier bases and considerations without asserting figures, because figures belong to sourced, dated research rather than to a directory page. The evidence layer sits two clicks away. The{' '}
                <Link href="/united-kingdom/research" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">research pages</Link>{' '}
                carry published market reports, sector studies and economic commentary with their sources stated, and the{' '}
                <Link href="/united-kingdom/market-outlook/london" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">London market outlook</Link>{' '}
                applies that evidence to the capital specifically — how its markets are moving, what the published data shows and where the uncertainty sits.
              </p>
              <p className={`${BODY} mt-6`}>
                The division of labour is worth restating for London, because it is the market most prone to commentary without evidence. A structural description — what a district is, who occupies it, how its leases work — can be read here with confidence. Any question of direction, level or timing should be carried to the outlook and research pages, and anything those pages do not source is better treated as unknown than estimated. Where a reader needs evidence the published set does not yet contain, the enquiry route applies: the question is registered, answered from published sources, and the unsourced remainder is labelled as such.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            FAQ — details/summary
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-4">
                <Eyebrow>Questions</Eyebrow>
                <h2 className={`${H2} mb-6`}>Frequently asked questions</h2>
              </div>

              <div className="lg:col-span-8">
                {FAQS.map((faq) => (
                  <details key={faq.question} className="group border-b border-[#E5E2DC] py-6 first:border-t">
                    <summary
                      className={`flex list-none cursor-pointer items-start justify-between gap-4 [&::-webkit-details-marker]:hidden ${FOCUS}`}
                    >
                      <span
                        className={`${SEASONS} text-[17px] leading-snug text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8B7355] md:text-[18px]`}
                      >
                        {faq.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className="mt-0.5 text-lg font-light leading-none text-[#8B7355] transition-transform duration-300 group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <div className="tnr mt-4 max-w-2xl text-[14px] leading-[1.85] text-[#5A5A5A]">
                      {faq.answer}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            RELATED PAGES — numbered index
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>London routes</Eyebrow>
              <h2 className={H2}>Related pages</h2>
            </div>

            <div className="mt-16">
              {RELATED.map((r, i) => (
                <IndexRow
                  key={r.title}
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
