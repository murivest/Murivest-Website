/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — RESIDENTIAL MARKET OUTLOOK (UNITED KINGDOM)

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
const PAGE_PATH = '/united-kingdom/market-outlook/residential';
const PAGE_NAME = 'Residential Market Outlook';

export const metadata: Metadata = {
  title: 'Residential Market Outlook | Murivest United Kingdom',
  description: 'The residential market outlook for the United Kingdom from Murivest Group Ltd — sales and lettings as distinct markets, financing, supply, risks and sources.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/market-outlook/residential' },
  openGraph: {
    title: 'Residential Market Outlook | Murivest United Kingdom',
    description: 'The residential market outlook for the United Kingdom from Murivest Group Ltd — sales and lettings as distinct markets, financing, supply, risks and sources.',
    url: 'https://murivest.com/united-kingdom/market-outlook/residential',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Residential Market Outlook | Murivest United Kingdom',
    description: 'The residential market outlook for the United Kingdom from Murivest Group Ltd — sales and lettings as distinct markets, financing, supply, risks and sources.',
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
      { '@type': 'Question', name: 'What does the residential market outlook cover?', acceptedAnswer: { '@type': 'Answer', text: 'The United Kingdom residential market read as two strands: the sales market, where ownership trades against completed, dated evidence and financing conditions, and the letting market, where households rent homes under tenancy law. It covers demand, supply, transaction conditions, price evidence and the risks, and publishes no figures of its own.' } },
      { '@type': 'Question', name: 'Are the sales and letting readings combined anywhere?', acceptedAnswer: { '@type': 'Answer', text: 'No. The two strands share stock but run on different law, different evidence and different participants. The letting strand\u2019s regulation and compliance are read in detail on the rental market outlook page, where the separation is maintained throughout.' } },
      { '@type': 'Question', name: 'Where are the actual figures?', acceptedAnswer: { '@type': 'Answer', text: 'In the public sources named on the page: the UK House Price Index and the wider economic series at the Office for National Statistics, the Bank of England\u2019s rate decisions and mortgage-market publications, the transaction statistics of HM Revenue and Customs and the devolved revenue authorities, the housing supply statistics of the Ministry of Housing, Communities and Local Government, and the Royal Institution of Chartered Surveyors\u2019 published surveys. Read them at the date of consultation.' } },
      { '@type': 'Question', name: 'Is a market comment a valuation?', acceptedAnswer: { '@type': 'Answer', text: 'No. Views on price and yield are not formal valuations and must not be relied upon as such. A formal valuation is commissioned explicitly, with its basis, purpose and limitations stated; an asking price, an automated estimate and a survey answer different questions again.' } },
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
    desc: 'Nothing here forecasts house prices, rents or rates.',
  },
  {
    title: 'It publishes no figures of its own',
    desc: 'Prices, rents, transaction counts and lending data belong to the sources named below, each with its own date.',
  },
  {
    title: 'It separates reading from valuation',
    desc: 'An asking price, an automated estimate and a formal valuation are three different things, and only the last is commissioned with its basis, purpose and limitations stated.',
  },
  {
    title: 'It respects jurisdiction',
    desc: 'Nothing here applies one nation’s rules to another’s.',
  },
];

const RISKS = [
  'Financing risk — a mortgage is a long commitment priced on the day of arrangement; rate movements and personal circumstances both change what it costs to hold.',
  'Overpaying risk — the market’s evidence is local and lagged, and a price paid on asking-price evidence rather than completed comparables is a price paid on wishes.',
  'Transaction-cost risk — the costs of moving are multiple and arrive at fixed points; underestimating them constrains the budget at completion.',
  'Condition risk — surveys exist because defects are common and expensive; a purchase without one prices the building on hope.',
  'Tenure risk — leasehold carries obligations that run past the purchase: service charges, management and the lease’s own events; the tenure’s documents are read before exchange.',
  'Regulatory risk — tenancy reform, energy standards and licensing change what ownership and letting cost, and they change it on specific properties.',
  'Liquidity risk — housing is the least liquid asset most households hold; the exit is a market process with its own timeline, not a withdrawal.',
];

