import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/sell/office-building';
const PAGE_NAME = 'Selling an office building in the United Kingdom';

export const metadata: Metadata = {
  title: 'Selling an Office Building in the United Kingdom | Murivest United Kingdom',
  description: 'Office building disposals in the United Kingdom — preparation, pricing guidance from evidence, confidential marketing and transaction coordination, by mandate.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/sell/office-building' },
  openGraph: {
    title: 'Selling an Office Building in the United Kingdom | Murivest United Kingdom',
    description: 'Office building disposals in the United Kingdom — preparation, pricing guidance from evidence, confidential marketing and transaction coordination, by mandate.',
    url: 'https://murivest.com/united-kingdom/sell/office-building',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Selling an Office Building in the United Kingdom | Murivest United Kingdom',
    description: 'Office building disposals in the United Kingdom — preparation, pricing guidance from evidence, confidential marketing and transaction coordination, by mandate.',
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
      { '@type': 'Question', name: 'Should a building be refurbished before it is sold?', acceptedAnswer: { '@type': 'Answer', text: 'Not as a rule, and not without evidence. Works are considered against what buyers in the relevant market are pricing: where the specification is materially behind the stock it competes with, planned works may widen the buyer pool; where the market rewards position and income, spending before sale may simply move cost from buyer to seller without moving the price. The decision is made on the evidence of the building and its market, with the cost, the time and the disruption stated alongside.' } },
      { '@type': 'Question', name: 'Can an office sale be kept from the tenants?', acceptedAnswer: { '@type': 'Answer', text: 'Marketing can be controlled so that disclosure is deliberate: confidential particulars under agreement, or an off-market introduction to authorised buyers, keep an engagement quiet while it is assessed. What cannot be done is promise permanent silence — due diligence reaches the leases, and some leases give tenants rights on a sale that must be honoured. The plan for what tenants see, and when, is made with the owner before launch and kept to.' } },
      { '@type': 'Question', name: 'How is the price of an office building guided?', acceptedAnswer: { '@type': 'Answer', text: 'From the evidence the building presents: what comparable buildings — matched on specification as well as location — have achieved; what the leases produce and the covenants behind them; the costs the income carries; and the works the building will need. Assumptions are stated with the guidance, and the guidance is labelled a view. It is not a formal valuation; where one is required it is obtained and stated with its basis, purpose and limitations.' } },
      { '@type': 'Question', name: 'What most often slows an office disposal?', acceptedAnswer: { '@type': 'Answer', text: 'Three things recur. A price expectation set above the evidence, which narrows the buyer pool until the market resolves the difference. A specification gap left unexamined, which surfaces in due diligence as a works liability the buyer prices heavily. And lease defects found late — clustered breaks, unresolved licences for alterations, a service charge history that will not reconcile — each of which costs momentum while it is fixed. Preparation exists to find these before a buyer does.' } },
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
    title: 'Specification first',
    desc: 'Assessment of an office building starts with the specification, because that is where the market will start.',
  },
  {
    title: 'The occupancy',
    desc: 'The occupancy follows: how much of the building is producing income today, on what leases, with what unexpired terms, breaks and review pattern, and behind which covenants.',
  },
  {
    title: 'The costs',
    desc: 'Offices spend money on themselves continuously, and a buyer prices the programme it inherits.',
  },
  {
    title: 'Buyer pools',
    desc: 'Investors read the schedule and the covenant, occupiers read the floors and the fit-out, and value-add buyers read the gap between the two.',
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
    title: 'Retail investment',
    desc: 'Retail disposals, where the durability of the trade behind the rent leads.',
    href: '/united-kingdom/sell/retail-investment',
  },
  {
    tag: 'Sectors',
    title: 'Offices sector',
    desc: 'The office building types of the United Kingdom, described in detail.',
    href: '/united-kingdom/sectors/offices',
  },
  {
    tag: 'Rent',
    title: 'Renting offices',
    desc: 'The occupier’s side of the office market — requirements, leases and fit-out.',
    href: '/united-kingdom/rent/offices',
  },
  {
    tag: 'Invest',
    title: 'Office investment',
    desc: 'How office buildings are analysed from the buyer’s side of the transaction.',
    href: '/united-kingdom/invest/office-investment',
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
    question: 'Should a building be refurbished before it is sold?',
    answer:
      'Not as a rule, and not without evidence. Works are considered against what buyers in the relevant market are pricing: where the specification is materially behind the stock it competes with, planned works may widen the buyer pool; where the market rewards position and income, spending before sale may simply move cost from buyer to seller without moving the price. The decision is made on the evidence of the building and its market, with the cost, the time and the disruption stated alongside.',
  },
  {
    question: 'Can an office sale be kept from the tenants?',
    answer:
      'Marketing can be controlled so that disclosure is deliberate: confidential particulars under agreement, or an off-market introduction to authorised buyers, keep an engagement quiet while it is assessed. What cannot be done is promise permanent silence — due diligence reaches the leases, and some leases give tenants rights on a sale that must be honoured. The plan for what tenants see, and when, is made with the owner before launch and kept to.',
  },
  {
    question: 'How is the price of an office building guided?',
    answer:
      'From the evidence the building presents: what comparable buildings — matched on specification as well as location — have achieved; what the leases produce and the covenants behind them; the costs the income carries; and the works the building will need. Assumptions are stated with the guidance, and the guidance is labelled a view. It is not a formal valuation; where one is required it is obtained and stated with its basis, purpose and limitations.',
  },
  {
    question: 'What most often slows an office disposal?',
    answer:
      'Three things recur. A price expectation set above the evidence, which narrows the buyer pool until the market resolves the difference. A specification gap left unexamined, which surfaces in due diligence as a works liability the buyer prices heavily. And lease defects found late — clustered breaks, unresolved licences for alterations, a service charge history that will not reconcile — each of which costs momentum while it is fixed. Preparation exists to find these before a buyer does.',
  },
];

