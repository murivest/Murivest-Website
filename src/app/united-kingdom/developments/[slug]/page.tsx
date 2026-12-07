import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Jost } from '@/lib/fonts';
import { client } from '@/sanity/lib/client';
import { urlFor } from '@/sanity/lib/image';

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400'],
  display: 'swap',
});

const SITE_URL = 'https://murivest.com';

export const revalidate = 300;

const SLUGS_QUERY = `*[_type == "ukDevelopment" && slug.current != null && (!(defined(publicationStatus)) || publicationStatus != "archived")]{ "slug": slug.current }`;

export async function generateStaticParams() {
  const slugs = await client.fetch<{ slug: string }[]>(SLUGS_QUERY);
  return (slugs ?? []).map(({ slug }) => ({ slug }));
}

type Params = { params: Promise<{ slug: string }> };

const METADATA_QUERY = `*[_type == "ukDevelopment" && slug.current == $slug && (!(defined(publicationStatus)) || publicationStatus != "archived")][0]{ developmentName, city, headline, shortDescription, seoTitle, metaDescription }`;

const DEVELOPMENT_QUERY = `*[_type == "ukDevelopment" && slug.current == $slug && (!(defined(publicationStatus)) || publicationStatus != "archived")][0]{
  developmentName, slug, developmentReference, developerName, developmentType,
  city, region, locality, postcode, fullAddress,
  headline, shortDescription, fullDescription, developmentOverview, developerInformation, architecturalOverview,
  developmentStatus, constructionStatus, expectedCompletionDate, actualCompletionDate,
  amenities, facilities, transportConnections, nearbyAmenities, neighbourhoodHighlights,
  heroImage, mainImage, gallery, sitePlan,
  startingPrice, maximumPrice, currency, pricingDescription, pricingLastUpdated,
  rentalInformation, rentalEstimateDisclaimer, investmentOverview, investmentConsiderations,
  seoTitle, metaDescription,
  "configs": *[_type == "ukApartmentConfiguration" && references(^._id) && (!(defined(publicationStatus)) || publicationStatus != "archived")] { title, slug, configurationType, bedroomCount, bathroomCount, startingPrice, maximumPrice, currency, availabilitySummary },
  "units": *[_type == "ukApartmentUnit" && references(^._id) && publicationStatus != "archived"] { unitTitle, slug, unitNumber, availabilityStatus, bedrooms, bathrooms, internalArea, areaUnit, price, currency }
}`;

type PortableChild = { text?: string };
type PortableBlock = { style?: string; children?: PortableChild[] };

type DevConfigSummary = {
  title: string;
  slug: { current: string };
  configurationType?: string | null;
  bedroomCount?: number | null;
  bathroomCount?: number | null;
  startingPrice?: number | null;
  maximumPrice?: number | null;
  currency?: string | null;
  availabilitySummary?: string | null;
};

type DevUnitSummary = {
  unitTitle: string;
  slug: { current: string };
  unitNumber?: string | null;
  availabilityStatus?: string | null;
  bedrooms?: number | null;
  bathrooms?: number | null;
  internalArea?: number | null;
  areaUnit?: string | null;
  price?: number | null;
  currency?: string | null;
};

type DevDetail = {
  developmentName: string;
  slug: { current: string };
  developmentReference?: string | null;
  developerName?: string | null;
  developmentType?: string | null;
  city?: string | null;
  region?: string | null;
  locality?: string | null;
  postcode?: string | null;
  fullAddress?: string | null;
  headline?: string | null;
  shortDescription?: string | null;
  fullDescription?: PortableBlock[] | null;
  developmentOverview?: PortableBlock[] | null;
  developerInformation?: PortableBlock[] | null;
  architecturalOverview?: PortableBlock[] | null;
  developmentStatus?: string | null;
  constructionStatus?: string | null;
  expectedCompletionDate?: string | null;
  actualCompletionDate?: string | null;
  amenities?: string[] | null;
  facilities?: string[] | null;
  transportConnections?: string[] | null;
  nearbyAmenities?: string[] | null;
  neighbourhoodHighlights?: string[] | null;
  heroImage?: unknown;
  mainImage?: unknown;
  gallery?: unknown[] | null;
  sitePlan?: unknown;
  startingPrice?: number | null;
  maximumPrice?: number | null;
  currency?: string | null;
  pricingDescription?: string | null;
  pricingLastUpdated?: string | null;
  rentalInformation?: string | null;
  rentalEstimateDisclaimer?: string | null;
  investmentOverview?: PortableBlock[] | null;
  investmentConsiderations?: string[] | null;
  seoTitle?: string | null;
  metaDescription?: string | null;
  configs?: DevConfigSummary[] | null;
  units?: DevUnitSummary[] | null;
};

