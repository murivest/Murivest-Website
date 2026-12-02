import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/sell';
const PAGE_NAME = 'Sell Commercial Property in the United Kingdom';

export const metadata: Metadata = {
  title: 'Sell Commercial Property in the United Kingdom | Murivest United Kingdom',
  description: 'Sell commercial property in the United Kingdom with Murivest Group Ltd — assessment, positioning, controlled marketing and transaction coordination.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/sell' },
  openGraph: {
    title: 'Sell Commercial Property in the United Kingdom | Murivest United Kingdom',
    description: 'Sell commercial property in the United Kingdom with Murivest Group Ltd — assessment, positioning, controlled marketing and transaction coordination.',
    url: 'https://murivest.com/united-kingdom/sell',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sell Commercial Property in the United Kingdom | Murivest United Kingdom',
    description: 'Sell commercial property in the United Kingdom with Murivest Group Ltd — assessment, positioning, controlled marketing and transaction coordination.',
  },
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', name: 'Murivest Group Ltd', url: SITE_URL, slogan: 'Principal Intelligence in Institutional Real Estate' },
    { '@type': 'WebPage', name: PAGE_NAME, url: `${SITE_URL}${PAGE_PATH}` },
    { '@type': 'CollectionPage', name: PAGE_NAME, url: `${SITE_URL}${PAGE_PATH}` },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'United Kingdom', item: `${SITE_URL}/united-kingdom` },
      { '@type': 'ListItem', position: 3, name: 'Sell', item: `${SITE_URL}/united-kingdom/sell` },
      { '@type': 'ListItem', position: 4, name: PAGE_NAME, item: `${SITE_URL}${PAGE_PATH}` },
    ] },
    { '@type': 'FAQPage', mainEntity: [
      { '@type': 'Question', name: 'What does it cost to sell commercial property through Murivest Group Ltd?', acceptedAnswer: { '@type': 'Answer', text: 'Terms are agreed in the mandate, in writing, before work begins. Murivest Group Ltd does not publish a standard scale, because instructions differ in scope — a single building, a portfolio and a confidential introduction are different pieces of work. The mandate records what the instruction covers, the basis of terms and the expenses the engagement may incur, so the position is transparent before anything starts.' } },
      { '@type': 'Question', name: 'Will Murivest Group Ltd value my property?', acceptedAnswer: { '@type': 'Answer', text: 'No informal valuation is offered. What Murivest Group Ltd provides is pricing guidance — a view of price formed from comparable evidence, the income the leases actually produce and the condition of the asset, with the assumptions stated. Where a formal valuation is required, it is obtained from the appropriate professional and stated explicitly with its basis, purpose and limitations. Views on price and yield are not formal valuations and must not be relied upon as such.' } },
      { '@type': 'Question', name: 'Can the sale be kept confidential?', acceptedAnswer: { '@type': 'Answer', text: 'Confidentiality is designed into the process rather than promised as absolute. Marketing can be controlled — particulars released only to qualified parties under confidentiality agreements, or an asset introduced off-market to authorised buyers. What a process can promise is that disclosure is deliberate: decided in advance, recorded, and matched to the owner’s objectives. Tenants, staff and competitors read the market, so the plan for what they will see is made before launch.' } },
      { '@type': 'Question', name: 'How long does a commercial disposal take?', acceptedAnswer: { '@type': 'Answer', text: 'It varies with the asset, the market and the buyer, and no timetable is promised at instruction. What a well-run process controls is drift: preparation completed before launch, buyers qualified before offers are invited, and the interval between offer and exchange given a structure the parties are held to. Where a sale is urgent, the honest advice may be that the market in question cannot be hurried, and what that means is discussed openly before the mandate is signed.' } },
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
const FOCUS =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B7355] focus-visible:ring-offset-2';

const BTN_ON_DARK = `inline-flex items-center justify-center px-8 py-4 bg-[#F8F7F4] text-[#0B3D2E] text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#C9A87C] hover:text-[#17251D] transition-colors duration-500 ${FOCUS}`;
const BTN_GHOST_DARK = `inline-flex items-center justify-center px-8 py-4 border border-white/40 text-[#F8F7F4] text-[11px] tracking-[0.2em] uppercase font-medium hover:border-[#C9A87C] hover:text-[#C9A87C] transition-colors duration-500 ${FOCUS}`;

const H1 = `${SEASONS} text-[2.1rem] leading-[1.12] tracking-[0.005em] text-[#F8F7F4] md:text-5xl lg:text-[3.4rem]`;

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

/* ─── PAGE CONTENT ────────────────────────────────────────────── */
const ROUTES: { title: string; desc: string; href: string }[] = [
  {
    title: 'Commercial property',
    desc: 'The sale process for general commercial assets, from preparation to completion.',
    href: '/united-kingdom/sell/commercial-property',
  },
  {
    title: 'Investment property',
    desc: 'Selling income-producing assets: covenant, income verification and investor marketing.',
    href: '/united-kingdom/sell/investment-property',
  },
  {
    title: 'Office building',
    desc: 'Office disposals, led by specification, occupancy and the lease schedule.',
    href: '/united-kingdom/sell/office-building',
  },
  {
    title: 'Retail investment',
    desc: 'Retail disposals, where the durability of the trade behind the rent leads.',
    href: '/united-kingdom/sell/retail-investment',
  },
  {
    title: 'Industrial property',
    desc: 'Industrial and logistics disposals, specification-led and marketed on two tracks.',
    href: '/united-kingdom/sell/industrial-property',
  },
  {
    title: 'Submit property',
    desc: 'The first, uncommitted step: submit an asset for disposal consideration.',
    href: '/united-kingdom/sell/submit-property',
  },
  {
    title: 'Confidential consultation',
    desc: 'A private conversation before any instruction, without obligation on either side.',
    href: '/united-kingdom/sell/confidential-consultation',
  },
];

const PRINCIPLES: { title: string; desc: string }[] = [
  {
    title: 'Assessed first',
    desc: 'Every disposal begins the same way: the asset is read as a buyer will read it.',
  },
  {
    title: 'Positioned on evidence',
    desc: 'Positioning is the choice of which buyer pool the asset addresses first, and which evidence leads the particulars.',
  },
  {
    title: 'Marketed under control',
    desc: 'Marketing is run under control: what is published, where, to whom and on what terms.',
  },
  {
    title: 'Completed with the documents in order',
    desc: 'A disposal is finished when the documents are as ordered as the asset was at assessment.',
  },
];

const FAQS = [
  {
    question: 'What does it cost to sell commercial property through Murivest Group Ltd?',
    answer:
      'Terms are agreed in the mandate, in writing, before work begins. Murivest Group Ltd does not publish a standard scale, because instructions differ in scope — a single building, a portfolio and a confidential introduction are different pieces of work. The mandate records what the instruction covers, the basis of terms and the expenses the engagement may incur, so the position is transparent before anything starts.',
  },
  {
    question: 'Will Murivest Group Ltd value my property?',
    answer:
      'No informal valuation is offered. What Murivest Group Ltd provides is pricing guidance — a view of price formed from comparable evidence, the income the leases actually produce and the condition of the asset, with the assumptions stated. Where a formal valuation is required, it is obtained from the appropriate professional and stated explicitly with its basis, purpose and limitations. Views on price and yield are not formal valuations and must not be relied upon as such.',
  },
  {
    question: 'Can the sale be kept confidential?',
    answer:
      'Confidentiality is designed into the process rather than promised as absolute. Marketing can be controlled — particulars released only to qualified parties under confidentiality agreements, or an asset introduced off-market to authorised buyers. What a process can promise is that disclosure is deliberate: decided in advance, recorded and matched to the owner’s objectives. Tenants, staff and competitors read the market, so the plan for what they will see is made before launch.',
  },
  {
    question: 'How long does a commercial disposal take?',
    answer:
      'It varies with the asset, the market and the buyer, and no timetable is promised at instruction. What a well-run process controls is drift: preparation completed before launch, buyers qualified before offers are invited, and the interval between offer and exchange given a structure the parties are held to. Where a sale is urgent, the honest advice may be that the market in question cannot be hurried, and what that means is discussed openly before the mandate is signed.',
  },
];

export default function SellHubPage() {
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
              <span className="text-white/80">Sell</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Sell</Eyebrow>
              <h1 className={H1}>Sell Commercial Property in the United Kingdom</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Selling commercial property in the United Kingdom is the disposal of offices,
                retail premises, industrial and logistics buildings and mixed-use assets — as
                income-producing investments, as occupier lots or for repositioning.
              </p>
            </div>
            <div className="hero-reveal-delayed mt-10 flex flex-wrap gap-4">
              <Link href="/united-kingdom/sell/submit-property" className={BTN_ON_DARK}>
                Submit a property for consideration
              </Link>
              <Link href="/united-kingdom/services/disposal-advisory" className={BTN_GHOST_DARK}>
                Explore the disposal advisory service
              </Link>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            DARK MANIFESTO — owner-side principles
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Disposal by mandate</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl italic`}>
              A disposal is run on evidence: the price follows the documents, not the other way
              round.
            </h2>
            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Murivest Group Ltd runs disposals by mandate for private, corporate and
                  institutional owners: assessed first, positioned on evidence, marketed under
                  control and completed with the documents in order.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  This page sets out the disposal process stage by stage, and links the pages
                  that carry each asset class in detail.
                </p>
              </div>
              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {PRINCIPLES.map((pr) => (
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
            DISPOSAL ROUTES — numbered index
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Sell section</Eyebrow>
              <h2 className={H2}>Sell section pages</h2>
            </div>
            <div className="mt-14">
              {ROUTES.map((r, i) => (
                <IndexRow
                  key={r.href}
                  n={i + 1}
                  title={r.title}
                  desc={r.desc}
                  href={r.href}
                  last={i === ROUTES.length - 1}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            I — ASSET ASSESSMENT
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Starting point</Eyebrow>
              <h2 className={H2}>Asset assessment</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                Every disposal begins the same way: the asset is read as a buyer will read it.
                That means the interest actually held — freehold, leasehold or an interest in
                between — and the title that evidences it; the leases and tenancies behind the
                income, with their terms, reviews, breaks and obligations; the covenant of each
                occupier; the condition of the building and its compliance position; and the
                costs the asset carries, from service charges to voids to planned works. None of
                this is judgemental. It is the record a buyer will price, and it is better
                assembled by the owner than discovered by the buyer.
              </p>
              <p>
                The purpose of assessment is not to praise the asset but to establish what the
                evidence supports. Gaps surface here — a licence missing from the file, a
                service charge account that will not reconcile, a lease whose break falls inside
                the disposal window — and each one found at assessment costs an afternoon rather
                than a transaction. Where a document cannot be found, its absence is stated; a
                record with honest gaps is stronger in negotiation than one whose gaps a buyer
                discovers.
              </p>
              <p>
                The output is a plain statement of what is being sold: the interest, the income,
                the obligations and the record behind them. Everything that follows —
                positioning, pricing guidance, marketing, the memorandum itself — is built on
                that statement. It is why the stage is never skipped, however well the asset is
                already understood.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            II — INVESTMENT POSITIONING
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Positioning</Eyebrow>
              <h2 className={H2}>Investment positioning</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                The same building can be sold in more than one way. A fully let asset with
                staggered expiries is presented as an investment, priced on the durability of
                its income; a vacant building is presented to occupiers and repositioning buyers
                on its space and its optionality; a partly let estate can lead on either story,
                provided the numbers behind it are stated. Positioning is the choice of which
                buyer pool the asset addresses first, and which evidence leads the particulars.
              </p>
              <p>
                The choice is made on evidence rather than preference. The leases decide what
                the income story can claim; the specification and the planning position decide
                what the alternative-use story can claim; and the market decides which pool is
                deeper for the asset in question. What positioning avoids is the mixed message —
                an asset presented as an income and an opportunity at once usually convinces
                neither audience, because each reads the other’s presence as a weakness.
              </p>
              <p>
                For many owners the aspiration behind a disposal is worth naming plainly. Wealth
                that sits in buildings is released by selling them well: capital for the next
                acquisition, income for retirement, a family estate reorganised so that what
                reaches the next generation arrives with its documents in order. A disposal run
                on evidence serves that ambition; one run on hope stalls in the market, and a
                stale process is visible to buyers in ways that never favour the seller.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            III — MARKET ANALYSIS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Intelligence</Eyebrow>
              <h2 className={H2}>Market analysis</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                Before an asset is launched, the market around it is read. The comparables are
                assembled — what similar assets, with similar leases and covenants, have
                achieved — and the buyer pools for the asset class and lot size are examined:
                who is buying, on what criteria and with what financing conditions. The depth of
                those pools, more than any single figure, shapes how a disposal is timed and to
                whom it is first shown.
              </p>
              <p>
                Murivest Group Ltd keeps this analysis grounded in sources rather than
                assertions. Market commentary in published form lives on the{' '}
                <Link
                  href="/united-kingdom/research"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  research
                </Link>{' '}
                and{' '}
                <Link
                  href="/united-kingdom/market-outlook"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  market outlook
                </Link>{' '}
                pages of this site; where a disposal narrative needs a figure, the figure is
                sourced and dated there or it is not used. A seller’s particulars carry no
                obligation to be optimistic, and buyers discount narratives that outrun their
                evidence.
              </p>
              <p>
                Timing is treated as a question rather than an assumption. The calendar a
                disposal follows is set by the market’s answer — how deep the buyer pool is, how
                the asset sits against newer stock, what the financing conditions allow — read
                at assessment and revisited as the process runs. An owner’s preference sets the
                direction; the market sets the speed.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IV — BUYER IDENTIFICATION
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Buyers</Eyebrow>
              <h2 className={H2}>Buyer identification</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                Buyer pools differ by asset, and the difference is structural. Institutions and
                funds acquire stable income against mandates; private investors and family
                holdings acquire smaller lots and shorter incomes; property companies and
                developers acquire repositioning and alternative use; occupiers acquire the
                buildings their operations need. Each pool reads a different page of the same
                asset, which is why identification precedes marketing rather than follows it.
              </p>
              <p>
                Identification maps the asset to the pools most likely to transact: a shortlist
                of counterparties whose mandate, scale and record fit what is being sold. The
                map governs sequencing as well. Some owners authorise a controlled introduction
                to a small number of qualified parties before any open launch, whilst others
                prefer breadth from the outset; the choice belongs to the owner, and it is made
                deliberately rather than by default.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            V — CONFIDENTIAL MARKETING
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Control</Eyebrow>
              <h2 className={H2}>Confidential marketing</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                Marketing is run under control: what is published, where, to whom and on what
                terms. The published listing, the controlled release of particulars under a
                confidentiality agreement and the off-market introduction are different
                instruments with different exposures, and each is chosen for what it gives the
                owner. The objective is not secrecy for its own sake; it is matching exposure to
                the owner’s objectives, because tenants, staff and competitors read the market
                too.
              </p>
              <p>
                Published availability appears on the{' '}
                <Link
                  href="/united-kingdom/listings"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  listings pages
                </Link>{' '}
                of this site from the managed dataset, as instructions permit. Discreet
                engagements run outside the open record under owner authorisation, and the{' '}
                <Link
                  href="/united-kingdom/listings/off-market"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  off-market
                </Link>{' '}
                page explains the disclosure controls that govern them. Both routes are genuine,
                and neither is the default; the mandate decides.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VI — INFORMATION MEMORANDA
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>The record</Eyebrow>
              <h2 className={H2}>Information memoranda</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                The information memorandum is the document a serious buyer relies on. It states
                what the asset is and the interest being sold; the lease schedule and the
                covenant behind each rent; the income and its history; the costs the asset
                carries; the condition and compliance position; and the matters a buyer will
                want to verify in due diligence. It is written from the record assembled at
                assessment, not from a template.
              </p>
              <p>
                The discipline in a memorandum is sourcing. Facts come from documents; where a
                figure is an estimate or a target it is labelled as one; forecasts are not
                presented as facts, and nothing is presented as a formal valuation. The
                memorandum is also the first test of the process — a buyer who finds that the
                documents match the memorandum proceeds with confidence, and a buyer who finds
                embellishment discounts everything that follows it.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VII — NDA AND KYC
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Verification</Eyebrow>
              <h2 className={H2}>NDA and KYC</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                Confidential material is released only under a confidentiality agreement, which
                sets what may be shared, with whom, for what purpose and what happens to the
                documents when the conversation ends. The instrument is signed before sensitive
                information moves, and it is honoured afterwards — including where a bidder does
                not proceed.
              </p>
              <p>
                Counterparties are identified and, where an engagement advances, verified. Buyers
                pass KYC and AML checks — the standard Murivest Group Ltd applies to its own
                clients, as institutional real estate applies across the market — before they
                are taken further into a process. The checks are administrative rather than
                onerous, and they protect both parties: the seller from unknown counterparties,
                and the transaction from questions that surface at the worst moment.
              </p>
              <p>
                Proof of funds and decision authority are established before offers are invited
                rather than after they are received, and that discipline belongs to this stage.
                A bidder who cannot evidence capacity is identified before the owner’s
                expectations are built around them.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VIII — BUYER QUALIFICATION
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Qualification</Eyebrow>
              <h2 className={H2}>Buyer qualification</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                Not every enquirer is a buyer, and the difference is established early.
                Qualification tests capacity to fund and the source of that funding; the track
                record of completing transactions of the kind in view; the decision chain behind
                the offer — who signs, and how long that takes; and the conditions the bidder
                intends to attach. The questions are direct because the cost of not asking them
                is paid later, in drift.
              </p>
              <p>
                Qualification protects the process from the failure mode that wastes most time:
                a market of parties who enquire warmly and transact never. One bidder kept
                genuinely engaged, with its capacity evidenced and its conditions understood, is
                worth more to an owner than five casual ones; and a second qualified bidder,
                held properly, is the discipline that keeps the first honest. Murivest Group Ltd
                qualifies counterparties on the owner’s behalf and reports the position plainly,
                including where a party should not proceed.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IX — OFFER EVALUATION
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Offers</Eyebrow>
              <h2 className={H2}>Offer evaluation</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                Offers are compared on terms, not on headline figures alone. The price is read
                against the evidence assembled at assessment; the conditions are examined for
                substance — financing arranged or merely intended, survey rights and their
                scope, approvals the bidder needs from elsewhere; the timing the offer assumes;
                and the assumptions the offer makes about the income, the costs and the works. A
                lower offer with cleaner terms is frequently the better transaction, and the
                analysis exists to show when that is so.
              </p>
              <p>
                The evaluation is written down. The owner sees what each offer commits, what
                each assumes and where each could fail, and the recommendation is made on that
                record rather than in the room. Where an offer is preferred, heads of terms
                record it: the price and its basis, the conditions, the exclusivity, the
                timetable and the matters to be confirmed in due diligence. Heads of terms do
                not complete a sale; they organise what remains.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            X — TRANSACTION COORDINATION
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Completion</Eyebrow>
              <h2 className={H2}>Transaction coordination</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                From heads of terms to completion, the process is coordinated rather than
                commanded. Solicitors conduct the legal work; surveys and specialist reporting
                run alongside; and Murivest Group Ltd keeps the timetable honest, the
                information flowing from the data room rather than reconstructed under pressure,
                and each party attached to the parts of the process it owns. Coordination is the
                difference between a transaction that moves and one that merely continues.
              </p>
              <p>
                Due diligence in a property disposal covers title, the leases and their history,
                statutory compliance and condition. Jurisdiction matters are confirmed during
                the work rather than assumed at the outset, because England, Wales, Scotland and
                Northern Ireland each carry their own property law, land registration and
                transaction tax framework. The same discipline applies to the taxes around a
                disposal, which are raised with the owner’s professional advisers early enough
                to be planned for rather than discovered late.
              </p>
              <p>
                Exchange and completion close the process: contracts exchanged, completion
                settled, proceeds and paperwork in order. The record of what was done — the
                assessment, the memorandum, the qualification notes — remains useful afterwards,
                for tax reporting, for the next transaction and for whoever inherits the
                ownership. A disposal is finished when the documents are as ordered as the asset
                was at assessment.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            XI — FAQ
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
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