const FAQS = [
  {
    question: 'What does the residential market outlook cover?',
    answer:
      'The United Kingdom residential market read as two strands: the sales market, where ownership trades against completed, dated evidence and financing conditions, and the letting market, where households rent homes under tenancy law. It covers demand, supply, transaction conditions, price evidence and the risks, and publishes no figures of its own.',
  },
  {
    question: 'Are the sales and letting readings combined anywhere?',
    answer:
      'No. The two strands share stock but run on different law, different evidence and different participants. The letting strand’s regulation and compliance are read in detail on the rental market outlook page, where the separation is maintained throughout.',
  },
  {
    question: 'Where are the actual figures?',
    answer:
      'In the public sources named on the page: the UK House Price Index and the wider economic series at the Office for National Statistics, the Bank of England’s rate decisions and mortgage-market publications, the transaction statistics of HM Revenue and Customs and the devolved revenue authorities, the housing supply statistics of the Ministry of Housing, Communities and Local Government, and the Royal Institution of Chartered Surveyors’ published surveys. Read them at the date of consultation.',
  },
  {
    question: 'Is a market comment a valuation?',
    answer:
      'No. Views on price and yield are not formal valuations and must not be relied upon as such. A formal valuation is commissioned explicitly, with its basis, purpose and limitations stated; an asking price, an automated estimate and a survey answer different questions again.',
  },
];

const SOURCES = [
  'Office for National Statistics — the UK House Price Index, the private rental price series, and the employment, earnings and inflation series behind affordability.',
  'Bank of England — interest rate decisions, the Monetary Policy Report and mortgage-market and financial stability publications.',
  'HM Revenue and Customs — quarterly Stamp Duty Land Tax statistics for England and Northern Ireland; the devolved revenue authorities publish the equivalents for Scotland and Wales.',
  'Ministry of Housing, Communities and Local Government — housing supply, planning and landlord statistics for England.',
  'Royal Institution of Chartered Surveyors — published survey series, including the UK Residential Market Survey.',
  'HM Land Registry and the devolved registers — the records in which completed ownership and price are registered.',
];

const RELATED = [
  { tag: 'Market outlook', title: 'Market outlook', desc: 'The national hub — the framework this page applies to the residential market.', href: '/united-kingdom/market-outlook' },
  { tag: 'Market outlook', title: 'Rental market outlook', desc: 'The letting strand read in full — commercial leasing and residential letting kept apart.', href: '/united-kingdom/market-outlook/rental-market' },
  { tag: 'Market outlook', title: 'London outlook', desc: 'The capital read district by district — depth, constraints and the international bid.', href: '/united-kingdom/market-outlook/london' },
  { tag: 'Market outlook', title: 'Manchester outlook', desc: 'A broad regional market read district by district, from centre to suburbs.', href: '/united-kingdom/market-outlook/manchester' },
  { tag: 'Sectors', title: 'Residential sector', desc: 'How the firm works the residential sector in engagements.', href: '/united-kingdom/sectors/residential' },
  { tag: 'Sectors', title: 'Build to rent sector', desc: 'The institutional corner of the letting strand, managed and underwritten at scale.', href: '/united-kingdom/sectors/build-to-rent' },
  { tag: 'Listings', title: 'Residential listings', desc: 'Homes on the record, rendered as the record supplies them.', href: '/united-kingdom/listings/residential-property' },
  { tag: 'Contact', title: 'Contact the desk', desc: 'Bring a requirement or a question formed by this outlook to the residential desk.', href: '/united-kingdom/contact' },
];

