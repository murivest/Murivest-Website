import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/invest/buy-to-let';
const PAGE_NAME = 'Buy-to-Let Investment';

export const metadata: Metadata = {
  title: 'Buy-to-Let Investment | Murivest United Kingdom',
  description: 'Buy-to-let investment as a discipline: income and yield reading, regulation, financing structure and the risks investors carry, by Murivest Group Ltd.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/invest/buy-to-let' },
  openGraph: {
    title: 'Buy-to-Let Investment | Murivest United Kingdom',
    description: 'Buy-to-let investment as a discipline: income and yield reading, regulation, financing structure and the risks investors carry, by Murivest Group Ltd.',
    url: 'https://murivest.com/united-kingdom/invest/buy-to-let',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Buy-to-Let Investment | Murivest United Kingdom',
    description: 'Buy-to-let investment as a discipline: income and yield reading, regulation, financing structure and the risks investors carry, by Murivest Group Ltd.',
  },
};

const FAQS = [
  {
    q: 'What does buy-to-let investment involve?',
    a: 'It involves acquiring residential property to let and treating the holding as a business: the income is read against the full cost of ownership, the tenure and the regulation are read before the price, the financing is matched to the asset, and the exit is considered at entry. The discipline is continuous rather than a single decision — reserves, compliance and the state of the lettings are reviewed across the whole ownership period, not only at purchase.',
  },
  {
    q: 'How should yields be read on a buy-to-let asset?',
    a: 'Gross yield and net yield are kept separate and always shown with their assumptions. Gross yield is rent divided by price before the costs of ownership; net yield applies those costs first and only then divides. A target rent attached to a vacant or newly built unit is an estimate, never a contracted rent, and no yield on this page is a promise of performance — the assumptions behind any figure matter more than the figure itself.',
  },
  {
    q: 'What does the current regulatory frame mean for landlords?',
    a: 'Letting regulation differs across the United Kingdom, and the regime that applies is the one where the property stands. In England, the new tenancy regime under the Renters\u2019 Rights Act took effect on 1 May 2026 (source: House of Commons Library), and the government\u2019s published EPC policy sets an October 2030 compliance deadline for the higher private-rental standard, subject to exemptions and applicable provisions (source: GOV.UK). Both are context for due diligence rather than a complete statement of the law, and compliance is budgeted as a recurring cost of ownership.',
  },
  {
    q: 'How does an engagement with Murivest Group Ltd begin?',
    a: 'It begins with a stated requirement — location, format, budget, income objective and holding period — set out through the acquisition mandate. Murivest Group Ltd works the requirement against its dataset and the market, including discreet introductions where an owner authorises them, and completes KYC and AML verification before an engagement proceeds. Engagements are mandate-only: the firm does not pool capital and does not provide regulated financial advice.',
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
      { '@type': 'ListItem', position: 3, name: 'Invest', item: `${SITE_URL}/united-kingdom/invest` },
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
    title: 'Contractual income',
    desc: 'The income is contractual: a tenancy obliges a payment, which is a different foundation from a hope of appreciation.',
  },
  {
    title: 'Targets are hypotheses',
    desc: 'A target rent is an opinion of achievable rent from comparable evidence. A hypothesis for underwriting, never presented as contracted income.',
  },
  {
    title: 'Mandate-only',
    desc: 'The firm does not pool capital, does not operate collective investment schemes and does not provide regulated financial advice.',
  },
];

const YIELD_ROWS = [
  { k: 'Gross yield', v: 'Annual rent divided by price, before the costs of ownership. A first screen, not a decision figure.' },
  { k: 'Net yield', v: 'Annual rent less service charge, ground rent where it applies, management, maintenance, compliance and voids, divided by price. The decision figure, with assumptions attached.' },
  { k: 'Contracted rent', v: 'The rent an existing tenancy obliges. Documentary, dated and verifiable against the agreement.' },
  { k: 'Target rent', v: 'An opinion of achievable rent from comparable evidence. A hypothesis for underwriting, never presented as contracted income.' },
  { k: 'Assumptions', v: 'Purchaser costs, void allowance, works, management and financing. Visible, or the figure is not usable.' },
  { k: 'Void allowance', v: 'A provision for unlet periods and re-letting time, held alongside the costs that continue to run during a void.' },
];

