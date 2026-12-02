/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — BRISTOL LOCATION PAGE (private-office grade)

   Restyled 1:1 with the delivered United Kingdom hub reference: dark page hero,
   dark manifesto with key-characteristics rail, hairline long-form sections,
   district key/value table, kit listing/development cards, details/summary FAQ
   and the closing desk block. All original content, Sanity queries and JSON-LD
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
const PAGE_PATH = '/united-kingdom/locations/bristol';
const PAGE_NAME = 'Commercial property and investment in Bristol';
const CITY = 'Bristol';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Commercial Property in Bristol | Murivest United Kingdom',
  description: 'Commercial property and investment in Bristol: offices, regeneration districts, port-linked industry and residential, presented by Murivest Group Ltd.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/locations/bristol' },
  openGraph: {
    title: 'Commercial Property in Bristol | Murivest United Kingdom',
    description: 'Commercial property and investment in Bristol: offices, regeneration districts, port-linked industry and residential, presented by Murivest Group Ltd.',
    url: 'https://murivest.com/united-kingdom/locations/bristol',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Commercial Property in Bristol | Murivest United Kingdom',
    description: 'Commercial property and investment in Bristol: offices, regeneration districts, port-linked industry and residential, presented by Murivest Group Ltd.',
  },
};

const PROPERTIES_QUERY = `*[_type == "ukProperty" && country == "united-kingdom" && city == $city && status == "Available" && (!(defined(publicationStatus)) || publicationStatus != "archived")] | order(coalesce(publicationDate, _createdAt) desc) [0...6] { title, slug, subtitle, location, city, region, type, assetType, listingType, status, price, "netYield": yield, sqft, mainImage, publicationDate }`;

const DEVELOPMENTS_QUERY = `*[_type == "ukDevelopment" && city == $city && (!(defined(publicationStatus)) || publicationStatus != "archived")] | order(coalesce(publicationDate, _createdAt) desc) [0...6] { developmentName, slug, developerName, developmentType, city, region, developmentStatus, expectedCompletionDate, startingPrice, currency, pricingDescription, mainImage, "configCount": count(configurations) }`;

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
      { '@type': 'Question', name: 'What drives commercial property demand in Bristol?', acceptedAnswer: { '@type': 'Answer', text: 'Demand comes from several streams rather than one: aerospace and advanced engineering around Filton, a creative and digital economy with an animation heritage, financial and professional services in the core, two universities and their health partners, and the port and logistics market at Avonmouth and Portbury. Because the streams move on different cycles, the market is read asset by asset rather than through a single indicator.' } },
      { '@type': 'Question', name: 'How does the port shape the industrial market?', acceptedAnswer: { '@type': 'Answer', text: 'The Port of Bristol\u2019s working docks at Avonmouth and Portbury anchor a port-centric logistics cluster: storage and processing for imported goods, distribution serving the South West, and the large-format sheds that follow deep-water trade. The M4 and M5 motorways meet just north of the city, so road-connected distribution sits beside sea-connected storage — a combination few regional cities have, and the reason industrial demand here reads differently from inland markets.' } },
      { '@type': 'Question', name: 'Which transaction taxes apply to a purchase in Bristol?', acceptedAnswer: { '@type': 'Answer', text: 'Bristol is in England, so purchases fall under Stamp Duty Land Tax, administered by HMRC, and title is registered with HM Land Registry. Rates, surcharges and reliefs differ between residential and commercial property and change over time, so they are confirmed with professional advisers and official government sources at the point of transaction. Scotland applies Land and Buildings Transaction Tax, and Wales applies Land Transaction Tax.' } },
      { '@type': 'Question', name: 'How does the harbourside shape the property market?', acceptedAnswer: { '@type': 'Answer', text: 'The floating harbour runs through the centre as a heritage setting that now carries offices, homes, cultural venues and visitor trade, converted from the warehouses and works of the port\u2019s earlier era. That setting draws occupiers and residents alike, but it also carries constraints: conservation controls, protected views and the practical limits of listed fabric. Regeneration along the water has proceeded in phases, and each phase has been priced against those constraints.' } },
      { '@type': 'Question', name: 'Does Murivest Group Ltd hold property listings in Bristol?', acceptedAnswer: { '@type': 'Answer', text: 'Instructions are published from the firm\u2019s managed dataset as engagements and authorisations permit, and the grid on this page shows records with city set to Bristol and status Available. Availability changes as instructions are added, let, sold or withdrawn, so the grid is a snapshot rather than a catalogue. Where nothing current fits a requirement, an enquiry through the contact page lets the team work the requirement against the market.' } },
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

