/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — LONDON PROPERTY MARKET OUTLOOK

   Restyled to the shared UK style kit: The Seasons (headings), Times New Roman
   (body), Jost (eyebrows, labels, buttons, breadcrumb chrome).
   Palette: hero #17251D · ivory #F8F7F4 · border #E5E2DC · ink #2C2C2C ·
            muted #5A5A5A · bronze #8B7355 · gold #C9A87C · deep green #0B3D2E.
   All original content, metadata and JSON-LD preserved verbatim.
─────────────────────────────────────────────────────────────────────────────── */

import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/market-outlook/london';
const PAGE_NAME = 'London Property Market Outlook';

export const metadata: Metadata = {
  title: 'London Property Market Outlook | Murivest United Kingdom',
  description: 'The London property market outlook from Murivest Group Ltd — occupier demand, capital, district reading and risks, with figures left to their published sources.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/market-outlook/london' },
  openGraph: {
    title: 'London Property Market Outlook | Murivest United Kingdom',
    description: 'The London property market outlook from Murivest Group Ltd — occupier demand, capital, district reading and risks, with figures left to their published sources.',
    url: 'https://murivest.com/united-kingdom/market-outlook/london',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'London Property Market Outlook | Murivest United Kingdom',
    description: 'The London property market outlook from Murivest Group Ltd — occupier demand, capital, district reading and risks, with figures left to their published sources.',
  },
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', name: 'Murivest Group Ltd', url: SITE_URL, slogan: 'Principal Intelligence in Institutional Real Estate' },
    { '@type': 'WebPage', name: PAGE_NAME, url: `${SITE_URL}${PAGE_PATH}` },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'United Kingdom', item: `${SITE_URL}/united-kingdom` },
      { '@type': 'ListItem', position: 3, name: 'Market Outlook', item: `${SITE_URL}/united-kingdom/market-outlook` },
      { '@type': 'ListItem', position: 4, name: PAGE_NAME, item: `${SITE_URL}${PAGE_PATH}` },
    ] },
    { '@type': 'FAQPage', mainEntity: [
      { '@type': 'Question', name: 'What does the London property market outlook cover?', acceptedAnswer: { '@type': 'Answer', text: 'A qualitative reading of conditions across the capital: the commercial cores, the eastern cluster and Docklands, the northern and southern districts, the suburban centres, and the residential market behind them. It explains what drives demand and pricing in each and where the dated figures are published.' } },
      { '@type': 'Question', name: 'Does the outlook quote prices, rents or yields?', acceptedAnswer: { '@type': 'Answer', text: 'No. The page publishes no figures of its own. Dated statistics belong to their public sources — the Office for National Statistics, the Bank of England, HM Revenue and Customs, and the survey series published by the Royal Institution of Chartered Surveyors — and should be read there at the date of consultation.' } },
      { '@type': 'Question', name: 'How does London differ from the regional markets?', acceptedAnswer: { '@type': 'Answer', text: 'Chiefly in depth. London offers the widest bid for most commercial sectors, the broadest range of lot sizes and the largest international buyer pool, at value levels that reflect that depth. The regional cities offer institutional-quality assets at different price levels with thinner markets at the top. The two reward different underwriting rather than one being better than the other.' } },
      { '@type': 'Question', name: 'Is the outlook a formal valuation?', acceptedAnswer: { '@type': 'Answer', text: 'No. Views on price and yield are not formal valuations and must not be relied upon as such. Where a formal valuation is required, it is commissioned explicitly, with its basis, purpose and limitations stated.' } },
    ] },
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

/* ─── PAGE CONTENT ────────────────────────────────────────────── */

const COMMITMENTS = [
  {
    title: 'A reading of conditions, not a forecast',
    desc: 'No index, rent or yield is predicted.',
  },
  {
    title: 'It publishes no figures of its own',
    desc: 'Price levels, transaction counts and yields belong to the public sources named below, read at the date of consultation.',
  },
  {
    title: 'It separates reading from valuation',
    desc: 'Views on price and yield are not formal valuations and must not be relied upon as such, and a formal valuation is commissioned explicitly with its basis, purpose and limitations stated.',
  },
  {
    title: 'Revised as conditions change',
    desc: 'Rather than on a calendar, with the structure kept stable so successive readings can be compared.',
  },
];

