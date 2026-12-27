import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/buy/buy-to-let';
const PAGE_NAME = 'Buy-to-let property in the United Kingdom';

export const metadata: Metadata = {
  title: 'Buy-to-Let Property in the UK | UK Buy-to-Let Investment | Murivest',
  description: 'Buy-to-let property in the United Kingdom examined honestly: rental demand, gross and net yield discipline, ownership costs, regulation and the risks investors carry.',
  keywords: [
    'buy-to-let property UK',
    'UK buy-to-let investment',
    'buy-to-let apartment UK',
    'UK apartment investment',
    'UK rental yields',
    'UK landlord regulations',
    'UK property ownership costs',
    'best UK cities for buy-to-let',
  ],
  alternates: { canonical: 'https://murivest.com/united-kingdom/buy/buy-to-let' },
  openGraph: {
    title: 'Buy-to-Let Property in the UK | Murivest',
    description: 'Buy-to-let property in the United Kingdom examined honestly: rental demand, gross and net yield discipline, ownership costs, regulation and the risks investors carry.',
    url: 'https://murivest.com/united-kingdom/buy/buy-to-let',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Buy-to-Let Property in the UK | Murivest',
    description: 'Buy-to-let property in the United Kingdom examined honestly: rental demand, gross and net yield discipline, ownership costs, regulation and the risks investors carry.',
  },
};

