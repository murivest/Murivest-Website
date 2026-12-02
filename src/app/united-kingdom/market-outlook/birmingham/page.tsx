/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — BIRMINGHAM PROPERTY MARKET OUTLOOK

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
const PAGE_PATH = '/united-kingdom/market-outlook/birmingham';
const PAGE_NAME = 'Birmingham Property Market Outlook';

export const metadata: Metadata = {
  title: 'Birmingham Property Market Outlook | Murivest United Kingdom',
  description: 'The Birmingham property market outlook from Murivest Group Ltd — demand drivers, districts, regeneration context and risks, with figures read at source.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/market-outlook/birmingham' },
  openGraph: {
    title: 'Birmingham Property Market Outlook | Murivest United Kingdom',
    description: 'The Birmingham property market outlook from Murivest Group Ltd — demand drivers, districts, regeneration context and risks, with figures read at source.',
    url: 'https://murivest.com/united-kingdom/market-outlook/birmingham',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Birmingham Property Market Outlook | Murivest United Kingdom',
    description: 'The Birmingham property market outlook from Murivest Group Ltd — demand drivers, districts, regeneration context and risks, with figures read at source.',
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
      { '@type': 'Question', name: 'What does the Birmingham market outlook cover?', acceptedAnswer: { '@type': 'Answer', text: 'A qualitative reading of conditions across the city: the professional and financial core, the manufacturing and logistics hinterland of the West Midlands, the regeneration quarters around the centre, the rental strands and the district-by-district reading. Figures are directed to their published sources rather than quoted.' } },
      { '@type': 'Question', name: 'Does the outlook quote prices, rents or yields?', acceptedAnswer: { '@type': 'Answer', text: 'No. The page publishes no figures of its own. Dated statistics belong to the Office for National Statistics, the Bank of England, HM Revenue and Customs, and the surveys published by the Royal Institution of Chartered Surveyors, and should be read from those sources at the date of consultation.' } },
      { '@type': 'Question', name: 'What distinguishes Birmingham from the other regional cities?', acceptedAnswer: { '@type': 'Answer', text: 'Location and industrial inheritance. The city sits at the centre of the national transport network with a professional core surrounded by an advanced manufacturing and logistics hinterland, and its regeneration quarters have reorganised the centre district by district. It is read on that geography rather than as a variant of London or Manchester.' } },
      { '@type': 'Question', name: 'Is the outlook a formal valuation?', acceptedAnswer: { '@type': 'Answer', text: 'No. Views on price and yield are not formal valuations and must not be relied upon as such. A formal valuation is commissioned explicitly, with its basis, purpose and limitations stated.' } },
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
    desc: 'Nothing on it predicts where any index, rent or yield moves next.',
  },
  {
    title: 'It publishes no figures of its own',
    desc: 'Every statistic belongs to its source, named below and in the sections, and should be verified at the date of consultation.',
  },
  {
    title: 'It separates reading from valuation',
    desc: 'Views on price and yield are not formal valuations, and a formal valuation is commissioned explicitly with its basis, purpose and limitations stated.',
  },
  {
    title: 'Revised as conditions change',
    desc: 'Rather than on a calendar, with the structure kept stable so successive readings can be compared.',
  },
];

const DISTRICTS = [
  {
    k: 'The business core',
    v: 'The professional and financial cluster around Colmore Row and the Corporation Street axis, where specification, transport and covenant depth decide outcomes.',
  },
  {
    k: 'Broad Street and the western quarters',
    v: 'The mixed office, leisure and residential district, reorganised by the regeneration programmes around it.',
  },
  {
    k: 'The Jewellery Quarter',
    v: 'The historic manufacturing quarter recycled into creative, workshop and residential use, a market of small lots and character stock.',
  },
  {
    k: 'Digbeth and the eastern edge',
    v: 'The creative and digital quarter beside the city’s exhibition and events economy, mixing warehouse conversions with new development.',
  },
  {
    k: 'The canal-side and southern quarters',
    v: 'Apartment-led regeneration where the build-to-rent sector is concentrated.',
  },
  {
    k: 'The metropolitan belt',
    v: 'Advanced manufacturing, engineering and logistics across the wider conurbation, read on trade and distribution demand rather than the centre’s.',
  },
];

