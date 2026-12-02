import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/sell/industrial-property';
const PAGE_NAME = 'Selling industrial and logistics property in the United Kingdom';

export const metadata: Metadata = {
  title: 'Selling Industrial and Logistics Property in the United Kingdom | Murivest UK',
  description: 'Industrial and logistics property disposals in the United Kingdom — specification-led preparation, dual-track marketing and transaction coordination, by mandate.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/sell/industrial-property' },
  openGraph: {
    title: 'Selling Industrial and Logistics Property in the United Kingdom | Murivest UK',
    description: 'Industrial and logistics property disposals in the United Kingdom — specification-led preparation, dual-track marketing and transaction coordination, by mandate.',
    url: 'https://murivest.com/united-kingdom/sell/industrial-property',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Selling Industrial and Logistics Property in the United Kingdom | Murivest UK',
    description: 'Industrial and logistics property disposals in the United Kingdom — specification-led preparation, dual-track marketing and transaction coordination, by mandate.',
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
      { '@type': 'Question', name: 'What specification details matter most to industrial buyers?', acceptedAnswer: { '@type': 'Answer', text: 'The ones that decide whether an operation fits: clear internal height, floor loading, power available to the floor, door and dock provision, yard depth and circulation, and the proportion of office content. Add the matters that decide whether a building can be run — access for the largest vehicles the operation uses, and the planning position. Buyers read these before rent, because a building that cannot take the operation has no rent to read. The particulars state them plainly, with measurements the records can support.' } },
      { '@type': 'Question', name: 'Should plant and machinery be included in a sale?', acceptedAnswer: { '@type': 'Answer', text: 'Only if the instruction says so, and the boundary is drawn precisely. Fixed plant that serves the building can be included; trade machinery that serves the tenant’s business usually belongs to the tenant under the lease. Where plant is included, the contract lists it; where it is not, the lease and the inventory record what stays and what goes. Getting this boundary wrong is a classic source of dispute between contract and completion, and it is settled in the documents before marketing.' } },
      { '@type': 'Question', name: 'How is environmental history handled in an industrial disposal?', acceptedAnswer: { '@type': 'Answer', text: 'As a subject for evidence, not silence. Industrial land often carries a history of use, and buyers examine it with specialists — ground conditions, contamination and the obligations that attach. Where reports exist, they are placed in the data room; where they do not, the position is stated as unknown and the buyer commissions what it needs. Concealment is never part of the process: a material environmental fact that emerges late damages price and momentum more than the same fact disclosed early.' } },
      { '@type': 'Question', name: 'Can a partly let estate be sold?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, and it is sold honestly or not at all. A multi-let estate is presented with the schedule of lettings, the voids and the estate costs stated, so the buyer can price the income and the management burden together. Some buyers want the income as it stands; others want the vacancy as an opportunity to re-let, and both are legitimate audiences. What the particulars never do is present a full building as if it were let, or let space as if it were income-producing when the leases say otherwise.' } },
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
    title: 'Measurements first',
    desc: 'Industrial buyers read measurements before anything else.',
  },
  {
    title: 'Two buyer pools',
    desc: 'The same building can therefore be marketed on two tracks — the space for occupiers, the schedule for investors.',
  },
  {
    title: 'The schedule',
    desc: 'Voids are stated with the costs they carry, and let space is never presented as more contracted than the leases make it.',
  },
  {
    title: 'The boundaries',
    desc: 'Each boundary is established in the record before marketing.',
  },
];

const RELATED: { tag: string; title: string; desc: string; href: string }[] = [
  {
    tag: 'Sell section',
    title: 'Commercial property',
    desc: 'The sale process for general commercial assets, from preparation to completion.',
    href: '/united-kingdom/sell/commercial-property',
  },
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
    tag: 'Sectors',
    title: 'Industrial and logistics sector',
    desc: 'The industrial building types of the United Kingdom, described in detail.',
    href: '/united-kingdom/sectors/industrial-logistics',
  },
  {
    tag: 'Rent',
    title: 'Renting warehouses',
    desc: 'The occupier’s side of logistics space — requirements, loading and yard geometry.',
    href: '/united-kingdom/rent/warehouses',
  },
  {
    tag: 'Invest',
    title: 'Industrial investment',
    desc: 'How industrial and logistics income is analysed from the buyer’s side.',
    href: '/united-kingdom/invest/industrial-investment',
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
];

