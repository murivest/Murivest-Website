import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Jost } from '@/lib/fonts';
import { client } from '@/sanity/lib/client';
import { urlFor } from '@/sanity/lib/image';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400', '500', '600'], display: 'swap' });

const SITE_URL = 'https://murivest.com';

type Params = { params: Promise<{ slug: string }> };

export const revalidate = 300;

const SLUGS_QUERY = `*[_type == "ukProperty" && slug.current != null && (!(defined(publicationStatus)) || publicationStatus != "archived")]{ "slug": slug.current }`;

export async function generateStaticParams() {
  const slugs = await client.fetch<{ slug: string }[]>(SLUGS_QUERY);
  return (slugs ?? []).map(({ slug }) => ({ slug }));
}

// ── GROQ: full projection (agent now includes phone + email) ──
const LISTING_QUERY = `*[_type == "ukProperty" && slug.current == $slug && (!(defined(publicationStatus)) || publicationStatus != "archived")][0]{
  title, slug, subtitle, subtitleLong, location, city, region, postcode, locality, fullAddress,
  type, assetType, listingType, listingCategory, propertyUse, propertyCondition,
  status, price, "netYield": yield, sqft, mainImage, images, publicationDate,
  propertyReference, propertyName, coordinates, coordinatesNew,
  description, features, specifications, details,
  pricing, sizing, investment, investmentDetails, tenure,
  agent{ name, title, phone, email },
  floorPlan,
  seoTitle, metaDescription,
  "brochureUrl": brochure.asset->url,
  parentDevelopment->{ developmentName, slug, developmentStatus, city }
}`;

// ── Types ──
type UkListing = {
  title?: string | null;
  slug?: { current?: string | null } | null;
  subtitle?: string | null; subtitleLong?: string | null;
  location?: string | null; city?: string | null; region?: string | null; postcode?: string | null;
  locality?: string | null; fullAddress?: string | null;
  type?: string | null; assetType?: string | null; listingType?: string | null; listingCategory?: string | null;
  propertyUse?: string | null; propertyCondition?: string | null; status?: string | null;
  price?: string | null; netYield?: string | null; sqft?: string | null;
  mainImage?: unknown;
  images?: unknown[];
  publicationDate?: string | null;
  propertyReference?: string | null; propertyName?: string | null;
  coordinates?: { lat?: number; lng?: number } | null; coordinatesNew?: { lat?: number; lng?: number } | null;
  description?: string | null;
  features?: string[] | null; specifications?: string[] | null;
  details?: { label?: string | null; value?: string | null }[] | null;
  pricing?: { priceAmount?: number | null; currency?: string | null; priceQualifier?: string | null; pricePerSqFt?: number | null; rentalPrice?: number | null; rentalFrequency?: string | null } | null;
  sizing?: { internalArea?: number | null; grossArea?: number | null; netLettableArea?: number | null; areaUnit?: string | null; bedrooms?: number | null; bathrooms?: number | null; floor?: string | null; totalFloors?: number | null; parking?: number | null } | null;
  investment?: { monthlyIncome?: string | null; annualIncome?: string | null; appreciationRate?: string | null; totalROI?: string | null } | null;
  investmentDetails?: { annualRentalIncome?: number | null; monthlyRentalIncome?: number | null; netOperatingIncome?: number | null; grossYield?: number | null; netInitialYield?: number | null; occupancyRate?: number | null; tenantCount?: number | null; leaseExpiry?: string | null; wault?: number | null; tenantCovenant?: string | null; capitalExpenditure?: number | null; serviceCharge?: string | null; groundRent?: string | null; rentalEstimate?: string | null; rentalEstimateSource?: string | null; rentalEstimateDate?: string | null; rentalEstimateDisclaimer?: string | null; investmentCommentary?: string | null } | null;
  tenure?: string | null;
  agent?: { name?: string | null; title?: string | null; phone?: string | null; email?: string | null } | null;
  floorPlan?: unknown;
  brochureUrl?: string | null;
  parentDevelopment?: { developmentName?: string | null; slug?: { current?: string | null } | null; developmentStatus?: string | null; city?: string | null } | null;
  seoTitle?: string | null; metaDescription?: string | null;
};

// ── Label maps ──
const PRICE_QUALIFIERS: Record<string, string> = { asking: 'Asking price', 'guide-price': 'Guide price', 'starting-price': 'Starting price', poa: 'Price on application', 'offers-over': 'Offers over' };
const PROPERTY_USE_LABELS: Record<string, string> = { 'owner-occupier': 'Owner-occupier', investment: 'Investment', development: 'Development', mixed: 'Mixed' };
const PROPERTY_CONDITION_LABELS: Record<string, string> = { 'new-build': 'New build', refurbished: 'Refurbished', existing: 'Existing stock', 'shell-core': 'Shell and core' };
const LISTING_CATEGORY_LABELS: Record<string, string> = { commercial: 'Commercial', residential: 'Residential', investment: 'Investment', 'development-land': 'Development land', 'off-market': 'Off-market', auction: 'Auction' };

// ── Formatting helpers ──
function formatMoney(amount?: number | null, currency?: string | null): string | null {
  if (amount === null || amount === undefined || !Number.isFinite(amount)) return null;
  try {
    return new Intl.NumberFormat('en-GB', { style: 'currency', currency: currency && /^[A-Z]{3}$/.test(currency) ? currency : 'GBP', maximumFractionDigits: 0 }).format(amount);
  } catch {
    return null;
  }
}

function suffixMoney(money: string | null, suffix: string): string | null {
  return money ? `${money}${suffix}` : null;
}

