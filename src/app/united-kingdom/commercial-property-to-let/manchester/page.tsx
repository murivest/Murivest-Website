/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — COMMERCIAL PROPERTY TO LET IN MANCHESTER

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
const PAGE_PATH = '/united-kingdom/commercial-property-to-let/manchester';
const PAGE_NAME = 'Commercial property to let in Manchester';
const CITY_NAME = 'Manchester';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Commercial Property To Let in Manchester | Murivest United Kingdom',
  description: 'Commercial property to let in Manchester — office, retail, industrial and warehouse premises matched to stated business requirements by Murivest Group Ltd.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/commercial-property-to-let/manchester' },
  openGraph: {
    title: 'Commercial Property To Let in Manchester | Murivest United Kingdom',
    description: 'Commercial property to let in Manchester — office, retail, industrial and warehouse premises matched to stated business requirements by Murivest Group Ltd.',
    url: 'https://murivest.com/united-kingdom/commercial-property-to-let/manchester',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Commercial Property To Let in Manchester | Murivest United Kingdom',
    description: 'Commercial property to let in Manchester — office, retail, industrial and warehouse premises matched to stated business requirements by Murivest Group Ltd.',
  },
};

const CITY_TO_LET_QUERY = `*[_type == "ukProperty" && country == "united-kingdom" && city == $city && listingType == "for-lease" && assetType in ["office","hotel","retail","industrial","mixed-use","commercial"] && status == "Available" && (!(defined(publicationStatus)) || publicationStatus != "archived")] | order(coalesce(publicationDate, _createdAt) desc) [0...6]`;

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
    q: 'What commercial space is available to let in Manchester?',
    a: 'Availability is published from Murivest Group Ltd’s managed dataset: offices, retail units, industrial space and warehouses instructed as to let in the city and the wider conurbation, shown on this page as supplied. The schedule changes as instructions are added, let or withdrawn, and the wider market is worked as each mandate directs. Where nothing current fits, the requirement is registered with the desk and searched against the market.',
  },
  {
    q: 'How does the city centre differ from the surrounding districts?',
    a: 'They are different markets with different terms. The centre competes on specification, amenity and the workforce its transport links deliver; the business parks and industrial estates compete on access, parking, floor plates and yard geometry; the district centres trade on the residential catchment around them. A requirement that names the layer it belongs to is answered faster and negotiated better than one that does not.',
  },
  {
    q: 'What will occupation cost beyond the rent?',
    a: 'Beyond rent, an occupier typically bears service charge on multi-let buildings, business rates, insurance where the lease assigns it, and fit-out and running costs. The shape of those costs depends on the lease and the building, which is why the budget is built from the documents rather than from the advertisement. Figures are assessed for the premises in view during the enquiry rather than quoted in general.',
  },
  {
    q: 'Can my business be represented rather than the landlord?',
    a: 'Yes. Murivest Group Ltd acts by mandate, which in an occupier engagement means representing the business taking the space: the requirement is documented, availability is searched against it, and terms are negotiated to the mandate. KYC and AML verification are completed when an enquiry becomes an engagement, and the representation remains mandate-only throughout.',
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
      { '@type': 'ListItem', position: 3, name: 'Commercial property to let', item: `${SITE_URL}/united-kingdom/commercial-property-to-let` },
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
    title: 'The layers',
    desc: 'A city centre built for workspace and trade, business parks and industrial estates along the road corridors, and district centres that follow the residential map.',
  },
  {
    title: 'Why occupiers choose it',
    desc: 'Occupiers choose the city for several reasons at once: the depth of its workforce, its transport connections and the range of premises available at every scale.',
  },
  {
    title: 'Mandate',
    desc: 'Murivest Group Ltd represents occupiers by mandate.',
  },
];

