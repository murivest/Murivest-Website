import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Jost } from '@/lib/fonts';
import { client } from '@/sanity/lib/client';
import { urlFor } from '@/sanity/lib/image';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';

export const revalidate = 300;

const SLUGS_QUERY = `*[_type in ["ukProperty", "ukApartmentUnit"] && slug.current != null && (!(defined(publicationStatus)) || publicationStatus != "archived")]{ "slug": slug.current }`;

export async function generateStaticParams() {
  const slugs = await client.fetch<{ slug: string }[]>(SLUGS_QUERY);
  return (slugs ?? []).map(({ slug }) => ({ slug }));
}

type Params = { params: Promise<{ slug: string }> };

const UNIT_QUERY = `*[_type == "ukApartmentUnit" && slug.current == $slug && publicationStatus != "archived"][0]{ unitTitle, unitReference, slug, unitNumber, floor, bedrooms, bathrooms, internalArea, areaUnit, price, currency, availabilityStatus, tenure, serviceCharge, groundRent, floorPlan, images, description, rentalEstimate, parentDevelopment->{ developmentName, slug, city }, apartmentConfiguration->{ title, slug } }`;

const PROPERTY_QUERY = `*[_type == "ukProperty" && slug.current == $slug && (!(defined(publicationStatus)) || publicationStatus != "archived")][0]{ title, slug, subtitle, location, city, region, locality, postcode, fullAddress, type, assetType, listingType, propertyCondition, propertyReference, status, price, "netYield": yield, sqft, mainImage, images, description, descriptionLong, features, specifications, details, tenure, sizing, pricing, investment, investmentDetails, floorPlan, publicationDate, seoTitle, metaDescription, parentDevelopment->{ developmentName, slug } }`;

type PortableChild = { text?: string };
type PortableBlock = { style?: string; children?: PortableChild[] };

type UnitDoc = {
  unitTitle: string;
  unitReference?: string | null;
  slug: { current: string };
  unitNumber?: string | null;
  floor?: string | null;
  bedrooms?: number | null;
  bathrooms?: number | null;
  internalArea?: number | null;
  areaUnit?: string | null;
  price?: number | null;
  currency?: string | null;
  availabilityStatus?: string | null;
  tenure?: string | null;
  serviceCharge?: string | null;
  groundRent?: string | null;
  floorPlan?: unknown;
  images?: unknown[] | null;
  description?: PortableBlock[] | null;
  rentalEstimate?: string | null;
  parentDevelopment?: { developmentName: string; slug: { current: string }; city?: string | null } | null;
  apartmentConfiguration?: { title: string; slug: { current: string } } | null;
};

type PropertyPricing = {
  priceAmount?: number | null;
  currency?: string | null;
  priceQualifier?: string | null;
  pricePerSqFt?: number | null;
  rentalPrice?: number | null;
  rentalFrequency?: string | null;
};

type PropertySizing = {
  internalArea?: number | null;
  grossArea?: number | null;
  netLettableArea?: number | null;
  areaUnit?: string | null;
  bedrooms?: number | null;
  bathrooms?: number | null;
  floor?: string | null;
  totalFloors?: number | null;
  parking?: number | null;
};

type PropertyLegacyInvestment = {
  monthlyIncome?: string | null;
  annualIncome?: string | null;
  appreciationRate?: string | null;
  totalROI?: string | null;
};

type PropertyInvestmentDetails = {
  annualRentalIncome?: number | null;
  monthlyRentalIncome?: number | null;
  netOperatingIncome?: number | null;
  grossYield?: number | null;
  netInitialYield?: number | null;
  occupancyRate?: number | null;
  tenantCount?: number | null;
  leaseExpiry?: string | null;
  wault?: number | null;
  tenantCovenant?: string | null;
  capitalExpenditure?: number | null;
  serviceCharge?: string | null;
  groundRent?: string | null;
  rentalEstimate?: string | null;
  rentalEstimateSource?: string | null;
  rentalEstimateDate?: string | null;
  investmentCommentary?: string | null;
};

type PropertyDetailRow = { label?: string | null; value?: string | null };