const SOURCES = [
  'New tenancy regime under the Renters’ Rights Act, effective 1 May 2026 in England — source: House of Commons Library.',
  'EPC compliance deadline of October 2030 for the higher private-rental standard, subject to exemptions and applicable provisions — source: GOV.UK.',
];

const RELATED: { title: string; desc: string; href: string }[] = [
  {
    title: 'Invest',
    desc: 'The invest hub: how Murivest Group Ltd works with investors across the United Kingdom.',
    href: '/united-kingdom/invest',
  },
  {
    title: 'Investment analysis',
    desc: 'The method behind an acquisition: income, asset, location and exit readings.',
    href: '/united-kingdom/invest/investment-analysis',
  },
  {
    title: 'Investment strategy',
    desc: 'Objectives, allocation and holding discipline ahead of any single acquisition.',
    href: '/united-kingdom/invest/strategy',
  },
  {
    title: 'Buy-to-let — the buying route',
    desc: 'The browsing counterpart for a buyer choosing a first holding to let.',
    href: '/united-kingdom/buy/buy-to-let',
  },
  {
    title: 'Residential listings',
    desc: 'Residential property currently published from the managed dataset.',
    href: '/united-kingdom/listings/residential-property',
  },
  {
    title: 'Rental yield guide',
    desc: 'Work gross and net yields on your own inputs, with every assumption shown.',
    href: '/united-kingdom/property-guides/rental-yields',
  },
  {
    title: 'Contact',
    desc: 'The desk route for requirements, enquiries and engagement.',
    href: '/united-kingdom/contact',
  },
];

