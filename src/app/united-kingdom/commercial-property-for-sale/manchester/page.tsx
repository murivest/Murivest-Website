/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — COMMERCIAL PROPERTY FOR SALE IN MANCHESTER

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
const PAGE_PATH = '/united-kingdom/commercial-property-for-sale/manchester';
const PAGE_NAME = 'Commercial property for sale in Manchester';
const CITY_NAME = 'Manchester';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Commercial Property for Sale in Manchester | Murivest United Kingdom',
  description: 'Commercial property for sale in Manchester — offices, industrial, logistics and mixed-use assets qualified by mandate, with acquisition steps explained.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/commercial-property-for-sale/manchester' },
  openGraph: {
    title: 'Commercial Property for Sale in Manchester | Murivest United Kingdom',
    description: 'Commercial property for sale in Manchester — offices, industrial, logistics and mixed-use assets qualified by mandate, with acquisition steps explained.',
    url: 'https://murivest.com/united-kingdom/commercial-property-for-sale/manchester',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Commercial Property for Sale in Manchester | Murivest United Kingdom',
    description: 'Commercial property for sale in Manchester — offices, industrial, logistics and mixed-use assets qualified by mandate, with acquisition steps explained.',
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
    q: 'What sorts of commercial asset are published for sale in Manchester?',
    a: 'The schedule on this page draws on Murivest Group Ltd’s managed dataset: city-centre offices, retail units, industrial and logistics buildings, hotels and mixed-use schemes across the conurbation, published as instructed and refreshed as instructions change. The dataset is a starting point rather than the whole market — off-market introductions and further listed stock are worked as each mandate directs. Registered clients receive fuller access through the Investor Suite.',
  },
  {
    q: 'Is pricing different from the capital’s?',
    a: 'It is, in structure rather than in a number this page will not quote. Manchester offers lot sizes and income profiles that let smaller mandates build genuine portfolios, and pricing reflects regional occupier economics rather than the capital’s. What the difference does not do is remove the discipline: the same qualification — covenant, term, condition, exit — applies to a regional acquisition as to a London one, and the analysis travels with the buyer rather than with the postcode.',
  },
  {
    q: 'Which transaction tax applies to a Manchester purchase?',
    a: 'Manchester sits in England, where Stamp Duty Land Tax (SDLT) applies to property transactions. For buyers working across the United Kingdom, the regimes differ by nation: England and Northern Ireland apply Stamp Duty Land Tax (SDLT); Scotland applies Land and Buildings Transaction Tax (LBTT); Wales applies Land Transaction Tax (LTT). (source: GOV.UK) Rates, thresholds and reliefs change over time, so confirm the position on the official government calculator for the asset in view.',
  },
  {
    q: 'How long does a Manchester mandate take to run?',
    a: 'It depends on the requirement and the market, so this page gives the sequence rather than a promise of duration. A mandate is documented, verification is completed, and the search runs against listed and off-market availability until candidates worth diligence emerge. From an agreed asset, legal and technical diligence set the pace toward exchange, and Murivest Group Ltd reports progress against the rhythm agreed in the mandate document.',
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
    desc: 'Professional and business services, technology and media, higher education and logistics all occupy the city and the wider conurbation, and the districts serve them differently: a city centre rebuilt around workspace and living, industrial and logistics estates along the road corridors, and neighbourhood centres that follow the residential map.',
  },
  {
    title: 'Regeneration',
    desc: 'Supply has been shaped by regeneration over recent decades, which gives the market a character worth understanding before buying.',
  },
  {
    title: 'Mandate',
    desc: 'Murivest Group Ltd works the Manchester market by mandate.',
  },
];

