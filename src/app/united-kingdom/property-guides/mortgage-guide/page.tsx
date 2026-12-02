/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — UNITED KINGDOM · UK PROPERTY MORTGAGE GUIDE (guide +
   indicative repayment calculator)

   Restyled to align 1:1 with the delivered United Kingdom hub page: dark page
   hero, quiet manifesto, calculator panel with hairline form chrome and KVTable
   results, details/summary FAQ, concierge close. All original content, JSON-LD,
   searchParams handling, the amortisation formula and caveats preserved
   verbatim.

   Fonts:   The Seasons (all headings) — self-hosted via @font-face.
            Times New Roman (all body copy) — system font.
            Jost 300/400 (eyebrows, labels, buttons, breadcrumb).
   Palette: hero #17251D · ivory #F8F7F4 · border #E5E2DC · ink #2C2C2C ·
            muted #5A5A5A · bronze #8B7355 · gold #C9A87C · deep green #0B3D2E.
─────────────────────────────────────────────────────────────────────────────── */

import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/property-guides/mortgage-guide';
const PAGE_NAME = 'UK Property Mortgage Guide';

export const metadata: Metadata = {
  title: 'UK Property Mortgage Guide | Murivest United Kingdom',
  description: 'How UK mortgages work: lender assessment, deposits and loan-to-value, the costs around lending, and an indicative repayment calculator from figures you enter.',
  alternates: { canonical: `${SITE_URL}${PAGE_PATH}` },
  openGraph: {
    title: 'UK Property Mortgage Guide | Murivest United Kingdom',
    description: 'How UK mortgages work: lender assessment, deposits and loan-to-value, the costs around lending, and an indicative repayment calculator from figures you enter.',
    url: `${SITE_URL}${PAGE_PATH}`,
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'UK Property Mortgage Guide | Murivest United Kingdom',
    description: 'How UK mortgages work: lender assessment, deposits and loan-to-value, the costs around lending, and an indicative repayment calculator from figures you enter.',
  },
};

