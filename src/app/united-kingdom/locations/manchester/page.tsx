/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — MANCHESTER LOCATION PAGE (private-office grade)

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
const PAGE_PATH = '/united-kingdom/locations/manchester';
const PAGE_NAME = 'Property investment in Manchester';
const CITY = 'Manchester';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Property Investment in Manchester | Murivest United Kingdom',
  description: 'Property investment in Manchester: offices, retail, industrial and build-to-rent across the city region, with market context from the Murivest Group Ltd desk.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/locations/manchester' },
  openGraph: {
    title: 'Property Investment in Manchester | Murivest United Kingdom',
    description: 'Property investment in Manchester: offices, retail, industrial and build-to-rent across the city region, with market context from the Murivest Group Ltd desk.',
    url: 'https://murivest.com/united-kingdom/locations/manchester',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Property Investment in Manchester | Murivest United Kingdom',
    description: 'Property investment in Manchester: offices, retail, industrial and build-to-rent across the city region, with market context from the Murivest Group Ltd desk.',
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
      { '@type': 'Question', name: 'What drives commercial property demand in Manchester?', acceptedAnswer: { '@type': 'Answer', text: 'Demand rests on a broad base rather than a single industry: financial and professional services in the core, media and digital employment around MediaCityUK and the city centre, a large university and health presence along the Oxford Road corridor, and logistics tied to the motorway network and the airport. That breadth cushions cyclical swings, although it also means occupier demand has to be read sector by sector rather than as one figure.' } },
      { '@type': 'Question', name: 'Does Murivest Group Ltd hold property listings in Manchester?', acceptedAnswer: { '@type': 'Answer', text: 'Instructions are published from the firm\u2019s managed dataset as engagements and authorisations permit, and the grid on this page shows records with city set to Manchester and status Available. Availability changes as instructions are added, let, sold or withdrawn, so the grid is a snapshot rather than a catalogue. Where nothing current fits a requirement, an enquiry through the contact page lets the team work the requirement against the market.' } },
      { '@type': 'Question', name: 'Which transaction taxes apply to a purchase in Manchester?', acceptedAnswer: { '@type': 'Answer', text: 'Manchester is in England, so purchases fall under Stamp Duty Land Tax, administered by HMRC, and title is registered with HM Land Registry. Rates, surcharges and reliefs change and differ between residential and commercial property, so they are confirmed with professional advisers and official government sources at the time of a transaction. Scotland applies Land and Buildings Transaction Tax instead, and Wales applies Land Transaction Tax.' } },
      { '@type': 'Question', name: 'How does the Manchester market differ from London\u2019s?', acceptedAnswer: { '@type': 'Answer', text: 'The differences are of scale and pricing rather than of kind. Manchester offers institutional-scale commercial and residential assets at markedly lower price points, a deep regional occupational base, and a build-to-rent sector formed around regional rather than capital demand. It is read on its own terms — its districts, its covenant mix and its development pipeline — rather than as a satellite of London.' } },
      { '@type': 'Question', name: 'How do I enquire about a specific requirement?', acceptedAnswer: { '@type': 'Answer', text: 'Enquiries are received through the contact page. A workable enquiry states the use in view, the area or size required, the districts that would serve it, the timing and any constraints. Engagements are mandate-only and subject to KYC and AML verification, and the response is built around the stated requirement — matching availability where it exists and an honest description of the gap where it does not.' } },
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
    title: 'Multi-sector demand',
    desc: 'Demand comes from several sectors at once, so no single industry sets the cycle.',
  },
  {
    title: 'Institutional depth',
    desc: 'Both the commercial and the residential markets are deep enough to support institutional participation.',
  },
  {
    title: 'Read on its own terms',
    desc: 'The city is read on its own terms — its districts, its stock and its pipeline — rather than as an appendix to London.',
  },
];