const FAQS = [
  {
    question: 'What specification details matter most to industrial buyers?',
    answer:
      'The ones that decide whether an operation fits: clear internal height, floor loading, power available to the floor, door and dock provision, yard depth and circulation, and the proportion of office content. Add the matters that decide whether a building can be run — access for the largest vehicles the operation uses, and the planning position. Buyers read these before rent, because a building that cannot take the operation has no rent to read. The particulars state them plainly, with measurements the records can support.',
  },
  {
    question: 'Should plant and machinery be included in a sale?',
    answer:
      'Only if the instruction says so, and the boundary is drawn precisely. Fixed plant that serves the building can be included; trade machinery that serves the tenant’s business usually belongs to the tenant under the lease. Where plant is included, the contract lists it; where it is not, the lease and the inventory record what stays and what goes. Getting this boundary wrong is a classic source of dispute between contract and completion, and it is settled in the documents before marketing.',
  },
  {
    question: 'How is environmental history handled in an industrial disposal?',
    answer:
      'As a subject for evidence, not silence. Industrial land often carries a history of use, and buyers examine it with specialists — ground conditions, contamination and the obligations that attach. Where reports exist, they are placed in the data room; where they do not, the position is stated as unknown and the buyer commissions what it needs. Concealment is never part of the process: a material environmental fact that emerges late damages price and momentum more than the same fact disclosed early.',
  },
  {
    question: 'Can a partly let estate be sold?',
    answer:
      'Yes, and it is sold honestly or not at all. A multi-let estate is presented with the schedule of lettings, the voids and the estate costs stated, so the buyer can price the income and the management burden together. Some buyers want the income as it stands; others want the vacancy as an opportunity to re-let, and both are legitimate audiences. What the particulars never do is present a full building as if it were let, or let space as if it were income-producing when the leases say otherwise.',
  },
];

