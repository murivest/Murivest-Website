import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/market-outlook/rental-market';
const PAGE_NAME = 'Rental Market Outlook';

export const metadata: Metadata = {
  title: 'Rental Market Outlook | Murivest United Kingdom',
  description: 'The rental market outlook for the United Kingdom from Murivest Group Ltd — commercial leasing and residential letting read as separate strands, with sources.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/market-outlook/rental-market' },
  openGraph: {
    title: 'Rental Market Outlook | Murivest United Kingdom',
    description: 'The rental market outlook for the United Kingdom from Murivest Group Ltd — commercial leasing and residential letting read as separate strands, with sources.',
    url: 'https://murivest.com/united-kingdom/market-outlook/rental-market',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rental Market Outlook | Murivest United Kingdom',
    description: 'The rental market outlook for the United Kingdom from Murivest Group Ltd — commercial leasing and residential letting read as separate strands, with sources.',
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
      { '@type': 'Question', name: 'What does the rental market outlook cover?', acceptedAnswer: { '@type': 'Answer', text: 'The two strands of the United Kingdom rental market, read separately: commercial leasing, where businesses occupy premises under leases, and residential letting, where households rent homes under tenancies. Demand, conditions, regulation and cost are covered for each strand, with the law of tenancy treated as nation-specific throughout.' } },
      { '@type': 'Question', name: 'Why are the two strands kept separate?', acceptedAnswer: { '@type': 'Answer', text: 'Because they share a word and little else: different law, different evidence and different participants. A figure or a regulation carried across between the strands describes a market that does not exist, and underwriting one strand with the other\u2019s assumptions is among the most common errors in the sector.' } },
      { '@type': 'Question', name: 'What has changed for residential tenancies?', acceptedAnswer: { '@type': 'Answer', text: 'In England, the new tenancy regime under the Renters\u2019 Rights Act took effect on 1 May 2026 (source: House of Commons Library), and the government\u2019s published EPC policy sets an October 2030 compliance deadline for the higher private-rental standard, subject to exemptions and applicable provisions (source: GOV.UK). Both statements are England-specific; the other nations run their own regimes.' } },
      { '@type': 'Question', name: 'Where are rents and leasing conditions published?', acceptedAnswer: { '@type': 'Answer', text: 'In the public sources named on the page: the Royal Institution of Chartered Surveyors\u2019 published surveys for both strands, the Office for National Statistics\u2019 rental price and house price series, the Valuation Office Agency\u2019s private rental and commercial statistics for England, the landlord statistics of the Ministry of Housing, Communities and Local Government, and the transaction duties recorded by HM Revenue and Customs. Read them at the date of consultation.' } },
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

/* ─── NON-GOOGLE FONTS ────────────────────────────────────────── */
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

/* ─── HERO MOTION ─────────────────────────────────────────────── */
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

const DARK_LINK =
  'text-[#C9A87C] underline decoration-[#C9A87C]/50 underline-offset-4 transition-colors hover:text-[#F8F7F4]';
const LIGHT_LINK =
  'text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]';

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

/* ─── CONTENT DATA ────────────────────────────────────────────── */

const COMMITMENTS = [
  {
    title: 'It keeps the strands separate',
    desc: 'Every section below is marked by the strand it describes, and no figure or regulation is carried across between them.',
  },
  {
    title: 'It reads conditions, not direction',
    desc: 'Nothing here forecasts rents, yields or regulatory change.',
  },
  {
    title: 'It publishes no figures of its own',
    desc: 'With two exceptions stated in the body and cited to their published sources.',
  },
  {
    title: 'It respects jurisdiction',
    desc: 'The law of tenancy differs by nation, and nothing here applies one nation’s rules to another’s.',
  },
];

const RISKS = [
  'Regulatory risk — tenancy law, standards and licensing change on statutory schedules, and change lands on specific properties and specific tenancies.',
  'Compliance-cost risk — works required by standards are real capital; under-costed compliance erodes the income it was meant to protect.',
  'Void risk — vacant periods are unpaid time in both strands, and their length is a function of pricing honesty and presentation, not of hope.',
  'Covenant risk — in the commercial strand the rent is a claim on a business; the business is examinable before the lease and should be examined.',
  'Interest-rate risk — leveraged landlords and leveraged investors both carry rate movements directly into the holding’s arithmetic.',
  'Concentration risk — a portfolio of lease events falling in one window, or of tenants in one sector, concentrates risk that averages would hide.',
  'Data risk — headline rent series average across places and strands that do not behave alike; a figure without its market and its date is not evidence.',
];

const FAQ_ITEMS = [
  {
    question: 'What does the rental market outlook cover?',
    answer:
      'The two strands of the United Kingdom rental market, read separately: commercial leasing, where businesses occupy premises under leases, and residential letting, where households rent homes under tenancies. Demand, conditions, regulation and cost are covered for each strand, with the law of tenancy treated as nation-specific throughout.',
  },
  {
    question: 'Why are the two strands kept separate?',
    answer:
      'Because they share a word and little else: different law, different evidence and different participants. A figure or a regulation carried across between the strands describes a market that does not exist, and underwriting one strand with the other’s assumptions is among the most common errors in the sector.',
  },
  {
    question: 'What has changed for residential tenancies?',
    answer:
      'In England, the new tenancy regime under the Renters’ Rights Act took effect on 1 May 2026 (source: House of Commons Library), and the government’s published EPC policy sets an October 2030 compliance deadline for the higher private-rental standard, subject to exemptions and applicable provisions (source: GOV.UK). Both statements are England-specific; the other nations run their own regimes.',
  },
  {
    question: 'Where are rents and leasing conditions published?',
    answer:
      'In the public sources named on the page: the Royal Institution of Chartered Surveyors’ published surveys for both strands, the Office for National Statistics’ rental price and house price series, the Valuation Office Agency’s private rental and commercial statistics for England, the landlord statistics of the Ministry of Housing, Communities and Local Government, and the transaction duties recorded by HM Revenue and Customs. Read them at the date of consultation.',
  },
];

const SOURCES = [
  'Office for National Statistics — the Index of Private Housing Rental Prices, the UK House Price Index and the labour market series behind demand in both strands.',
  'Bank of England — interest rate decisions and the Monetary Policy Report, the financing baseline for landlords and investors.',
  'HM Revenue and Customs — quarterly Stamp Duty Land Tax statistics, which record lease transactions as well as sales in England and Northern Ireland.',
  'Royal Institution of Chartered Surveyors — published survey series, including the Commercial Property Monitor and the residential lettings survey.',
  'Valuation Office Agency — published private rental statistics and commercial property statistics for England.',
  'Ministry of Housing, Communities and Local Government — the English Private Landlord Survey and housing statistics for England.',
  'House of Commons Library — briefings on tenancy reform in England.',
  'GOV.UK — published policy and guidance on energy-performance standards for the private rented sector.',
];

const RELATED = [
  { title: 'Market outlook', desc: 'The national hub — the framework this page applies to both rental strands.', href: '/united-kingdom/market-outlook' },
  { title: 'Residential outlook', desc: 'The residential market read as sales and lettings — the sales strand in full.', href: '/united-kingdom/market-outlook/residential' },
  { title: 'Offices outlook', desc: 'The commercial strand applied to offices — specification and lease events.', href: '/united-kingdom/market-outlook/offices' },
  { title: 'Retail outlook', desc: 'The commercial strand applied to retail — formats, covenants and turnover leases.', href: '/united-kingdom/market-outlook/retail' },
  { title: 'Build to rent sector', desc: 'The institutional corner of the letting strand, managed and underwritten at scale.', href: '/united-kingdom/sectors/build-to-rent' },
  { title: 'To-let listings', desc: 'Premises and homes on the record, rendered as the record supplies them.', href: '/united-kingdom/listings/to-let' },
  { title: 'Commercial property to let', desc: 'The commercial strand’s availability, on the record’s basis.', href: '/united-kingdom/commercial-property-to-let' },
  { title: 'Research', desc: 'Sourced and dated sector studies, economics and market reports.', href: '/united-kingdom/research' },
];

/* ─── MAIN PAGE ───────────────────────────────────────────────── */

export default function RentalMarketOutlookPage() {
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
              <span className="text-white/80">Market outlook</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Market Outlook — Rental Market</Eyebrow>
              <h1 className={H1}>Rental Market Outlook</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                A rental market outlook is a reading of the conditions under which space is occupied in return for periodic payment, and in the United Kingdom that covers two markets which share a word and little else: commercial leasing, where businesses take premises under leases, and residential letting, where households rent homes under tenancies. This page reads the two strands separately — demand, conditions, regulation and cost in each — because the law, the evidence and the participants differ. Figures are left to the published sources named below, to be read at the date of consultation.
              </p>
              <div className="mt-10">
                <Link href="/united-kingdom/contact" className={BTN_GHOST_DARK}>
                  Speak to the letting and leasing desk
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            I — DISCIPLINE (dark manifesto)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Discipline</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>How to read this outlook</h2>
            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  This outlook is governed by four commitments.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  The questions the page supports are practical. For the commercial strand: what does the lease require and when do its events fall due; what is the effective position after incentives, not the headline; and what does the covenant’s business say about the income. For the residential strand: what does the tenancy law of this nation actually require; what does compliance cost and who bears it; and what does the evidence — deposits, indices, surveys — say about the local market rather than the national narrative.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  Where a question needs deeper work, the{' '}
                  <Link href="/united-kingdom/research" className={DARK_LINK}>
                    research hub
                  </Link>{' '}
                  carries the desk’s studies; where it needs premises rather than analysis, the{' '}
                  <Link href="/united-kingdom/listings/to-let" className={DARK_LINK}>
                    to-let listings
                  </Link>{' '}
                  and the enquiry routes through{' '}
                  <Link href="/united-kingdom/contact" className={DARK_LINK}>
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

        {/* ═══════════════════════════════════════════════════════════
            II — OVERVIEW
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Overview</Eyebrow>
              <h2 className={H2}>One word, two markets</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                A rental market outlook covers the conditions under which space is occupied in return for periodic payment, and in the United Kingdom that is two markets wearing one word. Commercial leasing is the market in which businesses take premises under leases — negotiated terms, review patterns, covenants examined before signature. Residential letting is the market in which households rent homes under tenancies — a landlord-and-tenant relationship governed by statute, licensing and deposit rules that differ across the four nations. The two share vocabulary and little else: different law, different evidence, different participants.
              </p>
              <p>
                The distinction is not pedantry. A figure for "the rental market" that averages the two strands describes neither; a regulation that transforms one strand leaves the other untouched; and an investor underwriting one strand with the other’s assumptions is underwriting a market that does not exist. This page therefore reads the strands separately, in turn, and meets only where they genuinely meet — in the economy that drives demand for both, and in the sources that publish evidence for both.
              </p>
              <p>
                The reading is qualitative throughout. The dated statistics — leasing surveys, rent indices, transaction duties — belong to the published sources named below, and the two statements of law quoted here are cited to their sources exactly as published.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            III — COMMERCIAL LEASING DEMAND
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Strand one — demand</Eyebrow>
              <h2 className={H2}>Commercial leasing demand</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                Commercial leasing demand is derived from business activity: firms expanding, relocating, consolidating or contracting, each decision becoming a requirement for space. The demand arrives sector by sector — offices from office-using employment, industrial from the flow of goods, retail from the distribution of consumption — and it is read on the sector outlook pages of this site. What this page carries is the leasing market’s own structure: how requirements become lettings, and how the letting’s terms are negotiated.
              </p>
              <p>
                The market’s clearing is visible in letting transactions, and the evidence for conditions sits in the published surveys — the Royal Institution of Chartered Surveyors’ Commercial Property Monitor among them — and in the commercial statistics of the Valuation Office Agency for England. These sources are dated and unquoted here. What the sector reads from them is the balance between requirement and supply in each market, which is what sets the negotiating position before the first meeting.
              </p>
              <p>
                Demand quality matters as much as its quantity. A requirement backed by a strong covenant, a realistic term and a functioning decision process clears where weaker requirements stall, and two occupiers in the same building can negotiate from entirely different positions because their businesses differ. The lease that results is the market’s true record — which is why the firm reads leases before commentaries, on every engagement.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            IV — LEASES, REVIEWS AND INCENTIVES
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Strand one — leases</Eyebrow>
              <h2 className={H2}>Leases, reviews and incentives</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                The commercial lease is a bundle of negotiated positions: the term, the breaks, the rent and its review pattern, the allocation of repairing and insurance obligations, the service charge regime and the incentives. None of these is standard, however uniform the vocabulary sounds, and the bundle differs by sector, by building and by the strength of the respective parties at the date of letting. Reading the bundle in full is the only way to know the income’s true shape.
              </p>
              <p>
                Incentives are where headline and effective positions part company. A rent-free period, a stepped schedule, a capital contribution or a fitted-out floor are all price, and their value decays differently across the term — which is why two leases with the same headline rent can carry materially different effective incomes. Review patterns determine when the position is revisited: fixed reviews, index-linked reviews and open-market reviews behave differently under the same economic conditions, and the difference is visible in the income exactly when the market moves.
              </p>
              <p>
                Lease events are the strand’s clock. Expiries, breaks and reviews fall due on dates fixed at the letting, and they concentrate across portfolios and estates in ways that make conditions move in steps. The events are visible in the documents from the first day of the holding, and mapping them — event, date, party, consequence — is among the cheapest and most valuable exercises in commercial property. The duty charged on lease transactions forms part of the public record in the revenue statistics named below.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            PULLQUOTE
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-32`}>
            <figure className="max-w-4xl">
              <blockquote
                className={`${SEASONS} text-2xl italic leading-[1.35] text-[#F8F7F4] md:text-3xl lg:text-[2.1rem]`}
              >
                &ldquo;Commercial leasing and residential letting share a word and little else; reading them as one market is how figures are invented and how income is mispriced.&rdquo;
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

        {/* ═══════════════════════════════════════════════════════════
            V — THE DEMAND FOR RENTED HOMES
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Strand two — demand</Eyebrow>
              <h2 className={H2}>The demand for rented homes</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                Residential letting demand is derived from households: those forming, those moving for work or study, those saving towards a purchase, and those who rent by choice or by circumstance for the flexibility it offers. The strand’s demand moves with employment, earnings and migration, and with the affordability relationship between renting and buying — when purchase costs rise relative to rents, demand for lettings deepens at the margin, and the reverse drains it. None of these forces is quoted numerically here; the published indices and surveys named below carry them, dated.
              </p>
              <p>
                The supply side is the stock of rented homes, which moves between tenures as landlords acquire and dispose. Landlord behaviour follows the return available after financing, management and compliance, and the strand’s regulation is the largest single variable in that calculation — tenancy law, standards and licensing set what a let property requires of its owner. The evidence for rents and for the stock sits with the published series: the private rental price indices and the UK House Price Index at the Office for National Statistics, the private rental statistics for England published by the Valuation Office Agency, and the landlord statistics of the Ministry of Housing, Communities and Local Government.
              </p>
              <p>
                Build to rent adds an institutional corner with professional management and explicit service standards, read separately on the{' '}
                <Link href="/united-kingdom/sectors/build-to-rent" className={LIGHT_LINK}>
                  build to rent sector page
                </Link>
                . The corner serves the same households and runs on the same tenancy law; it differs in management, scale and underwriting, and averaging it with the incidental landlord’s stock obscures both.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            VI — REGULATION, COMPLIANCE AND COST
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Strand two — regulation</Eyebrow>
              <h2 className={H2}>Regulation, compliance and cost</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                Tenancy regulation is statutory, detailed and nation-specific, and it changes the strand’s economics directly. The most significant recent change is statutory. In England, the new tenancy regime under the Renters’ Rights Act took effect on 1 May 2026. (source: House of Commons Library) The Act’s provisions change the relationship between landlord and tenant across the private rented sector, and their practical effect is read tenancy by tenancy, against the legislation and the guidance as published.
              </p>
              <p>
                Standards regulation runs alongside. The government’s published EPC policy sets an October 2030 compliance deadline for the higher private-rental standard, subject to exemptions and applicable provisions. (source: GOV.UK) For landlords the compliance question is a capital question: the works a property needs to meet the standard must be costed from surveys and scheduled against the income, and the exemptions that apply are confirmed from the published guidance rather than assumed.
              </p>
              <p>
                The jurisdiction point is not a footnote in this strand — it is the strand’s legal geography. The Act described above applies in England; Scotland’s tenancy regime runs under its own legislation; Wales and Northern Ireland administer their own frameworks. Landlords with holdings across nations operate under several regimes at once, and nothing on this page applies one nation’s rules to another’s. Transaction and letting decisions confirm the applicable regime before commitment.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            VII — CONDITIONS IN BOTH STRANDS
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Conditions</Eyebrow>
              <h2 className={H2}>Conditions in both strands, read qualitatively</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                In the commercial strand, conditions are read from the negotiating balance: the requirement against the available stock, the covenant against the landlord’s alternative, the incentive package against the headline. The evidence lives in letting transactions and the published surveys, and the reading is taken market by market and building by building, because a national narrative about commercial rents describes no actual lease. Estimated and contracted income are never presented as the same thing, in this strand or anywhere on this site.
              </p>
              <p>
                In the residential strand, conditions are read from the local market’s own evidence: rents agreed on comparable lettings, deposit registrations, the published indices, and the behaviour of landlords — entering, exiting, investing or deferring — which is the strand’s supply response. The regulation described above changes the cost side of that behaviour, and its effects arrive property by property as compliance falls due, rather than across the market at once.
              </p>
              <p>
                What connects the strands is the economy, and what separates them is law. An investor holding both holds two different assets that happen to be called rent, and underwrites them with different documents, different risks and different exits. The separation is the discipline this page exists to maintain.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            VIII — WHICH JURISDICTION APPLIES
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Context</Eyebrow>
              <h2 className={H2}>Which jurisdiction applies</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                The rental strands sit inside four distinct legal geographies. Commercial leases are made under the law of the nation where the property stands: English and Welsh law in England and Wales, Scottish law in Scotland, and the Northern Irish framework in Northern Ireland — each with its own provisions on reviews, service charges and repairs. Transaction taxes differ by nation: Stamp Duty Land Tax in England and Northern Ireland, Land and Buildings Transaction Tax in Scotland and Land Transaction Tax in Wales, charged on lease transactions as well as sales.
              </p>
              <p>
                Residential tenancy law differs even more sharply. The regime described in the regulation section above applies in England; Scotland runs its own tenancy legislation with its own notice and rent provisions; Wales applies its own renting framework; and Northern Ireland administers its own. Licensing, deposit protection and standards enforcement are administered separately in each nation. Nothing on this site transfers one nation’s rules to another’s, and every letting engagement confirms the applicable regime before it advises.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            IX — RISKS AND CONSIDERATIONS
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Risks</Eyebrow>
              <h2 className={H2}>Risks and considerations</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl`}>
              <p>
                An outlook that lists no risks is an advertisement, and the rental strands carry risks that are structural on both sides of the relationship:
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
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                None of these is a reason not to let or to hold; they are reasons to hold with the documents read, the compliance scheduled and the assumptions visible. No page on this site promises a return, because none can.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            X — FORWARD-LOOKING CONSIDERATIONS
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Forward view</Eyebrow>
              <h2 className={H2}>Forward-looking considerations</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                A forward view of the rental market is built by scenario, not forecast — separately for each strand. For the commercial strand: what does the income look like if the covenant’s business grows, stalls and contracts; when do the lease events fall due; and what would the space re-let for, on the evidence, if it emptied. For the residential strand: what does the compliance calendar require of each property, and when; how does the local balance of household demand and landlord supply shift under each economic path; and what does the tenancy law of this nation actually require at each step of a tenancy. Scenarios carry their assumptions openly and are revised as evidence arrives.
              </p>
              <p>
                The aspiration behind rental income deserves its plain statement. Income from occupied space — a lease examined before it was signed, a tenancy managed within the law, a building maintained so that the next letting is as good as the last — is how property becomes a durable private income, and for many holders it is the path to financial independence that does not depend on selling anything to achieve. That case is made by management and preparation, not by prediction, and it survives every market that values it properly.
              </p>
              <p>
                The desk’s{' '}
                <Link href="/united-kingdom/research" className={LIGHT_LINK}>
                  research hub
                </Link>{' '}
                carries the deeper written work, and the{' '}
                <Link href="/united-kingdom/contact" className={LIGHT_LINK}>
                  contact page
                </Link>{' '}
                is the route for requirements this reading raises in either strand. Figures are read from source, dated and recorded in the engagement file; where the sources are silent, the silence is recorded with them.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            XI — FAQ (details/summary)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-4">
                <Eyebrow>Questions</Eyebrow>
                <h2 className={H2}>Frequently asked questions</h2>
              </div>
              <div className="lg:col-span-8">
                {FAQ_ITEMS.map((faq) => (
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

        {/* ═══════════════════════════════════════════════════════════
            XII — SOURCES AND FURTHER READING
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>References</Eyebrow>
              <h2 className={H2}>Sources and further reading</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl`}>
              <p>
                This outlook deliberately publishes no figures of its own, beyond the two statements of law quoted and cited in the regulation section. The public sources below publish the dated statistics that sit behind the reading above — rent indices, leasing surveys, transaction duties and landlord statistics. Each should be read from the source at the date of consultation, with its definitions and qualifications intact, because a figure separated from its date and basis is not evidence.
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
                Nothing on this page republishes those statistics, and no figure on this page should be attributed to them. Where an engagement requires dated evidence, it is read from these sources, recorded and cited in the engagement file.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            XIII — RELATED PAGES
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Related</Eyebrow>
              <h2 className={H2}>Related pages</h2>
            </div>
            <div className="mt-14">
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
              <p className="tnr mt-4 max-w-4xl border-l-2 border-[#C9A87C]/50 pl-4 text-[11px] leading-[1.8] text-white/40">
                This publication is provided for information only. It does not
                constitute investment, legal, tax or regulatory advice. All data is
                sourced and dated as recorded in the references section. Verify all
                figures before relying on them.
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