export default function SellOfficeBuildingPage() {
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
              <span className="text-white/80">Office building</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Sell</Eyebrow>
              <h1 className={H1}>Selling an office building in the United Kingdom</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Selling an office building is a disposal judged by its specification and its
                documents in equal measure. Buyers read the floors, the leases and the costs
                before they read the price, because in offices the building’s standing against
                newer stock decides what the rent is worth.
              </p>
            </div>
            <div className="hero-reveal-delayed mt-10 flex flex-wrap gap-4">
              <Link href="/united-kingdom/sell/submit-property" className={BTN_ON_DARK}>
                Submit a property for consideration
              </Link>
              <Link href="/united-kingdom/sectors/offices" className={BTN_GHOST_DARK}>
                Explore the office sector
              </Link>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            DARK MANIFESTO — owner-side principles
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Specification and leases</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl italic`}>
              In an office disposal, the specification and the lease schedule are read together;
              the price forms where they agree.
            </h2>
            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  This page describes how office disposals are prepared, how pricing guidance is
                  formed, and how the process is run from instruction to completion.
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
            I — OFFICE STOCK AND ITS BUYERS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>The stock</Eyebrow>
              <h2 className={H2}>Office stock and its buyers</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                The office stock of the United Kingdom divides by setting and quality rather
                than by a single national label: city-centre buildings, campus and business-park
                stock, and suburban professional premises each behave differently in a disposal.
                Within any market, buildings are described by their specification — floorplates,
                floor-to-ceiling heights, lifts, connectivity and amenity — and quality tiers
                such as Grade A and Grade B are shorthand for that specification rather than a
                regulated standard. The{' '}
                <Link
                  href="/united-kingdom/sectors/offices"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  offices sector page
                </Link>{' '}
                describes the building types in detail.
              </p>
              <p>
                The sellers are as varied as the stock. An owner-occupier consolidating or
                releasing surplus space sells a building priced on its space; an investor ending
                a hold sells an income priced on its leases; a lender realising security sells
                under its own constraints of timing and reporting. The buyer pools differ
                accordingly — investors read the schedule and the covenant, occupiers read the
                floors and the fit-out, and value-add buyers read the gap between the two.
                Identifying which pool the asset addresses first is the earliest strategic
                decision of the disposal.
              </p>
              <p>
                For the owner of an office building, the aspiration at disposal is usually
                completion on terms worth having completed for: capital released at a price the
                specification and the leases can defend, the holding closed cleanly, and the
                proceeds redeployed — into better-specified stock, another market, or out of
                property altogether. The process serves that outcome by evidence. The market,
                not the brochure, sets the number; the preparation decides how much of the
                process the owner controls.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            II — READING THE BUILDING AS A BUYER WILL
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>The reading</Eyebrow>
              <h2 className={H2}>Reading the building as a buyer will</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                Assessment of an office building starts with the specification, because that is
                where the market will start. The floorplates and their efficiency, the
                floor-to-ceiling heights, the lift provision, the services and their condition,
                connectivity and amenity — each enters the record, and each is compared against
                the stock the building will compete with at sale. The occupancy follows: how much
                of the building is producing income today, on what leases, with what unexpired
                terms, breaks and review pattern, and behind which covenants.
              </p>
              <p>
                The costs complete the read. Service charge history and what it recovers; the
                works programme, completed and planned; vacant floors and what they cost the
                owner while they produce nothing; compliance records and where the building
                stands against the standards that move. Offices spend money on themselves
                continuously, and a buyer prices the programme it inherits — so the programme is
                stated honestly in the particulars rather than discovered in surveys.
              </p>
              <p>
                The hardest question in an office assessment is obsolescence, and it is asked
                directly rather than deferred. Buildings age against newer competitors, and
                standards of amenity, technology and compliance move; a building that has
                stopped competing for occupiers will not command its rent indefinitely, whatever
                the leases say for the moment. An owner who hears that position at assessment
                can act on it; an owner who hears it at due diligence can only discount it.
              </p>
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
                Office pricing guidance is built from comparables matched carefully — on
                specification as well as location, because the market prices a building’s
                standing, not only its rent. The income the leases produce, the covenant behind
                each rent and the unexpired terms are read against that evidence; the costs the
                income carries and the works the building needs enter the analysis on their own
                terms. An income-producing lot and a vacant or repositioning lot are guided
                differently, and an asset with two possible audiences is guided on the audience
                the evidence supports.
              </p>
              <p>
                The assumptions travel with the view: what voids it allows for, what expenditure
                it assumes, what it presumes about the covenants and the review pattern, and
                what it takes as the purchaser’s costs, which differ by jurisdiction. Gross and
                net figures are kept separate throughout. Nothing about the price a building
                will achieve is guaranteed — a view describes a position at a moment — and where
                a figure is an estimate or a target, it is labelled as one in the particulars
                and in the memorandum alike.
              </p>
              <p>
                Murivest Group Ltd provides pricing guidance, not valuations. Where a formal
                valuation is required — for reporting, for lending, for the governance of the
                holding — it is obtained from the appropriate professional and stated explicitly
                with its basis, purpose and limitations. Views on price and yield are not formal
                valuations and must not be relied upon as such; the distinction is drawn at
                instruction on every office mandate, because office assets are where that
                confusion does the most damage.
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
                Office marketing presents the specification and the income together, because the
                buyer pool reads both. Investors receive the lease schedule, the covenant
                evidence and the service charge position alongside the floors; occupiers receive
                the fit-out, the services and the practicalities of taking space. Where the
                building has both audiences, the marketing is sequenced deliberately rather than
                left to chance, because an asset presented to both at once with mixed materials
                convinces neither.
              </p>
              <p>
                Confidentiality is planned rather than assumed. Tenant-sensitive information —
                individual rents, lease negotiations, the identity of parties in discussion — is
                released under confidentiality agreements to parties who have been identified
                and verified. An owner-occupied sale raises its own discretion: staff, customers
                and competitors read the market, and the plan for what they see is agreed before
                launch. Off-market introductions under owner authorisation are available where
                the engagement should stay quiet while it is assessed, as the{' '}
                <Link
                  href="/united-kingdom/listings/off-market"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  off-market page
                </Link>{' '}
                explains.
              </p>
              <p>
                Buyers are qualified before offers are invited. Capacity to fund and the source
                of funds are evidenced; KYC and AML checks are completed where an engagement
                advances; and the decision chain behind each offer — who signs, and against what
                approval — is understood. Office transactions attract enquirers of every kind,
                and qualification is what separates the parties who can transact from the
                parties who consume a process.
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
                The risks of an office disposal are worth naming plainly, because most of them
                are visible in advance. Obsolescence is the structural one: a specification
                slipping behind the stock it competes with narrows the buyer pool and the rent,
                and the market prices the gap whether or not the particulars acknowledge it.
                Expiries clustered inside the buyer’s horizon, breaks that could empty the
                building early, a covenant weakening mid-process, voids whose costs were
                understated — each slows a disposal while it is resolved, and each is priced
                heavily when it surfaces in due diligence rather than in preparation.
              </p>
              <p>
                The price expectation question is the commonest of all. An expectation set above
                the evidence does not create value; it narrows the audience, and an asset that
                sits acquires the smell of a question — buyers ask what is wrong with it, and
                the answer costs more than the difference ever returned. The guidance described
                on this page tests expectation against evidence before launch, when the owner
                holds every option, including the option of deciding not to sell.
              </p>
              <p>
                Some matters can stop a disposal outright until they are resolved: a title
                question, an unresolved licence for alterations, a dilapidations dispute with an
                outgoing tenant, a service charge history that cannot be reconciled. Buyer-side
                failures — financing withdrawn, approvals delayed — are managed through
                qualification rather than hope. No outcome is promised by any of this; what the
                process offers is an honest position early, which is the only form of control a
                seller ever really has.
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
                </Link>{' '}
                — instruction, preparation, launch, qualification, offers, heads of terms, due
                diligence, exchange and completion — with the weight falling where office
                transactions carry it. Preparation assembles the specification record, the
                occupancy schedule and the works history. Due diligence in an office building
                has its own texture: licences for alterations and their consent status, the
                dilapidations history of past lettings, the service charge reconciliation, plant
                records and the compliance file. Questions answered from the data room keep
                momentum; questions reconstructed under pressure do not.
              </p>
              <p>
                Where the building is multi-let, tenant matters are handled inside the stages
                rather than around them: notices the leases require, consents and antecedents,
                the transfer of management at completion documented so the buyer inherits what
                the memorandum described. Where the building is vacant or owner-occupied, the
                effort shifts to the condition record and the practicalities of the transfer —
                services, plant and the state in which the space will be handed over.
              </p>
              <p>
                The taxes around an office disposal follow the discipline applied across this
                section. The purchaser’s transaction tax differs by jurisdiction; the seller’s
                own taxes depend on the holder’s circumstances and are addressed with
                independent tax advice early enough to be planned for. No rates are asserted on
                this page. Jurisdiction, finally, is confirmed rather than assumed: England,
                Wales, Scotland and Northern Ireland each carry their own property law,
                registration and transaction tax framework, and the law that governs the
                building shapes every stage above.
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