function formatDate(value?: string | null): string | null {
  if (!value || typeof value !== 'string') return null;
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

function formatArea(area?: number | null, unit?: string | null): string | null {
  if (area === null || area === undefined || !Number.isFinite(area)) return null;
  return `${area.toLocaleString('en-GB')} ${unit || 'sq ft'}`;
}

function formatPercent(value?: number | null): string | null {
  if (value === null || value === undefined || !Number.isFinite(value)) return null;
  return `${value}%`;
}

function formatCoordinates(a?: { lat?: number; lng?: number } | null, b?: { lat?: number; lng?: number } | null): string | null {
  const c = a && typeof a.lat === 'number' && typeof a.lng === 'number' ? a : null;
  const chosen = c || (b && typeof b.lat === 'number' && typeof b.lng === 'number' ? b : null);
  if (!chosen) return null;
  return `${String(chosen.lat)}, ${String(chosen.lng)}`;
}

function listingTypeLabel(listingType?: string | null): string | null {
  if (listingType === 'for-sale') return 'For sale';
  if (listingType === 'for-lease') return 'To let';
  return null;
}

function labelled(value?: string | null, map?: Record<string, string>): string | null {
  if (!value || typeof value !== 'string') return null;
  return map ? (map[value] ?? value) : value;
}

function safeImageUrl(source: unknown, alt: string, height?: number): { src: string; alt: string } | null {
  if (!source) return null;
  try {
    const builder = urlFor(source).width(1400);
    const url = height ? builder.height(height).url() : builder.url();
    return url ? { src: url, alt } : null;
  } catch {
    return null;
  }
}

// Build a `tel:` href from a phone number, preserving any leading +.
function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}

// ── JSON-LD ──
function buildJsonLd(doc: UkListing, slug: string) {
  const pageUrl = `${SITE_URL}/united-kingdom/listings/${slug}`;
  const name = doc.title ?? 'Property record';
  const listing: Record<string, unknown> = { '@type': 'RealEstateListing', name, url: pageUrl };
  const locality = doc.location ?? doc.city ?? null;
  if (locality || doc.region) {
    const postal: Record<string, string> = { '@type': 'PostalAddress', addressCountry: 'GB' };
    if (locality) postal.addressLocality = locality;
    if (doc.region) postal.addressRegion = doc.region;
    listing.address = {
      '@type': 'Place',
      name: [doc.location, doc.city, doc.region].filter(Boolean).join(', '),
      address: postal,
    };
  }
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Organization', name: 'Murivest Group Ltd', url: SITE_URL, slogan: 'Principal Intelligence in Institutional Real Estate' },
      { '@type': 'WebPage', name, url: pageUrl },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'United Kingdom', item: `${SITE_URL}/united-kingdom` },
        { '@type': 'ListItem', position: 3, name: 'Listings', item: `${SITE_URL}/united-kingdom/listings` },
        { '@type': 'ListItem', position: 4, name, item: pageUrl },
      ] },
      listing,
    ],
  };
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const doc = (await client.fetch(LISTING_QUERY, { slug: slug })) as UkListing | null;
  if (!doc || !doc.title) return { title: 'Property | Murivest United Kingdom' };
  const title = doc.seoTitle ?? `${doc.title} | Murivest United Kingdom`;
  const description = (
    doc.metaDescription ??
    doc.subtitle ??
    `${doc.title} — ${doc.location ?? 'United Kingdom'}. Presented by Murivest Group Ltd, mandate-only commercial real estate services.`
  ).slice(0, 175);
  return {
    title,
    description,
    alternates: { canonical: `https://murivest.com/united-kingdom/listings/${slug}` },
    openGraph: {
      title,
      description,
      url: `https://murivest.com/united-kingdom/listings/${slug}`,
      type: 'website',
      siteName: 'Murivest United Kingdom',
    },
    twitter: { card: 'summary_large_image', title, description },
  };
}

/* ─── INLINE STYLES ───────────────────────────────────────────── */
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

const EXTRA_CSS = `
details > summary::-webkit-details-marker { display: none; }

/* ── Gallery slider ── */
.gallery-slider {
  scroll-behavior: smooth;
  scrollbar-width: thin;
  scrollbar-color: #C9A87C #EFEDE8;
}
.gallery-slider::-webkit-scrollbar { height: 6px; }
.gallery-slider::-webkit-scrollbar-thumb { background: #C9A87C; border-radius: 3px; }
.gallery-slider::-webkit-scrollbar-track { background: #EFEDE8; }

/* ── Lightbox: driven entirely by hidden radio inputs ── */
.lightbox-radio { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }
.lightbox-modal { display: none; position: fixed; inset: 0; z-index: 100; background: rgba(11, 61, 46, 0.97); align-items: center; justify-content: center; padding: 1rem; }
`;

/* ─── SHARED STYLES ───────────────────────────────────────────── */
const SECTION_PAD = 'mx-auto max-w-[1280px] px-5 md:px-8 lg:px-12';
const H2_SECTION = `seasons text-xl md:text-2xl text-[#2C2C2C] leading-tight tracking-[0.005em]`;
const FOCUS =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B7355] focus-visible:ring-offset-2';
const BTN_PRIMARY = `inline-flex items-center justify-center w-full px-5 py-3 bg-[#0B3D2E] text-[#F8F7F4] text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#8B7355] transition-colors duration-300 ${FOCUS}`;
const BTN_SECONDARY = `inline-flex items-center justify-center w-full px-5 py-3 border border-[#0B3D2E] text-[#0B3D2E] text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#F8F7F4] transition-colors duration-300 ${FOCUS}`;

/* ─── MAIN PAGE ───────────────────────────────────────────────── */

