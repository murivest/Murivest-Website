/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — UNITED KINGDOM MARKET OUTLOOK HUB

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
const PAGE_PATH = '/united-kingdom/market-outlook';
const PAGE_NAME = 'United Kingdom Property Market Outlook';

export const metadata: Metadata = {
  title: 'UK Property Market Outlook | Murivest United Kingdom',
  description: 'A qualitative outlook for the United Kingdom property market from Murivest Group Ltd — conditions, transmission channels, risks and where the figures are published.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/market-outlook' },
  openGraph: {
    title: 'UK Property Market Outlook | Murivest United Kingdom',
    description: 'A qualitative outlook for the United Kingdom property market from Murivest Group Ltd — conditions, transmission channels, risks and where the figures are published.',
    url: 'https://murivest.com/united-kingdom/market-outlook',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'UK Property Market Outlook | Murivest United Kingdom',
    description: 'A qualitative outlook for the United Kingdom property market from Murivest Group Ltd — conditions, transmission channels, risks and where the figures are published.',
  },
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', name: 'Murivest Group Ltd', url: SITE_URL, slogan: 'Principal Intelligence in Institutional Real Estate' },
    { '@type': 'WebPage', name: PAGE_NAME, url: `${SITE_URL}${PAGE_PATH}` },
    { '@type': 'CollectionPage', name: PAGE_NAME, url: `${SITE_URL}${PAGE_PATH}`, description: 'The market outlook pages published for the United Kingdom section: the national reading, the regional markets of London, Manchester and Birmingham, and the commercial sectors.' },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'United Kingdom', item: `${SITE_URL}/united-kingdom` },
      { '@type': 'ListItem', position: 3, name: 'Market Outlook', item: `${SITE_URL}/united-kingdom/market-outlook` },
      { '@type': 'ListItem', position: 4, name: PAGE_NAME, item: `${SITE_URL}${PAGE_PATH}` },
    ] },
    { '@type': 'FAQPage', mainEntity: [
      { '@type': 'Question', name: 'What is the Murivest Group Ltd market outlook?', acceptedAnswer: { '@type': 'Answer', text: 'A qualitative reading of conditions across the United Kingdom property market: the channels through which the economy, financing, regulation and supply transmit into prices, rents and yields. It is a framework for consultation rather than a forecast, and it publishes no figures of its own.' } },
      { '@type': 'Question', name: 'Where are the actual market figures?', acceptedAnswer: { '@type': 'Answer', text: 'In the public sources named throughout the page and gathered in the sources section: the Office for National Statistics, the Bank of England, HM Revenue and Customs and the devolved revenue authorities, the Ministry of Housing, Communities and Local Government, and the surveys published by the Royal Institution of Chartered Surveyors. Read them at the date of consultation, because every figure carries its own date.' } },
      { '@type': 'Question', name: 'Is the outlook a valuation?', acceptedAnswer: { '@type': 'Answer', text: 'No. Views on price and yield are not formal valuations and must not be relied upon as such. A formal valuation is commissioned explicitly, with its basis, purpose and limitations stated.' } },
      { '@type': 'Question', name: 'How often is the outlook revised?', acceptedAnswer: { '@type': 'Answer', text: 'As conditions change rather than on a calendar. When the evidence moves, the reading is revised; when it has not moved, the reading stands. The structure is kept stable so that successive readings can be compared section by section.' } },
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
    title: 'It is a framework, not a forecast',
    desc: 'The sections describe how channels behave: what drives them, what transmits along them and what usually breaks. They do not predict where any index, rent or yield goes next, because prediction is not what an outlook of this kind can honestly offer.',
  },
  {
    title: 'It publishes no figures of its own',
    desc: 'No price level, transaction count, rental growth rate or yield appears on this page. Dated statistics belong to their published sources, which are named in each section and gathered below. Read them there, at the date of consultation.',
  },
  {
    title: 'It separates reading from valuation',
    desc: 'Views on price and yield set out here are not formal valuations and must not be relied upon as such. Where a formal valuation is required, it is commissioned explicitly, with its basis, purpose and limitations stated.',
  },
  {
    title: 'It is revised as conditions change',
    desc: 'The page is not issued on a calendar. When the evidence moves, the reading is revised; when it has not moved, the reading stands. The stable structure is what makes the revisions readable.',
  },
];