type PropertyDoc = {
  title: string;
  slug: { current: string };
  subtitle?: string | null;
  location?: string | null;
  city?: string | null;
  region?: string | null;
  locality?: string | null;
  postcode?: string | null;
  fullAddress?: string | null;
  type?: string | null;
  assetType?: string | null;
  listingType?: string | null;
  propertyCondition?: string | null;
  propertyReference?: string | null;
  status?: string | null;
  price?: string | null;
  netYield?: string | null;
  sqft?: string | null;
  mainImage?: unknown;
  images?: unknown[] | null;
  description?: string | null;
  descriptionLong?: PortableBlock[] | null;
  features?: string[] | null;
  specifications?: string[] | null;
  details?: PropertyDetailRow[] | null;
  tenure?: string | null;
  sizing?: PropertySizing | null;
  pricing?: PropertyPricing | null;
  investment?: PropertyLegacyInvestment | null;
  investmentDetails?: PropertyInvestmentDetails | null;
  floorPlan?: unknown;
  publicationDate?: string | null;
  seoTitle?: string | null;
  metaDescription?: string | null;
  parentDevelopment?: { developmentName: string; slug: { current: string } } | null;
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

const countLabel = (n: number, singular: string, plural: string): string => `${n} ${n === 1 ? singular : plural}`;

const listingLabel = (listingType?: string | null): string | null =>
  listingType === 'for-sale' ? 'For sale' : listingType === 'for-lease' ? 'To let' : null;

const conditionLabel = (condition?: string | null): string | null => {
  if (!condition) return null;
  const map: Record<string, string> = { 'new-build': 'New build', 'refurbished': 'Refurbished', 'existing': 'Existing stock', 'shell-core': 'Shell and core' };
  return map[condition] ?? condition;
};

const qualifierLabel = (qualifier?: string | null): string | null => {
  if (!qualifier) return null;
  const map: Record<string, string> = { 'asking': 'Asking price', 'guide-price': 'Guide price', 'starting-price': 'Starting price', 'poa': 'Price on application', 'offers-over': 'Offers over' };
  return map[qualifier] ?? qualifier;
};

function blockText(block: PortableBlock): string {
  if (!block || !Array.isArray(block.children)) return '';
  return block.children
    .map((child) => (child && typeof child.text === 'string' ? child.text : ''))
    .join('');
}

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
        return <p key={index}><em>{text}</em></p>;
      }
      return <p key={index}>{text}</p>;
    })
    .filter(Boolean);
  if (nodes.length === 0) return null;
  return <div className="tnr max-w-3xl space-y-6 text-[14px] leading-[1.9] text-[#5A5A5A]">{nodes}</div>;
}

function KvRows({ rows }: { rows: Array<{ k: string; v: string }> }) {
  if (rows.length === 0) return null;
  return <KVTable rows={rows} className="mt-14" />;
}

function VerificationNote() {
  return (
    <div className="mt-14 max-w-3xl border-l-2 border-[#8B7355] bg-white p-8 lg:p-10">
      <p className="tnr text-[13px] leading-[1.9] text-[#5A5A5A]">
        Information on this page is presented from Murivest Group Ltd’s managed dataset and is shown as supplied by the owner or their representatives. Legal title, lease documentation, statutory compliance and condition are confirmed during due diligence. Figures shown are estimates, not formal valuations, and formal advice will be explicitly stated with its basis, purpose and limitations.
      </p>
    </div>
  );
}

const RENTAL_DISCLAIMER = 'Rental figures shown are estimates of achievable rent, not contracted rents. Actual rental performance will differ from any estimate, and estimates are not formal valuations.';