const DISTRICT_ROWS = [
  { k: 'Spinningfields and Deansgate', v: 'The prime office and professional-services core, with headquarters buildings over ground-floor retail and leisure.' },
  { k: 'Piccadilly and the northern edge', v: 'Offices and mixed use around the station gateway, including the NOMA quarter and the regenerated mills of Ancoats.' },
  { k: 'Oxford Road corridor', v: 'The university, hospital and science district, where knowledge occupiers cluster around the institutions.' },
  { k: 'MediaCityUK and Salford Quays', v: 'Broadcasting, digital and creative employment on the waterfront, with offices, apartments and studios alongside.' },
  { k: 'Trafford Park', v: 'The long-established industrial and logistics estate beside the ship canal.' },
  { k: 'Airport City', v: 'Airport-adjacent offices, logistics and hotels around Manchester Airport.' },
];

const RELATED = [
  { title: 'Locations', desc: 'The locations hub, covering every city and area published in the United Kingdom section.', href: '/united-kingdom/locations' },
  { title: 'Birmingham', desc: 'The Birmingham city page — economy, markets, districts and availability.', href: '/united-kingdom/locations/birmingham' },
  { title: 'Leeds', desc: 'The Leeds city page, structured for comparison with this one.', href: '/united-kingdom/locations/leeds' },
  { title: 'Market outlook', desc: 'The desk’s qualitative outlook for the Manchester market.', href: '/united-kingdom/market-outlook/manchester' },
  { title: 'Listings', desc: 'The listings hub and its category schedules across the United Kingdom.', href: '/united-kingdom/listings' },
  { title: 'Offices sector', desc: 'The offices sector page — grades of stock, leases and occupier strategy.', href: '/united-kingdom/sectors/offices' },
];

const FAQS: { question: string; answer: React.ReactNode }[] = [
  {
    question: 'What drives commercial property demand in Manchester?',
    answer:
      'Demand rests on a broad base rather than a single industry: financial and professional services in the core, media and digital employment around MediaCityUK and the city centre, a large university and health presence along the Oxford Road corridor, and logistics tied to the motorway network and the airport. That breadth cushions cyclical swings, although it also means occupier demand has to be read sector by sector rather than as one figure.',
  },
  {
    question: 'Does Murivest Group Ltd hold property listings in Manchester?',
    answer: (
      <>
        Instructions are published from the firm’s managed dataset as engagements and authorisations permit, and the grid on this page shows records with city set to Manchester and status Available. Availability changes as instructions are added, let, sold or withdrawn, so the grid is a snapshot rather than a catalogue. Where nothing current fits a requirement, an enquiry through the{' '}
        <Link href="/united-kingdom/contact" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">contact page</Link>{' '}
        lets the team work the requirement against the market.
      </>
    ),
  },
  {
    question: 'Which transaction taxes apply to a purchase in Manchester?',
    answer:
      'Manchester is in England, so purchases fall under Stamp Duty Land Tax, administered by HMRC, and title is registered with HM Land Registry. Rates, surcharges and reliefs change and differ between residential and commercial property, so they are confirmed with professional advisers and official government sources at the time of a transaction. Scotland applies Land and Buildings Transaction Tax instead, and Wales applies Land Transaction Tax.',
  },
  {
    question: 'How does the Manchester market differ from London’s?',
    answer:
      'The differences are of scale and pricing rather than of kind. Manchester offers institutional-scale commercial and residential assets at markedly lower price points, a deep regional occupational base, and a build-to-rent sector formed around regional rather than capital demand. It is read on its own terms — its districts, its covenant mix and its development pipeline — rather than as a satellite of London.',
  },
  {
    question: 'How do I enquire about a specific requirement?',
    answer: (
      <>
        Enquiries are received through the{' '}
        <Link href="/united-kingdom/contact" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">contact page</Link>. A workable enquiry states the use in view, the area or size required, the districts that would serve it, the timing and any constraints. Engagements are mandate-only and subject to KYC and AML verification, and the response is built around the stated requirement — matching availability where it exists and an honest description of the gap where it does not.
      </>
    ),
  },
];

