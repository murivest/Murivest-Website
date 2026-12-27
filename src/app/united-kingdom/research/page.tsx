import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';
import { client } from '@/sanity/lib/client';
import { urlFor } from '@/sanity/lib/image';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/research';
const PAGE_NAME = 'Murivest United Kingdom Research';

export const metadata: Metadata = {
  title: 'UK Property Research and Market Analysis | Murivest United Kingdom',
  description: 'Research publications from the Murivest Group Ltd United Kingdom desk - investment analysis, market reports, case studies and economics, dated and sourced.',
  keywords: [
    'UK property research',
    'UK commercial real estate research',
    'UK apartment investment',
    'buy-to-let apartment UK',
    'UK apartment yields',
    'warehouse investment UK',
    'UK industrial property research',
    'UK logistics property',
    'UK property market analysis',
  ],
  alternates: { canonical: `${SITE_URL}${PAGE_PATH}` },
  openGraph: {
    title: 'UK Property Research and Market Analysis | Murivest United Kingdom',
    description: 'Research publications from the Murivest Group Ltd United Kingdom desk — investment analysis, market reports, case studies and economics, dated and sourced.',
    url: `${SITE_URL}${PAGE_PATH}`,
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'UK Property Research and Market Analysis | Murivest United Kingdom',
    description: 'Research publications from the Murivest Group Ltd United Kingdom desk — investment analysis, market reports, case studies and economics, dated and sourced.',
  },
};

export const revalidate = 300;

const RESEARCH_QUERY = `*[_type == "ukResearch" && (!(defined(publicationStatus)) || publicationStatus != "archived")] | order(coalesce(publicationDate, _createdAt) desc) [0...9] { title, slug, publicationDate, author, researchCategory, executiveSummary, heroImage }`;

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', name: 'Murivest Group Ltd', url: SITE_URL, slogan: 'Principal Intelligence in Institutional Real Estate' },
    { '@type': 'WebPage', name: PAGE_NAME, url: `${SITE_URL}${PAGE_PATH}` },
    { '@type': 'CollectionPage', name: PAGE_NAME, url: `${SITE_URL}${PAGE_PATH}` },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'United Kingdom', item: `${SITE_URL}/united-kingdom` },
      { '@type': 'ListItem', position: 3, name: 'Research', item: `${SITE_URL}${PAGE_PATH}` },
    ] },
  ],
};

type ResearchSummary = {
  title: string;
  slug: { current: string };
  publicationDate?: string | null;
  author?: string | null;
  researchCategory?: string | null;
  executiveSummary?: string | null;
  heroImage?: unknown;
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
        availability, contact the United Kingdom desk.
      </p>
    </div>
  );
}

