import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/sell/investment-property';
const PAGE_NAME = 'Selling investment property in the United Kingdom';

export const metadata: Metadata = {
  title: 'Selling Investment Property in the United Kingdom | Murivest United Kingdom',
  description: 'Selling income-producing investment property in the United Kingdom — lease schedules, covenant, income verification and confidential marketing, by mandate.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/sell/investment-property' },
  openGraph: {
    title: 'Selling Investment Property in the United Kingdom | Murivest United Kingdom',
    description: 'Selling income-producing investment property in the United Kingdom — lease schedules, covenant, income verification and confidential marketing, by mandate.',
    url: 'https://murivest.com/united-kingdom/sell/investment-property',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Selling Investment Property in the United Kingdom | Murivest United Kingdom',
    description: 'Selling income-producing investment property in the United Kingdom — lease schedules, covenant, income verification and confidential marketing, by mandate.',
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
      { '@type': 'Question', name: 'Do I need to tell my tenants that the property is for sale?', acceptedAnswer: { '@type': 'Answer', text: 'A sale is conducted with the leases, not around them. Some leases require notice of a sale or give tenants rights of first refusal in certain circumstances, and those provisions are read during preparation. Beyond the documents, marketing is planned with tenant sensitivity: income is the product, and a tenancy disturbed without reason is a weakness a buyer will see. Where tenants must be told, the timing and the wording are agreed with the owner first.' } },
      { '@type': 'Question', name: 'What is WAULT, and why do buyers ask about it?', acceptedAnswer: { '@type': 'Answer', text: 'WAULT stands for the weighted average unexpired lease term — a measure of how long the income across a schedule is contracted to run, weighted by the rent each lease carries. It matters because it describes durability: a schedule with a long weighted term offers income for longer than one that expires soon, all else equal. It is calculated from the actual leases rather than quoted as a claim, and it is one measure among several — covenant, review pattern and breaks complete the picture.' } },
      { '@type': 'Question', name: 'How is the asking price for an investment property decided?', acceptedAnswer: { '@type': 'Answer', text: 'It is formed from evidence, not from hope. Comparables — what similar assets with similar leases and covenants have achieved — are read alongside the income the leases produce, the costs the income must carry and the condition of the building. The assumptions are stated with the guidance, and the guidance is labelled a view. It is not a formal valuation; where a formal valuation is required it is obtained and stated with its basis, purpose and limitations.' } },
      { '@type': 'Question', name: 'What documents should an owner prepare before submitting an investment asset?', acceptedAnswer: { '@type': 'Answer', text: 'The records a buyer will test: the lease or tenancy schedule, the rent statements behind it, the arrears position, service charge accounts, compliance certificates and the history of works. None of it needs to be perfect at submission — gaps are normal and are stated as gaps — but the closer the record is to complete, the faster qualification moves and the fewer surprises due diligence finds.' } },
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
    title: 'Prepared for sale',
    desc: 'Income is verified before it is marketed, because a buyer will verify it anyway and the order matters.',
  },
  {
    title: 'Priced from evidence',
    desc: 'Pricing guidance for an income-producing asset is a view built from stated assumptions, and the assumptions are the point.',
  },
  {
    title: 'Tenant sensitivity',
    desc: 'Income is the product, and a tenancy disturbed without reason is a weakness the buyer will see and price.',
  },
  {
    title: 'Run to a conclusion',
    desc: 'Tenant matters are handled inside the stages rather than around them.',
  },
];

