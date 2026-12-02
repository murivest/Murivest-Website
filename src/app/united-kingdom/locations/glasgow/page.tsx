/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — GLASGOW LOCATION PAGE (private-office grade)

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
const PAGE_PATH = '/united-kingdom/locations/glasgow';
const PAGE_NAME = 'Commercial property and investment in Glasgow';
const CITY = 'Glasgow';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Commercial Property in Glasgow | Murivest United Kingdom',
  description: 'Commercial property and investment in Glasgow: commercial grid, riverside financial district, regeneration corridors and logistics, from Murivest Group Ltd.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/locations/glasgow' },
  openGraph: {
    title: 'Commercial Property in Glasgow | Murivest United Kingdom',
    description: 'Commercial property and investment in Glasgow: commercial grid, riverside financial district, regeneration corridors and logistics, from Murivest Group Ltd.',
    url: 'https://murivest.com/united-kingdom/locations/glasgow',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Commercial Property in Glasgow | Murivest United Kingdom',
    description: 'Commercial property and investment in Glasgow: commercial grid, riverside financial district, regeneration corridors and logistics, from Murivest Group Ltd.',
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
      { '@type': 'Question', name: 'What drives commercial property demand in Glasgow?', acceptedAnswer: { '@type': 'Answer', text: 'Demand is services-led: financial and business services concentrated in the riverside district and the commercial grid, media and creative production anchored at Pacific Quay, the universities and their health partners, a retail and hospitality economy of regional scale, and logistics drawn by the motorway geometry. Since the streams run on different cycles, each asset is read through its own stream rather than through a single indicator. Covenant depth varies by district, which is why district choice is made before building choice.' } },
      { '@type': 'Question', name: 'How does regeneration shape the Glasgow market?', acceptedAnswer: { '@type': 'Answer', text: 'The Clyde corridor and the eastern gateway have been reworked in phases over decades, and the frameworks that govern them continue to programme new districts. Value follows delivery: districts that have actually changed — the riverside quarter, the Merchant City conversions, the west\u2019s hospitality strip — price differently from those where change is only announced. Underwriting therefore reads schedules and completions, not plans alone, and treats announced schemes as upside rather than as fact.' } },
      { '@type': 'Question', name: 'Which transaction taxes apply to a purchase in Glasgow?', acceptedAnswer: { '@type': 'Answer', text: 'Glasgow is in Scotland, so the transaction tax is Land and Buildings Transaction Tax — not Stamp Duty Land Tax, which applies in England and Northern Ireland — and title is registered with Registers of Scotland, with the conveyance and lease governed by Scots law. Rates and reliefs move over time and split between residential and commercial property, so the position when the transaction happens is confirmed with advisers and against the official government sources. The documentation differs at the border, not just the address.' } },
      { '@type': 'Question', name: 'How strong is Glasgow\u2019s retail offer, and how is it changing?', acceptedAnswer: { '@type': 'Answer', text: 'The Style Mile — Argyle Street, Buchanan Street and Sauchiehall Street — gives the centre a density of retail trade that few regional cities match, anchored by covered centres and extended by the Merchant City and the west-end strips. The familiar structural questions all apply: how footfall distributes between centre, strips and out-of-centre parks, how online selling reshapes what units are needed, and how food, beverage and leisure tilt the balance. The width of the offer means the answer differs street by street.' } },
      { '@type': 'Question', name: 'Does Murivest Group Ltd hold property listings in Glasgow?', acceptedAnswer: { '@type': 'Answer', text: 'Records appear from the firm\u2019s managed dataset as engagements and authorisations allow, and the grid above lists those whose city is Glasgow and whose status reads Available. Availability shifts as instructions come in, are let, sold or withdrawn, so the grid reads as a moment in time, not as the whole market. Where nothing current fits, the contact page takes the requirement to the desk, and the desk works it against the market directly.' } },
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
    title: 'Regeneration first',
    desc: 'Regeneration is the organising story: the riverside quarters and the eastern gateway have been reworked in phases over decades, and each phase has changed the districts around it.',
  },
  {
    title: 'Side-by-side streams',
    desc: 'Several demand streams — finance, media, universities, retail, logistics — run side by side.',
  },
  {
    title: 'Four geographies',
    desc: 'The geography splits between the commercial grid, the financial quarter, the west and the eastern corridor; the sections below take those geographies one at a time.',
  },
];

