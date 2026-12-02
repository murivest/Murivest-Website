import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/buy/residential-property';
const PAGE_NAME = 'Residential property for sale in the United Kingdom';

export const metadata: Metadata = {
  title: 'Residential Property for Sale in the UK | Murivest',
  description: 'Guidance for residential buyers in the United Kingdom: purchasing process, tenure, service charges, location selection and the costs beyond the price.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/buy/residential-property' },
  openGraph: {
    title: 'Residential Property for Sale in the UK | Murivest',
    description: 'Guidance for residential buyers in the United Kingdom: purchasing process, tenure, service charges, location selection and the costs beyond the price.',
    url: 'https://murivest.com/united-kingdom/buy/residential-property',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Residential Property for Sale in the UK | Murivest',
    description: 'Guidance for residential buyers in the United Kingdom: purchasing process, tenure, service charges, location selection and the costs beyond the price.',
  },
};

const FAQS = [
  {
    q: 'How long does a residential purchase take?',
    a: 'There is no fixed duration. The timetable depends on whether the property is part of a chain, how quickly searches and surveys return, whether financing is in place and which jurisdiction governs the transaction. What a buyer controls is preparation — instruction of a solicitor early, financing arranged in advance and survey commissioned promptly — and preparation is what removes avoidable delay.',
  },
  {
    q: 'Is buying leasehold a problem?',
    a: 'Not inherently, but it is a contract with obligations that must be read. What matters is the remaining term, the service charge history, any ground rent provisions, the consent regime for alterations and letting, and the financial position of the freeholder or management company. Leasehold law differs across the United Kingdom, so the review is made in the law that governs the specific lease.',
  },
  {
    q: 'What survey should I commission?',
    a: 'The depth of survey should follow the age, construction and condition of the property. Newer, conventional stock may justify a lighter condition-focused report, whilst older buildings, unusual construction or properties needing works warrant a full structural survey. The survey is the buyer\u2019s evidence about condition — commissioning too little of it to save a modest fee is a false economy.',
  },
  {
    q: 'What costs come after the deposit?',
    a: 'Beyond the deposit, budget for transaction tax — SDLT in England and Northern Ireland, LBTT in Scotland, LTT in Wales — plus legal fees, searches, the survey, lender valuation and arrangement charges where financing is used, removals and buildings insurance from exchange. Leasehold properties carry service charges and, in some cases, ground rent thereafter. Figures change over time, so use the official calculators and written quotations.',
  },
];

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', name: 'Murivest Group Ltd', url: SITE_URL, slogan: 'Principal Intelligence in Institutional Real Estate' },
    { '@type': 'WebPage', name: PAGE_NAME, url: `${SITE_URL}${PAGE_PATH}` },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'United Kingdom', item: `${SITE_URL}/united-kingdom` },
      { '@type': 'ListItem', position: 3, name: 'Buy', item: `${SITE_URL}/united-kingdom/buy` },
      { '@type': 'ListItem', position: 4, name: PAGE_NAME, item: `${SITE_URL}${PAGE_PATH}` },
    ] },
    { '@type': 'FAQPage', mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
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
const BTN_PRIMARY = `inline-flex items-center justify-center px-8 py-4 bg-[#0B3D2E] text-[#F8F7F4] text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#8B7355] transition-colors duration-500 shrink-0 ${FOCUS}`;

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

const PROCESS = [
  {
    title: 'Offer',
    body: 'A price and conditions are put to the seller, ordinarily subject to contract and survey. Until contracts are exchanged, either side can usually withdraw, so the negotiation is conducted on the understanding that nothing is certain yet.',
  },
  {
    title: 'Conveyancing',
    body: 'A solicitor or licensed conveyancer reviews the title, raises enquiries with the seller’s side and conducts local, drainage and other searches. This is where leasehold terms, boundaries and rights of way are examined before any commitment is made.',
  },
  {
    title: 'Survey and valuation',
    body: 'Condition evidence is gathered before the buyer is legally committed. A lender’s valuation protects the lender; a survey commissioned by the buyer protects the buyer, and the two are not substitutes.',
  },
  {
    title: 'Exchange',
    body: 'Contracts are exchanged and the deposit is paid, at which point the transaction becomes binding and a completion date is fixed. From exchange, the risk of the property’s condition ordinarily passes to the buyer.',
  },
  {
    title: 'Completion',
    body: 'The balance is transferred, keys are released and the buyer takes possession. Registration of ownership with the relevant land registry follows, completing the legal process.',
  },
];

const BUYER_COSTS = [
  { k: 'Transaction tax', v: 'Named by jurisdiction: England and Northern Ireland apply Stamp Duty Land Tax (SDLT); Scotland applies Land and Buildings Transaction Tax (LBTT); Wales applies Land Transaction Tax (LTT). (source: GOV.UK) Rates and thresholds change over time, so confirm your figure on the official government calculator for the nation in which you are buying.' },
  { k: 'Surveys', v: 'Condition evidence commissioned by the buyer — from a condition-focused report to a full structural survey, chosen by age, construction and intended works.' },
  { k: 'Lease review', v: 'For leasehold property: remaining term, service charge history, ground rent provisions, consent regime and the freeholder’s standing — reviewed by the solicitor before exchange.' },
  { k: 'Legal fees', v: 'Conveyancing and search costs, agreed in writing with the solicitor before instruction so the scope of work is clear to both sides.' },
];

const AVAILABILITY_ROUTES = [
  { title: 'Residential listings', desc: 'Houses, apartments and maisonettes currently marketed for owner-occupation.', href: '/united-kingdom/listings/residential-property' },
  { title: 'Apartments', desc: 'Apartment buying guidance from studios to penthouses.', href: '/united-kingdom/buy/apartments' },
  { title: 'Developments', desc: 'New-build schemes with verified detail published field by field.', href: '/united-kingdom/developments' },
];

const RELATED_ROUTES = [
  { title: 'Apartments', desc: 'Apartment categories, tenure and the second price of shared buildings.', href: '/united-kingdom/buy/apartments' },
  { title: 'New-build apartments', desc: 'Development detail, reservation schedules and off-plan risk.', href: '/united-kingdom/buy/new-build-apartments' },
  { title: 'Locations', desc: 'City and district analysis for grounding a location decision.', href: '/united-kingdom/locations' },
  { title: 'Residential listings', desc: 'Current residential availability across the United Kingdom.', href: '/united-kingdom/listings/residential-property' },
  { title: 'Buying process guide', desc: 'The stages of a purchase in detail, from offer to registration.', href: '/united-kingdom/property-guides/buying-process' },
];

/* ─── MAIN PAGE ───────────────────────────────────────────────── */

export default function ResidentialPropertyPage() {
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
                href="/united-kingdom/buy"
                className="transition-colors duration-300 hover:text-[#C9A87C]"
              >
                Buy
              </Link>
              <span aria-hidden="true" className="h-px w-5 bg-white/25" />
              <span className="text-white/80">Residential property</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>Buy — residential</Eyebrow>
              <h1 className={H1}>Residential property for sale in the United Kingdom</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Residential property for sale in the United Kingdom means houses, apartments and
                maisonettes offered for owner-occupation. This page sets out how a purchase
                proceeds from offer to completion, how tenure and service charges shape the true
                cost of a home, and how to choose a location on evidence rather than impression.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            MANIFESTO — tenure and service charges
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Tenure</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>Tenure and service charges</h2>
            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Freehold, leasehold and commonhold are the three tenure forms a residential
                  buyer will encounter. Freehold conveys the property and its land outright.
                  Leasehold conveys the right to occupy for a term of years, under a lease that
                  sets out the obligations of both tenant and landlord. Commonhold — available
                  under the English and Welsh regime — structures multi-occupied buildings so each
                  unit owner holds freehold title to their unit and manages common parts
                  collectively.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Service charges follow leasehold tenure. They fund the maintenance, insurance
                  and management of the building’s shared parts, and they are set by the lease
                  rather than by goodwill. A disciplined buyer reads three documents before
                  committing: the lease itself, the service charge accounts for recent years and
                  the reserve fund position. A building with a healthy reserve and steady accounts
                  is a materially different proposition from one where charges have risen sharply
                  and works are unfunded.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  Which jurisdiction matters here. Leasehold law in England and Wales differs
                  materially from the Scottish tenure system, and Northern Ireland operates its own
                  registration framework. The same words — freehold, leasehold, service charge —
                  do not always carry identical meaning across the four nations, so tenure
                  questions are answered in the law of the nation where the property stands, not by
                  analogy from elsewhere.
                </p>
                <div className="mt-10 flex flex-wrap gap-4">
                  <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                    Speak to the residential desk
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {[
                    {
                      title: 'Preparation removes delay',
                      desc: 'What a buyer controls is preparation — instruction of a solicitor early, financing arranged in advance and survey commissioned promptly.',
                    },
                    {
                      title: 'Read the lease before committing',
                      desc: 'A disciplined buyer reads three documents before committing: the lease itself, the service charge accounts for recent years and the reserve fund position.',
                    },
                    {
                      title: 'Tenure answered in local law',
                      desc: 'Tenure questions are answered in the law of the nation where the property stands, not by analogy from elsewhere.',
                    },
                  ].map((pr) => (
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
            I — PURCHASING RESIDENTIAL PROPERTY
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Process</Eyebrow>
              <h2 className={H2}>Purchasing residential property</h2>
              <p className={`${BODY} mt-6`}>
                A residential purchase proceeds through recognisable stages, and understanding them
                removes much of the anxiety that surrounds the process. The legal effect of each
                stage differs between the jurisdictions of the United Kingdom — in some, an
                accepted offer becomes binding sooner than in others — so the sequence below
                describes the general flow, and your solicitor confirms the position for the
                property you are buying.
              </p>
            </div>

            <div className="mt-14">
              {PROCESS.map((s, i) => (
                <IndexRow
                  key={s.title}
                  n={i + 1}
                  title={s.title}
                  desc={s.body}
                  last={i === PROCESS.length - 1}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            II — PROPERTY CONFIGURATIONS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Stock</Eyebrow>
              <h2 className={H2}>Property configurations</h2>
              <p className={`${BODY} mt-6`}>
                The United Kingdom’s residential stock is unusually varied, and each configuration
                implies a different pattern of cost and maintenance. Terraced houses share walls
                with neighbours, which concentrates heat but also makes party structures and
                neighbour works a consideration. Semi-detached houses pair one shared wall with
                gardens at front and rear, the most common compromise between space and cost in
                much of England and Wales.
              </p>
              <p className={`${BODY} mt-6`}>
                Detached houses stand alone, carrying the full envelope of the building — roof,
                four elevations and all external maintenance — within one ownership. Bungalows,
                single-storey by definition, suit buyers planning longer-term occupancy without
                stairs, and they trade in thinner markets than family houses. Apartments and
                maisonettes divide buildings between multiple owners, which brings shared
                structures, shared costs and, almost always, leasehold tenure with its service
                charges and management arrangements.
              </p>
              <p className={`${BODY} mt-6`}>
                Configuration is not only about space; it is about who bears which cost. A house
                buyer inherits the whole building’s upkeep and plans for it; an apartment buyer
                shares the structure’s upkeep through a service charge and inherits the lease
                instead. Neither is better on its own merits — the discipline is to price the
                obligations that come with the format before deciding which format suits.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            III — NEW DEVELOPMENTS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>New stock</Eyebrow>
              <h2 className={H2}>New developments</h2>
              <p className={`${BODY} mt-6`}>
                New-build stock reaches the market through developments — schemes with a named
                location, an apartment or house mix and a construction programme. A development
                page is only as useful as the data behind it, so Murivest publishes development
                information on a strict basis: only verified data is published per development,
                field by field. Where a completion date has been verified, it appears; where it has
                not, the page says so rather than implying a figure.
              </p>
              <p className={`${BODY} mt-6`}>
                For a residential buyer, the practical differences of buying new are specification,
                warranties and early maintenance relief on one side, and tenure, service charge
                structure and the premium often attached to newness on the other. None of these is
                good or bad in itself; each belongs in the comparison against equivalent older
                stock nearby.
              </p>
              <p className={`${BODY} mt-6`}>
                The dedicated{' '}
                <Link href="/united-kingdom/buy/new-build-apartments" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                  new-build apartments
                </Link>{' '}
                page describes what a development page contains, how reservation and payment
                schedules work and the specific risks of buying before a building exists. The full
                development list is on the{' '}
                <Link href="/united-kingdom/developments" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                  developments
                </Link>{' '}
                page, with construction status shown only where it has been verified.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IV — CHOOSING A LOCATION
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Location</Eyebrow>
              <h2 className={H2}>Choosing a location</h2>
              <p className={`${BODY} mt-6`}>
                The wrong neighbourhood is the most expensive mistake in residential property,
                precisely because it cannot be refunded. Location analysis starts with the daily
                geography of the household: how long the journey to work or school actually takes
                at the times it will be made, where the nearest food shops and medical services
                are, and what the street itself is like at rush hour and at night. A viewing at
                noon on a Saturday answers fewer questions than two visits on a working Tuesday.
              </p>
              <p className={`${BODY} mt-6`}>
                Neighbourhood economics come next — the employment base within commuting reach, the
                trend in local amenities, and the balance of owner-occupied and rented stock that
                shapes how streets are maintained. Transport access deserves to be tested rather
                than assumed: the distance to the station on the map and the time of the journey in
                practice are different facts, and the second is the one that matters.
              </p>
              <p className={`${BODY} mt-6`}>
                Underneath the analysis sits the aspiration most homebuyers are really pursuing:
                security for a family over years, in a place that will still fit the household’s
                life as children grow, jobs change and routines settle. A location chosen for that
                trajectory, with room to adapt rather than a perfect fit for this year alone, is
                the one most likely to reward the decision a decade later. Murivest’s{' '}
                <Link href="/united-kingdom/locations" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                  location pages
                </Link>{' '}
                provide the analytical starting point for that assessment.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            PRINCIPLE BAND
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-20 lg:py-28`}>
            <p className={`${SEASONS} max-w-3xl text-2xl italic leading-[1.35] text-[#2C2C2C] md:text-3xl`}>
              The purchase price is the first cost of a home, not the last.
            </p>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            V — BUYER CONSIDERATIONS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Costs</Eyebrow>
              <h2 className={H2}>Buyer considerations</h2>
              <p className={`${BODY} mt-6`}>
                Four cost and evidence categories sit beyond the price itself. They are set out
                below so that a budget can be built around the whole transaction rather than the
                deposit alone.
              </p>
            </div>

            <KVTable className="mt-14" rows={BUYER_COSTS} />

            <div className={`${BODY} mt-14 max-w-2xl space-y-6`}>
              <p>
                Two further items complete a realistic budget: removals, and buildings insurance
                arranged from exchange, when responsibility for the property’s condition passes to
                the buyer. None of these figures is stated here because all of them are
                market-dependent; the discipline is to obtain written quotations early rather than
                discovering costs in the final week.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VI — AVAILABLE PROPERTIES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Availability</Eyebrow>
              <h2 className={H2}>Available properties</h2>
              <p className={`${BODY} mt-6`}>
                Residential availability is published on the listings pages rather than summarised
                here, so that every home carries its own record — tenure, configuration, price
                where supplied and supporting detail — and nothing on this page risks drifting out
                of date. Use the links below to see what is live today, and revisit as stock
                changes.
              </p>
            </div>

            <div className="mt-14">
              {AVAILABILITY_ROUTES.map((r, i) => (
                <IndexRow
                  key={r.href}
                  n={i + 1}
                  title={r.title}
                  desc={r.desc}
                  href={r.href}
                  last={i === AVAILABILITY_ROUTES.length - 1}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VII — RISKS AND CONSIDERATIONS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Candour</Eyebrow>
              <h2 className={H2}>Risks and considerations</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">Chain delay.</strong> Most
                residential purchases sit in chains, where several transactions depend on each
                other and any link can stall the whole sequence. Chains collapse as well as slip,
                and the cost of a collapse — wasted fees, expired rate offers, a withdrawn sale —
                lands on the buyer. Preparation, realistic timetables and a willingness to trade
                some price certainty for progress are the practical mitigations.
              </p>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">Defect discovery.</strong>{' '}
                Condition risk passes to the buyer at exchange in most transactions. Defects found
                before exchange are negotiation; defects found after exchange are the buyer’s
                expense. The survey, the drainage search and a walk of the property with attention
                to rooflines, damp and drainage are the ordinary defences, and they are inexpensive
                relative to what they protect.
              </p>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">Service charge escalation.</strong>{' '}
                A leasehold buyer inherits a recurring charge set by the lease and the building’s
                management. Charges can rise when major works arrive or reserves are thin, and the
                buyer of today funds the decisions of the management of tomorrow. Reading the
                accounts and reserve position before committing is the only reliable protection.
              </p>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">Neighbourhood change.</strong> The
                street, high street and employer base around a home evolve over the holding period,
                not always in the direction assumed at purchase. Nobody can forecast a neighbourhood
                with certainty, which is exactly why the location analysis should rest on current
                evidence and the household’s own tolerance for change rather than on promises about
                the future.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VIII — FAQ (details/summary)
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
                  <details key={faq.q} className="group border-b border-[#E5E2DC] py-6 first:border-t">
                    <summary
                      className={`flex list-none cursor-pointer items-start justify-between gap-4 [&::-webkit-details-marker]:hidden ${FOCUS}`}
                    >
                      <span
                        className={`${SEASONS} text-[17px] leading-snug text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8B7355] md:text-[18px]`}
                      >
                        {faq.q}
                      </span>
                      <span
                        aria-hidden="true"
                        className="mt-0.5 text-lg font-light leading-none text-[#8B7355] transition-transform duration-300 group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <p className="tnr mt-4 max-w-2xl text-[14px] leading-[1.85] text-[#5A5A5A]">
                      {faq.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IX — RELATED PAGES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Related</Eyebrow>
              <h2 className={H2}>Related pages</h2>
            </div>

            <div className="mt-16">
              {RELATED_ROUTES.map((r, i) => (
                <IndexRow
                  key={r.href}
                  n={i + 1}
                  title={r.title}
                  desc={r.desc}
                  href={r.href}
                  last={i === RELATED_ROUTES.length - 1}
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
