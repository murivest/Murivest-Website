import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/invest';
const PAGE_NAME = 'Property Investment in the United Kingdom';

export const metadata: Metadata = {
  title: 'Property Investment in the United Kingdom | Murivest',
  description: 'Property investment in the United Kingdom through Murivest Group Ltd. Acquisition, capital allocation, income-producing assets and off-market access.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/invest' },
  openGraph: {
    title: 'Property Investment in the United Kingdom | Murivest',
    description: 'Property investment in the United Kingdom through Murivest Group Ltd. Acquisition, capital allocation, income-producing assets and off-market access.',
    url: 'https://murivest.com/united-kingdom/invest',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Property Investment in the United Kingdom | Murivest',
    description: 'Property investment in the United Kingdom through Murivest Group Ltd. Acquisition, capital allocation, income-producing assets and off-market access.',
  },
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', name: 'Murivest Group Ltd', url: SITE_URL, slogan: 'Principal Intelligence in Institutional Real Estate' },
    { '@type': 'WebPage', name: PAGE_NAME, url: `${SITE_URL}${PAGE_PATH}` },
    { '@type': 'CollectionPage', name: PAGE_NAME, url: `${SITE_URL}${PAGE_PATH}` },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'United Kingdom', item: `${SITE_URL}/united-kingdom` },
      { '@type': 'ListItem', position: 3, name: 'Invest', item: `${SITE_URL}${PAGE_PATH}` },
    ] },
    { '@type': 'FAQPage', mainEntity: [
      { '@type': 'Question', name: 'What does mandate-only mean for investors?', acceptedAnswer: { '@type': 'Answer', text: 'Mandate-only means Murivest Group Ltd acts on a named instruction for a named client — one acquisition search, one disposal instruction, one service track at a time. There is no fund, no pooled vehicle and no shared pot into which capital is placed. The client defines the requirement, the desk works it, and the client owns the asset outright in its own name or structure.' } },
      { '@type': 'Question', name: 'Does Murivest pool capital or operate funds?', acceptedAnswer: { '@type': 'Answer', text: 'No. Murivest Group Ltd does not pool capital, does not operate collective investment schemes and does not offer unlicensed financial products. The firm provides commercial real estate services — brokerage, property and asset management, and investment property services — by mandate only, subject to KYC and AML verification.' } },
      { '@type': 'Question', name: 'How are investment opportunities sourced?', acceptedAnswer: { '@type': 'Answer', text: 'Opportunities are drawn from three sources: the managed listings dataset published on this site, a market search instructed by the client against a written requirement, and off-market engagements that owners have authorised for discrete introduction. Availability changes as instructions are added, sold or withdrawn, so the listings pages are the live record rather than a catalogue.' } },
      { '@type': 'Question', name: 'Which parts of the United Kingdom does the investment practice cover?', acceptedAnswer: { '@type': 'Answer', text: 'Murivest Group Ltd provides commercial real estate services across the United Kingdom. Property law, tenure and transaction tax differ across England, Wales, Scotland and Northern Ireland, so jurisdiction-specific points are confirmed during transaction work rather than assumed on the page. The Locations pages set out the places published in detail.' } },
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

/* ─── PAGE CONTENT ────────────────────────────────────────────── */
const RAIL = [
  {
    title: 'Mandate-only',
    desc: 'Murivest does not pool capital and does not operate collective investment schemes, so a mandate never places one client’s funds alongside another’s.',
  },
  {
    title: 'KYC and AML verification',
    desc: 'Engagements are subject to KYC and AML verification before they begin, as they are across institutional real estate.',
  },
  {
    title: 'Commercial real estate services',
    desc: 'The work is representation — analysis, negotiation and transaction management — rather than regulated financial advice; where formal advice of any kind is required, it is obtained from the appropriate professional and stated with its basis, purpose and limitations.',
  },
];

const CRITERIA = [
  'Covenant — the strength and reliability of the tenant or tenants behind the income.',
  'Income durability — the unexpired lease term, the review pattern and the points at which income can change.',
  'Expenditure profile — the capital works the asset will need, planned and reactive, stated separately from income.',
  'Occupancy and void exposure — how much of the building is producing income today and what a gap would cost.',
  'Exit liquidity — who the likely buyer is at the end of the hold, and what they will read in the documents.',
  'Jurisdiction and tenure — the law the asset sits under, which differs across England, Wales, Scotland and Northern Ireland.',
];

const FAQS: { question: string; answer: React.ReactNode }[] = [
  {
    question: 'What does mandate-only mean for investors?',
    answer: (
      <>Mandate-only means Murivest Group Ltd acts on a named instruction for a named client — one acquisition search, one disposal instruction, one service track at a time. There is no fund, no pooled vehicle and no shared pot into which capital is placed. The client defines the requirement, the desk works it, and the client owns the asset outright in its own name or structure.</>
    ),
  },
  {
    question: 'Does Murivest pool capital or operate funds?',
    answer: (
      <>No. Murivest Group Ltd does not pool capital, does not operate collective investment schemes and does not offer unlicensed financial products. The firm provides commercial real estate services — brokerage, property and asset management, and investment property services — by mandate only, subject to KYC and AML verification.</>
    ),
  },
  {
    question: 'How are investment opportunities sourced?',
    answer: (
      <>Opportunities are drawn from three sources: the managed listings dataset published on the{' '}
      <Link href="/united-kingdom/listings/investment-properties" className={LINK_LIGHT}>investment properties</Link>{' '}
      page, a market search instructed by the client against a written requirement, and off-market engagements that owners have authorised for discrete introduction. Availability changes as instructions are added, sold or withdrawn, so the listings pages are the live record rather than a catalogue.</>
    ),
  },
  {
    question: 'Which parts of the United Kingdom does the investment practice cover?',
    answer: (
      <>Murivest Group Ltd provides commercial real estate services across the United Kingdom. Property law, tenure and transaction tax differ across England, Wales, Scotland and Northern Ireland, so jurisdiction-specific points are confirmed during transaction work rather than assumed on the page. The{' '}
      <Link href="/united-kingdom/locations" className={LINK_LIGHT}>Locations pages</Link>{' '}
      set out the places published in detail.</>
    ),
  },
];

const SUB_ROUTES: { title: string; desc: string; href: string }[] = [
  {
    title: 'Commercial property',
    desc: 'Income structures, lease frameworks, covenant and exits across the commercial sectors.',
    href: '/united-kingdom/invest/commercial-property',
  },
  {
    title: 'Office investment',
    desc: 'Office assets as income investments — specification, covenant, lease events and obsolescence.',
    href: '/united-kingdom/invest/office-investment',
  },
  {
    title: 'Retail investment',
    desc: 'High street, shopping centre and retail park investments and the trade behind the rent.',
    href: '/united-kingdom/invest/retail-investment',
  },
  {
    title: 'Industrial investment',
    desc: 'Industrial and logistics stock — specification, estates, lease patterns and exits.',
    href: '/united-kingdom/invest/industrial-investment',
  },
  {
    title: 'Residential investment',
    desc: 'Buy-to-let and portfolio holdings — yields, voids, regulation and financing.',
    href: '/united-kingdom/invest/residential-investment',
  },
  {
    title: 'Opportunities',
    desc: 'How live and near-term investment engagements are presented to registered clients.',
    href: '/united-kingdom/invest/opportunities',
  },
  {
    title: 'Off-market',
    desc: 'Discreet introductions under owner authorisation, with disclosure controls explained.',
    href: '/united-kingdom/invest/off-market',
  },
  {
    title: 'Strategy',
    desc: 'Investment strategies — core, value and income approaches described qualitatively.',
    href: '/united-kingdom/invest/strategy',
  },
  {
    title: 'Institutional investors',
    desc: 'Mandate structures, reporting and process for institutions and their advisers.',
    href: '/united-kingdom/invest/institutional-investors',
  },
  {
    title: 'Investment property listings',
    desc: 'The live record of investment properties published from the managed dataset.',
    href: '/united-kingdom/listings/investment-properties',
  },
  {
    title: 'Investment philosophy',
    desc: 'How Murivest Group Ltd reads income, criteria and price before committing capital.',
    href: '/united-kingdom/about/investment-philosophy',
  },
];

export default function InvestHubPage() {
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
              <span className="text-white/80">Invest</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Invest</Eyebrow>
              <h1 className={H1}>Property Investment in the United Kingdom</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Property investment in the United Kingdom is the acquisition of real estate for the income it produces and the capital value behind that income, rather than for occupation. Murivest Group Ltd represents private, corporate and institutional capital on acquisitions across the commercial and residential markets of England, Wales, Scotland and Northern Ireland. This page sets out how the investment practice works, how capital is allocated across asset classes and where to read further on each.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link href="/united-kingdom/acquisition-mandate" className={BTN_ON_DARK}>
                  Discuss an acquisition mandate
                </Link>
                <Link href="/united-kingdom/listings/investment-properties" className={BTN_GHOST_DARK}>
                  View investment properties
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            THE INVESTMENT PROPOSITION (manifesto)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Proposition</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>
              Murivest’s UK <em className="italic text-[#C9A87C]">investment proposition</em>
            </h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Murivest Group Ltd provides commercial real estate services — brokerage, property and asset management, and investment property services — across East Africa, the United Kingdom, the United Arab Emirates and international markets. Within the United Kingdom, the investment practice acts for buyers and holders of income-producing real estate: sourcing, analysing and negotiating acquisitions, and representing owners on disposals when a holding period ends. The firm is engaged by mandate, one client and one instruction at a time.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Three boundaries define that engagement. Murivest does not pool capital and does not operate collective investment schemes, so a mandate never places one client’s funds alongside another’s. Engagements are subject to KYC and AML verification before they begin, as they are across institutional real estate. And the work is representation — analysis, negotiation and transaction management — rather than regulated financial advice; where formal advice of any kind is required, it is obtained from the appropriate professional and stated with its basis, purpose and limitations.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  The philosophy behind the practice is set out on the{' '}
                  <Link href="/united-kingdom/about/investment-philosophy" className={LINK_DARK}>investment philosophy</Link>{' '}
                  page in fuller form. Its short version: capital is deployed against criteria, not against momentum, and an asset earns its place in a portfolio by what its lease and its costs actually say.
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
            INVESTMENT ACQUISITION
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Acquisition</Eyebrow>
              <h2 className={H2}>Investment acquisition</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  An acquisition runs in stages, and the stages are sequential for a reason. It begins with a written requirement — sector, location, size, income profile, expenditure tolerance and the parameters of any financing. Sourcing follows, against the managed listings dataset, the open market and any off-market engagements owners have authorised. Analysis tests each candidate against the requirement before an offer is formed, and due diligence — legal title, lease documentation, statutory compliance and condition — is completed before exchange, not after.
                </p>
                <p>
                  Buyer-side representation matters because the default flow of information favours the seller. An acquisition mandate reverses it: the inspector reads the lease before the particulars, the analysis precedes the offer, and the negotiating position is built from what the document trail shows rather than from what the brochure implies. Where a figure is an estimate — a rent review outcome, a refurbishment cost, an exit price — it enters the analysis labelled as an estimate, with the assumption that produced it written alongside.
                </p>
                <p>
                  The <Link href="/united-kingdom/acquisition-mandate" className={LINK_LIGHT}>acquisition mandate</Link> page describes the engagement in full, from instruction to exchange. Investors who prefer a confidential first step may instead <Link href="/united-kingdom/register-interest" className={LINK_LIGHT}>register interest</Link> without publishing a requirement.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            CAPITAL ALLOCATION
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Allocation</Eyebrow>
              <h2 className={H2}>Capital allocation</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Allocating capital to property is a sequence of choices made before any individual asset is considered. Income or growth, or a weighting between the two; commercial or residential, or both in deliberate proportion; a single jurisdiction or several; one asset of substance or a portfolio of smaller lots. None of these choices has a single right answer, but each has consequences that surface years later — in lease events, in voids, in refinancing windows — so they deserve to be made consciously.
                </p>
                <p>
                  For many investors the aspiration behind a UK acquisition is durable income and a store of value that outlasts a market cycle — wealth held in leases and buildings, diversified across jurisdictions, and capable of passing to the next generation with its documentation in order. A well-selected asset can serve that ambition; a badly selected one defeats it quietly, through voids the brochure never mentioned and expenditure the particulars omitted. The discipline is to read the income before the price, and to let stated criteria — not the mood of the moment — decide.
                </p>
                <p>
                  The pages linked from this section follow the allocation through asset class by asset class: commercial, residential and the income characteristics both share.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            COMMERCIAL AND RESIDENTIAL
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
              <div>
                <Eyebrow>Commercial</Eyebrow>
                <h2 className={`${H2} mb-6`}>Commercial property investment</h2>
                <div className={`${BODY} space-y-6`}>
                  <p>
                    Commercial investment means buildings let to businesses: offices, retail premises, industrial and logistics space, and mixed-use buildings that combine them. The income is contractual, the terms are measured in years, and the value of the asset follows the lease — the covenant behind the rent, the unexpired term, the review pattern and the obligations the lease assigns. Each of the main sectors is analysed on its own page of this section, and the <Link href="/united-kingdom/sectors" className={LINK_LIGHT}>sectors</Link> pages carry the building types in detail.
                  </p>
                  <p>
                    The entry point for the commercial side is the <Link href="/united-kingdom/invest/commercial-property" className={LINK_LIGHT}>commercial property investment</Link> page, which covers income structures, lease frameworks, covenant and exit across the sectors together. From there, the practice is broken out by use: <Link href="/united-kingdom/invest/office-investment" className={LINK_LIGHT}>office investment</Link>, <Link href="/united-kingdom/invest/retail-investment" className={LINK_LIGHT}>retail investment</Link> and <Link href="/united-kingdom/invest/industrial-investment" className={LINK_LIGHT}>industrial investment</Link> each carry the characteristics, risks and analysis particular to that stock.
                  </p>
                </div>
              </div>
              <div>
                <Eyebrow>Residential</Eyebrow>
                <h2 className={`${H2} mb-6`}>Residential investment</h2>
                <div className={`${BODY} space-y-6`}>
                  <p>
                    Residential investment means flats and houses held to let — a single lot, a block, or a portfolio assembled lot by lot. The mechanics differ from commercial in kind: the documentation is a tenancy agreement rather than a lease, the income arrives in shorter cycles, management is continuous, and the regulatory context moves with legislation. The two paths are kept separate throughout this site, because mixing the vocabulary of letting with the vocabulary of leasing is where analysis errors begin.
                  </p>
                  <p>
                    The <Link href="/united-kingdom/invest/residential-investment" className={LINK_LIGHT}>residential investment</Link> page sets out yields, voids, regulatory change and financing for the buy-to-let investor, with the current regulatory position for England stated and sourced. Readers weighing a first residential acquisition may also find the <Link href="/united-kingdom/buy/buy-to-let" className={LINK_LIGHT}>buy-to-let</Link> guide useful; it covers the same ground from the buyer’s side of the transaction.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            INCOME-PRODUCING ASSETS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Income</Eyebrow>
              <h2 className={H2}>Income-producing assets</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  An income-producing asset is one where the rent is contracted — set by a lease or a tenancy agreement, and owed whether or not the occupier’s own year is going well. What the asset produces after that depends on everything the income must carry: voids between occupiers, management, service charges where they apply, non-recoverable expenditure, planned capital works and the cost of any financing. Income is therefore quoted gross and net, and the two figures are never interchangeable; a gross figure before costs and a net figure after them answer different questions.
                </p>
                <p>
                  Where an income figure is a target — a rent the asset could achieve on re-letting, or an outcome a strategy is designed to reach — it is labelled as a target and never presented as a contracted rent. Estimates carry their assumptions with them. Nothing about future income is guaranteed, and any view on price or yield is a view, not a formal valuation; where a formal valuation is required it will be explicitly stated, with its basis, purpose and limitations.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            OFF-MARKET OPPORTUNITIES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Sourcing</Eyebrow>
              <h2 className={H2}>Off-market opportunities</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Not every transaction is marketed. Owners who prefer discretion may authorise a discrete introduction to a qualified counterparty before, or instead of, a public campaign. Handled properly, an off-market engagement protects the owner’s position while giving a mandate client access to assets that never reach the open listing record.
                </p>
                <p>
                  The boundaries are strict. Only engagements the owner has explicitly authorised are introduced, and nothing confidential is published — no owner details, no internal pricing, no terms under negotiation. The <Link href="/united-kingdom/invest/off-market" className={LINK_LIGHT}>off-market</Link> page explains the disclosure controls and how authorisation works, and the <Link href="/united-kingdom/invest/opportunities" className={LINK_LIGHT}>opportunities</Link> page describes how live and near-term engagements are presented to registered clients.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            ANALYSIS — DIFFERENTIAL UNDERWRITING
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Analysis</Eyebrow>
              <h2 className={H2}>Investment analysis and Differential Underwriting</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Analysis is where a mandate earns its keep, and Murivest Group Ltd applies a discipline it calls Differential Underwriting: each candidate asset is compared against underwriting criteria set before the search begins, rather than against headline market pricing. A headline price records what the market paid for a comparable asset; it does not record whether that asset fits the mandate in view. The comparison is differential by design — the question is not whether the asset is typical, but whether it is right.
                </p>
                <p>
                  The criteria are stated, not improvised. In a mandate they are drawn from the requirement and typically read across:
                </p>
              </div>
            </div>

            <ul className="mt-10 max-w-3xl space-y-4">
              {CRITERIA.map((item) => (
                <li key={item} className="flex gap-4">
                  <span className="mt-[0.85em] h-[1px] w-6 shrink-0 bg-[#C9A87C]" aria-hidden="true" />
                  <span className="tnr text-[14px] leading-[1.9] text-[#5A5A5A]">{item}</span>
                </li>
              ))}
            </ul>

            <div className={`${BODY} mt-14 max-w-2xl space-y-6`}>
              <p>
                Where market context is needed for the analysis, it is drawn from the <Link href="/united-kingdom/research" className={LINK_LIGHT}>research</Link> and <Link href="/united-kingdom/market-outlook" className={LINK_LIGHT}>market outlook</Link> pages rather than from invented figures. Views are stated as views, assumptions are stated as assumptions, and nothing in the analysis is presented as certain.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            RISKS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Risks</Eyebrow>
              <h2 className={H2}>Risks and considerations</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Property investment carries real risks, and naming them openly is part of the service rather than a formality. On the income side, a tenant may default and a building may stand vacant between occupiers; rents can fall at review or re-letting; a lease expiry concentrates several of these exposures into a single date. On the price side, an asset can be bought dearly in a competitive process, and obsolescence — physical, technical or regulatory — can erode an asset’s standing against newer stock.
                </p>
                <p>
                  Capital and financing carry their own exposures. Unexpected capital expenditure changes the return an asset can deliver; direct property is illiquid relative to financial assets, and exiting takes months rather than days; where an acquisition is levered, refinancing risk arrives on a schedule of its own, and leverage magnifies losses as readily as gains. None of these risks is eliminated by selection — they are weighed, priced and documented.
                </p>
                <p>
                  Regulatory and fiscal frameworks also move: tenancy regulation, energy standards, transaction taxes and leasehold law all differ across England, Wales, Scotland and Northern Ireland, and each can change between exchange and exit. Jurisdiction-specific points are confirmed during transaction work. No income level, yield or outcome is guaranteed, and past conditions in any market say little about the next cycle.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            ENGAGEMENT AND DISCLOSURE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Engagement</Eyebrow>
              <h2 className={H2}>Engagement and disclosure</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  How Murivest Group Ltd engages is itself a set of trust signals. Engagements are mandate-only: one client, one instruction, no shared vehicles. New relationships complete KYC and AML verification before work begins — identity, authority and source of funds — as they do across institutional real estate. The firm does not pool capital, does not operate collective investment schemes and does not offer unlicensed financial products; the services are commercial real estate services, and the regulatory disclosures page states the boundaries in full.
                </p>
                <p>
                  An engagement begins with a conversation about the requirement, not with a commitment. Investors who know what they are looking for start with the <Link href="/united-kingdom/acquisition-mandate" className={LINK_LIGHT}>acquisition mandate</Link>; those who prefer to establish the relationship first may <Link href="/united-kingdom/register-interest" className={LINK_LIGHT}>register interest</Link> and take the conversation from there. Either route leads to the same place: a written requirement, worked against criteria, answered with evidence.
                </p>
              </div>
            </div>

            <KVTable
              className="mt-14"
              rows={[
                { k: 'Mandate', v: 'Engagements are mandate-only: one client, one instruction, no shared vehicles.' },
                { k: 'Verification', v: 'New relationships complete KYC and AML verification before work begins — identity, authority and source of funds — as they do across institutional real estate.' },
                { k: 'Boundaries', v: 'The firm does not pool capital, does not operate collective investment schemes and does not offer unlicensed financial products; the services are commercial real estate services.' },
                { k: 'First step', v: 'An engagement begins with a conversation about the requirement, not with a commitment.' },
                { k: 'Outcome', v: 'Either route leads to the same place: a written requirement, worked against criteria, answered with evidence.' },
              ]}
            />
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
                <p className={BODY}>
                  The questions below are the ones the desk is asked most often about the investment practice itself — what it does, how its opportunities are sourced, and where a reader starts. Where a question needs the detail of a listing route or a location, the answer names the page that carries it.
                </p>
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
            INVEST SECTION ROUTES (numbered index)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Invest section</Eyebrow>
              <h2 className={H2}>Invest section pages</h2>
            </div>

            <div className="mt-16">
              {SUB_ROUTES.map((r, i) => (
                <IndexRow
                  key={r.href}
                  n={i + 1}
                  title={r.title}
                  desc={r.desc}
                  href={r.href}
                  last={i === SUB_ROUTES.length - 1}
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