const DISTRICTS = [
  {
    k: 'The City and its western fringe',
    v: 'The institutional office core, where specification, transport and covenant depth decide outcomes, and where lease-event timing concentrates across whole buildings at once.',
  },
  {
    k: 'The West End',
    v: 'A constrained, low-vacancy district with an occupier base weighted to creative, private-capital and international professional demand, and the tightest supply the office market offers.',
  },
  {
    k: 'Docklands and the eastern cluster',
    v: 'Large-floorplate, institutionally held stock on a different transport and value axis from the core, read on its own covenant and amenity terms.',
  },
  {
    k: 'The northern corridor around King’s Cross and Euston',
    v: 'Knowledge-economy occupiers, regenerated estates and a mix of campus and commercial space that behaves unlike either core.',
  },
  {
    k: 'The south-central districts',
    v: 'Residential-led regeneration with commercial ground floors, where the apartment market and the amenity economy move together.',
  },
  {
    k: 'The suburban centres and airport corridors',
    v: 'District offices, retail centres and logistics serving the capital from its edges, each a market of its own with a local bid.',
  },
];

const RISKS = [
  'Value-level risk — high absolute values concentrate financing effects, and a given move in debt cost lands harder on a London lot than on a regional one of the same proportion.',
  'Obsolescence risk — the specification gap is widest in the capital, and secondary offices carry the retrofit-or-exit decision explicitly.',
  'International-demand risk — the depth of the bid depends partly on cross-border capital, whose appetite moves with conditions far outside property.',
  'Refinancing risk — institutional-scale debt concentrates maturities, and the refinancing channel runs through credit conditions the investor does not control.',
  'Occupier-cost risk — service charges, building safety and energy compliance raise running costs, and the burden lands on multi-let assets first.',
  'Liquidity risk — exits are faster in the capital than elsewhere, but thin conditions still widen the gap between expectation and bid when they arrive.',
  'Data risk — London commentary is abundant and confident; figures without a date and a basis remain the cheapest trap in the market.',
];

const FAQS = [
  {
    question: 'What does the London property market outlook cover?',
    answer:
      'A qualitative reading of conditions across the capital: the commercial cores, the eastern cluster and Docklands, the northern and southern districts, the suburban centres, and the residential market behind them. It explains what drives demand and pricing in each, and where the dated figures are published.',
  },
  {
    question: 'Does the outlook quote prices, rents or yields?',
    answer:
      'No. The page publishes no figures of its own. Dated statistics belong to their public sources — the Office for National Statistics, the Bank of England, HM Revenue and Customs, and the survey series published by the Royal Institution of Chartered Surveyors — and should be read there at the date of consultation.',
  },
  {
    question: 'How does London differ from the regional markets?',
    answer:
      'Chiefly in depth. London offers the widest bid for most commercial sectors, the broadest range of lot sizes and the largest international buyer pool, at value levels that reflect that depth. The regional cities offer institutional-quality assets at different price levels with thinner markets at the top. The two reward different underwriting rather than one being better than the other.',
  },
  {
    question: 'Is the outlook a formal valuation?',
    answer:
      'No. Views on price and yield are not formal valuations and must not be relied upon as such. Where a formal valuation is required, it is commissioned explicitly, with its basis, purpose and limitations stated.',
  },
];

const SOURCES = [
  'Office for National Statistics — regional economic statistics for London, including output, employment, earnings and inflation, and the UK House Price Index for the capital.',
  'Bank of England — interest rate decisions, the Monetary Policy Report and financial stability publications.',
  'HM Revenue and Customs — quarterly Stamp Duty Land Tax statistics, which include transactions registered in London.',
  'Ministry of Housing, Communities and Local Government — housing supply and planning statistics for England, including net additional dwellings.',
  'Greater London Authority — published statistics and data through the London Datastore, including housing and economic monitoring series.',
  'Royal Institution of Chartered Surveyors — published survey series, including the Commercial Property Monitor.',
  'Valuation Office Agency — published commercial property and private rental market statistics for England.',
];

