/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — EDINBURGH LOCATION PAGE (private-office grade)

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
const PAGE_PATH = '/united-kingdom/locations/edinburgh';
const PAGE_NAME = 'Commercial property and investment in Edinburgh';
const CITY = 'Edinburgh';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Commercial Property in Edinburgh | Murivest United Kingdom',
  description: 'Commercial property and investment in Edinburgh: financial services, a protected historic core, business parks and residential, from Murivest Group Ltd.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/locations/edinburgh' },
  openGraph: {
    title: 'Commercial Property in Edinburgh | Murivest United Kingdom',
    description: 'Commercial property and investment in Edinburgh: financial services, a protected historic core, business parks and residential, from Murivest Group Ltd.',
    url: 'https://murivest.com/united-kingdom/locations/edinburgh',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Commercial Property in Edinburgh | Murivest United Kingdom',
    description: 'Commercial property and investment in Edinburgh: financial services, a protected historic core, business parks and residential, from Murivest Group Ltd.',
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
      { '@type': 'Question', name: 'What drives commercial property demand in Edinburgh?', acceptedAnswer: { '@type': 'Answer', text: 'Demand comes from several streams: financial services with headquarters and large operations in the city, public administration that follows from being the capital, the universities and their health partners, a technology and software cluster drawn by the graduate pool, and the festival and visitor economy. Because the streams run on different cycles, the sensible reading is asset by asset rather than through any single indicator. Selection and specification do the deciding, before the city\u2019s name enters the argument.' } },
      { '@type': 'Question', name: 'Why is supply in the centre described as constrained?', acceptedAnswer: { '@type': 'Answer', text: 'The Old and New Towns carry a World Heritage designation, and conservation controls and listed fabric govern much of what may change. Large modern floorplates are therefore scarce inside the core, and sizeable requirements gravitate to the western corridor by the airport or to the waterfront, where planning allows more generous buildings. The scarcity supports value for well-located core stock, but it also raises the premium a buyer pays for address, which must be tested against the income the asset can earn.' } },
      { '@type': 'Question', name: 'How does the festival economy affect property?', acceptedAnswer: { '@type': 'Answer', text: 'The festivals compress a year\u2019s visitor trade into a few weeks each summer, lifting hotel, venue, retail and short-stay performance across the centre, then releasing it. Hospitality and short-let assets therefore have to be underwritten for the whole year and the peak together, and licensing controls now govern short-term lets in Scotland. Retail streets read the same pattern: visitor-facing locations trade a strong season, while neighbourhood strips depend on residents all year round.' } },
      { '@type': 'Question', name: 'Which transaction taxes apply to a purchase in Edinburgh?', acceptedAnswer: { '@type': 'Answer', text: 'Edinburgh is in Scotland, so purchases attract Land and Buildings Transaction Tax rather than Stamp Duty Land Tax, and title is registered with Registers of Scotland under Scots law. Rates, surcharges and reliefs change over time and differ between residential and commercial property, so the position at the point of transaction is confirmed with advisers and against the official government sources. England, Wales and Northern Ireland each follow their own frameworks.' } },
      { '@type': 'Question', name: 'Does Murivest Group Ltd hold property listings in Edinburgh?', acceptedAnswer: { '@type': 'Answer', text: 'Instructions appear from the firm\u2019s managed dataset when engagements and authorisations permit, and the grid above carries records whose city is Edinburgh and whose status reads Available. Availability moves as instructions arrive, are let, sold or withdrawn, so the grid is one moment in a moving schedule rather than a list of everything. Where nothing current fits, an enquiry through the contact page puts the requirement in front of the team, who work it against the market directly.' } },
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
    title: 'Heritage and value',
    desc: 'The heritage setting constrains and characterises in equal measure, protecting value in the core while limiting what can be built there.',
  },
  {
    title: 'Several streams',
    desc: 'Several demand streams — finance, government, universities, tourism — run on different cycles.',
  },
  {
    title: 'Three geographies',
    desc: 'The geography splits between the protected centre, the western office corridor and the waterfront; the sections below treat those geographies separately.',
  },
];

