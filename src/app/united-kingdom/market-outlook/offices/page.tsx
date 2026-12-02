/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — OFFICE MARKET OUTLOOK (UNITED KINGDOM)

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
const PAGE_PATH = '/united-kingdom/market-outlook/offices';
const PAGE_NAME = 'Office Market Outlook';

export const metadata: Metadata = {
  title: 'Office Market Outlook | Murivest United Kingdom',
  description: 'The office market outlook for the United Kingdom from Murivest Group Ltd — occupier demand, obsolescence, pricing, risks and where the evidence is published.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/market-outlook/offices' },
  openGraph: {
    title: 'Office Market Outlook | Murivest United Kingdom',
    description: 'The office market outlook for the United Kingdom from Murivest Group Ltd — occupier demand, obsolescence, pricing, risks and where the evidence is published.',
    url: 'https://murivest.com/united-kingdom/market-outlook/offices',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Office Market Outlook | Murivest United Kingdom',
    description: 'The office market outlook for the United Kingdom from Murivest Group Ltd — occupier demand, obsolescence, pricing, risks and where the evidence is published.',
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
      { '@type': 'Question', name: 'What does the office market outlook cover?', acceptedAnswer: { '@type': 'Answer', text: 'A qualitative reading of conditions in the United Kingdom office sector: occupier demand and the specification decision, financing, pricing, leasing conditions, the retrofit-or-exit question facing older stock, the sub-markets within the sector, and the risks. Figures are directed to their published sources rather than quoted.' } },
      { '@type': 'Question', name: 'Why does the outlook publish no yields or rents?', acceptedAnswer: { '@type': 'Answer', text: 'Because an unsourced figure is an opinion wearing the clothes of a statistic. Office rents and yields are evidenced in transactions, leases and valuations, each with a date and a basis. The public sources that publish dated sector evidence are named on the page, and figures should be read from them at the date of consultation.' } },
      { '@type': 'Question', name: 'What is the specification decision?', acceptedAnswer: { '@type': 'Answer', text: 'The choice every employer now makes between buildings — on floorplates, transport, amenity and environmental performance — which divides the stock into a two-tier market. Well-specified buildings draw the demand and the bid; older buildings face the retrofit-or-exit decision, and the gap between the tiers is the sector\u2019s central fact.' } },
      { '@type': 'Question', name: 'Does the outlook cover residential lettings?', acceptedAnswer: { '@type': 'Answer', text: 'No. Offices are a commercial sector, so this page covers commercial leasing only. Residential letting runs on a different legal framework and evidence base, and it is treated on the rental market outlook page, where the two strands are kept clearly separated.' } },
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
    desc: 'Nothing on it predicts where office rents, values or yields move next.',
  },
  {
    title: 'It publishes no figures of its own',
    desc: 'Vacancy, take-up, rents and yields belong to their published sources, named below, and should be verified at the date of consultation.',
  },
  {
    title: 'It separates reading from valuation',
    desc: 'Views on price and yield are not formal valuations, and a formal valuation is commissioned explicitly with its basis, purpose and limitations stated.',
  },
  {
    title: 'Revised as conditions change',
    desc: 'Rather than on a calendar.',
  },
];

const SUB_MARKETS = [
  {
    k: 'City-core prime',
    v: 'The headquarters tier in the major cores, where floorplates, transport and amenity concentrate demand, and where the bid is widest and the evidence deepest.',
  },
  {
    k: 'Secondary and town-centre stock',
    v: 'The trailing tier in most cities, where the retrofit-or-exit decision dominates and pricing is set by buyers of works.',
  },
  {
    k: 'Business parks and out-of-centre campuses',
    v: 'A different product reading car-borne occupiers, with its own covenant and vacancy dynamics rather than the core’s.',
  },
  {
    k: 'Flexible and serviced space',
    v: 'Shorter terms under operators, serving genuine occupier needs, with covenant and management quality as the underwriting questions.',
  },
  {
    k: 'Owner-occupied and single-tenant buildings',
    v: 'Read through the tenant’s own business and the lease, rather than through the multi-let market’s metrics.',
  },
];