export default function SellIndustrialPropertyPage() {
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
              <span className="text-white/80">Industrial property</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Sell</Eyebrow>
              <h1 className={H1}>Selling industrial and logistics property in the United Kingdom</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Selling industrial and logistics property is a specification-led disposal:
                manufacturing facilities, trade units, multi-let estates and distribution
                buildings are bought for what they let an operation do, and the measurements
                decide before the adjectives do.
              </p>
            </div>
            <div className="hero-reveal-delayed mt-10 flex flex-wrap gap-4">
              <Link href="/united-kingdom/sell/submit-property" className={BTN_ON_DARK}>
                Submit a property for consideration
              </Link>
              <Link href="/united-kingdom/sectors/industrial-logistics" className={BTN_GHOST_DARK}>
                Explore the industrial sector
              </Link>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            DARK MANIFESTO — owner-side principles
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Specification-led</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl italic`}>
              Industrial buildings are bought for what they let an operation do; the
              specification is the selling document.
            </h2>
            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  This page describes how industrial disposals are prepared, how pricing guidance
                  is formed from evidence, and how the process is run from instruction to
                  completion.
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
            I — INDUSTRIAL AND LOGISTICS STOCK, AND ITS TWO BUYER POOLS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>The stock</Eyebrow>
              <h2 className={H2}>Industrial and logistics stock, and its two buyer pools</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                Industrial and logistics property spans several kinds of asset that behave
                differently in a sale: manufacturing facilities built around plant and process;
                trade and counter units on estates and high roads; multi-let industrial estates
                of smaller premises; and the larger distribution and warehouse buildings whose
                geometry — clear height, floor loading, yard depth — defines their use. The{' '}
                <Link
                  href="/united-kingdom/sectors/industrial-logistics"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  industrial and logistics sector page
                </Link>{' '}
                and the{' '}
                <Link
                  href="/united-kingdom/sectors/warehousing"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  warehousing page
                </Link>{' '}
                describe the building types in detail.
              </p>
              <p>
                What distinguishes the disposal is the duality of the demand. Unlike most
                commercial stock, industrial buildings address two genuine buyer pools at once:
                occupiers, who buy or lease premises to run an operation, and investors, who buy
                the rent those operations pay. The same building can therefore be marketed on two
                tracks — the space for occupiers, the schedule for investors — and choosing the
                emphasis, or running both deliberately, is the earliest strategic decision of
                the sale.
              </p>
              <p>
                Behind an industrial disposal there is often a practical ambition: a building
                that served an operation, released when the operation moves on — into a larger
                facility, a better-served estate or out of ownership altogether. For investors it
                is the closing of a position on evidence rather than on patience. Either way the
                discipline is the same: the specification and the documents do the persuading,
                and the preparation decides whether they are read at their best.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            II — SPECIFICATION AND THE LEASE SCHEDULE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>The reading</Eyebrow>
              <h2 className={H2}>Specification and the lease schedule</h2>
            </div>
            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                The specification
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Industrial buyers read measurements before anything else: clear internal
                  height, floor loading, power available to the floor, door and dock provision,
                  yard depth and circulation, and the proportion of office content. Around those
                  sit the matters that decide whether a building can be run — access for the
                  largest vehicles the operation uses, the planning position, and the condition
                  of the fabric and services. The particulars state these plainly, with
                  measurements the records can support, because an occupier who cannot verify
                  the fit stops reading.
                </p>
              </div>
            </div>
            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                The schedule
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  For the investor audience, the lease schedule carries the analysis: the rents
                  passing, the covenants behind them, the unexpired terms, breaks and review
                  pattern, and — in an estate — the spread of lettings across units of different
                  sizes. A single-let building concentrates the covenant and the expiry; an
                  estate spreads both, and adds the management burden and the running costs that
                  go with it. Voids are stated with the costs they carry, and let space is never
                  presented as more contracted than the leases make it.
                </p>
              </div>
            </div>
            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                The boundaries
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Industrial assets have boundaries other assets lack: plant and machinery that
                  may belong to the tenant under the lease; land and buildings whose titles are
                  separate; access and service arrangements shared with neighbours. Each boundary
                  is established in the record before marketing, because each one becomes a
                  question in due diligence — and a question answered from documents costs an
                  afternoon, while one answered late costs momentum.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            III — PRICING GUIDANCE FORMED FROM EVIDENCE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Pricing</Eyebrow>
              <h2 className={H2}>Pricing guidance formed from evidence</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                Pricing guidance for industrial stock is matched on specification as strictly as
                on location, because two buildings a street apart can be different assets if
                their heights, power and yards differ. Comparables are read against what the
                building actually is — its measurements, its condition, its lease schedule and
                its covenant — and where an asset has more than one story, the evidence decides
                which one leads: the income for the investor, the space and the optionality for
                the occupier, and the land component where the planning position supports one.
              </p>
              <p>
                The assumptions are stated with the view: what the purchaser’s costs are assumed
                to be, which differ by jurisdiction; what voids and works the view allows for;
                what it presumes about the covenant over the buyer’s horizon. Gross and net
                figures are kept separate, and any reversionary rent — what a void or an
                under-rented unit could achieve on re-letting — is labelled an estimate with its
                basis attached, never dressed as contracted income. The guidance is a view, and
                it says so in the particulars.
              </p>
              <p>
                Murivest Group Ltd provides pricing guidance, not valuations. Where a formal
                valuation is required — for reporting, for lending, for the governance of the
                holding — it is obtained from the appropriate professional and stated explicitly
                with its basis, purpose and limitations. Views on price and yield are not formal
                valuations and must not be relied upon as such, and nothing about the price an
                industrial asset will achieve is guaranteed, because the demand for the
                specification is the market’s to determine.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IV — MARKETING, CONFIDENTIALITY AND BUYER QUALIFICATION
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Exposure</Eyebrow>
              <h2 className={H2}>Marketing, confidentiality and buyer qualification</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                Industrial marketing runs on the tracks chosen at instruction. The occupier
                track presents the specification — the measurements, the access, the power — in
                the form an operations team can check against its own requirements. The investor
                track presents the schedule — rents, covenants, terms, the estate structure — in
                the form an analyst can model. Where both tracks run, the materials are built
                separately and released deliberately, because a document written for one
                audience rarely serves the other.
              </p>
              <p>
                Confidentiality is handled with the same care as elsewhere in this section.
                Tenant-sensitive information — individual rents, lease negotiations, the
                identity of parties in discussion — is released under confidentiality agreements
                to parties who have been identified and verified. An owner-occupier sale raises
                its own discretion: staff, suppliers and competitors read the market, and the
                plan for what they see is agreed before launch. Off-market introductions under
                owner authorisation remain available where an engagement should stay quiet while
                it is assessed.
              </p>
              <p>
                Buyers are qualified before offers are invited: capacity to fund and the source
                of funds evidenced, KYC and AML checks completed where an engagement advances,
                and the decision chain behind each offer understood. Industrial enquiries arrive
                from operators, investors and intermediaries in similar numbers, and
                qualification is what keeps the process attached to the parties who can
                transact rather than to the parties who collect measurements.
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
                The risks of an industrial disposal are specific and worth stating without
                softening. Specification mismatch is the structural one: a building short of the
                height, power or access modern operations expect narrows the buyer pool to those
                who can use it, and the market prices the constraint whether or not the
                particulars do. Concentration is the second — a single-let asset lives and dies
                with one covenant and one expiry, and an estate with heavy management and
                running costs carries them into the price. Short unexpired terms and break-heavy
                leases shorten the income story further.
              </p>
              <p>
                Environmental history is the risk particular to industrial land. Ground
                conditions, contamination and the obligations that attach to historic uses are
                examined by specialists on the buyer’s side, and the seller’s protection is
                evidence rather than silence: reports in the data room where they exist, and the
                position stated as unknown where they do not. A material environmental fact that
                emerges late damages price and momentum more than the same fact disclosed early
                — this is one of the few rules of disposals that almost never has an exception.
              </p>
              <p>
                The ordinary disposal risks complete the list: expectations set above the
                evidence, lease defects found late, boundaries — plant, titles, access — left
                ambiguous, and buyer-side failures of financing or approval. Some matters can
                stop a sale until they are resolved, particularly environmental and title
                questions. None of this is a reason not to begin; it is the reason the process
                begins with verification, and no outcome is promised by any of it.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VI — TRANSACTION STAGES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Stages</Eyebrow>
              <h2 className={H2}>Transaction stages</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                The stages follow the sequence set out on the{' '}
                <Link
                  href="/united-kingdom/sell"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  sell section page
                </Link>
                : instruction, preparation, launch, qualification, offers, heads of terms, due
                diligence, exchange and completion. In an industrial disposal the weight falls
                on the boundaries and the ground. Preparation assembles the specification record
                with supported measurements, the lease schedule, and the inventory that draws the
                line between building and plant. Due diligence adds the environmental file —
                reports, historic uses, obligations — alongside title, leases, compliance and
                condition.
              </p>
              <p>
                Tenant and estate matters are handled inside the stages: notices the leases
                require, the transfer of management at completion, and the handover of
                statements, deposits and compliance records documented so the buyer inherits
                what the memorandum described. Where plant or machinery is included in the sale,
                the contract lists it; where it is excluded, the lease and the inventory say so
                — and the boundary is settled before contracts, not argued at completion.
              </p>
              <p>
                The taxes around the transaction follow the discipline applied across this
                section: the purchaser’s transaction tax differs by jurisdiction, the seller’s
                own taxes depend on the holder’s circumstances, and both are addressed with the
                appropriate professional advice early enough to be planned for. No rates are
                asserted here. Jurisdiction is confirmed rather than assumed — England, Wales,
                Scotland and Northern Ireland each carry their own property law, registration
                and transaction tax framework — and the law that governs the asset shapes every
                stage above.
              </p>
            </div>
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