const RISKS = [
  'Financing risk — the cost and availability of debt move with conditions outside property, and maturities concentrate the effect on owners rather than spreading it.',
  'Counterparty risk — income is only as durable as the covenant behind it, and tenant default is the classic channel through which a paper yield becomes a capital loss.',
  'Regulatory risk — tenancy reform, safety and energy standards, planning and taxation all change, and each change lands on specific stock and specific leases.',
  'Obsolescence risk — specification moves faster than buildings, and the stock that loses letability first is usually the stock whose grade was already second.',
  'Liquidity risk — direct property exits take months even in good conditions, and thin markets widen the gap between expectation and bid.',
  'Concentration risk — a single tenant, a single sector or a single district can concentrate exposure that a portfolio view would have spread.',
  'Data risk — decisions built on unsourced or stale figures inherit the errors silently; the discipline of dated sources is a risk control, not a stylistic preference.',
];

const OUTLOOK_PAGES = [
  {
    title: 'London',
    desc: 'The London outlook — depth of bid, district reading and the constraints on supply in the capital.',
    href: '/united-kingdom/market-outlook/london',
  },
  {
    title: 'Manchester',
    desc: 'The Manchester outlook — a broad regional occupational base read district by district.',
    href: '/united-kingdom/market-outlook/manchester',
  },
  {
    title: 'Birmingham',
    desc: 'The Birmingham outlook — central location, regeneration quarters and an industrial inheritance.',
    href: '/united-kingdom/market-outlook/birmingham',
  },
  {
    title: 'Offices',
    desc: 'The office outlook — specification, obsolescence and the two-tier structure of the sector.',
    href: '/united-kingdom/market-outlook/offices',
  },
  {
    title: 'Retail',
    desc: 'The retail outlook — consumer redistribution, lease structures and covenant discipline.',
    href: '/united-kingdom/market-outlook/retail',
  },
  {
    title: 'Industrial',
    desc: 'The industrial and logistics outlook — specification rules and the land and power constraint.',
    href: '/united-kingdom/market-outlook/industrial',
  },
  {
    title: 'Residential',
    desc: 'The residential outlook — sales and lettings as distinct markets across four jurisdictions.',
    href: '/united-kingdom/market-outlook/residential',
  },
  {
    title: 'Investment',
    desc: 'The investment and capital markets outlook — pricing, credit and the discipline of acquisition.',
    href: '/united-kingdom/market-outlook/investment',
  },
  {
    title: 'Rental market',
    desc: 'The rental market outlook — commercial leasing and residential letting as separate strands.',
    href: '/united-kingdom/market-outlook/rental-market',
  },
];

const FAQS = [
  {
    question: 'What is the Murivest Group Ltd market outlook?',
    answer:
      'A qualitative reading of conditions across the United Kingdom property market: the channels through which the economy, financing, regulation and supply transmit into prices, rents and yields. It is a framework for consultation rather than a forecast, and it publishes no figures of its own.',
  },
  {
    question: 'Where are the actual market figures?',
    answer:
      'In the public sources named throughout the page and gathered in the sources section below: the Office for National Statistics, the Bank of England, HM Revenue and Customs and the devolved revenue authorities, the Ministry of Housing, Communities and Local Government, and the surveys published by the Royal Institution of Chartered Surveyors. Read them at the date of consultation, because every figure carries its own date.',
  },
  {
    question: 'Is the outlook a valuation?',
    answer:
      'No. Views on price and yield are not formal valuations and must not be relied upon as such. A formal valuation is commissioned explicitly, with its basis, purpose and limitations stated.',
  },
  {
    question: 'How often is the outlook revised?',
    answer:
      'As conditions change rather than on a calendar. When the evidence moves, the reading is revised; when it has not moved, the reading stands. The structure is kept stable so that successive readings can be compared section by section.',
  },
];