const MANIFESTO_POINTS = [
  {
    title: 'Several streams',
    desc: 'Demand arrives in several streams — engineering, creative, professional, port — that move on different cycles.',
  },
  {
    title: 'Heritage setting',
    desc: 'The historic setting constrains and characterises in equal measure: conservation controls shape what can change and what commands a premium.',
  },
  {
    title: 'Three geographies',
    desc: 'The geography splits between the historic core, the northern engineering belt and the western docks, which the sections below treat as distinct markets.',
  },
];

const DISTRICT_ROWS = [
  { k: 'The historic core and Corn Street', v: 'Professional and financial services in Georgian fabric, with boutiques and markets at street level.' },
  { k: 'The Temple Quarter', v: 'Newer offices and mixed use east of the centre, under a published enterprise-zone and regeneration framework.' },
  { k: 'The harbourside', v: 'Converted warehouses and waterfront offices, homes and venues along the floating harbour.' },
  { k: 'Filton and north Bristol', v: 'The aerospace and engineering belt, with campus-scale premises and business parks along the M4 corridor.' },
  { k: 'Avonmouth and Severnside', v: 'The port-centric industrial and distribution cluster beside the Avonmouth docks.' },
  { k: 'Cribbs Causeway and the northern fringe', v: 'Out-of-centre retail and associated trade at the motorway approach.' },
];

const RELATED = [
  { title: 'Locations', desc: 'The locations hub, covering every city and area published in the United Kingdom section.', href: '/united-kingdom/locations' },
  { title: 'Liverpool', desc: 'The Liverpool city page — another port city, read for comparison.', href: '/united-kingdom/locations/liverpool' },
  { title: 'Birmingham', desc: 'The Birmingham city page, structured for comparison with this one.', href: '/united-kingdom/locations/birmingham' },
  { title: 'Market outlook', desc: 'The desk’s qualitative outlook across the United Kingdom’s markets.', href: '/united-kingdom/market-outlook' },
  { title: 'Listings', desc: 'The listings hub and its category schedules across the United Kingdom.', href: '/united-kingdom/listings' },
  { title: 'Industrial and logistics', desc: 'The sector page for the market Bristol’s port anchors.', href: '/united-kingdom/sectors/industrial-logistics' },
];

const FAQS: { question: string; answer: React.ReactNode }[] = [
  {
    question: 'What drives commercial property demand in Bristol?',
    answer:
      'Demand comes from several streams rather than one: aerospace and advanced engineering around Filton, a creative and digital economy with an animation heritage, financial and professional services in the core, two universities and their health partners, and the port and logistics market at Avonmouth and Portbury. Because the streams move on different cycles, the market is read asset by asset rather than through a single indicator.',
  },
  {
    question: 'How does the port shape the industrial market?',
    answer:
      'The Port of Bristol’s working docks at Avonmouth and Portbury anchor a port-centric logistics cluster: storage and processing for imported goods, distribution serving the South West, and the large-format sheds that follow deep-water trade. The M4 and M5 motorways meet just north of the city, so road-connected distribution sits beside sea-connected storage — a combination few regional cities have, and the reason industrial demand here reads differently from inland markets.',
  },
  {
    question: 'Which transaction taxes apply to a purchase in Bristol?',
    answer:
      'Bristol is in England, so purchases fall under Stamp Duty Land Tax, administered by HMRC, and title is registered with HM Land Registry. Rates, surcharges and reliefs differ between residential and commercial property and change over time, so they are confirmed with professional advisers and official government sources at the point of transaction. Scotland applies Land and Buildings Transaction Tax, and Wales applies Land Transaction Tax.',
  },
  {
    question: 'How does the harbourside shape the property market?',
    answer:
      'The floating harbour runs through the centre as a heritage setting that now carries offices, homes, cultural venues and visitor trade, converted from the warehouses and works of the port’s earlier era. That setting draws occupiers and residents alike, but it also carries constraints: conservation controls, protected views and the practical limits of listed fabric. Regeneration along the water has proceeded in phases, and each phase has been priced against those constraints.',
  },
  {
    question: 'Does Murivest Group Ltd hold property listings in Bristol?',
    answer: (
      <>
        Instructions are published from the firm’s managed dataset as engagements and authorisations permit, and the grid on this page shows records with city set to Bristol and status Available. Availability changes as instructions are added, let, sold or withdrawn, so the grid is a snapshot rather than a catalogue. Where nothing current fits a requirement, an enquiry through the{' '}
        <Link href="/united-kingdom/contact" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">contact page</Link>{' '}
        lets the team work the requirement against the market.
      </>
    ),
  },
];