const fmtGBP = (amount: number, currency?: string | null): string =>
  new Intl.NumberFormat('en-GB', { style: 'currency', currency: currency || 'GBP', maximumFractionDigits: 0 }).format(amount);

const fmtDate = (value?: string | null): string | null => {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
};

const joinMeta = (parts: Array<string | number | null | undefined>): string =>
  parts.filter((part) => part !== null && part !== undefined && part !== '').join(' · ');

const buildRows = (pairs: Array<[string, string | null | undefined]>): Array<{ k: string; v: string }> =>
  pairs
    .filter((pair): pair is [string, string] => typeof pair[1] === 'string' && pair[1] !== '')
    .map(([k, v]) => ({ k, v: v as string }));

const priceRange = (min?: number | null, max?: number | null, currency?: string | null): string | null => {
  if (typeof min === 'number' && typeof max === 'number') return `${fmtGBP(min, currency)} – ${fmtGBP(max, currency)}`;
  if (typeof min === 'number') return `From ${fmtGBP(min, currency)}`;
  if (typeof max === 'number') return `Up to ${fmtGBP(max, currency)}`;
  return null;
};

const countLabel = (n: number, singular: string, plural: string): string => `${n} ${n === 1 ? singular : plural}`;

function blockText(block: PortableBlock): string {
  if (!block || !Array.isArray(block.children)) return '';
  return block.children
    .map((child) => (child && typeof child.text === 'string' ? child.text : ''))
    .join('');
}

function buildJsonLd(dev: DevDetail, canonical: string) {
  const hasAddress = Boolean(dev.fullAddress || dev.postcode || dev.locality || dev.city || dev.region);
  const address = hasAddress
    ? {
        '@type': 'PostalAddress',
        ...(dev.fullAddress ? { streetAddress: dev.fullAddress } : {}),
        ...(dev.postcode ? { postalCode: dev.postcode } : {}),
        ...(dev.locality || dev.city ? { addressLocality: dev.locality || dev.city } : {}),
        ...(dev.region ? { addressRegion: dev.region } : {}),
        addressCountry: 'GB',
      }
    : null;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Organization', name: 'Murivest Group Ltd', url: SITE_URL, slogan: 'Principal Intelligence in Institutional Real Estate' },
      { '@type': 'WebPage', name: dev.developmentName, url: canonical },
      { '@type': 'RealEstateListing', name: dev.developmentName, url: canonical, ...(address ? { address } : {}) },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'United Kingdom', item: `${SITE_URL}/united-kingdom` },
        { '@type': 'ListItem', position: 3, name: 'Developments', item: `${SITE_URL}/united-kingdom/developments` },
        { '@type': 'ListItem', position: 4, name: dev.developmentName, item: canonical },
      ] },
    ],
  };
}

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

/* ─── PAGE-SPECIFIC COMPONENTS ────────────────────────────────── */

