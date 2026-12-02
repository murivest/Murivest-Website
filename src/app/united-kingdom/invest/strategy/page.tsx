import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/invest/strategy';
const PAGE_NAME = 'Investment Strategy in the United Kingdom';

export const metadata: Metadata = {
  title: 'Investment Strategy in the United Kingdom | Murivest',
  description: 'Investment strategy in the United Kingdom with Murivest Group Ltd — Differential Underwriting, scenario analysis, downside protection and exit planning.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/invest/strategy' },
  openGraph: {
    title: 'Investment Strategy in the United Kingdom | Murivest',
    description: 'Investment strategy in the United Kingdom with Murivest Group Ltd — Differential Underwriting, scenario analysis, downside protection and exit planning.',
    url: 'https://murivest.com/united-kingdom/invest/strategy',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Investment Strategy in the United Kingdom | Murivest',
    description: 'Investment strategy in the United Kingdom with Murivest Group Ltd — Differential Underwriting, scenario analysis, downside protection and exit planning.',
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
      { '@type': 'ListItem', position: 3, name: 'Invest', item: `${SITE_URL}/united-kingdom/invest` },
      { '@type': 'ListItem', position: 4, name: PAGE_NAME, item: `${SITE_URL}${PAGE_PATH}` },
    ] },
    { '@type': 'FAQPage', mainEntity: [
      { '@type': 'Question', name: 'What is Differential Underwriting?', acceptedAnswer: { '@type': 'Answer', text: 'The practice of comparing each candidate asset against underwriting criteria set before the search begins, rather than against headline market pricing. The criteria are qualitative — covenant, income durability, expenditure, occupancy exposure, exit liquidity and jurisdiction — and the discipline is downside first.' } },
      { '@type': 'Question', name: 'Does the strategy differ between commercial and residential assets?', acceptedAnswer: { '@type': 'Answer', text: 'The criteria adapt, because a lease is read differently from a tenancy agreement, but the discipline is constant: requirement before search, documents before opinion, downside before upside. The two paths are kept separate throughout the site, because mixing their vocabulary is where analysis errors begin.' } },
      { '@type': 'Question', name: 'Are returns modelled or promised?', acceptedAnswer: { '@type': 'Answer', text: 'Neither promised nor presented as certain. Scenarios are illustrative and carry their assumptions openly, and any figure that is an estimate is labelled as one. No income level, yield or outcome is guaranteed, and views on price and yield are not formal valuations.' } },
      { '@type': 'Question', name: 'How does a strategy become an instruction?', acceptedAnswer: { '@type': 'Answer', text: 'Through the acquisition mandate. The requirement is written down, the criteria are agreed, and the desk works the search against them. Investors who prefer a confidential first step may register interest instead.' } },
      { '@type': 'Question', name: 'Does the discipline change for portfolio purchases?', acceptedAnswer: { '@type': 'Answer', text: 'The criteria are applied lot by lot, because a portfolio is the aggregate of its parts and aggregation never upgrades a weak asset. What changes at scale is the sequencing — interim income, phasing and works are planned across the collection — whilst the discipline of documents before opinion remains the same.' } },
      { '@type': 'Question', name: 'How are estimates handled inside the strategy?', acceptedAnswer: { '@type': 'Answer', text: 'Labelled, always. A rent review outcome, a works cost and an exit view enter the analysis as estimates with their assumptions attached, and they are corrected as diligence replaces them with facts. Where the record does not supply a figure, the gap is stated rather than filled.' } },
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

const LINK_LIGHT =
  'text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]';
const LINK_DARK =
  'text-[#C9A87C] underline decoration-[#C9A87C]/50 underline-offset-4 transition-colors hover:text-[#F8F7F4]';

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

/* ─── PAGE CONTENT ────────────────────────────────────────────── */
const RAIL = [
  {
    title: 'Criteria before price',
    desc: 'The question is never whether the asset is typical, but whether it is right.',
  },
  {
    title: 'Order of operations',
    desc: 'Criteria first, price last, downside before upside.',
  },
  {
    title: 'Written requirement',
    desc: 'A requirement that lives only in conversation drifts.',
  },
];

const CRITERIA = [
  'Covenant — the strength and reliability of the tenant or tenants behind the income.',
  'Income durability — the unexpired term, the review pattern and the points at which income can change.',
  'Expenditure profile — the works the asset will need, planned and reactive, stated separately from income.',
  'Occupancy and void exposure — how much of the building produces income today and what a gap would cost.',
  'Exit liquidity — who the likely buyer is at the end of the hold, and what they will read in the documents.',
  'Jurisdiction and tenure — the law the asset sits under, which differs across England, Wales, Scotland and Northern Ireland.',
];

const FRAMEWORK = [
  {
    title: 'The written requirement',
    desc: 'Orientation and parameters: sector, location, size, income profile, expenditure tolerance and financing. Written down, because a requirement that lives only in conversation drifts.',
  },
  {
    title: 'The criteria',
    desc: 'Drawn from the requirement and agreed before sourcing begins. These are the standards a candidate must meet, not aspirations it should flatter.',
  },
  {
    title: 'Sourcing',
    desc: 'The managed dataset, the open market and authorised off-market engagements, worked together rather than in isolation.',
  },
  {
    title: 'Differential analysis',
    desc: 'Each candidate against the criteria, documents first. The particulars are read as claims; the papers decide.',
  },
  {
    title: 'Scenario testing',
    desc: 'Income and expenditure tested under plausible futures, with every assumption visible. Estimates stay labelled as estimates throughout.',
  },
  {
    title: 'Decision and exit',
    desc: 'The client decides on the evidence, with the exit considered before the purchase rather than after it.',
  },
];

const FAQS: { question: string; answer: React.ReactNode }[] = [
  {
    question: 'What is Differential Underwriting?',
    answer: (
      <>The practice of comparing each candidate asset against underwriting criteria set before the search begins, rather than against headline market pricing. The criteria are qualitative — covenant, income durability, expenditure, occupancy exposure, exit liquidity and jurisdiction — and the discipline is downside first.</>
    ),
  },
  {
    question: 'Does the strategy differ between commercial and residential assets?',
    answer: (
      <>The criteria adapt, because a lease is read differently from a tenancy agreement, but the discipline is constant: requirement before search, documents before opinion, downside before upside. The two paths are kept separate throughout the site, because mixing their vocabulary is where analysis errors begin.</>
    ),
  },
  {
    question: 'Are returns modelled or promised?',
    answer: (
      <>Neither promised nor presented as certain. Scenarios are illustrative and carry their assumptions openly, and any figure that is an estimate is labelled as one. No income level, yield or outcome is guaranteed, and views on price and yield are not formal valuations.</>
    ),
  },
  {
    question: 'How does a strategy become an instruction?',
    answer: (
      <>Through the{' '}
      <Link href="/united-kingdom/acquisition-mandate" className={LINK_LIGHT}>acquisition mandate</Link>. The requirement is written down, the criteria are agreed, and the desk works the search against them. Investors who prefer a confidential first step may{' '}
      <Link href="/united-kingdom/register-interest" className={LINK_LIGHT}>register interest</Link>{' '}
      instead.</>
    ),
  },
  {
    question: 'Does the discipline change for portfolio purchases?',
    answer: (
      <>The criteria are applied lot by lot, because a portfolio is the aggregate of its parts and aggregation never upgrades a weak asset. What changes at scale is the sequencing — interim income, phasing and works are planned across the collection — whilst the discipline of documents before opinion remains the same.</>
    ),
  },
  {
    question: 'How are estimates handled inside the strategy?',
    answer: (
      <>Labelled, always. A rent review outcome, a works cost and an exit view enter the analysis as estimates with their assumptions attached, and they are corrected as diligence replaces them with facts. Where the record does not supply a figure, the gap is stated rather than filled.</>
    ),
  },
];

const RELATED: { title: string; desc: string; href: string }[] = [
  {
    title: 'Investment philosophy',
    desc: 'How Murivest Group Ltd reads income, criteria and price before committing capital.',
    href: '/united-kingdom/about/investment-philosophy',
  },
  {
    title: 'Research',
    desc: 'Sourced and dated market context, used to test analysis rather than decorate it.',
    href: '/united-kingdom/research',
  },
  {
    title: 'Market outlook',
    desc: 'The current reading of the market, stated as views with their basis visible.',
    href: '/united-kingdom/market-outlook',
  },
  {
    title: 'Institutional investors',
    desc: 'Mandate structures, qualification and engagement for family offices, private banks and institutions.',
    href: '/united-kingdom/invest/institutional-investors',
  },
  {
    title: 'Off-market',
    desc: 'Discreet introductions under owner authorisation, with the disclosure controls explained.',
    href: '/united-kingdom/invest/off-market',
  },
  {
    title: 'Opportunities',
    desc: 'How live and near-term engagements are presented to registered clients.',
    href: '/united-kingdom/invest/opportunities',
  },
  {
    title: 'Acquisition mandate',
    desc: 'How a written requirement becomes an instruction and the search begins.',
    href: '/united-kingdom/acquisition-mandate',
  },
];

export default function InvestmentStrategyPage() {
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
                href="/united-kingdom/invest"
                className="transition-colors duration-300 hover:text-[#C9A87C]"
              >
                Invest
              </Link>
              <span aria-hidden="true" className="h-px w-5 bg-white/25" />
              <span className="text-white/80">Strategy</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Invest — Strategy</Eyebrow>
              <h1 className={H1}>Investment Strategy in the United Kingdom</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                An investment strategy is the set of decisions made before an asset is chosen: the orientation of the capital, the criteria an asset must meet and the tests it must survive before it is bought. Murivest Group Ltd applies a qualitative discipline it calls Differential Underwriting, and holds that discipline from framework to scenario analysis, downside protection and exit planning. This page describes the discipline as it is practised; it promises nothing, because strategy cannot promise.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link href="/united-kingdom/acquisition-mandate" className={BTN_ON_DARK}>
                  Discuss an acquisition mandate
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            DIFFERENTIAL UNDERWRITING (manifesto)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Discipline</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>
              Downside is underwritten <em className="italic text-[#C9A87C]">before</em>{' '}
              upside is discussed.
            </h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#F8F7F4] md:text-2xl`}>
                  Differential Underwriting
                </h3>
                <p className="tnr mt-6 text-[14px] leading-[1.95] text-white/75">
                  Differential Underwriting is the practice of comparing each candidate asset against underwriting criteria set before the search begins, rather than against headline market pricing. A headline price records what the market paid for a comparable asset; it does not record whether that asset fits the mandate in view. The comparison is differential by design — the question is never whether the asset is typical, but whether it is right.
                </p>
                <p className="tnr mt-6 text-[14px] leading-[1.95] text-white/75">
                  The criteria are stated, not improvised, and in a mandate they are drawn from the written requirement. Typically they read across:
                </p>

                <ul className="mt-8 space-y-3">
                  {CRITERIA.map((item) => (
                    <li key={item} className="flex gap-4">
                      <span className="mt-[0.85em] h-[1px] w-6 shrink-0 bg-[#C9A87C]" aria-hidden="true" />
                      <span className="tnr text-[14px] leading-[1.9] text-white/70">{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="tnr mt-8 text-[14px] leading-[1.95] text-white/75">
                  The discipline is qualitative by design. The criteria are stated in words, and the figures that test them come from the asset’s own documents — its leases, its costs, its compliance record — rather than from formulas applied for effect. No formula can settle whether an asset is right, so none is offered here; the discipline is the order of operations: criteria first, price last, downside before upside.
                </p>
                <p className="tnr mt-6 text-[14px] leading-[1.95] text-white/75">
                  Understood this way, strategy is less a plan than a habit of comparison. The same asset can be presented to two mandates and be right for one, wrong for the other; the difference is not the asset but the criteria it is measured against. That is why the criteria are written before the search begins, and why they are the first thing revisited when a mandate changes.
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {RAIL.map((pr) => (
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
            THE INVESTMENT FRAMEWORK
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Framework</Eyebrow>
              <h2 className={H2}>The investment framework</h2>
              <div className={`${BODY} mt-6`}>
                <p>
                  The framework turns the discipline into a sequence, and the sequence is the same whether the mandate is a single lot or a portfolio programme:
                </p>
              </div>
            </div>

            <div className="mt-16">
              {FRAMEWORK.map((s, i) => (
                <IndexRow
                  key={s.title}
                  n={i + 1}
                  title={s.title}
                  desc={s.desc}
                  last={i === FRAMEWORK.length - 1}
                />
              ))}
            </div>

            <div className={`${BODY} mt-14 max-w-2xl space-y-6`}>
              <p>
                The aspiration behind a stated framework is composure. Income that continues when sentiment turns, capital stored in assets that can be defended line by line, and the independence that comes from decisions made on criteria rather than on headlines — these are what a framework is for. It cannot remove risk, because nothing can. What it does is make risk visible, priced and owned, which is what allows a holding to be kept through the years a holding must be kept.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            SCENARIO ANALYSIS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Testing</Eyebrow>
              <h2 className={H2}>Scenario analysis</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  A scenario is a question asked in advance, and the questions are chosen for what they can break. Lease events come first: reviews, expiries and breaks are the points at which income can change, and each is dated. Voids are tested next — the gap between occupiers, and what it costs the asset while it stands. Expenditure follows, planned and reactive, and financing last: the windows at which debt must be renewed, and the headroom available when it is.
                </p>
                <p>
                  Every scenario carries its assumptions openly: the rent assumed, the void assumed, the cost assumed and the basis for each. A scenario is illustrative, not predictive, and the label matters more than the arithmetic. Nothing about an outcome is guaranteed by a model, and a model that cannot show its assumptions is not evidence.
                </p>
                <p>
                  Where market context is needed, it is drawn from the{' '}
                  <Link href="/united-kingdom/research" className={LINK_LIGHT}>research</Link>{' '}
                  and{' '}
                  <Link href="/united-kingdom/market-outlook" className={LINK_LIGHT}>market outlook</Link>{' '}
                  pages, where material is sourced and dated as recorded. Views are stated as views, and context is used to test a scenario rather than to decorate it.
                </p>
                <p>
                  Scenarios are not written once and filed. As an engagement advances — diligence findings, survey results, lease scrutiny — the assumptions are revisited and the scenarios re-run where the facts have moved. The point of the exercise is not to produce a document but to keep the decision honest while the facts are still arriving.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            DOWNSIDE PROTECTION
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Downside</Eyebrow>
              <h2 className={H2}>Downside protection</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Downside is examined before upside, and in that order deliberately. The exposures that break an asset are known: a tenant in difficulty, a void that outlasts its provision, capital works that arrive larger than estimated, obsolescence measured against newer stock, and refinancing that meets a narrower market than the one that lent. Each is named, dated where it can be, and carried into the analysis as a cost rather than a footnote.
                </p>
                <p>
                  Protection is structural before it is clever. Covenant strength carries income through a hard year; income durability sets how long a mistake takes to correct; an expenditure profile stated separately from income keeps the two from blurring; financing headroom leaves room for the year that goes badly; and clarity of tenure and jurisdiction prevents the legal surprise no yield compensates for. None of this eliminates risk. It ensures the risks taken are the ones intended.
                </p>
                <p>
                  The limits are stated plainly. Selection weighs risk; it does not abolish it, and leverage magnifies losses as readily as gains. Jurisdiction-specific points — tenure, registration, transaction tax — differ across England, Wales, Scotland and Northern Ireland, and are confirmed during transaction work rather than assumed on the page.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            HOW STRATEGIES DIFFER
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Orientations</Eyebrow>
              <h2 className={H2}>How strategies differ</h2>
              <div className={`${BODY} mt-6`}>
                <p>
                  The discipline is constant; the orientation of the capital is not, and the framework accommodates the main orientations without changing its order of operations:
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Income orientation
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  An income-led strategy buys the rent. Covenant, unexpired term and the review pattern carry the weight, expenditure is scrutinised before the income is credited, and the exit is planned around the durability of the tenant behind it. The questions are about endurance: what the income is, what it costs to keep it, and what could interrupt it.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Capital growth orientation
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  A growth-led strategy buys what an asset can become. The works that create the change are costed before the vision is credited, the consent and regulatory path is examined rather than assumed, and the analysis is honest about the gap between a plan and its outcome. Nothing about planning, cost or timing is taken on faith; each is tested, and each carries its estimate with it.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                A deliberate weighting
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Many mandates sit between the two — income for the present, works for the future — and the framework handles the combination by pricing both sides of it. What the framework never does is let the growth story pay for the analysis: the income as documented supports the asset, and the works are justified on their own evidence, separately.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            EXIT PLANNING
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Exit</Eyebrow>
              <h2 className={H2}>Exit planning</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  An exit is considered at acquisition, not discovered at the end. The questions are practical: who the likely buyer is at the end of the hold, what that buyer will read in the documents, and which lease events fall due while the asset is held. An asset whose unexpired term will be short at the likely point of sale, or whose documentation has drifted out of order, is harder to exit than its particulars suggest — and the analysis says so before the purchase.
                </p>
                <p>
                  Liquidity is treated as a fact of the asset class. Direct property exits take months to organise even when everything goes well, and the documentation kept from day one is what shortens them later: titles in order, leases complete, compliance current. The exit view itself is a view, labelled as an estimate with its assumptions written alongside. Where a formal valuation is required, it is commissioned explicitly, with its basis, purpose and limitations stated.
                </p>
                <p>
                  Exit readiness is also a matter of conduct during the hold. Approaches arrive when they arrive, and an owner who has kept the file current can answer one seriously rather than scramble; an owner who has not must either pause the process or negotiate from weakness. The strategy treats the exit file as part of the asset, maintained for as long as the asset is held.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            WHAT STRATEGY CANNOT DO
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Limits</Eyebrow>
              <h2 className={H2}>What strategy cannot do</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Strategy is not prediction, and this page draws no forecasts. Markets move, regulation moves with them, and the fiscal and legal frameworks differ across England, Wales, Scotland and Northern Ireland — all of which can change between exchange and exit. What strategy provides is not foresight but posture: criteria that hold, scenarios that were asked in advance, and a downside that was priced before it was felt.
                </p>
                <p>
                  Judgment remains the irreducible part. Criteria, scenarios and structures reduce the surface area for error, but they do not decide; a person decides, on evidence, and carries the responsibility for it. The framework exists to make that decision worth carrying — informed, documented and reviewable — rather than to automate it.
                </p>
                <p>
                  The philosophy behind the discipline is set out on the{' '}
                  <Link href="/united-kingdom/about/investment-philosophy" className={LINK_LIGHT}>investment philosophy</Link>{' '}
                  page in fuller form, and the{' '}
                  <Link href="/united-kingdom/invest/institutional-investors" className={LINK_LIGHT}>institutional investors</Link>{' '}
                  page describes how the same process is adapted for family offices, private banks and institutions. To put the discipline to work on a requirement, begin with the{' '}
                  <Link href="/united-kingdom/acquisition-mandate" className={LINK_LIGHT}>acquisition mandate</Link>.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            FAQ
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-4">
                <Eyebrow>Questions</Eyebrow>
                <h2 className={`${H2} mb-6`}>Frequently asked questions</h2>
              </div>

              <div className="lg:col-span-8">
                {FAQS.map((faq) => (
                  <details key={faq.question} className="group border-b border-[#E5E2DC] py-6 first:border-t">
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
                    <div className="tnr mt-4 max-w-2xl text-[14px] leading-[1.85] text-[#5A5A5A]">
                      {faq.answer}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            RELATED PAGES (numbered index)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Related</Eyebrow>
              <h2 className={H2}>Related pages</h2>
            </div>

            <div className="mt-16">
              {RELATED.map((r, i) => (
                <IndexRow
                  key={r.href}
                  n={i + 1}
                  title={r.title}
                  desc={r.desc}
                  href={r.href}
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