const ASSET_CLASSES: { title: string; body: string }[] = [
  {
    title: 'Offices',
    body: 'Manchester’s office market divides between the new-build and refurbished space of the city centre and the business-park and suburban stock around it. The newer centre competes for professional, technology and media occupiers, and its performance sets the tone for everything behind it. Older buildings trade on price and location, and the qualification question is whether the cost of keeping them let — incentives, capital works and management — is consistent with the income they carry.',
  },
  {
    title: 'Retail',
    body: 'Retail in Manchester spans the city centre’s trading core, the district centres of the conurbation and the neighbourhood parades beyond them. The income case is strongest where the trade is protected by catchment rather than by fashion, which usually means district and neighbourhood centres serving residential populations. Covenant and lease structure are read as closely as footfall, because retail income follows the business beneath it.',
  },
  {
    title: 'Industrial and logistics',
    body: 'The conurbation’s industrial base sits along its road corridors, serving a regional economy that manufactures, stores and distributes. Estates of trade and light industrial units provide granular income across many covenants; larger distribution buildings answer occupiers whose economics depend on motorway access. Both classes are read on specification — power, clear height, yard depth and access — before they are read on price.',
  },
  {
    title: 'Mixed-use and hospitality',
    body: 'Mixed-use schemes are a feature of the regenerated centre, combining workspace, residential and ground-floor uses, and they offer a diversified income inside a single lot. Hotel and leisure assets follow the city’s visitor economy and trade on operating performance as much as on property. In both classes the parts are priced separately before the whole, because a scheme is only as strong as the income in each of its elements.',
  },
];

const COST_HEADS: string[] = [
  'Transaction tax',
  'Legal fees',
  'Survey and technical due diligence',
  'Lender arrangement and valuation costs where debt is used',
  'The apportionments of rent, service charge and insurance that settle at completion',
];

const RELATED: { title: string; desc: string; href: string }[] = [
  { title: 'Commercial property for sale', desc: 'Asset categories, sourcing routes and the mandate process across the United Kingdom.', href: '/united-kingdom/commercial-property-for-sale' },
  { title: 'London', desc: 'Acquisition considerations, asset classes and live availability in London.', href: '/united-kingdom/commercial-property-for-sale/london' },
  { title: 'Birmingham', desc: 'Acquisition considerations, asset classes and live availability in Birmingham.', href: '/united-kingdom/commercial-property-for-sale/birmingham' },
  { title: 'Locations', desc: 'The cities, districts and areas published across the United Kingdom section.', href: '/united-kingdom/locations' },
  { title: 'Investment Advisory', desc: 'Acquisition and disposition representation for private and institutional investors.', href: '/united-kingdom/services/investment-advisory' },
  { title: 'Research', desc: 'Published research on sectors, locations and market conditions.', href: '/united-kingdom/research' },
];

/* ─── MAIN PAGE ───────────────────────────────────────────────── */

