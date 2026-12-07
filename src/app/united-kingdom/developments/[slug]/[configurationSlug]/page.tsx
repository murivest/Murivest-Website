import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { client } from '@/sanity/lib/client';
import { urlFor } from '@/sanity/lib/image';

const SITE_URL = 'https://murivest.com';

export const revalidate = 300;

const CONFIG_SLUGS_QUERY = `*[_type == "ukApartmentConfiguration" && slug.current != null && (!(defined(publicationStatus)) || publicationStatus != "archived")]{
  "devSlug": parentDevelopment->slug.current,
  "configSlug": slug.current
}`;

export async function generateStaticParams() {
  const configs = await client.fetch<{ devSlug: string; configSlug: string }[]>(CONFIG_SLUGS_QUERY);
  return (configs ?? []).map(({ devSlug, configSlug }) => ({
    slug: devSlug,
    configurationSlug: configSlug,
  }));
}

type Params = { params: Promise<{ slug: string; configurationSlug: string }> };

const METADATA_QUERY = `*[_type == "ukApartmentConfiguration" && slug.current == $configSlug && parentDevelopment->slug.current == $devSlug && (!(defined(publicationStatus)) || publicationStatus != "archived")][0]{ title, configurationType, priceDescription, availabilitySummary, seoTitle, metaDescription, parentDevelopment->{ developmentName } }`;

const CONFIG_QUERY = `*[_type == "ukApartmentConfiguration" && slug.current == $configSlug && parentDevelopment->slug.current == $devSlug && (!(defined(publicationStatus)) || publicationStatus != "archived")][0]{ title, slug, configurationType, bedroomCount, bathroomCount, minimumArea, maximumArea, areaUnit, startingPrice, maximumPrice, currency, priceDescription, targetMonthlyRentMinimum, targetMonthlyRentMaximum, rentalEstimateDisclaimer, floorPlan, features, availabilitySummary, tenure, serviceCharge, groundRent, completionInformation, description, parentDevelopment->{ developmentName, slug, city, locality, developmentStatus }, "units": *[_type == "ukApartmentUnit" && references(^._id) && publicationStatus != "archived"] { unitTitle, slug, unitNumber, availabilityStatus, price, currency } }`;

type PortableChild = { text?: string };
type PortableBlock = { style?: string; children?: PortableChild[] };

type ConfigUnit = {
  unitTitle: string;
  slug: { current: string };
  unitNumber?: string | null;
  availabilityStatus?: string | null;
  price?: number | null;
  currency?: string | null;
};

type ConfigParent = {
  developmentName: string;
  slug: { current: string };
  city?: string | null;
  locality?: string | null;
  developmentStatus?: string | null;
};

type ConfigDetail = {
  title: string;
  seoTitle?: string | null;
  metaDescription?: string | null;
  slug: { current: string };
  configurationType?: string | null;
  bedroomCount?: number | null;
  bathroomCount?: number | null;
  minimumArea?: number | null;
  maximumArea?: number | null;
  areaUnit?: string | null;
  startingPrice?: number | null;
  maximumPrice?: number | null;
  currency?: string | null;
  priceDescription?: string | null;
  targetMonthlyRentMinimum?: number | null;
  targetMonthlyRentMaximum?: number | null;
  rentalEstimateDisclaimer?: string | null;
  floorPlan?: unknown;
  features?: string[] | null;
  availabilitySummary?: string | null;
  tenure?: string | null;
  serviceCharge?: string | null;
  groundRent?: string | null;
  completionInformation?: string | null;
  description?: PortableBlock[] | null;
  parentDevelopment?: ConfigParent | null;
  units?: ConfigUnit[] | null;
};

const fmtGBP = (amount: number, currency?: string | null): string =>
  new Intl.NumberFormat('en-GB', { style: 'currency', currency: currency || 'GBP', maximumFractionDigits: 0 }).format(amount);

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

const areaRange = (min?: number | null, max?: number | null, unit?: string | null): string | null => {
  const suffix = unit ? ` ${unit}` : '';
  if (typeof min === 'number' && typeof max === 'number') return `${min.toLocaleString('en-GB')}–${max.toLocaleString('en-GB')}${suffix}`;
  if (typeof min === 'number') return `From ${min.toLocaleString('en-GB')}${suffix}`;
  if (typeof max === 'number') return `Up to ${max.toLocaleString('en-GB')}${suffix}`;
  return null;
};