export default async function ManchesterLocationPage() {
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
              <span className="text-white/80">Manchester</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>Manchester</Eyebrow>
              <h1 className={H1}>Property investment in Manchester</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Property investment in Manchester spans city-core offices, district and
                destination retail, industrial and logistics space, and a residential
                market with an established institutional build-to-rent sector. This page
                sets out the city’s economy, its property markets and the districts that
                shape them, then links to current availability, research and the enquiry
                routes that follow.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                  Enquire through the United Kingdom desk
                </Link>
                <Link href="/united-kingdom/commercial-property-for-sale/manchester" className={BTN_GHOST_DARK}>
                  Commercial property for sale in Manchester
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
            <h2 className={`${H2_DARK} max-w-4xl`}>Manchester: city and market overview</h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Manchester stands at the centre of Greater Manchester, a conurbation of 10 metropolitan boroughs governed through a combined authority. Its growth was built on textile manufacture and on the canals, railways and warehouses that served it, and much of that Victorian fabric remains in use — as offices, apartments, cultural venues and the streets that give the core its grain. The functional city region runs well beyond the administrative boundary, taking in Salford and Trafford and the towns of the wider conurbation.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  The modern city centre is a product of deliberate reconstruction. Successive programmes — rebuilding after the city-centre bombing of 1996, the regeneration of former industrial districts such as Ancoats, and the expansion of the core toward the riverside — have produced a dense, mixed centre. Innovation districts along the Oxford Road corridor, where the universities and the teaching hospitals concentrate science and health activity, extend that pattern beyond the core.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  For property purposes, three features matter. Demand comes from several sectors at once, so no single industry sets the cycle. Both the commercial and the residential markets are deep enough to support institutional participation. And the city is read on its own terms — its districts, its stock and its pipeline — rather than as an appendix to London. The{' '}
                  <Link href="/united-kingdom/locations" className="text-[#C9A87C] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-white">
                    locations hub
                  </Link>{' '}
                  places Manchester alongside the other city profiles published for the United Kingdom.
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
              <h2 className={H2}>Economic profile of Manchester</h2>
              <p className={`${BODY} mt-6`}>
                The economy is service-led. Financial and professional services occupy the core; media and broadcasting have a substantial base at MediaCityUK in Salford Quays; and a digital and technology cluster runs through the centre, Ancoats and the corridor. The universities — the University of Manchester, Manchester Metropolitan University and others — supply graduates at scale and anchor research activity that draws institutional and public investment into the city region.
              </p>
              <p className={`${BODY} mt-6`}>
                Beyond services, advanced manufacturing and logistics remain significant. Trafford Park, beside the ship canal, carries a long-established industrial estate of substantial scale, and the motorway network connects the conurbation to national distribution systems. Manchester Airport anchors an airport-city employment area to the south, combining air services with logistics, offices and hotels.
              </p>
              <p className={`${BODY} mt-6`}>
                The combined authority and its constituent councils publish growth frameworks centred on innovation, housing and transport. These are statements of intent, and readers should treat them as such rather than as forecasts. For property work the relevant point is breadth: a multi-sector occupational base, a large resident and student population, and a labour market that draws from across the boroughs. That combination is what the commercial sections below unpack.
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
              <h2 className={H2}>The commercial property market in Manchester</h2>
              <p className={`${BODY} mt-6`}>
                The commercial market spans city-core offices, district and destination retail, urban industrial and large-format logistics, and mixed-use quarters that combine offices, homes and leisure. Occupier demand comes from professional services, media, technology, education, health and the public sector, ranging from single floors to headquarters buildings. Investment demand ranges in step, from institutional lots to assets accessible to private buyers.
              </p>
              <p className={`${BODY} mt-6`}>
                The market follows English structures. Purchases attract Stamp Duty Land Tax, title is registered with HM Land Registry, and leases and contracts follow English law, with the standard toolkit of rent reviews, service charges and repairing obligations. Those structures are set out in the buy and rent sections of this site; the points specific to Manchester are the city’s own — district geography, stock age and the covenant mix described on this page.
              </p>
              <p className={`${BODY} mt-6`}>
                Current instructions are published on the city schedules:{' '}
                <Link href="/united-kingdom/commercial-property-for-sale/manchester" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">commercial property for sale in Manchester</Link>{' '}
                and{' '}
                <Link href="/united-kingdom/commercial-property-to-let/manchester" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">commercial property to let in Manchester</Link>. Both are drawn from the managed dataset, state the basis of each instruction and link through to full particulars. Where a requirement is specific, the enquiry route through the contact page is usually faster than browsing.
              </p>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Office market
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Offices concentrate in the core. Spinningfields and Deansgate carry the prime headquarters cluster; Piccadilly sits around the station gateway; and the northern edge — NOMA and the regenerated mills of Ancoats — mixes new-build offices with converted warehouse space. Secondary and out-of-centre stock serves occupiers across the boroughs, from business parks to suburban professional premises.
                </p>
                <p>
                  Occupier strategies differ by requirement. Headquarters occupiers read specification, amenity, transport and environmental performance; growing companies read cost, flexibility and the ability to expand floor by floor; project and satellite teams often take serviced suites. The graduate supply from the universities keeps the labour market deep, which is why regional headquarters and shared-service operations recur among the demand drivers.
                </p>
                <p>
                  For landlords, the questions are lease structure, incentive and the service charge that keeps multi-let buildings competitive; for occupiers, they are the total cost of occupation and the exit rights inside the lease. The{' '}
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
                  Retail in Manchester layers three scales. The city centre carries the destination offer — the Arndale at its heart, Deansgate and King Street above it, and the Northern Quarter’s independent trade as a distinct layer. District and town centres across the boroughs serve weekly and convenience needs. Out-of-centre retail parks handle bulky goods and car-borne trips along the arterial roads.
                </p>
                <p>
                  The sector’s structural questions are familiar from elsewhere: how footfall distributes between centres, how online retail changes unit demand, and how food, beverage and leisure uses rebalance the mix. Manchester’s answer has been mixed-use densification — residential and office growth in the core supports the retail base, whilst parks and district centres compete on convenience and cost. Covenant, term, incentive and running costs decide individual unit economics, as anywhere.
                </p>
                <p>
                  The{' '}
                  <Link href="/united-kingdom/sectors/retail" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">retail sector page</Link>{' '}
                  describes how the firm works the sector, and the{' '}
                  <Link href="/united-kingdom/market-outlook/manchester" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">market outlook for Manchester</Link>{' '}
                  publishes the desk’s qualitative reading of conditions. Neither invents figures: where a quantitative view is warranted, it is sourced and dated in the research pages.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Industrial and logistics market
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Industrial geography follows the roads and the ship canal. Trafford Park carries heavy and light industrial occupiers at scale; the M60 orbital motorway organises logistics sheds and last-mile sites around the conurbation; and the corridors beyond — the M62, M6 and M56 — connect the region to national distribution networks. Airport City adds air-cargo-adjacent capacity beside Manchester Airport.
                </p>
                <p>
                  Specification drives the sector more than address does. Clear height, floor loading, power, yard depth, egress and the ability to operate through the night decide letability, and older stock competes only where those fundamentals are adequate or the price adjusts. Urban industrial — trade counters, light industrial and last-mile distribution — holds value near the population it serves, which in Greater Manchester means almost everywhere.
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
                The residential market divides recognisably. The city centre is an apartment market, much of it purpose-built for rent; inner districts such as Ancoats and the Salford waterfront add converted and new-build stock; and the wider boroughs carry the suburban housing market of terraces, semis and family houses. The universities support a large student rental market across the corridor and beyond.
              </p>
              <p className={`${BODY} mt-6`}>
                Manchester was among the regional cities to attract institutional build-to-rent capital early, and the sector is now an established part of the market: professionally managed buildings, long-income structures and a standardised product that institutions can underwrite. That depth gives renters a genuine professional option and gives investors a way to hold residential exposure at scale.
              </p>
              <p className={`${BODY} mt-6`}>
                Buyers and investors read the same fundamentals here as elsewhere on this site: service charges and management quality in apartment buildings, building-safety compliance in taller blocks, the terms of leasehold flats, and the difference between a target rent and a contracted one. The{' '}
                <Link href="/united-kingdom/buy/residential-property" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">residential property</Link>{' '}
                and{' '}
                <Link href="/united-kingdom/buy/buy-to-let" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">buy-to-let</Link>{' '}
                pages carry those points in detail for purchasers, and the jurisdiction notes in the investment section below state which legal rules apply.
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
                The considerations worth naming before a Manchester commitment are specific rather than generic. In city-centre residential, deep development pipelines can concentrate new supply in particular districts, so position, specification and management matter more than the headline of “city-centre apartment”. In offices, the gap between new Grade A stock and older buildings is wide enough that floor plates, transport and environmental performance decide outcomes. Service charges and building management determine how multi-let assets hold up over a hold.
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
                  v: 'Scotland differs materially: Land and Buildings Transaction Tax, Registers of Scotland and a different tenure framework apply there, as the Edinburgh and Glasgow pages explain. Wales applies Land Transaction Tax.',
                },
                {
                  k: 'Comparing cities',
                  v: 'Readers comparing cities across borders should expect the documentation to change, not just the address.',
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
                Manchester rewards readers who work district by district: the city’s breadth is only useful once it is broken into markets small enough to analyse.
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
                Connectivity rests on four layers. The Metrolink tram network reaches across the boroughs and into the centre; heavy rail runs through Piccadilly, Victoria and Oxford Road, with intercity services southward and regional services across the North; Manchester Airport provides the air gateway; and the M60 orbital motorway, with radials to the M62, M6 and M56, organises road movement around and beyond the conurbation.
              </p>
              <p className={`${BODY} mt-6`}>
                Published transport programmes — tram extensions, rail upgrades and the city-region transport plan — describe further investment over time. Their schedules have been revised before, and the national high-speed rail programme as it affects the North has been the subject of repeated published revisions; the official published position, not this page, is the authority on what will be built and when.
              </p>
              <p className={`${BODY} mt-6`}>
                For property, the layers weigh differently by asset. Offices and apartments read tram and rail access and commute catchments, which in Greater Manchester are wide because the networks cross borough boundaries. Logistics reads motorway geometry and driver-shed reach. Airport-adjacent uses read passenger and cargo capacity. A transport point that matters for one asset class can be close to irrelevant for another, which is why district-level reading comes first.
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
                The conurbation’s commercial geography divides into recognisable districts, each with its own stock, occupier base and rent level. The principal ones for property purposes:
              </p>
            </div>

            <KVTable className="mt-14" rows={DISTRICT_ROWS} />

            <div className={`${BODY} mt-14 max-w-2xl space-y-6`}>
              <p>
                Reading districts before buildings saves time, because each carries its own price level, stock age and covenant mix — a floor near Piccadilly and a shed at Trafford Park are different markets that happen to share a city. The city pages for{' '}
                <Link href="/united-kingdom/locations/birmingham" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">Birmingham</Link>{' '}
                and{' '}
                <Link href="/united-kingdom/locations/leeds" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">Leeds</Link>{' '}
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
                Financial and professional services anchor the core: accountancy, law, banking operations and consulting occupy much of the prime office stock. Media and broadcasting form the second signature — a national broadcasting presence at MediaCityUK and a production and post-production base across the city. Digital and technology businesses, from software to e-commerce, cluster in the centre and Ancoats.
              </p>
              <p className={`${BODY} mt-6`}>
                Higher education and health innovation carry the corridor: two large universities, the teaching hospitals and the research institutes around them support a knowledge economy with national reach. Advanced manufacturing and logistics sustain Trafford Park and the motorway belt, and the visitor economy — sport, music, heritage and conferences — supports hotels and leisure property across the centre.
              </p>
              <p className={`${BODY} mt-6`}>
                Each sector leaves a different fingerprint on property. Offices track the professional-services cycle; studios and creative space track the media cycle; industrial tracks trade, e-commerce and distribution; hotels track events. The breadth of the base is the point: it is why the market is analysed as a system of sectors rather than through a single engine, and why the sector pages of this site map onto the city’s geography so directly.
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
              <h2 className={H2}>Available properties in Manchester</h2>
              <p className={`${BODY} mt-6`}>
                The grid below shows current instructions recorded in Murivest Group Ltd’s managed dataset with city set to Manchester and status recorded as Available, ordered by publication date and limited to the six most recent. Records are shown as supplied by owners or their representatives, and fields render only where the record defines them — a listing without a stated price shows no price rather than an estimate.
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
              <h2 className={H2}>Relevant developments in Manchester</h2>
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
                <Link href="/united-kingdom/market-outlook/manchester" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">market outlook for Manchester</Link>{' '}
                carries the desk’s qualitative reading of conditions in the city — the direction of occupier and investment demand, the points to verify and the questions worth asking — without invented statistics. It is revised as conditions change rather than on a fixed calendar, and it links back to the underlying research where one exists.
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