function PortableText({ blocks }: { blocks?: PortableBlock[] | null }) {
  if (!Array.isArray(blocks) || blocks.length === 0) return null;
  const nodes = blocks
    .map((block, index) => {
      const text = blockText(block);
      if (!text) return null;
      if (block.style === 'h2' || block.style === 'h3' || block.style === 'h4') {
        return <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`} key={index}>{text}</h3>;
      }
      if (block.style === 'blockquote') {
        return <p key={index} className="border-l-2 border-[#8B7355] pl-6 italic"><em>{text}</em></p>;
      }
      return <p key={index}>{text}</p>;
    })
    .filter(Boolean);
  if (nodes.length === 0) return null;
  return <div className={`${BODY} max-w-3xl space-y-6`}>{nodes}</div>;
}

function VerificationNote() {
  return (
    <div className="mt-14 max-w-2xl border-l-2 border-[#8B7355] bg-white p-8 lg:p-10">
      <p className="tnr text-[13px] leading-[1.9] text-[#5A5A5A]">
        Information on this page is presented from Murivest Group Ltd’s managed dataset and is shown as supplied by the owner or their representatives. Legal title, lease documentation, statutory compliance and condition are confirmed during due diligence. Figures shown are estimates, not formal valuations, and formal advice will be explicitly stated with its basis, purpose and limitations.
      </p>
    </div>
  );
}

const INLINE_LINK = 'text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]';

/* ─── METADATA ────────────────────────────────────────────────── */

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const doc = (await client.fetch(METADATA_QUERY, { slug })) as DevDetail | null;
  if (!doc) return { title: 'Development | Murivest United Kingdom' };
  const name = doc.developmentName;
  const title = doc.seoTitle ?? `${name} | Murivest United Kingdom`;
  const description = (
    doc.metaDescription
    ?? doc.headline
    ?? doc.shortDescription
    ?? `${name} — new-build development in ${doc.city ?? 'the United Kingdom'} from Murivest Group Ltd. Configurations, pricing, availability and completion status as published.`
  ).slice(0, 175);
  return {
    title,
    description,
    alternates: { canonical: `${SITE_URL}/united-kingdom/developments/${slug}` },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/united-kingdom/developments/${slug}`,
      type: 'website',
      siteName: 'Murivest United Kingdom',
    },
    twitter: { card: 'summary_large_image', title, description },
  };
}

/* ─── MAIN PAGE ───────────────────────────────────────────────── */

export default async function DevelopmentDetailPage({ params }: Params) {
  const { slug } = await params;
  const dev = (await client.fetch(DEVELOPMENT_QUERY, { slug })) as DevDetail | null;
  if (!dev) notFound();

  const canonical = `${SITE_URL}/united-kingdom/developments/${dev.slug.current}`;
  const configs = Array.isArray(dev.configs) ? dev.configs : [];
  const units = Array.isArray(dev.units) ? dev.units : [];
  const galleryImages = Array.isArray(dev.gallery) ? dev.gallery : [];
  const gallery = galleryImages.length > 0
    ? galleryImages
    : [dev.heroImage, dev.mainImage].filter(Boolean);
  const citySlug = dev.city ? dev.city.toLowerCase().replace(/\s+/g, '-') : null;
  const jsonLd = buildJsonLd(dev, canonical);

  const overviewRows = buildRows([
    ['Developer', dev.developerName],
    ['Location', joinMeta([dev.locality, dev.city, dev.region])],
    ['Development type', dev.developmentType],
    ['Status', dev.developmentStatus],
    ['Construction status', dev.constructionStatus],
    ['Expected completion', fmtDate(dev.expectedCompletionDate)],
    ['Actual completion', fmtDate(dev.actualCompletionDate)],
    ['Development reference', dev.developmentReference],
  ]);

  const locationRows = buildRows([
    ['City', dev.city],
    ['Region', dev.region],
    ['Locality', dev.locality],
    ['Postcode', dev.postcode],
    ['Full address', dev.fullAddress],
  ]);

  const pricingRows = buildRows([
    ['Starting price', typeof dev.startingPrice === 'number' ? fmtGBP(dev.startingPrice, dev.currency) : null],
    ['Maximum price', typeof dev.maximumPrice === 'number' ? fmtGBP(dev.maximumPrice, dev.currency) : null],
    ['Pricing description', dev.pricingDescription],
    ['Pricing last updated', fmtDate(dev.pricingLastUpdated)],
  ]);

  const amenities = Array.isArray(dev.amenities) ? dev.amenities : [];
  const facilities = Array.isArray(dev.facilities) ? dev.facilities : [];
  const transport = Array.isArray(dev.transportConnections) ? dev.transportConnections : [];
  const nearby = Array.isArray(dev.nearbyAmenities) ? dev.nearbyAmenities : [];
  const neighbourhood = Array.isArray(dev.neighbourhoodHighlights) ? dev.neighbourhoodHighlights : [];
  const considerations = Array.isArray(dev.investmentConsiderations) ? dev.investmentConsiderations : [];
  const hasAmenities = amenities.length > 0 || facilities.length > 0;
  const hasConnectivity = transport.length > 0 || nearby.length > 0;
  const hasGallery = gallery.length > 0 || Boolean(dev.sitePlan);
  const hasRental = Boolean(dev.rentalInformation) || PortableText({ blocks: dev.investmentOverview }) !== null || considerations.length > 0;
  const overviewProse = PortableText({ blocks: dev.developmentOverview })
    ?? (dev.shortDescription ? <div className={`${BODY} max-w-3xl`}><p>{dev.shortDescription}</p></div> : null);
  const sitePlanSrc = dev.sitePlan ? safeImageUrl(dev.sitePlan, `${dev.developmentName} site plan`) : null;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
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
                href="/united-kingdom/developments"
                className="transition-colors duration-300 hover:text-[#C9A87C]"
              >
                Developments
              </Link>
              <span aria-hidden="true" className="h-px w-5 bg-white/25" />
              <span className="text-white/80">{dev.developmentName}</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Master development</Eyebrow>
              <h1 className={H1}>{dev.developmentName}</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                {dev.developmentName} is published from Murivest Group Ltd’s managed dataset as a development of record. This master development page sets out the scheme as supplied — the developer of record, the location, the configurations released within the building and the units available inside them — together with the completion position as published.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                  Enquire about this development
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            I — DEVELOPMENT OVERVIEW
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Overview</Eyebrow>
              <h2 className={H2}>Development overview</h2>
            </div>
            <div className="mt-10">
              {overviewProse}
            </div>
            {overviewRows.length > 0 ? <KVTable className="mt-14" rows={overviewRows} /> : null}
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            II — FULL DESCRIPTION
        ═══════════════════════════════════════════════════════════ */}
        {Array.isArray(dev.fullDescription) && dev.fullDescription.length > 0 ? (
          <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
            <div className={`${SECTION_PAD} py-24 lg:py-36`}>
              <div className="max-w-2xl">
                <Eyebrow>The scheme</Eyebrow>
                <h2 className={H2}>Full description</h2>
              </div>
              <div className="mt-10">
                <PortableText blocks={dev.fullDescription} />
              </div>
            </div>
          </section>
        ) : null}

        {/* ═══════════════════════════════════════════════════════════
            III — DEVELOPER INFORMATION
        ═══════════════════════════════════════════════════════════ */}
        {(Array.isArray(dev.developerInformation) && dev.developerInformation.length > 0) || dev.developerName ? (
          <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
            <div className={`${SECTION_PAD} py-24 lg:py-36`}>
              <div className="max-w-2xl">
                <Eyebrow>Delivery</Eyebrow>
                <h2 className={H2}>Developer information</h2>
              </div>
              <div className="mt-10">
                {Array.isArray(dev.developerInformation) && dev.developerInformation.length > 0 ? (
                  <PortableText blocks={dev.developerInformation} />
                ) : (
                  <div className={`${BODY} max-w-3xl space-y-6`}>
                    <p>The developer of record for {dev.developmentName} is {dev.developerName}. Developer information is published on this page as supplied, and further detail is available through the enquiry route.</p>
                  </div>
                )}
              </div>
            </div>
          </section>
        ) : null}

        {/* ═══════════════════════════════════════════════════════════
            IV — LOCATION AND NEIGHBOURHOOD
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Setting</Eyebrow>
              <h2 className={H2}>Location and neighbourhood</h2>
              <p className={`${BODY} mt-6`}>
                The location fields below are shown exactly as the record supplies them. Where a neighbourhood highlight has been published, it is listed beneath them; no area commentary is added beyond the record. The surrounding area is described further on the {dev.city ? <Link href={citySlug ? `/united-kingdom/locations/${citySlug}` : '/united-kingdom/locations'} className={INLINE_LINK}>{dev.city} location page</Link> : <Link href="/united-kingdom/locations" className={INLINE_LINK}>location pages</Link>}.
              </p>
            </div>
            {locationRows.length > 0 ? <KVTable className="mt-14" rows={locationRows} /> : null}
            {neighbourhood.length > 0 ? (
              <div className="mt-16 border-t border-[#E5E2DC] pt-10">
                <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>Neighbourhood highlights</h3>
                <ul className="tnr mt-6 max-w-3xl space-y-3 text-[14px] leading-[1.9] text-[#5A5A5A]">
                  {neighbourhood.map((item, index) => (
                    <li key={index} className="flex gap-4">
                      <span className="mt-[0.85em] h-[1px] w-6 shrink-0 bg-[#C9A87C]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            V — ARCHITECTURAL AND DESIGN OVERVIEW
        ═══════════════════════════════════════════════════════════ */}
        {Array.isArray(dev.architecturalOverview) && dev.architecturalOverview.length > 0 ? (
          <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
            <div className={`${SECTION_PAD} py-24 lg:py-36`}>
              <div className="max-w-2xl">
                <Eyebrow>Design</Eyebrow>
                <h2 className={H2}>Architectural and design overview</h2>
              </div>
              <div className="mt-10">
                <PortableText blocks={dev.architecturalOverview} />
              </div>
            </div>
          </section>
        ) : null}

        {/* ═══════════════════════════════════════════════════════════
            VI — AMENITIES AND FACILITIES
        ═══════════════════════════════════════════════════════════ */}
        {hasAmenities ? (
          <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
            <div className={`${SECTION_PAD} py-24 lg:py-36`}>
              <div className="max-w-2xl">
                <Eyebrow>The building</Eyebrow>
                <h2 className={H2}>Amenities and facilities</h2>
              </div>
              {amenities.length > 0 ? (
                <div className="mt-10 border-t border-[#E5E2DC] pt-10">
                  <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>Amenities</h3>
                  <ul className="tnr mt-6 max-w-3xl space-y-3 text-[14px] leading-[1.9] text-[#5A5A5A]">
                    {amenities.map((item, index) => (
                      <li key={index} className="flex gap-4">
                        <span className="mt-[0.85em] h-[1px] w-6 shrink-0 bg-[#C9A87C]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {facilities.length > 0 ? (
                <div className="mt-10 border-t border-[#E5E2DC] pt-10">
                  <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>Facilities</h3>
                  <ul className="tnr mt-6 max-w-3xl space-y-3 text-[14px] leading-[1.9] text-[#5A5A5A]">
                    {facilities.map((item, index) => (
                      <li key={index} className="flex gap-4">
                        <span className="mt-[0.85em] h-[1px] w-6 shrink-0 bg-[#C9A87C]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </section>
        ) : null}

        {/* ═══════════════════════════════════════════════════════════
            VII — TRANSPORT, CONNECTIVITY AND NEARBY AMENITIES
        ═══════════════════════════════════════════════════════════ */}
        {hasConnectivity ? (
          <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
            <div className={`${SECTION_PAD} py-24 lg:py-36`}>
              <div className="max-w-2xl">
                <Eyebrow>Access</Eyebrow>
                <h2 className={H2}>Transport, connectivity and nearby amenities</h2>
              </div>
              {transport.length > 0 ? (
                <div className="mt-10 border-t border-[#E5E2DC] pt-10">
                  <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>Transport connections</h3>
                  <ul className="tnr mt-6 max-w-3xl space-y-3 text-[14px] leading-[1.9] text-[#5A5A5A]">
                    {transport.map((item, index) => (
                      <li key={index} className="flex gap-4">
                        <span className="mt-[0.85em] h-[1px] w-6 shrink-0 bg-[#C9A87C]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {nearby.length > 0 ? (
                <div className="mt-10 border-t border-[#E5E2DC] pt-10">
                  <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>Nearby amenities</h3>
                  <ul className="tnr mt-6 max-w-3xl space-y-3 text-[14px] leading-[1.9] text-[#5A5A5A]">
                    {nearby.map((item, index) => (
                      <li key={index} className="flex gap-4">
                        <span className="mt-[0.85em] h-[1px] w-6 shrink-0 bg-[#C9A87C]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </section>
        ) : null}

        {/* ═══════════════════════════════════════════════════════════
            SLOGAN BAND
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-20 lg:py-24`}>
            <blockquote className={`${SEASONS} max-w-3xl text-2xl italic leading-[1.4] text-[#2C2C2C] md:text-3xl`}>
              Principal Intelligence in Institutional Real Estate.
            </blockquote>
            <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            VIII — GALLERY AND SITE PLAN
        ═══════════════════════════════════════════════════════════ */}
        {hasGallery ? (
          <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
            <div className={`${SECTION_PAD} py-24 lg:py-36`}>
              <div className="max-w-2xl">
                <Eyebrow>Images</Eyebrow>
                <h2 className={H2}>Gallery and site plan</h2>
              </div>
              {gallery.length > 0 ? (
                <div className="mt-14 grid gap-8 border-t border-[#E5E2DC] pt-14 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
                  {gallery.map((image, index) => {
                    const src = safeImageUrl(image, `${dev.developmentName} — image ${index + 1}`);
                    return (
                      <figure className="aspect-[16/10] overflow-hidden border border-[#E5E2DC] bg-[#EAE7DF]" key={index}>
                        {src ? (
                          <img
                            src={src}
                            alt={`${dev.developmentName} — image ${index + 1}`}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        ) : null}
                      </figure>
                    );
                  })}
                </div>
              ) : null}
              {dev.sitePlan ? (
                <div className="mt-16 border-t border-[#E5E2DC] pt-10">
                  <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>Site plan</h3>
                  <p className={`${BODY} mt-5 max-w-3xl`}>
                    The site plan is reproduced as supplied. It is indicative of the published layout rather than a warranty of the finished arrangement, which is confirmed in the legal documentation.
                  </p>
                  <figure className="mt-8 aspect-[16/10] max-w-3xl overflow-hidden border border-[#E5E2DC] bg-white">
                    {sitePlanSrc ? (
                      <img
                        src={sitePlanSrc}
                        alt={`${dev.developmentName} site plan`}
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />
                    ) : null}
                  </figure>
                </div>
              ) : null}
            </div>
          </section>
        ) : null}

        {/* ═══════════════════════════════════════════════════════════
            IX — APARTMENT CONFIGURATIONS
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>For sale</Eyebrow>
              <h2 className={H2}>Apartment configurations</h2>
              <p className={`${BODY} mt-6`}>
                Apartment configurations released within {dev.developmentName} are listed below. Each configuration page sets out the sizes, published pricing, availability, tenure and, where supplied, indicative rental figures for that configuration, together with the individual units released within it.
              </p>
            </div>
            {configs.length > 0 ? (
              <div className="mt-14 grid gap-px border border-[#E5E2DC] bg-[#E5E2DC] sm:grid-cols-2 lg:grid-cols-3">
                {configs.map((config) => {
                  const href = `/united-kingdom/developments/${dev.slug.current}/${config.slug.current}`;
                  const beds = typeof config.bedroomCount === 'number' ? countLabel(config.bedroomCount, 'bedroom', 'bedrooms') : null;
                  const baths = typeof config.bathroomCount === 'number' ? countLabel(config.bathroomCount, 'bathroom', 'bathrooms') : null;
                  const price = priceRange(config.startingPrice, config.maximumPrice, config.currency);
                  return (
                    <CellCard
                      key={config.slug.current}
                      tag={config.configurationType ?? 'Configuration'}
                      title={config.title}
                      desc={joinMeta([beds, baths, price])}
                      href={href}
                    />
                  );
                })}
              </div>
            ) : (
              <EmptyNote />
            )}
            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>Floor plans</h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>Floor plans are published on the configuration pages where the record supplies them. Open a configuration above to view its plan, its area range and the units listed within it; no plan is reproduced on this page that the record does not supply.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            X — AVAILABLE INDIVIDUAL UNITS
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Units</Eyebrow>
              <h2 className={H2}>Available individual units</h2>
              <p className={`${BODY} mt-6`}>
                Where individual units have been released, they are listed below with their reference details as supplied. Each unit links to its own page, which records the unit’s floor, internal area, bedrooms, bathrooms, price and availability, and links back to this development.
              </p>
            </div>
            {units.length > 0 ? (
              <div className="mt-14">
                {units.map((unit, i) => (
                  <IndexRow
                    key={unit.slug.current}
                    n={i + 1}
                    title={unit.unitTitle}
                    desc={joinMeta([
                      unit.unitNumber,
                      typeof unit.bedrooms === 'number' ? countLabel(unit.bedrooms, 'bedroom', 'bedrooms') : null,
                      typeof unit.bathrooms === 'number' ? countLabel(unit.bathrooms, 'bathroom', 'bathrooms') : null,
                      typeof unit.internalArea === 'number' && unit.areaUnit ? `${unit.internalArea.toLocaleString('en-GB')} ${unit.areaUnit}` : null,
                      unit.availabilityStatus,
                      typeof unit.price === 'number' ? fmtGBP(unit.price, unit.currency) : null,
                    ]) || 'Unit details are published on the unit page.'}
                    href={`/united-kingdom/properties/${unit.slug.current}`}
                    last={i === units.length - 1}
                  />
                ))}
              </div>
            ) : (
              <EmptyNote />
            )}
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            XI — PRICING, TENURE AND CHARGES
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Commercials</Eyebrow>
              <h2 className={H2}>Pricing, tenure and charges</h2>
            </div>
            {pricingRows.length > 0 ? <KVTable className="mt-14" rows={pricingRows} /> : null}
            <div className={`${BODY} mt-14 max-w-3xl space-y-6`}>
              <p>Pricing on this page is shown as supplied by the developer and is subject to change as units are released or reserved. Tenure, service charge and ground rent arrangements are stated on each configuration page where the record supplies them, and they are confirmed during due diligence rather than assumed here. Land registration, leasehold law and transaction taxes differ across England, Wales, Scotland and Northern Ireland, so the jurisdiction governing this development is confirmed in the legal work for the acquisition.</p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            XII — RENTAL INFORMATION
        ═══════════════════════════════════════════════════════════ */}
        {hasRental ? (
          <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
            <div className={`${SECTION_PAD} py-24 lg:py-36`}>
              <div className="max-w-2xl">
                <Eyebrow>Rental and investment</Eyebrow>
                <h2 className={H2}>Rental information</h2>
              </div>
              <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
                {dev.rentalInformation ? <p>{dev.rentalInformation}</p> : null}
                <p>Rental figures on this page, where shown, are estimates of achievable rent rather than contracted rents. Gross figures do not establish a net return, and no rental performance is guaranteed; assumptions are visible in the record and are confirmed during due diligence.</p>
              </div>
              {dev.rentalEstimateDisclaimer ? (
                <div className="mt-10 max-w-2xl border-l-2 border-[#8B7355] bg-white p-8">
                  <p className="tnr text-[13px] leading-[1.9] text-[#5A5A5A]">{dev.rentalEstimateDisclaimer}</p>
                </div>
              ) : null}
              {PortableText({ blocks: dev.investmentOverview })}
              {considerations.length > 0 ? (
                <div className="mt-10 border-t border-[#E5E2DC] pt-10">
                  <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>Investment considerations</h3>
                  <ul className="tnr mt-6 max-w-3xl space-y-3 text-[14px] leading-[1.9] text-[#5A5A5A]">
                    {considerations.map((item, index) => (
                      <li key={index} className="flex gap-4">
                        <span className="mt-[0.85em] h-[1px] w-6 shrink-0 bg-[#C9A87C]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </section>
        ) : null}

        {/* ═══════════════════════════════════════════════════════════
            XIII — DEVELOPMENT ENQUIRIES (CTA band)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Enquiries</Eyebrow>
              <h2 className={H2}>Development enquiries</h2>
              <p className={`${BODY} mt-6`}>
                Enquiries about {dev.developmentName} — about a configuration, a specific unit or the scheme as a whole — are received through the <Link href="/united-kingdom/contact" className={INLINE_LINK}>contact page</Link> and answered against the current position rather than against the page. Where an enquiry becomes a formal engagement, Murivest Group Ltd completes KYC and AML verification first, and engagements are mandate-only. The <Link href="/united-kingdom/property-guides/buying-process" className={INLINE_LINK}>buying process guide</Link> describes the stages that follow, from reservation through exchange to completion.
              </p>
            </div>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link href="/united-kingdom/contact" className={BTN_PRIMARY}>
                Enquire about this development
              </Link>
            </div>
            <VerificationNote />
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            RELATED PAGES (numbered index)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Related</Eyebrow>
              <h2 className={H2}>Related pages</h2>
            </div>
            <div className="mt-14">
              {[
                { title: 'Developments', desc: 'The full schedule of developments published by the United Kingdom desk.', href: '/united-kingdom/developments' },
                { title: dev.city ?? 'Locations', desc: 'The surrounding city and its districts, described with links onward to availability.', href: citySlug ? `/united-kingdom/locations/${citySlug}` : '/united-kingdom/locations' },
                { title: 'Apartments for sale', desc: 'Apartment availability published across the locations the desk covers.', href: '/united-kingdom/apartments-for-sale' },
                { title: 'New-build apartments', desc: 'Buying new build: the process, warranties and considerations that differ from existing stock.', href: '/united-kingdom/buy/new-build-apartments' },
                { title: 'Buying process guide', desc: 'The stages of a United Kingdom property transaction, from enquiry to completion.', href: '/united-kingdom/property-guides/buying-process' },
              ].map((l, i) => (
                <IndexRow
                  key={`${l.href}-${i}`}
                  n={i + 1}
                  title={l.title}
                  desc={l.desc}
                  href={l.href}
                  last={i === 4}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════════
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
