/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — INDUSTRIAL MARKET OUTLOOK (UNITED KINGDOM)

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
const PAGE_PATH = '/united-kingdom/market-outlook/industrial';
const PAGE_NAME = 'Industrial Market Outlook';

export const metadata: Metadata = {
  title: 'Industrial Market Outlook | Murivest United Kingdom',
  description: 'The industrial and logistics market outlook for the United Kingdom from Murivest Group Ltd — demand drivers, specification, rents, pricing, risks and sources.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/market-outlook/industrial' },
  openGraph: {
    title: 'Industrial Market Outlook | Murivest United Kingdom',
    description: 'The industrial and logistics market outlook for the United Kingdom from Murivest Group Ltd — demand drivers, specification, rents, pricing, risks and sources.',
    url: 'https://murivest.com/united-kingdom/market-outlook/industrial',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Industrial Market Outlook | Murivest United Kingdom',
    description: 'The industrial and logistics market outlook for the United Kingdom from Murivest Group Ltd — demand drivers, specification, rents, pricing, risks and sources.',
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
      { '@type': 'Question', name: 'What does the industrial market outlook cover?', acceptedAnswer: { '@type': 'Answer', text: 'A qualitative reading of conditions in the United Kingdom industrial and logistics sector: the demand derived from the flow of goods, specification and the land and power question, occupier behaviour and covenants, rental conditions, pricing context, the sector\u2019s sub-markets and the risks. Figures are directed to their published sources rather than quoted.' } },
      { '@type': 'Question', name: 'Does the outlook include manufacturing premises?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, read separately. Manufacturing premises are occupied for production rather than throughput, so the demand analysis runs through plant, process and order books rather than logistics metrics. The page keeps the corners distinct because a reading taken from one does not describe the others.' } },
      { '@type': 'Question', name: 'Why does the outlook publish no yields or rents?', acceptedAnswer: { '@type': 'Answer', text: 'Because an unsourced number is an opinion dressed as a statistic. Industrial rents and yields are evidenced in transactions, leases and valuations, each with a date and a basis. The public sources that publish dated sector evidence are named on the page, and figures should be read from them at the date of consultation.' } },
      { '@type': 'Question', name: 'Which sources publish the sector\u2019s dated figures?', acceptedAnswer: { '@type': 'Answer', text: 'The Office for National Statistics for consumption, production and construction series; the Bank of England for financing conditions; HM Revenue and Customs for transaction duties; the Royal Institution of Chartered Surveyors for surveys; and the Valuation Office Agency for commercial property statistics. Read them at the date of consultation, with their definitions intact.' } },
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
    title: 'It reads conditions, not direction',
    desc: 'Nothing here predicts where industrial rents, yields or land values move next.',
  },
  {
    title: 'It publishes no figures of its own',
    desc: 'Take-up, vacancy, rents and pricing belong to the sources named below and should be verified from them.',
  },
  {
    title: 'It separates reading from valuation',
    desc: 'Views on price and yield are not formal valuations, and a formal valuation is commissioned explicitly with its basis, purpose and limitations stated.',
  },
  {
    title: 'Revised when the evidence moves',
    desc: 'Rather than on a schedule.',
  },
];

const SUB_MARKETS = [
  {
    k: 'National distribution',
    v: 'The large boxes at motorway and port nodes, read through network position, labour catchments and the occupier’s own contract book.',
  },
  {
    k: 'Regional and shed warehousing',
    v: 'Catchment-serving space in the major conurbations, where the specification question and the local demand base decide the outcome.',
  },
  {
    k: 'Urban logistics',
    v: 'Smaller premises close to dense demand, where scarcity of land and the speed of delivery set the value.',
  },
  {
    k: 'Light industrial and multi-let estates',
    v: 'The workshop and small-unit tier, read tenant by tenant, with management quality as a live variable.',
  },
  {
    k: 'Manufacturing facilities',
    v: 'Production premises read through the occupier’s plant, process and order book rather than through logistics metrics.',
  },
];

const RISKS = [
  'Development-cycle risk — speculative pipelines respond to visible demand, and the response arrives with a lag that can overshoot it.',
  'Occupier concentration — a single tenant is a single covenant, and the building’s income moves with one business.',
  'Specification obsolescence — the bundle occupiers accept moves with automation and vehicle technology, and a building can fall behind within a hold.',
  'Power and infrastructure risk — the electrical connection and the road access a building needs can be the binding constraint on both letting and expansion.',
  'Alternative-use competition — land that outbids logistics changes the exit view and, in the worst case, the income’s home.',
  'Compliance risk — energy and safety standards land on specific buildings as real capital, and older stock carries the most of it.',
  'Data risk — headline statistics average across corners of the sector that do not behave alike; a figure without its corner and its date is not evidence.',
];