const SPACE_TYPES: { title: string; body: string }[] = [
  {
    title: 'Offices',
    body: 'Office occupiers choose between the new and refurbished space of the city centre, the business parks that serve car-borne operations, and the suburban and district stock in between. The centre competes on specification and amenity; the parks compete on access, parking and floor plates. Terms differ accordingly, and a requirement that states how the team actually works settles the choice faster than a general preference for one district.',
  },
  {
    title: 'Retail',
    body: 'Retail units to let trade in the city centre’s core, the district centres of the conurbation and the neighbourhood parades beyond them. The lease structure follows the trade, and the catchment decides the trade: who lives and works within reach, what they come for, and what the neighbouring units add to the footfall. District and neighbourhood units suit trading businesses whose customers come from the streets around them.',
  },
  {
    title: 'Industrial and warehouses',
    body: 'Industrial and warehouse space sits along the conurbation’s road corridors, serving manufacturing, service and distribution businesses. Specification is the decision: power, clear height, floor loading, yard depth and access. Estates of trade units provide space at the scale most operations need, and larger logistics buildings answer occupiers whose economics are built around motorway access.',
  },
];

const COST_HEADS: string[] = [
  'Rent',
  'Service charge on multi-let buildings',
  'Business rates on the premises',
  'Insurance where the lease assigns it',
  'The fit-out and running costs of the operation',
];

const RELATED: { title: string; desc: string; href: string }[] = [
  { title: 'Commercial property to let', desc: 'Occupier audiences, leasing considerations and availability across the United Kingdom.', href: '/united-kingdom/commercial-property-to-let' },
  { title: 'London', desc: 'Leasing considerations, asset types and live availability in London.', href: '/united-kingdom/commercial-property-to-let/london' },
  { title: 'Birmingham', desc: 'Leasing considerations, asset types and live availability in Birmingham.', href: '/united-kingdom/commercial-property-to-let/birmingham' },
  { title: 'Offices', desc: 'Office availability and lease structures across the United Kingdom.', href: '/united-kingdom/sectors/offices' },
  { title: 'Industrial and logistics', desc: 'Industrial and logistics space read on specification and access.', href: '/united-kingdom/sectors/industrial-logistics' },
  { title: 'Warehousing', desc: 'Warehouse and distribution buildings for the storage and movement of goods.', href: '/united-kingdom/sectors/warehousing' },
  { title: 'Occupier Advisory', desc: 'Representation for businesses acquiring premises by lease.', href: '/united-kingdom/services/occupier-advisory' },
  { title: 'Rental listings', desc: 'The live schedule of properties to let across the United Kingdom.', href: '/united-kingdom/listings/to-let' },
];

/* ─── MAIN PAGE ───────────────────────────────────────────────── */

