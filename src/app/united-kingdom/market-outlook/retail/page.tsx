/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — RETAIL MARKET OUTLOOK (UNITED KINGDOM)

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
const PAGE_PATH = '/united-kingdom/market-outlook/retail';
const PAGE_NAME = 'Retail Market Outlook';

export const metadata: Metadata = {
  title: 'Retail Market Outlook | Murivest United Kingdom',
  description: 'The retail market outlook for the United Kingdom from Murivest Group Ltd — consumer demand, formats, covenant, lease structures, pricing, risks and sources.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/market-outlook/retail' },
  openGraph: {
    title: 'Retail Market Outlook | Murivest United Kingdom',
    description: 'The retail market outlook for the United Kingdom from Murivest Group Ltd — consumer demand, formats, covenant, lease structures, pricing, risks and sources.',
    url: 'https://murivest.com/united-kingdom/market-outlook/retail',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Retail Market Outlook | Murivest United Kingdom',
    description: 'The retail market outlook for the United Kingdom from Murivest Group Ltd — consumer demand, formats, covenant, lease structures, pricing, risks and sources.',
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
      { '@type': 'Question', name: 'What does the retail market outlook cover?', acceptedAnswer: { '@type': 'Answer', text: 'A qualitative reading of conditions in the United Kingdom retail property sector: consumer demand and the redistribution between channels, the formats of physical retail, occupier behaviour and lease structures, rental conditions, pricing context, the format-by-format reading and the risks. Figures are directed to their published sources rather than quoted.' } },
      { '@type': 'Question', name: 'Does the outlook cover leisure and hospitality premises?', acceptedAnswer: { '@type': 'Answer', text: 'Where they sit in the retail formats, yes: food, drink and experiential uses now carry a substantial share of physical demand and are read as occupiers within the sector. Standalone hospitality assets and operational trading businesses are different underwriting questions, and the firm treats them separately in engagement.' } },
      { '@type': 'Question', name: 'What is a turnover lease?', acceptedAnswer: { '@type': 'Answer', text: 'A lease in which part of the rent is tied to the occupier\u2019s trade on the premises. It aligns landlord and occupier on performance and makes the received rent move with the trade; it also means the headline rent and the received rent are different figures, and the lease\u2019s own mechanics are the only reliable record of which applies when.' } },
      { '@type': 'Question', name: 'Why does the outlook publish no rents or yields?', acceptedAnswer: { '@type': 'Answer', text: 'Because a yield without its format and pitch is a headline, not evidence. Retail rents and yields are evidenced in transactions, leases and valuations, each with a format, a pitch and a date. The public sources that publish dated sector evidence are named on the page, and figures should be read from them at the date of consultation.' } },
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
    desc: 'Nothing here forecasts retail rents, values or consumption.',
  },
  {
    title: 'It publishes no figures of its own',
    desc: 'Sales, take-up, rents and yields belong to the sources named below, each with its own date.',
  },
  {
    title: 'It separates reading from valuation',
    desc: 'Views on price and yield are not formal valuations, and a formal valuation is commissioned with its basis, purpose and limitations stated.',
  },
  {
    title: 'It reads by format',
    desc: 'No figure for “the retail market” is accepted here without the format and the catchment that produced it.',
  },
];

const FORMATS = [
  {
    k: 'Foodstores and supermarkets',
    v: 'Anchored by grocery covenants, read through the operator’s trade and the site’s land value beyond retail.',
  },
  {
    k: 'Retail parks',
    v: 'Car-borne and concentrated in bulky and value goods, read through catchment spending and the coherence of the occupier lineup.',
  },
  {
    k: 'Shopping centres',
    v: 'Aggregated offers under single management, read through footfall, tenancy mix, management and the centre’s own capital works.',
  },
  {
    k: 'High street and town-centre units',
    v: 'Frontage retail read pitch by pitch, with the service and convenience categories as the resilient core.',
  },
  {
    k: 'Neighbourhood parades',
    v: 'Local convenience units, read tenant by tenant, with management quality as a live variable.',
  },
];