export default function ResidentialMarketOutlookPage() {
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
              <span className="text-white/80">Residential</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Market Outlook — Residential</Eyebrow>
              <h1 className={H1}>Residential Market Outlook</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                A residential market outlook is a reading of conditions in the market for
                homes, which is two markets at once — the sales market in which ownership
                trades, and the letting market in which occupation is rented — running on
                different evidence, different law and different clocks. This page sets out the
                Murivest Group Ltd qualitative reading of the United Kingdom residential market:
                demand, supply, transaction conditions, price evidence and the letting strand,
                with the risks stated openly. No figures are published here; the public sources
                that carry the dated numbers are named below, to be consulted at the time of
                reading.
              </p>
              <div className="mt-10">
                <Link href="/united-kingdom/contact" className={BTN_GHOST_DARK}>
                  Enquire with the residential desk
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
              <h2 className={H2}>Two markets, one word</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                A residential market outlook covers two markets that are usually spoken of as
                one. The sales market is where ownership trades: households, lenders, surveyors
                and conveyancers transacting homes one at a time, priced against comparables and
                financed against income. The letting market is where occupation is rented:
                landlords and households under tenancy law, with rents set locally and
                regulation moving separately in each nation of the United Kingdom. The two share
                stock and sentiment, but their evidence, their law and their participants differ
                — and this page keeps them apart throughout.
              </p>
              <p>
                The residential market is also the market most exposed to the general economy.
                Employment and earnings feed affordability; financing costs feed what a mortgage
                can carry; confidence feeds whether a household moves at all. Because the stock
                changes slowly — construction adds a small share in any year, and most
                transactions are of homes that already exist — the market&rsquo;s short-run
                behaviour is mostly the behaviour of the existing stock, repriced rather than
                rebuilt.
              </p>
              <p>
                The reading below takes demand, supply, transactions, the letting strand and
                price evidence in turn, stays qualitative throughout, and names the public
                sources — the Office for National Statistics, the Bank of England, HM Revenue
                and Customs, the Ministry of Housing, Communities and Local Government and the
                Royal Institution of Chartered Surveyors — from which the dated figures come.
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
                  Four commitments govern the page.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  The residential market attracts the most confident commentary of any property
                  market, because everyone holds an opinion formed of one transaction — their
                  own. The antidote is the question set this page supports: what can the
                  household afford to carry, verified against income rather than against hope;
                  what does the specific home cost to own and to run, including the charges that
                  arrive after completion; what does the local evidence — completed, dated,
                  like-for-like — actually show; and what falls due on the tenure, in taxes and
                  in works, within the intended hold.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  Where a question needs the deeper written work, the{' '}
                  <Link
                    href="/united-kingdom/research"
                    className="text-[#C9A87C] underline decoration-[#C9A87C]/50 underline-offset-4 transition-colors hover:text-[#F8F7F4]"
                  >
                    research hub
                  </Link>{' '}
                  carries the desk&rsquo;s studies; where it needs homes rather than analysis,
                  the{' '}
                  <Link
                    href="/united-kingdom/listings/residential-property"
                    className="text-[#C9A87C] underline decoration-[#C9A87C]/50 underline-offset-4 transition-colors hover:text-[#F8F7F4]"
                  >
                    residential listings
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
            III — DEMAND
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Demand</Eyebrow>
              <h2 className={H2}>What moves the sales market</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                Demand for owner-occupied housing is derived from household formation,
                employment and the cost of finance. Household formation is demographic and
                slow; employment and earnings are cyclical; and the mortgage rate applies to
                both, determining what a given income can carry each month. The Bank of England
                publishes the decisions and projections that set the financing baseline, and the
                employment and earnings series sit with the Office for National Statistics; none
                are quoted here, because the market reads from them direction and structure
                rather than headlines.
              </p>
              <p>
                Mortgage availability is the transmission mechanism between the economy and the
                market, and it behaves in two dimensions: the rate, and the willingness to lend.
                Income multiples, deposit requirements and the treatment of self-employment and
                variable income all move with credit conditions, and a reading of the sales
                market that ignores the second dimension mistakes the price of finance for its
                availability. The two do not always move together, and the difference is where
                transactions stall.
              </p>
              <p>
                Demand also arrives from outside the sales market: households renting who would
                buy if conditions allowed, families restructuring across generations, and buyers
                from abroad whose requirements differ in currency, tax and remoteness. Each
                arrives with its own constraints, and each is read separately in an engagement
                rather than averaged into a single demand curve. The{' '}
                <Link
                  href="/united-kingdom/market-outlook/rental-market"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  rental market outlook
                </Link>{' '}
                carries the strand they leave behind.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IV — SUPPLY
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Supply</Eyebrow>
              <h2 className={H2}>Supply, the existing stock and the pipeline</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                The stock of homes changes slowly, and that slow change is the market&rsquo;s
                deep structure. New construction adds a small fraction of the stock in any
                year; the supply that reaches the market arrives mostly through existing owners
                deciding to sell — a decision driven by life events, by the cost and friction of
                moving, and by confidence. This is why the sales market can tighten or loosen
                quickly without any change in construction: the same homes simply change hands
                less often, or more.
              </p>
              <p>
                The pipeline is nonetheless real, and it is measurable. The Ministry of Housing,
                Communities and Local Government publishes the housing supply and planning
                statistics for England, and construction statistics sit with the Office for
                National Statistics; together they carry the dated picture of what is being
                built, where, and under what consents. The pipeline reaches the market with long
                lags, and its composition — tenure, density, location — shapes the segments it
                serves rather than the market as a whole.
              </p>
              <p>
                The second-hand market&rsquo;s friction is its own supply variable. Transaction
                taxes, legal process, survey and lending timelines all sit between an
                owner&rsquo;s decision to sell and a buyer&rsquo;s completion, and when the
                friction rises the market&rsquo;s turnover falls — which shows in transaction
                statistics before it shows in prices. The quarterly Stamp Duty Land Tax
                statistics published by HM Revenue and Customs record the transactions that did
                complete in England and Northern Ireland, and the devolved revenue authorities
                record their own.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            V — TRANSACTIONS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Transactions</Eyebrow>
              <h2 className={H2}>Transaction conditions and the cost of moving</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                A residential transaction is a chain of dependent commitments: offer, mortgage
                offer, survey, contract, exchange and completion, with each link able to delay
                the whole. Conditions in the market are therefore read not only from prices but
                from the chain — how long it runs, where it breaks and how often it re-forms.
                The legal framework differs by nation, and the process discipline that manages
                the chain well is worth more to a mover than any market commentary.
              </p>
              <p>
                The costs of moving are multiple, and they arrive at different points:
                transaction tax under the applicable nation&rsquo;s regime, legal and
                conveyancing fees, survey costs, lender fees, removal, and — on completion — the
                charges that attach to the tenure itself. This page describes the structure and
                not the rates, because the rates are set by government schedules and are quoted
                accurately only from them; the jurisdiction note below names which regime applies
                where. Budgeted together, the costs decide how far a given sum of capital
                actually reaches, which is why they are scheduled before the search narrows
                rather than after.
              </p>
              <p>
                For first-time buyers the chain carries its own anxieties — deposit, eligibility,
                the costs that appear at completion — and these are addressed concretely on the
                firm&rsquo;s{' '}
                <Link
                  href="/united-kingdom/buy"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  buying guides
                </Link>
                . The reading here stays with the structure: the chain, the costs and the
                evidence, because a purchase managed on that structure survives the surprises
                that sink the unprepared. The questions repeat for every buyer, which is why the
                guides answer them once, properly, rather than leaving each household to
                rediscover them.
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
                &ldquo;A home is consumed and held at once; the sales market and the letting
                market price the same walls on different evidence, and the separation is the
                analysis.&rdquo;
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
            VI — LETTINGS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Lettings</Eyebrow>
              <h2 className={H2}>The letting strand, read qualitatively</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                The letting market is where households rent homes from landlords under tenancy
                law, and it runs on different evidence from the sales market: rents agreed
                privately, deposits protected under scheme rules, and a stock of rented homes
                that moves between tenures as landlords buy and sell. Demand follows the same
                forces as the sales market — employment, earnings, household formation — plus
                the affordability relationship between renting and buying, which shifts
                households between the tenures in both directions. Because rents are agreed
                privately the evidence is thinner than the sales market&rsquo;s and moves more
                quietly, which is why the published indices are read alongside local letting
                records rather than instead of them.
              </p>
              <p>
                Landlord behaviour is the supply side of the strand. Landlords respond to
                financing costs, to the return available after management and compliance, and to
                regulation, which in the residential strand moves more often than in the
                commercial. The regulatory direction — tenancy reform, energy standards,
                licensing — changes what holding a let property costs and what it requires, and
                the changes land on specific properties and specific tenancies rather than on
                the market in aggregate. The{' '}
                <Link
                  href="/united-kingdom/market-outlook/rental-market"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  rental market outlook
                </Link>{' '}
                reads that regulatory strand in detail, and this page defers to it rather than
                duplicating it.
              </p>
              <p>
                Build to rent adds an institutional corner to the strand: purpose-built stock
                held for income and managed professionally, with service standards and terms
                that differ from the incidental landlord&rsquo;s. The{' '}
                <Link
                  href="/united-kingdom/sectors/build-to-rent"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  build to rent sector page
                </Link>{' '}
                describes how the firm works that corner. The evidence base for rents across the
                strand sits with the published series named in the sources below.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VII — PRICING
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Pricing</Eyebrow>
              <h2 className={H2}>Price evidence and valuation context</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                Residential price evidence is published, dated and hierarchical, and the
                hierarchy matters. Asking prices are intentions; completion prices are facts,
                recorded in the registers and in the revenue statistics; and indices — the UK
                House Price Index published by the Office for National Statistics with the land
                registries — blend completed transactions into a comparable series. A reading
                that starts from asking prices starts from wishes; a reading that starts from
                completed, dated, like-for-like evidence starts from facts.
              </p>
              <p>
                Valuation behaves the same way. A mortgage valuation answers the
                lender&rsquo;s question; a survey answers the buyer&rsquo;s question about
                condition and cost; and a formal valuation answers a stated purpose with its
                basis and limitations declared. These are different products answering different
                questions, and using one where another is needed is among the most common errors
                in the market. Where the firm expresses a view on price, it is a view on
                evidence, and it is not a valuation until it is commissioned as one.
              </p>
              <p>
                Yields in the letting strand — the relationship between rent and price — are
                computed from evidence, not quoted from headlines. A yield computed from a
                market rent estimate and an asking price is an estimate resting on an intention;
                a yield computed from a contracted rent and a completed price is a fact. The
                difference is the whole discipline, and it is applied property by property in an
                engagement rather than carried as a market constant.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VIII — CONTEXT
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Context</Eyebrow>
              <h2 className={H2}>Regional variation, and which jurisdiction applies</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl`}>
              <p>
                The market&rsquo;s regional variation is a variation in evidence and constraint
                as much as in level. London behaves as a federation of districts with its own
                depth and its own international bid; the regional cities price against their own
                employment bases; and the towns and coastal markets read from thinner evidence,
                where a single unusual transaction can move a street average. The city outlooks
                for{' '}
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
                carry the district reading, and the{' '}
                <Link
                  href="/united-kingdom/market-outlook"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  national hub
                </Link>{' '}
                carries the framework.
              </p>
            </div>
            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Which jurisdiction
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl`}>
                <p>
                  The United Kingdom runs four property law regimes. England and Wales share
                  much of the tenure framework — leasehold in particular — but Wales sets its
                  own transaction tax, the Land Transaction Tax. Scotland runs its own law of
                  property, its own registration system and its own Land and Buildings
                  Transaction Tax, with an offer process that differs materially from English
                  practice. Northern Ireland registers and taxes separately under its own
                  framework, with Stamp Duty Land Tax applying. This page describes none of them
                  in rates or detail; transaction work confirms the applicable regime before
                  commitment, and every guide on this site states the nation it addresses
                  wherever tax or tenure is discussed.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IX — RISKS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Risks</Eyebrow>
              <h2 className={H2}>Risks and considerations</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl`}>
              <p>
                An outlook that lists no risks is an advertisement, and the residential
                market&rsquo;s risks are structural, widely recognised and none of them
                removable by selection alone:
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
                None of these is a reason not to buy; they are reasons to buy with the evidence
                read, the costs scheduled and the tenure understood before exchange. The guides
                on this site carry that preparation in full, and no page on this site promises an
                outcome, because none can.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            X — FORWARD VIEW
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Forward view</Eyebrow>
              <h2 className={H2}>Forward-looking considerations</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                A forward view of the residential market is built by scenario, not forecast. Ask
                what the household&rsquo;s position looks like if financing tightens and if it
                eases; what the specific property costs to hold each year, with every charge
                itemised; what falls due within the intended hold — works, compliance, tax
                events; and what the local evidence says about the exit, whenever it comes.
                Scenarios carry their assumptions openly and are revised as evidence arrives,
                which is why the scenario file outlives any single view of the market.
              </p>
              <p>
                The aspiration behind a home deserves its plain statement. For most households a
                home is at once security and the largest financial commitment they will make — a
                place consumed daily and held as capital across decades, and eventually, for
                many, passed on. Owned with the evidence read and the costs scheduled, it does
                what no other holding does so completely: it houses a life while it compounds.
                That case is made by preparation, not prediction, and preparation is what this
                page is written to support.
              </p>
              <p>
                The{' '}
                <Link
                  href="/united-kingdom/research"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  research hub
                </Link>{' '}
                carries the desk&rsquo;s written studies, and the{' '}
                <Link
                  href="/united-kingdom/contact"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  contact page
                </Link>{' '}
                is the route for household requirements this reading raises. Figures that matter
                to a decision are read from source, dated and recorded; where the sources are
                silent, the gap is stated rather than smoothed over.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            XI — FAQ
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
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
            XII — SOURCES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>References</Eyebrow>
              <h2 className={H2}>Sources and further reading</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl`}>
              <p>
                This outlook deliberately publishes no figures of its own. The public sources
                below publish the dated statistics that sit behind the reading above — price
                indices, transaction counts, lending conditions, supply measures and housing
                surveys. Each should be read from the source at the date of consultation, with
                its definitions and qualifications intact, because a figure separated from its
                date and basis is not evidence.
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
            XIII — RELATED PAGES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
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