export default async function ListingDetailPage({ params }: Params) {
  const { slug } = await params;
  const doc = (await client.fetch(LISTING_QUERY, { slug: slug })) as UkListing | null;
  if (!doc || !doc.title) notFound();

  const title = doc.title;
  const inv = doc.investmentDetails ?? null;
  const pricing = doc.pricing ?? null;
  const sizing = doc.sizing ?? null;

  const listingLabel = listingTypeLabel(doc.listingType);
  const useLabel = labelled(doc.propertyUse, PROPERTY_USE_LABELS);
  const conditionLabel = labelled(doc.propertyCondition, PROPERTY_CONDITION_LABELS);
  const categoryLabel = labelled(doc.listingCategory, LISTING_CATEGORY_LABELS);
  const published = formatDate(doc.publicationDate);

  const priceQualifier = pricing?.priceQualifier ? (PRICE_QUALIFIERS[pricing.priceQualifier] ?? 'Recorded price') : null;
  const structuredPrice = formatMoney(pricing?.priceAmount, pricing?.currency);
  const pricePerSqFt = pricing?.pricePerSqFt != null ? suffixMoney(formatMoney(pricing.pricePerSqFt, pricing?.currency), '/sq ft') : null;
  const advertisedRent = pricing?.rentalPrice != null ? suffixMoney(formatMoney(pricing.rentalPrice, pricing?.currency), pricing?.rentalFrequency ? ` ${pricing.rentalFrequency}` : '') : null;

  const features = (Array.isArray(doc.features) ? doc.features : []).filter((f): f is string => typeof f === 'string' && f.trim().length > 0);
  const specifications = (Array.isArray(doc.specifications) ? doc.specifications : []).filter((f): f is string => typeof f === 'string' && f.trim().length > 0);
  const detailItems = (Array.isArray(doc.details) ? doc.details : []).filter(
    (d): d is { label: string; value: string } => Boolean(d) && typeof d?.label === 'string' && typeof d?.value === 'string',
  );

  const floorPlanImage = doc.floorPlan ? safeImageUrl(doc.floorPlan, `${title} — floor plan`) : null;

  // ── Gallery ──
  const gallery: { src: string; alt: string }[] = [];
  const mainImage = doc.mainImage ? safeImageUrl(doc.mainImage, `${title} — image 1`) : null;
  if (mainImage) gallery.push(mainImage);
  if (Array.isArray(doc.images)) {
    doc.images.forEach((img) => {
      const built = safeImageUrl(img, `${title} — image ${gallery.length + 1}`);
      if (built) gallery.push(built);
    });
  }

  // ── Per-gallery CSS: show modal-N when radio lb-N is checked ──
  const LIGHTBOX_CSS = gallery
    .map((_, i) => `#lb-${i}:checked ~ #modal-${i} { display: flex; }`)
    .join('\n');

  const dev = doc.parentDevelopment ?? null;
  const devSlug = dev?.slug?.current ?? null;
  const coordinatesRaw = doc.coordinates ?? doc.coordinatesNew ?? null;
  const hasMap = Boolean(
    coordinatesRaw && typeof coordinatesRaw.lat === 'number' && typeof coordinatesRaw.lng === 'number'
  );
  const coordinatesValue = formatCoordinates(doc.coordinates, doc.coordinatesNew);

  const jsonLd = buildJsonLd(doc, slug);
  const enquiryHref = `/united-kingdom/contact?property=${encodeURIComponent(slug)}&propertyName=${encodeURIComponent(title)}`;
  const mandateHref = `/united-kingdom/acquisition-mandate?property=${encodeURIComponent(slug)}`;

  // ── Address line ──
  const addressLine =
    [doc.fullAddress, doc.locality, doc.city, doc.postcode, doc.region]
      .filter((x): x is string => Boolean(x))
      .join(', ') || doc.location || null;

  // ── Hero quick facts ──
  const heroFacts = [
    { k: 'Price', v: structuredPrice || doc.price },
    {
      k: 'Size',
      v:
        formatArea(sizing?.grossArea, sizing?.areaUnit) ||
        formatArea(sizing?.internalArea, sizing?.areaUnit) ||
        formatArea(sizing?.netLettableArea, sizing?.areaUnit) ||
        doc.sqft,
    },
    { k: 'Cap Rate', v: formatPercent(inv?.netInitialYield ?? null) || doc.netYield },
    { k: 'Property Type', v: doc.type || doc.assetType },
    { k: 'Sale Type', v: listingLabel },
  ].filter((f) => f.v !== null && f.v !== undefined && f.v !== '');

  // ── Property Facts ──
  const propertyFacts: { label: string; value: string }[] = [];
  const pushFact = (label: string, value: string | number | null | undefined) => {
    if (value === null || value === undefined || value === '') return;
    propertyFacts.push({ label, value: String(value) });
  };

  pushFact('Sale Type', listingLabel);
  pushFact('Property Type', doc.type || doc.assetType);
  pushFact('Property Subtype', categoryLabel);
  pushFact('Property Use', useLabel);
  pushFact('Condition', conditionLabel);
  pushFact(
    'Building Size',
    formatArea(sizing?.grossArea, sizing?.areaUnit) ||
      formatArea(sizing?.internalArea, sizing?.areaUnit) ||
      formatArea(sizing?.netLettableArea, sizing?.areaUnit) ||
      doc.sqft
  );
  pushFact('Internal Area', formatArea(sizing?.internalArea, sizing?.areaUnit));
  pushFact('Gross Area', formatArea(sizing?.grossArea, sizing?.areaUnit));
  pushFact('Net Lettable', formatArea(sizing?.netLettableArea, sizing?.areaUnit));
  pushFact('No. Stories', sizing?.totalFloors);
  pushFact('Floor', sizing?.floor);
  pushFact('Parking Spaces', sizing?.parking);
  pushFact('Bedrooms', sizing?.bedrooms);
  pushFact('Bathrooms', sizing?.bathrooms);
  pushFact('Cap Rate', formatPercent(inv?.netInitialYield ?? null) || doc.netYield);
  pushFact('Gross Yield', formatPercent(inv?.grossYield ?? null));
  pushFact('Occupancy', formatPercent(inv?.occupancyRate ?? null));
  pushFact('Tenants', inv?.tenantCount);
  pushFact('WAULT', inv?.wault != null ? `${inv.wault} years` : null);
  pushFact('Lease Expiry', formatDate(inv?.leaseExpiry ?? null));
  pushFact('Tenant Covenant', inv?.tenantCovenant);
  pushFact('Price', structuredPrice || doc.price);
  pushFact('Price Qualifier', priceQualifier);
  pushFact('Price / Sq Ft', pricePerSqFt);
  pushFact('Advertised Rent', advertisedRent);
  pushFact('Annual Rental Income', formatMoney(inv?.annualRentalIncome ?? null));
  pushFact('Monthly Rental Income', formatMoney(inv?.monthlyRentalIncome ?? null));
  pushFact('Net Operating Income', formatMoney(inv?.netOperatingIncome ?? null));
  pushFact('Service Charge', inv?.serviceCharge);
  pushFact('Ground Rent', inv?.groundRent);
  pushFact('Capital Expenditure', formatMoney(inv?.capitalExpenditure ?? null));
  pushFact('Tenure', doc.tenure);
  pushFact('Property Reference', doc.propertyReference);
  pushFact('Property Name', doc.propertyName);
  pushFact('Published', published);
  pushFact('Status', doc.status);

  // ── Location rows ──
  const locationRows: { label: string; value: string }[] = [];
  const pushLoc = (label: string, value: string | null | undefined) => {
    if (!value) return;
    locationRows.push({ label, value });
  };
  pushLoc('Location', doc.location);
  pushLoc('Locality', doc.locality);
  pushLoc('City', doc.city);
  pushLoc('Region', doc.region);
  pushLoc('Postcode', doc.postcode);
  pushLoc('Full Address', doc.fullAddress);
  pushLoc('Coordinates', coordinatesValue);

  // ── Lease rows ──
  const leaseRows: { label: string; value: string }[] = [];
  detailItems.forEach((d) => leaseRows.push({ label: d.label, value: d.value }));
  if (inv?.serviceCharge) leaseRows.push({ label: 'Service Charge', value: inv.serviceCharge });
  if (inv?.groundRent) leaseRows.push({ label: 'Ground Rent', value: inv.groundRent });

  // ── Financial rows ──
  const financialRows: { label: string; value: string }[] = [];
  const pushFin = (label: string, value: string | number | null | undefined) => {
    if (value === null || value === undefined || value === '') return;
    financialRows.push({ label, value: String(value) });
  };
  pushFin('Gross Yield', formatPercent(inv?.grossYield ?? null));
  pushFin('Net Initial Yield', formatPercent(inv?.netInitialYield ?? null));
  pushFin('Net Yield (recorded)', doc.netYield ?? null);
  pushFin('Annual Rental Income', formatMoney(inv?.annualRentalIncome ?? null));
  pushFin('Monthly Rental Income', formatMoney(inv?.monthlyRentalIncome ?? null));
  pushFin('Net Operating Income', formatMoney(inv?.netOperatingIncome ?? null));
  pushFin('Occupancy Rate', formatPercent(inv?.occupancyRate ?? null));
  pushFin('Tenants', inv?.tenantCount);
  pushFin('Earliest Lease Expiry', formatDate(inv?.leaseExpiry ?? null));
  pushFin('WAULT', inv?.wault != null ? `${inv.wault} years` : null);
  pushFin('Tenant Covenant', inv?.tenantCovenant);
  pushFin('Capital Expenditure', formatMoney(inv?.capitalExpenditure ?? null));
  pushFin('Monthly Income (recorded)', doc.investment?.monthlyIncome ?? null);
  pushFin('Annual Income (recorded)', doc.investment?.annualIncome ?? null);
  pushFin('Appreciation Rate', doc.investment?.appreciationRate ?? null);
  pushFin('Total Return Target', doc.investment?.totalROI ?? null);

  const hasSizingFacts = propertyFacts.some((f) =>
    ['Building Size', 'Internal Area', 'Gross Area', 'Net Lettable', 'No. Stories', 'Floor', 'Parking Spaces', 'Bedrooms', 'Bathrooms'].includes(f.label)
  );
  const hasRentalInformation = Boolean(
    inv?.rentalEstimate || inv?.rentalEstimateSource || inv?.rentalEstimateDate || inv?.rentalEstimateDisclaimer
  );
  const hasFinancialAnalysis = financialRows.length > 0;
  const hasLeaseDetails = leaseRows.length > 0;
  const hasPricing = Boolean(doc.price || structuredPrice || priceQualifier || pricePerSqFt || advertisedRent);

  const agentFirst = doc.agent?.name ? doc.agent.name.split(' ')[0] : null;
  const hasPhone = Boolean(doc.agent?.phone);
  const hasEmail = Boolean(doc.agent?.email);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <style dangerouslySetInnerHTML={{ __html: FONT_CSS }} />
      <style dangerouslySetInnerHTML={{ __html: EXTRA_CSS }} />
      {LIGHTBOX_CSS ? <style dangerouslySetInnerHTML={{ __html: LIGHTBOX_CSS }} /> : null}

      <main className={`${jost.className} bg-white text-[#2C2C2C] antialiased selection:bg-[#8B7355]/20`}>
        {/* ═════════════════════════════════════════════════════════
            HEADER
        ═════════════════════════════════════════════════════════ */}
        <header className="border-b border-[#E5E2DC] bg-white">
          <div className={`${SECTION_PAD} py-5 lg:py-7`}>
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#8B7355]"
            >
              <Link href="/united-kingdom" className="hover:text-[#2C2C2C] transition-colors">
                United Kingdom
              </Link>
              <span className="text-[#C9A87C]">/</span>
              <Link href="/united-kingdom/listings" className="hover:text-[#2C2C2C] transition-colors">
                Listings
              </Link>
              <span className="text-[#C9A87C]">/</span>
              <span className="text-[#2C2C2C] normal-case tracking-normal">{title}</span>
            </nav>

            <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  {doc.status ? (
                    <span className="inline-flex items-center bg-[#0B3D2E] px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-white">
                      {doc.status}
                    </span>
                  ) : null}
                  {listingLabel ? (
                    <span className="inline-flex items-center border border-[#8B7355] px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-[#8B7355]">
                      {listingLabel}
                    </span>
                  ) : null}
                  {doc.type ? (
                    <span className="inline-flex items-center border border-[#E5E2DC] px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-[#5A5A5A]">
                      {doc.type}
                    </span>
                  ) : null}
                </div>
                <h1 className="mt-3 text-[1.75rem] leading-[1.15] tracking-[0.005em] text-[#2C2C2C] md:text-[2.25rem] lg:text-[2.5rem] seasons">
                  {title}
                </h1>
                {addressLine ? (
                  <p className="mt-2 text-[13.5px] leading-[1.6] text-[#5A5A5A]">{addressLine}</p>
                ) : null}
                {doc.subtitle ? (
                  <p className="mt-3 max-w-3xl text-[14px] leading-[1.7] text-[#5A5A5A] tnr">
                    {doc.subtitle}
                  </p>
                ) : null}
              </div>

              {(structuredPrice || doc.price) ? (
                <div className="shrink-0 lg:text-right">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-[#8B7355]">
                    {priceQualifier ?? 'Price'}
                  </p>
                  <p className="mt-1 text-[1.5rem] leading-tight font-medium text-[#2C2C2C] md:text-[1.75rem]">
                    {structuredPrice || doc.price}
                  </p>
                  {pricePerSqFt ? (
                    <p className="mt-1 text-[12px] text-[#5A5A5A]">{pricePerSqFt}</p>
                  ) : null}
                </div>
              ) : null}
            </div>

            {heroFacts.length > 0 ? (
              <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[#E5E2DC] pt-5 sm:grid-cols-3 lg:grid-cols-5">
                {heroFacts.map((fact) => (
                  <div key={fact.k} className="min-w-0">
                    <p className="text-[9.5px] uppercase tracking-[0.2em] text-[#8B7355]">{fact.k}</p>
                    <p className="mt-1 break-words text-[13.5px] font-medium leading-[1.4] text-[#2C2C2C]">
                      {fact.v}
                    </p>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </header>

        {/* ═════════════════════════════════════════════════════════
            BODY — main + sticky sidebar
        ═════════════════════════════════════════════════════════ */}
        <div className={`${SECTION_PAD} py-8 lg:py-10`}>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start lg:gap-12">
            {/* ─── LEFT COLUMN ─── */}
            <div className="min-w-0 space-y-10 lg:space-y-12">
              {/* ── GALLERY SLIDER + LIGHTBOX ── */}
              {gallery.length > 0 ? (
                <div className="gallery-wrapper relative">
                  {/* Hidden radios — must come BEFORE the modals for sibling selectors */}
                  <input
                    type="radio"
                    name="listing-lightbox"
                    id="lb-closed"
                    defaultChecked
                    className="lightbox-radio"
                    aria-hidden="true"
                    tabIndex={-1}
                  />
                  {gallery.map((_, i) => (
                    <input
                      key={`r-${i}`}
                      type="radio"
                      name="listing-lightbox"
                      id={`lb-${i}`}
                      className="lightbox-radio"
                      aria-hidden="true"
                      tabIndex={-1}
                    />
                  ))}

                  {/* Slider */}
                  <div className="gallery-slider flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3">
                    {gallery.map((img, i) => (
                      <label
                        key={`sl-${i}`}
                        htmlFor={`lb-${i}`}
                        className="block w-full shrink-0 cursor-zoom-in snap-center"
                      >
                        <div className="aspect-[16/9] overflow-hidden border border-[#E5E2DC] bg-[#EAE7DF]">
                          <img
                            src={img.src}
                            alt={img.alt}
                            loading={i === 0 ? 'eager' : 'lazy'}
                            className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                          />
                        </div>
                      </label>
                    ))}
                  </div>

                  {/* Thumbnails (also open lightbox) */}
                  {gallery.length > 1 ? (
                    <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                      {gallery.map((img, i) => (
                        <label
                          key={`th-${i}`}
                          htmlFor={`lb-${i}`}
                          className="block h-16 w-20 shrink-0 cursor-pointer overflow-hidden border border-[#E5E2DC] bg-[#EAE7DF] opacity-70 transition-opacity hover:opacity-100"
                          title={`View image ${i + 1}`}
                        >
                          <img
                            src={img.src}
                            alt={`View image ${i + 1}`}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        </label>
                      ))}
                    </div>
                  ) : null}

                  {/* Lightbox modals — siblings of the radios */}
                  {gallery.map((img, i) => (
                    <div key={`mod-${i}`} id={`modal-${i}`} className="lightbox-modal">
                      {/* Backdrop closes the modal */}
                      <label htmlFor="lb-closed" className="absolute inset-0 cursor-zoom-out" aria-label="Close lightbox" />

                      {/* Prev / Next */}
                      {i > 0 ? (
                        <label
                          htmlFor={`lb-${i - 1}`}
                          className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center bg-white/10 text-xl text-white transition-colors hover:bg-white/20 md:left-6 md:h-12 md:w-12"
                          aria-label="Previous image"
                        >
                          ‹
                        </label>
                      ) : null}
                      {i < gallery.length - 1 ? (
                        <label
                          htmlFor={`lb-${i + 1}`}
                          className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center bg-white/10 text-xl text-white transition-colors hover:bg-white/20 md:right-6 md:h-12 md:w-12"
                          aria-label="Next image"
                        >
                          ›
                        </label>
                      ) : null}

                      {/* Image */}
                      <figure className="relative z-10 flex max-h-[90vh] max-w-[92vw] flex-col items-center">
                        <img
                          src={img.src}
                          alt={img.alt}
                          className="max-h-[82vh] max-w-full object-contain"
                        />
                        <figcaption className="mt-3 text-center text-[11px] uppercase tracking-[0.25em] text-white/60">
                          {i + 1} / {gallery.length}
                        </figcaption>
                      </figure>

                      {/* Close */}
                      <label
                        htmlFor="lb-closed"
                        className="absolute right-3 top-3 z-20 flex h-10 w-10 cursor-pointer items-center justify-center bg-white/10 text-2xl text-white transition-colors hover:bg-white/20 md:right-6 md:top-6"
                        aria-label="Close lightbox"
                      >
                        ×
                      </label>
                    </div>
                  ))}
                </div>
              ) : null}

              {/* ── Investment Highlights ── */}
              {features.length > 0 ? (
                <section className="border-b border-[#E5E2DC] pb-10">
                  <h2 className={H2_SECTION}>Investment Highlights</h2>
                  <ul className="mt-4 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                    {features.map((item, i) => (
                      <li key={`f-${i}`} className="flex items-start gap-2.5 text-[13.5px] leading-[1.6] text-[#2C2C2C]">
                        <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B7355]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}

              {/* ── Property Facts ── */}
              {propertyFacts.length > 0 ? (
                <section className="border-b border-[#E5E2DC] pb-10">
                  <h2 className={H2_SECTION}>Property Facts</h2>
                  <dl className="mt-4 grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
                    {propertyFacts.map((f) => (
                      <div
                        key={f.label}
                        className="flex items-baseline justify-between gap-3 border-b border-[#EFEDE8] py-2.5"
                      >
                        <dt className="shrink-0 text-[11px] uppercase tracking-[0.1em] text-[#8B7355]">
                          {f.label}
                        </dt>
                        <dd className="text-right text-[13px] font-medium leading-[1.4] text-[#2C2C2C]">
                          {f.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </section>
              ) : null}

              {/* ── Description ── */}
              {(doc.description || doc.subtitleLong) ? (
                <section className="border-b border-[#E5E2DC] pb-10">
                  <h2 className={H2_SECTION}>Description</h2>
                  <div className="mt-4 space-y-4 text-[14px] leading-[1.85] text-[#5A5A5A] tnr">
                    {doc.description ? <p className="whitespace-pre-line">{doc.description}</p> : null}
                    {doc.subtitleLong ? <p className="whitespace-pre-line">{doc.subtitleLong}</p> : null}
                  </div>
                </section>
              ) : null}

              {/* ── Amenities & Specifications ── */}
              {specifications.length > 0 ? (
                <section className="border-b border-[#E5E2DC] pb-10">
                  <h2 className={H2_SECTION}>Amenities &amp; Specifications</h2>
                  <ul className="mt-4 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                    {specifications.map((item, i) => (
                      <li key={`s-${i}`} className="flex items-start gap-2.5 text-[13.5px] leading-[1.6] text-[#2C2C2C]">
                        <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B7355]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}

              {/* ── Size & Configuration (floor plan) ── */}
              {(hasSizingFacts || floorPlanImage) ? (
                <section className="border-b border-[#E5E2DC] pb-10">
                  <h2 className={H2_SECTION}>Size &amp; Configuration</h2>
                  {floorPlanImage ? (
                    <figure className="mt-4 border border-[#E5E2DC] bg-[#EAE7DF]">
                      <img
                        src={floorPlanImage.src}
                        alt={floorPlanImage.alt}
                        loading="lazy"
                        className="w-full object-cover"
                      />
                      <figcaption className="border-t border-[#E5E2DC] bg-white px-4 py-3 text-[12px] leading-[1.7] text-[#5A5A5A] tnr">
                        Floor plan as supplied with the record. Dimensions confirmed during inspection.
                      </figcaption>
                    </figure>
                  ) : null}
                </section>
              ) : null}

              {/* ── Price & Pricing Qualifier ── */}
              {hasPricing ? (
                <section className="border-b border-[#E5E2DC] pb-10">
                  <h2 className={H2_SECTION}>Price &amp; Pricing Qualifier</h2>
                  <dl className="mt-4 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                    {[
                      { label: 'Price', value: structuredPrice || doc.price },
                      { label: 'Qualifier', value: priceQualifier },
                      { label: 'Price / Sq Ft', value: pricePerSqFt },
                      { label: 'Advertised Rent', value: advertisedRent },
                    ]
                      .filter((r) => r.value)
                      .map((r) => (
                        <div
                          key={r.label}
                          className="flex items-baseline justify-between gap-3 border-b border-[#EFEDE8] py-2.5"
                        >
                          <dt className="text-[11px] uppercase tracking-[0.1em] text-[#8B7355]">{r.label}</dt>
                          <dd className="text-right text-[13px] font-medium text-[#2C2C2C]">{r.value}</dd>
                        </div>
                      ))}
                  </dl>
                  <p className="mt-5 border-l-2 border-[#8B7355] bg-[#F8F7F4] px-4 py-3 text-[12px] leading-[1.75] text-[#5A5A5A] tnr">
                    Price information is recorded, not a valuation or offer. Buyer must confirm current price, seller authority, structure and conditions through the agreed transaction process.
                  </p>
                </section>
              ) : null}

              {/* ── Lease & Service Charge ── */}
              {hasLeaseDetails ? (
                <section className="border-b border-[#E5E2DC] pb-10">
                  <h2 className={H2_SECTION}>Lease &amp; Service Charge Details</h2>
                  <dl className="mt-4 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                    {leaseRows.map((r) => (
                      <div
                        key={r.label}
                        className="flex items-baseline justify-between gap-3 border-b border-[#EFEDE8] py-2.5"
                      >
                        <dt className="text-[11px] uppercase tracking-[0.1em] text-[#8B7355]">{r.label}</dt>
                        <dd className="text-right text-[13px] font-medium text-[#2C2C2C]">{r.value}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              ) : null}

              {/* ── Rental Information ── */}
              {hasRentalInformation ? (
                <section className="border-b border-[#E5E2DC] pb-10">
                  <h2 className={H2_SECTION}>Rental Information — Estimate</h2>
                  <dl className="mt-4 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                    {[
                      { label: 'Rental Estimate', value: inv?.rentalEstimate },
                      { label: 'Estimate Source', value: inv?.rentalEstimateSource },
                      { label: 'Estimate Date', value: formatDate(inv?.rentalEstimateDate ?? null) },
                    ]
                      .filter((r) => r.value)
                      .map((r) => (
                        <div
                          key={r.label}
                          className="flex items-baseline justify-between gap-3 border-b border-[#EFEDE8] py-2.5"
                        >
                          <dt className="text-[11px] uppercase tracking-[0.1em] text-[#8B7355]">{r.label}</dt>
                          <dd className="text-right text-[13px] font-medium text-[#2C2C2C]">{r.value}</dd>
                        </div>
                      ))}
                  </dl>
                  {inv?.rentalEstimateDisclaimer ? (
                    <p className="mt-5 border-l-2 border-[#8B7355] bg-[#F8F7F4] px-4 py-3 text-[12px] leading-[1.75] text-[#5A5A5A] tnr">
                      {inv.rentalEstimateDisclaimer}
                    </p>
                  ) : null}
                </section>
              ) : null}

              {/* ── Illustrative Financial Analysis ── */}
              {hasFinancialAnalysis ? (
                <section className="border-b border-[#E5E2DC] pb-10">
                  <h2 className={H2_SECTION}>Illustrative Financial Analysis</h2>
                  {inv?.investmentCommentary ? (
                    <p className="mt-4 text-[13.5px] leading-[1.8] text-[#5A5A5A] tnr">
                      {inv.investmentCommentary}
                    </p>
                  ) : null}
                  <dl className="mt-4 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                    {financialRows.map((r) => (
                      <div
                        key={r.label}
                        className="flex items-baseline justify-between gap-3 border-b border-[#EFEDE8] py-2.5"
                      >
                        <dt className="text-[11px] uppercase tracking-[0.1em] text-[#8B7355]">{r.label}</dt>
                        <dd className="text-right text-[13px] font-medium text-[#2C2C2C]">{r.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-5 border-l-2 border-[#8B7355] bg-[#F8F7F4] px-4 py-3 text-[12px] leading-[1.75] text-[#5A5A5A] tnr">
                    Figures are illustrative and not a completed underwriting model. Reconcile contracted rent to leases and rent receipts, and calculate returns using an explicitly stated methodology. Gross figures do not establish a net return.
                  </p>
                </section>
              ) : null}

              {/* ── Location + Map ── */}
              {(locationRows.length > 0 || hasMap) ? (
                <section className="border-b border-[#E5E2DC] pb-10">
                  <h2 className={H2_SECTION}>Location</h2>
                  {locationRows.length > 0 ? (
                    <dl className="mt-4 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                      {locationRows.map((r) => (
                        <div
                          key={r.label}
                          className="flex items-baseline justify-between gap-3 border-b border-[#EFEDE8] py-2.5"
                        >
                          <dt className="text-[11px] uppercase tracking-[0.1em] text-[#8B7355]">{r.label}</dt>
                          <dd className="text-right text-[13px] font-medium text-[#2C2C2C]">{r.value}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}
                  {hasMap && coordinatesRaw ? (
                    <div className="mt-6 aspect-[16/9] overflow-hidden border border-[#E5E2DC] bg-[#EAE7DF]">
                      <iframe
                        title={`${title} — location map`}
                        src={`https://www.google.com/maps?q=${coordinatesRaw.lat},${coordinatesRaw.lng}&z=14&output=embed`}
                        className="h-full w-full border-0"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                      />
                    </div>
                  ) : null}
                </section>
              ) : null}

              {/* ── Parent Development ── */}
              {dev && devSlug && dev.developmentName ? (
                <section className="border-b border-[#E5E2DC] pb-10">
                  <h2 className={H2_SECTION}>Scheme Context</h2>
                  <p className="mt-4 text-[13.5px] leading-[1.8] text-[#5A5A5A] tnr">
                    This property is part of <strong className="text-[#2C2C2C]">{dev.developmentName}</strong>
                    {dev.city ? ` in ${dev.city}` : ''}
                    {dev.developmentStatus ? ` (${dev.developmentStatus})` : ''}. View the parent development for
                    scheme-level information.
                  </p>
                  <Link
                    href={`/united-kingdom/developments/${devSlug}`}
                    className="mt-3 inline-block text-[12px] uppercase tracking-[0.2em] text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 hover:text-[#2C2C2C]"
                  >
                    View the parent development →
                  </Link>
                </section>
              ) : null}

              {/* ── Additional Photos ── */}
              {gallery.length > 1 ? (
                <section className="pb-4">
                  <h2 className={H2_SECTION}>Additional Photos</h2>
                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {gallery.slice(1).map((img, i) => (
                      <label
                        key={i}
                        htmlFor={`lb-${i + 1}`}
                        className="block aspect-[4/3] cursor-zoom-in overflow-hidden border border-[#E5E2DC] bg-[#EAE7DF]"
                      >
                        <img
                          src={img.src}
                          alt={img.alt}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                        />
                      </label>
                    ))}
                  </div>
                </section>
              ) : null}
            </div>

            {/* ─── RIGHT COLUMN (STICKY SIDEBAR) ─── */}
            <aside className="lg:sticky lg:top-6 lg:self-start">
              {/* Contact card */}
              <div className="border border-[#E5E2DC] bg-white p-5 lg:p-6">
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#8B7355]">
                  Contact Broker
                </p>

                {doc.agent && (doc.agent.name || doc.agent.title) ? (
                  <div className="mt-3 flex items-start gap-3">
                    <div
                      aria-hidden="true"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0B3D2E] text-[14px] font-medium text-[#F8F7F4]"
                    >
                      {(doc.agent.name || 'M').slice(0, 1).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      {doc.agent.name ? (
                        <p className="truncate text-[15px] font-medium leading-tight text-[#2C2C2C]">
                          {doc.agent.name}
                        </p>
                      ) : null}
                      {doc.agent.title ? (
                        <p className="mt-0.5 text-[12px] leading-[1.5] text-[#5A5A5A]">
                          {doc.agent.title}
                        </p>
                      ) : null}
                      <p className="mt-1 text-[11px] uppercase tracking-[0.15em] text-[#8B7355]">
                        Murivest Group Ltd
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="mt-3 text-[13px] leading-[1.7] text-[#5A5A5A] tnr">
                    A Murivest adviser will respond to your enquiry about this property.
                  </p>
                )}

                {/* Contact methods — phone + email as text links */}
                {(hasPhone || hasEmail) ? (
                  <dl className="mt-4 space-y-2 border-y border-[#EFEDE8] py-3 text-[12.5px]">
                    {hasPhone ? (
                      <div className="flex items-baseline justify-between gap-2">
                        <dt className="text-[10px] uppercase tracking-[0.15em] text-[#8B7355]">Phone</dt>
                        <dd className="text-right">
                          <a href={telHref(doc.agent!.phone!)} className="font-medium text-[#2C2C2C] hover:text-[#8B7355]">
                            {doc.agent!.phone}
                          </a>
                        </dd>
                      </div>
                    ) : null}
                    {hasEmail ? (
                      <div className="flex items-baseline justify-between gap-2">
                        <dt className="text-[10px] uppercase tracking-[0.15em] text-[#8B7355]">Email</dt>
                        <dd className="text-right">
                          <a href={`mailto:${doc.agent!.email}`} className="break-all font-medium text-[#2C2C2C] hover:text-[#8B7355]">
                            {doc.agent!.email}
                          </a>
                        </dd>
                      </div>
                    ) : null}
                  </dl>
                ) : null}

                {/* CTA buttons — Call/Email take priority when data present */}
                <div className="mt-4 space-y-2.5">
                  {hasPhone ? (
                    <a href={telHref(doc.agent!.phone!)} className={BTN_PRIMARY}>
                      Call {agentFirst ?? 'the Broker'}
                    </a>
                  ) : null}
                  {hasEmail ? (
                    <a href={`mailto:${doc.agent!.email}`} className={BTN_SECONDARY}>
                      Email Broker
                    </a>
                  ) : null}
                  {!hasPhone && !hasEmail ? (
                    <Link href={enquiryHref} className={BTN_PRIMARY}>
                      Contact Broker
                    </Link>
                  ) : null}
                  <Link href={enquiryHref} className={BTN_SECONDARY}>
                    Request Property Brief
                  </Link>
                  {doc.brochureUrl ? (
                    <a
                      href={doc.brochureUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block pt-1 text-center text-[12px] leading-[1.6] text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 hover:text-[#2C2C2C]"
                    >
                      Download Brochure (PDF)
                    </a>
                  ) : null}
                </div>

                <p className="mt-4 border-t border-[#EFEDE8] pt-3 text-[11px] leading-[1.65] text-[#8B7355] tnr">
                  Contact details are shown as recorded and do not, by themselves, establish that the
                  named party is the seller, has authority to transact, or is acting for Murivest.
                </p>
              </div>

              {/* Quick summary */}
              {heroFacts.length > 0 ? (
                <div className="mt-4 border border-[#E5E2DC] bg-[#F8F7F4] p-5 lg:p-6">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-[#8B7355]">
                    Property Summary
                  </p>
                  <dl className="mt-3 space-y-2">
                    {heroFacts.map((f) => (
                      <div key={f.k} className="flex items-baseline justify-between gap-3 text-[13px]">
                        <dt className="text-[#5A5A5A]">{f.k}</dt>
                        <dd className="text-right font-medium text-[#2C2C2C]">{f.v}</dd>
                      </div>
                    ))}
                    {doc.propertyReference ? (
                      <div className="flex items-baseline justify-between gap-3 border-t border-[#E5E2DC] pt-2 text-[13px]">
                        <dt className="text-[#5A5A5A]">Reference</dt>
                        <dd className="text-right font-medium text-[#2C2C2C]">{doc.propertyReference}</dd>
                      </div>
                    ) : null}
                  </dl>
                </div>
              ) : null}

              {/* Data room hint */}
              {hasFinancialAnalysis ? (
                <div className="mt-4 border border-[#E5E2DC] bg-white p-5 lg:p-6">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-[#8B7355]">
                    Detailed financials
                  </p>
                  <p className="mt-2 text-[12.5px] leading-[1.7] text-[#5A5A5A] tnr">
                    Full financial detail, rent roll and due diligence materials are released to
                    qualified buyers on request, subject to a confidentiality undertaking.
                  </p>
                  <Link
                    href={enquiryHref}
                    className="mt-3 inline-block text-[12px] uppercase tracking-[0.2em] text-[#0B3D2E] underline decoration-[#C9A87C]/60 underline-offset-4 hover:text-[#8B7355]"
                  >
                    Request access →
                  </Link>
                </div>
              ) : null}
            </aside>
          </div>
        </div>

        {/* ═════════════════════════════════════════════════════════
            DISCLAIMER FOOTER
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-10 lg:py-12`}>
            <p className="text-[13px] italic text-white/70 seasons">
              Principal Intelligence in Institutional Real Estate.
            </p>
            <p className="mt-4 max-w-4xl text-[12px] leading-[1.85] text-white/55 tnr">
              <strong className="text-white/80">Murivest Group Ltd</strong> provides commercial
              real estate advisory and related services. This property record is for preliminary
              information only. It is not an offer, valuation, investment recommendation, legal
              opinion, tax opinion or guarantee of availability or performance. Information is
              drawn from the record available at the time of publication and may not have been
              independently verified. Legal title, lease documentation, statutory compliance,
              condition, availability and financial assumptions must be independently checked by
              the buyer and its advisers. Figures are not formal valuations unless expressly
              identified as such. Any agency, representation, exclusivity, advisory scope and fee
              arrangement must be established by a separate written agreement.
            </p>
            <p className="mt-4 text-[10px] uppercase tracking-[0.3em] text-white/35">
              Confidential enquiry · Written scope of engagement · Independent due diligence · Not legal, tax, valuation or investment advice
            </p>
            <p className="mt-2 text-[10px] uppercase tracking-[0.3em] text-white/35">
              © {new Date().getFullYear()} Murivest Group Ltd. All rights reserved.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}