const RISKS = [
  'Programme-dependence risk — parts of the central market are tied to regeneration and transport programmes whose schedules are revised before delivery, and a promise capitalised early is a risk inherited unpaid.',
  'Pipeline concentration risk — supply arrives by quarter, and absorption is a district question that city averages conceal.',
  'Bid-depth risk — regional evidence is thinner and the lag between conditions and valuations wider than in the capital, so pricing moves in steps.',
  'Obsolescence risk — older offices and industrial stock face the retrofit-or-exit decision, and the stock that loses letability first was usually already second.',
  'Sector-cycle risk — the manufacturing and logistics hinterland follows trade cycles of its own, distinct from the centre’s office cycle.',
  'Refinancing risk — leveraged holdings face maturities in prevailing conditions, read from lender offers rather than market narrative.',
  'Data risk — the city is marketed confidently; figures without a date and a basis remain the cheapest trap available.',
];

const FAQS = [
  {
    question: 'What does the Birmingham market outlook cover?',
    answer:
      'A qualitative reading of conditions across the city: the professional and financial core, the manufacturing and logistics hinterland of the West Midlands, the regeneration quarters around the centre, the rental strands and the district-by-district reading. Figures are directed to their published sources rather than quoted.',
  },
  {
    question: 'Does the outlook quote prices, rents or yields?',
    answer:
      'No. The page publishes no figures of its own. Dated statistics belong to the Office for National Statistics, the Bank of England, HM Revenue and Customs, and the surveys published by the Royal Institution of Chartered Surveyors, and should be read from those sources at the date of consultation.',
  },
  {
    question: 'What distinguishes Birmingham from the other regional cities?',
    answer:
      'Location and industrial inheritance. The city sits at the centre of the national transport network with a professional core surrounded by an advanced manufacturing and logistics hinterland, and its regeneration quarters have reorganised the centre district by district. It is read on that geography rather than as a variant of London or Manchester.',
  },
  {
    question: 'Is the outlook a formal valuation?',
    answer:
      'No. Views on price and yield are not formal valuations and must not be relied upon as such. A formal valuation is commissioned explicitly, with its basis, purpose and limitations stated.',
  },
];

const SOURCES = [
  'Office for National Statistics — subnational economic statistics for Birmingham and the West Midlands, including output, employment and earnings, and the UK House Price Index.',
  'Bank of England — interest rate decisions, the Monetary Policy Report and financial stability publications.',
  'HM Revenue and Customs — quarterly Stamp Duty Land Tax statistics for England, which include transactions registered across the city.',
  'Ministry of Housing, Communities and Local Government — housing supply and planning statistics for England, including net additional dwellings.',
  'West Midlands Combined Authority — published monitoring and research statistics for the city and the wider metropolitan area.',
  'Royal Institution of Chartered Surveyors — published survey series, including the Commercial Property Monitor and the UK Residential Market Survey.',
  'Valuation Office Agency — published commercial property and private rental market statistics for England.',
];

const RELATED = [
  { tag: 'Market outlook', title: 'Market outlook', desc: 'The national hub — the framework this page applies to the second city.', href: '/united-kingdom/market-outlook' },
  { tag: 'Market outlook', title: 'London outlook', desc: 'The capital’s reading, for comparison of depth, districts and bid structure.', href: '/united-kingdom/market-outlook/london' },
  { tag: 'Market outlook', title: 'Manchester outlook', desc: 'The other principal regional city, read with the same district-first discipline.', href: '/united-kingdom/market-outlook/manchester' },
  { tag: 'Research', title: 'Research', desc: 'Sourced and dated sector studies, economics and market reports.', href: '/united-kingdom/research' },
  { tag: 'Locations', title: 'Birmingham locations', desc: 'The Birmingham city profile — economy, districts and availability.', href: '/united-kingdom/locations/birmingham' },
  { tag: 'Contact', title: 'Contact the desk', desc: 'Bring a Birmingham requirement or a question formed by this outlook to the desk.', href: '/united-kingdom/contact' },
];

