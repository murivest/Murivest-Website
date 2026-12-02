/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — COMMERCIAL PROPERTY FOR SALE IN BIRMINGHAM

   Restyled 1:1 with the delivered United Kingdom hub page: dark page hero,
   dark manifesto with right rail, hairline subsections, ListingCard grid,
   details/summary FAQ, closing desk section. All original content, Sanity
   query and JSON-LD preserved verbatim.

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
const PAGE_PATH = '/united-kingdom/commercial-property-for-sale/birmingham';
const PAGE_NAME = 'Commercial property for sale in Birmingham';
const CITY_NAME = 'Birmingham';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Commercial Property for Sale in Birmingham | Murivest United Kingdom',
  description: 'Commercial property for sale in Birmingham — offices, industrial, logistics and mixed-use assets qualified by mandate, with the process set out plainly.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/commercial-property-for-sale/birmingham' },
  openGraph: {
    title: 'Commercial Property for Sale in Birmingham | Murivest United Kingdom',
    description: 'Commercial property for sale in Birmingham — offices, industrial, logistics and mixed-use assets qualified by mandate, with the process set out plainly.',
    url: 'https://murivest.com/united-kingdom/commercial-property-for-sale/birmingham',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Commercial Property for Sale in Birmingham | Murivest United Kingdom',
    description: 'Commercial property for sale in Birmingham — offices, industrial, logistics and mixed-use assets qualified by mandate, with the process set out plainly.',
  },
};

const CITY_FOR_SALE_QUERY = `*[_type == "ukProperty" && country == "united-kingdom" && city == $city && listingType == "for-sale" && assetType in ["office","hotel","retail","industrial","mixed-use","commercial"] && status == "Available" && (!(defined(publicationStatus)) || publicationStatus != "archived")] | order(coalesce(publicationDate, _createdAt) desc) [0...6]`;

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

const FAQS = [
  {
    q: 'What kinds of commercial property come up for sale in Birmingham?',
    a: 'The managed dataset publishes offices in the commercial core, trade and industrial estates, logistics buildings, retail units and centres, hotels and the mixed-use schemes of the regeneration districts, as instructed. The schedule on this page shows what is currently published for the city; the wider market, including off-market introductions under disclosure controls, is worked as each mandate directs. Availability changes as instructions are added, sold or withdrawn.',
  },
  {
    q: 'Which transaction tax applies to a Birmingham acquisition?',
    a: 'Birmingham sits in England, where Stamp Duty Land Tax (SDLT) applies to property transactions. The national picture matters for buyers working across the United Kingdom: England and Northern Ireland apply Stamp Duty Land Tax (SDLT); Scotland applies Land and Buildings Transaction Tax (LBTT); Wales applies Land Transaction Tax (LTT). (source: GOV.UK) Rates, thresholds and reliefs vary, so confirm the position on the official government calculator for the asset in view before setting a budget.',
  },
  {
    q: 'Why does connectivity matter so much in Birmingham’s market?',
    a: 'Because much of the occupier demand locates for it. Manufacturing, distribution and logistics occupiers follow the motorway network; offices follow the workforce that rail and road deliver; retail follows the population the transport system assembles. An asset’s access — to junctions, stations and the districts around it — is therefore part of its income analysis, not a footnote to it.',
  },
  {
    q: 'Can a Birmingham acquisition be run from outside the city?',
    a: 'Yes. The mandate sets the requirement, the reporting rhythm and the decision points; the search is worked from the dataset and the market; and diligence, negotiation and completion proceed with written reporting. Remote buyers complete KYC and AML verification at the outset like any other client. What distance changes is the format of the meetings, not the substance of the process.',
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
      { '@type': 'ListItem', position: 3, name: 'Commercial property for sale', item: `${SITE_URL}/united-kingdom/commercial-property-for-sale` },
      { '@type': 'ListItem', position: 4, name: PAGE_NAME, item: `${SITE_URL}${PAGE_PATH}` },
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
    title: 'The occupier base',
    desc: 'The economy grew out of manufacturing and engineering and now carries a substantial professional-services layer alongside them, so the occupier base is unusually mixed for a regional city: factories and trade estates, logistics buildings, offices, retail centres and the leisure economy that follows them.',
  },
  {
    title: 'Transport',
    desc: 'Transport is the market’s organising idea.',
  },
  {
    title: 'Mandate only',
    desc: 'Murivest Group Ltd works the Birmingham market by mandate only.',
  },
];