const DISTRICT_ROWS = [
  { k: 'The Old Town and the Royal Mile', v: 'The heritage core, carrying visitor-facing retail and hospitality with offices in converted civic and commercial fabric.' },
  { k: 'The New Town', v: 'Georgian terraces housing institutions, professional practices and premium residential in the storeys above.' },
  { k: 'Edinburgh Park and the western corridor', v: 'Purpose-built campus offices, neighbouring business parks and airport-linked amenity.' },
  { k: 'Leith and the waterfront', v: 'Regeneration districts with mixed use, creative occupiers and the working port at their edge.' },
  { k: 'Quartermile and the southern edge', v: 'The reworked former hospital quarter and the campuses beyond it.' },
  { k: 'The bioquarter and university belt', v: 'Health-science premises and academic estate southeast of the centre.' },
];

const RELATED = [
  { title: 'Locations', desc: 'The hub that collects every city and area profile published in the United Kingdom section.', href: '/united-kingdom/locations' },
  { title: 'Glasgow', desc: 'The Glasgow city page — the other principal Scottish market, structured for direct comparison.', href: '/united-kingdom/locations/glasgow' },
  { title: 'London', desc: 'The London page and its district pages, extending the comparison to the capital.', href: '/united-kingdom/locations/london' },
  { title: 'Market outlook', desc: 'The desk’s current qualitative reading of conditions across the United Kingdom’s markets.', href: '/united-kingdom/market-outlook' },
  { title: 'Listings', desc: 'The national listings hub, with the category schedules that carry live instructions.', href: '/united-kingdom/listings' },
  { title: 'Offices', desc: 'The sector page for the market Edinburgh’s financial cluster anchors.', href: '/united-kingdom/sectors/offices' },
];

