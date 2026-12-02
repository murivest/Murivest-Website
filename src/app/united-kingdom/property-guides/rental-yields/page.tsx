/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — UNITED KINGDOM · RENTAL YIELDS (guide + calculator)

   Restyled to align 1:1 with the delivered United Kingdom hub page: dark page
   hero, quiet manifesto, calculator panel with hairline form chrome and KVTable
   results, details/summary FAQ, concierge close. All original content, JSON-LD,
   searchParams handling, parsing, formulas and caveats preserved verbatim.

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
const PAGE_PATH = '/united-kingdom/property-guides/rental-yields';
const PAGE_NAME = 'Rental Yields';

export const metadata: Metadata = {
  title: 'Rental Yields in the UK | Murivest United Kingdom',
  description: 'Gross and net rental yield explained with a calculator that keeps every assumption visible, and the risks that sit between an estimate and a rent received.',
  alternates: { canonical: `${SITE_URL}${PAGE_PATH}` },
  openGraph: {
    title: 'Rental Yields in the UK | Murivest United Kingdom',
    description: 'Gross and net rental yield explained with a calculator that keeps every assumption visible, and the risks that sit between an estimate and a rent received.',
    url: `${SITE_URL}${PAGE_PATH}`,
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rental Yields in the UK | Murivest United Kingdom',
    description: 'Gross and net rental yield explained with a calculator that keeps every assumption visible, and the risks that sit between an estimate and a rent received.',
  },
};

const FAQ_ITEMS = [
  {
    q: 'What is the difference between gross and net yield?',
    a: 'Gross yield compares the annual rent with the price and ignores costs entirely; net yield deducts the annual operating costs first. The gap between them is the cost base doing its work, which is why the calculator shows the two measures separately rather than merging them. Both are estimates: they rest on the figures entered, not on a contracted rent or a quoted cost base.',
  },
  {
    q: 'Is a higher yield always the better investment?',
    a: 'No. A yield is a ratio of the figures entered, and the risk that stands behind a rent — voids, arrears, condition, covenant strength, management burden — does not appear in the ratio. A yield that stands out from its comparables is usually carrying something, and diligence is how the something is found. The calculator is a discipline for assumptions, not a verdict on an asset.',
  },
  {
    q: 'Does the calculator include mortgage costs?',
    a: 'No. The inputs are property-level — price, rent and operating costs — and borrowing sits outside them. Financing changes the position materially, and the cost of debt depends on the facility rather than on the property alone. Murivest Group Ltd is not a mortgage adviser; where borrowing is part of the plan, the lending questions are taken to a regulated mortgage adviser, and the analysis combines the two afterwards.',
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
    { '@type': 'FAQPage', mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })) },
  ],
};

function parseFigure(raw: string): number | null {
  const cleaned = raw.replace(/[,£\s]/g, '');
  if (cleaned.length === 0) return null;
  if (!/^\d+(\.\d+)?$/.test(cleaned)) return null;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
}

function formatGBP(v: number): string {
  const whole = Math.round(v);
  const grouped = Math.abs(whole).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return (whole < 0 ? '-£' : '£') + grouped;
}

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
    title: 'Property ownership costs',
    desc: 'The cost base that separates a gross estimate from a net one.',
    href: '/united-kingdom/property-guides/property-ownership-costs',
  },
  {
    tag: 'Guide',
    title: 'Hidden property costs',
    desc: 'The acquisition-side costs that precede any yield at all.',
    href: '/united-kingdom/property-guides/hidden-property-costs',
  },
  {
    tag: 'Guide',
    title: 'Mortgage guide',
    desc: 'Borrowing as process and discipline, with the boundaries of our role stated.',
    href: '/united-kingdom/property-guides/mortgage-guide',
  },
  {
    tag: 'Route',
    title: 'Invest — buy-to-let',
    desc: 'The investor view of the route, with income analysed against costs.',
    href: '/united-kingdom/invest/buy-to-let',
  },
  {
    tag: 'Route',
    title: 'Buying to let',
    desc: 'The acquisition-side view of the buy-to-let route.',
    href: '/united-kingdom/buy/buy-to-let',
  },
  {
    tag: 'Engagement',
    title: 'Contact the United Kingdom desk',
    desc: 'Yield questions, requirements and enquiries received directly.',
    href: '/united-kingdom/contact',
  },
];