const ASSET_CLASSES: { title: string; body: string }[] = [
  {
    title: 'Offices',
    body: 'Birmingham’s offices cluster in and around the central business core, with business parks and suburban stock beyond them. The core serves the professional-services and public-sector occupiers that anchor demand, and the parks serve the operations that need parking, access and floor plates the core cannot offer. Specification is the dividing line, as elsewhere: the best-connected, best-serviced space holds its occupiers, and the rest competes on rent.',
  },
  {
    title: 'Industrial and trade estates',
    body: 'Manufacturing and engineering are Birmingham’s inherited economy, and the estates that serve them are an asset class of their own. Trade units and multi-let estates provide granular income across many small covenants, whilst larger facilities concentrate income in single occupiers. Specification — power, eaves height, loading and access — decides what an estate can serve, and the density of the conurbation keeps such space in working demand.',
  },
  {
    title: 'Logistics',
    body: 'The city’s position on the motorway network makes it a natural distribution location, and the logistics buildings around the conurbation serve that role. The analysis is about access and labour: junction proximity, the depth of the local workforce and the realistic competing supply along the corridor. Buildings that answer those questions well have held their relevance through every shift in how goods are sold.',
  },
  {
    title: 'Retail and mixed-use',
    body: 'Birmingham’s retail runs from the city’s trading core to the district centres that serve its neighbourhoods, and the mixed-use schemes of the regeneration districts combine retail, workspace and residential within single holdings. Neighbourhood and district income tends to be granular and covenant-spread, which suits private mandates. In mixed schemes, each element is priced on its own income before the whole is considered, because a scheme is only as strong as the weakest of its parts.',
  },
];

const COST_HEADS: string[] = [
  'Transaction tax',
  'Legal fees for conveyancing and lease review',
  'Survey and technical due diligence',
  'Lender arrangement and valuation costs where debt is used',
  'The apportionments — rent, service charge and insurance — that settle at completion',
];

const RELATED: { title: string; desc: string; href: string }[] = [
  { title: 'Commercial property for sale', desc: 'Asset categories, sourcing routes and the mandate process across the United Kingdom.', href: '/united-kingdom/commercial-property-for-sale' },
  { title: 'London', desc: 'Acquisition considerations, asset classes and live availability in London.', href: '/united-kingdom/commercial-property-for-sale/london' },
  { title: 'Manchester', desc: 'Acquisition considerations, asset classes and live availability in Manchester.', href: '/united-kingdom/commercial-property-for-sale/manchester' },
  { title: 'Locations', desc: 'The cities, districts and areas published across the United Kingdom section.', href: '/united-kingdom/locations' },
  { title: 'Investment Advisory', desc: 'Acquisition and disposition representation for private and institutional investors.', href: '/united-kingdom/services/investment-advisory' },
  { title: 'Research', desc: 'Published research on sectors, locations and market conditions.', href: '/united-kingdom/research' },
];

/* ─── MAIN PAGE ───────────────────────────────────────────────── */

