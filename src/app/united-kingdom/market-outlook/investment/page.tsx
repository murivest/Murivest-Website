/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — INVESTMENT MARKET OUTLOOK (UNITED KINGDOM)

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
const PAGE_PATH = '/united-kingdom/market-outlook/investment';
const PAGE_NAME = 'Investment Market Outlook';

export const metadata: Metadata = {
  title: 'Investment Market Outlook | Murivest United Kingdom',
  description: 'The investment and capital markets outlook for the United Kingdom from Murivest Group Ltd — pricing, credit, liquidity, the acquisition discipline and risks.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/market-outlook/investment' },
  openGraph: {
    title: 'Investment Market Outlook | Murivest United Kingdom',
    description: 'The investment and capital markets outlook for the United Kingdom from Murivest Group Ltd — pricing, credit, liquidity, the acquisition discipline and risks.',
    url: 'https://murivest.com/united-kingdom/market-outlook/investment',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Investment Market Outlook | Murivest United Kingdom',
    description: 'The investment and capital markets outlook for the United Kingdom from Murivest Group Ltd — pricing, credit, liquidity, the acquisition discipline and risks.',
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
      { '@type': 'Question', name: 'What does the investment market outlook cover?', acceptedAnswer: { '@type': 'Answer', text: 'The United Kingdom market for income-producing property read as a capital market: what the price of income is made of, how credit conditions transmit into pricing, what governs transaction activity and liquidity, the acquisition discipline, and the risks. It publishes no figures of its own; the dated evidence is directed to its published sources.' } },
      { '@type': 'Question', name: 'Why are no yields quoted?', acceptedAnswer: { '@type': 'Answer', text: 'Because a yield without its asset is a headline, not evidence. Yields compress the relationship between income and price for a specific asset with a specific lease, covenant and exit; the market-level series belong to dated published sources, named on the page, to be read with their methodology intact.' } },
      { '@type': 'Question', name: 'What is the difference between contracted and estimated income?', acceptedAnswer: { '@type': 'Answer', text: 'Contracted income is supported by the lease documents; estimated income is supported by an assumption about future lettings, rents or reviews. The two are never mixed in underwriting, because the financing, the price and the exit all inherit the classification, and a valuation built on the wrong one fails at the point it is relied upon.' } },
      { '@type': 'Question', name: 'Which transaction taxes apply across the United Kingdom?', acceptedAnswer: { '@type': 'Answer', text: 'England and Northern Ireland apply Stamp Duty Land Tax; Scotland applies Land and Buildings Transaction Tax; Wales applies Land Transaction Tax. The applicable regime is confirmed before commitment in every transaction, and the rates are quoted from the respective revenue authorities at the date of the transaction, never from commentary.' } },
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
    title: 'It reads conditions, not direction',
    desc: 'Nothing here forecasts yields, values or rates.',
  },
  {
    title: 'It publishes no figures of its own',
    desc: 'Every market-level number belongs to a dated public source named below.',
  },
  {
    title: 'It separates reading from valuation',
    desc: 'A view on price is not a formal valuation, and a formal valuation is commissioned with its basis, purpose and limitations stated.',
  },
  {
    title: 'It treats every asset as a bundle',
    desc: 'Income, lease, building and debt — because no figure quoted without its bundle describes anything in particular.',
  },
];

const RISKS = [
  'Overpaying risk — a price built on stale comparables or headline yields overpays quietly, and the error surfaces only at exit or refinancing.',
  'Income-classification risk — estimated income treated as contracted income corrupts every figure downstream, from the loan to the valuation.',
  'Covenant risk — a single tenant is a single business; concentration converts a property risk into a credit risk.',
  'Lease-event risk — expiries, breaks and reviews fall due on dates known at purchase; concentration of events concentrates the income risk.',
  'Financing risk — leverage transmits rate movements directly into the holding, and maturities meet the market that exists, not the one that was planned.',
  'Capital-expenditure risk — compliance and condition works are real capital; under-costed works are under-priced risk.',
  'Liquidity risk — the exit is a market process; assets priced by specialists clear slowly, and the window is not the holder’s to command.',
  'Regulatory and tax risk — regimes change on their own schedules, and change lands on specific structures and specific buildings.',
];

