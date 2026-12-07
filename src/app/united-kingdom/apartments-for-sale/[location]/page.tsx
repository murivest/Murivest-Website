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

const CONFIG_QUERY = `*[_type == "ukApartmentConfiguration" && (!(defined(publicationStatus)) || publicationStatus != "archived")] | order(_createdAt desc) { title, slug, configurationType, bedroomCount, bathroomCount, startingPrice, maximumPrice, currency, availabilitySummary, parentDevelopment->{ developmentName, slug, city, region } }`;

const LOCATION_SLUGS_QUERY = `*[_type == "ukDevelopment" && city != null && (!(defined(publicationStatus)) || publicationStatus != "archived")]{ "city": city }`;

export async function generateStaticParams() {
  const locations = await client.fetch<{ city: string }[]>(LOCATION_SLUGS_QUERY);
  const uniqueCities = [...new Set((locations ?? []).map((l) => l.city))];
  return uniqueCities.map((city) => ({ location: city.toLowerCase().replace(/\s+/g, '-') }));
}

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

type Params = { params: Promise<{ location: string }> };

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

function toDisplayName(raw: string): string {
  return raw.split('-').filter(Boolean).map(part => part.charAt(0).toUpperCase() + part.slice(1)).join(' ');
}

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

/* ─── METADATA ────────────────────────────────────────────────── */

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { location } = await params;
  const display = toDisplayName(location);
  const title = `Apartments for Sale in ${display} | Murivest`;
  const description = `Apartments for sale in ${display}, presented as configuration records from the managed dataset, with prices, sizes and development context where published.`;
  return {
    title,
    description,
    alternates: { canonical: `https://murivest.com/united-kingdom/apartments-for-sale/${location}` },
    openGraph: {
      title,
      description,
      url: `https://murivest.com/united-kingdom/apartments-for-sale/${location}`,
      type: 'website',
      siteName: 'Murivest United Kingdom',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

/* ─── MAIN PAGE ───────────────────────────────────────────────── */

export default async function ApartmentsForSaleLocationPage({ params }: Params) {
  const { location } = await params;
  const cityKey = location.toLowerCase();
  const display = toDisplayName(location);
  const configurations = (await client.fetch<ApartmentConfiguration[]>(CONFIG_QUERY)) || [];
  const localConfigurations = configurations.filter(c => c.parentDevelopment?.city?.toLowerCase() === cityKey);

  const PAGE_PATH = `/united-kingdom/apartments-for-sale/${location}`;
  const PAGE_NAME = `Apartments for Sale in ${display}`;

  const FAQS = [
    {
      q: `How are apartments in ${display} selected for this page?`,
      a: `Every configuration whose parent development is recorded in ${display} appears here, drawn from the managed dataset and shown as published. The city name is taken from the development record itself, and the page updates as developments publish new configurations or archive existing ones.`,
    },
    {
      q: 'What do the prices on the cards represent?',
      a: 'Where a record supplies a starting price or a maximum price, the figure is shown exactly as published, as guidance for that configuration. It is not a formal valuation, and the full cost of purchase sits outside it: transaction taxes, legal fees and, where the tenure is leasehold, service charges and ground rent. Pricing is confirmed on the configuration detail page or through an enquiry.',
    },
    {
      q: `Why does the page show no configurations for some locations?`,
      a: 'Because the dataset publishes configuration records as engagements and authorisations permit, some locations have none published yet. The page states that honestly rather than substituting other stock. Registered clients receive fuller access through the Investor Suite, and the contact desk can confirm what is currently held for the location.',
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
        { '@type': 'ListItem', position: 3, name: 'Apartments for Sale', item: `${SITE_URL}/united-kingdom/apartments-for-sale` },
        { '@type': 'ListItem', position: 4, name: PAGE_NAME, item: `${SITE_URL}${PAGE_PATH}` },
      ] },
      { '@type': 'FAQPage', mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  };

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
                href="/united-kingdom/apartments-for-sale"
                className="transition-colors duration-300 hover:text-[#C9A87C]"
              >
                Apartments for Sale
              </Link>
              <span aria-hidden="true" className="h-px w-5 bg-white/25" />
              <span className="text-white/80">{display}</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>{display} — Apartments for sale</Eyebrow>
              <h1 className={H1}>Apartments for Sale in {display}</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Apartments for sale in {display} are published here as configuration records: the apartment types released within residential developments whose records carry {display} as their city. The page gathers every published configuration for {display} in one place, explains how the dataset is assembled, and sets out what buyers should weigh before committing to an apartment here.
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
            I — HOW THIS LOCATION DATASET IS ASSEMBLED (dark manifesto)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Dataset</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>How this location dataset is assembled</h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Every apartment configuration in the dataset belongs to a parent development, and it is the development’s record that carries the city. This page therefore works in one direction: it gathers every published configuration whose parent development is recorded in {display}, and it shows those records together. The city name comes from the record itself, not from the address of this page, so what appears below is what the dataset holds for {display} as written by the developments that published it.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  That design has two consequences worth stating. The first is that the page changes as the dataset changes: configurations appear as developments publish them and are withdrawn when records are archived. The second is that a short page is an honest one — where no configuration has yet been published for {display}, the section below says so and provides the routes to the pages that carry published stock. Nothing is invented to fill the page.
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
            II — CONFIGURATIONS PUBLISHED IN {display} (record grid)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Availability</Eyebrow>
              <h2 className={H2}>Configurations published in {display}</h2>
              <p className={`${BODY} mt-6`}>
                Each card below shows the configuration type, the bedroom and bathroom counts, the price guidance where the record supplies it, the parent development and its city, and the record’s own availability summary. Prices appear only where a record publishes them, and an empty field is shown as empty rather than estimated. Cards link through to the configuration’s detail page inside its parent development.
              </p>
            </div>

            <KVTable
              className="mt-14"
              rows={[
                { k: 'Record', v: `One apartment type released within a residential development whose record carries ${display} as its city.` },
                { k: 'Specification', v: 'Configuration type, bedroom and bathroom counts — from studios to penthouses.' },
                { k: 'Price guidance', v: 'A starting price or a price range where the development publishes it, shown exactly as supplied and never estimated.' },
                { k: 'Availability', v: 'The record’s own availability summary, shown in the record’s own words.' },
              ]}
            />

            {localConfigurations.length > 0 ? (
              <div className="mt-14 grid gap-8 border-t border-[#E5E2DC] pt-14 md:grid-cols-3 lg:gap-10">
                {localConfigurations.map(c => <ConfigurationCard key={c.slug?.current || c.title} c={c} />)}
              </div>
            ) : (
              <EmptyNote />
            )}
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            III — WHAT A CONFIGURATION RECORD DESCRIBES
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Reading the records</Eyebrow>
              <h2 className={H2}>What a configuration record describes</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>A configuration record is compact by design. The configuration type names the format — a studio, a one-bedroom plan, a penthouse or the developer’s own label. The bedroom and bathroom counts describe the unit in numbers. The price fields appear only where the record supplies them: a starting price where the development publishes one, a maximum price where a range exists, each formatted from the record’s own currency. The availability summary is the record’s own statement of position, shown as written rather than translated into a status of our choosing.</p>
              <p>Each card links through to the configuration’s detail page within its parent development. That page carries the fuller record — internal areas, tenure, service charge and ground rent where published, floor plans and the configuration’s description — and it is the proper place to take a shortlist. The development’s own page, reached from the same trail, carries the building-level facts: the developer, the development status and the wider range of configurations.</p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            IV — BUYING AN APARTMENT IN {display}
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Buying</Eyebrow>
              <h2 className={H2}>Buying an apartment in {display}</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>An apartment purchase is simultaneously a home decision and a capital decision, and the balance between the two belongs to the buyer. For a household, the aim is usually concrete: a home that fits the life being built, in a place that holds its appeal because people want to live there. For an investor, it is wealth creation through income and patience. Both motives are legitimate, both are served by the same discipline, and the records above exist so that both begin from facts rather than from presentation.</p>
              <p>The discipline has three parts. Price: a configuration price is guidance published with the record, and it should be tested against comparable stock before it is relied upon. Tenure: apartments in the United Kingdom are commonly leasehold, commonhold exists for some buildings in England and Wales, and Scotland and Northern Ireland apply their own frameworks — the documents of the building’s jurisdiction answer what an owner owns and owes. Costs: transaction taxes, legal fees, surveys and the running costs of the building arrive alongside the price, and the <Link href="/united-kingdom/property-guides/stamp-duty" className={INLINE_LINK}>stamp duty guide</Link> in the property-guides section sets out the tax position by nation.</p>
              <p>Where the dataset holds configurations for {display}, the cards above are the factual starting point. Where it does not yet, the developments section and the enquiry route carry the search forward.</p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            V — RISKS AND CONSIDERATIONS
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Trust</Eyebrow>
              <h2 className={H2}>Risks and considerations</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>The risks of an apartment purchase are knowable before commitment, which is what makes them manageable. Overpaying is the first: a configuration price is guidance, and it should be tested against comparable stock in the same building and district. The lease or title is the second: service charges, ground rent where it applies, consents and the building’s administration bind the owner for the life of the tenure, and the documents should be read in full by a solicitor. The building is the third: its condition, its safety position and the strength of its management shape the cost of ownership after completion, and none of them shows from the street.</p>
              <p>For investors the register extends to voids, tenant default, regulatory change and the alignment of financing with the asset. For buyers based overseas, the currency position, the jurisdiction-correct tax treatment and the arrangements for managing an apartment at a distance belong in the same calculation. Each exposure is priced in advance on a disciplined acquisition, and each is expensive when it is discovered late.</p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            VI — FREQUENTLY ASKED QUESTIONS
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
                    q: `How are apartments in ${display} selected for this page?`,
                    a: (
                      <>Every configuration whose parent development is recorded in {display} appears here, drawn from the managed dataset and shown as published. The city name is taken from the development record itself, and the page updates as developments publish new configurations or archive existing ones.</>
                    ),
                  },
                  {
                    q: 'What do the prices on the cards represent?',
                    a: (
                      <>Where a record supplies a starting price or a maximum price, the figure is shown exactly as published, as guidance for that configuration. It is not a formal valuation, and the full cost of purchase sits outside it: transaction taxes, legal fees and, where the tenure is leasehold, service charges and ground rent. Pricing is confirmed on the configuration detail page or through an enquiry.</>
                    ),
                  },
                  {
                    q: `Why does the page show no configurations for some locations?`,
                    a: (
                      <>Because the dataset publishes configuration records as engagements and authorisations permit, some locations have none published yet. The page states that honestly rather than substituting other stock. Registered clients receive fuller access through the Investor Suite, and the <Link href="/united-kingdom/contact" className={INLINE_LINK}>contact desk</Link> can confirm what is currently held for the location.</>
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
            VII — RELATED PAGES (numbered index)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Apartments for sale</Eyebrow>
              <h2 className={H2}>Related pages</h2>
            </div>
            <div className="mt-14">
              {[
                { title: 'Apartments for sale', desc: 'The United Kingdom hub for apartment configurations, from studios to penthouses.', href: '/united-kingdom/apartments-for-sale' },
                { title: 'London', desc: 'Apartment configurations published for the capital, with district guidance.', href: '/united-kingdom/apartments-for-sale/london' },
                { title: 'Developments', desc: 'The developments whose apartment configurations appear across the dataset.', href: '/united-kingdom/developments' },
                { title: 'Locations', desc: 'City and district pages for the places the dataset publishes.', href: '/united-kingdom/locations' },
                { title: 'New-build apartments', desc: 'Guidance on off-plan and newly completed stock, warranties and management.', href: '/united-kingdom/buy/new-build-apartments' },
              ].map((l, i) => (
                <IndexRow
                  key={l.href}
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
