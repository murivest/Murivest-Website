import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';
import { client } from '@/sanity/lib/client';
import { urlFor } from '@/sanity/lib/image';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/sectors/mixed-use';
const PAGE_NAME = 'Mixed-Use Property in the United Kingdom';

export const metadata: Metadata = {
  title: 'Mixed-Use Property in the United Kingdom | Murivest',
  description: 'Mixed-use property in the United Kingdom — layered commercial and residential income, occupier profiles, management, valuation, risks and available mixed-use assets.',
  alternates: { canonical: `${SITE_URL}${PAGE_PATH}` },
  openGraph: {
    title: 'Mixed-Use Property in the United Kingdom | Murivest',
    description: 'Mixed-use property in the United Kingdom — layered commercial and residential income, occupier profiles, management, valuation, risks and available mixed-use assets.',
    url: `${SITE_URL}${PAGE_PATH}`,
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mixed-Use Property in the United Kingdom | Murivest',
    description: 'Mixed-use property in the United Kingdom — layered commercial and residential income, occupier profiles, management, valuation, risks and available mixed-use assets.',
  },
};

export const revalidate = 300;

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', name: 'Murivest Group Ltd', url: SITE_URL, slogan: 'Principal Intelligence in Institutional Real Estate' },
    { '@type': 'WebPage', name: PAGE_NAME, url: `${SITE_URL}${PAGE_PATH}` },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'United Kingdom', item: `${SITE_URL}/united-kingdom` },
      { '@type': 'ListItem', position: 3, name: 'Sectors', item: `${SITE_URL}/united-kingdom/sectors` },
      { '@type': 'ListItem', position: 4, name: PAGE_NAME, item: `${SITE_URL}${PAGE_PATH}` },
    ] },
  ],
};

const SECTOR_QUERY = `*[_type == "ukProperty" && country == "united-kingdom" && status == "Available" && (!(defined(publicationStatus)) || publicationStatus != "archived") && (type == $t || assetType == $a)] [0...6] { title, slug, subtitle, location, city, region, type, assetType, listingType, status, price, "netYield": yield, sqft, mainImage, publicationDate }`;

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

/* ─── PAGE CONTENT ────────────────────────────────────────────── */
const INLINE_LINK =
  'text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]';

const STANDFIRST_REMAINDER =
  'This page explains how that layering works, for investors weighing a layered income and occupiers taking space within one.';

const CHARACTERISTICS_RAIL = [
  {
    title: 'Layered income',
    desc: 'Commercial leases and residential tenancies held in one asset, each on its own legal footing, all answerable to one owner.',
  },
  {
    title: 'The management boundary',
    desc: 'What each occupier maintains, what common services cover and how costs are apportioned decides how well the asset runs.',
  },
  {
    title: 'Planning',
    desc: 'The mix is usually consented rather than incidental, and any change of use passes through the jurisdiction’s planning regime.',
  },
  {
    title: 'Competence across regimes',
    desc: 'A landlord fluent in commercial leases but unfamiliar with residential obligations — or the reverse — will meet the gap quickly, and the gap is costly.',
  },
];

const INCOME_NOTES = [
  {
    k: 'Layered income',
    v: 'Commercial rents are reserved on lease, residential rents are paid under tenancy, and service charges run separately through both, with the apportionment a document of record.',
  },
  {
    k: 'Valuation',
    v: 'Commercial parts are valued on their income evidence and residential parts on theirs, and the blended figure is only as honest as the separation beneath it.',
  },
  {
    k: 'No guarantees',
    v: 'Gross figures do not establish a net return, estimated rents are estimates and contracted rents are contracted, and no rental performance is guaranteed in any layer.',
  },
];

const RELATED_ROUTES = [
  { title: 'Commercial property investment', desc: 'The acquisition frame under which layered assets are transacted.', href: '/united-kingdom/invest/commercial-property' },
  { title: 'Commercial property to let', desc: 'Leasing the commercial layers — terms, incentives and process.', href: '/united-kingdom/rent/commercial-property' },
  { title: 'Residential', desc: 'The regime that governs the residential layers of a mixed asset.', href: '/united-kingdom/sectors/residential' },
  { title: 'Commercial property for sale', desc: 'The disposal side of the dataset across commercial categories.', href: '/united-kingdom/commercial-property-for-sale' },
  { title: 'Research', desc: 'Sourced, dated commentary rather than unsourced figures.', href: '/united-kingdom/research' },
  { title: 'Contact the United Kingdom desk', desc: 'Discuss a layered requirement with the desk, document first.', href: '/united-kingdom/contact' },
];