const FAQS = [
  {
    question: 'What does the investment market outlook cover?',
    answer:
      'The United Kingdom market for income-producing property read as a capital market: what the price of income is made of, how credit conditions transmit into pricing, what governs transaction activity and liquidity, the acquisition discipline, and the risks. It publishes no figures of its own; the dated evidence is directed to its published sources.',
  },
  {
    question: 'Why are no yields quoted?',
    answer:
      'Because a yield without its asset is a headline, not evidence. Yields compress the relationship between income and price for a specific asset with a specific lease, covenant and exit; the market-level series belong to dated published sources, named on the page, to be read with their methodology intact.',
  },
  {
    question: 'What is the difference between contracted and estimated income?',
    answer:
      'Contracted income is supported by the lease documents; estimated income is supported by an assumption about future lettings, rents or reviews. The two are never mixed in underwriting, because the financing, the price and the exit all inherit the classification, and a valuation built on the wrong one fails at the point it is relied upon.',
  },
  {
    question: 'Which transaction taxes apply across the United Kingdom?',
    answer:
      'England and Northern Ireland apply Stamp Duty Land Tax; Scotland applies Land and Buildings Transaction Tax; Wales applies Land Transaction Tax. The applicable regime is confirmed before commitment in every transaction, and the rates are quoted from the respective revenue authorities at the date of the transaction, never from commentary.',
  },
];

const SOURCES = [
  'Bank of England — interest rate decisions, the Monetary Policy Report and financial stability publications.',
  'Office for National Statistics — the economic series behind the income: employment, earnings, inflation and construction.',
  'HM Revenue and Customs — quarterly Stamp Duty Land Tax statistics for England and Northern Ireland; the devolved revenue authorities publish the equivalents for Scotland and Wales.',
  'Royal Institution of Chartered Surveyors — published survey series, including the Commercial Property Monitor.',
  'Valuation Office Agency — published commercial property statistics for England.',
  'The respective revenue authorities — the published schedules and guidance for each transaction tax regime.',
];

const RELATED = [
  { tag: 'Market outlook', title: 'Market outlook', desc: 'The national hub — the framework this page applies to the capital market.', href: '/united-kingdom/market-outlook' },
  { tag: 'Market outlook', title: 'Offices outlook', desc: 'The sector reading for offices — specification, obsolescence and lease events.', href: '/united-kingdom/market-outlook/offices' },
  { tag: 'Market outlook', title: 'Industrial outlook', desc: 'The logistics and industrial reading — specification rules and the land and power constraint.', href: '/united-kingdom/market-outlook/industrial' },
  { tag: 'Market outlook', title: 'Retail outlook', desc: 'The retail reading — consumer demand, formats and covenant discipline.', href: '/united-kingdom/market-outlook/retail' },
  { tag: 'Listings', title: 'Investment properties schedule', desc: 'Assets on the record, rendered as the record supplies them.', href: '/united-kingdom/listings/investment-properties' },
  { tag: 'Invest', title: 'Investment strategy', desc: 'The acquisition discipline described in full — documents, events and exits.', href: '/united-kingdom/invest/strategy' },
  { tag: 'Invest', title: 'Institutional investors', desc: 'The engagement route for institutional capital and its requirements.', href: '/united-kingdom/invest/institutional-investors' },
  { tag: 'Research', title: 'Research', desc: 'Sourced and dated sector studies, economics and market reports.', href: '/united-kingdom/research' },
];