const SOURCES = [
  'Office for National Statistics — national and regional economic statistics covering output, employment, earnings, inflation and construction, and the UK House Price Index for residential prices across the United Kingdom.',
  'Bank of England — interest rate decisions, the Monetary Policy Report and financial stability publications.',
  'HM Revenue and Customs — quarterly Stamp Duty Land Tax statistics for England and Northern Ireland.',
  'Revenue Scotland and the Welsh Revenue Authority — quarterly statistics for Land and Buildings Transaction Tax and Land Transaction Tax respectively.',
  'Ministry of Housing, Communities and Local Government — housing supply, planning and net additional dwellings statistics, including the English Housing Survey.',
  'Royal Institution of Chartered Surveyors — published survey series including the Commercial Property Monitor and the UK Residential Market Survey.',
  'Valuation Office Agency — published commercial property and private rental market statistics for England.',
];

const RELATED = [
  { tag: 'Research', title: 'Research', desc: 'The research hub — sector studies, economics and market reports, sourced and dated as recorded.', href: '/united-kingdom/research' },
  { tag: 'Market outlook', title: 'Investment outlook', desc: 'Pricing, credit conditions and the acquisition discipline behind the capital markets reading.', href: '/united-kingdom/market-outlook/investment' },
  { tag: 'Market outlook', title: 'Rental market outlook', desc: 'Commercial leasing demand and residential letting, kept as clearly separated strands.', href: '/united-kingdom/market-outlook/rental-market' },
  { tag: 'Market outlook', title: 'London outlook', desc: 'The regional reading applied to the capital, district by district.', href: '/united-kingdom/market-outlook/london' },
  { tag: 'Market outlook', title: 'Offices outlook', desc: 'The sector reading for offices — specification, obsolescence and lease events.', href: '/united-kingdom/market-outlook/offices' },
  { tag: 'Contact', title: 'Contact the desk', desc: 'Bring a requirement or a question formed by this outlook to the United Kingdom desk.', href: '/united-kingdom/contact' },
];