const INCOME_RECORD: { k: string; v: string }[] = [
  {
    k: 'Rent schedule',
    v: 'The rent schedule is reconciled to the statements that evidence it — rent demands, receipts, the ledger behind them.',
  },
  {
    k: 'Arrears',
    v: 'The arrears position is stated as at a date, with its history.',
  },
  {
    k: 'Service charge',
    v: 'Service charge accounts are reconciled to what the leases permit.',
  },
  {
    k: 'Compliance',
    v: 'Compliance certificates are gathered where they exist.',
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
    tag: 'Engagement',
    title: 'Invest section',
    desc: 'The buyer’s side of income-producing real estate, from criteria to exchange.',
    href: '/united-kingdom/invest',
  },
  {
    tag: 'Listings',
    title: 'Investment property listings',
    desc: 'How published investment assets appear to the market, from the managed dataset.',
    href: '/united-kingdom/listings/investment-properties',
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
    question: 'Do I need to tell my tenants that the property is for sale?',
    answer:
      'A sale is conducted with the leases, not around them. Some leases require notice of a sale or give tenants rights of first refusal in certain circumstances, and those provisions are read during preparation. Beyond the documents, marketing is planned with tenant sensitivity: income is the product, and a tenancy disturbed without reason is a weakness a buyer will see. Where tenants must be told, the timing and the wording are agreed with the owner first.',
  },
  {
    question: 'What is WAULT, and why do buyers ask about it?',
    answer:
      'WAULT stands for the weighted average unexpired lease term — a measure of how long the income across a schedule is contracted to run, weighted by the rent each lease carries. It matters because it describes durability: a schedule with a long weighted term offers income for longer than one that expires soon, all else equal. It is calculated from the actual leases rather than quoted as a claim, and it is one measure among several — covenant, review pattern and breaks complete the picture.',
  },
  {
    question: 'How is the asking price for an investment property decided?',
    answer:
      'It is formed from evidence, not from hope. Comparables — what similar assets with similar leases and covenants have achieved — are read alongside the income the leases produce, the costs the income must carry and the condition of the building. The assumptions are stated with the guidance, and the guidance is labelled a view. It is not a formal valuation; where a formal valuation is required it is obtained and stated with its basis, purpose and limitations.',
  },
  {
    question: 'What documents should an owner prepare before submitting an investment asset?',
    answer:
      'The records a buyer will test: the lease or tenancy schedule, the rent statements behind it, the arrears position, service charge accounts, compliance certificates and the history of works. None of it needs to be perfect at submission — gaps are normal and are stated as gaps — but the closer the record is to complete, the faster qualification moves and the fewer surprises due diligence finds.',
  },
];