const countLabel = (n: number, singular: string, plural: string): string => `${n} ${n === 1 ? singular : plural}`;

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
        return <h3 className="h3" key={index}>{text}</h3>;
      }
      if (block.style === 'blockquote') {
        return <p key={index}><em>{text}</em></p>;
      }
      return <p key={index}>{text}</p>;
    })
    .filter(Boolean);
  if (nodes.length === 0) return null;
  return <div className="prose">{nodes}</div>;
}

function KvRows({ rows }: { rows: Array<{ k: string; v: string }> }) {
  if (rows.length === 0) return null;
  return (
    <div className="kv">
      {rows.map((row) => (
        <div className="kv-row" key={row.k}>
          <div className="kv-key">{row.k}</div>
          <div className="kv-val">{row.v}</div>
        </div>
      ))}
    </div>
  );
}

function VerificationNote() {
  return (
    <div className="verify-note">
      <p>Information on this page is presented from Murivest Group Ltd’s managed dataset and is shown as supplied by the owner or their representatives. Legal title, lease documentation, statutory compliance and condition are confirmed during due diligence. Figures shown are estimates, not formal valuations, and formal advice will be explicitly stated with its basis, purpose and limitations.</p>
    </div>
  );
}

function buildJsonLd(config: ConfigDetail, canonical: string) {
  const parent = config.parentDevelopment;
  const hasAddress = Boolean(parent && (parent.locality || parent.city));
  const address = hasAddress
    ? {
        '@type': 'PostalAddress',
        ...(parent?.locality || parent?.city ? { addressLocality: parent?.locality || parent?.city } : {}),
        addressCountry: 'GB',
      }
    : null;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Organization', name: 'Murivest Group Ltd', url: SITE_URL, slogan: 'Principal Intelligence in Institutional Real Estate' },
      { '@type': 'WebPage', name: config.title, url: canonical },
      { '@type': 'RealEstateListing', name: config.title, url: canonical, ...(address ? { address } : {}) },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'United Kingdom', item: `${SITE_URL}/united-kingdom` },
        { '@type': 'ListItem', position: 3, name: 'Developments', item: `${SITE_URL}/united-kingdom/developments` },
        ...(parent ? [{ '@type': 'ListItem', position: 4, name: parent.developmentName, item: `${SITE_URL}/united-kingdom/developments/${parent.slug.current}` }] : []),
        { '@type': 'ListItem', position: parent ? 5 : 4, name: config.title, item: canonical },
      ] },
    ],
  };
}