export default function BuyToLetInvestmentPage() {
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
                href="/united-kingdom/invest"
                className="transition-colors duration-300 hover:text-[#C9A87C]"
              >
                Invest
              </Link>
              <span aria-hidden="true" className="h-px w-5 bg-white/25" />
              <span className="text-white/80">Buy-to-let investment</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>Invest — residential income</Eyebrow>
              <h1 className={H1}>Buy-to-let investment</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Buy-to-let investment is the acquisition of residential property to let, held for the income tenancies produce and for the capital that stands behind them. This page treats the class as a discipline rather than a product: how the income and the costs are read, how the regulatory frame is applied, how financing is matched to the asset, and what could go wrong — as Murivest Group Ltd works it for mandate clients.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link href="/united-kingdom/acquisition-mandate" className={BTN_ON_DARK}>
                  Discuss an acquisition mandate
                </Link>
                <Link href="/united-kingdom/buy/buy-to-let" className={BTN_GHOST_DARK}>
                  The homebuyer route
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            THE SUBJECT (manifesto)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>The subject</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>
              A target rent is a hypothesis. A contracted rent is a fact. The discipline
              of this class is <em className="italic text-[#C9A87C]">keeping the two apart</em>.
            </h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#F8F7F4] md:text-2xl`}>
                  What buy-to-let is
                </h3>
                <p className="tnr mt-6 text-[14px] leading-[1.95] text-white/75">
                  Buy-to-let is the acquisition of residential property held to let to tenants, judged not as a home but as an income-producing asset. Rent arrives under tenancy agreements; costs recur whether or not the property is let; and the capital behind the income is held across years rather than months. The investor is buying a stream of tenancy income attached to a building, and the quality of that stream — the demand beneath it, its durability, the costs that run against it and the regulation that governs it — is the substance of the decision.
                </p>
                <p className="tnr mt-6 text-[14px] leading-[1.95] text-white/75">
                  The class earns its place in a considered portfolio through two qualities that are real but conditional. The income is contractual: a tenancy obliges a payment, which is a different foundation from a hope of appreciation. The asset is physical and durable: a building cannot be diluted or de-listed. Both qualities hold only where the lettings hold and where the fabric and the title are sound, and neither is verified by sentiment — each is verified in the documents, the accounts and the district evidence.
                </p>
                <p className="tnr mt-6 text-[14px] leading-[1.95] text-white/75">
                  This page is written for the investor applying discipline to the class: the reader who intends to underwrite the income, cost the ownership completely, read the regulation that will govern the tenancies and match the financing before committing. The browsing counterpart — written for a buyer choosing a first holding rather than applying portfolio discipline — sits on the{' '}
                  <Link href="/united-kingdom/buy/buy-to-let" className={LINK_DARK}>buying route</Link>{' '}
                  linked above.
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
            THE ASPIRATION AND THE DISCIPLINE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Aspiration</Eyebrow>
              <h2 className={H2}>The aspiration and the discipline</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  The aspiration behind most buy-to-let allocations deserves to be named plainly. A rented holding produces an income that does not depend on the owner’s own labour; a financed holding repays debt as tenants pay rent, so that over the years the balance shifts from the lender to the owner; and a holding kept long enough hands on an asset that others’ occupation has paid for. Recurring income, declining debt and long-horizon wealth are bound together in that sequence, and the ambition behind it — financial independence, family security, an inheritance that arrives unencumbered — is a serious one.
                </p>
                <p>
                  The discipline that protects the aspiration is unglamorous, and it is the difference between the investors who keep their holdings and those who discover they bought something else. It underwrites the rent conservatively and costs the ownership completely before the offer; it holds reserves for voids and works, so that a gap between tenancies is an expense rather than a crisis; it reads the lease, the building accounts and the compliance file before exchange; and it matches financing to the asset and the hold, rather than to the terms available in a particular week.
                </p>
                <p>
                  Murivest Group Ltd’s engagement with the class begins from that discipline. The firm does not present yield as a selling point; it works on acquisitions by mandate, and the sections below set out what is read, what is stated and which questions belong to other professionals.
                </p>
                <p>
                  The discipline is also a rhythm rather than a formality. A holding is let, maintained, complied with and reviewed across a cycle that repeats for as long as it is owned; the investor who operates it well keeps that rhythm in view, and the investor who delegates it to managers still owns its outcomes. Either way the aspiration is served by administration done properly — the least glamorous and most decisive part of the class.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            HOW THE NUMBERS ARE READ
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>The numbers</Eyebrow>
              <h2 className={H2}>How the numbers are read</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Two yield readings exist for the same asset, and they answer different questions. Gross yield — rent against price before the costs of ownership — is a first screen, useful for comparing assets of broadly similar cost structure and for little else. Net yield applies the recurring costs first — service charges, ground rent where it applies, management, maintenance, compliance and an allowance for voids — and only then divides the remainder by price. The gap between the two is where buy-to-let decisions are actually made, which is why the two figures are always shown separately and never averaged into one another.
                </p>
                <p>
                  The same separation applies to rent. A contracted rent is the rent an existing tenancy obliges: documentary, dated and verifiable against the agreement. A target rent is an opinion of what a unit could achieve once let, built from comparable evidence: however well supported, it is a hypothesis rather than an entitlement. A vacant unit and a newly built unit carry only targets, and the gap between the target and the first rent actually achieved is a risk to be priced, not a rounding error to be assumed away.
                </p>
                <p>
                  Assumptions give the figures their meaning, so they travel with them: the purchaser’s costs, the void allowance, the works the fabric will need, the management arrangement and the financing where there is one. No figures are quoted on this page deliberately — the arithmetic belongs to a particular asset and its evidence, not to a general page — and every figure Murivest Group Ltd presents on a property record is shown with its assumptions attached. Views on price and yield are not formal valuations and must not be relied upon as such.
                </p>
              </div>
            </div>

            <KVTable className="mt-14" rows={YIELD_ROWS} />
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            THE REGULATORY FRAME
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Regulation</Eyebrow>
              <h2 className={H2}>The regulatory frame</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Letting operates inside a regulatory perimeter that shapes how a tenancy is formed, how it runs and how it ends — and that perimeter differs across the United Kingdom. England, Wales, Scotland and Northern Ireland each carry their own tenancy and housing regime, so the first question of the regulatory reading is geographic: which jurisdiction’s rules apply to the asset in view. No English requirement is projected onto an asset standing elsewhere.
                </p>
                <p>
                  Within England, the frame has moved materially and continues to move. Two dated reference points are reproduced here as published, each with its source, because they show the direction of the regime rather than replace the legal reading an asset requires. In England, the new tenancy regime under the Renters’ Rights Act took effect on 1 May 2026 (source: House of Commons Library). The government’s published EPC policy sets an October 2030 compliance deadline for the higher private-rental standard, subject to exemptions and applicable provisions (source: GOV.UK).
                </p>
                <p>
                  The practical discipline follows from the direction of travel. Compliance is budgeted as a recurring cost of ownership rather than a one-off; obligations are reviewed before exchange rather than after; and the regime where the asset stands is monitored across the hold, because changes can alter both operations and value. Specific questions of law are taken to the professionals qualified to answer them.
                </p>
              </div>

              <ul className="mt-8 max-w-3xl space-y-3">
                {SOURCES.map((item) => (
                  <li key={item} className="flex gap-4">
                    <span className="mt-[0.85em] h-[1px] w-6 shrink-0 bg-[#C9A87C]" aria-hidden="true" />
                    <span className="tnr text-[13px] leading-[1.9] text-[#5A5A5A]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            RISKS AND CONSIDERATIONS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Risks</Eyebrow>
              <h2 className={H2}>Risks and considerations</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  The risks of the class are ordinary, nameable and survivable where they are priced in advance — and corrosive where they are discovered after purchase. They are stated here openly, each with the discipline that answers it, because an assessment that cannot name its exposures has not been written honestly.
                </p>
                <p>
                  <strong className="font-semibold text-[#2C2C2C]">Voids and demand.</strong>{' '}
                  Income stops between tenancies, and demand can soften in a district faster than a hold period allows for. The discipline is local evidence, a conservatively underwritten rent, a void allowance carried in the numbers and financing able to carry the property through an unlet period without distress.
                </p>
                <p>
                  <strong className="font-semibold text-[#2C2C2C]">Yield erosion.</strong>{' '}
                  Costs rise while rents can stall, and a purchase made on a gross figure disappoints quietly. The discipline is the net reading — the full cost stack itemised before the offer — and a service charge trajectory read from the accounts rather than assumed flat.
                </p>
                <p>
                  <strong className="font-semibold text-[#2C2C2C]">Tenant risk.</strong>{' '}
                  Arrears, damage and the time a possession process takes are features of the class, not anomalies. The discipline is referencing, covenant care, professional management and the grounds and procedures for possession read before they are needed.
                </p>
                <p>
                  <strong className="font-semibold text-[#2C2C2C]">Fabric and depreciation.</strong>{' '}
                  Components age and works recur; new-build stock changes the shape of that spend from repairs to reserve funds. The discipline is a condition survey, a works plan and provisions made rather than discovered.
                </p>
                <p>
                  <strong className="font-semibold text-[#2C2C2C]">Service charges and lease obligations.</strong>{' '}
                  In managed buildings the charge is material and moves with the operation of the building, and the lease binds the owner for the length of the term. The discipline is the lease and the accounts read in full before exchange.
                </p>
                <p>
                  <strong className="font-semibold text-[#2C2C2C]">Regulatory and fiscal change.</strong>{' '}
                  Tenancy standards and tax treatment move over a hold and differ by jurisdiction and by ownership structure. The discipline is budgeting for compliance as a recurring cost and taking tax questions to qualified professionals early.
                </p>
                <p>
                  <strong className="font-semibold text-[#2C2C2C]">Illiquidity and financing mismatch.</strong>{' '}
                  Residential sales take months rather than days, and resale depth varies by format and district; a facility can also prove shorter or tighter than the hold it finances. The disciplines are an exit view formed at entry, position sizing, stress-tested rental cover and a term matched to the hold.
                </p>
                <p>
                  None of these risks is eliminated by selection; each is weighed, priced and documented. No income level, yield or outcome is promised on this page, and nothing here is a forecast of performance.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            FINANCING AND OWNERSHIP STRUCTURE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Structure</Eyebrow>
              <h2 className={H2}>Financing and ownership structure</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Financing shapes the investment as much as the property does, and the characteristic failure is a mismatch: a facility shorter than the hold it finances, cover tests the asset passes today but may not pass at refinancing, and rate movements that alter cash flow directly. A disciplined structure is stress-tested rather than optimised — rental cover with margin, a term aligned to the hold and an honest answer to what happens if rates, rents and costs each move against the position.
                </p>
                <p>
                  Ownership structure carries consequences of its own. A holding can sit in a personal name, in joint names, in a company or in another vehicle, and each route differs in tax treatment, financing availability, succession and administration. The choice is made with professional advice before purchase, because restructuring later is itself a cost. Murivest Group Ltd states structures in the terms an engagement requires and expresses no view on which route an investor should take.
                </p>
                <p>
                  The boundary is stated plainly. Murivest Group Ltd is not a mortgage adviser and does not give tax advice; product selection, eligibility and the treatment of finance costs belong to a regulated mortgage adviser and a qualified tax professional. What Murivest supplies is the property picture those professionals need: the tenure, the charge structure, the income evidence and the documentation a lender or an accountant will ask to see.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            HOW MURIVEST ENGAGES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Engagement</Eyebrow>
              <h2 className={H2}>How Murivest engages</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Engagements are mandate-only. A mandate begins with a stated requirement — location, format, budget, income objective and holding period — and proceeds through sourcing, diligence and pricing. Sourcing runs against the managed dataset and the market directly, including discreet introductions where an owner authorises them under the disclosure controls the{' '}
                  <Link href="/united-kingdom/invest/off-market" className={LINK_LIGHT}>off-market</Link>{' '}
                  page explains. Diligence covers title, tenure, charges, condition, compliance and the lettings evidence. Pricing discipline means offers are built on the net reading, and walked away from when the numbers do not hold.
                </p>
                <p>
                  What the firm does not do is as material as what it does. Murivest Group Ltd does not pool capital, does not operate collective investment schemes and does not provide regulated financial advice; engagements proceed only after KYC and AML verification, and each client’s position is that client’s own. The published record of residential stock sits on the{' '}
                  <Link href="/united-kingdom/listings/residential-property" className={LINK_LIGHT}>residential listings</Link>{' '}
                  page, and investors testing their own arithmetic will find the gross and net workings in the{' '}
                  <Link href="/united-kingdom/property-guides/rental-yields" className={LINK_LIGHT}>rental yield guide</Link>.
                </p>
                <p>
                  Reporting closes the loop. A mandate client receives what the engagement produces — the shortlists, the evidence, the diligence findings and the pricing work — with assumptions stated and gaps named, so that the decision taken is the client’s own, made on the record rather than on assertion.
                </p>
                <p>
                  Where a requirement is specific — a format, a district, an income profile — the requirement itself becomes the search. It is registered through the{' '}
                  <Link href="/united-kingdom/acquisition-mandate" className={LINK_LIGHT}>acquisition mandate</Link>{' '}
                  and worked against the market as instructed, with the analysis and the evidence stated openly at every stage.
                </p>
              </div>
            </div>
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
              </div>

              <div className="lg:col-span-8">
                {FAQS.map((f) => (
                  <details key={f.q} className="group border-b border-[#E5E2DC] py-6 first:border-t">
                    <summary
                      className={`flex list-none cursor-pointer items-start justify-between gap-4 [&::-webkit-details-marker]:hidden ${FOCUS}`}
                    >
                      <span
                        className={`${SEASONS} text-[17px] leading-snug text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8B7355] md:text-[18px]`}
                      >
                        {f.q}
                      </span>
                      <span
                        aria-hidden="true"
                        className="mt-0.5 text-lg font-light leading-none text-[#8B7355] transition-transform duration-300 group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <p className="tnr mt-4 max-w-2xl text-[14px] leading-[1.85] text-[#5A5A5A]">
                      {f.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            RELATED PAGES (numbered index)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Invest routes</Eyebrow>
              <h2 className={H2}>Related pages</h2>
            </div>

            <div className="mt-16">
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