const FAQS: { question: string; answer: React.ReactNode }[] = [
  {
    question: 'What drives commercial property demand in Edinburgh?',
    answer:
      'Demand comes from several streams: financial services with headquarters and large operations in the city, public administration that follows from being the capital, the universities and their health partners, a technology and software cluster drawn by the graduate pool, and the festival and visitor economy. Because the streams run on different cycles, the sensible reading is asset by asset rather than through any single indicator. Selection and specification do the deciding, before the city’s name enters the argument.',
  },
  {
    question: 'Why is supply in the centre described as constrained?',
    answer:
      'The Old and New Towns carry a World Heritage designation, and conservation controls and listed fabric govern much of what may change. Large modern floorplates are therefore scarce inside the core, and sizeable requirements gravitate to the western corridor by the airport or to the waterfront, where planning allows more generous buildings. The scarcity supports value for well-located core stock, but it also raises the premium a buyer pays for address, which must be tested against the income the asset can earn.',
  },
  {
    question: 'How does the festival economy affect property?',
    answer:
      'The festivals compress a year’s visitor trade into a few weeks each summer, lifting hotel, venue, retail and short-stay performance across the centre, then releasing it. Hospitality and short-let assets therefore have to be underwritten for the whole year and the peak together, and licensing controls now govern short-term lets in Scotland. Retail streets read the same pattern: visitor-facing locations trade a strong season, while neighbourhood strips depend on residents all year round.',
  },
  {
    question: 'Which transaction taxes apply to a purchase in Edinburgh?',
    answer:
      'Edinburgh is in Scotland, so purchases attract Land and Buildings Transaction Tax rather than Stamp Duty Land Tax, and title is registered with Registers of Scotland under Scots law. Rates, surcharges and reliefs change over time and differ between residential and commercial property, so the position at the point of transaction is confirmed with advisers and against the official government sources. England, Wales and Northern Ireland each follow their own frameworks.',
  },
  {
    question: 'Does Murivest Group Ltd hold property listings in Edinburgh?',
    answer: (
      <>
        Instructions appear from the firm’s managed dataset when engagements and authorisations permit, and the grid above carries records whose city is Edinburgh and whose status reads Available. Availability moves as instructions arrive, are let, sold or withdrawn, so the grid is one moment in a moving schedule rather than a list of everything. Where nothing current fits, an enquiry through the{' '}
        <Link href="/united-kingdom/contact" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">contact page</Link>{' '}
        puts the requirement in front of the team, who work it against the market directly.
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
              <span className="text-white/80">Edinburgh</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>Edinburgh</Eyebrow>
              <h1 className={H1}>Commercial property and investment in Edinburgh</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Edinburgh is a capital city with a protected heart: financial services
                and government in the centre, a festival economy that animates the
                summer, and business parks and regeneration districts beyond the stone.
                The sections that follow cover the economy, the markets and the
                districts, and close with availability, research and enquiry routes.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                  Enquire through the United Kingdom desk
                </Link>
                <Link href="/united-kingdom/commercial-property-to-let" className={BTN_GHOST_DARK}>
                  Commercial property to let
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
            <h2 className={`${H2_DARK} max-w-4xl`}>Edinburgh: city and market overview</h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  The city’s geography explains its property market before any economics do. The Old Town rides a ridge south of the valley gardens, running from the castle down the Royal Mile; the planned Georgian terraces of the New Town face it across the gardens; and the two, taken together, carry a World Heritage designation that shapes what may be altered. Between them, the gardens and the Meadows pin the centre in place, so growth has always had to find ground elsewhere.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Onto that fabric sits the economy of a capital city. The Scottish Parliament and government offices anchor public administration at Holyrood and across the centre. Financial institutions keep headquarters and significant operations here, the universities supply research and graduates, and the festival and visitor economy fills the hospitality and short-stay stock year after year, most visibly in the summer.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  Three features matter for property work here. The heritage setting constrains and characterises in equal measure, protecting value in the core while limiting what can be built there. Several demand streams — finance, government, universities, tourism — run on different cycles, and the geography splits between the protected centre, the western office corridor and the waterfront; the sections below treat those geographies separately. The{' '}
                  <Link href="/united-kingdom/locations" className="text-[#C9A87C] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-white">
                    locations hub
                  </Link>{' '}
                  places Edinburgh alongside the other city profiles.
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
              <h2 className={H2}>Economic profile of Edinburgh</h2>
              <p className={`${BODY} mt-6`}>
                Financial services are the signature. Banking, insurance, life and pension businesses and asset managers keep head offices and large operations in the city, and the professional practices that serve them — legal, audit, actuarial, consultancy — follow the same geography. That concentration has been built over centuries rather than in a single cycle, which is why the sector reads as a foundation rather than a phase.
              </p>
              <p className={`${BODY} mt-6`}>
                Public administration adds the steadiness of a capital: the parliament, government departments and their agencies occupy premises across the centre and beyond. The universities and their health partners anchor research and education, and a technology and software cluster has grown around the graduate pool they release. The visitor economy, fed by the castle, the festivals and the city’s cultural calendar, sustains hotels, restaurants and short-stay accommodation whose demand peaks with the seasons.
              </p>
              <p className={`${BODY} mt-6`}>
                The property-relevant point is that no single stream sets the cycle. Financial demand reads long-run employment and operational decisions; government demand reads policy and estates programmes; visitor demand reads seasons and travel patterns. The sections below analyse each on its own terms, and the desk’s qualitative reading of conditions sits on the market outlook pages.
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
              <h2 className={H2}>The commercial property market in Edinburgh</h2>
              <p className={`${BODY} mt-6`}>
                Commercial activity organises itself by district rather than by a single centre. The protected core holds offices in Georgian and civic fabric, traded on address as much as specification; purpose-built campus stock lines the western approach by the airport; the docks and quays at Leith carry the waterfront regeneration; and parkland business addresses on the city’s edge serve occupiers who weigh amenity and parking first.
              </p>
              <p className={`${BODY} mt-6`}>
                Transaction structures are Scottish throughout. Land and Buildings Transaction Tax applies to acquisitions, Registers of Scotland carries title, and Scots law governs the leases, offers and conveyances by which commercial property moves. The conventions differ from England’s in matters of tenure and procedure, which is why Scottish documentation is read on its own terms rather than compared clause by clause with an English precedent.
              </p>
              <p className={`${BODY} mt-6`}>
                Live instructions live in the national schedules rather than in a city list of their own: the{' '}
                <Link href="/united-kingdom/commercial-property-to-let" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">commercial property to let hub</Link>{' '}
                sits beside the{' '}
                <Link href="/united-kingdom/commercial-property-for-sale" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">commercial property for sale hub</Link>, and between them they carry availability across the United Kingdom, Edinburgh included, linking through to full particulars. Both schedules are drawn from the managed dataset and refresh as instructions move. For a defined requirement, an enquiry through the contact page is usually the faster route than browsing, because the requirement can be worked against the market directly.
              </p>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Office market
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  The office stock spans centuries, and the split defines the market. The core offers offices in terraces, townhouses and converted civic buildings, where floorplates are modest and addresses carry weight; the western corridor offers large, flexible campus floors with motorway and airport access; and newer buildings between the two, and along the waterfront, extend the choice. Supply of large modern floors inside the core is scarce, which is why sizeable requirements tend to settle west.
                </p>
                <p>
                  Occupier demand comes from financial services in both front and back office, from professional practices, from government agencies, from the universities and from technology businesses drawn by the graduate pool. Requirements differ accordingly: institutions read security and address; practices read fit-out and proximity to clients; agencies read accessibility; technology occupiers read amenity and cost. The same building rarely satisfies all of them, which is why the market is read requirement first.
                </p>
                <p>
                  Landlords read lease structure under Scots law, the incentive package and the service charge that keeps multi-let premises competitive; occupiers read total cost, flexibility and the exit position inside their lease. Because the two read differently, the terms are negotiated rather than assumed. The{' '}
                  <Link href="/united-kingdom/sectors/offices" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">offices sector page</Link>{' '}
                  sets out how the firm works the sector across the United Kingdom, and how stock is distinguished by grade and term.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Retail market
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Retail divides between the flagship strip, the visitor streets and the neighbourhoods. Princes Street carries the national multiples facing the gardens; George Street beside it has shifted toward upscale retail and food; the Royal Mile and the lanes of the Old Town trade on the visitor economy; and a newer covered quarter east of the strip has added modern units. Stockbridge, Morningside and Bruntsfield hold the neighbourhood strips that residents actually use.
                </p>
                <p>
                  The sector’s structural questions are the familiar ones, sharpened by seasonality. How footfall distributes between visitor streets and resident catchments, how the internet reshapes unit demand, and how food, beverage and leisure rebalance the offer are read across every retail market; in Edinburgh the festival period adds a surge that lifts takings and then releases them. Landlords underwrite the year, not the fortnight.
                </p>
                <p>
                  The{' '}
                  <Link href="/united-kingdom/sectors/retail" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">retail sector page</Link>{' '}
                  sets out the firm’s approach to the sector nationally, and the{' '}
                  <Link href="/united-kingdom/market-outlook" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">market outlook</Link>{' '}
                  carries the desk’s qualitative reading of conditions as they change. Neither substitutes for evidence: a quantitative claim is sourced and dated in the research pages, and where evidence is absent the analysis stays structural. For a specific unit or catchment, an enquiry brings the requirement to the market directly.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Industrial and logistics market
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  The protected core leaves little room for industry, so the industrial market lives at the edges. Estates on the western approach — the Bankhead, Sighthill and Newbridge belt — carry trade counter, light industrial and distribution space beside the A8 and M9 routes; working docks at Leith handle port-related activity; and the wider Forth ports extend the catchment east.
                </p>
                <p>
                  Distribution serving the city is drawn from the corridor west of it, where larger sheds sit within reach of the M8 and M9 and the central belt beyond, and from parks nearer the airport for the time-sensitive flows. Occupiers in this market read power, yard geometry and motorway junctions before they read the city’s name. The stock that serves those needs is functional rather than decorative, and it is priced accordingly.
                </p>
                <p>
                  The{' '}
                  <Link href="/united-kingdom/sectors/industrial-logistics" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">industrial and logistics sector page</Link>{' '}
                  explains how the firm reads specification and structure in the sector across the United Kingdom. Because requirements here are stated in dimensions and access rather than addresses, an enquiry that arrives with the requirement defined is worked against the whole market, listed and unlisted, rather than against whatever is currently published. That discipline saves occupiers the cost of settling for the wrong shed.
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
                The residential market is set by stock. The New Town’s terraces and the Old Town’s tenements form the characterful core; the Victorian and Edwardian suburbs to the south and west carry the family market; and the waterfront at Leith and Granton has added new-build apartments to the mix. The universities keep a deep student rental market running across the inner districts, and professional renters compete for the same streets.
              </p>
              <p className={`${BODY} mt-6`}>
                The visitor economy cuts through the market in a way few cities share: short-stay demand shaped inner-city stock for years, and licensing controls have since been introduced to govern it. For investors, the questions are the standard residential ones plus the local ones: tenement maintenance and common repairs, factor services, service charges in new buildings, void risk between lets, and the gap that can open between a rent that is targeted and one that is contracted.
              </p>
              <p className={`${BODY} mt-6`}>
                Purchasers find the same fundamentals here as elsewhere on the site, exercised inside a Scottish legal frame rather than an English one. The{' '}
                <Link href="/united-kingdom/buy/residential-property" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">residential property</Link>{' '}
                and{' '}
                <Link href="/united-kingdom/buy/buy-to-let" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">buy-to-let</Link>{' '}
                pages take those points up in detail for purchasers, and the jurisdiction notes below name the law, the registration system and the transaction tax that govern an Edinburgh acquisition. Tenure, tax and registration are read together before any offer is made.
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
                Before an Edinburgh commitment, several considerations deserve naming. Heritage protection is real: conservation controls and listed fabric slow change and raise the cost of maintaining older stock, and both belong in the underwriting. Supply in the core is tight, so competition for well-located assets is persistent, and the premium for address has to be earned back through the income the asset can actually produce. The visitor economy adds a seasonal cadence that hospitality and short-stay assets underwrite twice over — for the year and for the peak.
              </p>
              <p className={`${BODY} mt-6`}>
                Process discipline applies to every engagement the firm takes on. Murivest Group Ltd acts mandate-only, subject to KYC and AML verification, and publishes no figure this page cannot support: views on price and yield are not formal valuations, estimates are labelled as estimates, gross appears apart from net, and no rental outcome is presented as certain. Nothing here predicts future performance.
              </p>
            </div>

            <KVTable
              className="mt-14"
              rows={[
                {
                  k: 'Which jurisdiction',
                  v: 'This page addresses Scotland. Scotland has its own property law and tenure system, so the English leasehold framework cannot be read across to Edinburgh property.',
                },
                {
                  k: 'Transaction and registration',
                  v: 'Purchases attract Land and Buildings Transaction Tax rather than Stamp Duty Land Tax, and land registration is handled by Registers of Scotland rather than HM Land Registry.',
                },
                {
                  k: 'Confirmation',
                  v: 'Rates, reliefs and procedures change over time, so the position is confirmed with professional advisers and against official government sources at the point of transaction; purchases elsewhere in the United Kingdom follow different frameworks again.',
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
                Address and scarcity define the protected core; amenity and access define the corridor. Edinburgh rewards readers who take them separately.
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
                Rail is the spine. Waverley and Haymarket sit close enough to the core to serve it on foot, with intercity services south toward London and frequent central-belt services west to Glasgow; suburban lines extend the commute catchment in every direction. The street plan of the centre is historic and narrow, which produces the congestion that occupiers in the western parks are partly escaping.
              </p>
              <p className={`${BODY} mt-6`}>
                The airport sits west of the city beside the business parks, and the tram links the airport, the centre and the waterfront as its phases have opened. A bypass rings the southern edge of the city, and published proposals describe how local connectivity is intended to develop, with schedules that have been revised before. For delivery dates, the official published position — not this page — is the authority.
              </p>
              <p className={`${BODY} mt-6`}>
                For property, the layers weigh differently by asset. Offices and homes read the rail commute and the tram; the western corridor reads the airport and the motorway; logistics reads the ring and the routes beyond; hospitality reads the festival footprint and the flows between station, street and venue. Connectivity is priced into the asset, not the city as a whole.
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
                The city’s commercial geography divides into recognisable districts, each with its own stock, occupier base and pricing logic. The principal ones for property purposes:
              </p>
            </div>

            <KVTable className="mt-14" rows={DISTRICT_ROWS} />

            <div className={`${BODY} mt-14 max-w-2xl space-y-6`}>
              <p>
                Districts carry different covenant mixes, and reading them before buildings saves time: a campus floor by the airport and a terrace office in the New Town belong to different markets, whatever the postcode adjacency suggests. The{' '}
                <Link href="/united-kingdom/locations/glasgow" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">Glasgow page</Link>{' '}
                is built on the same district-first structure, so the two Scottish markets compare directly. For the wider national picture, the{' '}
                <Link href="/united-kingdom/locations/london" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">London page</Link>{' '}
                extends the comparison to the capital’s districts.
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
                Financial services lead: banking, insurance, savings and asset management institutions with headquarters and large operations in the city, served by a professional base of legal, audit and consultancy practices. The sector’s occupancy is spread between core addresses and the western corridor, and its hiring cycles, rather than the property cycle, decide much of the office market’s tone.
              </p>
              <p className={`${BODY} mt-6`}>
                Public administration follows — the parliament and government estates give the centre a steady institutional tenant base. The universities and their health partners anchor research, education and the student economy; a technology and software cluster has grown around the graduate pool; and the visitor economy — festivals, heritage attractions, hospitality — sustains the hotels, venues and short-stay stock whose calendar peaks each summer.
              </p>
              <p className={`${BODY} mt-6`}>
                Each sector leaves a different fingerprint on property. Finance reads address, security and specification; government reads accessibility; universities read precincts and term-time flows; hospitality reads footfall and season. Because the streams rarely peak together, the city’s market is read asset by asset, and the sector pages of this site are built to match that structure.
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
              <h2 className={H2}>Available properties in Edinburgh</h2>
              <p className={`${BODY} mt-6`}>
                The grid below is drawn from Murivest Group Ltd’s managed dataset and lists instructions whose record carries Edinburgh as the city and Available as the status, ordered by publication date and capped at the six most recent. Each entry is shown as supplied by the owner or their representatives, and a field is rendered only where the record defines it. Where no price has been stated, the card shows nothing rather than an estimate.
              </p>
              <p className={`${BODY} mt-6`}>
                The cards are read under the disclosure discipline used across the site. The status tag mirrors the record’s own status field, and price, net yield and size appear only where the record supplies them, so nothing is inferred on the card’s behalf. Views on price and yield are not formal valuations; any figure shown is an estimate rather than an offer.
              </p>
              <p className={`${BODY} mt-6`}>
                Availability moves as instructions arrive, are let, sold or withdrawn, so the grid reads as one moment in a moving schedule rather than a catalogue. The{' '}
                <Link href="/united-kingdom/listings" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">listings hub</Link>{' '}
                holds the fuller schedule for the whole country, and an enquiry through the{' '}
                <Link href="/united-kingdom/contact" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">contact page</Link>{' '}
                puts a specific requirement in front of the team directly. Between the two, most requirements find their answer faster than by searching alone.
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
              <h2 className={H2}>Relevant developments in Edinburgh</h2>
              <p className={`${BODY} mt-6`}>
                The development grid draws on the dataset’s records for Edinburgh. Each card shows the development name, the developer where the record supplies one, the development status where stated, and completion information as recorded. Completion dates are presented as supplied, are not commitments, and the card adds nothing the record does not carry.
              </p>
              <p className={`${BODY} mt-6`}>
                Developments are presented without marketing language, in the same register as the rest of the page. Pricing enters only where the record supplies it, carrying the record’s own pricing description where one exists, and it is a starting point rather than an offer. Tenure, building safety and service-charge positions are settled in the documents a transaction produces, never on a card.
              </p>
              <p className={`${BODY} mt-6`}>
                The{' '}
                <Link href="/united-kingdom/developments" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">developments hub</Link>{' '}
                holds the fuller schedule across the United Kingdom. Where a development draws interest but its published record is slight — a handful of configurations, or a price not yet stated — the enquiry is the right next step, since allocations and terms are frequently settled before they are published. The card is the summary; the enquiry reaches the substance.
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
                carries the desk’s written work for the whole section, from sector studies in offices, retail, industrial and residential to economics and market reports. Each piece is written to stand on its own: a figure appears only where it can be sourced and dated, and where evidence is absent the analysis stays structural and says so. Nothing is presented as a forecast that is not one.
              </p>
              <p className={`${BODY} mt-6`}>
                On the{' '}
                <Link href="/united-kingdom/market-outlook" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">market outlook hub</Link>, the desk keeps its qualitative reading of conditions, national and regional, and links city-level material where it has been published. It is revised as conditions change rather than to a fixed calendar, and it points back to the underlying research wherever one exists. Readers who want a dated view should start there.
              </p>
              <p className={`${BODY} mt-6`}>
                The working sequence is research first, buildings second: take the sector and outlook pages, form the questions they raise, and carry those questions into a tour or an enquiry. An enquiry that arrives with its questions formed is answered faster and better, because the response can then be built around the requirement instead of around orientation. The city pages, this one included, are written to make that possible.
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