export default function InvestmentMarketOutlookPage() {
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
              <span className="text-white/80">Investment</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Market Outlook — Investment</Eyebrow>
              <h1 className={H1}>Investment Market Outlook</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                An investment market outlook is a reading of conditions in the market for
                income-producing property — the arena in which priced income trades, financing
                is arranged against it, and capital decides what a stream of rent is worth
                today. This page sets out the Murivest Group Ltd qualitative reading of the
                United Kingdom investment market: what price is made of, how credit transmits
                into it, what governs activity and liquidity, and the discipline through which
                an acquisition is underwritten. It publishes no figures of its own; the dated
                evidence is directed to the sources named below.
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
              <h2 className={H2}>The capital market, read as the price of income</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                An investment market is the market in which income-producing property changes
                hands: offices, retail, industrial and residential assets held for the rent they
                produce, priced by the relationship between that rent and the capital asked for
                it. The price is not a sentiment; it is the present value of an income stream
                under prevailing financing, adjusted for how durable the income is judged to be.
                Every sector page on this site describes a corner of this market, and this page
                reads the market itself — pricing, credit, activity and liquidity.
              </p>
              <p>
                Three participants set the conditions. Occupiers create the income, and their
                leases define its terms; lenders price the debt against which most acquisitions
                are made; and buyers — institutions, funds, private capital and
                owner-occupiers — set the bid. When the three agree, transactions clear and
                evidence accumulates; when they disagree, the market&rsquo;s defining condition
                appears: the gap between what sellers ask and what buyers can underwrite, which
                is where activity thins and valuations lag.
              </p>
              <p>
                The reading below takes each participant in turn, keeps the treatment
                qualitative, and directs every dated figure — pricing series, transaction
                counts, credit conditions — to the published sources named at the foot of the
                page.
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
                  The page is written under four commitments.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  The questions this page is written to support are the underwriting questions.
                  What exactly is the income — contracted or estimated, and until when; what does
                  the lease require of both parties, and when do its events fall due; what does
                  the building cost to hold, and what will it cost to hold fit; what does the
                  financing cost, and what does the lender require; and who is the buyer at exit,
                  on what evidence would they bid. Answered from documents, these questions carry
                  more decision value than any market narrative, which is why the firm&rsquo;s
                  process starts with them and returns to them.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  Where a question needs the deeper written work, the{' '}
                  <Link
                    href="/united-kingdom/research"
                    className="text-[#C9A87C] underline decoration-[#C9A87C]/50 underline-offset-4 transition-colors hover:text-[#F8F7F4]"
                  >
                    research hub
                  </Link>{' '}
                  carries the desk&rsquo;s studies; where it needs assets rather than analysis,
                  the{' '}
                  <Link
                    href="/united-kingdom/listings/investment-properties"
                    className="text-[#C9A87C] underline decoration-[#C9A87C]/50 underline-offset-4 transition-colors hover:text-[#F8F7F4]"
                  >
                    investment property schedule
                  </Link>{' '}
                  and the enquiry routes through{' '}
                  <Link
                    href="/united-kingdom/contact"
                    className="text-[#C9A87C] underline decoration-[#C9A87C]/50 underline-offset-4 transition-colors hover:text-[#F8F7F4]"
                  >
                    contact
                  </Link>{' '}
                  are the starting points.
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
            III — PRICING
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Pricing</Eyebrow>
              <h2 className={H2}>What the price of income is made of</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                The price of an income-producing asset is built from parts that can each be
                examined. The income itself — its amount, its basis, its security and its
                remaining term; the covenant paying it, examinable through the tenant&rsquo;s own
                filings and payment behaviour; the lease&rsquo;s allocation of risk between
                landlord and tenant, including who bears cost inflation; the building&rsquo;s
                standing against its specification and its compliance obligations; and the
                financing conditions applied to the whole. A price quoted without these parts is
                a headline, and headlines do not underwrite.
              </p>
              <p>
                What moves pricing is change in any part. Income durability moves with the
                occupier&rsquo;s business and the lease events ahead; the building moves with
                specification drift and compliance work coming due; financing moves with the rate
                environment and with lenders&rsquo; appetite for the asset&rsquo;s type; and the
                buyer&rsquo;s alternatives — what the same capital could earn elsewhere — price
                the income against everything else. None of these parts is constant, which is why
                pricing is discovered transaction by transaction rather than declared.
              </p>
              <p>
                When transactions thin, pricing does not stop — it becomes contested. Sellers
                hold asking levels supported by stale comparables; buyers underwrite from current
                financing and their own cost of works; and the evidence that would reconcile the
                two stops accumulating. The market-level reading in these conditions is a reading
                of the gap between bid and ask itself, and the honest description of it is
                uncertainty, not a number.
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
              <h2 className={H2}>Credit conditions and the lender’s role</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                The financing baseline is set by the Bank of England, whose decisions and
                projections are published; this page offers no view on their direction. What the
                sector reads is transmission: the base rate and the conditions around it move
                what debt costs, what lenders will advance against income, and therefore what a
                leveraged buyer can pay before the arithmetic of the borrowing fails to carry the
                purchase. Debt is not an accessory in this market; for most buyers it is a
                structural input to price.
              </p>
              <p>
                Lenders underwrite the asset as it stands. They read the covenant, the lease, the
                building&rsquo;s compliance position and the borrower&rsquo;s own resources, and
                they price the exit they can see rather than the plan they are shown. For older
                stock or concentrated income, the lender&rsquo;s requirements — amortisation,
                lower advances, works funded before drawdown — are themselves market conditions,
                and they bind more transactions than any headline statistic records.
              </p>
              <p>
                Refinancing is where credit conditions meet existing owners. Loans written in one
                environment meet maturities in another, and the building must be underwritten
                again by the market that exists, not the one that was expected. The practical
                disciplines are unchanged: read the debt documents as carefully as the lease, cost
                the works from surveys rather than from hope, and keep the equity cushion honest —
                because the lender&rsquo;s view of the exit is the view that binds.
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
                &ldquo;Price is the present value of income under prevailing financing;
                everything the market says about a building must pass through that
                sentence.&rdquo;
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
            V — ACTIVITY
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Activity</Eyebrow>
              <h2 className={H2}>Transaction activity and liquidity</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                Activity is the market&rsquo;s evidence base. Every transaction that completes
                records a price, a buyer, a seller and an income, and the accumulation of those
                records is what makes valuation possible at all. Activity rises when the
                participants agree — occupier demand visible, debt available, bid and ask
                converging — and thins when they do not, with the thinning visible in transaction
                statistics before it is visible in anything else. The quarterly Stamp Duty Land
                Tax statistics published by HM Revenue and Customs record completed transactions
                in England and Northern Ireland, and the devolved revenue authorities record
                their own; they are the public count of the market&rsquo;s clearing.
              </p>
              <p>
                Liquidity is activity&rsquo;s promise to the holder: the likelihood that a
                specific asset can be sold, in a specific window, at a price the evidence
                supports. It is not uniform. Assets with durable, diversified income, clean
                documents and evident compliance trade into the widest bid; assets that need
                works, carry single covenants or hold complex tenures trade into narrower markets
                of specialists. Planning an exit through the average market is therefore a
                planning error; the exit is planned through the bid for that asset.
              </p>
              <p>
                For the private client the sequencing matters as much as the level. Buying well
                is a function of process — documents read, diligence completed, financing
                arranged before commitment — and selling well is the same process reversed, begun
                long before the asset reaches the market. Both are described on the{' '}
                <Link
                  href="/united-kingdom/invest"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  invest pages
                </Link>{' '}
                of this site; the market-level statistics inform them, and neither is a forecast.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VI — YIELDS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Yields</Eyebrow>
              <h2 className={H2}>Yield context without the numbers</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                The yield is the market&rsquo;s compressed language: the relationship between the
                income an asset produces and the price asked for it. Quoted yields summarise
                transaction evidence into a comparable series, and they are useful at exactly
                that level — a market-level reference read from a dated published source. What
                they are not is a description of any specific asset: two buildings in the same
                street can price on different yields because their covenants, lease terms,
                compliance positions and exits differ, and the differences are the underwriting.
              </p>
              <p>
                What compresses or expands a yield is the same set of parts that builds the
                price: the durability of the income, the quality of the covenant, the
                lease&rsquo;s allocation of inflation and cost, the building&rsquo;s standing,
                the financing conditions and the depth of the buyer market for that asset type.
                When any part improves, the same income supports a higher price and the yield
                compresses; when any part deteriorates, the reverse. Reading a yield movement
                therefore means asking which part moved, and that question is answerable only
                with the asset&rsquo;s documents open.
              </p>
              <p>
                This page publishes no yields — no market series, no indicative ranges, no sector
                comparisons. Where the firm&rsquo;s own instructions carry an income and a price
                expectation, the{' '}
                <Link
                  href="/united-kingdom/listings/investment-properties"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  investment property schedule
                </Link>{' '}
                renders them as the record supplies them, with the basis visible and never as a
                benchmark; where a decision needs the market series, it is read from the
                published sources named below, dated and with methodology intact. A reader who
                needs a number today is better served by the sources than by this page, and that
                is a deliberate conclusion rather than an omission.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VII — PROCESS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Process</Eyebrow>
              <h2 className={H2}>The acquisition discipline</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                An acquisition is underwritten before it is negotiated. The income is verified to
                its sources — leases, rent schedules, service charge accounts, compliance
                certificates — and classified honestly between contracted income, which the
                documents support, and estimated income, which an assumption supports. The two
                are never mixed, because everything downstream — the financing, the price, the
                exit — inherits the classification.
              </p>
              <p>
                The building is inspected and costed. Surveys establish condition and the works
                the hold will require; the compliance position — energy performance, building
                safety, the statutory obligations attaching to the specific building — is read
                from certificates rather than assumed; and the running costs are scheduled from
                the service charge accounts, because an income that carries hidden costs is not
                the income the headline describes. The lease events are mapped on a calendar:
                expiries, breaks and reviews, each with its party and its consequence.
              </p>
              <p>
                The financing is arranged with the same honesty. The lender&rsquo;s requirements,
                the covenants the borrower gives, the margin and its basis, and the sensitivity of
                the structure to rate movement are all known before exchange, and the exit is
                planned against the bid that exists for that asset type in that market — not
                against the hope of a better one. None of this is complicated; all of it is
                discipline, and it is the difference between an acquisition and an accident.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VIII — MARKETS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Markets</Eyebrow>
              <h2 className={H2}>Depth, lot size and the geography of the bid</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                The market&rsquo;s depth varies by lot size, sector and geography, and the
                variation is systematic. The deepest bid sits where the evidence is deepest: the
                institutional sectors in the major cities, in lot sizes institutions can hold,
                with documents that read cleanly. Thinner bids sit at the extremes — very large
                single assets that only a few capital sources can hold, very small lots that
                carry proportionally heavy process, and sectors or locations where comparables
                are few. None of this makes the thinner markets worse; it makes them different,
                priced by specialists and cleared more slowly.
              </p>
              <p>
                The geography follows the same logic as the sector pages. London carries the
                deepest and fastest market; the regional cities carry the same product logic at
                different levels with thinner evidence; and the rest of the market prices from
                fewer transactions and wider spreads. The city outlooks for{' '}
                <Link
                  href="/united-kingdom/market-outlook/london"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  London
                </Link>
                ,{' '}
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
                carry the local reading; the sector outlooks —{' '}
                <Link
                  href="/united-kingdom/market-outlook/offices"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  offices
                </Link>
                ,{' '}
                <Link
                  href="/united-kingdom/market-outlook/retail"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  retail
                </Link>
                ,{' '}
                <Link
                  href="/united-kingdom/market-outlook/industrial"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  industrial
                </Link>{' '}
                and{' '}
                <Link
                  href="/united-kingdom/market-outlook/residential"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  residential
                </Link>{' '}
                — carry the sector reading, and this page supplies the capital-market frame in
                which both sit.
              </p>
              <p>
                Cross-border capital adds its own layer: currency, tax residence, repatriation
                and the structures through which the holding is made. These are
                engagement-level questions with jurisdiction-specific answers, addressed
                alongside the client&rsquo;s own advisers, and the site&rsquo;s
                international-buyer guides carry the framework rather than the rates. The cost of
                the structure is part of the return&rsquo;s arithmetic, and it is entered into
                the underwriting rather than discovered at completion.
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
              <h2 className={H2}>Which jurisdiction applies</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                Transaction tax and property law differ across the four nations, and no
                acquisition underwriting is complete until the applicable regime is confirmed.
                England and Northern Ireland apply Stamp Duty Land Tax; Scotland applies Land
                and Buildings Transaction Tax; Wales applies Land Transaction Tax. The lease
                itself is made under the law of the nation in which the asset stands, and the law
                differs materially between England and Wales on the one hand and Scotland on the
                other, with Northern Ireland running its own registration framework. Buyers from
                abroad add a further layer of rules that depend on residence and structure.
              </p>
              <p>
                The rates and thresholds of each regime are published by the respective revenue
                authorities and change on their own schedules; they are quoted from those sources
                in engagement, never from memory or commentary. What this page carries is the
                structural rule: which regime exists where, that it must be confirmed before
                commitment, and that its cost is an input to the price the buyer can pay rather
                than an afterthought at completion. The firm&rsquo;s acquisition process treats
                the applicable tax and legal regime as a diligence item in its own right,
                recorded in the engagement file like every other.
              </p>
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
                An outlook that lists no risks is an advertisement, and the investment
                market&rsquo;s risks are structural, widely recognised and none of them removable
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
                None of these is a reason to stay out of the market; they are reasons to
                underwrite as if each of them will arrive, because over a holding period several
                will. The{' '}
                <Link
                  href="/united-kingdom/invest/strategy"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  investment strategy
                </Link>{' '}
                pages carry the discipline in full, and no page on this site promises a return,
                because none can.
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
                A forward view of the investment market is built by scenario, not forecast. Ask
                what the income does under each economic path the published sources describe;
                what the financing costs and what it would cost after each repricing; what the
                building needs within the hold and what the works earn; who buys the asset at
                exit in each scenario, on what evidence they would bid; and what the tax regime
                at exit takes. A scenario file with its assumptions visible outlives any single
                view, and it is revised as evidence arrives.
              </p>
              <p>
                The aspiration behind investment in property deserves its plain statement. Income
                held over decades is how private capital becomes independent capital: rent that
                is examined before it is bought, debt that is structured to survive the
                conditions that actually occur, and buildings that are managed rather than merely
                held. For the investors the firm acts for, the goal is not a market call — it is
                a portfolio that does not depend on one. That is the genuine case for the
                discipline, and it is available to any buyer willing to do the work.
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
                is the route for mandates this reading raises. Every figure a decision needs is
                read from source, dated and recorded in the file; where the evidence is silent,
                the file says so.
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
                below publish the dated statistics that sit behind the reading above — credit
                conditions, transaction counts, economic series and leasing surveys. Each should
                be read from the source at the date of consultation, with its definitions and
                qualifications intact, because a figure separated from its date and basis is not
                evidence.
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
            <div className="mt-14 grid gap-px border border-[#E5E2DC] bg-[#E5E2DC] sm:grid-cols-2 lg:grid-cols-4">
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