export default function BirminghamMarketOutlookPage() {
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
              <span className="text-white/80">Birmingham</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Market Outlook — Birmingham</Eyebrow>
              <h1 className={H1}>Birmingham Property Market Outlook</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                A Birmingham market outlook is a reading of conditions in a city defined by
                its centre-of-the-country location, its professional core and its
                manufacturing hinterland. This page describes how those conditions behave —
                demand, capital, rental strands, supply and the districts that carry them —
                keeps the reading qualitative, and directs every dated figure to the public
                source that publishes it, to be read at the date of consultation.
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
              <h2 className={H2}>The second city, read as conditions</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                Birmingham is the United Kingdom&rsquo;s second city by population, with a
                population profile among the youngest of the major cities, and a geography
                that gives it two things the other regional cities structure differently: a
                central location on the national transport network, and an industrial
                hinterland — the wider West Midlands — that surrounds the professional core
                with advanced manufacturing, engineering and logistics. Reading the city
                without the hinterland misses half the demand, and reading it without the core
                misses the other half.
              </p>
              <p>
                The centre has been reorganised district by district through successive
                regeneration programmes: quarters rebuilt around the business core, former
                industrial areas recycled into creative and residential use, and the
                public-realm and transport connections between them steadily renewed. The
                effect is a market of recognisable districts — each with its own stock,
                occupier base and price level — rather than a single homogenous centre. That
                structure rewards district-first analysis in exactly the way the national
                framework prescribes.
              </p>
              <p>
                This page applies the firm&rsquo;s standing framework to that geography in
                qualitative terms. It quotes no statistics: the dated evidence lives with the
                Office for National Statistics, the Bank of England, HM Revenue and Customs
                and the survey series named at the foot of the page, and should be read from
                them at the date of consultation rather than taken from commentary.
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
                  Two cautions belong to this city specifically. First, transport programmes
                  — the published plans that promise new capacity into and through the West
                  Midlands — describe intentions whose schedules have been revised before;
                  the official published position, not this page or any commentary, is the
                  authority on what will be built and when, and property analysis that
                  capitalises a transport promise before it is delivered has inherited a risk
                  it did not price. Second, the city&rsquo;s regeneration quarters are
                  described in confident marketing language; the analysis that matters is the
                  district&rsquo;s own stock, covenant and pipeline, read from evidence.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  Where a question needs the deeper written work, the{' '}
                  <Link
                    href="/united-kingdom/research"
                    className="text-[#C9A87C] underline decoration-[#C9A87C]/50 underline-offset-4 transition-colors hover:text-[#F8F7F4]"
                  >
                    research hub
                  </Link>{' '}
                  carries the desk&rsquo;s sector studies and market reports; where it needs
                  buildings rather than analysis, the enquiry routes through{' '}
                  <Link
                    href="/united-kingdom/contact"
                    className="text-[#C9A87C] underline decoration-[#C9A87C]/50 underline-offset-4 transition-colors hover:text-[#F8F7F4]"
                  >
                    contact
                  </Link>
                  , and instructions on this site are shown as supplied with nothing added.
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
                Occupier demand in the city converts from engines that differ in rhythm.
                Financial and professional services occupy the business core and much of its
                best stock, supported by public-sector and utilities employment whose
                cyclical behaviour is gentler than the private market around it. Advanced
                manufacturing and engineering run through the wider metropolitan area, feeding
                demand for industrial and logistics space that the city&rsquo;s central
                location serves unusually well. The universities and a young graduate
                population support the knowledge occupiers, the apartment market and a
                substantial student letting presence; and the conventions, exhibitions and
                visitor economy support hotels and leisure across the centre and its eastern
                edge.
              </p>
              <p>
                Each engine transmits into property on its own clock. Office employment
                converts into floors and into the specification decision that divides the
                stock; manufacturing output and distribution volumes convert into sheds and
                urban industrial; households and students convert into the apartment and
                letting markets; and the visitor economy converts into hotel and leisure
                occupancy. Because the engines differ, the city rarely rises or falls as one —
                which is the structural case for holding income there, and the reason the
                sector reading cannot be averaged.
              </p>
              <p>
                The employment, earnings and output series behind these engines are published
                by the Office for National Statistics with breakdowns for the city and the
                West Midlands region, and the combined authority publishes its own monitoring
                statistics. This page quotes none of them; the reader who needs the numbers
                should read them at source, dated, and carry the questions they raise into
                consultation.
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
                The benchmark rate is set by the Bank of England, and its published decisions
                and projections are the authority on it; this page offers no view on their
                direction. For Birmingham the transmission runs through the same channels as
                anywhere, with two regional inflections. Regional debt terms differ from
                prime-capital terms — margins, covenant expectations and loan-to-value
                settings are facts of the lender&rsquo;s offer — and the regeneration-heavy
                supply side means development viability is unusually visible: schemes pause or
                rephase when construction and debt costs combine badly, and the pipeline thins
                with a lag that buyers can observe rather than predict.
              </p>
              <p>
                Refinancing is the second regional inflection. Holdings bought in earlier
                conditions face maturities into whatever conditions prevail, and in a market
                where institutional lots sit alongside privately held ones, the effect
                concentrates unevenly across districts. The practical protection is
                documentary: the debt attached to an asset — its margin, basis and repricing
                date — is read in the files during due diligence, never inferred from a market
                narrative.
              </p>
              <p>
                For a prospective buyer the reading is therefore asset-specific by design.
                The rate that matters is the one in the asset&rsquo;s own documents; the
                conditions that matter to its exit are the district&rsquo;s bid structure; and
                every market-level figure in the conversation belongs to a dated published
                source. The habit of asking &ldquo;whose number, as at when, on what
                assumptions&rdquo; costs nothing, and it prevents most of the errors that
                financing commentary produces.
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
                Regional pricing is discovered transaction by transaction, and the evidence
                base for Birmingham is thinner than the capital&rsquo;s, so the lag between
                conditions and valuations is wider and pricing moves in steps. The bid for a
                given asset is structured by lot size, covenant and grade: institutions
                underwrite well-let new stock and the larger regenerated assets; private
                buyers set the tone below that; and assets needing works compete on price with
                the cost of the works priced explicitly. Grade matters more than address here
                — the gap between well-specified and secondary stock is the market&rsquo;s
                central fact, as it is in every regional city.
              </p>
              <p>
                Build-to-rent has brought an institutional channel to the apartment market,
                and the city&rsquo;s regeneration quarters have produced assets designed for
                it: professionally managed buildings underwritten against the letting market
                rather than commercial covenant. That channel is read through the{' '}
                <Link
                  href="/united-kingdom/market-outlook/residential"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  residential outlook
                </Link>
                ; the commercial reading stays in capital-markets language.
              </p>
              <p>
                Yields, the shorthand for pricing conversations, are evidenced in transactions
                and valuations — and this page publishes none. Where the firm&rsquo;s own
                instructions carry a net yield, the{' '}
                <Link
                  href="/united-kingdom/listings/investment-properties"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  investment property schedule
                </Link>{' '}
                renders it as the record supplies it, on the record&rsquo;s basis, never as a
                market benchmark. Market-level series, where a decision needs them, are read
                from the published sources named below, at the date of consultation.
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
                &ldquo;Location is the city&rsquo;s given; what an investor earns is the
                difference between its districts.&rdquo;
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
                evidence bases — commercial leasing and residential letting — and the strands
                are kept separate here, as everywhere on this site.
              </p>
            </div>
            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Commercial leasing
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl`}>
                <p>
                  Commercial rents are negotiated lease by lease, shaped by occupier demand,
                  covenant strength, term and the incentive package, and revisited at the
                  review events the lease defines. The business core sets the office tone; the
                  industrial belt sets the logistics tone; and the district centres follow
                  their own footfall and convenience economies. Evidence sits in the surveys
                  published by the Royal Institution of Chartered Surveyors and the Valuation
                  Office Agency&rsquo;s published commercial statistics for England, dated and
                  unquoted here. A rent is a fact of a building and a lease, not of the city
                  average.
                </p>
              </div>
            </div>
            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Residential letting
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl`}>
                <p>
                  The letting market runs on demand from professional households drawn by the
                  city&rsquo;s employment, students around the universities, and the
                  institutional build-to-rent stock that the regeneration quarters have
                  produced. Landlord economics — mortgage cost, compliance, void risk and
                  management quality — shape what is offered and at what condition. Tenancy
                  frameworks and safety and energy standards continue to change; the dated
                  regulatory positions are set out on the letting pages of this site rather
                  than on this one.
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
                develops both strands nationally, and the{' '}
                <Link
                  href="/united-kingdom/commercial-property-to-let/birmingham"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  Birmingham to-let schedule
                </Link>{' '}
                shows current instructions as supplied.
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
              <h2 className={H2}>Supply, regeneration and the pipeline</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                Supply in the city is organised by the regeneration quarters. Around the core,
                programmed redevelopment has delivered offices, apartments and public realm in
                phases, and the same logic continues through the quarters now being rebuilt
                between the core and the eastern districts. The consequence for analysis is
                that supply arrives by quarter: a pipeline that looks moderate city-wide can
                be heavy in the district a specific asset competes with, and the absorption
                question is always district-level.
              </p>
              <p>
                The industrial geography tells the other half of the story. The wider
                metropolitan area carries one of the country&rsquo;s deeper stocks of
                manufacturing and logistics space, served by the motorway network that meets
                near the city, and its supply responds to trade and distribution demand rather
                than to the centre&rsquo;s cycles. Older industrial stock faces the standing
                question of specification — height, power, yard geometry — and competes
                through price where its fundamentals lag. Meanwhile conversion and
                obsolescence work on the centre&rsquo;s older offices, withdrawing or upgrading
                stock building by building through the retrofit-or-exit decision.
              </p>
              <p>
                The public measures are the housing statistics published by the Ministry of
                Housing, Communities and Local Government for England, the construction
                statistics published by the Office for National Statistics, and the monitoring
                statistics published by the West Midlands combined authority. Each carries its
                own definitions and dates; none is quoted here. The reading this page offers
                is the structure those numbers attach to.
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
              <h2 className={H2}>Reading the city district by district</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl`}>
              <p>
                The districts differ in stock, occupier base and price level, and the
                differences are the analysis:
              </p>
            </div>
            <KVTable className="mt-14" rows={DISTRICTS} />
            <div className={`${BODY} mt-10 max-w-3xl`}>
              <p>
                The{' '}
                <Link
                  href="/united-kingdom/locations/birmingham"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  Birmingham city profile
                </Link>{' '}
                carries the district geography in fuller form, and the sequence for
                underwriting holds everywhere: district first, building second, documents
                before opinion. A rent or price quoted for the city as a whole is the first
                sign that the analysis skipped the district.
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
              <h2 className={H2}>Birmingham compared, and which jurisdiction applies</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                Against London, the differences are of scale and pricing rather than of kind —
                a regional bid that thins faster at the top, evidence that accumulates more
                slowly, and value levels that leave room for works and management to earn
                their keep. Against Manchester, the comparison is of engines: Birmingham&rsquo;s
                central location, professional core and manufacturing hinterland against
                Manchester&rsquo;s media, digital and university presence, and the{' '}
                <Link
                  href="/united-kingdom/market-outlook/manchester"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  Manchester outlook
                </Link>{' '}
                is written to be read alongside this one. Neither city is a discount version
                of the other; each is a geography to be matched to a mandate.
              </p>
              <p>
                Within the city, the comparison that matters is district against district and
                grade against grade. The city&rsquo;s location advantage does not average away
                district variation — every regeneration quarter has its own pipeline, and the
                absorption question is answered district by district or not at all.
              </p>
            </div>
            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Which jurisdiction
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl`}>
                <p>
                  Birmingham is in England, so purchases fall under Stamp Duty Land Tax,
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
                An outlook that lists no risks is an advertisement, and the city carries its
                own set. They are structural, widely recognised and none of them removable by
                selection alone:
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
                A forward view of the city is built by scenario, not forecast. Ask what a
                holding looks like if financing stays where it is, improves and tightens;
                which lease events fall due and in which years; what compliance work the
                building will need; how its district&rsquo;s pipeline stands in relation to
                it; and who the buyer would be if the exit came early — the honest answer
                being the bid structure of the district, not the last headline sale. Transport
                and regeneration promises are treated as published intentions, dated at source
                and never capitalised before delivery.
              </p>
              <p>
                The aspiration the city serves deserves its plain statement. A Birmingham
                holding offers income from a two-layer economy — professional core and
                industrial belt — at price levels that leave room for works and management to
                earn their keep, in a city whose centre-of-the-country location keeps demand
                arriving from more directions than a coastal or single-engine market allows:
                the quiet satisfaction of capital held where the geography does part of the
                work. That is the genuine case for the city, and it is made by preparation
                rather than prediction.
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
                below publish the dated statistics that sit behind the reading above — city
                and regional economic series, price indices, transaction counts, rental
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