const FAQS = [
  {
    q: 'Does Murivest Group Ltd arrange or advise on mortgages?',
    a: 'No. Murivest Group Ltd is not a mortgage adviser and does not arrange lending of any kind. Buyers who need financing work with a regulated mortgage adviser, who prices products against their circumstances and confirms what the lender will require. This guide exists to explain the mechanism, not to substitute for that advice.',
  },
  {
    q: 'What does the calculator on this page actually show?',
    a: 'It applies the standard amortisation formula to the three figures you enter — a loan amount, an annual interest rate written as a percentage number, and a term in years — and returns an indicative monthly repayment, the total repaid over the term and the total interest within that total. Every figure is an estimate on fixed assumptions: the rate is held for the whole term and no fees are added. Real quotations differ, and the figures are not financial advice.',
  },
  {
    q: 'Is a mortgage the same arrangement in every part of the United Kingdom?',
    a: 'The arithmetic is the same; the envelope around it is not. Lending practice and consumer regulation differ across England, Wales, Scotland and Northern Ireland, and the legal process that leads to a completed purchase differs with them. A solicitor and a mortgage adviser practising in the property’s jurisdiction confirm the position for a specific transaction.',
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
      { '@type': 'ListItem', position: 3, name: 'Property guides', item: `${SITE_URL}/united-kingdom/property-guides` },
      { '@type': 'ListItem', position: 4, name: PAGE_NAME, item: `${SITE_URL}${PAGE_PATH}` },
    ] },
    { '@type': 'FAQPage', mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })) },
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

  .link-hover {
    transition: color 0.3s ease;
  }
  .link-hover:hover {
    color: var(--brass);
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

const RELATED: { tag: string; title: string; desc: string; href: string }[] = [
  {
    tag: 'Guide',
    title: 'The buying process guide',
    desc: 'The sequence from enquiry and qualification to exchange and completion.',
    href: '/united-kingdom/property-guides/buying-process',
  },
  {
    tag: 'Guide',
    title: 'Stamp duty and transaction taxes',
    desc: 'The three transaction tax regimes and where each applies.',
    href: '/united-kingdom/property-guides/stamp-duty',
  },
  {
    tag: 'Guide',
    title: 'Hidden property costs',
    desc: 'The costs that arrive alongside the price and continue after it.',
    href: '/united-kingdom/property-guides/hidden-property-costs',
  },
  {
    tag: 'Guide',
    title: 'Rental yields',
    desc: 'How rental performance is estimated, with gross and net kept separate.',
    href: '/united-kingdom/property-guides/rental-yields',
  },
  {
    tag: 'Guide',
    title: 'Leasehold versus freehold',
    desc: 'What each tenure gives an owner, and what it obliges.',
    href: '/united-kingdom/property-guides/leasehold-vs-freehold',
  },
  {
    tag: 'Engagement',
    title: 'Contact the United Kingdom desk',
    desc: 'State a requirement and the desk will respond with the next step.',
    href: '/united-kingdom/contact',
  },
];

function formatGbp(value: number): string {
  return `GBP ${Math.round(value).toLocaleString('en-GB')}`;
}

export default async function MortgageGuidePage({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const sp = await searchParams;
  const loanRaw = typeof sp?.loan === 'string' ? sp.loan.trim() : '';
  const rateRaw = typeof sp?.rate === 'string' ? sp.rate.trim() : '';
  const termRaw = typeof sp?.term === 'string' ? sp.term.trim() : '';

  const loan = Number.parseFloat(loanRaw);
  const rate = Number.parseFloat(rateRaw);
  const term = Number.parseFloat(termRaw);
  const months = Math.round(term * 12);

  const validInputs = loanRaw.length > 0 && rateRaw.length > 0 && termRaw.length > 0
    && Number.isFinite(loan) && Number.isFinite(rate) && Number.isFinite(term)
    && loan > 0 && rate > 0 && term > 0 && months > 0;

  let monthly = 0;
  let totalRepaid = 0;
  let totalInterest = 0;
  if (validInputs) {
    const r = rate / 100 / 12;
    const growth = Math.pow(1 + r, months);
    const m = (loan * r * growth) / (growth - 1);
    if (Number.isFinite(m) && m > 0) {
      monthly = m;
      totalRepaid = m * months;
      totalInterest = m * months - loan;
    }
  }
  const computed = monthly > 0 && Number.isFinite(totalRepaid) && Number.isFinite(totalInterest);

  const termLabel = `${term.toLocaleString('en-GB', { maximumFractionDigits: 2 })} years — ${months} monthly payments`;
  const rateLabel = `${rate.toLocaleString('en-GB', { maximumFractionDigits: 4 })}% per annum — entered by you`;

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
                href="/united-kingdom/property-guides"
                className="transition-colors duration-300 hover:text-[#C9A87C]"
              >
                Property guides
              </Link>
              <span aria-hidden="true" className="h-px w-5 bg-white/25" />
              <span className="text-white/80">Mortgage guide</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Property guides — Mortgage</Eyebrow>
              <h1 className={H1}>UK property mortgage guide</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                A mortgage is a loan secured against property: the lender advances capital, the
                borrower repays it over an agreed term, and the property stands as the lender’s
                security until the debt is cleared. For most buyers it is the mechanism that turns
                a purchase price into a monthly commitment, and it is the commitment that decides
                what is affordable rather than the price alone.
              </p>
            </div>
            <div className="hero-reveal-delayed mt-10 flex flex-wrap gap-4">
              <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                Contact the United Kingdom desk
              </Link>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            I — WHAT A MORTGAGE IS (manifesto)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>The mechanism</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>
              What a mortgage is
            </h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  This guide explains how the arrangement works, how lenders assess an application
                  and what the costs around it are, and states plainly where Murivest Group Ltd’s
                  role begins and ends.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  A mortgage is a loan secured against property. The lender advances part of the
                  purchase price, the borrower repays it over an agreed term, and the property
                  itself stands as security: a charge is registered over the title, and the release
                  of that charge is part of every completed sale or refinancing. If the repayments
                  are not made, the security is the lender’s route to recovery. That structure —
                  borrowed capital, a defined term and property as security — is the whole of the
                  mechanism, and everything else in this guide describes its edges.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  The most common structure is a repayment mortgage, in which each monthly payment
                  covers the interest due and repays part of the capital, so the debt falls over
                  the term and is cleared at the end. Other structures exist, including
                  interest-only arrangements and the specialised products that sit around them, but
                  the arithmetic this page models is the amortising repayment: a level payment whose
                  composition shifts from interest towards capital as the term runs. The formula is
                  standard; the inputs are individual.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  What the mechanism means in practice is that the monthly commitment, not the
                  headline price, decides what a household can hold. A purchase that is affordable
                  at the offer stage can become uncomfortable if the repayment rises at a review,
                  and a purchase that looks stretched can prove manageable where the rate falls or
                  income grows. The assessment described next is the lender’s attempt to price that
                  resilience before the commitment is made.
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {[
                    {
                      title: 'Borrowed capital',
                      desc: 'The lender advances part of the purchase price.',
                    },
                    {
                      title: 'A defined term',
                      desc: 'The borrower repays it over an agreed term.',
                    },
                    {
                      title: 'Property as security',
                      desc: 'A charge is registered over the title until the debt is cleared.',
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
            II — HOW LENDERS ASSESS AN APPLICATION
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Assessment</Eyebrow>
              <h2 className={H2}>How lenders assess an application</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Lenders assess four things, and none of them can be skipped. The first is income:
                  what the borrower earns, from what sources, and how dependable each source is. The
                  second is the deposit: the buyer’s own capital going into the purchase, which
                  determines the share of the price that must be borrowed. The third is
                  affordability: the lender’s structured view of outgoings, other commitments and
                  the headroom between them and the proposed repayment. The fourth is the property
                  itself, because the loan is secured against it and the lender needs to believe the
                  asset could be realised if the security were ever tested.
                </p>
                <p>
                  The assessment is documentary. Evidence of identity, income and outgoings is
                  gathered and verified, and the decision is made against the lender’s own lending
                  criteria rather than against a general standard. Two applicants with similar
                  incomes can receive different answers, because the criteria weigh the composition
                  of the income, the term, the deposit and the property together. None of this is
                  arbitrary, but none of it is visible from the outside either, which is why
                  advisers who work with lenders daily are useful to buyers.
                </p>
                <p>
                  For the transaction, the practical consequence is timing. A mortgage runs on its
                  own clock — application, valuation, offer, and conditions that must be satisfied
                  before funds are released — and that clock can hold or end a purchase like any
                  other condition in a chain. The{' '}
                  <Link href="/united-kingdom/property-guides/buying-process" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    buying process guide
                  </Link>{' '}
                  sets the sequence out in full, and the risks section below names the failure
                  modes.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            III — THE DEPOSIT AND LOAN-TO-VALUE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Your capital</Eyebrow>
              <h2 className={H2}>The deposit and loan-to-value</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  The deposit is the buyer’s own capital paid towards the price; loan-to-value
                  expresses the size of the loan against the value of the property. The two are the
                  same fact seen from opposite ends — the more of the price the buyer funds, the
                  less the loan represents against the value. No typical figure is published here,
                  because the balance that suits one buyer is wrong for another, and because the
                  terms a lender offers move with that balance.
                </p>
                <p>
                  The relationship matters for three reasons. It shapes what lending is available,
                  since lenders read the balance between own capital and borrowed capital as a
                  measure of their exposure. It shapes the pricing of what is available, because the
                  borrower’s share of the price is part of how a lender assesses risk. And it shapes
                  the buyer’s own exposure to a fall in value: where own capital is thin, a modest
                  movement in value consumes a larger share of it. The right balance is a decision
                  about resilience, not a formality.
                </p>
                <p>
                  For most households the deposit is years of discipline made liquid — saving,
                  inheritance or the sale of an earlier home converted into the foundation of the
                  next. The aspiration it serves is family security: a home held on terms the
                  household can sustain through ordinary change. Naming that aspiration honestly is
                  also what disciplines the borrowing, because a home that owns the household rather
                  than the reverse serves nobody.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IV — THE COSTS AROUND A MORTGAGE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Costs</Eyebrow>
              <h2 className={H2}>The costs around a mortgage</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  A mortgage carries costs beyond the interest. Lenders may charge an arrangement or
                  product fee for setting the facility up, and a valuation charge where the lender’s
                  own valuation is required — the survey a buyer commissions for their own
                  protection is separate and additional. Legal work takes and releases the lender’s
                  charge over the title, and that work is charged whether the purchase is
                  straightforward or not. Where the buyer’s share of the price is small, some
                  structures carry further charges whose terms deserve reading before they are
                  accepted.
                </p>
                <p>
                  These costs belong in the budget alongside the transaction taxes of the
                  property’s jurisdiction and the ordinary legal and survey costs of the purchase,
                  and the{' '}
                  <Link href="/united-kingdom/property-guides/hidden-property-costs" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    hidden property costs guide
                  </Link>{' '}
                  gathers them in one place. A repayment figure computed without them understates
                  the true monthly and total cost of the transaction. The calculator below covers
                  the loan alone; the budget around it is the buyer’s to assemble, ideally with a
                  solicitor and an adviser engaged early.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            V — INDICATIVE REPAYMENT CALCULATOR (P6)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Calculator</Eyebrow>
              <h2 className={H2}>An indicative repayment calculator</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  This calculator is arithmetic, run on the server, with no client scripting and
                  nothing stored. It applies the standard amortisation formula to three inputs: the
                  loan amount in pounds, the annual interest rate written as a percentage number,
                  and the term in years. The monthly rate is the annual rate divided by one hundred
                  and then by twelve, and the number of payments is the term multiplied by twelve.
                  From those it returns a level monthly repayment, the total repaid over the term
                  and the total interest within that total.
                </p>
                <p>
                  The interest rate is an input, entered by you. This page supplies no market rate,
                  implies no typical rate and never fills the field in on your behalf, because the
                  rate that applies to any buyer is a matter between them and a lender, priced by a
                  regulated adviser. The results appear only when all three inputs parse as valid
                  positive numbers; otherwise the form returns alone. Every figure carries its
                  assumptions with it.
                </p>
                <p>
                  The relationships are worth stating in words before the numbers are computed. A
                  larger loan raises the payment; a higher rate raises it; a longer term lowers the
                  payment but raises the total repaid over the term, because interest has more time
                  to accrue. None of these movements feels linear from the inside, which is why the
                  arithmetic is worth running rather than guessing.
                </p>
              </div>
            </div>

            <div className="mt-14 border border-[#E5E2DC] bg-white">
              <div className="border-b border-[#E5E2DC] px-8 py-6 lg:px-10">
                <Eyebrow>Calculator</Eyebrow>
                <h3 className={`${SEASONS} text-xl text-[#2C2C2C] md:text-2xl`}>The calculation</h3>
              </div>
              <form method="get" className="grid gap-7 px-8 py-8 sm:grid-cols-2 lg:px-10">
                <div>
                  <label htmlFor="loan" className="mb-2 block text-[10px] font-medium uppercase tracking-[0.25em] text-[#5A5A5A]">
                    Loan amount (GBP)
                  </label>
                  <input
                    id="loan"
                    name="loan"
                    type="number"
                    min="0"
                    step="any"
                    placeholder="Example: 300000"
                    defaultValue={loanRaw}
                    className="w-full border-b border-[#E5E2DC] bg-transparent px-1 py-3 text-[14px] text-[#2C2C2C] placeholder:text-[#5A5A5A]/50 focus:border-[#8B7355] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="rate" className="mb-2 block text-[10px] font-medium uppercase tracking-[0.25em] text-[#5A5A5A]">
                    Annual interest rate — a percentage number you enter
                  </label>
                  <input
                    id="rate"
                    name="rate"
                    type="number"
                    min="0"
                    step="any"
                    placeholder="Example: 4.5"
                    defaultValue={rateRaw}
                    className="w-full border-b border-[#E5E2DC] bg-transparent px-1 py-3 text-[14px] text-[#2C2C2C] placeholder:text-[#5A5A5A]/50 focus:border-[#8B7355] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="term" className="mb-2 block text-[10px] font-medium uppercase tracking-[0.25em] text-[#5A5A5A]">
                    Term in years
                  </label>
                  <input
                    id="term"
                    name="term"
                    type="number"
                    min="0"
                    step="any"
                    placeholder="Example: 25"
                    defaultValue={termRaw}
                    className="w-full border-b border-[#E5E2DC] bg-transparent px-1 py-3 text-[14px] text-[#2C2C2C] placeholder:text-[#5A5A5A]/50 focus:border-[#8B7355] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <button type="submit" className={BTN_PRIMARY}>Calculate an indicative repayment</button>
                </div>
              </form>
              <p className="tnr border-t border-[#E5E2DC] px-8 py-6 text-[12px] leading-[1.8] text-[#5A5A5A] lg:px-10">
                Enter all three figures as positive numbers; where a value is missing, zero or
                invalid, the calculator returns the form without results. The rate is an input —
                this page supplies no market rate and implies none. The calculation assumes the
                rate holds for the whole term and that no fees, insurance or charges are added to
                it.
              </p>
              {computed ? (
                <div className="border-t border-[#E5E2DC] bg-[#F8F7F4] px-8 py-8 lg:px-10">
                  <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                    Indicative repayment — estimate
                  </h3>
                  <KVTable
                    className="mt-6"
                    rows={[
                      { k: 'Indicative monthly repayment', v: `${formatGbp(monthly)} (Estimate)` },
                      { k: 'Term', v: termLabel },
                      { k: 'Assumed rate', v: rateLabel },
                      { k: 'Total repaid (Estimate)', v: formatGbp(totalRepaid) },
                      { k: 'Total interest (Estimate)', v: formatGbp(totalInterest) },
                    ]}
                  />
                </div>
              ) : null}
              <p className="tnr border-t border-[#E5E2DC] px-8 py-6 text-[12px] leading-[1.8] text-[#5A5A5A] lg:px-10">
                Mortgage and legal figures are estimates only. They do not constitute financial
                advice. Obtain independent advice from a regulated mortgage adviser before
                proceeding.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VI — WHICH JURISDICTION GOVERNS A MORTGAGE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Which jurisdiction</Eyebrow>
              <h2 className={H2}>Which jurisdiction governs a mortgage</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Lending practice and consumer regulation differ across England, Wales, Scotland
                  and Northern Ireland. The legal process around a purchase differs with them — the
                  stages by which an offer becomes a binding contract, the land registration system
                  that records the completed transfer, and the documentation each jurisdiction
                  requires — and the regulation of mortgage lending and advice is not one uniform
                  United Kingdom regime. A mortgage on a flat in Edinburgh is arranged inside a
                  different legal envelope from a mortgage on a house in Manchester, even where the
                  arithmetic is identical.
                </p>
                <p>
                  The practical rule is simple: the advisers and solicitors who act on a purchase
                  should practise in the property’s jurisdiction, and the position for a specific
                  transaction is confirmed there rather than assumed from a guide. This page
                  describes the mechanism that is common to all four jurisdictions and marks the
                  differences where they matter; it does not state any single nation’s rules as if
                  they applied everywhere. The same rule applies to the tax and tenure questions
                  that travel with a mortgage, each of which is covered by its own guide on this
                  site.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VII — OUR POSITION
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Our position</Eyebrow>
              <h2 className={H2}>Murivest Group Ltd is not a mortgage adviser</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Murivest Group Ltd is not a mortgage adviser and does not arrange lending. The
                  firm does not introduce lenders, does not receive or pay commissions on
                  financing, and does not hold itself out as qualified to advise on credit. Where a
                  buyer needs financing, the buyer works with a regulated mortgage adviser, and the
                  documents the adviser produces govern the lending.
                </p>
                <p>
                  The statement is not a formality; it is the boundary of the engagement. What
                  Murivest provides is property services — representation, research and transaction
                  support on the property side of a purchase — and the honesty of that boundary is
                  what makes the rest of the guidance on this site useful. A buyer who knows exactly
                  who does what, funds what and answers for what negotiates better and budgets
                  better.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VIII — RISKS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Risks</Eyebrow>
              <h2 className={H2}>Risks and considerations</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Three risks belong at the front of a financing decision. The first is rate
                  movement: where a product allows the rate to change, the repayment changes with
                  it, and a budget built on the rate that applied at the start leaves no room for
                  that. The second is financing conditions: a mortgage offer carries conditions and
                  a validity period, and a survey finding, a title query or a delay elsewhere in a
                  chain can hold the funds beyond them. The third is over-extension: borrowing to
                  the edge of what assessment allows assumes nothing changes, and something always
                  does.
                </p>
                <p>
                  None of these risks is exotic, and none of them argues against financing — they
                  argue for margin. Headroom in the monthly budget, contingency in the timetable and
                  independent advice before commitment are the disciplines that convert the risks
                  into priced assumptions. The{' '}
                  <Link href="/united-kingdom/property-guides/buying-process" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    buying process guide
                  </Link>{' '}
                  shows where each check sits in the sequence of a purchase, and the{' '}
                  <Link href="/united-kingdom/property-guides/stamp-duty" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    stamp duty guide
                  </Link>{' '}
                  covers the taxes that arrive at completion.
                </p>
              </div>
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
                <Eyebrow>FAQ</Eyebrow>
                <h2 className={`${H2} mb-6`}>Frequently asked questions</h2>
                <p className={BODY}>
                  Three questions come back often in conversations about financing. The answers are
                  kept short, and the sections above carry the detail.
                </p>
              </div>

              <div className="lg:col-span-8">
                {FAQS.map((item) => (
                  <details key={item.q} className="group border-b border-[#E5E2DC] py-6 first:border-t">
                    <summary
                      className={`flex list-none cursor-pointer items-start justify-between gap-4 [&::-webkit-details-marker]:hidden ${FOCUS}`}
                    >
                      <span
                        className={`${SEASONS} text-[17px] leading-snug text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8B7355] md:text-[18px]`}
                      >
                        {item.q}
                      </span>
                      <span
                        aria-hidden="true"
                        className="mt-0.5 text-lg font-light leading-none text-[#8B7355] transition-transform duration-300 group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <p className="tnr mt-4 max-w-2xl text-[14px] leading-[1.85] text-[#5A5A5A]">
                      {item.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>

            <div className="mt-16 max-w-3xl border-l-2 border-[#8B7355] bg-white p-8 lg:p-10">
              <p className={`${SEASONS} text-xl italic leading-[1.5] text-[#2C2C2C] md:text-2xl`}>
                A repayment figure is an estimate until a regulated adviser prices it against your
                circumstances.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            RELATED PAGES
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