const RISKS = [
  'Obsolescence risk — expectations move faster than buildings, and a building that leads its market today can enter the trailing tier within a hold.',
  'Compliance risk — energy-performance standards and building-safety requirements land on specific buildings, and the works they require are real capital, not footnotes.',
  'Lease-event risk — expiries, breaks and reviews fall due on dates known at purchase, and concentration of events concentrates the income risk.',
  'Occupier-cost risk — service charges and running costs rise with standards, and multi-let buildings carry the burden onto the occupier’s total cost, which affects letting.',
  'Refinancing risk — lenders underwrite the building as it stands; leveraged holdings meet maturities in prevailing conditions without regard to plans.',
  'Two-tier pricing risk — the tier boundary is not fixed, and a building can cross it in either direction, which makes the exit view an estimate, always.',
  'Data risk — the sector is the most heavily commented in property; figures without a date and a basis remain the cheapest trap available.',
];

const FAQS = [
  {
    question: 'What does the office market outlook cover?',
    answer:
      'A qualitative reading of conditions in the United Kingdom office sector: occupier demand and the specification decision, financing, pricing, leasing conditions, the retrofit-or-exit question facing older stock, the sub-markets within the sector, and the risks. Figures are directed to their published sources rather than quoted.',
  },
  {
    question: 'Why does the outlook publish no yields or rents?',
    answer:
      'Because an unsourced figure is an opinion wearing the clothes of a statistic. Office rents and yields are evidenced in transactions, leases and valuations, each with a date and a basis. The public sources that publish dated sector evidence are named on the page, and figures should be read from them at the date of consultation.',
  },
  {
    question: 'What is the specification decision?',
    answer:
      'The choice every employer now makes between buildings — on floorplates, transport, amenity and environmental performance — which divides the stock into a two-tier market. Well-specified buildings draw the demand and the bid; older buildings face the retrofit-or-exit decision, and the gap between the tiers is the sector’s central fact.',
  },
  {
    question: 'Does the outlook cover residential lettings?',
    answer:
      'No. Offices are a commercial sector, so this page covers commercial leasing only. Residential letting runs on a different legal framework and evidence base, and it is treated on the rental market outlook page, where the two strands are kept clearly separated.',
  },
];

const SOURCES = [
  'Office for National Statistics — employment and earnings series for office-using industries, and construction statistics.',
  'Bank of England — interest rate decisions, the Monetary Policy Report and financial stability publications.',
  'HM Revenue and Customs — quarterly Stamp Duty Land Tax statistics, which include commercial transactions in England and Northern Ireland.',
  'Royal Institution of Chartered Surveyors — published survey series, including the Commercial Property Monitor.',
  'Valuation Office Agency — published commercial property statistics for England, including rent and lease-event evidence.',
  'Ministry of Housing, Communities and Local Government — planning statistics for England, which bear on the conversion of offices to residential use.',
];

const RELATED = [
  { tag: 'Market outlook', title: 'Market outlook', desc: 'The national hub — the framework this page applies to the office sector.', href: '/united-kingdom/market-outlook' },
  { tag: 'Market outlook', title: 'Retail outlook', desc: 'The neighbouring commercial sector, read through consumer demand and covenant.', href: '/united-kingdom/market-outlook/retail' },
  { tag: 'Market outlook', title: 'Industrial outlook', desc: 'The logistics and industrial reading, where specification rules from a different base.', href: '/united-kingdom/market-outlook/industrial' },
  { tag: 'Research', title: 'Research', desc: 'Sourced and dated sector studies, economics and market reports.', href: '/united-kingdom/research' },
  { tag: 'Sectors', title: 'Offices sector', desc: 'How the firm works the office sector in engagements — stock grades and leases.', href: '/united-kingdom/sectors/offices' },
  { tag: 'Contact', title: 'Contact the desk', desc: 'Bring an office requirement or a question formed by this outlook to the desk.', href: '/united-kingdom/contact' },
];

