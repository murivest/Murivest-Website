import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';
import { client } from '@/sanity/lib/client';

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400'],
  display: 'swap',
});

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/apartments-for-sale';
const PAGE_NAME = 'Apartments for Sale in the United Kingdom';

export const metadata: Metadata = {
  title: 'Apartments for Sale in the United Kingdom | Murivest',
  description: 'Apartments for sale across the United Kingdom, presented as configuration records with sizes, prices and development context, from studios to penthouses.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/apartments-for-sale' },
  openGraph: {
    title: 'Apartments for Sale in the United Kingdom | Murivest',
    description: 'Apartments for sale across the United Kingdom, presented as configuration records with sizes, prices and development context, from studios to penthouses.',
    url: 'https://murivest.com/united-kingdom/apartments-for-sale',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Apartments for Sale in the United Kingdom | Murivest',
    description: 'Apartments for sale across the United Kingdom, presented as configuration records with sizes, prices and development context, from studios to penthouses.',
  },
};

const FAQS = [
  {
    q: 'What is an apartment configuration record?',
    a: 'A configuration record describes one apartment type released within a residential development: its configuration type, bedroom and bathroom counts, price guidance where the development publishes it, and an availability summary. Records are published from Murivest Group Ltd\u2019s managed dataset as engagements and authorisations permit, and each links to its parent development\u2019s page.',
  },
  {
    q: 'Are the prices shown on the cards asking prices?',
    a: 'Where a record supplies a starting price or a maximum price, the figure is shown exactly as published, as guidance for that configuration. It is not a formal valuation, and the full cost of purchase sits outside it \u2014 transaction taxes, legal fees and, where the tenure is leasehold, service charges and ground rent. Pricing is confirmed on the configuration detail page or through an enquiry.',
  },
  {
    q: 'What tenure do apartments in the United Kingdom hold?',
    a: 'Most apartments in the United Kingdom are held leasehold, which is common for multi-occupied buildings; commonhold exists for some buildings in England and Wales, and Scotland and Northern Ireland apply their own tenure frameworks. The lease or title should be reviewed by a solicitor before any commitment is made.',
  },
  {
    q: 'How do I receive fuller particulars or arrange a viewing?',
    a: 'Enquiries are received through the contact page and are qualified against the stated requirement, so the response is built around what is sought rather than around browsing. Registered clients receive fuller access through the Investor Suite, and engagements that develop into formal instructions are subject to KYC and AML verification.',
  },
];

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', name: 'Murivest Group Ltd', url: SITE_URL, slogan: 'Principal Intelligence in Institutional Real Estate' },
    { '@type': 'WebPage', name: PAGE_NAME, url: `${SITE_URL}${PAGE_PATH}` },
    { '@type': 'CollectionPage', name: PAGE_NAME, url: `${SITE_URL}${PAGE_PATH}` },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'United Kingdom', item: `${SITE_URL}/united-kingdom` },
      { '@type': 'ListItem', position: 3, name: 'Apartments for Sale', item: `${SITE_URL}${PAGE_PATH}` },
    ] },
    { '@type': 'FAQPage', mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ],
};

const CONFIG_QUERY = `*[_type == "ukApartmentConfiguration" && (!(defined(publicationStatus)) || publicationStatus != "archived")] | order(_createdAt desc) { title, slug, configurationType, bedroomCount, bathroomCount, startingPrice, maximumPrice, currency, availabilitySummary, parentDevelopment->{ developmentName, slug, city, region } }`;

type ApartmentConfiguration = {
  title: string;
  slug: { current: string };
  configurationType?: string | null;
  bedroomCount?: number | null;
  bathroomCount?: number | null;
  startingPrice?: number | null;
  maximumPrice?: number | null;
  currency?: string | null;
  availabilitySummary?: string | null;
  parentDevelopment?: {
    developmentName: string;
    slug: { current: string };
    city?: string | null;
    region?: string | null;
  } | null;
};

export const revalidate = 300;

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