export default function SellInvestmentPropertyPage() {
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
              <span className="text-white/80">Investment property</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Sell</Eyebrow>
              <h1 className={H1}>Selling investment property in the United Kingdom</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Selling investment property means selling an income stream: rent contracted
                under leases and tenancies, carried by covenants and constrained by the costs
                the income must bear.
              </p>
            </div>
            <div className="hero-reveal-delayed mt-10 flex flex-wrap gap-4">
              <Link href="/united-kingdom/sell/submit-property" className={BTN_ON_DARK}>
                Submit a property for consideration
              </Link>
              <Link href="/united-kingdom/research" className={BTN_GHOST_DARK}>
                Read the market research
              </Link>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            DARK MANIFESTO — owner-side principles
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>The income first</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl italic`}>
              Buyers of income buy the documents: the rent is only as durable as the leases and
              the covenants behind it.
            </h2>
            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Buyers price the durability of that income before they price the building.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  This page describes how income-producing assets are prepared for sale, how
                  pricing guidance is formed from evidence, and how a disposal is run to a
                  conclusion.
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
            I — WHAT IS SOLD WHEN INCOME IS SOLD
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>The product</Eyebrow>
              <h2 className={H2}>What is sold when income is sold</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                An investment property is one whose value rests on the rent it is contracted to
                produce, and that framing changes what a sale actually transfers. The buyer
                acquires the rent passing under each lease or tenancy; the documents that define
                it — the term, the reviews, the breaks, the obligations each party carries; the
                covenant of the occupier that owes it; and the costs that stand between the rent
                and the return. The building matters, but it matters as the thing the documents
                attach to.
              </p>
              <p>
                Two kinds of income property are sold in the United Kingdom, and their
                vocabularies are kept apart throughout this site. Commercial income runs under
                leases — offices, retail, industrial, mixed-use — with terms measured in years
                and reviews that reset the rent within them. Residential income runs under
                tenancy agreements, with shorter cycles, continuous management and a regulatory
                context that moves with legislation. An investor buying one is not necessarily
                buying the other, and the particulars never blur the two.
              </p>
              <p>
                Behind most disposals of investment property sits an ordinary aspiration: an
                income held and managed for years, converted into capital that can be divided,
                redeployed or passed on — to fund the next acquisition, to retire a debt, or to
                settle an estate so that what reaches the next generation arrives with its
                documentation in order. A disposal run on evidence serves that purpose. The
                price a buyer pays is built from the records, and the records are the part of
                the asset an owner controls most directly.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            II — COVENANT, INCOME PROFILES AND LEASE TERM
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>The schedule</Eyebrow>
              <h2 className={H2}>Covenant, income profiles and lease term</h2>
            </div>
            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Tenant covenant
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Covenant is the strength of the occupier that owes the rent, and in a disposal
                  it is read on evidence rather than on the familiarity of a name. The financial
                  standing of the tenant, its stake in the premises, the record of its payments
                  and the supports behind the lease — rent deposits, guarantees, sureties — are
                  gathered and read together. A covenant assessment made without those documents
                  is an opinion, and opinions do not survive due diligence.
                </p>
              </div>
            </div>
            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Income profiles
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  The shape of the income matters as much as its size. A single-let building
                  concentrates the covenant and the lease events in one occupier and one expiry;
                  a multi-let building spreads both across a schedule. A residential block
                  produces income in shorter cycles, with voids and management between them. In
                  each case the profile is described as it is: passing rents, arrears history,
                  incentives granted, voids and the costs they carry. An estimated or
                  reversionary rent — what an asset could achieve on re-letting — is labelled as
                  such and never presented as contracted rent.
                </p>
              </div>
            </div>
            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Lease term and durability
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Buyers ask how long the income is contracted to run. The weighted average
                  unexpired lease term — WAULT — answers that question across a schedule,
                  weighting each lease by the rent it carries, and it is discussed here for what
                  it says about durability rather than as a figure to be quoted into a narrative.
                  Where it matters, it is calculated from the actual leases during analysis.
                  Alongside it sit the review pattern, the break structure and the spread of
                  expiries, which together describe whether the income is durable, fragile or
                  somewhere between — stated plainly, without a promise attached.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            III — INCOME VERIFICATION AND THE DOCUMENT RECORD
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Verification</Eyebrow>
              <h2 className={H2}>Income verification and the document record</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                Income is verified before it is marketed, because a buyer will verify it anyway
                and the order matters.
              </p>
            </div>
            <KVTable rows={INCOME_RECORD} className="mt-14" />
            <div className={`${BODY} mt-14 max-w-3xl space-y-6`}>
              <p>
                Where the reconciliation exposes a difference, the difference is resolved or
                stated before the particulars are written, not after a buyer finds it.
              </p>
              <p>
                The document record for an investment asset is more extensive than for an
                owner-occupied building, and its completeness is part of the product. Deposits
                held against residential tenancies, the arrangements for their protection, the
                management agreements in place, the history of works charged to occupiers — each
                enters the record. Gaps are normal in long-held assets; what is not acceptable
                is a gap that is discovered by the buyer first.
              </p>
              <p>
                Which jurisdiction: England, Wales, Scotland and Northern Ireland each carry
                their own property law, lease regime, residential tenancy rules and transaction
                tax framework. The jurisdiction that governs the asset is established at the
                outset, because the rules that shape its income — and the rules a buyer will
                inherit — follow that law rather than a general description.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IV — PRICING GUIDANCE FORMED FROM EVIDENCE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Pricing</Eyebrow>
              <h2 className={H2}>Pricing guidance formed from evidence</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                Pricing guidance for an income-producing asset is a view built from stated
                assumptions, and the assumptions are the point. Comparables — what similar
                assets with similar leases and covenants have achieved — are read against the
                income the schedules actually produce, the costs that income carries and the
                condition of the building. The purchaser’s costs, which differ by jurisdiction,
                enter the arithmetic, because an investor prices the total cost of acquiring the
                income, not the headline alone.
              </p>
              <p>
                Gross and net are kept separate throughout, and the discipline is not decorative.
                A gross income before costs and a net income after them answer different
                questions, and a seller who blurs the two invites the buyer to do the correcting
                — at the seller’s expense. Targets are labelled as targets: a rent an asset
                could achieve on re-letting is an estimate with assumptions attached, and it
                never appears in the particulars dressed as contracted rent.
              </p>
              <p>
                Murivest Group Ltd offers pricing guidance, not valuations. Where a formal
                valuation is required — for reporting, for lending, for estate governance — it
                is obtained from the appropriate professional and stated explicitly with its
                basis, purpose and limitations. Views on price and yield are not formal
                valuations and must not be relied upon as such, and nothing about the price an
                asset will achieve is guaranteed, because the clearing price is the market’s to
                set, not the guidance’s to promise.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            V — MARKETING TO INVESTORS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Exposure</Eyebrow>
              <h2 className={H2}>Marketing to investors</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                Investor marketing is built around the income. The information memorandum leads
                with the lease schedule and the covenant behind each rent, the income history
                and the costs, the compliance position and the matters a buyer will verify.
                Occupier-facing selling points — specification, amenity, location — appear where
                they support the income story, not instead of it. An investor who cannot
                reconstruct the income from the memorandum will not reconstruct it from the
                particulars, and the enquiry ends there.
              </p>
              <p>
                Marketing is also planned around tenant sensitivity. Income is the product, and
                a tenancy disturbed without reason is a weakness the buyer will see and price;
                conversely, some leases require notice of a sale and some tenants must be told
                at defined points. The plan for what tenants see, and when, is agreed with the
                owner before launch and then kept to. Confidentiality agreements govern what is
                released to whom, and counterparties are verified — KYC and AML checks, evidence
                of capacity — before confidential material moves.
              </p>
              <p>
                The track is chosen at instruction. Published availability appears on the{' '}
                <Link
                  href="/united-kingdom/listings/investment-properties"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  investment property listings
                </Link>{' '}
                page from the managed dataset, as authorisations permit; discreet engagements run
                outside the open record under owner authorisation, as the{' '}
                <Link
                  href="/united-kingdom/listings/off-market"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  off-market
                </Link>{' '}
                page explains. Both routes exist for investment assets, and neither is the
                default — the mandate decides.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VI — RISKS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Risks</Eyebrow>
              <h2 className={H2}>Risks and what can slow a disposal</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                The risks of selling an income-producing asset are specific, and buyers price
                them whether or not the seller names them. Expiries falling inside the buyer’s
                horizon concentrate uncertainty into dates; arrears, however historic, raise
                questions about the covenant behind the rent; deferred works and void costs sit
                against the income from the first read of the accounts. A schedule top-heavy
                with breaks, a covenant that weakens during the process, a service charge
                history that will not reconcile — each of these slows a disposal while it is
                resolved, and each is cheaper to find in preparation than in due diligence.
              </p>
              <p>
                The risk owners most often underestimate is the gap between expectation and
                evidence. An asking expectation built on what the asset could achieve — rather
                than on what the leases currently contract — narrows the buyer pool, and a
                disposal that sits unsold acquires its own discount as buyers ask what is wrong
                with it. The pricing guidance described on this page exists to test expectation
                against evidence before launch, when the owner still holds every option, and it
                is labelled a view precisely because the market, not the document, decides.
              </p>
              <p>
                Some obstacles can prevent a sale until they are resolved: a title question that
                cannot be closed, a dispute with an occupier, an income record that cannot be
                reconciled. None of this is a reason not to begin; it is the reason the process
                begins with verification rather than with marketing. No outcome is promised by
                any of it, and an owner who hears the honest position at assessment is better
                placed than one who hears it from a buyer.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VII — TRANSACTION STAGES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Stages</Eyebrow>
              <h2 className={H2}>Transaction stages</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                The stages of an investment disposal follow the sequence set out on the{' '}
                <Link
                  href="/united-kingdom/sell"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  sell section page
                </Link>
                : instruction, preparation, launch, qualification, offers, heads of terms, due
                diligence, exchange and completion. What distinguishes the investment version is
                where the weight falls. Preparation carries the income verification described
                above; qualification carries the task of separating genuine investors from the
                merely curious; and due diligence concentrates on the leases, the covenant
                evidence and the reconciliation of every figure the memorandum stated.
              </p>
              <p>
                Tenant matters are handled inside the stages rather than around them. Where
                leases require notice of a sale or confer rights on defined events, those
                provisions are honoured and the timing is planned; where management of the asset
                transfers at completion, the handover is documented — statements, deposits,
                compliance records — so the buyer inherits a position that matches the record.
                Completion of an investment sale is, in effect, the transfer of a working
                system, and the documents should read as one.
              </p>
              <p>
                The taxes around the transaction follow the same discipline as elsewhere in this
                section. The purchaser’s transaction tax differs by jurisdiction and is a matter
                for the buyer and its advisers; the seller’s own taxes on a disposal depend on
                the holder’s circumstances and the jurisdiction, and are addressed with
                independent tax advice early enough to be planned for. No rates are asserted on
                this page, because the figures belong to advice grounded in the specific
                position, not to a web page.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VIII — FAQ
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

        {/* ═════════════════════════════════════════════════════════
            RELATED PAGES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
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