export default async function ManchesterCommercialToLetPage() {
  const records = (await client.fetch(CITY_TO_LET_QUERY, { city: CITY_NAME })) as ListingSummary[];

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
                href="/united-kingdom/commercial-property-to-let"
                className="transition-colors duration-300 hover:text-[#C9A87C]"
              >
                Commercial property to let
              </Link>
              <span aria-hidden="true" className="h-px w-5 bg-white/25" />
              <span className="text-white/80">Manchester</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>Manchester — Commercial Leasing</Eyebrow>
              <h1 className={H1}>Commercial Property To Let in Manchester</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Commercial property to let in Manchester means offices, retail units, industrial space and warehouses occupied under lease across the city and the wider conurbation. The occupier market serves one of the largest regional economies in the United Kingdom, and its supply spans regenerated cores, business parks and estates of inherited stock — genuine alternatives at every scale. This page describes how the leasing market reads from the occupier’s side, what space is available to occupy, the considerations that govern a lease here, and what is currently published.
              </p>
              <div className="hero-reveal-delayed mt-10 flex flex-wrap gap-4">
                <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                  Enquire about Manchester premises
                </Link>
                <Link href="/united-kingdom/listings/to-let" className={BTN_GHOST_DARK}>
                  View properties to let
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
            <h2 className={`${H2_DARK} max-w-4xl`}>The Manchester occupier market</h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Manchester’s occupier market serves one of the largest regional economies in the United Kingdom: professional and business services, technology and media, higher education and the logistics that connects them. The geography matters to an occupier because it is layered — a city centre built for workspace and trade, business parks and industrial estates along the road corridors, and district centres that follow the residential map. Naming the layer a requirement belongs to is the first step of a Manchester search.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Occupiers choose the city for several reasons at once: the depth of its workforce, its transport connections and the range of premises available at every scale. Because supply spans regenerated cores and older estates, terms are negotiated against genuine alternatives, and the difference between a good lease and a poor one is usually found in the incentives, the review pattern and the service-charge basis rather than in the headline rent.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  Murivest Group Ltd represents occupiers by mandate: the requirement is documented, KYC and AML verification is completed when an enquiry becomes an engagement, and the search runs against the managed dataset and the market as instructed.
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
            SPACE TO OCCUPY
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Space</Eyebrow>
              <h2 className={H2}>Space to occupy in Manchester</h2>
              <p className={`${BODY} mt-6`}>
                The conurbation offers every class of commercial premises, and each layer of the market is read on its own evidence.
              </p>
            </div>
            {SPACE_TYPES.map((cat) => (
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
            CONSIDERATIONS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Considerations</Eyebrow>
              <h2 className={H2}>Leasing considerations in Manchester</h2>
              <p className={`${BODY} mt-6`}>
                The vocabulary of a Manchester lease is the standard English one — term, rent, reviews, incentives, service charge, repairing obligation, break rights — and the city’s stock profile gives each item weight. Because supply ranges from newly built to inherited, incentive packages vary widely between buildings, and the net effective cost of the early years deserves more attention than the headline rent. Break rights carry similar weight: a term matched to the business plan, with a break placed where the plan might change, is worth negotiating at the start.
              </p>
            </div>
            <div className={`${BODY} mt-10 max-w-2xl space-y-6`}>
              <p>
                Service charge and repair are read against the age of the building. Older stock can carry running costs and maintenance liabilities that a newer building does not, and the schedule of condition at grant is where the end-of-term position is set. Fit-out follows the same logic — premises taken in good condition need less of the occupier’s capital than premises taken cheap, and the difference belongs in the comparison between buildings.
              </p>
              <p>
                Murivest Group Ltd negotiates these points for occupiers by mandate, so the terms agreed are the ones the requirement justifies rather than the ones the market happens to be offering.
              </p>
            </div>
            <figure className="mt-14 max-w-3xl border-l-2 border-[#8B7355] pl-8">
              <blockquote className={`${SEASONS} text-xl italic leading-[1.5] text-[#2C2C2C] md:text-2xl`}>
                The requirement stated early finds more than the search started late.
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
              <h2 className={H2}>Costs of occupation and jurisdiction</h2>
              <p className={`${BODY} mt-6`}>
                Occupation costs in Manchester follow the standard English list:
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
                Regional economics shape the levels rather than the categories, and the discipline is unchanged — build the budget from the lease documents and weigh the whole cost over the term, not the headline rent at its start.
              </p>
              <p>
                Manchester sits in England, and English law governs the lease. The United Kingdom does not share one property regime: England, Wales, Scotland and Northern Ireland each maintain their own property law, lease practice and registration systems, so occupiers moving premises between nations should have the terms confirmed in the jurisdiction where the premises sit. Jurisdiction-specific points are confirmed during legal review rather than assumed on this page.
              </p>
              <p>
                No rents, service-charge figures or rates are quoted on this page. They are assessed against the premises in view during the enquiry, where they can be attached to actual documents rather than to generalities.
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
                Manchester availability is published from the managed dataset. Commercial premises in the city instructed as to let appear below as supplied, and the schedule changes as instructions are added, let or withdrawn. Where nothing current fits a requirement, the requirement itself is registered with the desk and worked against the market as instructed.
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
            FAQ
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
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
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Commercial leasing</Eyebrow>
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