/* ─── PAGE DATA HELPERS ───────────────────────────────────────── */

function formatPrice(value: number, currency?: string | null): string {
  return new Intl.NumberFormat('en-GB', { style: 'currency', currency: currency || 'GBP', maximumFractionDigits: 0 }).format(value);
}

function priceLine(c: ApartmentConfiguration): string | null {
  const start = typeof c.startingPrice === 'number' && Number.isFinite(c.startingPrice) ? c.startingPrice : null;
  const max = typeof c.maximumPrice === 'number' && Number.isFinite(c.maximumPrice) ? c.maximumPrice : null;
  if (start !== null && max !== null) return `${formatPrice(start, c.currency)} – ${formatPrice(max, c.currency)}`;
  if (start !== null) return `From ${formatPrice(start, c.currency)}`;
  if (max !== null) return `Up to ${formatPrice(max, c.currency)}`;
  return null;
}

function ConfigurationCard({ c }: { c: ApartmentConfiguration }) {
  const devSlug = c.parentDevelopment?.slug?.current;
  const configSlug = c.slug?.current;
  const href = devSlug && configSlug ? `/united-kingdom/developments/${devSlug}/${configSlug}` : null;
  const specs = [
    typeof c.bedroomCount === 'number' ? `${c.bedroomCount} ${c.bedroomCount === 1 ? 'bedroom' : 'bedrooms'}` : null,
    typeof c.bathroomCount === 'number' ? `${c.bathroomCount} ${c.bathroomCount === 1 ? 'bathroom' : 'bathrooms'}` : null,
  ].filter(Boolean).join(' · ');
  const price = priceLine(c);
  const devLine = [c.parentDevelopment?.developmentName, c.parentDevelopment?.city].filter(Boolean).join(' · ');
  const inner = (
    <>
      <div className="mb-3 flex items-center gap-3">
        <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#8B7355]">
          {c.configurationType || 'Apartment configuration'}
        </span>
        <span className="h-[1px] w-3 bg-[#E5E2DC]" aria-hidden="true" />
        <span className="text-[11px] text-[#5A5A5A]/70">
          {specs || 'United Kingdom'}
        </span>
      </div>
      <h3
        className={`${SEASONS} mb-3 text-[19px] leading-[1.35] text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8B7355]`}
      >
        {c.title}
      </h3>
      {price ? <p className="tnr mt-1 text-[13px] leading-[1.7] text-[#5A5A5A]">{price}</p> : null}
      {devLine ? <p className="tnr mt-1 text-[13px] leading-[1.7] text-[#5A5A5A]">{devLine}</p> : null}
      {c.availabilitySummary ? <p className="tnr mt-1 text-[13px] leading-[1.7] text-[#5A5A5A]">{c.availabilitySummary}</p> : null}
    </>
  );
  const cls = `group block ${FOCUS}`;
  return href ? (
    <Link href={href} className={cls}>{inner}</Link>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

const INLINE_LINK = 'text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]';

/* ─── MAIN PAGE ───────────────────────────────────────────────── */

export default async function ApartmentsForSaleHubPage() {
  const configurations = (await client.fetch<ApartmentConfiguration[]>(CONFIG_QUERY)) || [];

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
              <span className="text-white/80">Apartments for Sale</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Apartments for sale</Eyebrow>
              <h1 className={H1}>Apartments for Sale in the United Kingdom</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Apartments for sale in the United Kingdom are published here as configuration records: the apartment types released within residential developments, each carrying its room counts, price guidance and availability summary as supplied. This page explains what the records describe, gathers the configurations currently published, and provides guidance for each size from studios to penthouses.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                  Enquire about an apartment
                </Link>
                <Link href="/united-kingdom/developments" className={BTN_GHOST_DARK}>
                  Browse developments
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            I — THE CONFIGURATION DATASET (dark manifesto)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Availability</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>The configuration dataset</h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  A configuration record is the dataset’s unit of apartment availability. Each record is published within a parent development and describes one apartment type — a studio plan, a one-bedroom plan, a penthouse — with the fields the development supplies: configuration type, bedroom and bathroom counts, a starting price or a price range where guidance is published, and an availability summary in the record’s own words. Records are publication-managed: they appear as engagements and authorisations permit, and they are withdrawn when archived.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  The cards below show every configuration currently published across the United Kingdom, newest first. Prices appear only where a record supplies them, and an empty field is shown as empty rather than estimated. Each card links through to the configuration’s detail page inside its parent development, where the fuller record is held.
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  <div className="py-6 first:pt-0 last:pb-0">
                    <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#C9A87C]">
                      Murivest Group Ltd
                    </p>
                    <p
                      className={`${SEASONS} mt-4 text-2xl italic leading-[1.35] text-[#F8F7F4] md:text-[1.7rem]`}
                    >
                      Principal Intelligence in Institutional Real Estate.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            II — CONFIGURATIONS PUBLISHED (record grid)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Availability</Eyebrow>
              <h2 className={H2}>Configurations currently published</h2>
            </div>

            <KVTable
              className="mt-14"
              rows={[
                { k: 'Record', v: 'One apartment type released within a residential development, published within its parent development.' },
                { k: 'Specification', v: 'Configuration type, bedroom and bathroom counts — from studios to penthouses.' },
                { k: 'Price guidance', v: 'A starting price or a price range where the development publishes it, shown exactly as supplied and never estimated.' },
                { k: 'Availability', v: 'The record’s own availability summary, shown in the record’s own words.' },
              ]}
            />

            {configurations.length > 0 ? (
              <div className="mt-14 grid gap-8 border-t border-[#E5E2DC] pt-14 md:grid-cols-3 lg:gap-10">
                {configurations.map(c => <ConfigurationCard key={c.slug?.current || c.title} c={c} />)}
              </div>
            ) : (
              <EmptyNote />
            )}
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            III — STUDIOS
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Apartment types</Eyebrow>
              <h2 className={H2}>Studios</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>A studio apartment is a self-contained home in which the sleeping, living and cooking functions share a single room, with the bathroom enclosed separately. The format trades internal subdivision for efficiency: less area is given to walls, hallways and doors, so a modest footprint can still deliver a complete home. Studios are usually the smallest configuration published within a development and are often released in the greatest numbers.</p>
              <p>For buyers, the questions are practical rather than sentimental. How the kitchen is positioned decides whether the room can be lived in comfortably as well as presented well; storage decides whether one room can absorb a household’s belongings; and the aspect — outlook, floor and light — shapes daily experience more than it would in a larger flat. Because the purchase price is smaller, the fixed costs attached to the building carry proportionally more weight: service charge, ground rent and the quality of management deserve as much attention as the headline price.</p>
              <p>Studios are bought as first homes and as rental assets, and the same discipline serves both. Read the configuration record, confirm the internal area, and test the full cost of ownership against the price before proceeding.</p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            IV — ONE-BEDROOM APARTMENTS
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Apartment types</Eyebrow>
              <h2 className={H2}>One-bedroom apartments</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>A one-bedroom apartment separates the sleeping space from the living space, giving the format most buyers mean when they describe a flat. The additional wall is a small sacrifice of area, and in return the home gains a private bedroom, a reception room that receives guests without exposing the bed, and a layout that ages better with changing circumstances.</p>
              <p>This is the size at which buyer intent broadens. Single professionals read one-bedroom stock as a first step on the ladder; couples read it as a shared home; and investors read it as the configuration with the broadest rental audience, because a separate bedroom suits more households than a studio does. Those are different motives arriving at the same door, and each is legitimate for its own reasons.</p>
              <p>The practical checks stay the same at every size. Confirm the internal area rather than inferring it from the room count, read the service charge and any ground rent in the lease, and look at how the building is run — the answer shows in the common parts. Where the configuration record supplies prices and availability, they appear on the cards above exactly as published.</p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            V — TWO-BEDROOM APARTMENTS
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Apartment types</Eyebrow>
              <h2 className={H2}>Two-bedroom apartments</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>A two-bedroom apartment provides two separate sleeping rooms alongside shared living space, and it is the configuration around which much of the United Kingdom’s apartment market turns. The second bedroom is the pivot: it serves a child, a guest, a home office or a second occupier, which is why the format is searched by families, by sharers and by investors at the same time.</p>
              <p>For households, the questions concern fit rather than format. Whether the second bedroom takes a double bed and furniture or only a desk decides how long the home will serve; the position of the bathrooms decides whether a family morning runs smoothly; and storage, aspect and the building’s common parts decide how the home is experienced daily. For investors, the same record answers a different question: whether the configuration will attract and hold tenants across changing conditions, which depends on the development’s management and on the district as much as on the unit itself.</p>
              <p>Where a development publishes prices for its two-bedroom configurations, they appear on the cards above as supplied. Where it publishes availability, read that summary as the record’s own statement of position rather than as a judgement about the wider market.</p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            VI — THREE-BEDROOM APARTMENTS
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Apartment types</Eyebrow>
              <h2 className={H2}>Three-bedroom apartments</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>A three-bedroom apartment is family housing delivered at scale: three separate sleeping rooms, usually two bathrooms where the development has planned for families, and living space sized for occupation by a household rather than by an individual. Within city developments the format is scarcer than the smaller units, because three-bedroom plans take a proportionally larger share of a floor plate, and developers weigh that share against the demand for smaller stock.</p>
              <p>Buyers of three-bedroom apartments are usually choosing between this format and a house. The apartment trades the garden and the private entrance for the building’s amenities, its security and its management, and for a location that a house of the same budget might not reach. That trade is the whole decision: what the household gains from the building, and what it gives up, should both be stated plainly before commitment.</p>
              <p>The costs deserve early attention. Service charges on larger configurations are larger, and the lease obligations — consents, alterations, and the keeping of pets where permitted — bind a family home in ways a freehold house does not. Where records supply prices and availability for three-bedroom configurations, they are shown above as published.</p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            VII — PENTHOUSES
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Apartment types</Eyebrow>
              <h2 className={H2}>Penthouses</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>A penthouse configuration occupies the uppermost floor of a development, or a distinct portion of it, and is planned differently from the floors beneath: larger areas, fewer units per floor, private outdoor space where the building provides it, and usually the best aspect the structure can offer. Within the dataset, penthouses are identified by their configuration records rather than by marketing labels, so the room counts and prices shown are the record’s own.</p>
              <p>For many buyers, a penthouse names something more than a floor position. It marks a stage reached — the home that required the career, the capital and the patience to be in a position to choose it. That aspiration is worth naming because it shapes the decision: a purchase made at this level is judged over years, so the questions are those of an owner rather than of a purchaser. How is the building run, how is the service charge governed, how will the configuration read at resale, and how private will the ownership remain? Evidence, not enthusiasm, is what the decision should rest on.</p>
              <p>Because penthouses are few, their market is correspondingly narrow, and resale liquidity deserves explicit thought before the purchase rather than after it. The configuration record — area, rooms, price guidance and availability — is the factual core of that judgement; the configuration detail page and an enquiry supply the rest.</p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            VIII — NEW-BUILD DEVELOPMENTS
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Sources of stock</Eyebrow>
              <h2 className={H2}>New-build developments</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>New-build apartments are sold directly by or on behalf of the developer, either off plan before completion or from stock in a recently finished building. The format carries advantages older stock cannot match — a modern specification, a building warranty, and years in which major maintenance is someone else’s responsibility — and it carries questions that older stock does not raise.</p>
              <p>The first question is the building’s administration. A new development is handed to a management structure the buyer joins rather than inherits: the service charge budget is new, the reserve fund starts near zero, and the way the managing agent responds to defects is learned rather than known. The second is the unit itself: new-build apartments are inspected through snagging, and the inspection is the buyer’s opportunity to record what completion did not finish. The third is comparability: a new-build premium exists, and it should be tested against equivalent older stock nearby, including the works that older stock will need.</p>
              <p>The <Link href="/united-kingdom/buy/new-build-apartments" className={INLINE_LINK}>new-build apartments page</Link> in the buy section develops each of these points in detail, and the <Link href="/united-kingdom/developments" className={INLINE_LINK}>developments section</Link> lists the developments whose configurations are published here.</p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            IX — INVESTMENT APARTMENTS
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Purpose</Eyebrow>
              <h2 className={H2}>Investment apartments</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>An investment apartment is bought for what it produces rather than for what it houses: rental income while it is held, and the prospect of capital appreciation over the period of ownership. The dataset supports that purpose directly, because configuration records describe the unit as an asset — type, area, price guidance and availability — before any tenancy is discussed.</p>
              <p>Yield is where discipline matters most. Any rent a development or its representatives publishes is a target, stated to guide expectations; it is not a contracted income. Gross figures do not establish a net return, and the costs that separate the two — management, voids, service charge, compliance and eventual works — are the buyer’s to weigh. No rental outcome can be promised in advance, and nothing on this page should be read as a forecast. Where an investment judgement needs market evidence, the research section of the site is the proper source, and it cites what it publishes.</p>
              <p>The operational questions follow. Who will manage the tenancy, how the building handles compliance, and what the lease allows a landlord to do are answered by the development and its documents, not by the configuration record. Murivest Group Ltd engages on mandate only, with KYC and AML verification, and the <Link href="/united-kingdom/invest" className={INLINE_LINK}>invest section</Link> sets out how those engagements begin.</p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            X — RISKS AND CONSIDERATIONS
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Trust</Eyebrow>
              <h2 className={H2}>Risks and considerations</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>Buying an apartment concentrates risks that buying a house spreads differently, and naming them is part of the service rather than a caveat to it. The first is overpaying: a configuration price is guidance published with the record, and it should be tested against comparable stock in the same building and district before it is relied upon. The second is the lease: most apartments in the United Kingdom are leasehold, which binds the owner to obligations — service charges, ground rent where it applies, consents for alterations and letting — that a solicitor should read in full before commitment. The third is the building itself: its condition, its safety position and the strength of its management shape the cost of ownership after completion, and none of them shows from the street.</p>
              <p>For investors the register extends. Voids, tenant default and regulatory change sit on top of the ownership costs; financing can be misaligned with the asset if the loan terms and the rental cycle are never tested against each other; and resale liquidity in a specific development is a genuine question rather than an assumption. Transaction costs — taxes, legal fees, surveys and lender charges — arrive before any of it, and they differ across the four jurisdictions of the United Kingdom.</p>
              <p>None of these exposures is hidden; each is discoverable before commitment. The discipline is to price them in, and the pages linked from this one carry the detail.</p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            XI — WHICH JURISDICTION APPLIES
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Tenure</Eyebrow>
              <h2 className={H2}>Which jurisdiction applies</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>The United Kingdom is one market to browse and four jurisdictions to transact in. England, Wales, Scotland and Northern Ireland each operate their own property law, land registration system, transaction taxes and leasehold regime, and a rule that holds in one does not automatically hold in another. Leasehold law in England and Wales differs materially from the Scottish tenure system, Northern Ireland maintains its own registration framework, and commonhold — an alternative to leasehold for multi-occupied buildings — operates in England and Wales rather than across all four nations. Tenure practice for apartments follows these differences: what an owner owns, what they owe annually and what they may alter are answered by the documents of the building’s jurisdiction, not by general rules.</p>
              <p>For transaction taxes specifically, the <Link href="/united-kingdom/property-guides/stamp-duty" className={INLINE_LINK}>stamp duty guide</Link> in the property-guides section sets out the position by nation and points to the official calculators. Whichever jurisdiction a purchase falls within, the practical step is the same: a solicitor practising in that jurisdiction reviews the title, the lease and the taxes before exchange.</p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            XII — FREQUENTLY ASKED QUESTIONS
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-4">
                <Eyebrow>Questions</Eyebrow>
                <h2 className={H2}>Frequently asked questions</h2>
              </div>
              <div className="lg:col-span-8">
                {[
                  {
                    q: 'What is an apartment configuration record?',
                    a: (
                      <>A configuration record describes one apartment type released within a residential development: its configuration type, bedroom and bathroom counts, price guidance where the development publishes it, and an availability summary. Records are published from Murivest Group Ltd’s managed dataset as engagements and authorisations permit, and each links to its parent development’s page.</>
                    ),
                  },
                  {
                    q: 'Are the prices shown on the cards asking prices?',
                    a: (
                      <>Where a record supplies a starting price or a maximum price, the figure is shown exactly as published, as guidance for that configuration. It is not a formal valuation, and the full cost of purchase sits outside it — transaction taxes, legal fees and, where the tenure is leasehold, service charges and ground rent. Pricing is confirmed on the configuration detail page or through an enquiry.</>
                    ),
                  },
                  {
                    q: 'What tenure do apartments in the United Kingdom hold?',
                    a: (
                      <>Most apartments in the United Kingdom are held leasehold, which is common for multi-occupied buildings; commonhold exists for some buildings in England and Wales, and Scotland and Northern Ireland apply their own tenure frameworks. The lease or title should be reviewed by a solicitor before any commitment is made.</>
                    ),
                  },
                  {
                    q: 'How do I receive fuller particulars or arrange a viewing?',
                    a: (
                      <>Enquiries are received through the <Link href="/united-kingdom/contact" className={INLINE_LINK}>contact page</Link> and are qualified against the stated requirement, so the response is built around what is sought rather than around browsing. Registered clients receive fuller access through the Investor Suite, and engagements that develop into formal instructions are subject to KYC and AML verification.</>
                    ),
                  },
                ].map((faq) => (
                  <details key={faq.q} className="group border-b border-[#E5E2DC] py-6 first:border-t">
                    <summary
                      className={`flex list-none cursor-pointer items-start justify-between gap-4 [&::-webkit-details-marker]:hidden ${FOCUS}`}
                    >
                      <span
                        className={`${SEASONS} text-[17px] leading-snug text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8B7355] md:text-[18px]`}
                      >
                        {faq.q}
                      </span>
                      <span
                        aria-hidden="true"
                        className="mt-0.5 text-lg font-light leading-none text-[#8B7355] transition-transform duration-300 group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <p className="tnr mt-4 max-w-2xl text-[14px] leading-[1.85] text-[#5A5A5A]">
                      {faq.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            XIII — RELATED PAGES (numbered index)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Apartments for sale</Eyebrow>
              <h2 className={H2}>Related pages</h2>
            </div>
            <div className="mt-14">
              {[
                { title: 'London', desc: 'Apartment configurations published for the capital, with district guidance and investment considerations.', href: '/united-kingdom/apartments-for-sale/london' },
                { title: 'Developments', desc: 'The developments whose apartment configurations appear across this dataset.', href: '/united-kingdom/developments' },
                { title: 'New-build apartments', desc: 'Guidance on off-plan and newly completed stock, warranties, snagging and management.', href: '/united-kingdom/buy/new-build-apartments' },
                { title: 'Locations', desc: 'City and district pages for the places the dataset publishes.', href: '/united-kingdom/locations' },
                { title: 'Buying an apartment', desc: 'Guidance for apartment buyers: tenure, service charges, costs and process.', href: '/united-kingdom/buy/apartments' },
                { title: 'Apartments to rent', desc: 'Letting paths for tenants and landlords across the same apartment stock.', href: '/united-kingdom/rent/apartments' },
              ].map((l, i) => (
                <IndexRow
                  key={l.href}
                  n={i + 1}
                  title={l.title}
                  desc={l.desc}
                  href={l.href}
                  last={i === 5}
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
