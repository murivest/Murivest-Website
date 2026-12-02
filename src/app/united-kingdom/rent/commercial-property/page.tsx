import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/rent/commercial-property';
const PAGE_NAME = 'Commercial property to let in the United Kingdom';

export const metadata: Metadata = {
  title: 'Commercial Property To Let in the UK | Murivest',
  description: 'Commercial property to let in the United Kingdom through Murivest Group Ltd. Lease structures, rental terms, incentives, service charges and occupier support.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/rent/commercial-property' },
  openGraph: {
    title: 'Commercial Property To Let in the UK | Murivest',
    description: 'Commercial property to let in the United Kingdom through Murivest Group Ltd. Lease structures, rental terms, incentives, service charges and occupier support.',
    url: 'https://murivest.com/united-kingdom/rent/commercial-property',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Commercial Property To Let in the UK | Murivest',
    description: 'Commercial property to let in the United Kingdom through Murivest Group Ltd. Lease structures, rental terms, incentives, service charges and occupier support.',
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
      { '@type': 'ListItem', position: 3, name: 'Rent', item: `${SITE_URL}/united-kingdom/rent` },
      { '@type': 'ListItem', position: 4, name: 'Commercial property', item: `${SITE_URL}${PAGE_PATH}` },
    ] },
    { '@type': 'FAQPage', mainEntity: [
      { '@type': 'Question', name: 'How are commercial rents quoted?', acceptedAnswer: { '@type': 'Answer', text: 'Commercial rents are quoted per annum and exclusive of the costs that sit alongside occupation — business rates, service charge and, where applicable, VAT. The quoted rent is a headline; the total cost of occupation is built from it by adding the costs the lease assigns to the occupier. Murivest Group Ltd models that total before buildings are compared.' } },
      { '@type': 'Question', name: 'What does a full repairing and insuring lease mean for an occupier?', acceptedAnswer: { '@type': 'Answer', text: 'Under a full repairing and insuring lease the occupier bears the cost of keeping the premises repaired and of insuring the building, either directly or through the service charge. The structure is common in the United Kingdom, and its weight varies with the age and condition of the building, which is why the repairing obligation is read carefully before commitment.' } },
      { '@type': 'Question', name: 'How do rent reviews work?', acceptedAnswer: { '@type': 'Answer', text: 'A rent review moves the rent during the term on the dates the lease sets. Some reviews are upward-only, so the rent cannot fall below the rent passing; others are open market reviews, where the rent can move in either direction. Reviews are settled by negotiation against comparable evidence and, failing agreement, through the mechanism the lease provides.' } },
      { '@type': 'Question', name: 'What should an occupier check before signing a lease?', acceptedAnswer: { '@type': 'Answer', text: 'The points that carry the most consequence are the repairing obligation and the dilapidations it creates, the rent review pattern, the conditions attached to any break clause and the scope of the service charge. Business rates are confirmed separately for each building. Murivest Group Ltd works through these points with an occupier before heads of terms are agreed.' } },
    ] },
  ],
};
const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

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

const RELATED_ROUTES = [
  { title: 'Offices', desc: 'Grade A and Grade B space, serviced suites, fit-out stages and office lease terms.', href: '/united-kingdom/rent/offices' },
  { title: 'Retail', desc: 'High-street units, shopping centres, retail parks and standalone premises.', href: '/united-kingdom/rent/retail' },
  { title: 'Industrial', desc: 'Manufacturing facilities, trade units and industrial estates.', href: '/united-kingdom/rent/industrial' },
  { title: 'Warehouses', desc: 'Logistics, distribution and storage buildings with loading and yard detail.', href: '/united-kingdom/rent/warehouses' },
  { title: 'Locations', desc: 'City and area pages for the places Murivest publishes.', href: '/united-kingdom/locations' },
  { title: 'Contact', desc: 'Enquiries, requirements and the start of an engagement.', href: '/united-kingdom/contact' },
];