export default function MarketOutlookPage() {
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
              <span className="text-white/80">Market Outlook</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Market Outlook</Eyebrow>
              <h1 className={H1}>United Kingdom Property Market Outlook</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                A market outlook is a structured reading of conditions: what is driving
                demand, what is constraining supply, and how changes in financing,
                regulation and occupier behaviour transmit into prices, rents and yields.
                This page sets out the Murivest Group Ltd reading for the United Kingdom,
                written deliberately in qualitative terms. It names the forces at work and
                the public sources where the dated figures are published, and it quotes no
                statistics of its own.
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
              <h2 className={H2}>The United Kingdom market, read as conditions</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                The United Kingdom property market is best read as a set of connected
                markets rather than one: commercial and residential, four legal
                jurisdictions, and regional markets that move on cycles of their own. What
                links them is transmission. A change in the cost of money reaches every
                asset class through financing and pricing; a change in regulation reaches
                lettings, leases and development through compliance; a change in an
                occupational sector reaches rents through the decisions of the businesses
                that occupy space. An outlook that cannot show those channels is
                decoration, not analysis.
              </p>
              <p>
                This page organises the reading around three questions asked of every part
                of the market: what occupier demand is doing, what the cost and
                availability of capital are doing, and what supply and regulation are doing
                to the stock. Each section below takes one channel and describes how it
                behaves — what drives it, what transmits along it, what usually breaks when
                it is misread, and where the published evidence lives.
              </p>
              <p>
                The reading is maintained rather than calendared. It is revised as
                conditions change, and each revision leaves the structure intact so that
                successive readings can be compared. Readers who need figures — price
                indices, transaction counts, rental levels, vacancy and yield statistics —
                are directed to the sources named throughout and gathered at the foot of
                this page, and should read them at the date of consultation rather than
                take them second-hand.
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
                  An outlook earns trust by being clear about what it claims. This page
                  makes four commitments and states them before the reading begins:
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  Used this way, the outlook is preparation for consultation rather than a
                  substitute for it. The reader arrives with the channels understood and
                  the questions formed; the desk responds with evidence specific to the
                  requirement. That order — reading first, figures second, engagement third
                  — is the point of the page.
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
            III — MACRO
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Macro</Eyebrow>
              <h2 className={H2}>The economic environment</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                Property demand is derived demand: space is occupied because someone
                employs people, sells goods, manufactures, studies or lives. The economic
                series that matter to property are therefore the familiar ones — growth in
                output, employment and earnings, consumer spending, business investment and
                inflation — all published as dated statistics by the Office for National
                Statistics. This page does not quote them; it describes how they transmit
                into occupation and pricing.
              </p>
              <p>
                The transmission differs by sector. Employment growth in office-using
                industries converts into demand for desks and floors; consumer spending
                converts into turnover for retailers and into the rents they can support;
                trade volumes and manufacturing output convert into demand for logistics
                space; household formation and earnings convert into housing demand.
                Because the drivers differ, the sectors rarely peak together — which is the
                practical argument for reading a portfolio market by market rather than as
                one line.
              </p>
              <p>
                Inflation deserves its own caution, because it reaches property twice. It
                arrives once through the cost of building, operating and financing assets,
                and once through the indexation that runs through many commercial leases.
                The two effects pull in different directions, and both are visible in the
                published series rather than in commentary. Where regulation moves at the
                same time — energy standards, building safety, tenancy frameworks — the
                compliance cost lands on specific stock, and the reading has to be granular
                enough to see it.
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
              <h2 className={H2}>Interest rate considerations</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                The Bank of England sets the benchmark interest rate, and its decisions,
                minutes and projections are published with dates that any reader can verify
                at source. What matters for property is not the level alone but the
                transmission: the cost of debt already in place, the terms on which new
                debt is offered, and the price at which leveraged owners can afford to
                transact.
              </p>
              <p>
                Three effects recur. First, financing cost feeds directly into what a buyer
                can pay for an income stream, which is why pricing is sensitive even when
                occupier demand is steady. Second, development viability moves with the cost
                of debt and construction together, which is how a rate cycle becomes a
                supply cycle with a lag. Third, refinancing windows concentrate: owners
                facing maturities must transact into the conditions that exist or hold
                through them, and the concentration of maturities is visible in
                lenders&rsquo; own published disclosures rather than in property commentary.
              </p>
              <p>
                For an investor, the practical reading is balance-sheet specific. The rate
                that matters is the one attached to the asset&rsquo;s own debt — its margin,
                whether it is fixed or floating, and the date at which it reprices. Those
                are facts of the asset&rsquo;s documents, not of the market, and they are
                read during due diligence rather than assumed from commentary. This page
                offers no view on the direction of interest rates, and the framework does
                not need one.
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
              <h2 className={H2}>Capital markets</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                Commercial pricing is discovered transaction by transaction. Each sale is
                evidence; each valuation is an opinion that leans on the sales available at
                its effective date. When transactions thin out, valuations lag and the gap
                between vendor expectation and bid price widens — a familiar pattern that
                resolves through time, through evidence accumulating, or through forced
                sales setting new reference points. None of those resolutions is predictable
                in timing.
              </p>
              <p>
                Liquidity differs by lot size, sector and covenant. Institutional-scale
                assets trade through different channels from regional lots; assets with
                strong covenants and unexpired terms find bidders more readily than those
                with expiries ahead; and some sectors attract a wider bid stack than others
                because more buyer types can underwrite them. A realistic reading of exit
                prospects starts from that structure rather than from the last headline
                sale.
              </p>
              <p>
                Murivest Group Ltd&rsquo;s position in these markets is by mandate. The firm
                does not pool capital, does not operate collective investment schemes and
                does not offer unlicensed financial products; engagements are subject to
                KYC/AML verification. Instructions published on this site are shown as
                supplied — price, net yield and size render only where the record defines
                them — and where an investment requirement is specific, the{' '}
                <Link
                  href="/united-kingdom/acquisition-mandate"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  acquisition mandate
                </Link>{' '}
                is the correct channel rather than browsing.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VI — ACTIVITY
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Activity</Eyebrow>
              <h2 className={H2}>Investment activity</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                Investment activity is usually discussed as volume, but volume is a derived
                number: it is the sum of transactions, each with its own motive. Some sales
                are routine portfolio management, some are refinancing in disguise, some are
                forced by maturity or partnership events, and some are conviction purchases.
                Reading motive out of volume is where commentary most often misleads,
                because a rising count can mean confidence or distress and the aggregate
                cannot say which.
              </p>
              <p>
                The public evidence is transaction-based. HM Revenue and Customs publishes
                quarterly Stamp Duty Land Tax statistics for England and Northern Ireland;
                Revenue Scotland publishes Land and Buildings Transaction Tax statistics;
                and the Welsh Revenue Authority publishes Land Transaction Tax statistics.
                All are dated and free to read, they record registered transactions as the
                closest public measure of activity, and they carry their own definitions and
                qualifications — which is precisely why they should be read at source rather
                than relayed.
              </p>
              <p>
                For a reader deciding whether to transact, the aggregate matters less than
                the specific: the depth of the bid for the sector and lot size in question,
                the evidence behind comparable pricing, and the alternatives available if
                the market is quiet. The{' '}
                <Link
                  href="/united-kingdom/research"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  research hub
                </Link>{' '}
                on this site publishes the desk&rsquo;s written work, and the{' '}
                <Link
                  href="/united-kingdom/listings/investment-properties"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  investment property schedule
                </Link>{' '}
                publishes instructions as supplied, each with its record intact.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VII — OCCUPATION
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Occupation</Eyebrow>
              <h2 className={H2}>Rental conditions</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl`}>
              <p>
                Rental conditions split into two strands that must not be confused, because
                their legal frameworks, drivers and evidence bases differ: commercial
                leasing and residential letting. They are described separately here and kept
                separate everywhere on this site.
              </p>
            </div>
            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Commercial leasing
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl`}>
                <p>
                  Commercial rents are set by negotiation between landlord and occupier,
                  recorded in leases, and adjusted at review events whose pattern the lease
                  defines. Occupier demand — employment, sales, logistics throughput — sets
                  the direction; incentive levels, covenant strength and lease term shape
                  the outcome. The public evidence lives in the business statistics
                  published by the Office for National Statistics, in the surveys published
                  by the Royal Institution of Chartered Surveyors, and in the Valuation
                  Office Agency&rsquo;s published commercial property statistics for England
                  — all dated, and none quoted here.
                </p>
              </div>
            </div>
            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Residential letting
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl`}>
                <p>
                  Residential lettings run on a different legal basis, which differs across
                  the four nations, and on demand from households, students and the
                  institutional build-to-rent sector. Supply, mortgage costs for landlords,
                  and regulatory change — tenancy frameworks, safety standards and
                  energy-performance requirements — drive the conditions landlords face. The
                  dated statistics sit with the Ministry of Housing, Communities and Local
                  Government, the Office for National Statistics and the regulators; the
                  letting pages of this site carry the regulatory detail where it matters.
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
                develops both strands in full, and the{' '}
                <Link
                  href="/united-kingdom/listings/to-let"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  to-let schedule
                </Link>{' '}
                shows current instructions as supplied.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VIII — SUPPLY
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Supply</Eyebrow>
              <h2 className={H2}>Supply, demand and the stock</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                Supply in property is slow in both directions. New stock arrives through
                planning, funding and construction over years; old stock leaves through
                change of use, redevelopment or obsolescence. That asymmetry is why supply
                conditions persist: a long period of under-building cannot be corrected
                quickly, and a wave of completions cannot be withdrawn once built.
              </p>
              <p>
                The public measures are housing-led. The Ministry of Housing, Communities
                and Local Government publishes net additional dwellings and the English
                Housing Survey for England; Scotland, Wales and Northern Ireland publish
                their own housing statistics through their governments. For commercial stock
                there is no single public census: completions are visible through the
                construction statistics published by the Office for National Statistics and
                through the pipelines that developers disclose. Each measure has its own
                definitions, and reading them at source is part of the discipline.
              </p>
              <p>
                Demand meets this stock unevenly. Occupier requirements concentrate where
                transport, labour and amenity coincide, which is why supply analysis that
                stops at city level is already too coarse. Obsolescence is the quiet
                counterpart of supply: energy standards, building safety regulation and
                changing occupier specification withdraw effective stock without demolishing
                it, and that withdrawal is where much of the market&rsquo;s true tightening
                happens.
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
                &ldquo;Supply is slow, demand is fast, and the gap between them is where
                price is made.&rdquo;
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
            IX — EVIDENCE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Evidence</Eyebrow>
              <h2 className={H2}>Yield movements where evidenced</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                A yield is the relationship between an income and a price, and it is the
                number most often quoted and least often sourced. Yields are evidenced in
                transactions and formal valuations; they are not observable in the way a
                price is, and an unsourced yield is an opinion wearing the clothes of a
                statistic.
              </p>
              <p>
                This page therefore publishes no yields. Where the firm&rsquo;s own
                instructions carry a net yield, it appears only because the record supplies
                it: the{' '}
                <Link
                  href="/united-kingdom/listings/investment-properties"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  investment property schedule
                </Link>{' '}
                renders net yield as recorded, on the record&rsquo;s own basis, and never as
                a market benchmark. Where a market-level view is needed, the published
                survey series named in the sources below are the correct reading, taken at
                the date of consultation.
              </p>
              <p>
                The habit worth building is to ask three questions of any yield: whose it
                is, as at what date, and on what assumptions. A yield quoted without its
                date and basis cannot be compared, and comparison without basis is how gross
                figures come to masquerade as net ones. The firm&rsquo;s own discipline —
                gross and net shown separately, estimates labelled, assumptions visible — is
                set out on the{' '}
                <Link
                  href="/united-kingdom/invest"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  investment pages
                </Link>{' '}
                and applies to every figure this site publishes.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            X — SECTORS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Sectors</Eyebrow>
              <h2 className={H2}>Sector-specific trends</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl`}>
              <p>
                The channels above behave differently by sector. The short readings below
                name the dominant driver in each; the sector pages and the sector outlooks on
                this site carry them in full.
              </p>
            </div>
            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Offices
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl`}>
                <p>
                  Occupier demand is driven by office-using employment and by the
                  specification decision every employer now makes between buildings. The gap
                  between well-specified stock and the rest is the sector&rsquo;s central
                  fact: obsolescence, retrofit cost and lease-event timing do the rest. The{' '}
                  <Link
                    href="/united-kingdom/market-outlook/offices"
                    className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                  >
                    office outlook
                  </Link>{' '}
                  follows the sector through those questions.
                </p>
              </div>
            </div>
            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Retail
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl`}>
                <p>
                  Demand follows consumer behaviour, which has redistributed rather than
                  disappeared. Convenience, food, service and leisure uses support centres in
                  different proportions from earlier cycles, and turnover-based occupations
                  sit beside purely contractual ones. Covenant quality and unit-level costs
                  decide outcomes, as the{' '}
                  <Link
                    href="/united-kingdom/market-outlook/retail"
                    className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                  >
                    retail outlook
                  </Link>{' '}
                  sets out.
                </p>
              </div>
            </div>
            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Industrial and logistics
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl`}>
                <p>
                  Specification rules the sector — clear height, floor loading, power, yard
                  geometry — and demand follows trade, e-commerce and the geography of the
                  road network. Supply responds slowly because land and power are the
                  constraint, which the{' '}
                  <Link
                    href="/united-kingdom/market-outlook/industrial"
                    className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                  >
                    industrial and logistics outlook
                  </Link>{' '}
                  treats at length.
                </p>
              </div>
            </div>
            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Residential
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl`}>
                <p>
                  Household formation, earnings and mortgage conditions drive the sales
                  market; rents follow the balance between household demand and the stock
                  available to let, including the institutional build-to-rent sector.
                  Transaction taxes differ across the four nations and are read per
                  jurisdiction, as the{' '}
                  <Link
                    href="/united-kingdom/market-outlook/residential"
                    className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                  >
                    residential outlook
                  </Link>{' '}
                  explains.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            XI — REGIONS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Regions</Eyebrow>
              <h2 className={H2}>Regional comparisons</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                The most useful regional distinction is depth. London offers the deepest bid
                for most commercial sectors, the widest range of lot sizes and the largest
                international buyer pool; the regional cities offer institutional-quality
                assets at different price levels, with occupational bases broad enough to
                underwrite income but thinner at the top of the market. Neither is better;
                they are different markets that reward different underwriting.
              </p>
              <p>
                Within regions, district reading beats city reading. A market built around a
                station gateway, a university corridor or a motorway junction moves
                differently from the city average, and an average figure is the most
                expensive thing to underwrite. The city outlook pages on this site —{' '}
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
                — apply the same framework district by district.
              </p>
            </div>
            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Which jurisdiction
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl`}>
                <p>
                  The United Kingdom comprises four legal jurisdictions, and no page on this
                  site applies English rules to all of them. England and Northern Ireland tax
                  property transactions under Stamp Duty Land Tax, administered by HM Revenue
                  and Customs; Scotland applies Land and Buildings Transaction Tax under its
                  own legislation; and Wales applies Land Transaction Tax. Title registration
                  runs through HM Land Registry for England and Wales, Registers of Scotland
                  for Scotland, and the Northern Ireland register under its own department.
                  Tenure, lease law and landlord–tenant frameworks also differ by nation, and
                  transaction work confirms the applicable framework before commitment.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            XII — RISKS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Risks</Eyebrow>
              <h2 className={H2}>Market risks, stated openly</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl`}>
              <p>
                An outlook that lists no risks is an advertisement. The risks below are
                structural, widely recognised and none of them removable by selection alone:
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
                None of these risks is a reason not to invest; they are reasons to invest
                with the documents read, the assumptions visible and the downside priced
                first. The{' '}
                <Link
                  href="/united-kingdom/invest/strategy"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  investment strategy
                </Link>{' '}
                pages describe that discipline as it is practised, and no page on this site
                promises a return, because no page can.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            XIII — FORWARD VIEW
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Forward view</Eyebrow>
              <h2 className={H2}>Forward-looking considerations</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                A forward view is formed, not received. The honest method is scenario rather
                than forecast: ask what a holding looks like if financing stays where it is,
                improves, and tightens; which lease events fall due; what compliance work
                arrives; and who the buyer would be if the exit came early. Scenarios carry
                their assumptions openly, and they are revised as evidence arrives — which is
                why the scenario file is a living document rather than a report.
              </p>
              <p>
                The aspiration behind this discipline is composure rather than cleverness:
                income that continues when sentiment turns, capital stored in assets that can
                be defended line by line, and the independence that comes from owning
                decisions rather than renting opinions. Property rewards patience unevenly;
                it rewards preparedness more reliably, and preparation is the part of the
                outcome a buyer actually controls.
              </p>
              <p>
                The desk&rsquo;s written research publishes the deeper work — sector studies,
                economics and market reports — and this outlook is the framework those
                documents hang from. Where a figure matters to a decision, it is read from
                source, dated and recorded in the engagement file; where the record does not
                supply a figure, the gap is stated rather than filled. Readers ready for that
                conversation can begin at the{' '}
                <Link
                  href="/united-kingdom/research"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  research hub
                </Link>{' '}
                or bring a requirement to the desk through{' '}
                <Link
                  href="/united-kingdom/contact"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  contact
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            XIV — OUTLOOK ROUTES (numbered index)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Continue</Eyebrow>
              <h2 className={H2}>Outlook pages for regions and sectors</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl`}>
              <p>
                The same framework is applied in full to the principal regional markets and
                commercial sectors. Each outlook page follows the structure of this hub —
                conditions, transmission, risks and sources — so that the pages can be
                compared section by section rather than headline by headline.
              </p>
            </div>
            <div className="mt-14">
              {OUTLOOK_PAGES.map((page, i) => (
                <IndexRow
                  key={page.href}
                  n={i + 1}
                  title={page.title}
                  desc={page.desc}
                  href={page.href}
                  last={i === OUTLOOK_PAGES.length - 1}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            XV — FAQ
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
            XVI — SOURCES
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
                below publish the dated statistics — price indices, transaction counts,
                rental levels, vacancy and supply measures — that sit behind the qualitative
                reading above. Each should be read from the source at the date of
                consultation, with the source&rsquo;s own definitions and qualifications
                intact, because a figure separated from its date and basis is not evidence.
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
            XVII — RELATED PAGES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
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