const DISTRICT_ROWS = [
  { k: 'The commercial grid', v: 'Blythswood and the central streets, carrying department stores, professional practices and Victorian commercial fabric.' },
  { k: 'The IFSD and Broomielaw', v: 'The riverside financial and business services quarter, with modern floors, hotels and the address the sector reads.' },
  { k: 'Merchant City', v: 'Converted warehouses, creative occupiers, hospitality and city residences east of the grid.' },
  { k: 'Pacific Quay and the south bank', v: 'Media studios, the exhibition and conference campus, and the development ground beside them.' },
  { k: 'Finnieston and the west', v: 'The hospitality strip, offices and the professional fringe that runs toward the West End.' },
  { k: 'Clyde Gateway and the east', v: 'The regeneration corridor and the industrial and logistics district along the M74.' },
];

const RELATED = [
  { title: 'Locations', desc: 'Every city and area profile in the United Kingdom section, collected on one hub.', href: '/united-kingdom/locations' },
  { title: 'Edinburgh', desc: 'The Edinburgh page, its Scottish counterpart, built for side-by-side reading.', href: '/united-kingdom/locations/edinburgh' },
  { title: 'Manchester', desc: 'The Manchester city page, a regional services economy read the same district-first way.', href: '/united-kingdom/locations/manchester' },
  { title: 'Market outlook', desc: 'The desk’s reading of market conditions today, held qualitative and revised as they change.', href: '/united-kingdom/market-outlook' },
  { title: 'Listings', desc: 'The listings hub and its category schedules, carrying live instructions across the United Kingdom.', href: '/united-kingdom/listings' },
  { title: 'Industrial and logistics', desc: 'The sector page for the market the motorway box anchors.', href: '/united-kingdom/sectors/industrial-logistics' },
];

