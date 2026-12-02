import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/sell/commercial-property';
const PAGE_NAME = 'Selling commercial property in the United Kingdom';

export const metadata: Metadata = {
  title: 'Selling Commercial Property in the United Kingdom | Murivest United Kingdom',
  description: 'How commercial property is sold in the United Kingdom — preparation, pricing guidance, marketing, buyer qualification and transaction stages, by mandate.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/sell/commercial-property' },
  openGraph: {
    title: 'Selling Commercial Property in the United Kingdom | Murivest United Kingdom',
    description: 'How commercial property is sold in the United Kingdom — preparation, pricing guidance, marketing, buyer qualification and transaction stages, by mandate.',
    url: 'https://murivest.com/united-kingdom/sell/commercial-property',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Selling Commercial Property in the United Kingdom | Murivest United Kingdom',
    description: 'How commercial property is sold in the United Kingdom — preparation, pricing guidance, marketing, buyer qualification and transaction stages, by mandate.',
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
      { '@type': 'ListItem', position: 3, name: 'Sell', item: `${SITE_URL}/united-kingdom/sell` },
      { '@type': 'ListItem', position: 4, name: PAGE_NAME, item: `${SITE_URL}${PAGE_PATH}` },
    ] },
    { '@type': 'FAQPage', mainEntity: [
      { '@type': 'Question', name: 'What does it cost to sell commercial property through Murivest Group Ltd?', acceptedAnswer: { '@type': 'Answer', text: 'Terms are agreed in the mandate, in writing, before work begins. Murivest Group Ltd does not publish a standard scale, because instructions differ in scope — a single building, a portfolio and a confidential introduction are different pieces of work. The mandate records what the instruction covers, the basis of terms and the expenses the engagement may incur, so the position is transparent before anything starts.' } },
      { '@type': 'Question', name: 'Will Murivest Group Ltd value my property?', acceptedAnswer: { '@type': 'Answer', text: 'No informal valuation is offered. What Murivest Group Ltd provides is pricing guidance — a view of price formed from comparable evidence, the income the leases actually produce and the condition of the asset, with the assumptions stated. Where a formal valuation is required, it is obtained from the appropriate professional and stated explicitly with its basis, purpose and limitations. Views on price and yield are not formal valuations and must not be relied upon as such.' } },
      { '@type': 'Question', name: 'Can the sale be kept confidential?', acceptedAnswer: { '@type': 'Answer', text: 'Confidentiality is designed into the process rather than promised as absolute. Marketing can be controlled — particulars released only to qualified parties under confidentiality agreements, or an asset introduced off-market to authorised buyers. What a process can promise is that disclosure is deliberate: decided in advance, recorded and matched to the owner’s objectives.' } },
      { '@type': 'Question', name: 'What documents does an owner prepare before selling?', acceptedAnswer: { '@type': 'Answer', text: 'The record a buyer will test: title documents for the interest held, the lease or tenancy schedule, service charge accounts, compliance certificates, the history of works and the planning position. None of it needs to be perfect at submission — gaps are stated as gaps — but the closer the record is to complete, the faster qualification moves and the fewer surprises due diligence finds.' } },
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
const PRINCIPLES: { title: string; desc: string }[] = [
  {
    title: 'Record first',
    desc: 'No asset goes to market until the particulars, the memorandum and the supporting documents agree with one another.',
  },
  {
    title: 'Evidence-led pricing',
    desc: 'A view of price is formed from evidence, and the evidence is stated with the view.',
  },
  {
    title: 'Controlled exposure',
    desc: 'Marketing decides who sees the asset and on what terms.',
  },
  {
    title: 'Qualified buyers',
    desc: 'Buyers are identified and verified before offers are invited.',
  },
];

const DOCUMENT_RECORD: { k: string; v: string }[] = [
  {
    k: 'Title documents',
    v: 'Title documents for the interest held.',
  },
  {
    k: 'Lease schedule',
    v: 'The lease or tenancy schedule with its terms, reviews, breaks and obligations.',
  },
  {
    k: 'Service charge',
    v: 'Service charge accounts and the history of recoveries.',
  },
  {
    k: 'Compliance',
    v: 'Compliance certificates and statutory records.',
  },
  {
    k: 'Planning',
    v: 'The planning position and any consents that run with the property.',
  },
  {
    k: 'Works',
    v: 'The history of works, both completed and planned.',
  },
];

const STAGES: { title: string; desc: string }[] = [
  {
    title: 'Instruction',
    desc: 'The mandate is agreed and recorded in writing: scope, basis of terms and the expenses the engagement may incur.',
  },
  {
    title: 'Preparation',
    desc: 'The document record is assembled; gaps are closed or stated; the particulars and memorandum are built from verified documents.',
  },
  {
    title: 'Launch',
    desc: 'The asset is released on the track chosen at instruction — published listing, controlled release, or off-market introduction.',
  },
  {
    title: 'Qualification',
    desc: 'Enquirers are identified and verified; capacity, source of funds and decision chains are tested before offers are invited.',
  },
  {
    title: 'Offers',
    desc: 'Offers are compared on terms and evidence, recorded in writing, and a preferred offer is recommended on the record.',
  },
  {
    title: 'Heads of terms',
    desc: 'The preferred transaction is documented: price and its basis, conditions, exclusivity and timetable.',
  },
  {
    title: 'Due diligence',
    desc: 'Title, leases, statutory compliance and condition are examined from the data room, with questions answered from the record.',
  },
  {
    title: 'Exchange and completion',
    desc: 'Contracts are exchanged, completion settles the transaction, and the proceeds and paperwork are left in order.',
  },
];

const RELATED: { tag: string; title: string; desc: string; href: string }[] = [
  {
    tag: 'Sell section',
    title: 'Investment property',
    desc: 'Selling income-producing assets — covenant, income verification and investor marketing.',
    href: '/united-kingdom/sell/investment-property',
  },
  {
    tag: 'Sell section',
    title: 'Office building',
    desc: 'Office disposals, led by specification, occupancy and the lease schedule.',
    href: '/united-kingdom/sell/office-building',
  },
  {
    tag: 'Sell section',
    title: 'Retail investment',
    desc: 'Retail disposals, where the durability of the trade behind the rent leads.',
    href: '/united-kingdom/sell/retail-investment',
  },
  {
    tag: 'Sell section',
    title: 'Industrial property',
    desc: 'Industrial and logistics disposals, specification-led and marketed on two tracks.',
    href: '/united-kingdom/sell/industrial-property',
  },
  {
    tag: 'Sell section',
    title: 'Sell section',
    desc: 'The disposal process as a whole, from asset assessment to transaction coordination.',
    href: '/united-kingdom/sell',
  },
  {
    tag: 'Sell section',
    title: 'Submit property',
    desc: 'The first, uncommitted step: submit an asset for disposal consideration.',
    href: '/united-kingdom/sell/submit-property',
  },
  {
    tag: 'Sell section',
    title: 'Confidential consultation',
    desc: 'A private conversation before any instruction, without obligation on either side.',
    href: '/united-kingdom/sell/confidential-consultation',
  },
  {
    tag: 'Buy section',
    title: 'Buying commercial property',
    desc: 'The buyer’s side of the same transaction, from requirement to exchange.',
    href: '/united-kingdom/buy/commercial-property',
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
    question: 'What documents does an owner prepare before selling?',
    answer:
      'The record a buyer will test: title documents for the interest held, the lease or tenancy schedule, service charge accounts, compliance certificates, the history of works and the planning position. None of it needs to be perfect at submission — gaps are stated as gaps — but the closer the record is to complete, the faster qualification moves and the fewer surprises due diligence finds.',
  },
];

export default function SellCommercialPropertyPage() {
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
                href="/united-kingdom/sell"
                className="transition-colors duration-300 hover:text-[#C9A87C]"
              >
                Sell
              </Link>
              <span aria-hidden="true" className="h-px w-5 bg-white/25" />
              <span className="text-white/80">Commercial property</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Sell</Eyebrow>
              <h1 className={H1}>Selling commercial property in the United Kingdom</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Selling commercial property is the disposal of offices, retail premises,
                industrial and logistics buildings and mixed-use assets — by owners whose
                circumstances, not the market’s mood, set the timetable.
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
            <Eyebrow light>The commercial disposal</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl italic`}>
              Buyers trust a record that reconciles, and that trust does more for a disposal
              than any adjective in the particulars.
            </h2>
            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  This page describes how a disposal runs from preparation to completion: how
                  the asset is read, how pricing guidance is formed from evidence, how marketing
                  is controlled, and what can slow the process down.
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
            I — WHAT A COMMERCIAL DISPOSAL INVOLVES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>The instruction</Eyebrow>
              <h2 className={H2}>What a commercial disposal involves</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                A commercial disposal is the transfer of a property interest from one owner to
                another — a freehold, a leasehold interest, or a portfolio of both. What is
                being sold varies with the asset: an income-producing investment priced on its
                leases; a vacant or owner-occupied building priced on its space; or a
                part-completed project priced on its consented position. The seller’s identity
                varies just as widely — private holders, companies reorganising their estates,
                institutions rotating a portfolio, lenders realising security — and each brings
                a different set of constraints to the same process.
              </p>
              <p>
                The process itself is broadly constant even where the assets are not. The
                property is assessed and documented; the market around it is read; buyers are
                identified and qualified; offers are compared on terms; and the preferred
                transaction is carried through due diligence to exchange and completion.
                Murivest Group Ltd runs that sequence by mandate, on instructions recorded in
                writing, with each stage completing before the next begins.
              </p>
              <p>
                For most owners the aspiration behind a disposal is ordinary and worth naming
                plainly: capital realised at a price the documents can defend, released for the
                next purpose — a new acquisition, a retirement income, the reorganisation of a
                family estate, the repayment of debt. A disposal run on evidence serves that
                ambition. One run on hope stalls in the market, and a stale process is visible
                to buyers in ways that never favour the seller.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            II — PREPARATION AND THE DOCUMENT RECORD
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Preparation</Eyebrow>
              <h2 className={H2}>Preparation and the document record</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl`}>
              <p>Preparation assembles the record a buyer will examine.</p>
            </div>
            <KVTable rows={DOCUMENT_RECORD} className="mt-14" />
            <div className={`${BODY} mt-14 max-w-3xl space-y-6`}>
              <p>
                Where a document is missing, the gap is stated rather than papered over — buyers
                find gaps regardless, and finding them early costs far less than finding them in
                due diligence.
              </p>
              <p>
                Preparation is also where the process is protected from drift, which is the
                failure owners fear most after poor exposure. A disposal that launches before
                its record is ready invites questions it cannot yet answer, and every
                unanswered question hands a buyer leverage. The discipline is simple in
                statement and demanding in practice: no asset goes to market until the
                particulars, the memorandum and the supporting documents agree with one another.
              </p>
              <p>
                Which jurisdiction: England, Wales, Scotland and Northern Ireland each carry
                their own property law, land registration, lease regime and transaction tax
                framework. Tenure and the documentation behind it differ materially between
                them, so the jurisdiction that governs a particular asset is established at the
                outset and the preparation is organised around that law, not around a general
                template.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            III — HOW PRICING GUIDANCE IS FORMED
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Pricing</Eyebrow>
              <h2 className={H2}>How pricing guidance is formed</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                A view of price is formed from evidence, and the evidence is stated with the
                view. Comparables come first — what similar assets, with similar leases and
                covenants, have actually achieved — read alongside the income the leases
                produce, the costs that income must carry, the condition of the building and the
                works it will need. The purchaser’s costs, which differ by jurisdiction, enter
                the arithmetic, because a buyer prices what the acquisition will cost in total
                rather than the price alone.
              </p>
              <p>
                The assumptions travel with the guidance. What voids the view allows for, what
                expenditure it assumes, what it presumes about the stability of the covenants —
                each is written down, so the owner can see what the number rests on and
                challenge the assumptions rather than the outcome. Gross and net are kept
                separate throughout, and nothing about a future price is guaranteed: a view
                describes a position at a moment, not a result.
              </p>
              <p>
                Murivest Group Ltd treats pricing guidance as a view, never as a valuation. Where
                a client requires a formal valuation — for reporting, for lending, for the
                governance of the estate — it is obtained from the appropriate professional and
                stated explicitly with its basis, purpose and limitations. Views on price and
                yield are not formal valuations and must not be relied upon as such; the
                distinction is drawn on every instruction, because conflating the two is where
                disputes begin.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IV — MARKETING, BUYER QUALIFICATION AND CONFIDENTIALITY
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Exposure</Eyebrow>
              <h2 className={H2}>Marketing, buyer qualification and confidentiality</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                Marketing decides who sees the asset and on what terms. Open marketing places
                the property on the published listings and in the market’s general view;
                controlled marketing releases particulars to a qualified list under
                confidentiality agreements; an off-market introduction shows the asset to a
                small number of authorised buyers without any public record at all. None of the
                three is the default. The choice follows from the asset, the owner’s objectives
                and the sensitivity of the information the particulars carry.
              </p>
              <p>
                Two failures account for most disappointing processes, and both are managed
                rather than accepted. The first is inadequate exposure — an asset shown to too
                few genuine buyers, or presented so thinly that the buyer pool cannot read it.
                The second is the opposite: an asset broadcast to everyone, including the
                tenants, the competitors and the curious. The information memorandum, the
                qualification of enquirers and the confidentiality agreements exist to hold the
                line between exposure and noise.
              </p>
              <p>
                Buyers are identified and verified before offers are invited. Capacity to fund
                and the source of funds are evidenced; KYC and AML checks are completed where an
                engagement advances, as institutional real estate requires; and the decision
                chain behind each offer is understood. Murivest Group Ltd applies the same
                verification standard to buyers that it applies to its own clients, because a
                process is only as sound as the parties it admits.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            V — RISKS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Risks</Eyebrow>
              <h2 className={H2}>Risks and what can slow a disposal</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                It is worth stating plainly what can slow a sale, because the risks are
                ordinary and predictable. A price expectation set above the evidence narrows the
                buyer pool until the market, not the owner, resolves the difference — and time
                does that resolving. Lease defects found late, clustered breaks, a covenant that
                weakens during the process, condition and compliance works the particulars
                understated: each surfaces in due diligence and each is priced heavily when it
                arrives there rather than in preparation.
              </p>
              <p>
                Some obstacles can prevent a disposal outright until they are resolved. A title
                question that cannot be closed, a dispute with an occupier, a service charge
                history that will not reconcile, or documents that cannot be produced — any of
                these can take an asset off the market until the record is put in order.
                Buyer-side failures matter too: financing withdrawn, approvals not obtained, a
                decision chain that stalls. This is why qualification precedes offers rather
                than following them.
              </p>
              <p>
                None of these risks is eliminated by process; they are surfaced early, priced
                honestly and managed in the open. An owner who hears about a problem at
                assessment has options; an owner who hears about it at due diligence has a
                discount. The difference between the two is the discipline described on this
                page, and no outcome of any kind is promised by it.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VI — TRANSACTION STAGES AND THE TAXES AROUND A SALE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Stages</Eyebrow>
              <h2 className={H2}>Transaction stages and the taxes around a sale</h2>
              <p className={`${BODY} mt-6`}>
                A disposal follows a sequence, and the sequence exists because each stage earns
                the right to the next one.
              </p>
            </div>
            <div className="mt-14">
              {STAGES.map((s, i) => (
                <IndexRow
                  key={s.title}
                  n={i + 1}
                  title={s.title}
                  desc={s.desc}
                  last={i === STAGES.length - 1}
                />
              ))}
            </div>
            <div className={`${BODY} mt-14 max-w-3xl space-y-6`}>
              <p>
                Two tax questions sit around every disposal, and both are handled with care. The
                purchaser’s transaction tax depends on where the asset stands: England and
                Northern Ireland apply Stamp Duty Land Tax (SDLT); Scotland applies Land and
                Buildings Transaction Tax (LBTT); Wales applies Land Transaction Tax (LTT). The
                seller’s own taxes on a disposal — capital taxes on any gain and the treatment
                of the proceeds — depend on the holder’s circumstances and the jurisdiction, and
                no figures are asserted on this page; independent tax advice is obtained and its
                conclusions recorded with the transaction.
              </p>
            </div>
            <ul className="tnr mt-10 space-y-3 text-[14px] leading-[1.9] text-[#5A5A5A]">
              <li className="flex gap-4">
                <span className="mt-[0.85em] h-[1px] w-6 shrink-0 bg-[#C9A87C]" aria-hidden="true" />
                <span>Source: GOV.UK.</span>
              </li>
            </ul>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VII — FAQ
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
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

        {/* ═════════════════════════════════════════════════════════
            RELATED PAGES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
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