const STYLE_BLOCK = `
  .mv-uk { background:#F5F2ED; min-height:100vh; font-family:'Libre Baskerville',Georgia,serif; color:#3D3328; font-size:16px; line-height:1.9; -webkit-font-smoothing:antialiased; }
  .mv-uk *, .mv-uk *::before, .mv-uk *::after { box-sizing:border-box; }
  .mv-uk h1, .mv-uk h2, .mv-uk h3, .mv-uk h4, .mv-uk p, .mv-uk ul, .mv-uk ol, .mv-uk blockquote, .mv-uk figure { margin:0; padding:0; }
  .mv-uk a { color:inherit; }
  .mv-uk img { display:block; max-width:100%; }
  .page-container { max-width:1400px; margin:0 auto; padding:0 clamp(1.5rem,5vw,5rem); }
  .hero { padding:6.5rem 0 5.5rem; border-bottom:1px solid #E8E3DA; background:#F5F2ED; }
  .hero-ctas { display:flex; flex-wrap:wrap; gap:1.2rem; margin-top:2.6rem; }
  .breadcrumb { display:flex; flex-wrap:wrap; align-items:center; gap:0.65rem; font-size:0.62rem; letter-spacing:0.22em; text-transform:uppercase; color:#5A5A5A; margin-bottom:2.8rem; }
  .breadcrumb a { color:#8B6C2A; text-decoration:none; }
  .breadcrumb a:hover { text-decoration:underline; }
  .breadcrumb .sep { color:#C4B49A; }
  .eyebrow { display:block; font-size:0.62rem; letter-spacing:0.32em; text-transform:uppercase; color:#8B6C2A; font-weight:700; margin-bottom:1.4rem; }
  .h1 { font-family:'Cormorant Garamond',Georgia,serif; font-size:clamp(2.5rem,4vw,4rem); font-weight:300; line-height:1.12; color:#1C2B1E; }
  .h2 { font-family:'Cormorant Garamond',Georgia,serif; font-size:clamp(1.8rem,3vw,2.6rem); font-weight:300; line-height:1.22; color:#1C2B1E; }
  .h3 { font-family:'Cormorant Garamond',Georgia,serif; font-size:1.45rem; font-weight:500; line-height:1.35; color:#1C2B1E; }
  .lead { font-size:1.08rem; line-height:1.95; color:#3D3328; max-width:42rem; margin-top:1.6rem; }
  .prose { max-width:42rem; }
  .prose p { font-size:1.02rem; line-height:1.9; color:#3D3328; margin-bottom:1.4rem; }
  .prose p:last-child { margin-bottom:0; }
  .prose ul { list-style:none; margin:0 0 1.4rem; padding:0; }
  .prose li { font-size:1.02rem; line-height:1.8; color:#3D3328; padding-left:1.5rem; position:relative; margin-bottom:0.75rem; }
  .prose li::before { content:'—'; position:absolute; left:0; color:#8B6C2A; }
  .prose-strong { font-weight:700; color:#1C2B1E; }
  .section { padding:7rem 0; border-top:1px solid #E8E3DA; }
  .section--flush { border-top:none; }
  .sec-head { display:flex; align-items:baseline; gap:2.2rem; margin-bottom:3rem; }
  .sec-head > div:last-child { max-width:52rem; }
  .roman { font-family:'Cormorant Garamond',Georgia,serif; font-size:3.4rem; font-weight:300; line-height:1; color:rgba(196,180,154,0.55); min-width:4.2rem; }
  .pullquote { border-left:2px solid #8B6C2A; padding:0.5rem 0 0.5rem 2.4rem; font-family:'Cormorant Garamond',Georgia,serif; font-style:italic; font-weight:300; font-size:clamp(1.5rem,2.4vw,2.1rem); line-height:1.45; color:#1C2B1E; max-width:38rem; }
  .pullquote-source { font-family:'Libre Baskerville',Georgia,serif; font-style:normal; font-size:0.62rem; letter-spacing:0.28em; text-transform:uppercase; color:#8B6C2A; margin-top:1.6rem; display:block; }
  .link-rule { display:inline-flex; align-items:center; gap:0.7rem; font-size:0.66rem; letter-spacing:0.24em; text-transform:uppercase; color:#1C2B1E; text-decoration:none; }
  .link-rule:hover { color:#8B6C2A; }
  .arrow-box { width:28px; height:28px; border:1px solid currentColor; display:inline-flex; align-items:center; justify-content:center; font-size:0.8rem; flex-shrink:0; }
  .btn { display:inline-block; padding:1.05rem 2.4rem; background:#1C2B1E; color:#F5F2ED; font-size:0.64rem; letter-spacing:0.24em; text-transform:uppercase; text-decoration:none; border:1px solid #1C2B1E; }
  .btn:hover { background:#8B6C2A; border-color:#8B6C2A; }
  .btn-outline { display:inline-block; padding:1.05rem 2.4rem; background:transparent; color:#1C2B1E; border:1px solid #1C2B1E; font-size:0.64rem; letter-spacing:0.24em; text-transform:uppercase; text-decoration:none; }
  .btn-outline:hover { border-color:#8B6C2A; color:#8B6C2A; }
  .card-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:2.5rem; margin-top:3rem; }
  .card-grid--2 { grid-template-columns:repeat(2,1fr); }
  .card-grid--4 { grid-template-columns:repeat(4,1fr); }
  .card { background:#FFFFFF; border:1px solid #E8E3DA; display:flex; flex-direction:column; }
  .card:hover { border-color:#C4B49A; }
  .card-img { aspect-ratio:16/10; overflow:hidden; background:#E8E3DA; }
  .card-img img { width:100%; height:100%; object-fit:cover; }
  .card-body { padding:1.8rem 1.8rem 2rem; }
  .card-tag { font-size:0.58rem; letter-spacing:0.26em; text-transform:uppercase; color:#8B6C2A; display:block; margin-bottom:0.8rem; }
  .card-title { font-family:'Cormorant Garamond',Georgia,serif; font-size:1.35rem; font-weight:500; color:#1C2B1E; line-height:1.3; }
  .card-meta { font-size:0.72rem; color:#5A5A5A; margin-top:0.6rem; line-height:1.7; }
  .related { border-top:1px solid #C4B49A; padding:5.5rem 0 6rem; background:#F5F2ED; }
  .related-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:2.2rem 3rem; margin-top:2.8rem; }
  .related-item { border:1px solid #E8E3DA; background:#FFFFFF; padding:1.7rem 1.9rem; display:block; text-decoration:none; }
  .related-item:hover { border-color:#8B6C2A; }
  .related-desc { font-size:0.8rem; line-height:1.75; color:#5A5A5A; margin-top:0.9rem; }
  .footer { border-top:1px solid #C4B49A; padding:4.5rem 0 3.5rem; background:#F5F2ED; }
  .footer-grid { display:grid; grid-template-columns:2fr 1fr 1fr; gap:3rem; margin-bottom:1rem; }
  .foot-brand { font-family:'Cormorant Garamond',Georgia,serif; font-size:1.5rem; font-weight:500; color:#1C2B1E; }
  .foot-note { font-size:0.78rem; line-height:1.85; color:#5A5A5A; margin-top:0.9rem; }
  .foot-col ul { list-style:none; padding:0; margin:0; }
  .foot-col li { margin-bottom:0.7rem; }
  .foot-col a { font-size:0.78rem; color:#5A5A5A; text-decoration:none; }
  .foot-col a:hover { color:#8B6C2A; }
  .disclosure { font-size:0.76rem; line-height:1.85; color:#5A5A5A; border-top:1px solid #E8E3DA; padding-top:2rem; margin-top:2rem; max-width:62rem; }
  .disclosure strong { color:#3D3328; }
  .caveat { font-size:0.74rem; line-height:1.8; color:#5A5A5A; border-left:2px solid #C4B49A; padding-left:1.2rem; margin-top:1.4rem; max-width:58rem; }
  .copyright { font-size:0.7rem; color:#5A5A5A; margin-top:2.2rem; }
  .kv { max-width:52rem; border-top:1px solid #E8E3DA; }
  .kv-row { display:grid; grid-template-columns:240px 1fr; border-bottom:1px solid #E8E3DA; }
  .kv-key { padding:0.95rem 0; font-size:0.6rem; letter-spacing:0.22em; text-transform:uppercase; color:#5A5A5A; }
  .kv-val { padding:0.95rem 0; font-size:0.94rem; color:#3D3328; }
  .numbered { list-style:none; padding:0; margin:0; counter-reset:mvstep; max-width:52rem; }
  .numbered li { counter-increment:mvstep; display:grid; grid-template-columns:4.5rem 1fr; gap:2rem; padding:2.2rem 0; border-top:1px solid #E8E3DA; }
  .numbered li::before { content:counter(mvstep,decimal-leading-zero); font-family:'Cormorant Garamond',Georgia,serif; font-size:2.2rem; font-weight:300; color:rgba(196,180,154,0.7); line-height:1.1; }
  .numbered .n-title { font-family:'Cormorant Garamond',Georgia,serif; font-size:1.3rem; font-weight:500; color:#1C2B1E; margin-bottom:0.6rem; }
  .numbered .n-body { font-size:0.96rem; line-height:1.85; color:#3D3328; }
  .faq-item { border-top:1px solid #E8E3DA; padding:2.2rem 0; max-width:52rem; }
  .faq-q { font-family:'Cormorant Garamond',Georgia,serif; font-size:1.4rem; font-weight:500; color:#1C2B1E; margin-bottom:0.8rem; }
  .faq-a { font-size:0.98rem; line-height:1.85; color:#3D3328; }
  .form-grid { display:grid; grid-template-columns:1fr 1fr; gap:1.6rem; max-width:56rem; margin-top:2.5rem; }
  .field { display:flex; flex-direction:column; gap:0.5rem; }
  .field--full { grid-column:1 / -1; }
  .field label { font-size:0.6rem; letter-spacing:0.22em; text-transform:uppercase; color:#5A5A5A; }
  .field input, .field select, .field textarea { background:#FFFFFF; border:1px solid #C4B49A; padding:0.9rem 1rem; font-family:'Libre Baskerville',Georgia,serif; font-size:0.9rem; color:#3D3328; border-radius:0; width:100%; }
  .field input:focus, .field select:focus, .field textarea:focus { outline:none; border-color:#8B6C2A; }
  .form-note { font-size:0.72rem; color:#5A5A5A; line-height:1.75; margin-top:1.4rem; max-width:56rem; }
  .sources { list-style:none; padding:0; margin:1.5rem 0 0; max-width:52rem; }
  .sources li { font-size:0.78rem; color:#5A5A5A; line-height:1.8; padding-left:1.4rem; position:relative; margin-bottom:0.5rem; }
  .sources li::before { content:'—'; position:absolute; left:0; color:#C4B49A; }
  .empty-note { border:1px solid #C4B49A; background:#FFFFFF; padding:2.4rem; max-width:52rem; margin-top:2.5rem; }
  .empty-note p { font-size:0.94rem; line-height:1.85; color:#5A5A5A; }
  @media (max-width:1024px) {
    .card-grid, .card-grid--4 { grid-template-columns:repeat(2,1fr); }
    .footer-grid { grid-template-columns:1fr 1fr; }
  }
  @media (max-width:768px) {
    .hero { padding:4rem 0 3.5rem; }
    .section { padding:4rem 0; }
    .related { padding:4rem 0; }
    .card-grid, .card-grid--2, .card-grid--4 { grid-template-columns:1fr; }
    .related-grid { grid-template-columns:1fr; }
    .form-grid { grid-template-columns:1fr; }
    .footer-grid { grid-template-columns:1fr; }
    .sec-head { flex-direction:column; gap:0.8rem; }
    .numbered li { grid-template-columns:3rem 1fr; gap:1.1rem; }
    .kv-row { grid-template-columns:1fr; gap:0.2rem; }
  }
  .verify-note { border:1px solid #C4B49A; border-left:2px solid #8B6C2A; background:#FFFFFF; padding:1.8rem 2rem; margin-top:2.5rem; max-width:52rem; }
  .verify-note p { font-size:0.78rem; line-height:1.85; color:#5A5A5A; }
`;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug, configurationSlug } = await params;
  const doc = (await client.fetch(METADATA_QUERY, { devSlug: slug, configSlug: configurationSlug })) as ConfigDetail | null;
  if (!doc) return { title: 'Apartment configuration | Murivest United Kingdom' };
  const title = doc.seoTitle ?? `${doc.title} | Murivest United Kingdom`;
  const description = (
    doc.metaDescription
    ?? doc.availabilitySummary
    ?? doc.priceDescription
    ?? `${doc.title} at ${doc.parentDevelopment?.developmentName ?? 'a Murivest development'} — sizes, published pricing, availability and individual units, from Murivest Group Ltd’s managed dataset.`
  ).slice(0, 175);
  return {
    title,
    description,
    alternates: { canonical: `${SITE_URL}/united-kingdom/developments/${slug}/${configurationSlug}` },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/united-kingdom/developments/${slug}/${configurationSlug}`,
      type: 'website',
      siteName: 'Murivest United Kingdom',
    },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export default async function ConfigurationDetailPage({ params }: Params) {
  const { slug, configurationSlug } = await params;
  const config = (await client.fetch(CONFIG_QUERY, { devSlug: slug, configSlug: configurationSlug })) as ConfigDetail | null;
  if (!config) notFound();

  const canonical = `${SITE_URL}/united-kingdom/developments/${slug}/${configurationSlug}`;
  const parent = config.parentDevelopment ?? null;
  const parentHref = parent?.slug?.current ? `/united-kingdom/developments/${parent.slug.current}` : '/united-kingdom/developments';
  const units = Array.isArray(config.units) ? config.units : [];
  const features = Array.isArray(config.features) ? config.features : [];
  const jsonLd = buildJsonLd(config, canonical);

  const overviewRows = buildRows([
    ['Configuration type', config.configurationType],
    ['Bedrooms', typeof config.bedroomCount === 'number' ? countLabel(config.bedroomCount, 'bedroom', 'bedrooms') : null],
    ['Bathrooms', typeof config.bathroomCount === 'number' ? countLabel(config.bathroomCount, 'bathroom', 'bathrooms') : null],
    ['Internal area', areaRange(config.minimumArea, config.maximumArea, config.areaUnit)],
  ]);

  const pricingRows = buildRows([
    ['Price range', priceRange(config.startingPrice, config.maximumPrice, config.currency)],
  ]);

  const rentalRows = buildRows([
    ['Target monthly rent (Estimate)', priceRange(config.targetMonthlyRentMinimum, config.targetMonthlyRentMaximum, config.currency)],
  ]);

  const chargesRows = buildRows([
    ['Tenure', config.tenure],
    ['Service charge', config.serviceCharge],
    ['Ground rent', config.groundRent],
    ['Completion information', config.completionInformation],
  ]);

  return (
    <div className="mv-uk">
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&display=swap" />
      <style>{STYLE_BLOCK}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="hero">
        <div className="page-container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span className="sep">/</span>
            <Link href="/united-kingdom">United Kingdom</Link><span className="sep">/</span>
            <Link href="/united-kingdom/developments">Developments</Link><span className="sep">/</span>
            <Link href={parentHref}>{parent?.developmentName ?? 'Development'}</Link><span className="sep">/</span>
            <span>{config.title}</span>
          </nav>
          <span className="eyebrow">United Kingdom — Apartment configuration</span>
          <h1 className="h1">{config.title}</h1>
          <p className="lead">{config.title} is an apartment configuration at {parent?.developmentName ?? 'this development'}. This page records the configuration’s sizes, published pricing, availability and the individual units released within it; the scheme’s full profile is published on the development page rather than repeated here.</p>
          <div className="hero-ctas">
            <Link href="/united-kingdom/contact" className="btn">Enquire about this configuration</Link>
          </div>
        </div>
      </header>

      <section className="section section--flush">
        <div className="page-container">
          <div className="sec-head">
            <div className="roman">I</div>
            <div>
              <span className="eyebrow">The configuration</span>
              <h2 className="h2">Configuration overview</h2>
            </div>
          </div>
          <div style={{ marginBottom: '2.5rem' }}>
            <KvRows rows={overviewRows} />
          </div>
          {config.description && config.description.length > 0 ? (
            <PortableText blocks={config.description} />
          ) : null}
        </div>
      </section>

      <section className="section">
        <div className="page-container">
          <div className="sec-head">
            <div className="roman">II</div>
            <div>
              <span className="eyebrow">Commercials</span>
              <h2 className="h2">Pricing</h2>
            </div>
          </div>
          {pricingRows.length > 0 ? (
            <div style={{ marginBottom: '2.5rem' }}>
              <KvRows rows={pricingRows} />
            </div>
          ) : null}
          <div className="prose">
            <p>{config.priceDescription ? <>{config.priceDescription} </> : null}Pricing is shown as supplied for this configuration and is subject to change as units are released or reserved. Where a unit carries its own published price, it is stated on the unit page rather than repeated here, and the position at reservation is confirmed in the legal work.</p>
          </div>
        </div>
      </section>

      {config.availabilitySummary ? (
        <section className="section">
          <div className="page-container">
            <div className="sec-head">
              <div className="roman">III</div>
              <div>
                <span className="eyebrow">Position</span>
                <h2 className="h2">Availability</h2>
              </div>
            </div>
            <div className="prose">
              <p>{config.availabilitySummary}</p>
              <p>Availability changes as units are released, reserved or completed, so the position shown is the one recorded at publication. The current position is confirmed through the enquiry route before any commitment.</p>
            </div>
          </div>
        </section>
      ) : null}

      {features.length > 0 ? (
        <section className="section">
          <div className="page-container">
            <div className="sec-head">
              <div className="roman">IV</div>
              <div>
                <span className="eyebrow">Specification</span>
                <h2 className="h2">Features</h2>
              </div>
            </div>
            <div className="prose">
              <ul>
                {features.map((item, index) => <li key={index}>{item}</li>)}
              </ul>
              <p>Features are listed as supplied for this configuration. The finished specification for an individual unit is confirmed in the reservation documentation, and any variation between units within the configuration is stated there.</p>
            </div>
          </div>
        </section>
      ) : null}

      <section className="section">
        <div className="page-container">
          <blockquote className="pullquote">Principal Intelligence in Institutional Real Estate.</blockquote>
        </div>
      </section>

      {config.floorPlan ? (
        <section className="section">
          <div className="page-container">
            <div className="sec-head">
              <div className="roman">V</div>
              <div>
                <span className="eyebrow">Layout</span>
                <h2 className="h2">Floor plan</h2>
              </div>
            </div>
            <figure className="card-img" style={{ maxWidth: '52rem' }}>
              <img src={urlFor(config.floorPlan).width(1200).url()} alt={`${config.title} floor plan`} loading="lazy" />
            </figure>
            <p className="caveat">The floor plan is reproduced as supplied. It is indicative of the published layout rather than a warranty of the finished arrangement; dimensions are confirmed in the reservation documentation.</p>
          </div>
        </section>
      ) : null}

      {rentalRows.length > 0 ? (
        <section className="section">
          <div className="page-container">
            <div className="sec-head">
              <div className="roman">VI</div>
              <div>
                <span className="eyebrow">Indicative income</span>
                <h2 className="h2">Rental estimates</h2>
              </div>
            </div>
            <div style={{ marginBottom: '2.5rem' }}>
              <KvRows rows={rentalRows} />
            </div>
            <div className="prose">
              <p>The figures above are target monthly rents and are labelled as estimates. They are not contracted rents, and no rental performance is assured; actual rents depend on the letting market at the time, the condition of the unit and the management arrangement in place.</p>
            </div>
            {config.rentalEstimateDisclaimer ? (
              <p className="caveat">{config.rentalEstimateDisclaimer}</p>
            ) : null}
          </div>
        </section>
      ) : null}

      {chargesRows.length > 0 ? (
        <section className="section">
          <div className="page-container">
            <div className="sec-head">
              <div className="roman">VII</div>
              <div>
                <span className="eyebrow">Ownership</span>
                <h2 className="h2">Tenure, charges and completion</h2>
              </div>
            </div>
            <div style={{ marginBottom: '2.5rem' }}>
              <KvRows rows={chargesRows} />
            </div>
            <div className="prose">
              <p>Tenure, service charge and ground rent are stated as supplied for this configuration and are confirmed during due diligence. Tenure regimes differ across England, Wales, Scotland and Northern Ireland, so the tenure governing this configuration is read against its own jurisdiction rather than assumed from general rules.</p>
            </div>
          </div>
        </section>
      ) : null}

      <section className="section">
        <div className="page-container">
          <div className="sec-head">
            <div className="roman">VIII</div>
            <div>
              <span className="eyebrow">Units</span>
              <h2 className="h2">Units within this configuration</h2>
            </div>
          </div>
          <div className="prose">
            <p>Where individual units of this configuration have been released, they are listed below as supplied. Each unit links to its own page, which records the unit’s reference details, price and availability, and links back to this configuration.</p>
          </div>
          {units.length > 0 ? (
            <ol className="numbered" style={{ marginTop: '3rem' }}>
              {units.map((unit) => (
                <li key={unit.slug.current}>
                  <div>
                    <p className="n-title">
                      <Link href={`/united-kingdom/properties/${unit.slug.current}`} style={{ textDecoration: 'none' }}>{unit.unitTitle}</Link>
                    </p>
                    <p className="n-body">
                      {joinMeta([
                        unit.unitNumber,
                        unit.availabilityStatus,
                        typeof unit.price === 'number' ? fmtGBP(unit.price, unit.currency) : null,
                      ]) || 'Unit details are published on the unit page.'}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          ) : (
            <div className="empty-note">
              <p>Records for this category are published from Murivest Group Ltd’s managed dataset as engagements and authorisations permit. Registered clients receive fuller access through the Investor Suite. To discuss current availability, contact the United Kingdom desk.</p>
            </div>
          )}
        </div>
      </section>

      <section className="section">
        <div className="page-container">
          <div className="sec-head">
            <div className="roman">IX</div>
            <div>
              <span className="eyebrow">The scheme</span>
              <h2 className="h2">The parent development</h2>
            </div>
          </div>
          <div className="prose">
            <p>This configuration sits within {parent?.developmentName ?? 'the parent development'}. The development page carries the scheme’s description, amenities, transport connections, gallery and the configurations released alongside this one; this page does not repeat that content.</p>
          </div>
          {parent ? (
            <div style={{ marginTop: '2.5rem' }}>
              <KvRows rows={buildRows([
                ['Location', joinMeta([parent.locality, parent.city])],
                ['Development status', parent.developmentStatus],
              ])} />
            </div>
          ) : null}
          <p style={{ marginTop: '1.5rem' }}>
            <Link href={parentHref} className="link-rule">View {parent?.developmentName ?? 'the development'} <span className="arrow-box">&#8599;</span></Link>
          </p>
          <VerificationNote />
        </div>
      </section>

      <section className="related">
        <div className="page-container">
          <span className="eyebrow">Related</span>
          <h2 className="h2">Related pages</h2>
          <div className="related-grid">
            <Link href={parentHref} className="related-item">
              <span className="link-rule">{parent?.developmentName ?? 'Parent development'} <span className="arrow-box">&#8599;</span></span>
              <p className="related-desc">The master development page: description, amenities, gallery and sibling configurations.</p>
            </Link>
            <Link href="/united-kingdom/developments" className="related-item">
              <span className="link-rule">Developments <span className="arrow-box">&#8599;</span></span>
              <p className="related-desc">The full schedule of developments published by the United Kingdom desk.</p>
            </Link>
            <Link href="/united-kingdom/apartments-for-sale" className="related-item">
              <span className="link-rule">Apartments for sale <span className="arrow-box">&#8599;</span></span>
              <p className="related-desc">Apartment availability published across the locations the desk covers.</p>
            </Link>
            <Link href="/united-kingdom/buy/new-build-apartments" className="related-item">
              <span className="link-rule">New-build apartments <span className="arrow-box">&#8599;</span></span>
              <p className="related-desc">Buying new build: the process, warranties and considerations that differ from existing stock.</p>
            </Link>
            <Link href="/united-kingdom/property-guides/buying-process" className="related-item">
              <span className="link-rule">Buying process guide <span className="arrow-box">&#8599;</span></span>
              <p className="related-desc">The stages of a United Kingdom property transaction, from enquiry to completion.</p>
            </Link>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="page-container">
          <div className="footer-grid">
            <div>
              <p className="foot-brand">Murivest Group Ltd</p>
              <p className="foot-note">Principal Intelligence in Institutional Real Estate. Commercial real estate services across East Africa, the United Kingdom, the United Arab Emirates and international markets.</p>
            </div>
            <div className="foot-col">
              <span className="card-tag">United Kingdom</span>
              <ul>
                <li><Link href="/united-kingdom/about">About</Link></li>
                <li><Link href="/united-kingdom/services">Services</Link></li>
                <li><Link href="/united-kingdom/listings">Listings</Link></li>
                <li><Link href="/united-kingdom/locations">Locations</Link></li>
                <li><Link href="/united-kingdom/sectors">Sectors</Link></li>
                <li><Link href="/united-kingdom/research">Research</Link></li>
              </ul>
            </div>
            <div className="foot-col">
              <span className="card-tag">Engagement</span>
              <ul>
                <li><Link href="/united-kingdom/invest">Invest</Link></li>
                <li><Link href="/united-kingdom/sell">Sell</Link></li>
                <li><Link href="/united-kingdom/contact">Contact</Link></li>
                <li><Link href="/united-kingdom/book-consultation">Book consultation</Link></li>
                <li><Link href="/united-kingdom/faq">Frequently asked questions</Link></li>
                <li><Link href="/united-kingdom/legal/regulatory-disclosures">Regulatory disclosures</Link></li>
              </ul>
            </div>
          </div>
          <p className="disclosure"><strong>Murivest Group Ltd</strong> provides commercial real estate services — brokerage, property and asset management, and investment property services — across East Africa, the United Kingdom, the United Arab Emirates and international markets. Murivest does not pool capital, operate collective investment schemes, or offer unlicensed financial products. All engagements are by mandate only and subject to KYC/AML verification.</p>
          <p className="caveat">Views on price and yield are not formal valuations and must not be relied upon as such. Formal advice will be explicitly stated with its basis, purpose and limitations.</p>
          <p className="copyright">© {new Date().getFullYear()} Murivest Group Ltd. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