const RISKS = [
  'Channel risk — the redistribution of consumption is not a phase that concludes; each category’s physical share can keep moving against the premises that hold it.',
  'Covenant risk — the rent is a claim on a trade conducted on the premises; when the trade fails the income fails with it, and the unit’s next occupier is a format question.',
  'Over-renting risk — leases struck in earlier conditions can carry passing rents above the pitch’s current support, with the shortfall arriving at the review or the expiry.',
  'Occupier-cost risk — service charges, rates and running costs set the total cost of occupation; a unit whose total cost outruns the trade’s capacity empties regardless of its headline rent.',
  'Obsolescence risk — formats age; centres and parades built for one pattern of demand can be left behind by the next.',
  'Policy risk — planning and change-of-use regimes reshape the stock in both directions, and they change on their own schedules.',
  'Data risk — averaging across formats produces the sector’s most misleading numbers; a figure without its format, pitch and date is not evidence.',
];

const FAQS = [
  {
    question: 'What does the retail market outlook cover?',
    answer:
      'A qualitative reading of conditions in the United Kingdom retail property sector: consumer demand and the redistribution between channels, the formats of physical retail, occupier behaviour and lease structures, rental conditions, pricing context, the format-by-format reading and the risks. Figures are directed to their published sources rather than quoted.',
  },
  {
    question: 'Does the outlook cover leisure and hospitality premises?',
    answer:
      'Where they sit in the retail formats, yes: food, drink and experiential uses now carry a substantial share of physical demand and are read as occupiers within the sector. Standalone hospitality assets and operational trading businesses are different underwriting questions, and the firm treats them separately in engagement.',
  },
  {
    question: 'What is a turnover lease?',
    answer:
      'A lease in which part of the rent is tied to the occupier’s trade on the premises. It aligns landlord and occupier on performance and makes the received rent move with the trade; it also means the headline rent and the received rent are different figures, and the lease’s own mechanics are the only reliable record of which applies when.',
  },
  {
    question: 'Why does the outlook publish no rents or yields?',
    answer:
      'Because a yield without its format and pitch is a headline, not evidence. Retail rents and yields are evidenced in transactions, leases and valuations, each with a format, a pitch and a date. The public sources that publish dated sector evidence are named on the page, and figures should be read from them at the date of consultation.',
  },
];

const SOURCES = [
  'Office for National Statistics — retail sales and the series behind consumer demand, including the channel breakdown.',
  'Bank of England — interest rate decisions, the Monetary Policy Report and the Agents’ summary of business conditions.',
  'HM Revenue and Customs — quarterly Stamp Duty Land Tax statistics, which record commercial transactions in England and Northern Ireland.',
  'Royal Institution of Chartered Surveyors — published survey series, including the Commercial Property Monitor.',
  'Valuation Office Agency — published commercial property statistics for England, including rent and lease-event evidence.',
  'Ministry of Housing, Communities and Local Government — planning and change-of-use statistics for England.',
];

const RELATED = [
  { tag: 'Market outlook', title: 'Market outlook', desc: 'The national hub — the framework this page applies to the retail sector.', href: '/united-kingdom/market-outlook' },
  { tag: 'Market outlook', title: 'Offices outlook', desc: 'The neighbouring commercial sector, read through the specification decision.', href: '/united-kingdom/market-outlook/offices' },
  { tag: 'Market outlook', title: 'Industrial outlook', desc: 'Where the warehouse-based part of consumption lands, read as logistics.', href: '/united-kingdom/market-outlook/industrial' },
  { tag: 'Market outlook', title: 'Investment outlook', desc: 'The capital markets reading — pricing, credit and the acquisition discipline.', href: '/united-kingdom/market-outlook/investment' },
  { tag: 'Sectors', title: 'Retail sector', desc: 'How the firm works the retail sector in engagements — formats and covenants.', href: '/united-kingdom/sectors/retail' },
  { tag: 'Listings', title: 'Commercial listings', desc: 'Units and premises on the record, rendered as the record supplies them.', href: '/united-kingdom/listings/commercial-property' },
  { tag: 'Research', title: 'Research', desc: 'Sourced and dated sector studies, economics and market reports.', href: '/united-kingdom/research' },
  { tag: 'Contact', title: 'Contact the desk', desc: 'Bring a retail requirement or a question formed by this outlook to the desk.', href: '/united-kingdom/contact' },
];