const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'How are commercial rents quoted?',
    answer:
      'Commercial rents are quoted per annum and exclusive of the costs that sit alongside occupation — business rates, service charge and, where applicable, VAT. The quoted rent is a headline; the total cost of occupation is built from it by adding the costs the lease assigns to the occupier. Murivest Group Ltd models that total before buildings are compared.',
  },
  {
    question: 'What does a full repairing and insuring lease mean for an occupier?',
    answer:
      'Under a full repairing and insuring lease the occupier bears the cost of keeping the premises repaired and of insuring the building, either directly or through the service charge. The structure is common in the United Kingdom, and its weight varies with the age and condition of the building, which is why the repairing obligation is read carefully before commitment.',
  },
  {
    question: 'How do rent reviews work?',
    answer:
      'A rent review moves the rent during the term on the dates the lease sets. Some reviews are upward-only, so the rent cannot fall below the rent passing; others are open market reviews, where the rent can move in either direction. Reviews are settled by negotiation against comparable evidence and, failing agreement, through the mechanism the lease provides.',
  },
  {
    question: 'What should an occupier check before signing a lease?',
    answer:
      'The points that carry the most consequence are the repairing obligation and the dilapidations it creates, the rent review pattern, the conditions attached to any break clause and the scope of the service charge. Business rates are confirmed separately for each building. Murivest Group Ltd works through these points with an occupier before heads of terms are agreed.',
  },
];

/* ─── MAIN PAGE ───────────────────────────────────────────────── */