export default function OfficeMarketOutlookPage() {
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
              <span className="text-white/80">Offices</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Market Outlook — Offices</Eyebrow>
              <h1 className={H1}>Office Market Outlook for the United Kingdom</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                An office market outlook is a reading of conditions in a sector defined by two
                questions: what employers need from buildings, and what older buildings will
                cost to keep in the contest. This page sets out the Murivest Group Ltd
                qualitative reading of the United Kingdom office sector — demand, financing,
                pricing, leasing conditions, obsolescence and risk — and directs every dated
                figure to the public source that publishes it, to be read at the date of
                consultation.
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
              <h2 className={H2}>The sector, read as conditions</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                The office sector is a commercial real estate market — offices are occupied by
                businesses under leases, let and traded as income-producing assets — and this
                page treats it as such, covering commercial leasing only. Residential letting
                runs on a different legal framework and evidence base, and it is treated on the{' '}
                <Link
                  href="/united-kingdom/market-outlook/rental-market"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  rental market outlook
                </Link>
                , where the two strands are kept clearly apart.
              </p>
              <p>
                The sector&rsquo;s central fact is its two-tier structure. Demand has
                concentrated on buildings that meet what employers now ask for — floorplates
                that work for how teams actually use them, transport access, amenity, and
                environmental performance that satisfies both regulation and corporate policy —
                whilst older stock competes for a narrower bid and faces an explicit choice
                between works and exit paths. The gap between the tiers shows up in leasing
                outcomes, in pricing and in the obsolescence question that dominates the
                sector&rsquo;s supply side.
              </p>
              <p>
                Reading the sector well therefore means holding three things together:
                occupier demand, which is derived from office-using employment and moves with
                the economy; capital, which prices the income and is sensitive to financing;
                and stock, which changes slowly through construction and quietly through
                obsolescence. The sections below take each in turn, keep the reading
                qualitative, and name the published sources — dated, unquoted — from which the
                figures come.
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
                  The page carries four commitments.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  The office sector attracts more confident commentary than almost any other,
                  because everyone has an office and few read leases. The antidote is the
                  question set this page is written to support: which tier is the building in;
                  which lease events fall due and to whom; what does the service charge
                  actually run at; what compliance work does the building need; and who buys
                  this type of asset when the holder wants out. Those questions are answerable
                  from documents and dated evidence, and they are worth more than any narrative
                  about the sector as a whole.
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
              <h2 className={H2}>Occupier demand and the specification decision</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                Office demand is derived from office-using employment: financial and
                professional services, technology and media, the public sector and the
                corporate functions of every other industry. The employment series behind it
                are published by the Office for National Statistics and are not quoted here.
                What the sector reads from them is direction rather than level — where hiring
                concentrates, which functions grow, and how much of the workforce needs to be
                in a building at once.
              </p>
              <p>
                Within that demand sits the specification decision. Employers now choose
                between buildings as deliberately as they choose between locations: how the
                floorplate works, how people arrive, what the building offers beyond the desk,
                and how its environmental performance stands against both statutory standards
                and the occupier&rsquo;s own commitments. The decision has two consequences.
                It concentrates demand on the tier of stock that answers it, and it makes the
                answer perishable — buildings that led their market age into the trailing tier
                as expectations move.
              </p>
              <p>
                Space-per-employee behaviour adds the second demand question: how much floor
                area a given headcount needs, which is a matter of working pattern and culture
                rather than of the property market. Neither question resolves into a national
                constant — they differ by industry, by city and by company — which is why the
                demand reading is taken occupier by occupier in an engagement rather than from
                the sector commentary.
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
                The benchmark rate is set by the Bank of England, whose published decisions
                and projections are the authority on it; this page offers no view on their
                direction. In the office sector the transmission is sharpened by the tier
                structure. Financing cost moves what a buyer can pay for the income, and
                lenders read the same two-tier question the occupiers do: debt is offered more
                readily against the tier that lets easily, and against the tier that does not,
                the lender prices the works, the voids and the exit as carefully as the
                borrower must.
              </p>
              <p>
                For older stock the financing question is inseparable from the
                capital-expenditure question. A building that needs works to stay lettable
                asks its owner to fund them from income or equity, and the works themselves
                must be justified on their own evidence — costed before the vision is credited
                — because the payback runs through letting outcomes that are never certain.
                Refinancing concentrates the same pressure: owners facing maturities meet
                lenders who underwrite the building as it stands, not as a plan imagines it.
              </p>
              <p>
                The practical reading is documentary, as everywhere on this site. The
                asset&rsquo;s own debt — margin, basis, repricing date — is read during due
                diligence; the works are costed from surveys rather than from hope; and every
                market-level financing figure in the conversation belongs to a dated published
                source. Nothing here predicts rates, and nothing needs to: the discipline works
                under any of them.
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
                Office pricing is discovered transaction by transaction, and the tier
                structure shapes the bid as it shapes the lease. Well-let, well-specified
                stock draws the widest market — institutions, funds and private capital can
                all underwrite an income whose covenant, term and building all read well. The
                trailing tier draws a narrower market of buyers who underwrite works and voids
                for a living, and who price the building on its documents rather than on its
                brochure. Between the tiers sits the genuinely hard underwriting: buildings
                whose grade is unclear and whose outcome depends on works that may or may not
                earn their cost.
              </p>
              <p>
                Valuation behaves accordingly. When transactions thin, valuations lag, and in
                a two-tier market the lag is not uniform — evidence accumulates fastest in the
                tier that transacts most. A realistic exit view is therefore built from the bid
                for that building in that tier in that city, not from a sector headline; and
                the sector headline is where most public confusion about office pricing
                originates.
              </p>
              <p>
                Yields are evidenced in transactions and valuations, and this page publishes
                none. Where the firm&rsquo;s own instructions carry a net yield, the{' '}
                <Link
                  href="/united-kingdom/listings/investment-properties"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  investment property schedule
                </Link>{' '}
                renders it as the record supplies it, on the record&rsquo;s basis, never as a
                benchmark. Market-level series, where a decision needs them, are read from the
                published sources named below — dated, with their methodology intact.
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
                &ldquo;An office is worth what its next occupier will sign for; everything
                else is the building&rsquo;s opinion of itself.&rdquo;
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
              <h2 className={H2}>Leasing conditions in the sector</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                Office leasing is a commercial strand, and it runs on negotiation. Occupier
                demand sets the direction; covenant strength, lease term, the incentive
                package and the fit-out period shape the outcome; and the lease&rsquo;s review
                pattern determines when the negotiated position is revisited. Incentives
                deserve particular attention because they are where the headline rent and the
                effective position part company: a rent-free period, a fitted-out floor and a
                stepped schedule are all price, and a lease that hides them behind a headline
                number has hidden them from the analysis too.
              </p>
              <p>
                Lease events are the sector&rsquo;s clock. Expiries, breaks and reviews fall
                due on dates fixed years in advance, and they concentrate: whole buildings,
                whole estates and whole portfolios face their events together, which is why
                leasing conditions can move in steps rather than drift. The events are visible
                in the documents from the day of purchase, which is why the firm reads them
                before price and revisits them before every decision.
              </p>
              <p>
                The flexible and serviced market adds a parallel strand — space taken on
                shorter terms, managed by an operator, often with services bundled into a
                single payment. It serves genuine occupier needs and introduces its own
                questions of covenant, management quality and the difference between the
                payment and the underlying rent. The evidence for all leasing conditions sits
                in the surveys published by the Royal Institution of Chartered Surveyors and
                the Valuation Office Agency&rsquo;s published commercial statistics, dated and
                unquoted here.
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
              <h2 className={H2}>Supply, obsolescence and the retrofit question</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                The sector&rsquo;s supply is changing faster than its skyline suggests. New
                development follows pre-commitment and moves slowly; the faster movement is
                quiet. Buildings leave the effective market when they stop meeting what
                occupiers and regulation ask — through the retrofit-or-exit decision that
                owners of older stock now face explicitly, and through conversion to
                residential where planning allows. Withdrawal happens building by building, and
                it is the mechanism through which the sector&rsquo;s tightening arrives even
                when no crane is visible.
              </p>
              <p>
                The retrofit decision deserves its weight. Works that bring a building up to
                standard must be costed from surveys, justified against the letting outcomes
                they are meant to earn, and set against the alternative of selling to a buyer
                who will convert or reposition. Statutory energy-performance standards and
                building-safety requirements both move, and each moves the economics of
                specific buildings, not of the sector in aggregate — which is why the
                compliance position is read building by building during diligence rather than
                assumed from commentary.
              </p>
              <p>
                The public measures — construction statistics published by the Office for
                National Statistics and the planning and housing statistics published by the
                Ministry of Housing, Communities and Local Government, which bear on
                conversion — carry the dated picture. This page describes the structure; the
                sources carry the numbers, and both are needed for the reading to hold.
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
                  href="/united-kingdom/sectors/offices"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  offices sector page
                </Link>{' '}
                describes how the firm works the sector in engagements — grades of stock,
                lease structures and occupier strategy — and the city outlooks for{' '}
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
                carry the district reading for the principal cores. A figure quoted for
                &ldquo;the office market&rdquo; without its tier and its city is the first sign
                the analysis has skipped a step.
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
              <h2 className={H2}>Regional variation, and which jurisdiction applies</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                The sector&rsquo;s regional variation is depth again. London offers the deepest
                bid, the most granular evidence and the fastest repricing, across the widest
                range of lot sizes; the regional cities offer the same product logic — tier
                against tier, covenant against covenant — at different price levels and with
                thinner evidence. Neither changes the framework; both change the inputs, which
                is why the sector outlook is written to be read alongside the city outlooks
                rather than instead of them.
              </p>
              <p>
                Within any city, the tier question comes before the address question. A
                secondary building in a strong district and a prime building in a thinner one
                are different underwriting problems wearing similar postcodes, and the
                firm&rsquo;s analysis asks the tier question first for exactly that reason.
              </p>
            </div>
            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Which jurisdiction
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl`}>
                <p>
                  Office leases in England and Wales are made under English and Welsh law,
                  with the framework of rent reviews, service charges and repairing
                  obligations that the sector&rsquo;s vocabulary assumes. Scotland leases
                  under its own law, with materially different provisions, and Northern
                  Ireland applies its own framework; transaction taxes also differ by nation —
                  Stamp Duty Land Tax in England and Northern Ireland, Land and Buildings
                  Transaction Tax in Scotland and Land Transaction Tax in Wales. No page on
                  this site applies one nation&rsquo;s rules to the others, and transaction
                  work confirms the applicable framework before commitment.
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
                An outlook that lists no risks is an advertisement, and the office sector
                carries more than its share. They are structural, widely recognised and none
                of them removable by selection alone:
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
                A forward view of the sector is built by scenario, not forecast. Ask what a
                building looks like if financing stays where it is, improves and tightens;
                which lease events fall due and to whom; what the works cost that the building
                will need within the hold; how its tier stands in its city; and who the buyer
                would be if the exit came early — the honest answer being the bid for that
                tier, not the sector headline. Scenarios carry their assumptions openly and are
                revised as evidence arrives, which is why the scenario file outlives any single
                view of the market.
              </p>
              <p>
                The aspiration behind office ownership deserves its plain statement. An office
                held well offers income from a covenant that can be examined, a building whose
                position in its market can be defended line by line, and the chance — available
                to no other commercial sector so directly — to earn return through management:
                the works priced honestly, the lease events managed, the building kept where
                the demand actually is. That is the genuine case for the sector, and it is made
                by preparation rather than prediction.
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
                below publish the dated statistics that sit behind the reading above —
                employment series, transaction evidence, leasing surveys and commercial
                property measures. Each should be read from the source at the date of
                consultation, with its definitions and qualifications intact, because a figure
                separated from its date and basis is not evidence.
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