export default function RetailMarketOutlookPage() {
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
              <span className="text-white/80">Retail</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Market Outlook — Retail</Eyebrow>
              <h1 className={H1}>Retail Market Outlook</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                A retail market outlook is a reading of conditions in the sector through which
                goods reach consumers from physical space — the high street, the shopping
                centre, the retail park and the foodstore — as consumption redistributes
                between channels and formats. This page sets out the Murivest Group Ltd
                qualitative reading of the United Kingdom retail property market: what moves
                demand, how the formats divide, how occupiers and leases behave, how rents and
                pricing form, and where the risks sit. The dated figures live in the published
                sources named below; this page publishes none.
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
              <h2 className={H2}>The sector, read through the till</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                A retail property market is the market in which goods are sold to consumers
                from physical space: the high street unit, the department store, the shopping
                centre, the retail park unit and the foodstore. Its income is unusual among the
                commercial sectors in its directness — the rent is paid from the takings of a
                trade conducted on the premises — and unusual in the speed of its change,
                because the channel through which consumers buy has been redistributing for
                years and continues to redistribute. This page reads the United Kingdom sector
                as it stands: demand, formats, occupiers, leases, rents, pricing and risk.
              </p>
              <p>
                The sector&rsquo;s central reading is redistribution rather than decline.
                Consumption continues; the question the market answers is which parts of it
                need physical space, in which formats and in which places. Groceries,
                convenience, value comparison, hospitality and services behave differently
                from mid-market clothing or general merchandise, and the formats that gather
                the resilient parts of demand — foodstores, retail parks, strong convenience
                cores — read differently from those that carry the displaced parts. Averaging
                the formats produces a single number that describes none of them.
              </p>
              <p>
                The reading below takes the sector in turn and stays qualitative throughout.
                The dated evidence — consumption series, leasing surveys, transaction duties —
                belongs to the published sources named below, to be read from them with dates
                intact.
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
                  Four commitments hold throughout the page.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  The questions this page supports are the lease-and-covenant questions,
                  because in this sector more than any other the lease is the market. What does
                  the occupier sell, through which channel, and how much of the trade happens on
                  these premises; what does the covenant&rsquo;s business look like beyond the
                  rent account; what does the lease allocate — repairs, service charge,
                  turnover mechanics — and when do its events fall due; and who is the next
                  occupier if this one leaves, which in retail is a question about the format
                  before it is a question about the building.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  Where a question needs the deeper written work, the{' '}
                  <Link
                    href="/united-kingdom/research"
                    className="text-[#C9A87C] underline decoration-[#C9A87C]/50 underline-offset-4 transition-colors hover:text-[#F8F7F4]"
                  >
                    research hub
                  </Link>{' '}
                  carries the desk&rsquo;s sector studies; where it needs units rather than
                  analysis, the{' '}
                  <Link
                    href="/united-kingdom/listings/commercial-property"
                    className="text-[#C9A87C] underline decoration-[#C9A87C]/50 underline-offset-4 transition-colors hover:text-[#F8F7F4]"
                  >
                    commercial listings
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
              <h2 className={H2}>Consumer demand and the redistribution between channels</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                Retail demand is derived from consumption, and consumption is published: the
                retail sales series and its channel breakdown sit with the Office for National
                Statistics and are not quoted here. What the sector reads from them is
                structure. Some categories still require physical handling, fitting,
                perishability or experience, and some complete online with no premises beyond
                the warehouse — a requirement that lands in the industrial sector rather than
                this one. The redistribution is not a single trend; it is a set of
                category-specific outcomes.
              </p>
              <p>
                The resilient parts of physical demand share characteristics: they are
                frequent, local, perishable, experiential or service-based. Food and
                convenience shopping, cafés and restaurants, hair and beauty, medical and
                financial services, and comparison goods that benefit from inspection — these
                need premises near their customers, and the need renews. The displaced parts
                concentrate in general merchandise, where the physical store&rsquo;s role
                narrows to collection, display and the occasions when touch decides the sale.
              </p>
              <p>
                Demand therefore arrives as a map of category behaviour laid over a map of
                places. The same category can be resilient in one catchment and displaced in
                another, because catchments differ in income, competition and footfall. This is
                why the sector&rsquo;s demand reading is taken catchment by catchment in an
                engagement, and why national commentary about &ldquo;the high street&rdquo;
                begins an analysis rather than finishing one.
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
              <h2 className={H2}>Supply and the formats of physical retail</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                Physical retail divides into formats, and the formats are different markets.
                The high street carries frontage units dependent on footfall; the shopping
                centre is an aggregated and managed offer under single ownership; the retail
                park is car-borne and concentrated in bulky and value goods; and the foodstore
                is anchored by a grocery covenant, with land that often carries development
                value beyond retail. Each format has its own occupier base, its own lease
                conventions and its own buyer market, and each prices on its own evidence.
              </p>
              <p>
                Supply adjusts through more channels than construction. New development in the
                sector is limited and follows anchored commitment; the faster adjustment is
                reallocation — units changing use under planning regimes that now permit
                residential conversion in defined circumstances, units subdividing or
                amalgamating, and frontages re-purposing towards food, leisure and services.
                The planning statistics published by the Ministry of Housing, Communities and
                Local Government carry the dated picture of the change-of-use flows for
                England; the stock&rsquo;s composition changes faster than its floor area.
              </p>
              <p>
                The format question is therefore also a supply question: how much of each
                format the market holds, and how quickly each can shed or gain space. Formats
                with flexible stock adjust; formats with purpose-built, hard-to-re-purpose
                stock adjust slowly and carry the adjustment as vacancy and as works. The
                reading of any centre or street begins with that composition.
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
              <h2 className={H2}>Occupier behaviour, covenant and the lease</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                The sector&rsquo;s occupiers range from national grocery and value chains
                through franchise and independent traders, and the covenant analysis differs
                across the range even where the units look alike. A national operator&rsquo;s
                rent is a claim on a corporate balance sheet with published accounts; an
                independent&rsquo;s is a claim on a single business run from the premises it
                occupies. Neither is better; they are different credit questions, examined with
                different documents, and a street that mixes them carries both.
              </p>
              <p>
                The lease is where the sector&rsquo;s distinctiveness concentrates. Terms have
                moved towards flexibility on both sides — shorter commitments, break options,
                and turnover mechanics that tie part of the rent to the occupier&rsquo;s trade.
                A turnover component changes the income&rsquo;s character: it aligns landlord
                and occupier on the performance of the trade, and it makes the landlord a
                reader of the occupier&rsquo;s business as well as its balance sheet. Service
                charge regimes are equally distinctive — capped or uncapped, managed or pulled
                — and they decide a meaningful part of the occupier&rsquo;s total cost of
                occupation.
              </p>
              <p>
                Occupier behaviour also runs through incentives: rent-free periods, stepped
                schedules and fit-out contributions are all price, and in a sector where
                occupiers hold the negotiating balance in many markets, the gap between
                headline and effective rent is often wider than in any other commercial sector.
                The lease records it; the analysis reads it.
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
                &ldquo;In retail property the rent is paid from the till; the covenant, the
                channel and the format decide whether the till keeps ringing.&rdquo;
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
                Retail rents are set where occupier demand meets the units that suit it, and
                the meeting is intensely local: the same street can carry a strong pitch at its
                centre and softness at its ends, and the same town can price its food-anchored
                park and its secondary frontage on entirely different evidence. The reading is
                therefore taken pitch by pitch, from letting transactions and the lease record,
                rather than from any town-level or national average.
              </p>
              <p>
                The sector&rsquo;s rent measures carry history. Older conventions — zoned
                pricing on frontage units, and the passing rents of leases struck in earlier
                conditions — still shape the record, and they produce the sector&rsquo;s
                best-known trap: the over-rented unit, whose passing rent exceeds what the
                pitch would now support, and whose income falls away at the review or the
                expiry unless the lease&rsquo;s mechanics say otherwise. Reading rents in this
                sector means reading the lease&rsquo;s review pattern and the incentives
                alongside the number.
              </p>
              <p>
                Turnover arrangements change the measurement again, because the reported rent
                and the received rent diverge with the trade. In all cases the discipline is
                unchanged: contracted income and estimated income are never the same thing, and
                this page publishes neither. Where the firm&rsquo;s own instructions carry
                rents, the{' '}
                <Link
                  href="/united-kingdom/listings/commercial-property"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  commercial listings
                </Link>{' '}
                render them as the record supplies them; the published surveys of the Royal
                Institution of Chartered Surveyors and the Valuation Office Agency&rsquo;s
                commercial statistics for England carry the dated series.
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
                Retail pricing is discovered transaction by transaction, and the
                buyer&rsquo;s underwriting in this sector concentrates on one question: will
                this income still be paid at the review and at the expiry. The covenant&rsquo;s
                channel exposure, the lease&rsquo;s security, the pitch&rsquo;s resilience and
                the unit&rsquo;s re-letability are the parts of the answer, and each is
                examinable from documents and evidence before price is discussed. Formats with
                anchored, frequent demand underwrite more readily; formats carrying displaced
                demand price on the works and the re-purposing option instead.
              </p>
              <p>
                The buyer market divides accordingly. Assets with strong covenants and readable
                incomes trade into the institutional and fund market; secondary assets trade
                into a specialist market that prices works, vacancy and alternative use, and
                whose discipline is closer to development than to investment. The gap between
                the two is where the sector&rsquo;s pricing stories go wrong, because a yield
                quoted for one group is quoted about nothing when applied to the other.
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
                benchmark. Where an engagement needs the market-level picture, it is read from
                the published sources named below, dated, with methodology intact; where a
                specific asset matters, its own lease and covenant answer first, and any
                alternative-use value of the land is priced separately and honestly rather than
                smuggled into the yield.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VIII — FORMATS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Formats</Eyebrow>
              <h2 className={H2}>Reading the sector format by format</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl`}>
              <p>The formats are the sector&rsquo;s sub-markets, and each is underwritten differently:</p>
            </div>
            <KVTable className="mt-14" rows={FORMATS} />
            <div className={`${BODY} mt-10 max-w-3xl`}>
              <p>
                The{' '}
                <Link
                  href="/united-kingdom/sectors/retail"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  retail sector page
                </Link>{' '}
                describes how the firm works the sector in engagements, and the city outlooks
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
                carry the district reading for the principal cores. A figure quoted for
                &ldquo;the retail market&rdquo; without its format and its pitch has skipped
                the step that matters.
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
                The sector&rsquo;s geography is a geography of catchments. The capital and the
                major cities carry the deepest pools of spending and the most granular
                evidence; market towns price from thinner transaction records; and every
                catchment has its own hierarchy of centres. Retail follows its customers, and
                its customers live somewhere specific — which is why the format reading is
                always localised before it is generalised. The{' '}
                <Link
                  href="/united-kingdom/market-outlook"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  national hub
                </Link>{' '}
                carries the framework this page applies.
              </p>
            </div>
            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Which jurisdiction
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl`}>
                <p>
                  Retail leases in England and Wales are made under English and Welsh law;
                  Scotland leases under its own law, with materially different provisions on
                  reviews and security of tenure; Northern Ireland applies its own framework.
                  Transaction taxes differ by nation — Stamp Duty Land Tax in England and
                  Northern Ireland, Land and Buildings Transaction Tax in Scotland and Land
                  Transaction Tax in Wales — and planning regimes, which govern the change of
                  use on which much of the sector&rsquo;s adjustment turns, are administered
                  separately in each. No page on this site applies one nation&rsquo;s rules to
                  the others, and transaction work confirms the applicable framework before
                  commitment.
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
                None of these is a reason to avoid the sector; they are reasons to buy it with
                the lease read, the covenant examined and the pitch evidenced before price is
                discussed. The{' '}
                <Link
                  href="/united-kingdom/invest/strategy"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  investment strategy
                </Link>{' '}
                pages carry that discipline, and no page on this site promises a return,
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
                A forward view of the sector is built by scenario, not forecast. Ask what the
                occupier&rsquo;s trade does under each economic path — and through which
                channel; what the lease&rsquo;s events and mechanics do to the income at each
                date; what the unit&rsquo;s next occupier would be if this one leaves, at what
                rent and after what works; and what the land beneath does in value if the
                retail use thins. Scenarios carry their assumptions openly and are revised as
                evidence arrives, which is why the scenario file outlives any single view of the
                market.
              </p>
              <p>
                The aspiration behind retail ownership deserves its plain statement. A
                well-bought retail income is a claim on a community&rsquo;s daily spending —
                the most frequent, most local money there is — held through a lease that can be
                examined and a pitch that can be evidenced. Managed honestly, priced on its own
                facts and re-purposed early where the format demands it, the sector offers the
                patient holder an income that earns its keep through attention rather than
                through predictions about consumption. That is the genuine case for the sector,
                and it is made by preparation.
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
                is the route for requirements this reading raises. Any figure a decision needs
                is read from source, dated and recorded; where the record is silent, the gap is
                named.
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
                consumption series, leasing surveys, transaction duties and planning measures.
                Each should be read from the source at the date of consultation, with its
                definitions and qualifications intact, because a figure separated from its date
                and basis is not evidence.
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