function ResearchCard({ r }: { r: ResearchSummary }) {
  const img = r.heroImage
    ? urlFor(r.heroImage).width(900).height(560).url()
    : null;
  const href = `/united-kingdom/research/${r.slug.current}`;
  const date = r.publicationDate
    ? new Date(r.publicationDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
    : null;
  const metaLine = [date, r.author].filter(Boolean).join(' · ');
  return (
    <Link href={href} className={`group block ${FOCUS}`}>
      <div className="relative mb-6 aspect-[16/10] overflow-hidden border border-[#E5E2DC] bg-[#EAE7DF]">
        {img ? (
          <img
            src={img}
            alt={r.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : null}
      </div>
      <div className="mb-3 flex items-center gap-3">
        <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#8B7355]">
          {r.researchCategory ?? 'Research'}
        </span>
        {metaLine ? (
          <>
            <span className="h-[1px] w-3 bg-[#E5E2DC]" aria-hidden="true" />
            <span className="text-[11px] text-[#5A5A5A]/70">{metaLine}</span>
          </>
        ) : null}
      </div>
      <h3
        className={`${SEASONS} mb-3 text-[19px] leading-[1.35] text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8B7355]`}
      >
        {r.title}
      </h3>
      {r.executiveSummary ? (
        <p className="tnr text-[13px] leading-[1.7] text-[#5A5A5A]">{r.executiveSummary}</p>
      ) : null}
    </Link>
  );
}

/* ─── PAGE CONTENT ────────────────────────────────────────────── */
const MANIFESTO_PARAS = [
  'The research library is the desk’s published written work on the United Kingdom property market. It exists to put analysis where decisions are made: before an acquisition is priced, before a disposal is timed, before a lease is renegotiated or a portfolio is rebalanced. The publications are organised into nine categories, each of which examines the market from a defined position — capital, occupation, the asset classes themselves, or the economic series that drive them.',
  'The categories are deliberately separated. Investment research addresses allocation and acquisition; commercial property research addresses the income-producing market as a whole; offices, retail, industrial and residential research examine the asset classes individually; market reports gather the periodic readings; case studies write up engagements as authorisations permit; and economics addresses the macroeconomic environment. Keeping the categories distinct keeps the vocabulary of each honest — an office market reading is not an investment recommendation, and a case study is not a market view.',
  'Readers use the library differently. An investor preparing a requirement will start with the investment and economics categories; an owner considering a disposal will want the sector reading for the asset class and the market reports; an occupier will read the category for the space it uses. An investor building a position in the United Kingdom wants the reading that holds when conditions change, and the library is written to be that reading — assembled over time, dated, and comparable across quarters. The contact desk is the route from a reading to a position.',
];

const STANDARDS = [
  {
    title: 'Dated',
    desc: 'Every publication carries the date it was recorded — the publication date shown on the card and on the report itself, with the newest first. Where a publication carries no date, that is shown as the absence it is, and the record is ordered by when it entered the dataset. The date matters because property analysis ages: a reading of occupier demand is a reading of a period, a pricing view is a view of a market at a moment, and neither should be quoted without its date attached.',
  },
  {
    title: 'Sourced',
    desc: 'Sourcing is carried on the record itself. A report’s sources and references are published with the report, so a figure can be traced to the series it came from rather than taken on trust; where a report carries no sources, it makes no sourced claims. This page and the category pages print no figures of their own — the numbers belong to the records, dated and referenced, and to the published series those records cite.',
  },
  {
    title: 'Revised',
    desc: 'Revision is part of the discipline. A published report stands as published; a revised reading is a new publication that can be compared with its predecessor. That is why the library is ordered by date rather than edited in place, and why the reader should always check the date before relying on a view.',
  },
];

const CATEGORIES = [
  { title: 'Investment', desc: 'Allocation, acquisition and income analysis addressed to capital decisions.', href: '/united-kingdom/research/investment' },
  { title: 'Commercial property', desc: 'The income-producing market across offices, retail, industrial and mixed-use assets.', href: '/united-kingdom/research/commercial-property' },
  { title: 'Offices', desc: 'Occupational demand, specification, obsolescence and lease events.', href: '/united-kingdom/research/offices' },
  { title: 'Retail', desc: 'Consumer spending, occupier demand and the formats of retail real estate.', href: '/united-kingdom/research/retail' },
  { title: 'Industrial', desc: 'Logistics, manufacturing space and the demand for modern warehouse stock.', href: '/united-kingdom/research/industrial' },
  { title: 'Residential', desc: 'Housing markets, affordability, supply and the rental market across the four jurisdictions.', href: '/united-kingdom/research/residential' },
  { title: 'Market reports', desc: 'Periodic readings of the market, published as standing records ordered by date.', href: '/united-kingdom/research/market-reports' },
  { title: 'Case studies', desc: 'Engagements written up as authorisations permit, with the method shown intact.', href: '/united-kingdom/research/case-studies' },
  { title: 'Economics', desc: 'Growth, inflation, interest rates and policy traced through to property demand.', href: '/united-kingdom/research/economics' },
];

const READING_PARAS = [
  'Research supports a decision; it does not make the decision, and it is not advice. Nothing in this library constitutes investment, legal, tax or regulatory advice, and no publication is a formal valuation — views on price and yield are opinions with their basis stated, and formal advice will always be explicitly stated with its basis, purpose and limitations.',
  'The reader’s own position matters more than any published view. Yield, financing, taxation and tenure all turn on the asset, the structure and the jurisdiction — England, Wales, Scotland and Northern Ireland each apply their own property law and transaction taxes — so a market reading must be tested against the specific requirement before it is acted on. Where a position is being formed, the desk is the route from the reading to the advice.',
  'Murivest Group Ltd publishes this library as part of its commercial real estate services. The firm does not pool capital, does not operate collective investment schemes and does not offer unlicensed financial products; engagements are by mandate only and subject to KYC/AML verification. Registered clients receive fuller access to the dataset through the Investor Suite.',
];

const RELATED = [
  { title: 'Market outlook', desc: 'The desk’s standing reading of the United Kingdom market and its channels.', href: '/united-kingdom/market-outlook' },
  { title: 'Property listings', desc: 'Current instructions in the dataset, shown as supplied by owners and their representatives.', href: '/united-kingdom/listings' },
  { title: 'Invest', desc: 'How the desk works with investors, from requirement to acquisition.', href: '/united-kingdom/invest' },
  { title: 'Sectors', desc: 'The asset classes the desk covers, each with its own filtered listings.', href: '/united-kingdom/sectors' },
  { title: 'Contact the desk', desc: 'Bring a question formed by the research to the United Kingdom desk.', href: '/united-kingdom/contact' },
];

export default async function ResearchHubPage() {
  const records = await client.fetch<ResearchSummary[]>(RESEARCH_QUERY);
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
              <span className="text-white/80">Research</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Research</Eyebrow>
              <h1 className={H1}>Murivest United Kingdom Research</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Research, as published here, is the written analysis of the Murivest
                Group Ltd United Kingdom desk — reports on investment, the commercial
                property market, offices, retail, industrial and residential assets,
                market reports, case studies and economics. This page explains what the
                library covers and how publications are dated and sourced, and it
                presents the featured reports. Each report is shown with its executive
                summary, author and publication date as recorded, and each category
                links to its filtered view.
              </p>
            </div>
            <div className="hero-reveal-delayed mt-10 flex flex-wrap gap-4">
              <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                Enquire about the research
              </Link>
              <Link href="/united-kingdom/market-outlook" className={BTN_GHOST_DARK}>
                Read the market outlook
              </Link>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            THE LIBRARY — manifesto with the dating and sourcing standards
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>The library</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>What the research library covers</h2>
            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <div className="space-y-6">
                  {MANIFESTO_PARAS.map((para) => (
                    <p key={para.slice(0, 32)} className="tnr text-[14px] leading-[1.95] text-white/75">
                      {para}
                    </p>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#C9A87C]">
                  Dating and sourcing
                </p>
                <h3 className={`${SEASONS} mt-3 text-xl leading-[1.3] text-[#F8F7F4] md:text-2xl`}>
                  How publications are dated and sourced
                </h3>
                <div className="mt-8 divide-y divide-white/10">
                  {STANDARDS.map((pr) => (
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
            FEATURED REPORTS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Featured reports</Eyebrow>
              <h2 className={H2}>The most recent publications</h2>
              <p className={`${BODY} mt-6`}>
                The reports below are the most recent publications across the whole
                library, ordered by publication date. Each card shows the category, the
                date and the author as recorded, with the executive summary beneath, and
                the title links to the full report. The categories set out further down
                this page present each part of the library in full.
              </p>
            </div>
            {items.length > 0 ? (
              <div className="mt-14 grid gap-8 border-t border-[#E5E2DC] pt-14 md:grid-cols-3 lg:gap-10">
                {items.map((r) => (
                  <ResearchCard key={r.slug.current} r={r} />
                ))}
              </div>
            ) : null}
            <EmptyNote />
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            RESEARCH CATEGORIES — numbered index of the nine category pages
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Categories</Eyebrow>
              <h2 className={H2}>Research categories</h2>
              <p className={`${BODY} mt-6`}>
                The library is organised into nine categories, and each is a filtered
                view of the same dataset. Each category page opens with an explanation of
                what that part of the desk examines before the publications are shown, so
                the reader arrives at the records with the framework already in hand.
              </p>
            </div>
            <div className="mt-16">
              {CATEGORIES.map((item, i) => (
                <IndexRow
                  key={item.href}
                  n={i + 1}
                  title={item.title}
                  desc={item.desc}
                  href={item.href}
                  last={i === CATEGORIES.length - 1}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            STATEMENT
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-20 lg:py-28`}>
            <p
              className={`${SEASONS} max-w-3xl text-2xl italic leading-[1.35] text-[#2C2C2C] md:text-3xl`}
            >
              Principal Intelligence in Institutional Real Estate.
            </p>
            <div className="mt-8 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
            <div className="mt-14 max-w-2xl border-l-2 border-[#8B7355] bg-[#F8F7F4] p-8 lg:p-10">
              <p className="tnr text-[13px] leading-[1.9] text-[#5A5A5A]">
                This publication is provided for information only. It does not constitute
                investment, legal, tax or regulatory advice. All data is sourced and dated
                as recorded in the references section. Verify all figures before relying
                on them.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            READING THE LIBRARY WELL
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Risks and considerations</Eyebrow>
              <h2 className={H2}>Reading the library well</h2>
            </div>
            <div className={`${BODY} mt-14 max-w-2xl space-y-6`}>
              {READING_PARAS.map((para) => (
                <p key={para.slice(0, 32)}>{para}</p>
              ))}
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            RELATED PAGES — numbered index
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Related</Eyebrow>
              <h2 className={H2}>Related pages</h2>
            </div>
            <div className="mt-16">
              {RELATED.map((item, i) => (
                <IndexRow
                  key={item.href}
                  n={i + 1}
                  title={item.title}
                  desc={item.desc}
                  href={item.href}
                  last={i === RELATED.length - 1}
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