export default async function BirminghamCommercialForSalePage() {
  const records = (await client.fetch(CITY_FOR_SALE_QUERY, { city: CITY_NAME })) as ListingSummary[];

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
              <Link
                href="/united-kingdom/commercial-property-for-sale"
                className="transition-colors duration-300 hover:text-[#C9A87C]"
              >
                Commercial property for sale
              </Link>
              <span aria-hidden="true" className="h-px w-5 bg-white/25" />
              <span className="text-white/80">Birmingham</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>Birmingham — Commercial Acquisitions</Eyebrow>
              <h1 className={H1}>Commercial Property for Sale in Birmingham</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Commercial property for sale in Birmingham spans offices in the commercial core, manufacturing and trade estates, logistics buildings on the motorway network, retail in the city’s trading centres and the mixed-use schemes of its regeneration districts. The city sits at the centre of the national transport network, and that position is the thread running through every asset class in it. This page explains how the market reads from the buyer’s side, how acquisitions are qualified, which costs and jurisdiction apply, and what is currently published.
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
            <h2 className={`${H2_DARK} max-w-4xl`}>The Birmingham commercial acquisition market</h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Birmingham is one of the largest cities in the United Kingdom and sits at the centre of its road and rail network, and both facts are visible in its commercial property market. The economy grew out of manufacturing and engineering and now carries a substantial professional-services layer alongside them, so the occupier base is unusually mixed for a regional city: factories and trade estates, logistics buildings, offices, retail centres and the leisure economy that follows them. For a buyer, the practical consequence is breadth — there are more ways to build an income in Birmingham than the phrase regional city usually suggests.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Transport is the market’s organising idea. The city sits where the motorway network crosses, on the main rail lines between London and the north, and the investment attached to the high-speed rail programme has kept its connectivity in institutional focus. Occupiers that depend on access — logistics, manufacturing, distribution — locate for the network, and offices locate for the workforce the network delivers. An acquisition in Birmingham is therefore read against the map before it is read against the building.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  Murivest Group Ltd works the Birmingham market by mandate only: the requirement is documented, KYC and AML verification is completed at the outset, and the search runs against the managed dataset and the wider market as instructed.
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
            ASSET CLASSES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Asset classes</Eyebrow>
              <h2 className={H2}>Asset classes in Birmingham</h2>
              <p className={`${BODY} mt-6`}>
                The conurbation supports the full spread of commercial classes, and each is judged on evidence particular to it.
              </p>
            </div>
            {ASSET_CLASSES.map((cat) => (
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
            QUALIFICATION
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Qualification</Eyebrow>
              <h2 className={H2}>How Birmingham acquisitions are qualified</h2>
              <p className={`${BODY} mt-6`}>
                Qualification in Birmingham starts from the same evidence base as elsewhere in England: the covenant behind the rent, the unexpired term, the review pattern and the condition of the building. The city adds its own emphasis. Occupier demand is more mixed than in a services-only economy, so the strength of a letting is judged against the realistic alternatives in the district — who else could take the space, and how quickly.
              </p>
            </div>
            <div className={`${BODY} mt-10 max-w-2xl space-y-6`}>
              <p>
                Age is the second emphasis. Much of the industrial and office stock dates from earlier economic eras, and the capital expenditure needed to keep it competitive is the variable most often underestimated. Plant, fabric, compliance and specification upgrades are estimated during the mandate, before an offer, because a building bought on price alone can hold a cost the price did not include.
              </p>
              <p>
                Shortlists are presented with this reasoning attached. Excluded candidates are excluded with reasons, and the analysis behind each recommendation is written so that it can be checked rather than taken on trust.
              </p>
            </div>
            <figure className="mt-14 max-w-3xl border-l-2 border-[#8B7355] pl-8">
              <blockquote className={`${SEASONS} text-xl italic leading-[1.5] text-[#2C2C2C] md:text-2xl`}>
                In Birmingham, the map is part of the asset — the roads, the rails and the districts around them are in the income.
              </blockquote>
            </figure>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            BUDGETING
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Budgeting</Eyebrow>
              <h2 className={H2}>Costs and jurisdiction</h2>
              <p className={`${BODY} mt-6`}>
                The heads of cost beyond the price are the standard English ones:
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
                Multi-let estates and mixed schemes carry management and service-charge structures worth reading before exchange, because they affect both the income and the running of the holding.
              </p>
              <p>
                Birmingham sits in England, and English transactions attract Stamp Duty Land Tax (SDLT). The rule for buyers working across the United Kingdom is this: England and Northern Ireland apply Stamp Duty Land Tax (SDLT); Scotland applies Land and Buildings Transaction Tax (LBTT); Wales applies Land Transaction Tax (LTT). (source: GOV.UK) Rates, thresholds and reliefs differ between the regimes and change over time, so confirm the position for the asset in view on the official government calculator before committing a budget.
              </p>
              <p>
                No rates are quoted on this page. Transaction tax depends on the consideration and the buyer’s circumstances, and jurisdiction-specific legal points — tenure, registration and lease law — are confirmed during due diligence rather than assumed on the page.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            AVAILABILITY — listing grid
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Availability</Eyebrow>
              <h2 className={H2}>Available properties in Birmingham</h2>
              <p className={`${BODY} mt-6`}>
                Birmingham availability is published from the managed dataset. Commercial assets in the city instructed as for sale appear below as supplied, and the schedule changes as instructions are added, sold or withdrawn. Where nothing current fits a requirement, the requirement itself is registered with the desk and worked against the market as instructed.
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
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Risks</Eyebrow>
              <h2 className={H2}>Risks and considerations</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-2xl space-y-6`}>
              <p>
                Birmingham’s risks are recognisable regional ones. Liquidity is thinner than in the capital, so the exit should be imagined at the point of entry: the lot size, the covenant and the district that make an asset attractive to own should make it attractive to sell. Single-covenant holdings concentrate the same exposure — the income is only as durable as the business paying it, and a district’s occupier depth matters most when a lease ends.
              </p>
              <p>
                Stock age is the quieter risk. Estates and offices from earlier eras can carry capital demands that a purchase price does not reveal, and regulatory requirements attached to older buildings tend to arrive as costs rather than as options. Districts also shift as investment moves through the conurbation, so the evidence behind a location claim deserves as much scrutiny as the evidence behind a rent.
              </p>
              <p>
                The disciplines that manage these risks are the ones the mandate enforces: covenant read before offer, capital expenditure priced before exchange, and the exit tested against the lot. Nothing in the Birmingham market argues against buying well-qualified assets; it argues for qualifying them properly first.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            FAQ
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="grid gap-16 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-4">
                <Eyebrow>Questions</Eyebrow>
                <h2 className={H2}>Frequently asked questions</h2>
              </div>
              <div className="lg:col-span-8">
                {FAQS.map((f) => (
                  <details key={f.q} className="group border-b border-[#E5E2DC] py-6 first:border-t">
                    <summary
                      className={`flex list-none cursor-pointer items-start justify-between gap-4 [&::-webkit-details-marker]:hidden ${FOCUS}`}
                    >
                      <span
                        className={`${SEASONS} text-[17px] leading-snug text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8B7355] md:text-[18px]`}
                      >
                        {f.q}
                      </span>
                      <span
                        aria-hidden="true"
                        className="mt-0.5 text-lg font-light leading-none text-[#8B7355] transition-transform duration-300 group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <p className="tnr mt-4 max-w-2xl text-[14px] leading-[1.85] text-[#5A5A5A]">
                      {f.a}
                    </p>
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