const RELATED = [
  { tag: 'Market outlook', title: 'Market outlook', desc: 'The national hub — the framework this page applies to the capital.', href: '/united-kingdom/market-outlook' },
  { tag: 'Market outlook', title: 'Manchester outlook', desc: 'The regional reading applied to Manchester, for comparison district by district.', href: '/united-kingdom/market-outlook/manchester' },
  { tag: 'Market outlook', title: 'Birmingham outlook', desc: 'The regional reading applied to Birmingham and its regeneration quarters.', href: '/united-kingdom/market-outlook/birmingham' },
  { tag: 'Research', title: 'Research', desc: 'Sourced and dated sector studies, economics and market reports.', href: '/united-kingdom/research' },
  { tag: 'Locations', title: 'London locations', desc: 'The London city profile — districts, economy and availability.', href: '/united-kingdom/locations/london' },
  { tag: 'Contact', title: 'Contact the desk', desc: 'Bring a London requirement or a question formed by this outlook to the desk.', href: '/united-kingdom/contact' },
];

export default function LondonMarketOutlookPage() {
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
                href="/united-kingdom/market-outlook"
                className="transition-colors duration-300 hover:text-[#C9A87C]"
              >
                Market Outlook
              </Link>
              <span aria-hidden="true" className="h-px w-5 bg-white/25" />
              <span className="text-white/80">London</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Market Outlook — London</Eyebrow>
              <h1 className={H1}>London Property Market Outlook</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                The London market is not one market but a federation of districts, each
                with its own stock, covenant mix and bid. This page sets out the Murivest
                Group Ltd qualitative reading of conditions across the capital — occupier
                demand, the cost of capital, supply constraints and the risks worth naming
                — and directs every figure to the public source that publishes it, dated.
              </p>
              <div className="mt-10">
                <Link href="/united-kingdom/research" className={BTN_GHOST_DARK}>
                  Read the sourced research
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            I — OVERVIEW
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Overview</Eyebrow>
              <h2 className={H2}>London, read as a federation of markets</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                A London market outlook is a reading of conditions across several markets
                that happen to share an administrative boundary: the commercial cores, the
                eastern cluster and Docklands, the district centres, the suburban rings and
                the residential market that houses the workforce behind all of them. Reading
                them as one average produces the single most common error in London
                commentary, because the districts move on different drivers and rarely on
                the same clock.
              </p>
              <p>
                What the districts share is depth. The capital offers the deepest bid for
                most commercial sectors in the United Kingdom, the widest range of lot sizes,
                and a buyer pool that extends across borders and currencies. Depth is why
                London pricing leads the national cycle, and why the capital is where pricing
                evidence accumulates fastest when conditions turn. It is also why London
                mistakes are expensive: the same depth that supports an exit can conceal a
                weak asset behind a strong address.
              </p>
              <p>
                This page keeps the reading qualitative. It names the channels — economy,
                financing, supply, regulation — and describes how each behaves in the capital
                specifically, where they differ from the national pattern, and which published
                sources hold the dated statistics. Those sources are gathered at the foot of
                the page and should be read at the date of consultation, because every figure
                that matters in London carries a date that can change quickly.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            II — DISCIPLINE (dark manifesto)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Discipline</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>How to read this outlook</h2>
            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  This page is a framework for consultation, written to four commitments.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  The order of use matters as much as the content. Read the channels first;
                  form the questions the reader actually needs answered — which district,
                  which covenant, which lease events, which compliance costs; then bring those
                  questions to the{' '}
                  <Link
                    href="/united-kingdom/research"
                    className="text-[#C9A87C] underline decoration-[#C9A87C]/50 underline-offset-4 transition-colors hover:text-[#F8F7F4]"
                  >
                    research hub
                  </Link>{' '}
                  or to the desk itself. Enquiries that arrive with the district and the
                  requirement already articulated receive answers built on evidence rather
                  than orientation, and the conversation moves faster for it.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  One habit is worth naming explicitly: refuse every figure that arrives
                  without a date and a basis. In a market where commentary is abundant, the
                  discipline of asking &ldquo;whose number, as at when, on what
                  assumptions&rdquo; is the cheapest risk control available to a buyer, and it
                  is the discipline this page is written to support.
                </p>
              </div>
              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {COMMITMENTS.map((pr) => (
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
            III — DEMAND
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Demand</Eyebrow>
              <h2 className={H2}>The economic base and occupier demand</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                London&rsquo;s occupational demand rests on an unusually broad service base.
                Financial and professional services occupy the core; law, consulting,
                insurance and the corporate headquarters of domestic and international
                businesses cluster around it; technology and media occupiers run from the
                central districts through the eastern fringe; and government, universities
                and the health service anchor demand that is less cyclical than the private
                sector around it. The employment and earnings series behind that demand are
                published by the Office for National Statistics, with London and regional
                breakdowns, and this page leaves them unquoted.
              </p>
              <p>
                The transmission into property is direct. Office-using employment converts
                into demand for floors, and the specification decision employers now make —
                between buildings, and between lease structures — converts it into a two-tier
                market rather than a single one. Consumer spending supports the retail and
                leisure base of the district centres. International demand adds a layer the
                regions see less of: occupiers and buyers who treat London as one holding
                among several and read it partly through currency and comparative pricing.
              </p>
              <p>
                Two features of the capital&rsquo;s demand deserve emphasis. Its breadth
                cushions sector cycles — the city rarely depends on one industry at a time —
                and its international layer means London conditions cannot be read from
                domestic data alone. Both argue for district-level, sector-level reading: the
                average conceals the very variation an investor is underwriting.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IV — FINANCING
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Financing</Eyebrow>
              <h2 className={H2}>Interest rate and financing considerations</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                The benchmark rate is set by the Bank of England, whose decisions and
                projections are published and dated; this page takes no view on their
                direction. What matters for the capital is the transmission. Financing cost
                moves what a buyer can pay for an income stream, and in a market where values
                are high, the effect of a given financing change is concentrated rather than
                marginal: the debt attached to a London lot is large in absolute terms, and
                its margin, basis and repricing date are facts of the asset&rsquo;s documents.
              </p>
              <p>
                Refinancing deserves separate attention. Owners facing maturities must
                transact into prevailing conditions or hold through them, and because London
                lots are institutional in scale, the refinancing channel runs through lenders
                whose own disclosures describe credit conditions. Development viability
                compounds the effect: build costs in the capital are among the highest in the
                country, so the arithmetic of new supply moves with the cost of debt and
                construction together, and projects pause when the two combine badly.
              </p>
              <p>
                For international buyers, currency adds a second layer to the same reading:
                the cost of the asset in the buyer&rsquo;s own currency moves with exchange
                rates as well as with price. Neither layer is predictable, and neither needs
                to be. The discipline is the same as everywhere on this site — read the
                asset&rsquo;s own debt documents during due diligence, treat every
                market-level commentary as context rather than evidence, and keep the downside
                priced before the upside.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            V — PRICING
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Pricing</Eyebrow>
              <h2 className={H2}>Capital markets, pricing and yields</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                London pricing is discovered transaction by transaction, and because the
                capital transacts more frequently than the regions, the evidence base is
                deeper. That depth cuts both ways: it makes comparable evidence genuinely
                comparable when read carefully, and it makes the market faster to repricing
                when conditions turn. When transactions thin, valuations lag, and the gap
                between vendor expectation and bid widens until fresh evidence resolves it.
              </p>
              <p>
                The structure of the bid is the practical content of the pricing section.
                Prime stock in the established cores draws the widest bid — institutions,
                funds, private capital and cross-border buyers can all underwrite it.
                Secondary stock is narrower: the buyer must underwrite the works, the lease
                events and the obsolescence the first buyer declined. Lot size shapes the
                channel too, from institutional lots traded through mandated processes to
                smaller assets where private buyers set the tone. Yields, the shorthand for
                all of this, are evidenced in transactions and valuations — and this page
                publishes none, because an unsourced yield is an opinion wearing the clothes
                of a statistic.
              </p>
              <p>
                Where the firm&rsquo;s own instructions carry a net yield, it appears in the{' '}
                <Link
                  href="/united-kingdom/listings/investment-properties"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  investment property schedule
                </Link>{' '}
                because the record supplies it, on the record&rsquo;s own basis and never as a
                market benchmark. Market-level yield series, where needed, are read from the
                published sources named below.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            PULLQUOTE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-32`}>
            <figure className="max-w-4xl">
              <blockquote
                className={`${SEASONS} text-2xl italic leading-[1.35] text-[#F8F7F4] md:text-3xl lg:text-[2.1rem]`}
              >
                &ldquo;In London the district is the market; the average is the
                fiction.&rdquo;
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <span className="h-px w-12 bg-[#C9A87C]/60" aria-hidden="true" />
                <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#C9A87C]">
                  Murivest Group Ltd — United Kingdom desk
                </span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VI — OCCUPATION
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Occupation</Eyebrow>
              <h2 className={H2}>Rental conditions</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl`}>
              <p>
                Rental conditions divide into two strands with different legal frameworks and
                evidence bases: commercial leasing and residential letting. They are kept
                separate here, as everywhere on this site, because conflating them is where
                analysis errors begin.
              </p>
            </div>
            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Commercial leasing
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl`}>
                <p>
                  Commercial rents in the capital are negotiated lease by lease. Occupier
                  demand sets the direction; covenant strength, lease term, fit-out periods
                  and the incentive package shape the outcome, and the lease&rsquo;s review
                  pattern determines when the negotiated position is revisited. The evidence
                  sits in the surveys published by the Royal Institution of Chartered
                  Surveyors and in the Valuation Office Agency&rsquo;s published commercial
                  statistics for England, both dated and both unquoted here. The practical
                  reading is district-specific: a rent is a fact of a building and a lease,
                  not of the capital.
                </p>
              </div>
            </div>
            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Residential letting
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl`}>
                <p>
                  The letting market runs on demand from professional households, students
                  near the university clusters, and international residents, against a stock
                  that mixes converted, purpose-built and institutional build-to-rent
                  accommodation. Landlord economics — mortgage costs, compliance obligations,
                  void risk and management quality — shape what is offered and at what
                  condition. Tenancy frameworks and safety and energy standards continue to
                  change, and the dated regulatory positions are set out on the letting pages
                  of this site rather than here.
                </p>
              </div>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl`}>
              <p>
                The{' '}
                <Link
                  href="/united-kingdom/market-outlook/rental-market"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  rental market outlook
                </Link>{' '}
                develops both strands nationally, and current instructions appear in the{' '}
                <Link
                  href="/united-kingdom/listings/to-let"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  to-let schedule
                </Link>{' '}
                as supplied.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VII — SUPPLY
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Supply</Eyebrow>
              <h2 className={H2}>Supply, constraints and the pipeline</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                London&rsquo;s supply is constrained in ways the regions are not. Land is
                scarce and expensive; planning is contested through dense and protected
                contexts; heritage and townscape controls cover substantial parts of the core;
                and construction costs are the highest in the country. The result is a supply
                side that responds slowly to demand, which is why the capital&rsquo;s cycles
                are more often about the pace of delivery than about sudden additions of
                stock.
              </p>
              <p>
                Two structural movements shape the stock more than new building does. The
                first is the retrofit decision: owners of older offices must choose between
                works that bring a building up to the specification and standards occupiers
                and regulation now expect, and exit paths that include conversion to
                residential. That decision, made building by building, quietly removes and
                upgrades stock at the same time. The second is the pressure on industrial
                land: last-mile and light-industrial premises near the consumer market they
                serve compete with residential development for the same ground, and the
                balance between them is a genuine supply question for the logistics that serve
                the capital.
              </p>
              <p>
                The public measures — housing delivery statistics published by the Ministry of
                Housing, Communities and Local Government and the Greater London Authority,
                and the construction statistics published by the Office for National
                Statistics — carry the dated picture. This page describes the structure; the
                sources carry the numbers, and both are needed for the reading to hold.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VIII — DISTRICTS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Districts</Eyebrow>
              <h2 className={H2}>Reading the capital district by district</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl`}>
              <p>
                The districts differ in stock, covenant and bid, and the differences are the
                analysis:
              </p>
            </div>
            <KVTable className="mt-14" rows={DISTRICTS} />
            <div className={`${BODY} mt-10 max-w-3xl`}>
              <p>
                The city profile on the{' '}
                <Link
                  href="/united-kingdom/locations/london"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  London locations page
                </Link>{' '}
                carries the district geography in fuller form. For underwriting purposes the
                sequence holds: district first, building second, documents before opinion —
                and a rent or price quoted for &ldquo;London&rdquo; as a whole is the first
                sign that the analysis has skipped the district.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IX — CONTEXT
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Context</Eyebrow>
              <h2 className={H2}>London compared, and which jurisdiction applies</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                Against the regional cities, the differences are of depth and value level
                rather than of kind. London offers the widest bid, the most granular evidence
                and the most liquid exits; the regions offer institutional-quality income at
                different price levels, with markets that thin quickly at the top of the
                range. An investor comparing them is not choosing better or worse but choosing
                which structure of market fits the mandate — and the{' '}
                <Link
                  href="/united-kingdom/market-outlook/manchester"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  Manchester
                </Link>{' '}
                and{' '}
                <Link
                  href="/united-kingdom/market-outlook/birmingham"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  Birmingham
                </Link>{' '}
                outlooks are written to be read side by side with this one.
              </p>
              <p>
                Within the capital, the comparison that matters is district against district,
                for the reasons set out above. The second comparison is grade against grade:
                the gap between well-specified and secondary stock is wider in London than
                anywhere else in the country, which is why the grade question is asked before
                the address question in the firm&rsquo;s own analysis.
              </p>
            </div>
            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Which jurisdiction
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl`}>
                <p>
                  London is in England, so purchases fall under Stamp Duty Land Tax,
                  administered by HM Revenue and Customs, and title is registered with HM Land
                  Registry. Leases and contracts follow English law, with its framework of
                  rent reviews, service charges and repairing obligations. Scotland and Wales
                  run their own transaction taxes and registration systems, and readers
                  comparing markets across the four nations should expect the documentation to
                  change with the border. Rates, surcharges and reliefs change over time and
                  are confirmed from official government sources at the time of a transaction.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            X — RISKS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Risks</Eyebrow>
              <h2 className={H2}>Risks and considerations</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl`}>
              <p>
                An outlook that lists no risks is an advertisement, and the capital carries
                its own set. They are structural, widely recognised and none of them removable
                by selection alone:
              </p>
            </div>
            <ul className="tnr mt-10 max-w-3xl space-y-4 text-[14px] leading-[1.9] text-[#5A5A5A]">
              {RISKS.map((item) => (
                <li key={item} className="flex gap-4">
                  <span
                    className="mt-[0.85em] h-[1px] w-6 shrink-0 bg-[#C9A87C]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className={`${BODY} mt-10 max-w-3xl`}>
              <p>
                None of these is a reason not to transact; they are reasons to transact with
                the documents read, the assumptions visible and the downside priced first.
                The{' '}
                <Link
                  href="/united-kingdom/invest/strategy"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  investment strategy
                </Link>{' '}
                pages describe that discipline in full, and no page on this site promises a
                return, because none can.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            XI — FORWARD VIEW
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Forward view</Eyebrow>
              <h2 className={H2}>Forward-looking considerations</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                A forward view of the capital is built the same way it is built anywhere:
                scenario, not forecast. Ask what a holding looks like if financing stays where
                it is, improves and tightens; which lease events fall due and in which years;
                what compliance work the building will need; and who the buyer would be if the
                exit came early — the honest answer being the bid structure of the district,
                not the last headline sale.
              </p>
              <p>
                The aspiration the capital serves is worth stating plainly, because it is
                legitimate. A London holding offers what few markets can: depth of exit,
                evidence that accumulates quickly, and a place in a city whose commercial
                gravity outlasts individual cycles — the quiet satisfaction of capital held
                somewhere it can be defended line by line and sold when the holder chooses,
                not when the market permits. That is the genuine case for the capital, and it
                is made by preparation, not by prediction.
              </p>
              <p>
                The desk&rsquo;s{' '}
                <Link
                  href="/united-kingdom/research"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  research hub
                </Link>{' '}
                carries the deeper written work, and the{' '}
                <Link
                  href="/united-kingdom/contact"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  contact page
                </Link>{' '}
                is the route for requirements formed by this reading. Where a figure matters
                to a decision, it is read from source, dated and recorded in the engagement
                file; where the record does not supply one, the gap is stated rather than
                filled.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            XII — FAQ
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-4">
                <Eyebrow>Questions</Eyebrow>
                <h2 className={H2}>Frequently asked questions</h2>
              </div>
              <div className="lg:col-span-8">
                {FAQS.map((faq) => (
                  <details
                    key={faq.question}
                    className="group border-b border-[#E5E2DC] py-6 first:border-t"
                  >
                    <summary
                      className={`flex list-none cursor-pointer items-start justify-between gap-4 [&::-webkit-details-marker]:hidden ${FOCUS}`}
                    >
                      <span
                        className={`${SEASONS} text-[17px] leading-snug text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8B7355] md:text-[18px]`}
                      >
                        {faq.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className="mt-0.5 text-lg font-light leading-none text-[#8B7355] transition-transform duration-300 group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <p className="tnr mt-4 max-w-2xl text-[14px] leading-[1.85] text-[#5A5A5A]">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            XIII — SOURCES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>References</Eyebrow>
              <h2 className={H2}>Sources and further reading</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl`}>
              <p>
                This outlook deliberately publishes no figures of its own. The public sources
                below publish the dated statistics that sit behind the reading above — London
                economic and employment series, price indices, transaction counts, rental
                evidence and supply measures. Each should be read from the source at the date
                of consultation, with its definitions and qualifications intact, because a
                figure separated from its date and basis is not evidence.
              </p>
            </div>
            <ul className="tnr mt-10 max-w-3xl space-y-4 text-[14px] leading-[1.9] text-[#5A5A5A]">
              {SOURCES.map((item) => (
                <li key={item} className="flex gap-4">
                  <span
                    className="mt-[0.85em] h-[1px] w-6 shrink-0 bg-[#C9A87C]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className={`${BODY} mt-10 max-w-3xl`}>
              <p>
                Nothing on this page republishes those statistics, and no figure on this page
                should be attributed to them. Where an engagement requires dated evidence, it
                is read from these sources, recorded and cited in the engagement file.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            XIV — RELATED PAGES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Related</Eyebrow>
              <h2 className={H2}>Related pages</h2>
            </div>
            <div className="mt-14 grid gap-px border border-[#E5E2DC] bg-[#E5E2DC] sm:grid-cols-2 lg:grid-cols-3">
              {RELATED.map((r) => (
                <CellCard key={r.href} tag={r.tag} title={r.title} desc={r.desc} href={r.href} />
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
              <p className="tnr mt-4 max-w-4xl border-l-2 border-[#C9A87C]/50 pl-4 text-[11px] leading-[1.8] text-white/40">
                This publication is provided for information only. It does not constitute
                investment, legal, tax or regulatory advice. All data is sourced and dated
                as recorded in the references section. Verify all figures before relying
                on them.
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