const FAQS = [
  {
    question: 'What does the industrial market outlook cover?',
    answer:
      'A qualitative reading of conditions in the United Kingdom industrial and logistics sector: the demand derived from the flow of goods, specification and the land and power question, occupier behaviour and covenants, rental conditions, pricing context, the sector’s sub-markets and the risks. Figures are directed to their published sources rather than quoted.',
  },
  {
    question: 'Does the outlook include manufacturing premises?',
    answer:
      'Yes, read separately. Manufacturing premises are occupied for production rather than throughput, so the demand analysis runs through plant, process and order books rather than logistics metrics. The page keeps the corners distinct because a reading taken from one does not describe the others.',
  },
  {
    question: 'Why does the outlook publish no yields or rents?',
    answer:
      'Because an unsourced number is an opinion dressed as a statistic. Industrial rents and yields are evidenced in transactions, leases and valuations, each with a date and a basis. The public sources that publish dated sector evidence are named on the page, and figures should be read from them at the date of consultation.',
  },
  {
    question: 'Which sources publish the sector’s dated figures?',
    answer:
      'The Office for National Statistics for consumption, production and construction series; the Bank of England for financing conditions; HM Revenue and Customs for transaction duties; the Royal Institution of Chartered Surveyors for surveys; and the Valuation Office Agency for commercial property statistics. Read them at the date of consultation, with their definitions intact.',
  },
];

const SOURCES = [
  'Office for National Statistics — retail sales including the online share, production and construction statistics, and the labour market series behind logistics demand.',
  'Bank of England — interest rate decisions, the Monetary Policy Report and the Agents’ summary of business conditions.',
  'HM Revenue and Customs — quarterly Stamp Duty Land Tax statistics, which record commercial transactions in England and Northern Ireland.',
  'Royal Institution of Chartered Surveyors — published survey series, including the Commercial Property Monitor.',
  'Valuation Office Agency — published commercial property statistics for England, including rent and lease-event evidence.',
  'Ministry of Housing, Communities and Local Government — planning statistics for England, which bear on the allocation of land between uses.',
];

const RELATED = [
  { tag: 'Market outlook', title: 'Market outlook', desc: 'The national hub — the framework this page applies to the industrial sector.', href: '/united-kingdom/market-outlook' },
  { tag: 'Market outlook', title: 'Offices outlook', desc: 'The neighbouring commercial sector, read through the specification decision.', href: '/united-kingdom/market-outlook/offices' },
  { tag: 'Market outlook', title: 'Investment outlook', desc: 'The capital markets reading — pricing, credit and the acquisition discipline.', href: '/united-kingdom/market-outlook/investment' },
  { tag: 'Market outlook', title: 'Retail outlook', desc: 'Where the displaced part of consumption lands, and the formats that hold the rest.', href: '/united-kingdom/market-outlook/retail' },
  { tag: 'Sectors', title: 'Industrial and logistics sector', desc: 'How the firm works the sector in engagements — specification and covenants.', href: '/united-kingdom/sectors/industrial-logistics' },
  { tag: 'Listings', title: 'Commercial listings', desc: 'Buildings and premises on the record, rendered as the record supplies them.', href: '/united-kingdom/listings/commercial-property' },
  { tag: 'Research', title: 'Research', desc: 'Sourced and dated sector studies, economics and market reports.', href: '/united-kingdom/research' },
  { tag: 'Contact', title: 'Contact the desk', desc: 'Bring an industrial requirement or a question formed by this outlook to the desk.', href: '/united-kingdom/contact' },
];