export default async function ManchesterCommercialForSalePage() {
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
              <span className="text-white/80">Manchester</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>Manchester — Commercial Acquisitions</Eyebrow>
              <h1 className={H1}>Commercial Property for Sale in Manchester</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Commercial property for sale in Manchester spans city-centre offices, neighbourhood and district retail, industrial estates, logistics buildings and the mixed-use schemes of a regenerated centre. One of the United Kingdom’s principal regional economies sits behind the market, and its breadth rewards buyers who arrive with a documented mandate rather than a general interest. This page explains how the market reads from the buyer’s side, how acquisitions are qualified, which costs and jurisdiction apply, and what is currently published.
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
            <h2 className={`${H2_DARK} max-w-4xl`}>The Manchester commercial acquisition market</h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Manchester anchors one of the largest regional economies in the United Kingdom, and its commercial property market follows the economy rather than leading it. Professional and business services, technology and media, higher education and logistics all occupy the city and the wider conurbation, and the districts serve them differently: a city centre rebuilt around workspace and living, industrial and logistics estates along the road corridors, and neighbourhood centres that follow the residential map. The breadth is real, and so is the variation between districts — the centre and the conurbation trade as different markets.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Supply has been shaped by regeneration over recent decades, which gives the market a character worth understanding before buying. Newer stock — offices and mixed-use schemes in particular — competes for the occupiers everyone wants, and older stock competes on price, with the difference between them often paid back later in capital expenditure. For a buyer, that structure is an opportunity with a condition attached: the analysis has to separate the price of a building from the cost of the income it will actually produce.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  Murivest Group Ltd works the Manchester market by mandate. Availability from the managed dataset is published below, and the wider market is worked as the requirement directs, with KYC and AML verification completed at the outset.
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
              <h2 className={H2}>Asset classes in Manchester</h2>
              <p className={`${BODY} mt-6`}>
                The conurbation offers the full range of commercial asset classes, and each is read on slightly different evidence.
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
              <h2 className={H2}>How Manchester acquisitions are qualified</h2>
              <p className={`${BODY} mt-6`}>
                Qualification follows the same discipline as anywhere in England — income first, building second, district third — with Manchester’s own emphasis. The occupier base is diversified, so the depth of demand behind a letting matters: an asset let to a strong covenant in a district with alternative occupiers is a different risk from the same covenant in a district with none. Unexpired term, review pattern and any incentives already granted are read from the leases, and weighted measures such as WAULT are used where a record supplies them.
              </p>
            </div>
            <div className={`${BODY} mt-10 max-w-2xl space-y-6`}>
              <p>
                The building’s specification and condition are then priced. Regeneration has produced a wide spread of stock ages across the conurbation, and capital expenditure is the variable that turns a cheap building into an expensive holding: plant, fabric, compliance and the works needed to keep space let are all estimated before an offer, not after.
              </p>
              <p>
                Murivest Group Ltd presents Manchester shortlists with this analysis attached. Excluded candidates carry reasons, and the shortlist the client sees is one that can be defended line by line.
              </p>
            </div>
            <figure className="mt-14 max-w-3xl border-l-2 border-[#8B7355] pl-8">
              <blockquote className={`${SEASONS} text-xl italic leading-[1.5] text-[#2C2C2C] md:text-2xl`}>
                Manchester rewards the buyer who reads the tenant before the postcode.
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
                A Manchester acquisition carries the standard English heads of cost beyond the price:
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
                Two points deserve more attention here than a price list suggests. Older stock rewards deeper technical diligence, and mixed or multi-let assets carry management and service-charge structures that should be read before exchange rather than after.
              </p>
              <p>
                Manchester sits in England, where Stamp Duty Land Tax (SDLT) applies to property transactions. The jurisdiction rule for any buyer working across the United Kingdom is that England and Northern Ireland apply Stamp Duty Land Tax (SDLT); Scotland applies Land and Buildings Transaction Tax (LBTT); Wales applies Land Transaction Tax (LTT). (source: GOV.UK) Rates, thresholds and reliefs differ between the regimes and change over time, so confirm the position for the asset in view on the official government calculator before setting a budget, and confirm legal points of tenure and registration during due diligence.
              </p>
              <p>
                As on every page in this section, no rates are quoted. Tax on a commercial transaction depends on the consideration and the buyer’s circumstances, and the mandate process models costs from the asset’s actual inputs once candidates are in view.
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
              <h2 className={H2}>Available properties in Manchester</h2>
              <p className={`${BODY} mt-6`}>
                Manchester availability is published from the managed dataset. Commercial assets in the city instructed as for sale appear below as supplied, and the schedule changes as instructions are added, sold or withdrawn. Where nothing current fits a requirement, the requirement itself is registered with the desk and worked against the market as instructed.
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
                Manchester’s risks are the regional-market risks, stated plainly. Exit liquidity is thinner than in the capital: assets trade, but the pool of buyers for any particular lot is smaller, and the time between marketing and completion should be planned for rather than assumed away. Covenant concentration follows the same logic — a single-tenant lot in a regional city is a sound holding while the covenant holds, and a letting problem the day it does not.
              </p>
              <p>
                The spread of stock ages carries its own exposure. Buildings that compete on price rather than specification can lose occupiers to newer supply quickly, and the cost of the capital works that keep them let belongs in the purchase analysis rather than in the year it arrives. Regeneration can also move demand between districts over time, which rewards buyers who read a district’s underlying economics rather than its current momentum.
              </p>
              <p>
                These are manageable risks where they are qualified early. Covenant read before offer, capital expenditure priced before exchange and the exit lot tested against the district are how a Manchester acquisition is made defensible.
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