const FAQS = [
  {
    q: 'What is the difference between estimated and contracted rental income?',
    a: 'Contracted rental income is the rent a tenant is legally obliged to pay under an existing tenancy or lease. Estimated rental income is a projection of what the property could achieve once let, based on evidence such as comparable lettings. A purchase decision should be underwritten on the stronger evidence, and an estimate should never be treated as income the owner is entitled to receive.',
  },
  {
    q: 'Why must gross yield and net yield be considered separately?',
    a: 'Gross yield is annual rent divided by purchase price, and it ignores every cost of ownership. Net yield deducts the recurring costs — service charges, ground rent where it applies, management, maintenance, voids and compliance — before the same division. The two figures can differ materially for the same asset, and a decision made on the gross figure alone will usually disappoint.',
  },
  {
    q: 'Which landlord rules apply to a buy-to-let property?',
    a: 'Landlord obligations depend on where the property stands. In England, the new tenancy regime under the Renters\u2019 Rights Act took effect on 1 May 2026 (source: House of Commons Library), and the government\u2019s published EPC policy sets an October 2030 compliance deadline for the higher private-rental standard, subject to exemptions and applicable provisions (source: GOV.UK). Scotland, Wales and Northern Ireland operate their own tenancy and housing regimes, so no English rule should be assumed to apply across the whole of the United Kingdom.',
  },
  {
    q: 'How should void periods be treated in an investment assessment?',
    a: 'A void is the period a unit stands unlet between tenancies, and it is a certainty rather than an exception over a holding period. Sensible assessments carry a void and re-letting allowance, include the ongoing costs that continue during a void, and test what happens to cash cover if the void runs longer than expected. A model without a void assumption is a forecast of the best year, not the average one.',
  },
  {
    q: 'Does Murivest advise on buy-to-let mortgages or tax?',
    a: 'No. Murivest Group Ltd provides commercial real estate services — brokerage, property and asset management, and investment property services — and does not provide regulated financial advice. Financing, lending and tax questions should be taken to a regulated mortgage adviser and a qualified tax professional, who can consider the investor\u2019s own circumstances and the jurisdiction of the asset.',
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

const YIELD_DISCIPLINE = [
  { k: 'Gross yield', v: 'Annual rent ÷ purchase price. Ignores ownership costs. Useful only as a first screen.' },
  { k: 'Net yield', v: 'Annual rent less service charge, ground rent, management, maintenance, compliance and voids ÷ purchase price. The decision figure.' },
  { k: 'Void allowance', v: 'A provision for unlet periods and re-letting time. Ongoing costs continue during a void, so the allowance covers both.' },
  { k: 'Cash cover', v: 'The margin between rental income and financing cost. Thin cover converts small shocks into large problems.' },
];

const SOURCES = [
  'Renters’ Rights Act tenancy regime, effective 1 May 2026 in England — source: House of Commons Library.',
  'EPC compliance deadline of October 2030 for the higher private-rental standard, subject to exemptions — source: GOV.UK.',
];

const RELATED_ROUTES = [
  { title: 'Buy-to-let investment analysis', desc: 'The investor’s examination of demand, income structure and downside.', href: '/united-kingdom/invest/buy-to-let' },
  { title: 'Rental yield guide and calculator', desc: 'Work gross and net yields on your own inputs, with assumptions shown.', href: '/united-kingdom/property-guides/rental-yields' },
  { title: 'Residential investment', desc: 'The wider residential investment proposition beyond single units.', href: '/united-kingdom/invest/residential-investment' },
  { title: 'Ownership costs guide', desc: 'The recurring and episodic costs of holding UK property.', href: '/united-kingdom/property-guides/property-ownership-costs' },
  { title: 'Research', desc: 'Dated, sourced market analysis for investors who underwrite before they buy.', href: '/united-kingdom/research' },
  { title: 'Register interest', desc: 'The confidential route into qualified opportunities and research access.', href: '/united-kingdom/register-interest' },
  { title: 'UK apartment investment guide 2027', desc: 'How to compare UK apartment yields, ownership costs and city selection.', href: '/united-kingdom/research/uk-apartment-investment-guide-2027' },
];

/* ─── MAIN PAGE ───────────────────────────────────────────────── */

export default function BuyToLetPage() {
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
              <span className="text-white/80">Buy-to-let</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>Acquisition — Residential Investment</Eyebrow>
              <h1 className={H1}>Buy-to-let property in the United Kingdom</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Buy-to-let property in the United Kingdom is residential real estate acquired for
                rental income and long-term capital performance rather than occupation. This page
                sets out how a disciplined investor examines demand, income, costs, regulation and
                risk before committing capital — and which figures must be shown together before any
                decision is made.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            MANIFESTO — what buy-to-let actually is
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Understanding the subject</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>What buy-to-let actually is</h2>
            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Buy-to-let is the purchase of residential property to be let to tenants, so that
                  the investment is judged on the income it produces, the costs it consumes and the
                  capital it preserves or grows over the holding period. The investor is not buying
                  a building so much as a stream of tenancy income attached to a building, and the
                  quality of that stream — demand, durability, cost drag and regulatory exposure —
                  is the substance of the decision.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  The aspiration behind most buy-to-let allocations is straightforward and worth
                  naming. Recurring income reduces dependence on a single salary, currency or
                  market; a well-chosen property in a rented-out city can support the next
                  generation as readily as it serves the current one. Those outcomes are achievable,
                  but only where the assessment is honest about what the income must pass through
                  before it reaches the owner.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  That is why this page is organised around the questions an investor is already
                  carrying: whether demand will hold, what the realistic return is once every cost
                  is counted, which rules will shape the tenancy, and what could go wrong. Each is
                  answered in turn, and the figures that matter are always shown side by side.
                </p>
                <div className="mt-10 flex flex-wrap gap-4">
                  <Link href="/united-kingdom/register-interest" className={BTN_ON_DARK}>
                    Register investment interest
                  </Link>
                  <Link href="/united-kingdom/invest/buy-to-let" className={BTN_GHOST_DARK}>
                    Investment analysis
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {[
                    {
                      title: 'Underwrite the stronger evidence',
                      desc: 'A purchase decision should be underwritten on the stronger evidence, and an estimate should never be treated as income the owner is entitled to receive.',
                    },
                    {
                      title: 'Both yields, always together',
                      desc: 'The two figures are always shown together and every assumption is visible.',
                    },
                    {
                      title: 'Not regulated advice',
                      desc: 'Murivest Group Ltd does not provide regulated financial advice. Financing, lending and tax questions should be taken to a regulated mortgage adviser and a qualified tax professional.',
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
            I — RENTAL DEMAND
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Demand</Eyebrow>
              <h2 className={H2}>Rental demand and how to read it</h2>
              <p className={`${BODY} mt-6`}>
                Rental demand is the foundation of every buy-to-let decision, and it is always
                local. The evidence that matters sits close to the asset: the employment centres
                within commuting reach, the transport connections tenants actually use, the
                competing supply of similar units, the tenant demographics of the district, and the
                length and stability of typical tenancies in the area. A strong city with a weak
                street is still a weak street.
              </p>
              <p className={`${BODY} mt-6`}>
                Demand should be examined as a tenancy proposition rather than a sentiment. What
                household types does the unit suit, and are those households growing or shrinking in
                the district? What would compete with the unit at the same rent, and how does its
                specification, energy performance and management compare? How quickly have
                comparable units re-let after a vacancy, and on what evidence is that known?
              </p>
              <p className={`${BODY} mt-6`}>
                Murivest Group Ltd examines demand through its managed research and market
                intelligence rather than through headline claims. Where a specific location is under
                consideration, the relevant location page and the research library carry the
                analysis; investors evaluating several districts should compare them on the same
                evidence before shortlisting property.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            II — TARGET RENTAL INCOME
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Income</Eyebrow>
              <h2 className={H2}>Target rental income — estimated and contracted</h2>
              <p className={`${BODY} mt-6`}>
                Two kinds of rental income figure exist, and they are not interchangeable.{' '}
                <strong className="font-semibold text-[#2C2C2C]">Contracted rental income</strong>{' '}
                is the rent a tenant is legally obliged to pay under an existing tenancy: it is
                documentary, dated and enforceable.{' '}
                <strong className="font-semibold text-[#2C2C2C]">Estimated rental income</strong> is
                a projection of what the property could achieve once let, built from comparable
                lettings and market evidence: it is an opinion, however well supported, and not an
                entitlement.
              </p>
              <p className={`${BODY} mt-6`}>
                The distinction matters most at acquisition. A unit sold with tenants in place
                carries contracted income that can be verified against the tenancy agreement; a
                vacant unit or a new-build unit carries only an estimate, however authoritative its
                source. Sensible investors underwrite the estimate conservatively, test it against
                their own evidence, and treat the gap between estimate and first achieved rent as a
                risk to be priced rather than assumed away.
              </p>
              <p className={`${BODY} mt-6`}>
                Where Murivest presents rental figures on a property record, they are labelled as
                estimates, shown with their source and date where one exists, and accompanied by the
                developer’s or owner’s own disclaimer where one is supplied. No rental figure on this
                site is a promise of performance, and none should be modelled as though it were
                contracted.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            III — GROSS YIELD AND NET YIELD
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Yield discipline</Eyebrow>
              <h2 className={H2}>Gross yield and net yield, side by side</h2>
              <p className={`${BODY} mt-6`}>
                Gross yield is the simplest calculation in residential investment: annual rent
                divided by purchase price. It is also the least informative, because it ignores
                every recurring cost of ownership. Net yield applies those costs first — service
                charges, ground rent where it applies, management fees, maintenance, compliance and
                a void allowance — and only then divides the remaining income by price. The gap
                between the two is where buy-to-let decisions are actually made.
              </p>
              <p className={`${BODY} mt-6`}>
                The discipline Murivest applies, and asks of every investor, is that the two figures
                are always shown together and that every assumption is visible. A gross yield
                presented on its own is an announcement rather than an analysis; the same figure with
                the cost stack itemised beneath it becomes a decision-grade number. Where a property
                record shows a yield, the assumptions behind it should be reviewed before the figure
                is used.
              </p>
              <p className={`${BODY} mt-6`}>
                Investors who want to test their own inputs can use the rental yield calculator in
                the property guides, which shows gross and net results side by side with every
                assumption itemised. Views on price and yield expressed anywhere on this site are not
                formal valuations and must not be relied upon as such.
              </p>
            </div>

            <KVTable className="mt-14" rows={YIELD_DISCIPLINE} />
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IV — OWNERSHIP COSTS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Ownership costs</Eyebrow>
              <h2 className={H2}>Service charges, management and voids</h2>
              <p className={`${BODY} mt-6`}>
                The recurring costs of apartment ownership deserve as much scrutiny as the rent.
                Service charges fund the maintenance, insurance and management of a building’s
                common parts, and they recur for as long as the property is held; their trajectory
                matters more than their current level. Ground rent applies to some leasehold titles
                under the terms of the lease, and leasehold practice differs across England, Wales,
                Scotland and Northern Ireland, so the lease itself is the evidence that counts.
              </p>
              <p className={`${BODY} mt-6`}>
                Management fees compensate a letting and management agent for finding tenants,
                collecting rent and handling compliance and repairs; self-managing investors take on
                the work in exchange for saving the fee, and should cost their own time honestly.
                Maintenance never disappears in new-build stock — it changes shape, from component
                repairs to reserve fund contributions — and it should be provisioned rather than
                discovered.
              </p>
              <p className={`${BODY} mt-6`}>
                Voids complete the cost picture. Every unit is empty between tenancies, and during a
                void the mortgage, service charge and insurance continue while the rent does not. A
                buy-to-let assessment without a void assumption is a record of the best year, not the
                average one, and the financing should be able to carry the property through an unlet
                period without distress.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            V — FINANCING CONSIDERATIONS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Financing</Eyebrow>
              <h2 className={H2}>Financing considerations</h2>
              <p className={`${BODY} mt-6`}>
                Most buy-to-let acquisitions are financed, and the structure of that finance shapes
                the investment as much as the property does. Lenders assess rental cover as well as
                personal affordability, and their criteria change over time; a purchase that is
                financeable on day one must remain supportable when the facility is refinanced.
                Interest rate movements alter cash flow directly, and rate exposure should be
                stress-tested rather than assumed static.
              </p>
              <p className={`${BODY} mt-6`}>
                This site does not quote lending terms, and no figure here is a financing indication.
                Product selection, eligibility and tax treatment of interest are matters for a
                regulated mortgage adviser and a qualified tax professional. What an investor can
                reasonably expect from Murivest is clarity on the property: the tenure, the charge
                structure and the income evidence that a lender will ask about.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VI — LANDLORD OBLIGATIONS AND REGULATORY CHANGE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Regulation</Eyebrow>
              <h2 className={H2}>Landlord obligations and regulatory change</h2>
              <p className={`${BODY} mt-6`}>
                Buy-to-let operates inside a regulatory perimeter that differs in each part of the
                United Kingdom, and a responsible assessment identifies the regime that actually
                applies to the asset. Tenancy formation, deposit handling, safety obligations,
                energy performance standards and possession grounds are all governed by rules that
                have changed materially in recent years and continue to change.
              </p>
              <p className={`${BODY} mt-6`}>
                Two dated reference points illustrate the direction of travel in England: the new
                tenancy regime under the Renters’ Rights Act took effect on 1 May 2026 (source:
                House of Commons Library), and the government’s published EPC policy sets an October
                2030 compliance deadline for the higher private-rental standard, subject to
                exemptions and applicable provisions (source: GOV.UK). Investors should treat both
                as context for their own due diligence rather than as a complete statement of the
                law.
              </p>
              <p className={`${BODY} mt-6`}>
                The practical discipline is to read the regime where the property stands, to budget
                for compliance as a recurring cost rather than a one-off, and to review obligations
                before exchange rather than after. Scotland, Wales and Northern Ireland operate
                their own housing and tenancy rules; no English requirement should be projected onto
                an asset in another jurisdiction.
              </p>
              <ul className="tnr mt-10 max-w-2xl space-y-3 text-[13px] leading-[1.9] text-[#5A5A5A]">
                {SOURCES.map((item) => (
                  <li key={item} className="flex gap-4">
                    <span className="mt-[0.85em] h-[1px] w-6 shrink-0 bg-[#C9A87C]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VII — TAXATION CONSIDERATIONS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Tax</Eyebrow>
              <h2 className={H2}>Taxation considerations</h2>
              <p className={`${BODY} mt-6`}>
                Rental profit, the purchase itself and eventual disposal each carry tax consequences
                that depend on the investor’s own circumstances, the structure of ownership and the
                jurisdiction of the asset. Transaction taxes differ across the United Kingdom —
                Stamp Duty Land Tax applies in England and Northern Ireland, Land and Buildings
                Transaction Tax in Scotland and Land Transaction Tax in Wales — and reliefs,
                surcharges and thresholds change over time.
              </p>
              <p className={`${BODY} mt-6`}>
                This page states no rates, thresholds or allowances, because figures that date
                quickly are a disservice to a decision of this size. Investors should take their own
                advice from a qualified tax professional on income tax, transaction tax, any
                surcharge applicable to their position, and the treatment of finance costs. The role
                of this page is to make sure tax enters the assessment early, not to answer tax
                questions itself.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VIII — WHAT CAN GO WRONG
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Risks and considerations</Eyebrow>
              <h2 className={H2}>What can go wrong</h2>
              <p className={`${BODY} mt-6`}>
                Buy-to-let is a levered, regulated, illiquid investment, and its principal risks
                deserve stating plainly before any property is shortlisted. None of them is exotic;
                each is ordinary, and each is manageable where it is priced in advance.
              </p>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">Void and demand risk.</strong>{' '}
                Income stops between tenancies, and demand can soften in a district faster than a
                hold period allows for. The mitigation is local evidence, conservative estimates and
                financing that carries unlet periods.
              </p>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">Cost and compliance drag.</strong>{' '}
                Service charges, works, management and regulation consume income, and compliance
                obligations recur. The mitigation is an itemised cost stack and a review of the
                lease and building accounts before exchange.
              </p>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">Regulatory change.</strong> Tenancy
                and standards rules evolve in every jurisdiction, and changes can alter both
                operations and value. The mitigation is budgeting for compliance and monitoring the
                regime where the asset stands.
              </p>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">Interest rate and financing risk.</strong>{' '}
                Rate movements and refinancing terms alter cash flow directly. The mitigation is
                stress-tested cover and honest margin rather than maximum leverage.
              </p>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">Concentration and liquidity.</strong>{' '}
                A single unit in a single building concentrates exposure, and residential sales take
                time. The mitigation is position sizing and a resale view formed at purchase.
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
              Gross yield is an announcement. Net yield, with every assumption visible, is an
              analysis.
            </p>
            <p className="mt-6 text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]">
              Murivest Group Ltd — investment discipline
            </p>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IX — FAQ (details/summary)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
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
            X — RELATED PAGES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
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
