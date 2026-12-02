/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — LONDON DISTRICT: CANARY WHARF (private-office grade)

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
const PAGE_PATH = '/united-kingdom/locations/london/canary-wharf';
const PAGE_NAME = 'Canary Wharf Commercial Property';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Canary Wharf Commercial Property | Murivest United Kingdom',
  description: 'Canary Wharf commercial property through Murivest Group Ltd. Office environment, residential development, transport, amenities and investment considerations.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/locations/london/canary-wharf' },
  openGraph: {
    title: 'Canary Wharf Commercial Property | Murivest United Kingdom',
    description: 'Canary Wharf commercial property through Murivest Group Ltd. Office environment, residential development, transport, amenities and investment considerations.',
    url: 'https://murivest.com/united-kingdom/locations/london/canary-wharf',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Canary Wharf Commercial Property | Murivest United Kingdom',
    description: 'Canary Wharf commercial property through Murivest Group Ltd. Office environment, residential development, transport, amenities and investment considerations.',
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
    question: 'What sort of commercial space is found in Canary Wharf?',
    answer:
      'Canary Wharf is dominated by offices: purpose-built campus buildings with large floor plates, deep services and the resilience that banking and financial occupiers require of their premises. Alongside the campus stock sit smaller office buildings and flexible or serviced suites suited to growing firms and project teams. Availability is published from a managed dataset and changes as instructions are added, let or withdrawn; where a requirement is specific, the enquiry route through the contact desk is the faster path to a shortlist.',
  },
  {
    question: 'How does Canary Wharf connect to the rest of London?',
    answer:
      'The district is served by the Jubilee line, the Elizabeth line and the Docklands Light Railway, with river services on the water alongside and road crossings to the south and west. The Elizabeth line in particular connects the district to the City, the West End and points east and west beyond them, which has widened the catchment from which its offices draw their staff. For an occupier, the practical question is the journey its workforce and clients make; for a resident, it is the same question applied to daily life.',
  },
  {
    question: 'Is Canary Wharf suited to residential investors?',
    answer:
      'The residential market in Canary Wharf is built on the district itself: offices generate a workforce that rents and buys close to work, and the tower developments respond to that demand. The considerations are specific rather than unusual — service charges in managed high-rise buildings are material, tenure is commonly leasehold, and any rental figure attached to a scheme is an estimate until a tenancy is contracted. Investors should also weigh concentration risk: a district market moves with the occupier base that sustains it. Nothing on this page is a forecast, and engagement proceeds under mandate with verification.',
  },
  {
    question: 'How does an engagement for Canary Wharf property begin?',
    answer:
      'It begins with a stated requirement — the use in view, the area or size required, the specification, the timing — set out through the contact desk or drawn from a published listing. An enquiry is acknowledged and qualified against the requirement, and answered with matching availability or an honest description of the gap. Where an enquiry becomes an engagement, Murivest Group Ltd completes KYC and AML verification first; engagements are mandate-only, and the checks are administrative rather than onerous.',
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
    { '@type': 'FAQPage', mainEntity: [
      { '@type': 'Question', name: 'What sort of commercial space is found in Canary Wharf?', acceptedAnswer: { '@type': 'Answer', text: 'Canary Wharf is dominated by offices: purpose-built campus buildings with large floor plates, deep services and the resilience that banking and financial occupiers require of their premises. Alongside the campus stock sit smaller office buildings and flexible or serviced suites suited to growing firms and project teams. Availability is published from a managed dataset and changes as instructions are added, let or withdrawn; where a requirement is specific, the enquiry route through the contact desk is the faster path to a shortlist.' } },
      { '@type': 'Question', name: 'How does Canary Wharf connect to the rest of London?', acceptedAnswer: { '@type': 'Answer', text: 'The district is served by the Jubilee line, the Elizabeth line and the Docklands Light Railway, with river services on the water alongside and road crossings to the south and west. The Elizabeth line in particular connects the district to the City, the West End and points east and west beyond them, which has widened the catchment from which its offices draw their staff. For an occupier, the practical question is the journey its workforce and clients make; for a resident, it is the same question applied to daily life.' } },
      { '@type': 'Question', name: 'Is Canary Wharf suited to residential investors?', acceptedAnswer: { '@type': 'Answer', text: 'The residential market in Canary Wharf is built on the district itself: offices generate a workforce that rents and buys close to work, and the tower developments respond to that demand. The considerations are specific rather than unusual — service charges in managed high-rise buildings are material, tenure is commonly leasehold, and any rental figure attached to a scheme is an estimate until a tenancy is contracted. Investors should also weigh concentration risk: a district market moves with the occupier base that sustains it. Nothing on this page is a forecast, and engagement proceeds under mandate with verification.' } },
      { '@type': 'Question', name: 'How does an engagement for Canary Wharf property begin?', acceptedAnswer: { '@type': 'Answer', text: 'It begins with a stated requirement — the use in view, the area or size required, the specification, the timing — set out through the contact desk or drawn from a published listing. An enquiry is acknowledged and qualified against the requirement, and answered with matching availability or an honest description of the gap. Where an enquiry becomes an engagement, Murivest Group Ltd completes KYC and AML verification first; engagements are mandate-only, and the checks are administrative rather than onerous.' } },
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
  { tag: 'London district', title: 'Docklands', desc: 'The surrounding waterfront district and its converted and new-build stock.', href: '/united-kingdom/locations/london/docklands' },
  { tag: 'London district', title: 'Mayfair', desc: 'The prime district north of the parks, held within the City of Westminster.', href: '/united-kingdom/locations/london/mayfair' },
  { tag: 'London district', title: 'West End', desc: 'The neighbouring district’s offices, retail, hospitality and residential markets.', href: '/united-kingdom/locations/london/west-end' },
  { tag: 'London district', title: 'Stratford', desc: 'The growth district to the north-east, linked by the light railway.', href: '/united-kingdom/locations/london/stratford' },
  { tag: 'London district', title: 'Chelsea', desc: 'The neighbouring district of the Royal Borough, held between the King’s Road and the river.', href: '/united-kingdom/locations/london/chelsea' },
  { tag: 'London district', title: 'Knightsbridge', desc: 'The district between Hyde Park and Belgravia, along the Brompton Road corridor.', href: '/united-kingdom/locations/london/knightsbridge' },
];

const STOCK_ROWS = [
  { k: 'Office stock', v: 'The campus towers offer large floor plates suited to trading floors and open-plan operations; the smaller buildings offer space at a scale between the tower and the serviced suite; and flexible operators occupy floors across the district, letting firms take space without a long fitting-out programme.' },
  { k: 'Residential stock', v: 'Apartment schemes — for sale and for rent — have risen on the edges of the estate and across the wider district, many of them occupying sites that commercial use had not claimed.' },
  { k: 'Tenure', v: 'Tenure is commonly leasehold under the law of England and Wales, with service charges set by the scale of the building and its amenity.' },
  { k: 'Lease terms', v: 'Lease terms follow the commercial patterns of England and Wales: term, rent review, incentives, service charge and repairing obligation, with flexibility through break rights and assignment where the lease provides them.' },
  { k: 'Estimates', v: 'Rental figures attached to any scheme here are estimates until a tenancy is contracted, gross figures never establish net outcomes, and nothing on this page is a forecast or a promise of performance.' },
  { k: 'Jurisdiction', v: 'Property in Canary Wharf sits under the law of England and Wales; the frameworks of Scotland and Northern Ireland differ and are not extended here.' },
];

/* ─── MAIN PAGE ───────────────────────────────────────────────── */

export default async function CanaryWharfLocationPage() {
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
              <span className="text-white/80">Canary Wharf</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>London — Isle of Dogs</Eyebrow>
              <h1 className={H1}>Canary Wharf Commercial Property</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Canary Wharf is the purpose-built financial district of east London — a planned campus of office towers, managed public space and, increasingly, residential towers on the same ground. This page sets out how the district works as a property market: what its offices offer occupiers, what its residential development offers buyers and renters, how it connects to the rest of the capital and what an investor weighs before committing.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                  Enquire about Canary Wharf
                </Link>
                <Link href="/united-kingdom/sectors/offices" className={BTN_GHOST_DARK}>
                  Offices sector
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
              Financial district identity
            </h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Canary Wharf occupies the Isle of Dogs in the London Borough of Tower Hamlets, on the north bank of the Thames within a loop of the river. It was built as a planned financial district on land that had been dockside industry, and the plan is still legible: a grid of towers around protected public space, shops and restaurants at the base of the buildings, and a managed estate that keeps the streets, gardens and water edges to a consistent standard. The result reads differently from the City, whose streets evolved over centuries, and that difference is part of the district’s identity rather than a footnote to it.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  The occupier base defines the market. Banking, financial services, insurance and the professional practices that serve them take space here at scale, drawn by large, efficient floor plates, resilient building services and a campus where counterparties are neighbours. Around that core, technology firms, media businesses and the professional tenants of smaller buildings have broadened the mix, and the district’s employment now supports the residential market that shares its ground.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  For property purposes, the identity matters in one practical sense: the district behaves as a single managed environment with a concentrated occupier base, and both strengths and risks follow from that. Concentration gives depth of demand for the space the base wants; it also means the district moves with the industries that occupy it. Reading the district means reading that base first.
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {[
                    {
                      title: 'Ground',
                      desc: 'The Isle of Dogs in the London Borough of Tower Hamlets, on the north bank of the Thames within a loop of the river.',
                    },
                    {
                      title: 'Occupier base',
                      desc: 'Banking, financial services, insurance and the professional practices that serve them take space here at scale, drawn by large, efficient floor plates, resilient building services and a campus where counterparties are neighbours.',
                    },
                    {
                      title: 'Connections',
                      desc: 'The Jubilee line, the Elizabeth line and the Docklands Light Railway, with river services on the water alongside and road crossings to the south and west.',
                    },
                    {
                      title: 'How to read it',
                      desc: 'The district behaves as a single managed environment with a concentrated occupier base, and both strengths and risks follow from that.',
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
                A district built on one plan asks its investors to read that plan before they read the price.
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
                The commercial office environment
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>The office stock is predominantly modern and purpose-built. The campus towers offer large floor plates suited to trading floors and open-plan operations; the smaller buildings offer space at a scale between the tower and the serviced suite; and flexible operators occupy floors across the district, letting firms take space without a long fitting-out programme. Building services — power, cooling, standby capacity — are specified for occupiers whose operations cannot stop, which is why the district retains the occupiers it was built for.</p>
                <p>An occupier weighing Canary Wharf against other London districts is weighing four things at once. Specification and resilience: the campus buildings answer a brief that older City stock sometimes cannot. Cost and efficiency: large floor plates and modern services translate into usable space per pound committed, though the total commitment must be read against the lease. Amenity: retail, food and open space are managed into the estate, which shapes the working day. Access: the transport reading that follows in its own section below. Weighed together, these explain why the district holds its core occupiers and where its argument weakens for firms whose clients expect a West End address.</p>
                <p>Lease terms follow the commercial patterns of England and Wales: term, rent review, incentives, service charge and repairing obligation, with flexibility through break rights and assignment where the lease provides them. The sectors page for offices carries the asset-class detail; the letting routes linked at the foot of this page carry the availability.</p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Residential development activity
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>The residential story of Canary Wharf is one of towers added to a commercial campus. Apartment schemes — for sale and for rent — have risen on the edges of the estate and across the wider district, many of them occupying sites that commercial use had not claimed. The buildings are characteristically high-rise, managed, and sold or let from plan as often as from completion, with concierge, amenities and building services run as operations rather than as afterthoughts.</p>
                <p>The demand beneath them is largely internal to the district. The workforce that fills the offices generates the rental market; some of that workforce becomes the buying market; and the wider east London employment catchment adds to both. That link to employment is the structural strength of the rental market here and also its concentration: the same industries that fill the offices fill the apartments, and a district market moves with them.</p>
                <p>For buyers and investors, the practical readings are the ones this site applies everywhere, applied with district specifics. Tenure is commonly leasehold under the law of England and Wales, with service charges set by the scale of the building and its amenity; a target rent attached to a new scheme is an estimate until a tenancy is contracted; and the resale market, while deep, is busiest for the formats the district favours. The apartments and developments routes linked below carry the current schemes and stock.</p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Transport connections
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>Canary Wharf is served by three rail systems and the river. The Jubilee line runs through the district on its east–south route across London; the Docklands Light Railway links it to the surrounding eastern districts and the City airport side; and the Elizabeth line station connects the district directly to the City, the West End and points east and west beyond central London. River buses run on the water alongside, and road tunnels and bridges carry traffic and buses to the south and west of the Isle.</p>
                <p>For the office market, the effect is practical. A workforce can reach the district from a wide residential catchment — east London, south-east London and, since the Elizabeth line opened its central sections, the corridors that line its route — and clients reach it from the City and the airports without crossing the centre. Access was the district’s structural weakness before the newer connections; the argument has narrowed, and occupiers read the journey their people make rather than the map.</p>
                <p>For residents, the same connections define daily life: the commute to any part of the capital is measured from the district’s stations, and the growth of the residential population has followed the capacity that serves it. Transport is therefore the first structural item to verify in any district decision — not the last — because every other reading (occupier base, rental depth, resale breadth) sits downstream of access.</p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Amenities and daily life
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>The estate was built with its amenity planned in rather than grown around it. Retail and restaurants line the base of the towers and the malls between them; open space is held as managed parks and gardens along the water; and the estate management keeps the public realm — cleaning, security, planting, events — to a standard that individual buildings would struggle to match alone. The weekday population of the offices supports the shops and food operators, and the growing residential population extends their trading week.</p>
                <p>Beyond the estate boundary, the district integrates into the surrounding neighbourhoods of the Isle of Dogs and the wider borough: local high streets, schools, health provision and the open spaces along the river path. The residential towers have brought family life into a district built for work, and schools and community facilities have followed the population, as they do wherever a work district gains residents at scale. The reading for a buyer or renter is a familiar one: the managed estate answers weekday amenity well, and the surrounding streets answer the rest.</p>
                <p>For an occupier, amenity is more than convenience: it is part of how a building attracts and keeps the people who work in it. The district’s answer — concentrated, managed, at the door — is a genuine point of difference against districts where amenity is spread across independent streets, and it is one of the four weights an office decision here is weighed on.</p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Investment considerations
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>An income-bearing office in a district of banks, or a managed apartment let to the workforce that fills them, is the concrete form of an ambition most investors carry: an asset tied to a productive economy, held for income while the city grows around it. The ambition is sound; the discipline that protects it is naming what could go wrong before the commitment is made, which is the purpose of this section.</p>
                <p>The exposures here are specific. Occupier concentration: a district whose demand rests on banking and finance moves with those industries, in expansions and in consolidations. New supply: tower development adds competing floors and apartments, and the newest stock competes hardest with the older. Service charges in managed high-rise buildings are material and move with the operation of the estate. Residential tenure is commonly leasehold, with the obligations that tenure carries. Commercial leases carry the standard exposures of term, review, repair and void. International buyers add currency risk and a tax regime that differs from their own. Rental figures attached to any scheme here are estimates until a tenancy is contracted, gross figures never establish net outcomes, and nothing on this page is a forecast or a promise of performance.</p>
                <p>Property in Canary Wharf sits under the law of England and Wales; the frameworks of Scotland and Northern Ireland differ and are not extended here. Murivest Group Ltd engages by mandate with KYC and AML verification and does not provide regulated financial advice. The evidence for direction and level belongs to the <Link href="/united-kingdom/market-outlook/london" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">London market outlook</Link>; the routes for engagement are the <Link href="/united-kingdom/contact" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">contact desk</Link> and the published availability below.</p>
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
                <p>Because the query runs at city level, the grid shows the wider London availability, from which Canary Wharf records are identified by their stated location. Where a district-specific requirement is in view — a floor plate, a tower, a managed apartment — the <Link href="/united-kingdom/contact" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">contact desk</Link> applies the requirement against the dataset and the market directly, which is the faster route for a specific search.</p>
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
                <p>The development records currently published for the city are set out below, with status, completion and pricing as supplied by each record. For Canary Wharf specifically, the schemes of interest are the residential towers described earlier in this page, whose configurations and documentation are carried in full on their own pages. A buyer committing to a scheme from plan is committing to a process — stage payments, build completion, warranty and the service charge structure of a managed building — and the developments pages set those points out for each record.</p>
                <p>Where a scheme of a particular type is sought and none is published, the requirement route applies: the requirement is registered with the desk and worked against the pipeline as authorised. No scheme is described on this page beyond what its record supplies.</p>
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
                    <p className="tnr mt-4 max-w-2xl text-[14px] leading-[1.85] text-[#5A5A5A]">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            RELATED PAGES — Canary Wharf routes
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Canary Wharf routes</Eyebrow>
              <h2 className={H2}>Related pages</h2>
            </div>

            <div className="mt-16">
              {[
                { title: 'Offices', desc: 'The office sector across the United Kingdom: specification, leases and availability.', href: '/united-kingdom/sectors/offices' },
                { title: 'Apartments for sale', desc: 'Apartment configurations published for sale across London developments.', href: '/united-kingdom/apartments-for-sale/london' },
                { title: 'Developments', desc: 'New-build schemes published across the United Kingdom, with configurations and status.', href: '/united-kingdom/developments' },
                { title: 'London market outlook', desc: 'The evidence view of the London market, with sources stated and dated.', href: '/united-kingdom/market-outlook/london' },
                { title: 'Contact', desc: 'The desk route for requirements, enquiries and engagement.', href: '/united-kingdom/contact' },
              ].map((r, i) => (
                <IndexRow
                  key={r.href}
                  n={i + 1}
                  title={r.title}
                  desc={r.desc}
                  href={r.href}
                  last={i === 4}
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
