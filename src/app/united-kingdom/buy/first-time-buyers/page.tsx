import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/buy/first-time-buyers';
const PAGE_NAME = 'First-time buyers';

export const metadata: Metadata = {
  title: 'First-Time Buyers | Murivest United Kingdom',
  description: 'A structured guide for first-time buyers in the United Kingdom: deposits, mortgage affordability, transaction tax by jurisdiction and upfront purchase costs.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/buy/first-time-buyers' },
  openGraph: {
    title: 'First-Time Buyers | Murivest United Kingdom',
    description: 'A structured guide for first-time buyers in the United Kingdom: deposits, mortgage affordability, transaction tax by jurisdiction and upfront purchase costs.',
    url: 'https://murivest.com/united-kingdom/buy/first-time-buyers',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'First-Time Buyers | Murivest United Kingdom',
    description: 'A structured guide for first-time buyers in the United Kingdom: deposits, mortgage affordability, transaction tax by jurisdiction and upfront purchase costs.',
  },
};

const FAQS = [
  {
    q: 'How much deposit does a first-time buyer need?',
    a: 'The deposit is expressed through loan-to-value: the smaller the deposit as a share of the price, the larger the loan relative to the property, and lenders price and assess accordingly. What constitutes a workable deposit varies with the buyer\u2019s circumstances, the property and the lender, so the honest answer is obtained from a regulated mortgage adviser rather than from any single figure.',
  },
  {
    q: 'Do first-time buyers pay transaction tax?',
    a: 'Transaction tax applies to purchases in every UK jurisdiction, but relief arrangements for first-time buyers exist and they differ between England, Wales, Scotland and Northern Ireland, as do the taxes themselves. Rates and thresholds change over time, so the reliable figure comes from the official government calculator for the nation in which you are buying, applied to your specific circumstances.',
  },
  {
    q: 'What upfront costs should I budget besides the deposit?',
    a: 'Legal fees and disbursements, the survey, lender valuation and arrangement charges where financing is used, removals and buildings insurance from exchange. The calculator on this page combines the deposit with your own estimates of transaction tax and legal fees into one upfront figure, labelled as an estimate throughout.',
  },
  {
    q: 'How is the monthly repayment in the calculator worked out?',
    a: 'It applies the standard amortisation formula: a level monthly payment of principal and interest over the term you enter, at the interest rate you enter. It excludes arrangement fees, insurance, overpayments and any change of rate during the term. It is an indicative estimate to frame a conversation with a regulated mortgage adviser, not an offer or a quotation.',
  },
  {
    q: 'Is shared ownership suitable for me?',
    a: 'That depends on income stability, plans for the property and tolerance for the structure\u2019s obligations — rent on the retained share, service charges and the terms of staircasing. Shared ownership can lower the entry deposit for some households, and it can also carry restrictions and recurring costs that pure ownership does not. Investigate the specific scheme\u2019s lease with a solicitor before deciding.',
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

const UPFRONT_COSTS = [
  'Legal fees and disbursements — the conveyancer’s fee, searches and registration, agreed in writing before instruction.',
  'Survey costs — condition evidence commissioned by the buyer, scaled to the age and construction of the property.',
  'Valuation and lender charges — where financing is used, the lender’s valuation and arrangement fees form part of the transaction.',
  'Removals — the practical cost of moving, which rises with distance and volume.',
  'Insurance — buildings cover from exchange, when responsibility for the property passes to the buyer, with contents cover from occupation.',
];

const AVAILABILITY_ROUTES = [
  { title: 'Residential listings', desc: 'Current homes marketed for owner-occupation across the United Kingdom.', href: '/united-kingdom/listings/residential-property' },
  { title: 'Apartments', desc: 'Apartment guidance — often the first-purchase format, with its own tenure questions.', href: '/united-kingdom/buy/apartments' },
];

const RELATED_ROUTES = [
  { title: 'Buying process', desc: 'The stages of a purchase from offer to registration, step by step.', href: '/united-kingdom/property-guides/buying-process' },
  { title: 'Stamp duty guide', desc: 'How transaction tax works across the UK’s four regimes.', href: '/united-kingdom/property-guides/stamp-duty' },
  { title: 'Hidden costs', desc: 'The costs beyond the price, named and placed in the timeline.', href: '/united-kingdom/property-guides/hidden-property-costs' },
  { title: 'Mortgage guide', desc: 'How lending is assessed and what the terminology means.', href: '/united-kingdom/property-guides/mortgage-guide' },
  { title: 'Apartments', desc: 'Apartment categories, tenure and service charges in detail.', href: '/united-kingdom/buy/apartments' },
];

const parseNumber = (value: string | undefined): number | null => {
  if (value === undefined) return null;
  const trimmed = value.trim();
  if (trimmed === '') return null;
  const cleaned = trimmed.replace(/,/g, '');
  const parsed = Number.parseFloat(cleaned);
  return Number.isFinite(parsed) ? parsed : null;
};

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const sp = await searchParams;

  const priceInput = parseNumber(sp.price);
  const depositInput = parseNumber(sp.depositPercent);
  const rateInput = parseNumber(sp.interestRate);
  const termInput = parseNumber(sp.termYears);
  const taxInput = parseNumber(sp.taxEstimate);
  const legalInput = parseNumber(sp.legalFees);

  const submitted = priceInput !== null && depositInput !== null && rateInput !== null && termInput !== null;
  const inputValid = submitted
    && priceInput > 0
    && depositInput >= 0
    && depositInput <= 100
    && rateInput >= 0
    && termInput >= 1;

  const price = inputValid ? priceInput : 0;
  const depositPct = inputValid ? Math.min(Math.max(depositInput, 0), 100) : 0;
  const rate = inputValid ? Math.min(Math.max(rateInput, 0), 100) : 0;
  const term = inputValid ? Math.min(Math.max(termInput, 1), 40) : 0;
  const tax = inputValid ? Math.max(taxInput ?? 0, 0) : 0;
  const legal = inputValid ? Math.max(legalInput ?? 0, 0) : 0;

  const deposit = price * depositPct / 100;
  const mortgage = Math.max(price - deposit, 0);
  const months = Math.round(term * 12);
  const monthlyRate = rate / 100 / 12;
  const monthly = monthlyRate === 0
    ? (months > 0 ? mortgage / months : 0)
    : (mortgage * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
  const upfront = deposit + tax + legal;

  const gbp = (n: number): string => `£${Math.round(n).toLocaleString('en-GB')}`;
  const gbp2 = (n: number): string => `£${n.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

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
              <span className="text-white/80">First-time buyers</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>Buy — first purchase</Eyebrow>
              <h1 className={H1}>First-time buyers</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                A first purchase is usually the largest single financial commitment a household has
                made to that point, and it is decided in three currencies at once: money, time and
                understanding. This page sets out the process, the deposit, the tax position by
                jurisdiction and the costs beyond the price, with a calculator that turns your own
                figures into an estimated first budget.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            MANIFESTO — understanding the process
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Orientation</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>Understanding the process</h2>
            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  A first-time buyer is, in common usage, a buyer who has not previously owned a home
                  — though the precise definition used for reliefs and schemes differs by jurisdiction
                  and by programme, so status is always confirmed for the specific purchase. The
                  process itself follows the ordinary residential sequence: search, offer,
                  conveyancing, survey, exchange and completion, described step by step in the{' '}
                  <Link href="/united-kingdom/property-guides/buying-process" className="text-[#C9A87C] underline decoration-[#C9A87C]/50 underline-offset-4 transition-colors hover:text-white">
                    buying process guide
                  </Link>
                  . What distinguishes a first purchase is not the sequence but the buyer’s
                  unfamiliarity with it, and unfamiliarity is where avoidable costs and avoidable
                  stress live.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  The pressure points are known in advance: the deposit, which determines what can be
                  borrowed and on what terms; the transaction tax, which arrives between offer and
                  completion and surprises buyers who have not budgeted for it; and the accumulated
                  costs beyond the price, from legal fees to removals. None of these is difficult to
                  plan for once named. Affordability is the recurring theme of first purchases — the
                  HomeOwners Alliance’s 2025 research found that 82% of aspiring homeowners
                  identified affordability as their main barrier. (source: HomeOwners Alliance, 2025)
                  Naming it plainly is more useful than disguising it: the correct sequence is to
                  establish what is genuinely affordable first, and only then to search.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  Beneath the practicalities sits the aspiration that makes the effort worthwhile:
                  independence, in the plain sense of a home that is yours — a base that no landlord
                  can repossess, where the money paid monthly builds something retained. The first
                  purchase is the entry point of that project, and it rewards preparation over
                  enthusiasm.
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
                      title: 'Affordability first',
                      desc: 'The correct sequence is to establish what is genuinely affordable first, and only then to search.',
                    },
                    {
                      title: 'Estimates, labelled',
                      desc: 'Every figure shown is labelled as an estimate, and each assumption is displayed beside the result it produced.',
                    },
                    {
                      title: 'Not financial advice',
                      desc: 'Mortgage and legal figures are estimates only. They do not constitute financial advice. Obtain independent advice from a regulated mortgage adviser before proceeding.',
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
            I — HOW MUCH DEPOSIT
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Deposit</Eyebrow>
              <h2 className={H2}>How much deposit</h2>
              <p className={`${BODY} mt-6`}>
                The deposit is the share of the purchase price the buyer provides without borrowing,
                and its size is expressed through loan-to-value: a 10% deposit implies a 90%
                loan-to-value mortgage, a 25% deposit implies a 75% one. The loan-to-value figure
                matters because lenders assess and price risk against it — the lower the share
                borrowed, the broader the lending options available and the more resilient the
                purchase is to a change in the property’s value.
              </p>
              <p className={`${BODY} mt-6`}>
                No single deposit figure is correct for every buyer, and this page states none. What
                can be stated structurally is what the deposit interacts with: the mortgage amount it
                produces, the monthly repayment that follows from that amount at any given rate and
                term, and the transaction tax and legal costs that sit on top of it at completion.
                These four quantities move together, which is why the calculator in section VII takes
                them as inputs and returns an estimated budget rather than a fragment.
              </p>
              <p className={`${BODY} mt-6`}>
                Deposit funds themselves deserve a note: lenders and solicitors will ask the source of
                funds, and gifts, savings and inheritance are all ordinary sources that simply need
                documenting early. Assembling the paper trail before an offer is made removes a common
                source of delay later.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            II — MORTGAGE AFFORDABILITY
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Borrowing</Eyebrow>
              <h2 className={H2}>Mortgage affordability</h2>
              <p className={`${BODY} mt-6`}>
                Mortgage affordability is the lender’s judgement of whether the borrower can sustain
                the repayments, assessed against income, outgoings, existing commitments and the
                resilience of the household budget to change. Lenders apply their own criteria and
                stress tests, and those criteria differ between institutions and change over time —
                which is why no affordability rule or rate is stated on this page.
              </p>
              <p className={`${BODY} mt-6`}>
                What a first-time buyer can do without any rate figures is understand the shape of the
                assessment. The monthly repayment depends on three variables the calculator isolates:
                the amount borrowed, the interest rate and the term. A longer term lowers the monthly
                figure and raises the total paid over the life of the loan; a shorter term does the
                reverse. Rate changes during the term — which are ordinary, not exceptional — reprice
                the repayment at each adjustment, so the sustainable repayment is one the household
                could still fund if conditions moved against it.
              </p>
              <p className={`${BODY} mt-6`}>
                The professional route to a firm answer is a regulated mortgage adviser, who can
                assess the household against the market and explain the products available. Murivest
                does not provide mortgage advice and does not purport to; the calculator on this page
                exists to frame that conversation with numbers the buyer controls, not to replace it.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            III — TRANSACTION TAX AND FIRST-TIME BUYER RELIEF
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Tax</Eyebrow>
              <h2 className={H2}>Transaction tax and first-time buyer relief</h2>
              <p className={`${BODY} mt-6`}>
                Transaction tax is the charge levied on a property purchase, and its first surprise
                for many first-time buyers is that it is not one tax but four. England and Northern
                Ireland apply Stamp Duty Land Tax (SDLT); Scotland applies Land and Buildings
                Transaction Tax (LBTT); Wales applies Land Transaction Tax (LTT). (source: GOV.UK)
                The regimes differ in structure as well as in name, and they change over time.
              </p>
              <p className={`${BODY} mt-6`}>
                Relief arrangements for first-time buyers exist within these regimes — reduced
                treatment for buyers meeting each jurisdiction’s definition of a first-time buyer —
                and they differ between England, Wales, Scotland and Northern Ireland, as do
                eligibility thresholds and the conditions attached. This page deliberately states no
                rates and no thresholds, because restating them risks serving a figure that has since
                changed. The reliable route is the official government calculator for the nation in
                which you are buying, applied to your own price and circumstances; the resulting figure
                is what you enter as the transaction tax estimate in the calculator below.
              </p>
              <p className={`${BODY} mt-6`}>
                Which jurisdiction applies is decided by where the property sits, not by where the
                buyer lives. A buyer relocating across a border buys under the tax regime of the
                destination nation, and buyers purchasing in more than one nation in a single year
                should expect each purchase to be assessed in its own regime. Where circumstances are
                unusual — part-owned property elsewhere, purchases through shared ownership, or a
                first purchase abroad — a tax adviser should confirm status before the budget is
                fixed.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IV — COSTS BEYOND THE PURCHASE PRICE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Costs</Eyebrow>
              <h2 className={H2}>Costs beyond the purchase price</h2>
              <p className={`${BODY} mt-6`}>
                The purchase price and the deposit are the head of the budget, not the whole of it.
                The costs that follow are individually modest and collectively material, and they are
                all knowable in advance.
              </p>
              <ul className="tnr mt-4 space-y-3 text-[14px] leading-[1.9] text-[#5A5A5A]">
                {UPFRONT_COSTS.map((item) => (
                  <li key={item} className="flex gap-4">
                    <span className="mt-[0.85em] h-[1px] w-6 shrink-0 bg-[#C9A87C]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className={`${BODY} mt-10`}>
                For leasehold purchases, service charges and, in some leases, ground rent join the
                budget from completion onwards, and for any property a maintenance allowance belongs
                in the first year’s planning. The calculator in section VII takes the transaction tax
                and legal fees estimates as inputs and combines them with the deposit into a single
                estimated upfront figure, so that the budget the buyer sees is the budget completion
                will actually demand.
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
              Affordability is decided long before the search begins.
            </p>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            V — SHARED OWNERSHIP AND LEASEHOLD
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Options</Eyebrow>
              <h2 className={H2}>Shared ownership and leasehold</h2>
              <p className={`${BODY} mt-6`}>
                Two structures a first-time buyer will encounter deserve description, not
                recommendation. Shared ownership is a part-buy, part-rent structure: the buyer
                purchases a share of the property, pays rent on the share retained by the provider,
                and may increase the owned share over time — a process known as staircasing — under
                rules set by the scheme’s lease. It can lower the deposit required at entry, and it
                carries obligations the pure-purchase route does not: rent on the retained share,
                service charges, and lease terms that govern alterations and resale. It is an option
                to investigate with the scheme’s documents and a solicitor, not a default.
              </p>
              <p className={`${BODY} mt-6`}>
                Leasehold is the tenure under which most apartments are held: ownership of the
                dwelling for a term of years, with the building’s common parts managed by a landlord
                or management company and funded through service charges. For a first-time buyer the
                practical points are the remaining lease term, the service charge history, any ground
                rent provisions and the consent regime — all reviewable before exchange. Leasehold law
                differs across the jurisdictions of the United Kingdom, so the review is made under
                the law governing the specific lease.
              </p>
              <p className={`${BODY} mt-6`}>
                Neither structure is superior in the abstract. Each trades something — flexibility,
                recurring cost, control — for entry at a lower threshold, and the correct choice
                depends on the household’s income stability, plans and tolerance for obligations. Both
                are described here as options to investigate rather than outcomes to be sold.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VI — FIRST-TIME BUYER COST CALCULATOR
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Calculator</Eyebrow>
              <h2 className={H2}>First-time buyer cost calculator</h2>
              <p className={`${BODY} mt-6`}>
                Enter your own figures below. The calculator computes the deposit amount, the mortgage
                amount, an indicative monthly repayment and the total estimated upfront cash —
                combining the deposit with your transaction tax and legal fees estimates. Transaction
                tax is an input, never a calculation: the tax regimes differ by jurisdiction and by
                buyer status, so obtain your figure from the official government calculator for the
                nation in which you are buying and enter it here.
              </p>
            </div>

            <div className="mt-14 border border-[#E5E2DC] bg-white">
              <div className="border-b border-[#E5E2DC] px-8 py-6 lg:px-10">
                <Eyebrow>Calculator</Eyebrow>
                <h3 className={`${SEASONS} text-xl text-[#2C2C2C] md:text-2xl`}>
                  Estimated first budget
                </h3>
              </div>
              <form
                method="get"
                action={PAGE_PATH}
                className="grid gap-7 px-8 py-8 sm:grid-cols-2 lg:px-10"
              >
                <div>
                  <label htmlFor="ftb-price" className="mb-2 block text-[10px] font-medium uppercase tracking-[0.25em] text-[#5A5A5A]">
                    Purchase price (£)
                  </label>
                  <input
                    id="ftb-price"
                    name="price"
                    type="number"
                    min="1"
                    step="500"
                    inputMode="numeric"
                    placeholder="For example, 250000"
                    defaultValue={sp.price ?? ''}
                    required
                    className="w-full border-b border-[#E5E2DC] bg-transparent px-1 py-3 text-[14px] text-[#2C2C2C] placeholder:text-[#5A5A5A]/50 focus:border-[#8B7355] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="ftb-deposit" className="mb-2 block text-[10px] font-medium uppercase tracking-[0.25em] text-[#5A5A5A]">
                    Deposit percentage (%)
                  </label>
                  <input
                    id="ftb-deposit"
                    name="depositPercent"
                    type="number"
                    min="0"
                    max="100"
                    step="0.5"
                    inputMode="decimal"
                    placeholder="For example, 25"
                    defaultValue={sp.depositPercent ?? ''}
                    required
                    className="w-full border-b border-[#E5E2DC] bg-transparent px-1 py-3 text-[14px] text-[#2C2C2C] placeholder:text-[#5A5A5A]/50 focus:border-[#8B7355] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="ftb-rate" className="mb-2 block text-[10px] font-medium uppercase tracking-[0.25em] text-[#5A5A5A]">
                    Mortgage interest rate (%)
                  </label>
                  <input
                    id="ftb-rate"
                    name="interestRate"
                    type="number"
                    min="0"
                    max="100"
                    step="0.01"
                    inputMode="decimal"
                    placeholder="Annual rate, for example 5"
                    defaultValue={sp.interestRate ?? ''}
                    required
                    className="w-full border-b border-[#E5E2DC] bg-transparent px-1 py-3 text-[14px] text-[#2C2C2C] placeholder:text-[#5A5A5A]/50 focus:border-[#8B7355] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="ftb-term" className="mb-2 block text-[10px] font-medium uppercase tracking-[0.25em] text-[#5A5A5A]">
                    Mortgage term (years)
                  </label>
                  <input
                    id="ftb-term"
                    name="termYears"
                    type="number"
                    min="1"
                    max="40"
                    step="1"
                    inputMode="numeric"
                    placeholder="For example, 25"
                    defaultValue={sp.termYears ?? ''}
                    required
                    className="w-full border-b border-[#E5E2DC] bg-transparent px-1 py-3 text-[14px] text-[#2C2C2C] placeholder:text-[#5A5A5A]/50 focus:border-[#8B7355] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="ftb-tax" className="mb-2 block text-[10px] font-medium uppercase tracking-[0.25em] text-[#5A5A5A]">
                    Transaction tax estimate (£)
                  </label>
                  <input
                    id="ftb-tax"
                    name="taxEstimate"
                    type="number"
                    min="0"
                    step="100"
                    inputMode="numeric"
                    placeholder="From the official calculator"
                    defaultValue={sp.taxEstimate ?? ''}
                    className="w-full border-b border-[#E5E2DC] bg-transparent px-1 py-3 text-[14px] text-[#2C2C2C] placeholder:text-[#5A5A5A]/50 focus:border-[#8B7355] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="ftb-legal" className="mb-2 block text-[10px] font-medium uppercase tracking-[0.25em] text-[#5A5A5A]">
                    Legal fees estimate (£)
                  </label>
                  <input
                    id="ftb-legal"
                    name="legalFees"
                    type="number"
                    min="0"
                    step="100"
                    inputMode="numeric"
                    placeholder="From a written quotation"
                    defaultValue={sp.legalFees ?? ''}
                    className="w-full border-b border-[#E5E2DC] bg-transparent px-1 py-3 text-[14px] text-[#2C2C2C] placeholder:text-[#5A5A5A]/50 focus:border-[#8B7355] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <button type="submit" className={BTN_PRIMARY}>Calculate estimated costs</button>
                </div>
              </form>

              <div className="px-8 pb-10 lg:px-10">
                <p className="tnr max-w-2xl text-[12px] leading-[1.8] text-[#5A5A5A]">
                  Transaction tax is entered, not computed — Murivest does not calculate tax, and
                  figures differ by jurisdiction and buyer status. Check the official government
                  calculator for the correct jurisdiction before entering an estimate. Legal fees vary
                  by firm and property; a written quotation is the source for that entry.
                </p>

                {!submitted && (
                  <div className="mt-8 max-w-2xl border-l-2 border-[#8B7355] bg-white p-8">
                    <p className="tnr text-[13px] leading-[1.9] text-[#5A5A5A]">
                      Results appear here after the form is completed and submitted. Every figure
                      shown is labelled as an estimate, and each assumption is displayed beside the
                      result it produced.
                    </p>
                  </div>
                )}

                {submitted && !inputValid && (
                  <div className="mt-8 max-w-2xl border-l-2 border-[#8B7355] bg-white p-8">
                    <p className="tnr text-[13px] leading-[1.9] text-[#5A5A5A]">
                      Some entries could not be used. Check that the purchase price is a positive
                      number, the deposit percentage sits between 0 and 100, the interest rate is not
                      negative and the mortgage term is at least one year, then submit again.
                    </p>
                  </div>
                )}

                {submitted && inputValid && (
                  <div className="mt-8 border border-[#E5E2DC] bg-[#F8F7F4] px-8 py-8">
                    <KVTable
                      rows={[
                        { k: 'Purchase price (input)', v: gbp(price) },
                        { k: 'Deposit percentage (input)', v: `${depositPct}% of the purchase price` },
                        { k: 'Deposit amount', v: `${gbp(deposit)} — estimate (${depositPct}% of ${gbp(price)})` },
                        { k: 'Mortgage amount', v: `${gbp(mortgage)} — estimate (purchase price less deposit)` },
                        { k: 'Interest rate (input)', v: `${rate}% per annum, assumed constant across the term` },
                        { k: 'Mortgage term (input)', v: `${term} ${term === 1 ? 'year' : 'years'} (${months} monthly payments)` },
                        { k: 'Indicative monthly repayment', v: `${gbp2(monthly)} — estimate (standard amortisation formula at the rate and term above)` },
                        { k: 'Transaction tax (input)', v: `${gbp(tax)} — entered by you; confirm via the official government calculator for your jurisdiction` },
                        { k: 'Legal fees (input)', v: `${gbp(legal)} — entered by you; confirm via a written quotation` },
                        { k: 'Total estimated upfront cash', v: `${gbp(upfront)} — estimate (deposit plus transaction tax estimate plus legal fees estimate)` },
                      ]}
                    />
                  </div>
                )}

                <p className="tnr mt-8 max-w-2xl border-l-2 border-[#8B7355] pl-4 text-[12px] leading-[1.8] text-[#5A5A5A]">
                  Mortgage and legal figures are estimates only. They do not constitute financial
                  advice. Obtain independent advice from a regulated mortgage adviser before
                  proceeding.
                </p>
                <p className="tnr mt-4 max-w-2xl text-[12px] leading-[1.8] text-[#5A5A5A]">
                  The estimates above exclude lender arrangement and valuation charges, survey costs,
                  removals, insurance, service charges, ground rent where applicable, and any change
                  of interest rate over the term. They are a planning frame, not a completion
                  statement.
                </p>
              </div>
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
                <strong className="font-semibold text-[#2C2C2C]">Affordability strain.</strong> The
                most common first-purchase failure is not finding the deposit but sustaining the
                repayments when circumstances change — a reduced income, an unexpected expense, a rate
                adjustment. The sustainable purchase is one that survives the household budget being
                tested, and testing it deliberately, before the offer, is cheaper than discovering it
                afterwards.
              </p>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">Hidden costs.</strong> Between offer
                and completion sit transaction tax, legal fees, surveys, lender charges and the move
                itself; after completion sit maintenance, insurance and, for leasehold property,
                service charges. A budget built around the deposit alone will be recalculated the hard
                way. The calculator’s total upfront figure exists precisely to surface this.
              </p>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">Leasehold obligations.</strong> A
                first purchase in an apartment building is usually a first encounter with leasehold:
                charges that recur, consents that are required, and lease terms that shape what the
                ownership actually is. Reading the lease, the accounts and the reserve position before
                exchange turns that encounter from a surprise into a review.
              </p>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">Overcommitment.</strong> Buying at
                the very top of a computed capacity leaves no margin for the ordinary variability of
                life. The disciplined version of the same purchase buys the same life with room to
                absorb change — a decision about resilience rather than maximisation, and usually the
                one that ages better.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VIII — AVAILABLE PROPERTIES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Availability</Eyebrow>
              <h2 className={H2}>Available properties</h2>
              <p className={`${BODY} mt-6`}>
                Current availability for a first purchase is published on the listings pages rather
                than summarised here, so that every property carries its own record — tenure,
                configuration and price where supplied. Once the budget estimate above is in place,
                the listings are where the search begins.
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