const FAQS: { question: string; answer: React.ReactNode }[] = [
  {
    question: 'What drives commercial property demand in Glasgow?',
    answer:
      'Demand is services-led: financial and business services concentrated in the riverside district and the commercial grid, media and creative production anchored at Pacific Quay, the universities and their health partners, a retail and hospitality economy of regional scale, and logistics drawn by the motorway geometry. Since the streams run on different cycles, each asset is read through its own stream rather than through a single indicator. Covenant depth varies by district, which is why district choice is made before building choice.',
  },
  {
    question: 'How does regeneration shape the Glasgow market?',
    answer:
      'The Clyde corridor and the eastern gateway have been reworked in phases over decades, and the frameworks that govern them continue to programme new districts. Value follows delivery: districts that have actually changed — the riverside quarter, the Merchant City conversions, the west’s hospitality strip — price differently from those where change is only announced. Underwriting therefore reads schedules and completions, not plans alone, and treats announced schemes as upside rather than as fact.',
  },
  {
    question: 'Which transaction taxes apply to a purchase in Glasgow?',
    answer:
      'Glasgow is in Scotland, so the transaction tax is Land and Buildings Transaction Tax — not Stamp Duty Land Tax, which applies in England and Northern Ireland — and title is registered with Registers of Scotland, with the conveyance and lease governed by Scots law. Rates and reliefs move over time and split between residential and commercial property, so the position when the transaction happens is confirmed with advisers and against the official government sources. The documentation differs at the border, not just the address.',
  },
  {
    question: 'How strong is Glasgow’s retail offer, and how is it changing?',
    answer:
      'The Style Mile — Argyle Street, Buchanan Street and Sauchiehall Street — gives the centre a density of retail trade that few regional cities match, anchored by covered centres and extended by the Merchant City and the west-end strips. The familiar structural questions all apply: how footfall distributes between centre, strips and out-of-centre parks, how online selling reshapes what units are needed, and how food, beverage and leisure tilt the balance. The width of the offer means the answer differs street by street.',
  },
  {
    question: 'Does Murivest Group Ltd hold property listings in Glasgow?',
    answer: (
      <>
        Records appear from the firm’s managed dataset as engagements and authorisations allow, and the grid above lists those whose city is Glasgow and whose status reads Available. Availability shifts as instructions come in, are let, sold or withdrawn, so the grid reads as a moment in time, not as the whole market. Where nothing current fits, the{' '}
        <Link href="/united-kingdom/contact" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">contact page</Link>{' '}
        takes the requirement to the desk, and the desk works it against the market directly.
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
              <span className="text-white/80">Glasgow</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>Glasgow</Eyebrow>
              <h1 className={H1}>Commercial property and investment in Glasgow</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Glasgow is a merchant city remade around services: a dense commercial
                grid at its heart, a financial quarter beside the Clyde, media and
                university employers, and regeneration corridors reaching east and west.
                What follows sets out the economy, the markets and the districts in turn,
                closing with availability, research and the enquiry routes.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                  Enquire with the United Kingdom desk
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
            <h2 className={`${H2_DARK} max-w-4xl`}>Glasgow: city and market overview</h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  The Clyde built Glasgow. Shipyards and heavy engineering lined the river for generations, and the merchants whose trade financed them left their name to the Merchant City, whose warehouses now hold flats, offices and venues. The Victorian commercial core those merchants built — a dense, orthogonal grid of stone — is still the centre the city trades from.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  The economy has since rebalanced toward services. Financial and business services occupy the riverside quarter and the grid, universities and their health partners anchor research and education, media production concentrates across the water at Pacific Quay, and the retail and hospitality offer is of a scale that draws the surrounding region. An advanced-manufacturing tradition persists on the city’s edges.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  For property purposes, regeneration is the organising story. The riverside quarters and the eastern gateway have been reworked in phases over decades, and each phase has changed the districts around it. Several demand streams — finance, media, universities, retail, logistics — run side by side, and the geography splits between the commercial grid, the financial quarter, the west and the eastern corridor; the sections below take those geographies one at a time. The{' '}
                  <Link href="/united-kingdom/locations" className="text-[#C9A87C] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-white">
                    locations hub
                  </Link>{' '}
                  places Glasgow alongside the other city profiles.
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
              <h2 className={H2}>Economic profile of Glasgow</h2>
              <p className={`${BODY} mt-6`}>
                Services lead the economy. Financial and business services concentrate in the International Financial Services District by the Broomielaw and across the commercial grid, supported by legal, accountancy and consultancy practices and by large customer-operations centres. The sector is broad enough to set the tone of the central office market on its own, and its leasing decisions are read closely across the central belt.
              </p>
              <p className={`${BODY} mt-6`}>
                Media and creative production form the second signature, with national broadcasters and studios on the Pacific Quay bank of the river and a digital and games cluster through the centre and the west. Universities and their health partners anchor research and education, while the retail and hospitality economy serves a catchment that reaches well beyond the city boundary.
              </p>
              <p className={`${BODY} mt-6`}>
                Public-sector-led regeneration adds a stream most cities lack: the Clyde corridor and its eastern gateway carry long-run frameworks that have already reshaped districts and continue to programme new ones. For property work the point is that no single stream sets the cycle — finance reads hiring and operations, media reads production schedules, regeneration reads delivery. The sections below analyse each stream on its own terms.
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
              <h2 className={H2}>The commercial property market in Glasgow</h2>
              <p className={`${BODY} mt-6`}>
                The commercial market is organised around the grid and the river. The orthogonal streets of the centre carry the bulk of the stock — Victorian and Edwardian commercial fabric with modern insertions; the riverside financial district adds purpose-built floors and hotels along the Broomielaw; the Merchant City east of the grid holds converted warehouses; and business parks along the motorway serve occupiers who read access first.
              </p>
              <p className={`${BODY} mt-6`}>
                Transaction structures are Scottish throughout. Acquisitions attract Land and Buildings Transaction Tax, title is entered in the Registers of Scotland, and Scots law governs the offers, leases and conveyances by which commercial property moves. Documents are drafted to Scottish conventions rather than adapted from English forms, and the difference matters in tenure, in procedure and in the parties’ rights when a lease ends.
              </p>
              <p className={`${BODY} mt-6`}>
                Current availability is published through the national schedules rather than through a Glasgow-only list: the{' '}
                <Link href="/united-kingdom/commercial-property-for-sale" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">commercial property for sale hub</Link>{' '}
                and its letting counterpart, the{' '}
                <Link href="/united-kingdom/commercial-property-to-let" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">commercial property to let hub</Link>, hold the live instructions across the United Kingdom and link through to full particulars. The schedules are drawn from the managed dataset and change as instructions move. A requirement that is specific — a district, a floorplate, a timing — is best worked through the contact page, where it can be matched against the market directly.
              </p>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Office market
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  The office stock divides by fabric and floorplate. The grid offers Victorian and Edwardian commercial buildings, often handsome and often constrained, alongside modern insertions; the riverside district offers larger new-build floors with the address the financial sector reads; the Merchant City offers character conversions; and the parks along the motorway offer campus amenity. Because the commercial grid was built and rebuilt for trade, large floors sit closer to the centre than in a city whose core is protected street by street.
                </p>
                <p>
                  Occupier demand comes from financial and business services, public agencies, the universities, and media and technology businesses. Requirements differ: financial occupiers read address, specification and resilience; agencies read accessibility; media occupiers read character, power and production space; back-office operations read cost and transport. The same building rarely answers all of them, which is why requirements are worked district by district.
                </p>
                <p>
                  The landlord’s questions — lease structure under Scots law, the incentive package, the service charge that keeps multi-let buildings competitive — meet the occupier’s questions of total cost, flexibility and exit rights, and the answers are negotiated rather than assumed. On the{' '}
                  <Link href="/united-kingdom/sectors/offices" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">offices sector page</Link>, the firm’s national approach to the sector is set out, including how grades of stock are distinguished. District choice is made before building choice here, and usually decides the outcome.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Retail market
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Retail is one of the city’s signatures. Argyle Street, Buchanan Street and Sauchiehall Street run through the centre as the Style Mile, a dense ribbon of flagship trade; covered centres anchor it at either end; and the Merchant City and the west-end strips at Byres Road and Great Western Road carry the independents. Out-of-centre retail parks to the west and east serve the car-borne catchment.
                </p>
                <p>
                  Structural questions in the sector are the familiar ones, sharpened by scale. How footfall distributes between the Mile, the strips and the out-of-centre parks, how online selling reshapes what units are needed, and how food, beverage and leisure tilt the balance all read here as elsewhere — but the sheer width of the offer means the answer is rarely uniform across the city. Hospitality spillover from the student and visitor population supports the strips through the evenings as well as the days.
                </p>
                <p>
                  The{' '}
                  <Link href="/united-kingdom/sectors/retail" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">retail sector page</Link>{' '}
                  describes how the firm approaches the sector across the United Kingdom, and the{' '}
                  <Link href="/united-kingdom/market-outlook" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">market outlook</Link>{' '}
                  publishes the desk’s reading of conditions as they move. Any figure that needs evidence is sourced and dated within the research pages, and where evidence is lacking the analysis stays structural. Catchment, footfall and unit condition decide outcomes here before any city-level argument does.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Industrial and logistics market
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Glasgow sits inside a motorway geometry few cities can match, and the industrial market is organised by it. The M8 threads the city west to east, the M74 approaches from the southeast, and the M77, M80 and M73 complete the box. Logistics sheds cluster east along the M74 through the Clyde Gateway, north toward Cumbernauld, and west along the corridor toward the airport and Renfrewshire.
                </p>
                <p>
                  The port and river add a maritime dimension: the King George V dock within the city and the deeper-water ports downstream on the Clyde extend the catchment’s reach, while the airport at Abbotsinch anchors the western cluster. At street level, trade counters, light industrial units and last-mile distribution work from estates threaded through the city’s edges, much of it on land the shipyards and works vacated.
                </p>
                <p>
                  The{' '}
                  <Link href="/united-kingdom/sectors/industrial-logistics" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">industrial and logistics sector page</Link>{' '}
                  carries the firm’s approach to the sector nationally, from specification to investment underwriting. The requirements that matter here — power, clear height, yard depth, junction access — rarely appear in a browsing list, so occupiers tend to state them in an enquiry and let the requirement be worked against the market. The corridor’s depth means the answer often sits outside the city boundary, and the enquiry should expect that.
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
                The residential stock is a Glasgow argument in itself. Sandstone tenements line the West End and the Southside, holding flats that rent to students and professionals alike; converted warehouses fill the Merchant City; and new-build apartments step down the Broomielaw and along the Clyde waterfront. The universities keep the student rental market deep across the inner districts, and professional demand competes for the same streets.
              </p>
              <p className={`${BODY} mt-6`}>
                Build-to-rent has grown in the centre and the west, adding professionally managed buildings alongside the private landlords who dominate the tenement stock. Regeneration programmes have added new neighbourhoods on cleared ground, from the east through Sighthill, and their pace is set by delivery rather than demand. Investors weigh the upkeep of shared tenement fabric, factor services and common repairs, the service charge that comes with newer stock, the void between lets, and the difference between a target rent and the rent a lease actually secures.
              </p>
              <p className={`${BODY} mt-6`}>
                The fundamentals a purchaser reads here are the same as elsewhere on the site, but they are exercised inside a Scottish legal frame. The{' '}
                <Link href="/united-kingdom/buy/residential-property" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">residential property</Link>{' '}
                and{' '}
                <Link href="/united-kingdom/buy/buy-to-let" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">buy-to-let</Link>{' '}
                pages set those points out in detail for buyers, and the jurisdiction notes below name the law, the register and the transaction tax that govern a Glasgow purchase. None of the three is optional in the underwriting.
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
                A Glasgow commitment carries considerations of its own. Regeneration-dependent value is the first: announced schemes move in phases, schedules slip, and value follows districts that have actually changed rather than plans that have only been printed. Concentration is the second — the city’s centre holds a deep retail and hospitality economy, and structural shifts in those trades pass through the market quickly. Covenant depth varies by district, and the river splits submarkets more sharply than the map suggests.
              </p>
              <p className={`${BODY} mt-6`}>
                Process discipline governs every engagement. Murivest Group Ltd acts by mandate only and subject to KYC and AML verification; opinions on price and yield are not formal valuations; estimates are labelled as such; gross appears apart from net; and no rental outcome is presented as certain. Nothing on this page predicts future performance, and readers who need a dated view are pointed to the research pages instead.
              </p>
            </div>

            <KVTable
              className="mt-14"
              rows={[
                {
                  k: 'Which jurisdiction',
                  v: 'This page addresses Scotland. Property law and tenure in Scotland are distinct systems: purchases attract Land and Buildings Transaction Tax, not the Stamp Duty Land Tax used in England and Northern Ireland, land registration is handled by Registers of Scotland, and leases and conveyances follow Scots law rather than the English and Welsh framework.',
                },
                {
                  k: 'English rules',
                  v: 'English rules — SDLT, HM Land Registry and the English leasehold regime — do not apply to Glasgow property, and positions on rates, reliefs and procedure are confirmed with advisers and against the official government sources when the transaction happens.',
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
                Glasgow’s value follows delivery — districts that have changed, streets that have filled, phases that completed. Plans alone do not carry it.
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
                Rail gives the city two principal stations with different jobs. Central handles intercity services toward the south and west and the dense suburban network that reaches across the conurbation; Queen Street handles the shuttle east to Edinburgh and the northern lines. The Subway circles the inner west, and an extensive bus network fills the gaps between.
              </p>
              <p className={`${BODY} mt-6`}>
                Road geometry is generous for a city of this density: the M8 threads the centre, the M73, M74, M77 and M80 radiate toward the region, and the airport at Abbotsinch sits beside the M8 to the west, with a second airport down the coast to the southwest. Published proposals for further improvements describe how connectivity is intended to develop, and their schedules have been revised before. Those documents, not this page, are the authority on what will be delivered and when.
              </p>
              <p className={`${BODY} mt-6`}>
                For property, the layers weigh differently by asset. Offices read the stations and the suburban commute; retail reads the Mile’s footfall and the car-borne catchment beyond; logistics reads the motorway box; homes read the suburban rail network and the Subway. Which layer matters is answered per asset, not per city.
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
                Commercial Glasgow divides into districts, each holding its own stock, occupier base and pricing logic. The principal ones for property purposes:
              </p>
            </div>

            <KVTable className="mt-14" rows={DISTRICT_ROWS} />

            <div className={`${BODY} mt-14 max-w-2xl space-y-6`}>
              <p>
                Each district carries its own covenant mix, so reading them before buildings saves time: a riverside floor let to a financial occupier and a shed beside the M74 are different markets that share a river rather than a market. The{' '}
                <Link href="/united-kingdom/locations/edinburgh" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">Edinburgh page</Link>{' '}
                is built on the same district-first structure, which makes the two Scottish markets straightforward to compare. For the wider national picture, the locations hub holds every profile the section publishes.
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
                Financial and business services lead. The banks, insurers and investment businesses concentrated by the Broomielaw and through the grid are served by legal, accountancy and consultancy practices, and supported by large customer-operations centres whose occupancy is a market in itself. The sector’s hiring and consolidation decisions, more than anything else, set the tone of the central office market.
              </p>
              <p className={`${BODY} mt-6`}>
                Media and creative production form the second signature, from the national broadcasters at Pacific Quay to the studios, games and digital businesses through the centre and the west. The universities and their health partners anchor research and education; retail and hospitality serve a regional catchment; and advanced manufacturing and engineering employers hold the edges, continuing a tradition the city never fully retired.
              </p>
              <p className={`${BODY} mt-6`}>
                Each sector leaves a different fingerprint on property. Finance reads riverside floors and resilience; media reads character, power and production space; universities read precincts and term-time flows; retail reads the Mile; logistics reads the motorway box. Because the streams rarely move together, the sensible reading is asset by asset, which is the structure the sector pages of this site follow.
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
              <h2 className={H2}>Available properties in Glasgow</h2>
              <p className={`${BODY} mt-6`}>
                The grid below lists instructions from Murivest Group Ltd’s managed dataset whose records carry Glasgow as the city and Available as the status, ordered by publication date and limited to the six most recent. Entries are presented as supplied by owners or their representatives, and a field appears only where the record defines it. Where a price has not been stated, the card shows no price rather than an estimate.
              </p>
              <p className={`${BODY} mt-6`}>
                Reading the cards follows the disclosure discipline applied across the site. The status tag reflects the record’s own status field, while price, net yield and size render only where the record supplies them, leaving nothing inferred for the card to carry. Views on price and yield are not formal valuations; a figure on a card is an estimate rather than an offer.
              </p>
              <p className={`${BODY} mt-6`}>
                Availability shifts as instructions arrive, are let, sold or withdrawn, and the grid is best read as a snapshot rather than a catalogue. The{' '}
                <Link href="/united-kingdom/listings" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">listings hub</Link>{' '}
                keeps the fuller schedule for the whole country, and the{' '}
                <Link href="/united-kingdom/contact" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">contact page</Link>{' '}
                takes a specific requirement straight to the desk. Between the snapshot and the desk, most requirements find their answer faster than by searching alone.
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
              <h2 className={H2}>Relevant developments in Glasgow</h2>
              <p className={`${BODY} mt-6`}>
                The development grid draws on the dataset’s Glasgow records. Cards show the development name, the developer and development status where the record supplies them, and completion information as recorded, and each card stops at what its record carries. Completion dates are presented as supplied and are not commitments.
              </p>
              <p className={`${BODY} mt-6`}>
                The presentation follows the page’s register: no marketing language, no claims the record does not make. Pricing appears only where the record supplies it, carries the record’s own pricing description where one exists, and is a starting point rather than an offer. Questions of tenure, building safety and service charge are settled in documentation during a transaction, not on a card.
              </p>
              <p className={`${BODY} mt-6`}>
                The{' '}
                <Link href="/united-kingdom/developments" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">developments hub</Link>{' '}
                keeps the fuller schedule for the whole country. Where a record is slight — few configurations, or a price not yet stated — an enquiry is the right next step, because allocations and terms are often settled before publication. The card summarises; the enquiry reaches the substance behind it.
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
                gathers the desk’s written work for the whole United Kingdom section — sector studies across offices, retail, industrial and residential, alongside economics and market reports. Pieces are written to stand alone: figures appear only where they can be sourced and dated, and where evidence is thin the analysis remains structural and says so. No piece is dressed up as a forecast that is not one.
              </p>
              <p className={`${BODY} mt-6`}>
                The{' '}
                <Link href="/united-kingdom/market-outlook" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">market outlook hub</Link>{' '}
                holds the desk’s qualitative view of conditions across the United Kingdom’s markets and links city material where it has been published. Revisions follow conditions rather than a calendar, and each entry points back to the underlying research where one exists. A reader who wants the desk’s current view, held to the qualitative, starts there.
              </p>
              <p className={`${BODY} mt-6`}>
                The intended sequence runs research first and buildings second: the sector and outlook pages are read first, the questions they raise are formed, and those questions are carried to a tour or an enquiry. Enquiries that arrive with questions formed receive better answers, because the reply can be shaped around the requirement rather than around first-time orientation. This page is written to make that sequence possible.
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