export default async function MixedUseSectorPage() {
  const records = await client.fetch<ListingSummary[]>(SECTOR_QUERY, { t: 'Mixed-Use', a: 'mixed-use' });
  const items = Array.isArray(records) ? records : [];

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
                href="/united-kingdom/sectors"
                className="transition-colors duration-300 hover:text-[#C9A87C]"
              >
                Sectors
              </Link>
              <span aria-hidden="true" className="h-px w-5 bg-white/25" />
              <span className="text-white/80">Mixed-use</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Sectors — Mixed-use</Eyebrow>
              <h1 className={H1}>Mixed-Use Property in the United Kingdom</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Mixed-use property is a single building or place combining more than one use under
                one ownership — ground-floor shops beneath offices, flats above retail, or
                estate-scale schemes that layer homes, workspace, leisure and food under one
                management. What defines the sector is not the mix itself but the layered income
                that follows: commercial leases and residential tenancies held in one asset, each
                on its own legal footing, all answerable to one owner.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                  Discuss a mixed-use asset with the desk
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            I — THE SECTOR DEFINED (dark manifesto)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>The sector defined</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>
              What mixed-use covers, and how the buildings are put together
            </h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  {STANDFIRST_REMAINDER}
                </p>

                <h3 className={`${SEASONS} mb-5 mt-12 text-xl leading-[1.3] text-[#F8F7F4] md:text-2xl`}>
                  What the sector covers
                </h3>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  The sector spans three scales. At building scale, the classic pattern — retail or
                  food use at ground level with offices or flats above — is the format most people
                  picture. At street scale, parades and terraces mix uses unit by unit under one
                  freehold. At estate scale, regeneration schemes combine homes, workspace, retail
                  and community floors in a single managed ownership. In each case the test is the
                  same: more than one use, held together, managed together.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Planning sits closer to the surface here than in single-use sectors, because the
                  mix is usually consented rather than incidental. The consent defines what each
                  part of the building may be used for, and any change of use passes through the
                  planning regime of the jurisdiction in which the building stands — a point the
                  sector cannot skip, because the regimes differ across England, Wales, Scotland and
                  Northern Ireland.
                </p>

                <h3 className={`${SEASONS} mb-5 mt-12 text-xl leading-[1.3] text-[#F8F7F4] md:text-2xl`}>
                  Asset characteristics
                </h3>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  A mixed-use building is several buildings interleaved. Each layer carries its own
                  access, its own servicing hours, its own plant and metering, and its own acoustic
                  and fire-separation requirements. Ground-floor uses need visibility and
                  deliveries; upper-floor homes need quiet, bin storage and secure access; offices
                  need their own identity at the street. The quality of the design is measured by
                  how little these requirements interfere with one another.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  The management boundary is the quiet technical feature that decides how well the
                  asset runs: what each occupier maintains, what the common services cover, and how
                  costs are apportioned between leases and tenancies. Where that boundary is drawn
                  clearly on paper, the building runs smoothly; where it is vague, every dispute
                  begins there.
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {CHARACTERISTICS_RAIL.map((pr) => (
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
            II — OCCUPIERS AND INCOME
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Occupiers and income</Eyebrow>
              <h2 className={H2}>Who occupies a mixed-use asset, and how the layers pay</h2>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Occupier profile across the layers
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  A mixed-use asset is occupied by several populations at once, each behaving like
                  the occupier of its own sector. The ground-floor retailer behaves like retail —
                  its rent traces its trade; the office tenant behaves like offices — its lease
                  documents its covenant; the residents above behave like the residential sector —
                  their tenancies carry the obligations and protections of homes. The owner holds
                  all three relationships simultaneously, and each must be managed by its own rules
                  rather than by the rules of the other two.
                </p>
                <p>
                  This is the sector’s central demand on its owners: competence across regimes. A
                  landlord fluent in commercial leases but unfamiliar with residential obligations —
                  or the reverse — will meet the gap quickly, and the gap is costly.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Income structures
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  The income arrives in layers with different legal characters. Commercial rents are
                  reserved on lease, with reviews and terms as the underlying sector provides;
                  residential rents are paid under tenancy, monthly and market-facing; service
                  charges run separately through both, and the apportionment between them is a
                  document of record. The building’s headline income is the sum of the layers, but
                  each layer carries its own void profile, its own review timing and its own
                  management cost.
                </p>
                <p>
                  Valuation blends the approaches accordingly — commercial parts on their income
                  evidence, residential parts on theirs — and the blended figure is only as honest
                  as the separation beneath it. The disciplines of the series apply unchanged: gross
                  figures do not establish a net return; estimated rents are estimates and
                  contracted rents are contracted; and no rental performance is guaranteed in any
                  layer.
                </p>
              </div>
            </div>

            <KVTable className="mt-14" rows={INCOME_NOTES} />
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            III — MARKET DRIVERS AND THE INVESTMENT CASE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Demand and money</Eyebrow>
              <h2 className={H2}>Market drivers and the investment case</h2>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Market drivers
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  The sector is fed by urban densification. Cities that want their centres to live
                  through the evening as well as the working day need buildings that combine uses,
                  and planning policy increasingly supports exactly that. Regeneration programmes
                  convert single-use frontage into layered streets; live-work demand pushes homes
                  and workspace closer together; and the food and leisure economy gives ground
                  floors a wider occupier market than pure retail alone.
                </p>
                <p>
                  The demand is structural and observable in how cities grow, but it is not uniform:
                  it concentrates where footfall, transport and evening economy already exist, and
                  it spreads outward from there. Reading a specific mixed-use asset means reading
                  the place it stands in, layer by layer.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Investment considerations
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Owning a corner of a city that works through the day and lives through the evening
                  is the sector’s particular aspiration — stewardship of a place, with an income
                  built from several streams that rarely all dip at once. The investment case rests
                  on that diversification: layer incomes with different rhythms, and the asset’s
                  overall cash flow smooths where a single-use building would swing. Underwriting
                  must still be done layer by layer — each covenant, each tenancy profile, each cost
                  line — because diversification only works when every layer is sound.
                </p>
                <p>
                  Management intensity is the price of the layering, and financing depends on the
                  lender’s comfort with a blended asset. The{' '}
                  <Link href="/united-kingdom/invest/commercial-property" className={INLINE_LINK}>
                    commercial property investment page
                  </Link>{' '}
                  frames the acquisition path, the{' '}
                  <Link href="/united-kingdom/rent/commercial-property" className={INLINE_LINK}>
                    commercial leasing page
                  </Link>{' '}
                  covers the commercial layers, and the{' '}
                  <Link href="/united-kingdom/commercial-property-for-sale" className={INLINE_LINK}>
                    commercial property for sale
                  </Link>{' '}
                  pages carry the disposal side.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IV — RISKS, STATED OPENLY
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Risks</Eyebrow>
              <h2 className={H2}>Risks and considerations, stated openly</h2>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                The exposures to weigh
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Mixed-use carries every risk of its component sectors, plus the risks of holding
                  them together. Uses conflict: late-night food beneath bedrooms is a noise
                  complaint waiting for a management failure; deliveries to a restaurant share a
                  yard with residents’ bins; waste, smells and hours are negotiated continuously.
                  Service-charge apportionment is the classic dispute zone, and unclear documents
                  convert maintenance into argument.
                </p>
                <p>
                  Planning conditions can constrain how the layers evolve — a consented mix is not
                  always a flexible one — and the valuation of a blended asset is less transparent
                  to buyers than that of a single-use one, which narrows the exit market precisely
                  when liquidity matters. Fire safety and building-safety obligations across mixed
                  heights and uses are technical and non-negotiable. The jurisdictional note runs
                  through all of it: tenancy law, lease law and planning regimes differ across
                  England, Wales, Scotland and Northern Ireland, and a layered asset must comply in
                  each layer with the law that governs it.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            V — LOCATION RELEVANCE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Location relevance</Eyebrow>
              <h2 className={H2}>Where mixed-use works</h2>
              <p className={`${BODY} mt-6`}>
                Mixed-use works where uses reinforce one another: city and district centres with
                evening footfall, regeneration corridors where housing and workspace arrive
                together, and transport interchanges where flows of people pass twice a day.
                London’s layered centres are described on the{' '}
                <Link href="/united-kingdom/locations/london" className={INLINE_LINK}>
                  London page
                </Link>
                , and the desk’s regional coverage —{' '}
                <Link href="/united-kingdom/locations/manchester" className={INLINE_LINK}>
                  Manchester
                </Link>
                ,{' '}
                <Link href="/united-kingdom/locations/birmingham" className={INLINE_LINK}>
                  Birmingham
                </Link>{' '}
                and{' '}
                <Link href="/united-kingdom/locations/leeds" className={INLINE_LINK}>
                  Leeds
                </Link>{' '}
                among the published cities — reflects where the pattern has taken strongest hold.
                The{' '}
                <Link href="/united-kingdom/locations" className={INLINE_LINK}>
                  locations hub
                </Link>{' '}
                indexes the rest.
              </p>
            </div>

            <div className={`${BODY} mt-14 max-w-2xl space-y-6`}>
              <p>
                Within any city, the asset’s corner matters more than the city’s trend: footfall,
                evening economy and the strength of each layer’s occupier market are the local
                questions, answered address by address.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VI — CURRENT AVAILABILITY (dataset grid)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Current availability</Eyebrow>
              <h2 className={H2}>Available mixed-use property in the dataset</h2>
              <p className={`${BODY} mt-6`}>
                The grid below is filtered to mixed-use records in Murivest Group Ltd’s managed
                dataset whose status is recorded as available. It is a schedule of instructions
                rather than a survey of the market: buildings appear as they are mandated and are
                amended or withdrawn as engagements progress. Where a record carries layered
                income, the layers are shown as supplied and are separated during due diligence
                rather than blended on a page.
              </p>
            </div>

            <div className={`${BODY} mt-14 max-w-2xl space-y-6`}>
              <p>
                The commercial category as a whole sits on the{' '}
                <Link href="/united-kingdom/listings/commercial-property" className={INLINE_LINK}>
                  commercial property listings page
                </Link>
                , commercial layers to lease on the{' '}
                <Link href="/united-kingdom/rent/commercial-property" className={INLINE_LINK}>
                  commercial leasing page
                </Link>
                , and residential layers in the{' '}
                <Link href="/united-kingdom/listings/residential-property" className={INLINE_LINK}>
                  residential listings
                </Link>
                . A specific requirement — a layer, a city, a size — reaches the desk’s instructed
                set faster than browsing.
              </p>
            </div>

            {items.length > 0 ? (
              <div className="mt-14 grid gap-8 border-t border-[#E5E2DC] pt-14 md:grid-cols-3 lg:gap-10">
                {items.map((p) => (
                  <ListingCard key={p.slug.current} p={p} />
                ))}
              </div>
            ) : null}

            <EmptyNote />
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VII — MARKET INTELLIGENCE, AND MURIVEST’S ROLE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Intelligence and role</Eyebrow>
              <h2 className={H2}>Market intelligence, and Murivest’s role in the sector</h2>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Relevant market intelligence
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  The page carries no statistics on yields, transactions or planning outcomes;
                  figures without their source and date mislead rather than inform, and a blended
                  sector is the easiest place of all to blend numbers carelessly. Commentary with
                  its references attached is published on the{' '}
                  <Link href="/united-kingdom/research" className={INLINE_LINK}>
                    research pages
                  </Link>
                  , and the structural view of the year is on the{' '}
                  <Link href="/united-kingdom/market-outlook" className={INLINE_LINK}>
                    market outlook
                  </Link>{' '}
                  page. Read figures there, with their provenance, before relying on them.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Murivest and the mixed-use sector
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Murivest Group Ltd works in the sector by mandate: acquisition and disposal
                  representation for investors, layer-by-layer diligence, and asset management
                  where instructed. Engagements are accepted individually and verified through KYC
                  and AML checks; the firm does not pool capital and does not provide regulated
                  financial advice.
                </p>
                <p>
                  Because the sector’s work is the management of boundaries — legal, physical and
                  financial — the desk’s contribution begins with the documents: the consent, the
                  leases, the tenancies and the apportionment. Assets instructed but unpublished are
                  discussed through the desk rather than shown on a page.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            PULLQUOTE — the sector’s discipline
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-20 lg:py-28`}>
            <figure className="max-w-4xl">
              <blockquote>
                <p
                  className={`${SEASONS} text-2xl italic leading-[1.35] text-[#F8F7F4] md:text-3xl lg:text-[2.5rem]`}
                >
                  “A mixed-use asset is several leases, several tenancies and one building — the
                  management is what holds them together.”
                </p>
              </blockquote>
              <figcaption className="mt-6 text-[10px] font-medium uppercase tracking-[0.3em] text-[#C9A87C]">
                Murivest Group Ltd — United Kingdom desk
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            RELATED PAGES — numbered routes
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Related</Eyebrow>
              <h2 className={H2}>Related pages</h2>
            </div>

            <div className="mt-16">
              {RELATED_ROUTES.map((r, i) => (
                <IndexRow
                  key={r.title}
                  n={i + 1}
                  title={r.title}
                  desc={r.desc}
                  href={r.href}
                  last={i === RELATED_ROUTES.length - 1}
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