export default function CommercialPropertyToLetPage() {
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
                href="/united-kingdom/rent"
                className="transition-colors duration-300 hover:text-[#C9A87C]"
              >
                Rent
              </Link>
              <span aria-hidden="true" className="h-px w-5 bg-white/25" />
              <span className="text-white/80">Commercial property</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>Rent — Commercial property</Eyebrow>
              <h1 className={H1}>Commercial property to let in the United Kingdom</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Commercial property to let in the United Kingdom spans offices, retail units, industrial premises and warehouses, taken by businesses under lease rather than by private tenants under tenancy. Murivest Group Ltd acts for occupiers across that field, from the statement of a requirement through to commitment on a lease.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                  Discuss a commercial requirement
                </Link>
                <Link href="/united-kingdom/listings/to-let" className={BTN_GHOST_DARK}>
                  View properties to let
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            I — COMMERCIAL LEASING (manifesto)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Overview</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>
              Commercial leasing, <em className="italic text-[#C9A87C]">two sides</em>
            </h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  This page sets out how the leasing process is structured and what an occupier should weigh before committing.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Commercial leasing has two sides. On one stand the owners of buildings — investors and institutions holding offices, retail units, industrial premises and warehouses as income-producing assets. On the other stand the occupiers — businesses whose operations, teams and customers need physical space. Instructions to let a building come from the ownership side; instructions to find one come from the occupier side. Murivest Group Ltd acts in both directions, by mandate, and keeps each engagement separate.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  The lease is the core document of the relationship. It fixes the term, the rent, the review pattern, the repairing obligation and the rights — breaks, alterations, assignment — that give the occupation its flexibility. Everything negotiable in a leasing transaction is negotiable inside that document, which is why occupiers are encouraged to read the obligations, not only the rent, before committing.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  For most businesses, premises are a statement about the next stage of the operation. The right building lets a team work efficiently, receives customers in the manner the business intends and stands behind the brand without drawing attention to itself. That outcome is earned in the leasing process — in the requirement, the shortlist and the negotiation — rather than at the viewing.
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {[
                    {
                      title: 'The ownership side',
                      desc: 'Instructions to let a building come from the ownership side — investors and institutions holding offices, retail units, industrial premises and warehouses as income-producing assets.',
                    },
                    {
                      title: 'The occupier side',
                      desc: 'Instructions to find one come from the occupier side — businesses whose operations, teams and customers need physical space.',
                    },
                    {
                      title: 'Mandate-only',
                      desc: 'Murivest Group Ltd acts in both directions, by mandate, and keeps each engagement separate.',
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

        {/* ═══════════════════════════════════════════════════════════
            II — RENTAL STRUCTURES
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Rents</Eyebrow>
              <h2 className={H2}>Rental structures</h2>
              <p className={`${BODY} mt-6`}>
                Commercial rents in the United Kingdom are quoted per annum, not per month, and they are quoted exclusive of the costs that sit alongside them — business rates, service charge and, where it applies, VAT. An occupier budgeting for premises therefore reads the quoted rent as the headline and builds the full occupancy cost underneath it. The passing rent — the rent actually passing under a lease in occupation — can differ from the rent quoted on an available building, and the two are kept distinct in every conversation Murivest Group Ltd has.
              </p>
              <p className={`${BODY} mt-6`}>
                Most commercial leases in the United Kingdom are structured as full repairing and insuring leases. In broad terms, the occupier bears the cost of keeping the premises repaired and the cost of insuring the building, either directly or through the service charge. The structure is standard, but its weight varies with the age and condition of the building, which is one reason the same quoted rent can represent very different total costs.
              </p>
              <p className={`${BODY} mt-6`}>
                The discipline at this stage is simple: establish what the quoted rent excludes, and model the whole cost of occupation before comparing buildings. Two premises at the same rent can differ materially once service charge, rates and repairing liability are counted.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            III — LEASE TERMS
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Terms</Eyebrow>
              <h2 className={H2}>Lease terms</h2>
              <p className={`${BODY} mt-6`}>
                Lease terms are structured by negotiation, and the structures vary with the building, the market and the parties. A term is commonly structured around a fixed length agreed between landlord and occupier, with rent reviews falling inside it at agreed intervals and, in some leases, break rights giving one or both parties a route out at defined points. Nothing about that structure is fixed by rule: shorter terms, longer terms and intermediate arrangements all appear in the market, and the right answer depends on the occupier’s plans rather than on convention.
              </p>
              <p className={`${BODY} mt-6`}>
                The points an occupier weighs when shaping a term include the planning horizon of the business, the capital it intends to spend on fit-out, the flexibility it may need and the cost of the security the term implies. A longer term can support a larger investment in the premises; a shorter term, or a term with workable break rights, preserves the ability to move.
              </p>
              <p className={`${BODY} mt-6`}>
                Landlord and tenant law differs across England, Wales, Scotland and Northern Ireland, and the security a term carries depends on the jurisdiction as well as the document. Murivest Group Ltd treats jurisdiction as a first-order question in every leasing instruction and confirms the position during transaction work.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            IV — INCENTIVES
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Incentives</Eyebrow>
              <h2 className={H2}>Incentives</h2>
              <p className={`${BODY} mt-6`}>
                Incentives are the landlord-side concessions that shape the effective cost of a lease. The most common is the rent-free period — an agreed span at the start of the term during which rent is not payable. Its length is a matter of negotiation, not entitlement, and it interacts with everything else in the lease: a longer rent-free period against a shorter term reads differently from the same concession against a long one.
              </p>
              <p className={`${BODY} mt-6`}>
                Fit-out contributions are the second family of incentive. A landlord may contribute toward the cost of fitting the premises out — the works that turn an empty shell into a working space. The form and scale of such contributions vary, and they are agreed in the negotiation alongside the rent and the term rather than quoted as a standing feature.
              </p>
              <p className={`${BODY} mt-6`}>
                The way to read incentives is against the whole structure of the lease, never in isolation. A headline rent discounted by a rent-free period still has to be sustained when the rent-free period ends, and a fit-out contribution does not change the repairing obligation that follows. Murivest Group Ltd models incentives as part of total occupancy cost, so that comparisons between buildings are made on like terms.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            STATEMENT — pullquote
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-20 lg:py-28`}>
            <div className="mx-auto max-w-4xl text-center">
              <p className={`${SEASONS} text-2xl italic leading-[1.4] text-[#F8F7F4] md:text-3xl`}>
                A lease is read twice — once for the rent, and again for the obligations that travel with it.
              </p>
              <div className="mx-auto mt-8 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            V — RENT REVIEWS
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Reviews</Eyebrow>
              <h2 className={H2}>Rent reviews</h2>
              <p className={`${BODY} mt-6`}>
                Rent reviews are the mechanism by which the rent moves during a term, and they appear in two broad patterns. Under an upward-only review, the rent is assessed against the open market but cannot fall below the rent already passing — the review can hold the rent or raise it, but not reduce it. Under an open market review, the rent is assessed against the market without that floor and can move in either direction. Which pattern applies is a term of the lease, and it materially shapes the cost trajectory of an occupation.
              </p>
              <p className={`${BODY} mt-6`}>
                A review falls on the dates the lease sets. In practice a review is settled by negotiation between the parties, supported by evidence of comparable lettings, and, where negotiation fails, by the dispute-resolution mechanism the lease provides. The evidence, the assumptions and the date all matter, and they are the substance of the review rather than its paperwork.
              </p>
              <p className={`${BODY} mt-6`}>
                For an occupier, the review pattern is a planning input, not a detail. A cost model built on a single assumption about future rent conceals the very risk the review creates; modelling scenarios — where the market moves against the occupation and where it moves with it — is the honest way to read a term.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            VI — SERVICE CHARGES
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Running costs</Eyebrow>
              <h2 className={H2}>Service charges</h2>
              <p className={`${BODY} mt-6`}>
                The service charge is the mechanism by which the running costs of a building are shared among the occupiers who benefit from them. It collects the costs of maintaining and operating the common parts and services — cleaning, security, maintenance, building insurance, management — and apportions them across the building, usually in proportion to floor area. In a multi-let building it is the principal way the condition of shared space is paid for.
              </p>
              <p className={`${BODY} mt-6`}>
                The scope of the service charge is set by the lease, and the quality of its administration varies. A well-run charge is transparent: costs are certified, the basis of apportionment is explained and the occupier can see what is being recovered and why. The lease may also exclude categories of cost — capital works, for instance, or the costs of specific services — and those exclusions are worth establishing before commitment rather than discovering afterwards.
              </p>
              <p className={`${BODY} mt-6`}>
                Because the charge reflects real running costs, it moves. An occupier budgeting for premises should treat the service charge as a variable cost, provide headroom for it and read the historical certification of a building where it is available. A quoted rent without the service charge beside it is an incomplete comparison.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            VII — BREAK CLAUSES
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Flexibility</Eyebrow>
              <h2 className={H2}>Break clauses</h2>
              <p className={`${BODY} mt-6`}>
                A break clause is the provision that allows a lease to be ended at a defined point before the term expires. It may sit with the occupier, with the landlord or with both, and it operates on the notice the lease prescribes. For an occupier, an occupier-only break is the principal source of flexibility in a lease; it converts a long commitment into a conditional one.
              </p>
              <p className={`${BODY} mt-6`}>
                Breaks are commonly conditional, and the conditions are enforced strictly. A break may require the rent to have been paid, the premises to be given up in a defined condition or specific covenants to have been observed; whether a break has been validly exercised turns on those conditions and on the precision of the notice. This is the part of a lease where technical detail carries real consequence, and it is read line by line.
              </p>
              <p className={`${BODY} mt-6`}>
                The presence or absence of break rights is also a commercial point. A lease without a break commits the occupier for the full term, and that commitment is priced into the negotiation — often through stronger incentives. Occupiers weighing a term against a break-free alternative are weighing flexibility against concession, and Murivest Group Ltd models that trade explicitly rather than leaving it to instinct.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            VIII — OCCUPIER REQUIREMENTS
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Requirements</Eyebrow>
              <h2 className={H2}>Occupier requirements</h2>
              <p className={`${BODY} mt-6`}>
                An occupier requirement is captured as a structured brief before any search begins. It records the use the premises will serve, the area required, the locations in play, the specification the operation depends on, the term the business prefers and the date by which occupation must begin. Each element narrows the field; together they turn a general enquiry into a searchable instruction.
              </p>
              <p className={`${BODY} mt-6`}>
                The brief is worked against the managed dataset of available premises and against the wider market, and it returns a shortlist rather than a directory. Viewings test what particulars cannot — the condition of the space, the behaviour of the building, the feel of the location. From there the process narrows to a preferred building and a negotiation: heads of terms covering rent, term, incentives, break rights and repair, and then the lease itself.
              </p>
              <p className={`${BODY} mt-6`}>
                Occupiers sometimes arrive with a brief that has hardened into a single answer — one location, one specification, one term. Murivest Group Ltd tests the brief before working it, because the assumptions inside a requirement are often where the better options sit. A requirement that survives challenge is stronger for it; one that changes was improved by the question.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            IX — RISKS AND CONSIDERATIONS
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Risks</Eyebrow>
              <h2 className={H2}>Risks and considerations</h2>
              <p className={`${BODY} mt-6`}>
                Four exposures deserve an occupier’s attention before commitment, and none of them is hidden in the documentation.
              </p>
            </div>

            <KVTable
              className="mt-14"
              rows={[
                { k: 'Dilapidations', v: 'Dilapidations are the end-of-term liability created by the repairing obligation. At or after expiry, the landlord may claim the cost of returning the premises to the condition the lease requires, and the liability can be material. It is managed by understanding the obligation when the lease is granted — a schedule of condition, where agreed, can limit what is claimed — and by planning the works, if any, before the term ends.' },
                { k: 'Rent reviews', v: 'Rent review exposure sits in the review pattern. Under an upward-only review, a falling market does not reduce the rent; the review holds it. An occupier modelling a long term should therefore model the downside as well as the upside, because the structure of the lease may remove the protection a falling market would otherwise provide.' },
                { k: 'Break conditions', v: 'Break conditions are enforced strictly, and a break that fails — through missed notice, unpaid rent or unrepaired premises — restores the full weight of the term. The conditions are read line by line, and compliance is planned as a project, not assumed.' },
                { k: 'Business rates', v: 'Business rates are a separate occupier cost, arising from occupation and payable whether or not the premises are used intensively. Liability, relief and the timing of changes are confirmed for each building before commitment; they are never assumed from the rent.' },
              ]}
            />
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            X — AVAILABLE PROPERTIES
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Availability</Eyebrow>
              <h2 className={H2}>Available properties</h2>
              <p className={`${BODY} mt-6`}>
                Availability is published from the managed listings dataset rather than assembled for this page. Commercial premises to let — offices, retail units, industrial premises and warehouses — are listed on the{' '}
                <Link href="/united-kingdom/listings/to-let" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                  listings page
                </Link>{' '}
                with particulars that reflect the position as verified at publication: the space on offer, its specification, its location and the basis on which it is available. The schedule changes as instructions are added, let or withdrawn, so the listings page is the current record and this page explains how to use it.
              </p>
              <p className={`${BODY} mt-6`}>
                Two routes lead from here. The first is to browse: open the listings page, filter to properties to let and read the particulars of anything that fits the requirement. The second is to enquire: state the requirement through the contact page and let the team respond with the buildings that match it, including availability that is not yet published or that would not surface under a filter. For occupiers with a defined brief, the second route is usually faster, because the response is built around the requirement rather than around browsing.
              </p>
              <p className={`${BODY} mt-6`}>
                In either case the next step is the same. A shortlist is qualified, viewings are arranged where it justifies them, and the negotiation is conducted on the structures set out in the sections above. From there the process narrows to a preferred building and a lease.
              </p>
            </div>

            <div className="mt-14 max-w-2xl border-l-2 border-[#8B7355] bg-[#F8F7F4] p-8 lg:p-10">
              <p className="tnr text-[13px] leading-[1.9] text-[#5A5A5A]">
                Current commercial availability changes as instructions are added, let or withdrawn. The live schedule of properties to let is maintained on the listings page.
              </p>
              <p className="tnr mt-4 text-[13px] leading-[1.9] text-[#5A5A5A]">
                <Link href="/united-kingdom/listings/to-let" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                  View properties to let
                </Link>
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            XI — FAQ (details/summary)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-4">
                <Eyebrow>Questions</Eyebrow>
                <h2 className={`${H2} mb-6`}>Frequently asked questions</h2>
              </div>

              <div className="lg:col-span-8">
                {FAQ_ITEMS.map((faq) => (
                  <details key={faq.question} className="group border-b border-[#E5E2DC] py-6 first:border-t">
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
            RELATED — numbered hairline index
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Related</Eyebrow>
              <h2 className={H2}>Related pages</h2>
            </div>

            <div className="mt-16">
              {RELATED_ROUTES.map((r, i) => (
                <IndexRow
                  key={r.title}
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

        {/* ═════════════════════════════════════════════════════════════
            CLOSING — slogan, desk routes, compliance.
        ═════════════════════════════════════════════════════════════ */}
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