export default async function RentalYieldsGuidePage({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const sp = await searchParams;
  const priceRaw = typeof sp.price === 'string' ? sp.price : '';
  const rentRaw = typeof sp.rent === 'string' ? sp.rent : '';
  const costsRaw = typeof sp.costs === 'string' ? sp.costs : '';

  const price = parseFigure(priceRaw);
  const rent = parseFigure(rentRaw);
  const costs = costsRaw.trim().length === 0 ? 0 : parseFigure(costsRaw);
  const costsGiven = costsRaw.trim().length > 0 && costs !== null;

  let grossYield: number | null = null;
  let netYield: number | null = null;
  let priceUsed = 0;
  let rentUsed = 0;
  let costsUsed = 0;
  if (price !== null && rent !== null && costs !== null && price > 0 && rent > 0) {
    priceUsed = price;
    rentUsed = rent;
    costsUsed = costs;
    grossYield = ((rent * 12) / price) * 100;
    netYield = ((rent * 12 - costs) / price) * 100;
  }

  const resultRows: Array<[string, string]> = [];
  if (grossYield !== null && netYield !== null) {
    resultRows.push(['Gross yield', `${grossYield.toFixed(1)}% (Estimate)`]);
    resultRows.push(['Net yield', `${netYield.toFixed(1)}% (Estimate)`]);
    resultRows.push(['Purchase price', `${formatGBP(priceUsed)} (Estimate)`]);
    resultRows.push(['Monthly rent', `${formatGBP(rentUsed)} (Estimate)`]);
    resultRows.push(['Annual operating costs', costsGiven ? `${formatGBP(costsUsed)} (Estimate)` : '£0 — not supplied (Estimate)']);
  }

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
              <span className="text-white/80">Rental yields</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Property guides</Eyebrow>
              <h1 className={H1}>Rental Yields</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Rental yield is the relationship between the rent a property earns and the capital
                it costs, expressed as a percentage: gross yield counts the rent alone, and net
                yield counts it after the costs of holding. Both are estimates until a rent is
                contracted and the costs are known, and this page keeps that distinction visible
                throughout.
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
            I — GROSS YIELD, DEFINED (manifesto)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Gross yield</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>
              Gross yield, defined
            </h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  It defines the two measures, provides a calculator whose assumptions stay beside
                  every result, and describes what a yield cannot say about the risk behind the
                  rent.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Gross yield is the annual rent of a property divided by its price, expressed as
                  a percentage, with nothing else subtracted. It is the first screen an investor
                  applies because it is simple: one income figure, one capital figure, one ratio.
                  Comparisons between properties, between areas and between moments in time can all
                  be made on it, and a figure that cannot be computed from two inputs cannot
                  mislead anyone about where it came from.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  The simplicity is also the limitation. Gross yield counts no cost at all — no
                  management, no compliance, no maintenance, no voids, no insurance — and every one
                  of those exists. It is the opening question rather than the answer, and it is
                  followed by the net measure below, which is where the cost base is allowed into
                  the arithmetic. An analysis that stops at the gross figure has not yet said
                  anything about the property’s economics; it has only said something about its
                  price and its headline rent.
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {[
                    {
                      title: 'Gross yield',
                      desc: 'Annual rent divided by price, with nothing else subtracted.',
                    },
                    {
                      title: 'Net yield',
                      desc: 'Annual rent after the annual operating costs, divided by price.',
                    },
                    {
                      title: 'The gap',
                      desc: 'The cost base doing its work — two properties with the same gross yield can sit far apart on the net measure.',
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
            II — NET YIELD
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Net yield</Eyebrow>
              <h2 className={H2}>Net yield, and why the gap matters</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Net yield is the annual rent after the annual operating costs, divided by the
                  price, expressed as a percentage. The costs it deducts are the ones the{' '}
                  <Link href="/united-kingdom/property-guides/property-ownership-costs" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    ownership costs
                  </Link>{' '}
                  page sets out — management, compliance, maintenance, insurance and the allowance
                  a careful owner makes for voids — and the gap between the gross figure and the
                  net one is the cost base doing its work. Two properties with the same gross yield
                  can sit far apart on the net measure, and the difference is the whole of the
                  investment case.
                </p>
                <p>
                  The gap matters for a second reason that runs through every analysis the desk
                  produces: a rent is an estimate until a tenancy agreement or a lease makes it
                  contracted. A target rent is a target; an appraised rent is an appraisal; a
                  contracted rent is the only one that pays the bills. Estimated rental income and
                  contracted rental income are never presented as the same thing here, and the
                  calculator below follows the same rule — every figure it returns is an estimate
                  built on the assumptions entered, labelled as such and visible beside the result.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            III — RENTAL YIELD CALCULATOR (P6)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Calculator</Eyebrow>
              <h2 className={H2}>Rental yield calculator</h2>
              <div className={`${BODY} mt-6`}>
                <p>
                  The calculator runs on this page itself: the figures are submitted as form data,
                  computed with plain arithmetic on the server and returned with every assumption
                  restated beside the result. Nothing is stored and nothing is fetched from a
                  database — the estimate is only as honest as the inputs entered. Transaction tax
                  is deliberately not computed here, because taxes are calculated from the official
                  government calculators for the specific transaction, not from coded rates.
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
                  <label htmlFor="yield-price" className="mb-2 block text-[10px] font-medium uppercase tracking-[0.25em] text-[#5A5A5A]">
                    Property price
                  </label>
                  <input
                    id="yield-price"
                    name="price"
                    type="text"
                    defaultValue={priceRaw}
                    inputMode="decimal"
                    autoComplete="off"
                    className="w-full border-b border-[#E5E2DC] bg-transparent px-1 py-3 text-[14px] text-[#2C2C2C] placeholder:text-[#5A5A5A]/50 focus:border-[#8B7355] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="yield-rent" className="mb-2 block text-[10px] font-medium uppercase tracking-[0.25em] text-[#5A5A5A]">
                    Monthly rent
                  </label>
                  <input
                    id="yield-rent"
                    name="rent"
                    type="text"
                    defaultValue={rentRaw}
                    inputMode="decimal"
                    autoComplete="off"
                    className="w-full border-b border-[#E5E2DC] bg-transparent px-1 py-3 text-[14px] text-[#2C2C2C] placeholder:text-[#5A5A5A]/50 focus:border-[#8B7355] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="yield-costs" className="mb-2 block text-[10px] font-medium uppercase tracking-[0.25em] text-[#5A5A5A]">
                    Annual operating costs
                  </label>
                  <input
                    id="yield-costs"
                    name="costs"
                    type="text"
                    defaultValue={costsRaw}
                    inputMode="decimal"
                    autoComplete="off"
                    className="w-full border-b border-[#E5E2DC] bg-transparent px-1 py-3 text-[14px] text-[#2C2C2C] placeholder:text-[#5A5A5A]/50 focus:border-[#8B7355] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <button type="submit" className={BTN_PRIMARY}>Calculate yields</button>
                </div>
              </form>
              <p className="tnr border-t border-[#E5E2DC] px-8 py-6 text-[12px] leading-[1.8] text-[#5A5A5A] lg:px-10">
                All three figures are inputs in pounds: the property price, the monthly rent
                expected, and, optionally, the annual operating costs of holding the property.
                Gross yield counts the rent alone; net yield counts it after the annual operating
                costs entered. If the costs field is left empty, the net measure assumes no
                operating costs, and the assumption is restated beside every result. When a valid
                price and rent are entered, the results appear beneath the form; otherwise the form
                returns without a result.
              </p>
              {resultRows.length > 0 ? (
                <div className="border-t border-[#E5E2DC] bg-[#F8F7F4] px-8 py-8 lg:px-10">
                  <KVTable rows={resultRows.map(([k, v]) => ({ k, v }))} />
                  <p className="tnr mt-6 text-[12px] leading-[1.8] text-[#5A5A5A]">
                    Gross and net yield are shown separately. All assumptions are visible.
                    Estimates only; not a guarantee of rental performance.
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IV — HOW THE ASSUMPTIONS MOVE THE RESULT
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Sensitivity</Eyebrow>
              <h2 className={H2}>How the assumptions move the result</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Each input moves the result in a direction the reader can reason about without
                  arithmetic. The purchase price divides both measures, so a price paid above the
                  evidence suppresses both yields at once — a rent cannot be raised to rescue a
                  price that was too high. The monthly rent lifts both measures in proportion to
                  the price, and it is the input most exposed to wishful thinking, because the rent
                  a property might achieve and the rent a tenant will actually sign for are
                  different figures until a tenancy makes them the same.
                </p>
                <p>
                  The annual operating costs move only the net measure, and they are the reason
                  gross and net are shown separately: a gross yield that flatters and a net yield
                  that does not is the commonest shape an over-optimistic estimate takes. Voids
                  belong in the same discussion even though the calculator cannot see them — a
                  vacancy is a month of rent that never arrives, and a rent entered without any
                  allowance for it overstates the position from the first line. The discipline is
                  to enter the assumptions as they would actually bind, not as they would flatter.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            V — YIELDS AND RISK
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Yields and risk</Eyebrow>
              <h2 className={H2}>Yields and risk</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  The relationship between yield and risk is qualitative but consistent: a yield
                  that stands above its comparables is usually carrying something the ratio cannot
                  show. The something may be condition, tenure complications, a weak covenant, thin
                  demand or a management burden the headline rent does not fund. The yield is a
                  summary, and the diligence examines what the summary summarised — that is the
                  order of operations in any acquisition the desk runs.
                </p>
                <p>
                  Risk also travels in the other direction: a modest yield on a sound covenant in a
                  deep market can be the more durable income, because the rent is collected and the
                  costs are known. Nothing about a yield is promised by its level alone — the figure
                  rests on the assumptions beside it, and the assumptions rest on facts that are
                  verified rather than hoped. That is why the figures on this page are labelled as
                  estimates and why the desk states gross and net separately in every analysis it
                  produces.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VI — JURISDICTION
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Jurisdiction</Eyebrow>
              <h2 className={H2}>Which jurisdiction the letting rules follow</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Letting regulation differs across the United Kingdom: tenancy law, deposit
                  regimes, licensing and property standards are national matters, and the rules
                  that govern a letting are those of the jurisdiction in which the property stands.
                  An income position is underwritten against the letting law of the property’s own
                  nation, and the estimates that survive underwriting are the ones that respect it.
                </p>
                <p>
                  One published change deserves quotation rather than paraphrase. In England, the
                  new tenancy regime under the Renters’ Rights Act took effect on 1 May 2026. The
                  change is stated here as published; its practical effect on a specific letting is
                  a matter for the legislation itself and for professional advice, and the letting
                  law of Scotland, Wales and Northern Ireland differs from the English regime in its
                  own ways.
                </p>
              </div>
              <ul className="tnr mt-8 max-w-2xl space-y-3 text-[14px] leading-[1.9] text-[#5A5A5A]">
                <li className="flex gap-4">
                  <span className="mt-[0.85em] h-[1px] w-6 shrink-0 bg-[#C9A87C]" aria-hidden="true" />
                  <span>Source: House of Commons Library</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VII — RISKS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Risks</Eyebrow>
              <h2 className={H2}>Risks and considerations</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Voids, arrears, compliance and financing mismatch are the four exposures an
                  investor underwrites when a yield is entered. Voids: the costs of holding continue
                  without income, and the yield that looked adequate at full occupation thins with
                  every empty month. Arrears: rent that stops arriving is a cost in time and in
                  recovery, and the covenant behind the rent is examined before the rent is relied
                  upon. Compliance: the obligations of a let property move with policy, and the net
                  measure is net only if the budget absorbs them.
                </p>
                <p>
                  Financing mismatch is the exposure most often discovered late: borrowing
                  structured against one assumption — rent level, rate, term — can fail quietly
                  against another. Murivest Group Ltd is not a mortgage adviser, and where debt is
                  part of the acquisition, the lending questions are taken to a regulated mortgage
                  adviser before the offer rather than after it. The calculator here is deliberately
                  property-level, because mixing property arithmetic with financing arithmetic is
                  how the two get confused.
                </p>
              </div>
            </div>

            <div className="mt-16 max-w-3xl border-l-2 border-[#8B7355] bg-white p-8 lg:p-10">
              <p className={`${SEASONS} text-xl italic leading-[1.5] text-[#2C2C2C] md:text-2xl`}>
                An estimate is not a contract, and a ratio is not a verdict.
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
                <h2 className={`${H2} mb-6`}>Questions about yields</h2>
                <p className={BODY}>
                  Three of the questions the desk answers most often about yields are answered
                  here. The{' '}
                  <Link href="/united-kingdom/faq" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    frequently asked questions
                  </Link>{' '}
                  page carries the wider set, and the contact desk receives the rest directly.
                </p>
              </div>

              <div className="lg:col-span-8">
                {FAQ_ITEMS.map((item) => (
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
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            RELATED PAGES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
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