function UnitRecord({ unit }: { unit: UnitDoc }) {
  const parent = unit.parentDevelopment ?? null;
  const config = unit.apartmentConfiguration ?? null;
  const devHref = parent?.slug?.current ? `/united-kingdom/developments/${parent.slug.current}` : '/united-kingdom/developments';
  const configHref = parent?.slug?.current && config?.slug?.current
    ? `/united-kingdom/developments/${parent.slug.current}/${config.slug.current}`
    : null;
  const images = Array.isArray(unit.images) ? unit.images : [];

  const unitRows = buildRows([
    ['Unit reference', unit.unitReference],
    ['Unit number', unit.unitNumber],
    ['Floor', unit.floor],
    ['Internal area', typeof unit.internalArea === 'number' ? `${unit.internalArea.toLocaleString('en-GB')}${unit.areaUnit ? ` ${unit.areaUnit}` : ''}` : null],
    ['Bedrooms', typeof unit.bedrooms === 'number' ? countLabel(unit.bedrooms, 'bedroom', 'bedrooms') : null],
    ['Bathrooms', typeof unit.bathrooms === 'number' ? countLabel(unit.bathrooms, 'bathroom', 'bathrooms') : null],
    ['Price', typeof unit.price === 'number' ? fmtGBP(unit.price, unit.currency) : null],
    ['Availability', unit.availabilityStatus],
    ['Tenure', unit.tenure],
    ['Service charge', unit.serviceCharge],
    ['Ground rent', unit.groundRent],
  ]);

  const relatedRoutes = [
    { title: parent?.developmentName ?? 'Parent development', desc: 'The master development page: description, amenities, gallery and configurations.', href: devHref },
    ...(configHref
      ? [{ title: config?.title ?? 'Configuration', desc: 'The configuration page: sizes, pricing, tenure and sibling units.', href: configHref }]
      : []),
    { title: 'Developments', desc: 'The full schedule of developments published by the United Kingdom desk.', href: '/united-kingdom/developments' },
    { title: 'Apartments for sale', desc: 'Apartment availability published across the locations the desk covers.', href: '/united-kingdom/apartments-for-sale' },
    { title: 'Locations', desc: 'Cities, districts and areas published in detail, with links onward to availability.', href: '/united-kingdom/locations' },
  ];

  return (
    <>
      {/* ═════════════════════════════════════════════════════════
          PAGE HERO — renders the unit’s own title
      ═════════════════════════════════════════════════════════ */}
      <RecordHero
        crumbs={[
          { label: 'United Kingdom', href: '/united-kingdom' },
          { label: 'Developments', href: '/united-kingdom/developments' },
          { label: parent?.developmentName ?? 'Development', href: devHref },
          { label: unit.unitTitle },
        ]}
        eyebrow="United Kingdom — Apartment unit"
        title={unit.unitTitle}
        standfirst={
          <p>
            {unit.unitTitle} is an apartment unit{unit.unitNumber ? `, unit number ${unit.unitNumber},` : ''} at {parent?.developmentName ?? 'its parent development'}. This page records the unit’s reference details — floor, internal area, bedrooms and bathrooms — together with its price and availability as supplied. The development’s full profile is published on the development page rather than repeated here.
          </p>
        }
        ctaLabel="Enquire about this unit"
      />

      {/* I — Unit details */}
      <section>
        <div className={`${SECTION_PAD} bg-white py-24 text-[#2C2C2C] lg:py-36`}>
          <div className="max-w-2xl">
            <Eyebrow>The unit</Eyebrow>
            <h2 className={H2}>Unit details</h2>
          </div>
          <KvRows rows={unitRows} />
          <div className={`${BODY} mt-14 max-w-2xl space-y-6`}>
            <p>
              The unit sits within {parent ? <Link href={devHref} className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">{parent.developmentName}</Link> : 'its parent development'}{config ? <> and belongs to the <Link href={configHref ?? devHref} className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">{config.title}</Link> configuration</> : null}. The development page carries the scheme’s description, amenities and gallery; the configuration page carries the configuration’s sizes, pricing and tenure. This page carries only the unit’s own record.
            </p>
          </div>
        </div>
      </section>

      {/* II — Description */}
      {unit.description && unit.description.length > 0 ? (
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Description</Eyebrow>
              <h2 className={H2}>Unit description</h2>
            </div>
            <div className="mt-14">
              <PortableText blocks={unit.description} />
            </div>
          </div>
        </section>
      ) : null}

      {/* ═════════════════════════════════════════════════════════
          SLOGAN — the desk’s standard, stated.
      ═════════════════════════════════════════════════════════ */}
      <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
        <div className={`${SECTION_PAD} py-20 lg:py-24`}>
          <p className={`${SEASONS} max-w-4xl text-3xl italic leading-[1.25] text-[#F8F7F4] md:text-4xl`}>
            Principal Intelligence in Institutional Real Estate.
          </p>
        </div>
      </section>

      {/* III — Plans and images */}
      {unit.floorPlan || images.length > 0 ? (
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Plans and images</Eyebrow>
              <h2 className={H2}>Floor plan and images</h2>
            </div>
            {unit.floorPlan ? (
              <figure className="mt-14 max-w-3xl border border-[#E5E2DC] bg-[#EAE7DF]">
                <img
                  src={urlFor(unit.floorPlan).width(1200).url()}
                  alt={`${unit.unitTitle} floor plan`}
                  loading="lazy"
                  className="w-full object-cover"
                />
              </figure>
            ) : null}
            {images.length > 0 ? (
              <div className="mt-14 grid gap-8 border-t border-[#E5E2DC] pt-14 md:grid-cols-3 lg:gap-10">
                {images.map((image, index) => (
                  <figure
                    key={index}
                    className="aspect-[16/10] overflow-hidden border border-[#E5E2DC] bg-[#EAE7DF]"
                  >
                    <img
                      src={urlFor(image as Parameters<typeof urlFor>[0]).width(1200).height(750).url()}
                      alt={`${unit.unitTitle} — image ${index + 1}`}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </figure>
                ))}
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {/* IV — Rental estimate */}
      {unit.rentalEstimate ? (
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Indicative income</Eyebrow>
              <h2 className={H2}>Rental estimate</h2>
            </div>
            <KVTable
              className="mt-14"
              rows={buildRows([['Rental estimate (Estimate)', unit.rentalEstimate]])}
            />
            <p className="tnr mt-10 max-w-3xl border-l-2 border-[#8B7355] bg-white p-6 text-[12px] leading-[1.9] text-[#5A5A5A]">
              {RENTAL_DISCLAIMER}
            </p>
          </div>
        </section>
      ) : null}

      {/* V — Enquiries */}
      <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
        <div className={`${SECTION_PAD} py-24 lg:py-36`}>
          <div className="max-w-2xl">
            <Eyebrow>Enquiries</Eyebrow>
            <h2 className={H2}>Enquiries about this unit</h2>
            <div className={`${BODY} mt-6 space-y-6`}>
              <p>
                Enquiries about {unit.unitTitle} are received through the <Link href="/united-kingdom/contact" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">contact page</Link> and answered against the current position of the record. Where an enquiry becomes a formal engagement, Murivest Group Ltd completes KYC and AML verification first, and engagements are mandate-only. The <Link href="/united-kingdom/property-guides/buying-process" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">buying process guide</Link> describes the stages that follow an accepted offer, from due diligence to completion.
              </p>
            </div>
          </div>
          <VerificationNote />
          <div className="mt-14">
            <Link href="/united-kingdom/contact" className={BTN_PRIMARY}>
              Enquire about this unit
            </Link>
          </div>
        </div>
      </section>

      {/* Related pages */}
      <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
        <div className={`${SECTION_PAD} py-24 lg:py-36`}>
          <div className="max-w-2xl">
            <Eyebrow>Related</Eyebrow>
            <h2 className={H2}>Related pages</h2>
          </div>

          <div className="mt-16">
            {relatedRoutes.map((r, i) => (
              <IndexRow
                key={r.href}
                n={i + 1}
                title={r.title}
                desc={r.desc}
                href={r.href}
                last={i === relatedRoutes.length - 1}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function PropertyRecord({ property }: { property: PropertyDoc }) {
  const images = Array.isArray(property.images) ? property.images : [];
  const gallery = images.length > 0 ? images : (property.mainImage ? [property.mainImage] : []);
  const details = Array.isArray(property.details) ? property.details : [];
  const features = Array.isArray(property.features) ? property.features : [];
  const specifications = Array.isArray(property.specifications) ? property.specifications : [];
  const sizing = property.sizing ?? null;
  const pricing = property.pricing ?? null;
  const legacyInvestment = property.investment ?? null;
  const investmentDetails = property.investmentDetails ?? null;
  const areaUnit = sizing?.areaUnit ?? null;
  const area = (value?: number | null): string | null => (typeof value === 'number' ? `${value.toLocaleString('en-GB')}${areaUnit ? ` ${areaUnit}` : ''}` : null);

  const overviewRows = buildRows([
    ['Property type', property.type],
    ['Asset type', property.assetType],
    ['Listing', listingLabel(property.listingType)],
    ['Condition', conditionLabel(property.propertyCondition)],
    ['Reference', property.propertyReference],
    ['Published', fmtDate(property.publicationDate)],
  ]);

  const locationRows = buildRows([
    ['Location', property.location],
    ['City', property.city],
    ['Region', property.region],
    ['Locality', property.locality],
    ['Postcode', property.postcode],
    ['Full address', property.fullAddress],
  ]);

  const priceRows = buildRows([
    ['Price (as supplied)', property.price],
    ['Price qualifier', qualifierLabel(pricing?.priceQualifier)],
    ['Qualified price', typeof pricing?.priceAmount === 'number' ? fmtGBP(pricing.priceAmount, pricing.currency) : null],
    ['Price per square foot', typeof pricing?.pricePerSqFt === 'number' ? `${fmtGBP(pricing.pricePerSqFt, pricing.currency)} per sq ft` : null],
    ['Rent (as advertised)', typeof pricing?.rentalPrice === 'number' ? `${fmtGBP(pricing.rentalPrice, pricing.currency)}${pricing?.rentalFrequency ? ` ${pricing.rentalFrequency}` : ''}` : null],
  ]);

  const ownershipRows = buildRows([
    ['Tenure', property.tenure],
  ]);

  const detailsRows = details
    .filter((row) => row && typeof row.value === 'string' && row.value !== '' && typeof row.label === 'string' && row.label !== '')
    .map((row) => ({ k: row.label as string, v: row.value as string }));

  const chargeRows = buildRows([
    ['Service charge', investmentDetails?.serviceCharge],
    ['Ground rent', investmentDetails?.groundRent],
  ]);

  const sizeRows = buildRows([
    ['Internal area', area(sizing?.internalArea)],
    ['Gross area', area(sizing?.grossArea)],
    ['Net lettable area', area(sizing?.netLettableArea)],
    ['Bedrooms', typeof sizing?.bedrooms === 'number' ? countLabel(sizing.bedrooms, 'bedroom', 'bedrooms') : null],
    ['Bathrooms', typeof sizing?.bathrooms === 'number' ? countLabel(sizing.bathrooms, 'bathroom', 'bathrooms') : null],
    ['Floor', sizing?.floor],
    ['Total floors', typeof sizing?.totalFloors === 'number' ? countLabel(sizing.totalFloors, 'storey', 'storeys') : null],
    ['Parking', typeof sizing?.parking === 'number' ? countLabel(sizing.parking, 'space', 'spaces') : null],
    ['Square footage (as supplied)', property.sqft],
  ]);

  const rentalRows = buildRows([
    ['Rental estimate (Estimate)', investmentDetails?.rentalEstimate],
    ['Estimate source', investmentDetails?.rentalEstimateSource],
    ['Estimate date', fmtDate(investmentDetails?.rentalEstimateDate)],
  ]);

  const financialRows = buildRows([
    ['Net yield (as supplied)', property.netYield],
    ['Monthly income (illustrative)', legacyInvestment?.monthlyIncome],
    ['Annual income (illustrative)', legacyInvestment?.annualIncome],
    ['Appreciation rate (illustrative)', legacyInvestment?.appreciationRate],
    ['Total ROI target (illustrative)', legacyInvestment?.totalROI],
    ['Annual rental income', typeof investmentDetails?.annualRentalIncome === 'number' ? fmtGBP(investmentDetails.annualRentalIncome) : null],
    ['Monthly rental income', typeof investmentDetails?.monthlyRentalIncome === 'number' ? fmtGBP(investmentDetails.monthlyRentalIncome) : null],
    ['Net operating income', typeof investmentDetails?.netOperatingIncome === 'number' ? fmtGBP(investmentDetails.netOperatingIncome) : null],
    ['Gross yield', typeof investmentDetails?.grossYield === 'number' ? `${investmentDetails.grossYield}%` : null],
    ['Net initial yield', typeof investmentDetails?.netInitialYield === 'number' ? `${investmentDetails.netInitialYield}%` : null],
    ['Occupancy rate', typeof investmentDetails?.occupancyRate === 'number' ? `${investmentDetails.occupancyRate}%` : null],
    ['Tenant count', typeof investmentDetails?.tenantCount === 'number' ? countLabel(investmentDetails.tenantCount, 'tenant', 'tenants') : null],
    ['Earliest lease expiry', fmtDate(investmentDetails?.leaseExpiry)],
    ['WAULT', typeof investmentDetails?.wault === 'number' ? `${investmentDetails.wault} years` : null],
    ['Capital expenditure', typeof investmentDetails?.capitalExpenditure === 'number' ? fmtGBP(investmentDetails.capitalExpenditure) : null],
  ]);

  const hasFinancial = financialRows.length > 0 || Boolean(investmentDetails?.tenantCovenant) || Boolean(investmentDetails?.investmentCommentary);

  const relatedRoutes = [
    { title: 'Listings', desc: 'The full listings hub, with category pages for sale, to let and investment stock.', href: '/united-kingdom/listings' },
    { title: 'Developments', desc: 'New-build developments published with configurations, pricing and completion status.', href: '/united-kingdom/developments' },
    { title: 'Locations', desc: 'Cities, districts and areas published in detail, with links onward to availability.', href: '/united-kingdom/locations' },
    { title: 'Buying process guide', desc: 'The stages of a United Kingdom property transaction, from enquiry to completion.', href: '/united-kingdom/property-guides/buying-process' },
  ];

  return (
    <>
      {/* ═════════════════════════════════════════════════════════
          PAGE HERO — renders the record’s own title
      ═════════════════════════════════════════════════════════ */}
      <RecordHero
        crumbs={[
          { label: 'United Kingdom', href: '/united-kingdom' },
          { label: 'Listings', href: '/united-kingdom/listings' },
          { label: property.title },
        ]}
        eyebrow="United Kingdom — Property record"
        title={property.title}
        standfirst={
          <p>
            {property.title} is presented through Murivest Group Ltd’s managed dataset{listingLabel(property.listingType) ? ` as a property ${listingLabel(property.listingType) === 'For sale' ? 'for sale' : 'to let'}` : ''}. This page records the property as supplied — its location, specification, pricing and, where published, its investment position — with each field shown only where the record provides it.
          </p>
        }
        ctaLabel="Enquire about this property"
      />

      {/* Gallery — only where the record supplies images */}
      {gallery.length > 0 ? (
        <section aria-label="Property gallery">
          <div className={`${SECTION_PAD} pb-8 pt-16 lg:pt-20`}>
            <div className="grid gap-8 md:grid-cols-3 lg:gap-10">
              {gallery.map((image, index) => (
                <figure
                  key={index}
                  className="aspect-[16/10] overflow-hidden border border-[#E5E2DC] bg-[#EAE7DF]"
                >
                  <img
                    src={urlFor(image as Parameters<typeof urlFor>[0]).width(1200).height(750).url()}
                    alt={`${property.title} — image ${index + 1}`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </figure>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* I — Property overview */}
      <section className={gallery.length > 0 ? '' : 'border-t border-[#E5E2DC]'}>
        <div className={`${SECTION_PAD} bg-white py-24 text-[#2C2C2C] lg:py-36`}>
          <div className="max-w-2xl">
            <Eyebrow>Overview</Eyebrow>
            <h2 className={H2}>Property overview</h2>
            <div className={`${BODY} mt-6 space-y-6`}>
              {property.description ? <p>{property.description}</p> : null}
              {property.subtitle && !property.description ? <p>{property.subtitle}</p> : null}
            </div>
          </div>
          <div className="mt-14">
            <KvRows rows={overviewRows} />
          </div>
          {property.descriptionLong && property.descriptionLong.length > 0 ? (
            <div className="mt-14">
              <PortableText blocks={property.descriptionLong} />
            </div>
          ) : null}
        </div>
      </section>

      {/* II — Location */}
      <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
        <div className={`${SECTION_PAD} py-24 lg:py-36`}>
          <div className="max-w-2xl">
            <Eyebrow>Setting</Eyebrow>
            <h2 className={H2}>Location</h2>
            <div className={`${BODY} mt-6 space-y-6`}>
              <p>The location fields below are shown exactly as the record supplies them; no area commentary is added beyond the record. The surrounding area is described further on the <Link href="/united-kingdom/locations" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">location pages</Link> of this section.</p>
            </div>
          </div>
          <div className="mt-14">
            <KvRows rows={locationRows} />
          </div>
        </div>
      </section>

      {/* III — Development overview */}
      {property.parentDevelopment?.slug?.current ? (
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Scheme</Eyebrow>
              <h2 className={H2}>Development overview</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  This property sits within <Link href={`/united-kingdom/developments/${property.parentDevelopment.slug.current}`} className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">{property.parentDevelopment.developmentName}</Link>. The development page carries the scheme’s full profile; this page does not duplicate it.
                </p>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* IV — Specifications and features */}
      {features.length > 0 || specifications.length > 0 ? (
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Specification</Eyebrow>
              <h2 className={H2}>Specifications and features</h2>
            </div>
            {features.length > 0 ? (
              <div className="mt-14 border-t border-[#E5E2DC] pt-10">
                <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>Key features</h3>
                <ul className="tnr mt-5 max-w-3xl space-y-3 text-[14px] leading-[1.9] text-[#5A5A5A]">
                  {features.map((item, index) => (
                    <li key={index} className="flex gap-4">
                      <span className="mt-[0.85em] h-[1px] w-6 shrink-0 bg-[#C9A87C]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {specifications.length > 0 ? (
              <div className={features.length > 0 ? 'mt-12 border-t border-[#E5E2DC] pt-10' : 'mt-14 border-t border-[#E5E2DC] pt-10'}>
                <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>Specifications</h3>
                <ul className="tnr mt-5 max-w-3xl space-y-3 text-[14px] leading-[1.9] text-[#5A5A5A]">
                  {specifications.map((item, index) => (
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

      {/* V — Price and pricing qualifier */}
      {priceRows.length > 0 ? (
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Commercials</Eyebrow>
              <h2 className={H2}>Price and pricing qualifier</h2>
              <div className={`${BODY} mt-14 space-y-6`}>
                <p>Prices are shown as supplied. Where a qualifier is stated, the price should be read subject to it; where a rent is shown as advertised, it is the rent quoted at publication rather than a contracted rent, which is fixed only by the documentation executed at completion. The position at exchange is confirmed in the legal work.</p>
              </div>
            </div>
            <KvRows rows={priceRows} />
          </div>
        </section>
      ) : null}

      {/* VI — Ownership */}
      <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
        <div className={`${SECTION_PAD} py-24 lg:py-36`}>
          <div className="max-w-2xl">
            <Eyebrow>Ownership</Eyebrow>
            <h2 className={H2}>Ownership</h2>
          </div>
          {ownershipRows.length > 0 ? (
            <div className="mt-14">
              <KvRows rows={ownershipRows} />
            </div>
          ) : null}
          <div className={`${BODY} mt-14 max-w-2xl space-y-6`}>
            <p>{property.tenure ? `The tenure stated above is shown as supplied for this property. ` : ''}Tenure regimes differ across England, Wales, Scotland and Northern Ireland, and the tenure governing a property determines how it can be financed, managed and later sold. The tenure documentation is examined during due diligence, and the jurisdiction-specific position is confirmed in the legal work rather than assumed on the page.</p>
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════
          SLOGAN — the desk’s standard, stated.
      ═════════════════════════════════════════════════════════ */}
      <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
        <div className={`${SECTION_PAD} py-20 lg:py-24`}>
          <p className={`${SEASONS} max-w-4xl text-3xl italic leading-[1.25] text-[#F8F7F4] md:text-4xl`}>
            Principal Intelligence in Institutional Real Estate.
          </p>
        </div>
      </section>

      {/* VII — Lease and service charge details */}
      {detailsRows.length > 0 || chargeRows.length > 0 ? (
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Attributes</Eyebrow>
              <h2 className={H2}>Lease and service charge details</h2>
            </div>
            {detailsRows.length > 0 ? <KvRows rows={detailsRows} /> : null}
            {chargeRows.length > 0 ? (
              <div className="mt-14">
                <KVTable rows={chargeRows} className="mt-0" />
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {/* VIII — Size and configuration */}
      {sizeRows.length > 0 ? (
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Size</Eyebrow>
              <h2 className={H2}>Size and configuration</h2>
            </div>
            <KvRows rows={sizeRows} />
          </div>
        </section>
      ) : null}

      {/* IX — Rental information */}
      {rentalRows.length > 0 ? (
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Indicative income</Eyebrow>
              <h2 className={H2}>Rental information</h2>
            </div>
            <KvRows rows={rentalRows} />
            <p className="tnr mt-10 max-w-3xl border-l-2 border-[#8B7355] bg-white p-6 text-[12px] leading-[1.9] text-[#5A5A5A]">
              {RENTAL_DISCLAIMER}
            </p>
          </div>
        </section>
      ) : null}

      {/* X — Illustrative financial analysis */}
      {hasFinancial ? (
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Analysis</Eyebrow>
              <h2 className={H2}>Illustrative financial analysis</h2>
            </div>
            {financialRows.length > 0 ? (
              <div className="mt-14">
                <KvRows rows={financialRows} />
              </div>
            ) : null}
            {investmentDetails?.tenantCovenant ? (
              <div className="mt-14 border-t border-[#E5E2DC] pt-10">
                <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>Tenant covenant</h3>
                <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                  <p>{investmentDetails.tenantCovenant}</p>
                </div>
              </div>
            ) : null}
            {investmentDetails?.investmentCommentary ? (
              <div className="mt-12 border-t border-[#E5E2DC] pt-10">
                <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>Investment commentary</h3>
                <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                  <p>{investmentDetails.investmentCommentary}</p>
                </div>
              </div>
            ) : null}
            <p className="tnr mt-14 max-w-3xl border-l-2 border-[#8B7355] bg-white p-6 text-[12px] leading-[1.9] text-[#5A5A5A]">
              Figures in this section are illustrative and shown with the assumptions supplied in the record. Gross figures do not establish a net return, and no rental performance is guaranteed; where a yield is quoted, the basis of calculation is confirmed during due diligence.
            </p>
          </div>
        </section>
      ) : null}

      {/* XI — Availability */}
      {property.status ? (
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Position</Eyebrow>
              <h2 className={H2}>Availability</h2>
            </div>
            <KVTable
              className="mt-14"
              rows={buildRows([['Status', property.status]])}
            />
          </div>
        </section>
      ) : null}

      {/* XII — Risks and considerations */}
      <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
        <div className={`${SECTION_PAD} py-24 lg:py-36`}>
          <div className="max-w-2xl">
            <Eyebrow>Risks</Eyebrow>
            <h2 className={H2}>Risks and considerations</h2>
            <div className={`${BODY} mt-6 space-y-6`}>
              <p>Every acquisition carries exposures that deserve attention before commitment. Title and encumbrances are confirmed only in the legal work; the condition of the building is confirmed only by inspection and survey; and the figures a record carries — prices, rents, yields — are the position at publication rather than a statement of the position at completion. Service charges and lease obligations attach to ownership and should be read in the documentation, not inferred from the listing.</p>
              <p>Property law, land registration and transaction tax differ across England, Wales, Scotland and Northern Ireland, so the jurisdiction-specific points for this property — the taxes payable, the registration system and the tenure regime — are confirmed during the transaction rather than assumed on the page. Where an investment position is published above, it is illustrative and is tested against the buyer’s own assumptions before any commitment is made.</p>
            </div>
          </div>
        </div>
      </section>

      {/* XIII — Acquisition process */}
      <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
        <div className={`${SECTION_PAD} py-24 lg:py-36`}>
          <div className="max-w-2xl">
            <Eyebrow>Process</Eyebrow>
            <h2 className={H2}>Acquisition process</h2>
            <div className={`${BODY} mt-6 space-y-6`}>
              <p>
                An acquisition begins with an enquiry through the <Link href="/united-kingdom/contact" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">contact page</Link>, followed by qualification of the buyer through KYC and AML verification. Where the parties proceed, an offer is agreed, due diligence opens — title, documentation, survey and compliance — and the transaction concludes at exchange and completion. The <Link href="/united-kingdom/property-guides/buying-process" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">buying process guide</Link> describes each stage in plain terms.
              </p>
            </div>
          </div>
          <VerificationNote />
          <div className="mt-14">
            <Link href="/united-kingdom/contact" className={BTN_PRIMARY}>
              Enquire about this property
            </Link>
          </div>
        </div>
      </section>

      {/* Related pages */}
      <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
        <div className={`${SECTION_PAD} py-24 lg:py-36`}>
          <div className="max-w-2xl">
            <Eyebrow>Related</Eyebrow>
            <h2 className={H2}>Related pages</h2>
          </div>

          <div className="mt-16">
            {relatedRoutes.map((r, i) => (
              <IndexRow
                key={r.href}
                n={i + 1}
                title={r.title}
                desc={r.desc}
                href={r.href}
                last={i === relatedRoutes.length - 1}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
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
const BODY = 'tnr text-[14px] leading-[1.9] text-[#5A5A5A]';
const H1 = `${SEASONS} text-[2.1rem] leading-[1.12] tracking-[0.005em] text-[#F8F7F4] md:text-5xl lg:text-[3.4rem]`;
const FOCUS =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B7355] focus-visible:ring-offset-2';

const BTN_ON_DARK = `inline-flex items-center justify-center px-8 py-4 bg-[#F8F7F4] text-[#0B3D2E] text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#C9A87C] hover:text-[#17251D] transition-colors duration-500 ${FOCUS}`;
const BTN_GHOST_DARK = `inline-flex items-center justify-center px-8 py-4 border border-white/40 text-[#F8F7F4] text-[11px] tracking-[0.2em] uppercase font-medium hover:border-[#C9A87C] hover:text-[#C9A87C] transition-colors duration-500 ${FOCUS}`;
const BTN_PRIMARY = `inline-flex items-center justify-center px-8 py-4 bg-[#0B3D2E] text-[#F8F7F4] text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#8B7355] transition-colors duration-500 shrink-0 ${FOCUS}`;

function RecordHero({
  crumbs,
  eyebrow,
  title,
  standfirst,
  ctaLabel,
}: {
  crumbs: Array<{ label: string; href?: string }>;
  eyebrow: string;
  title: string;
  standfirst: React.ReactNode;
  ctaLabel: string;
}) {
  return (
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
          {crumbs.map((c, i) => {
            const last = i === crumbs.length - 1;
            return (
              <span key={`${c.label}-${i}`} className="inline-flex items-center gap-3">
                {c.href && !last ? (
                  <Link href={c.href} className="transition-colors duration-300 hover:text-[#C9A87C]">
                    {c.label}
                  </Link>
                ) : (
                  <span className={last ? 'text-white/80' : undefined}>{c.label}</span>
                )}
                {!last ? <span aria-hidden="true" className="h-px w-5 bg-white/25" /> : null}
              </span>
            );
          })}
        </nav>
        <div className="hero-reveal max-w-3xl">
          <Eyebrow light>{eyebrow}</Eyebrow>
          <h1 className={H1}>{title}</h1>
          <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
          <div className="tnr mt-6 max-w-2xl space-y-6 text-[15px] leading-[1.9] text-white/70">
            {standfirst}
          </div>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
              {ctaLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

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

function buildUnitJsonLd(unit: UnitDoc, canonical: string) {
  const parent = unit.parentDevelopment ?? null;
  const hasAddress = Boolean(parent?.city);
  const address = hasAddress
    ? {
        '@type': 'PostalAddress',
        ...(parent?.city ? { addressLocality: parent.city } : {}),
        addressCountry: 'GB',
      }
    : null;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Organization', name: 'Murivest Group Ltd', url: SITE_URL, slogan: 'Principal Intelligence in Institutional Real Estate' },
      { '@type': 'WebPage', name: unit.unitTitle, url: canonical },
      { '@type': 'RealEstateListing', name: unit.unitTitle, url: canonical, ...(address ? { address } : {}) },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'United Kingdom', item: `${SITE_URL}/united-kingdom` },
        { '@type': 'ListItem', position: 3, name: 'Developments', item: `${SITE_URL}/united-kingdom/developments` },
        ...(parent ? [{ '@type': 'ListItem', position: 4, name: parent.developmentName, item: `${SITE_URL}/united-kingdom/developments/${parent.slug.current}` }] : []),
        { '@type': 'ListItem', position: parent ? 5 : 4, name: unit.unitTitle, item: canonical },
      ] },
    ],
  };
}

function buildPropertyJsonLd(property: PropertyDoc, canonical: string) {
  const hasAddress = Boolean(property.fullAddress || property.postcode || property.location || property.locality || property.city || property.region);
  const address = hasAddress
    ? {
        '@type': 'PostalAddress',
        ...(property.fullAddress ? { streetAddress: property.fullAddress } : {}),
        ...(property.postcode ? { postalCode: property.postcode } : {}),
        ...(property.location || property.locality || property.city ? { addressLocality: property.location || property.locality || property.city } : {}),
        ...(property.region ? { addressRegion: property.region } : {}),
        addressCountry: 'GB',
      }
    : null;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Organization', name: 'Murivest Group Ltd', url: SITE_URL, slogan: 'Principal Intelligence in Institutional Real Estate' },
      { '@type': 'WebPage', name: property.title, url: canonical },
      { '@type': 'RealEstateListing', name: property.title, url: canonical, ...(address ? { address } : {}) },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'United Kingdom', item: `${SITE_URL}/united-kingdom` },
        { '@type': 'ListItem', position: 3, name: 'Listings', item: `${SITE_URL}/united-kingdom/listings` },
        { '@type': 'ListItem', position: 4, name: property.title, item: canonical },
      ] },
    ],
  };
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const unit = (await client.fetch(UNIT_QUERY, { slug })) as UnitDoc | null;
  if (unit) {
    const title = `${unit.unitTitle} | Murivest United Kingdom`;
    const description = `${unit.unitTitle} at ${unit.parentDevelopment?.developmentName ?? 'a Murivest development'} — unit reference, internal area, availability and pricing as supplied by Murivest Group Ltd.`.slice(0, 175);
    return {
      title,
      description,
      alternates: { canonical: `${SITE_URL}/united-kingdom/properties/${slug}` },
      openGraph: { title, description, url: `${SITE_URL}/united-kingdom/properties/${slug}`, type: 'website', siteName: 'Murivest United Kingdom' },
      twitter: { card: 'summary_large_image', title, description },
    };
  }
  const property = (await client.fetch(PROPERTY_QUERY, { slug })) as PropertyDoc | null;
  if (!property) return { title: 'Property record | Murivest United Kingdom' };
  const title = property.seoTitle ?? `${property.title} | Murivest United Kingdom`;
  const description = (
    property.metaDescription
    ?? property.subtitle
    ?? `${property.title} — ${property.location ?? property.city ?? 'United Kingdom'}. Presented by Murivest Group Ltd, mandate-only commercial real estate services.`
  ).slice(0, 175);
  return {
    title,
    description,
    alternates: { canonical: `${SITE_URL}/united-kingdom/properties/${slug}` },
    openGraph: { title, description, url: `${SITE_URL}/united-kingdom/properties/${slug}`, type: 'website', siteName: 'Murivest United Kingdom' },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export default async function PropertyPage({ params }: Params) {
  const { slug } = await params;
  const unit = (await client.fetch(UNIT_QUERY, { slug })) as UnitDoc | null;
  const property = unit ? null : ((await client.fetch(PROPERTY_QUERY, { slug })) as PropertyDoc | null);
  if (!unit && !property) notFound();

  const canonical = `${SITE_URL}/united-kingdom/properties/${slug}`;
  const jsonLd = unit ? buildUnitJsonLd(unit, canonical) : buildPropertyJsonLd(property as PropertyDoc, canonical);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <style>{STYLE_BLOCK}</style>
      <style>{FONT_CSS}</style>
      <style>{HERO_CSS}</style>

      <main className="m-ivory-bg">
        {unit ? <UnitRecord unit={unit} /> : null}
        {property ? <PropertyRecord property={property} /> : null}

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