export default async function BirminghamLocationPage() {
  const properties = (await client.fetch(PROPERTIES_QUERY, { city: CITY })) as ListingSummary[];
  const developments = (await client.fetch(DEVELOPMENTS_QUERY, { city: CITY })) as DevelopmentSummary[];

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
              <span className="text-white/80">Bristol</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>Bristol</Eyebrow>
              <h1 className={H1}>Commercial property and investment in Bristol</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Bristol is a port city turned knowledge economy: aerospace and advanced
                engineering in the north, a creative and digital core, professional
                services in the centre, and working docks on the Severn that anchor a
                logistics cluster. This page sets out the economy, the markets and the
                districts, then links to availability, research and enquiry routes.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                  Enquire through the United Kingdom desk
                </Link>
                <Link href="/united-kingdom/commercial-property-for-sale" className={BTN_GHOST_DARK}>
                  Commercial property for sale
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            MANIFESTO — city and market overview
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>City overview</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>Bristol: city and market overview</h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Bristol grew as a port, and the port built the city readers see today: the warehouses and merchant houses of the old centre, the Georgian terraces of Clifton across the Avon gorge, and engineering works associated with Isambard Kingdom Brunel — the suspension bridge above the gorge and the pioneering iron ship moored in the harbour among them. The working docks moved to the Severn in the last century, leaving the floating harbour as a heritage setting in the heart of the city.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  The modern economy layered onto that base is distinctive. Aerospace and advanced engineering grew at Filton in the north; a creative and digital sector with an animation heritage settled in the centre and its fringes; and the universities — the University of Bristol and the University of the West of England — anchor research, health and graduate supply. The Temple Quarter east of the centre carries a published enterprise-zone and regeneration framework.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  For property purposes, three features matter. Demand arrives in several streams — engineering, creative, professional, port — that move on different cycles. The historic setting constrains and characterises in equal measure: conservation controls shape what can change and what commands a premium. And the geography splits between the historic core, the northern engineering belt and the western docks, which the sections below treat as distinct markets. The{' '}
                  <Link href="/united-kingdom/locations" className="text-[#C9A87C] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-white">
                    locations hub
                  </Link>{' '}
                  places Bristol alongside the other city profiles.
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {MANIFESTO_POINTS.map((pr) => (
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
              <h2 className={H2}>Economic profile of Bristol</h2>
              <p className={`${BODY} mt-6`}>
                The engineering economy remains the signature. Aerospace design and manufacture at Filton, advanced engineering and semiconductor design work across the northern districts, and the supply chains that serve them give the city a research-and-development depth most regional economies lack. The Ministry of Defence maintains a major procurement presence at Abbey Wood in the north of the city, adding a steady public-sector employer.
              </p>
              <p className={`${BODY} mt-6`}>
                The creative and digital economy is the second signature: animation and screen production, advertising and design, software and games, concentrated in the centre, Old Market and the Temple Quarter. Financial and professional services occupy the historic core, and the two universities with their health partners anchor the knowledge base. The visitor economy, fed by the harbourside and the historic centre, sustains hotels and leisure property.
              </p>
              <p className={`${BODY} mt-6`}>
                For property work the relevant point is that no single stream sets the cycle. Engineering demand reads research programmes and defence procurement; creative demand reads specification and culture; professional demand reads the service economy; port demand reads trade. Each is analysed on its own terms below, and the city-level outlook pages carry the desk’s qualitative reading of conditions as they change.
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
              <Eyebrow>Commercial market</Eyebrow>
              <h2 className={H2}>The commercial property market in Bristol</h2>
              <p className={`${BODY} mt-6`}>
                The commercial market divides by geography. The historic core and the Temple Quarter carry offices and mixed use; the harbourside carries converted offices, leisure and homes; north Bristol carries the engineering campus and business-park stock along the M4 corridor; and Avonmouth and Severnside to the west carry the port-centric industrial and distribution market. Occupier demand follows those geographies closely.
              </p>
              <p className={`${BODY} mt-6`}>
                The market follows English structures. Purchases attract Stamp Duty Land Tax, title is registered with HM Land Registry, and leases and contracts follow English law, with the standard toolkit of rent reviews, service charges and repairing obligations. Those structures are set out in the buy and rent sections of this site; the points specific to Bristol are the geographies named above and the covenant mix each carries.
              </p>
              <p className={`${BODY} mt-6`}>
                Current instructions are published through the national schedules: the{' '}
                <Link href="/united-kingdom/commercial-property-for-sale" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">commercial property for sale hub</Link>{' '}
                and the{' '}
                <Link href="/united-kingdom/commercial-property-to-let" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">commercial property to let hub</Link>, where city-level availability including Bristol is maintained. Both are drawn from the managed dataset and link through to full particulars. Where a requirement is specific, the enquiry route through the contact page is usually faster than browsing.
              </p>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Office market
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  The office geography spans centuries of stock. The historic core carries offices in Georgian terraces and around Queen Square and Corn Street; the Temple Quarter has added larger, newer buildings east of the centre under the published enterprise-zone framework; the harbourside mixes converted warehouses with purpose-built waterfront offices; and north Bristol’s business parks serve the engineering and technology occupiers of the M4 corridor.
                </p>
                <p>
                  Occupier demand comes from professional and financial services, the creative and digital sector, engineering and technology businesses, and public bodies. The two universities keep the graduate labour pool deep, which is why design-led occupiers and research-led businesses recur here. Requirements differ accordingly: professional occupiers read address and fit-out; creative occupiers read character and cost; engineering occupiers read campus amenity and parking.
                </p>
                <p>
                  For landlords, the questions are lease structure, incentive and the service charge that keeps multi-let buildings competitive; for occupiers, the total cost of occupation and the exit rights inside the lease. The{' '}
                  <Link href="/united-kingdom/sectors/offices" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">offices sector page</Link>{' '}
                  carries the firm’s approach to the sector across the United Kingdom, including how grades of stock are distinguished and how lease terms are structured.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Retail market
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Retail divides between the modern centre and the historic streets. Broadmead and the covered shopping centre carry the high-street names; the old core around Corn Street and the cobbled lanes carries boutiques, cafés and markets — St Nicholas Market among them; Gloucester Road and North Street hold two of the strongest independent strips in regional retail; and Clifton village serves its own neighbourhood trade. The Mall at Cribbs Causeway anchors the out-of-centre offer to the north.
                </p>
                <p>
                  The sector’s structural questions are the familiar ones: how footfall distributes between centre, historic core and strips; how online retail changes unit demand; and how food, beverage and leisure rebalance the mix. Bristol’s independent sector is the variable that distinguishes it — the strips survive on distinctiveness rather than footfall alone, and the landlord who owns there underwrites culture as much as covenant.
                </p>
                <p>
                  The{' '}
                  <Link href="/united-kingdom/sectors/retail" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">retail sector page</Link>{' '}
                  describes how the firm works the sector, and the{' '}
                  <Link href="/united-kingdom/market-outlook" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">market outlook</Link>{' '}
                  publishes the desk’s qualitative reading of conditions across the United Kingdom. Neither invents figures: where a quantitative view is warranted, it is sourced and dated in the research pages.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Industrial and logistics market
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  The industrial market is port-led. Avonmouth and Severnside, beside the Avonmouth docks, carry storage, processing and distribution for goods arriving by sea; the Royal Portbury dock, on the southern shore near the M5, handles automotive and forest-product trade; and the sheds that serve both sit within reach of the M4 and M5 interchange at Almondsbury. Road-connected distribution and sea-connected storage sit side by side.
                </p>
                <p>
                  Inland of the docks, engineering occupiers shape demand: aerospace and advanced-manufacturing premises at Filton and along the northern corridor, where power supply, clear working height and precision services matter more than yard geometry. Urban industrial — trade counters, light industrial and last-mile distribution — serves the city from estates on the eastern and southern fringes.
                </p>
                <p>
                  The{' '}
                  <Link href="/united-kingdom/sectors/industrial-logistics" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">industrial and logistics sector page</Link>{' '}
                  sets out how the firm reads specification and underwrites investment in the sector. Occupiers with defined requirements — size, power, yard geometry, timing — are usually served better by an enquiry than by browsing, because the requirement is worked against the market as instructed rather than against what happens to be listed.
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
              <h2 className={H2}>Residential property market</h2>
              <p className={`${BODY} mt-6`}>
                The residential market is set by geography and heritage. Clifton’s Georgian terraces and the harbourside’s converted warehouses form the characterful core; the Temple Quarter and the eastern districts carry the newer apartment stock; and the suburbs — Redland, Cotham, Bishopston and the leafy streets north of the Downs — carry the family market. The universities support a substantial student rental market across the inner districts.
              </p>
              <p className={`${BODY} mt-6`}>
                Build-to-rent has grown in the centre and along the Temple Quarter, giving renters a professionally managed option alongside the smaller landlords who dominate the older streets. For investors, the questions are the standard residential ones: service charges and management quality in apartment buildings, the cost of maintaining listed and older fabric, void risk between tenancies, and the difference between a target rent and a contracted one.
              </p>
              <p className={`${BODY} mt-6`}>
                Buyers read the same fundamentals here as elsewhere on this site. The{' '}
                <Link href="/united-kingdom/buy/residential-property" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">residential property</Link>{' '}
                and{' '}
                <Link href="/united-kingdom/buy/buy-to-let" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">buy-to-let</Link>{' '}
                pages carry those points in detail for purchasers, and the jurisdiction notes in the investment section below state which legal rules apply to a Bristol purchase.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            INVESTMENT CONSIDERATIONS — with jurisdiction notes
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Considerations</Eyebrow>
              <h2 className={H2}>Investment considerations</h2>
              <p className={`${BODY} mt-6`}>
                The considerations worth naming before a Bristol commitment are specific. Heritage constraints are real: conservation areas, listed fabric and protected views slow and constrain change, and the cost of maintaining older stock belongs in the underwriting. Multi-stream demand cuts both ways — several cycles support the market, but each asset still hangs on its own occupier, so selection and specification decide outcomes before the city’s name does. Port-linked industrial reads trade and shipping patterns, which are visible but cyclical.
              </p>
              <p className={`${BODY} mt-6`}>
                Process discipline applies to every engagement. Murivest Group Ltd works mandate-only, subject to KYC and AML verification; views on price and yield are not formal valuations; and nothing on this page predicts future performance. Estimates are labelled as such, gross figures are shown separately from net, and no rental outcome is presented as certain.
              </p>
            </div>

            <KVTable
              className="mt-14"
              rows={[
                {
                  k: 'Which jurisdiction',
                  v: 'This page addresses England. Stamp Duty Land Tax applies to purchases, tenure follows English law — freehold and leasehold — and title is registered with HM Land Registry.',
                },
                {
                  k: 'Scotland and Wales',
                  v: 'Scotland differs materially: Land and Buildings Transaction Tax, Registers of Scotland and a different tenure framework apply there, as the Edinburgh and Glasgow pages explain. Wales applies Land Transaction Tax, and its border lies close to this region.',
                },
                {
                  k: 'Across borders',
                  v: 'The documentation changes at the border, not just the address.',
                },
              ]}
            />
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            DESK VIEW — pullquote
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-20 lg:py-24`}>
            <div className="max-w-3xl border-l-2 border-[#8B7355] pl-8 lg:pl-10">
              <p className={`${SEASONS} text-2xl italic leading-[1.45] text-[#2C2C2C] md:text-[1.75rem]`}>
                Bristol runs on several demand streams at once — engineering, creative, professional and port — and rewards readers who take them asset by asset.
              </p>
              <p className="mt-5 text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]">
                Murivest Group Ltd — United Kingdom desk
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
              <Eyebrow>Connectivity</Eyebrow>
              <h2 className={H2}>Transport infrastructure</h2>
              <p className={`${BODY} mt-6`}>
                Road geometry organises the region: the M4 and M5 cross at Almondsbury to the north, putting Bristol within motorway reach of London, the Midlands and South Wales; the port entrances sit on that network; and the city’s own congestion is the cost of its historic street pattern. Rail runs through Temple Meads at the edge of the Temple Quarter, with intercity services to London and the West and regional services across the South West.
              </p>
              <p className={`${BODY} mt-6`}>
                Bristol Airport serves the region from its site to the southwest, and published proposals — MetroWest rail reinstatements and bus and ferry improvements — set out how local connectivity is intended to develop. These are statements of intent whose schedules have been revised before; the official published position, not this page, is the authority on what will be delivered and when. Property decisions should not rest on delivery dates this page cannot verify.
              </p>
              <p className={`${BODY} mt-6`}>
                For property, the layers weigh differently by asset. Offices and homes read Temple Meads and the commute catchment; engineering occupiers read the M4 corridor and airport access; logistics reads the M4 and M5 interchange and the port; and the harbourside reads ferry, cycle and walking networks as much as roads. As with any city, the transport question is asset-specific before it is general.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            BUSINESS DISTRICTS — key/value table
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Districts</Eyebrow>
              <h2 className={H2}>Business districts</h2>
              <p className={`${BODY} mt-6`}>
                The city’s commercial geography divides into recognisable districts, each with its own stock, occupier base and price level. The principal ones for property purposes:
              </p>
            </div>

            <KVTable className="mt-14" rows={DISTRICT_ROWS} />

            <div className={`${BODY} mt-14 max-w-2xl space-y-6`}>
              <p>
                Reading districts before buildings saves time, because each carries its own covenant mix — a floor in the Temple Quarter and a shed at Avonmouth are different markets that happen to share a city. The city pages for{' '}
                <Link href="/united-kingdom/locations/liverpool" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">Liverpool</Link>{' '}
                and{' '}
                <Link href="/united-kingdom/locations/birmingham" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">Birmingham</Link>{' '}
                follow the same district-first structure, which makes comparison across the regional cities straightforward.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            SECTORS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Sectors</Eyebrow>
              <h2 className={H2}>Major economic sectors</h2>
              <p className={`${BODY} mt-6`}>
                Aerospace and advanced engineering lead: design, manufacture and research at Filton and across the northern corridor, with the supply chains and test facilities that follow them. Semiconductor and systems design work adds a research intensity that supports the professional-services market. Defence procurement at Abbey Wood adds a steady public-sector anchor to the northern districts.
              </p>
              <p className={`${BODY} mt-6`}>
                The creative and digital economy forms the second signature — animation and screen production, advertising, design, software and games — concentrated in the centre, Old Market and the Temple Quarter. Financial and professional services occupy the historic core; the universities and health partners anchor research and education; and the port, logistics and trade complex sustains the western and dockside economy.
              </p>
              <p className={`${BODY} mt-6`}>
                Each sector leaves a different fingerprint on property. Engineering reads campus premises and corridor access; creative demand reads character, cost and culture; professional demand reads address and fit-out; port and logistics demand reads quay side and motorway geometry. The multi-stream structure is the point: it is why Bristol is read asset by asset, and why the sector pages of this site map onto the city’s geography so directly.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            AVAILABILITY
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Availability</Eyebrow>
              <h2 className={H2}>Available properties in Bristol</h2>
              <p className={`${BODY} mt-6`}>
                The grid below draws on Murivest Group Ltd’s managed dataset, showing instructions recorded with city set to Bristol and status recorded as Available, ordered by publication date and limited to the six most recent. Records are shown as supplied by owners or their representatives, and fields render only where the record defines them — an entry without a stated price shows no price rather than an estimate.
              </p>
              <p className={`${BODY} mt-6`}>
                Reading the cards follows the disclosure discipline used across the site. The status tag reflects the record’s own status field; price, net yield and size appear only where supplied; and the location line draws on the record’s own location fields. Views on price and yield are not formal valuations, and figures shown are estimates rather than offers.
              </p>
              <p className={`${BODY} mt-6`}>
                Availability changes as instructions are added, let, sold or withdrawn, so the grid is a snapshot rather than a catalogue. The{' '}
                <Link href="/united-kingdom/listings" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">listings hub</Link>{' '}
                carries the fuller schedule across the United Kingdom, and an enquiry through the{' '}
                <Link href="/united-kingdom/contact" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">contact page</Link>{' '}
                lets a specific requirement be worked against the market directly.
              </p>
            </div>

            {properties.length > 0 ? (
              <div className="mt-14 grid gap-8 border-t border-[#E5E2DC] pt-14 md:grid-cols-3 lg:gap-10">
                {properties.map((p) => (
                  <ListingCard key={p.slug.current} p={p} />
                ))}
              </div>
            ) : null}
            <EmptyNote />
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            DEVELOPMENTS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Developments</Eyebrow>
              <h2 className={H2}>Relevant developments in Bristol</h2>
              <p className={`${BODY} mt-6`}>
                The development grid draws on the same dataset’s development records for the city. Cards show the development name, the developer where supplied, the development status where supplied, and completion information as recorded. Completion dates are shown as supplied and are not commitments, and the card says nothing the record does not.
              </p>
              <p className={`${BODY} mt-6`}>
                Developments are presented without marketing language. Pricing appears only where the record supplies it, qualified by the record’s own pricing description where present, and is presented as a starting point rather than an offer. Building safety, tenure and service-charge positions are confirmed in documentation during a transaction, not on a card.
              </p>
              <p className={`${BODY} mt-6`}>
                The{' '}
                <Link href="/united-kingdom/developments" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">developments hub</Link>{' '}
                carries the fuller schedule across the United Kingdom. Where a development is of interest but its published record is thin — few configurations, or a pricing position not yet stated — an enquiry is the correct next step, because allocations and terms are often agreed before they are published.
              </p>
            </div>

            {developments.length > 0 ? (
              <div className="mt-14 grid gap-8 border-t border-[#E5E2DC] pt-14 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
                {developments.map((d) => (
                  <DevelopmentCard key={d.slug.current} d={d} />
                ))}
              </div>
            ) : null}
            <EmptyNote />
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            RESEARCH
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Research</Eyebrow>
              <h2 className={H2}>Market research</h2>
              <p className={`${BODY} mt-6`}>
                The{' '}
                <Link href="/united-kingdom/research" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">research hub</Link>{' '}
                publishes the desk’s written work across the United Kingdom — sector studies covering offices, retail, industrial and residential, alongside economics and market reports. Research on this site is written to be self-contained: where a figure appears, it is sourced and dated; where it does not, the analysis is structural and says so.
              </p>
              <p className={`${BODY} mt-6`}>
                The{' '}
                <Link href="/united-kingdom/market-outlook" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">market outlook hub</Link>{' '}
                carries the desk’s qualitative reading of conditions across the United Kingdom’s regional markets, and links city material where it has been published. It is revised as conditions change rather than on a fixed calendar, and it links back to the underlying research where one exists.
              </p>
              <p className={`${BODY} mt-6`}>
                The intended sequence is research first, then buildings: read the sector and outlook pages, form the questions, then bring them to a tour or an enquiry. Enquiries that arrive with questions formed get better answers, because the response can be built around the requirement rather than around orientation.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            FAQ — details/summary
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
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
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Related</Eyebrow>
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