export default function IndustrialMarketOutlookPage() {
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
              <span className="text-white/80">Industrial</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Market Outlook — Industrial</Eyebrow>
              <h1 className={H1}>Industrial Market Outlook</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                An industrial market outlook is a reading of conditions in the sector that
                moves goods — warehouses, distribution centres, urban logistics premises and
                manufacturing facilities — as consumption, trade and production redraw where
                space is needed. This page sets out the Murivest Group Ltd qualitative reading
                of the United Kingdom industrial and logistics sector: what drives demand, what
                specifies a building, how occupiers behave, how rents and pricing form, and
                where the risks sit. Every dated figure belongs to a published source; the
                sources are named below, and the figures are left to be read from them at the
                date of consultation.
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
              <h2 className={H2}>The sector, read as a network</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                The industrial sector is the property of goods in motion: distribution centres
                at the nodes of the motorway and port network, regional warehouses serving
                their catchments, urban logistics premises close to the customer, and the
                manufacturing facilities that occupy a related but distinct corner of the
                market. What the buildings share is a purpose — throughput — and what the market
                prices is the durability of the income that throughput supports. The sector is
                read here as a network rather than as a single asset class, because position in
                the network, not the postcode alone, is what a logistics occupier actually buys.
              </p>
              <p>
                Three forces shape the reading. Consumption determines how much goods-space the
                economy needs and where it needs it; supply-chain behaviour — the balance struck
                between lean inventories and resilience — determines how much buffer occupiers
                hold; and the stock itself changes slowly, through a development pipeline that
                follows pre-commitment and through older buildings whose specification falls
                behind what operators now accept. When the three move together the sector moves
                in steps; when they disagree the market fragments by building, which is where
                the analysis is done.
              </p>
              <p>
                The sections below take those forces in turn. The reading stays qualitative
                throughout, and the statistics behind it — consumption, production, construction
                and transaction evidence — are named in the sources section, dated and left
                unquoted. Where a figure is needed for a decision, it is read from those sources
                at the date of consultation rather than carried here out of context.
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
                  This outlook carries four commitments.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Industrial is a sector in which the documents carry unusual weight. A lease
                  runs longer here than in most commercial sectors, a covenant is thin or thick
                  in ways that matter, a building&rsquo;s specification is measurable in clear
                  height, floor loading, yard depth and power, and the replacement question —
                  what the building would cost to replace, and whether anyone would — is
                  answerable from evidence. The questions this page is written to support are
                  therefore concrete: which occupiers need this building; what falls due on the
                  lease and when; what the building costs to run and to hold; and who buys it
                  when the holder wants out.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  Where a question needs the deeper written work, the{' '}
                  <Link
                    href="/united-kingdom/research"
                    className="text-[#C9A87C] underline decoration-[#C9A87C]/50 underline-offset-4 transition-colors hover:text-[#F8F7F4]"
                  >
                    research hub
                  </Link>{' '}
                  carries the desk&rsquo;s sector studies; where it needs buildings rather than
                  analysis, the enquiry routes through{' '}
                  <Link
                    href="/united-kingdom/contact"
                    className="text-[#C9A87C] underline decoration-[#C9A87C]/50 underline-offset-4 transition-colors hover:text-[#F8F7F4]"
                  >
                    contact
                  </Link>
                  .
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
              <h2 className={H2}>What moves demand for industrial space</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                Demand for industrial space is derived from the flow of goods, which makes it a
                different derivation from the office sector&rsquo;s: not office-using employment
                but consumption, distribution patterns and production. The published
                consumption series — retail sales and the share transacted online — sit with the
                Office for National Statistics and are not quoted here. What the sector reads
                from them is structure rather than level, because the channel through which a
                good reaches its customer determines how many buildings it passes through and
                where those buildings must sit.
              </p>
              <p>
                Supply-chain behaviour adds the second demand question. Inventories held as
                buffer, production brought closer to the customer, and the number of handling
                steps between port and doorstep each change the footprint of space a given
                volume of trade requires. None of these is a property-market variable; all of
                them land in the property market as occupier requirements, and the requirements
                differ by trade — a national distribution network, a regional parcel hub and a
                last-mile premises are three different questions wearing the same word.
              </p>
              <p>
                Manufacturing demand reads separately again: it follows production, plant and
                the labour catchment, and it is stickier in both directions because machinery
                does not move easily. The practical consequence is that the sector&rsquo;s
                demand base is wider than its commentary usually assumes, and that a reading
                taken from one corner — big-box distribution, say — will not describe the
                others. Each corner is read on its own evidence in an engagement.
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
              <h2 className={H2}>Supply, specification and the land and power question</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                The supply side is defined by specification. What the market calls a modern
                distribution building is a bundle of measurable attributes — clear internal
                height, floor loading, column grid, yard depth and trailer parking, power
                available at the intensity that automation and refrigeration need, and an estate
                that operates securely around the clock. Buildings that carry the bundle draw
                the occupiers; buildings that miss part of it compete for a narrower bid or wait
                for works. The specification question is the sector&rsquo;s equivalent of the
                office tier question, and it is answered building by building.
              </p>
              <p>
                New supply follows the economics of land and power. The sites that work for
                distribution — flat, well connected, serviceable and carrying an electrical
                connection that can actually be secured — are finite in the places occupiers
                need them, and competition for them comes from other uses as much as from other
                developers. Development itself moves slowly: schemes are built to a
                specification the occupier will accept, often against commitment, and the
                pipeline is visible in construction statistics long before it is visible in the
                market.
              </p>
              <p>
                Older stock leaves the effective market quietly, as its specification falls
                behind what operators accept — through obsolescence, through conversion to uses
                that outbid logistics for the land, or through works funded against uncertain
                letting outcomes. The public measures — construction statistics published by the
                Office for National Statistics and the planning statistics for England published
                by the Ministry of Housing, Communities and Local Government — carry the dated
                picture of the pipeline. This page describes the structure; the sources carry
                the numbers.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            V — OCCUPATION
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Occupation</Eyebrow>
              <h2 className={H2}>Occupier behaviour and the covenant base</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                The sector&rsquo;s occupiers range from national logistics operators and parcel
                networks to manufacturers, wholesalers and the distribution arms of retailers,
                and the range matters because the covenant analysis differs across it. A
                logistics operator&rsquo;s ability to pay rent rests on the contracts it holds
                with its own customers; a manufacturer&rsquo;s rests on production and the order
                book; a retailer&rsquo;s distribution arm rests on the retail business behind
                it. Reading the covenant means reading the business, and the business is
                examinable — filings, contracts and payment behaviour — before the lease is
                signed and long before the building is priced.
              </p>
              <p>
                Occupier behaviour in this sector is shaped by the cost of leaving. Racking,
                automation, plant and the integration of a building into a network make
                relocation an operational project as much as a property decision, which is why
                industrial occupiers have historically taken longer terms and renewed more often
                than their office counterparts. For an income holder that behaviour is the
                substance of the asset: the term, the break structure and the renewal
                probability are worth more analysis than the headline rent.
              </p>
              <p>
                The flexible corner of the market — smaller units, multi-let estates and
                managed space for smaller operators — behaves differently again: shorter terms,
                faster churn and covenant analysis done tenant by tenant. It serves a genuine
                need and carries its own underwriting questions, and it is read separately in
                engagements rather than averaged into the sector view. A reading that lumps it
                with the big-box market mistakes churn for durability, and the mistake is
                expensive at the review.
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
                &ldquo;Industrial income is infrastructure income: the rent is paid because
                goods must move, and the analysis is whether the building stays in the
                flow.&rdquo;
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
            VI — RENT
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Rent</Eyebrow>
              <h2 className={H2}>Rental conditions, read qualitatively</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                Rents in the sector are set where occupier demand meets the stock that
                satisfies the specification, and the meeting is local: a shortage of modern
                space in one corridor can coexist with softness in another, and the passing
                rents of two buildings on the same estate can part company when their
                specifications do. The reading is therefore taken per building and per
                catchment, from transaction and lease evidence, rather than from a national
                narrative about the sector. An anchor occupier can also pull its
                catchment&rsquo;s pricing with it, which is why the surrounding lettings are
                read alongside the subject building.
              </p>
              <p>
                The lease is where the headline and the effective position separate. Rent-free
                periods, stepped schedules and fitted-out premises are all price, and an
                industrial lease that records them must be read in full for its effective terms
                to be known — the same discipline the office sector applies, with longer terms
                and heavier fit-outs. Review patterns determine when the negotiated position is
                revisited, and because the sector&rsquo;s terms run longer the events
                concentrate: a portfolio&rsquo;s income can carry several buildings whose
                reviews fall due in the same window.
              </p>
              <p>
                Estimated and contracted income are never the same thing, and this page
                publishes neither. Where the firm&rsquo;s own instructions carry rents, the{' '}
                <Link
                  href="/united-kingdom/listings/commercial-property"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  commercial listings
                </Link>{' '}
                render them as the record supplies them, on the record&rsquo;s basis, never as
                a benchmark. Market-level series belong to the sources below — the published
                surveys of the Royal Institution of Chartered Surveyors and the Valuation Office
                Agency&rsquo;s commercial statistics for England — dated and unquoted.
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
              <h2 className={H2}>Investment and yield context</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                Industrial pricing is discovered transaction by transaction, and the buyers
                underwrite a known bundle: an income from an examinable covenant, a building
                whose specification is measurable, and a lease whose events fall due on dates
                fixed at purchase. What moves the price a buyer can pay is the durability of
                that bundle — the covenant&rsquo;s business, the building&rsquo;s standing
                against specification, and the financing cost applied to the income — and none
                of the three is a constant. The underwriting is therefore documentary before it
                is narrative.
              </p>
              <p>
                The replacement question gives the sector its distinctive pricing anchor. A
                buyer of a modern building can ask what an equivalent would cost to build, on
                land of this scarcity, at today&rsquo;s construction prices, and compare the
                answer with the price asked; for older stock the question turns into the works
                question, and the works must be costed before the outcome is credited. Both
                questions are answerable from evidence, which is one reason the
                sector&rsquo;s underwriting rewards preparation more than prediction.
              </p>
              <p>
                Yields are evidenced in transactions and valuations, and this page publishes
                none — no market series, no indicative ranges, no comparisons. Where the
                firm&rsquo;s own instructions carry a net yield, the{' '}
                <Link
                  href="/united-kingdom/listings/investment-properties"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  investment property schedule
                </Link>{' '}
                renders it as the record supplies it, on the record&rsquo;s basis, never as a
                benchmark. Where a decision needs the market-level picture, it is read from the
                published sources named below at the date of consultation, with methodology
                intact.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VIII — SUB-MARKETS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Sub-markets</Eyebrow>
              <h2 className={H2}>Reading the sector market by market</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl`}>
              <p>
                The sector divides into sub-markets that behave differently, and the
                differences are the analysis:
              </p>
            </div>
            <KVTable className="mt-14" rows={SUB_MARKETS} />
            <div className={`${BODY} mt-10 max-w-3xl`}>
              <p>
                The{' '}
                <Link
                  href="/united-kingdom/sectors/industrial-logistics"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  industrial and logistics sector page
                </Link>{' '}
                describes how the firm works the sector in engagements, and the{' '}
                <Link
                  href="/united-kingdom/sectors/warehousing"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  warehousing sector page
                </Link>{' '}
                carries the building-type reading. A figure quoted for &ldquo;the industrial
                market&rdquo; without its corner and its catchment has skipped the step that
                matters, and the city outlooks for{' '}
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
                carry the district evidence where the reader needs it.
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
              <h2 className={H2}>Regional notes, and which jurisdiction applies</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl`}>
              <p>
                The sector&rsquo;s geography follows infrastructure rather than administration.
                The motorway corridors, the ports and their hinterlands, the airports and the
                conurbations that generate last-mile volume carry the deepest occupational
                demand, and each corridor prices its own scarcity. London and the wider South
                East behave as a market of their own — land-constrained, and shifted towards
                intensity of use — whilst the regional corridors offer the same product logic at
                different land values and with thinner transaction evidence. The framework on
                this page holds across the geography; the inputs change with it.
              </p>
            </div>
            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Which jurisdiction
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl`}>
                <p>
                  Industrial premises exist in all four nations of the United Kingdom, and the
                  framework differs across them. Leases in England and Wales are made under
                  English and Welsh law; Scotland leases under its own law, with materially
                  different provisions; Northern Ireland applies its own framework. Transaction
                  taxes differ by nation — Stamp Duty Land Tax in England and Northern Ireland,
                  Land and Buildings Transaction Tax in Scotland and Land Transaction Tax in
                  Wales — and planning regimes are administered separately in each. No page on
                  this site applies one nation&rsquo;s rules to the others, and transaction work
                  confirms the applicable framework before commitment.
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
                An outlook that lists no risks is an advertisement, and the sector&rsquo;s
                risks are structural, widely recognised and none of them removable by selection
                alone:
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
                None of these is a reason to avoid the sector; they are reasons to enter it
                with the documents read, the covenant examined and the downside priced before
                the upside is counted. The{' '}
                <Link
                  href="/united-kingdom/invest/strategy"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  investment strategy
                </Link>{' '}
                pages carry that discipline in full, and no page on this site promises a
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
                A forward view of the sector is built by scenario, not forecast. Ask what a
                building&rsquo;s income looks like if its occupier&rsquo;s contracts renew and
                if they do not; what the building costs to hold — running, compliance and
                management — against the rent it can defend; how its specification stands
                against what the next occupier will accept; and who the buyer would be if the
                exit came early, which in this sector is often another user as well as an
                investor. Scenarios carry their assumptions openly and are revised as evidence
                arrives, which is why the scenario file outlives any single view of the market.
              </p>
              <p>
                The aspiration behind industrial ownership deserves its plain statement. A
                logistics building held well offers income from a covenant that can be examined
                before commitment, a building whose job in a network can be defended line by
                line, and the chance to earn return through management — the lease events
                handled, the specification kept current, the estate run well. For investors
                building income towards financial independence, the sector&rsquo;s appeal is
                that durability, and it is earned through preparation rather than through
                prediction.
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
                is the route for requirements this reading raises. Where a decision needs a
                figure, it is taken from source, dated and filed in the engagement record; where
                the record is silent, the silence is stated.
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
                below publish the dated statistics that sit behind the reading above —
                consumption and production series, construction and planning measures,
                transaction duties and leasing surveys. Each should be read from the source at
                the date of consultation, with its definitions and qualifications intact,
                because a figure separated from its date and basis is not evidence.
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
