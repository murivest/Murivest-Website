import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/invest/opportunities';
const PAGE_NAME = 'Investment Opportunities in the United Kingdom';

export const metadata: Metadata = {
  title: 'Investment Opportunities in the United Kingdom | Murivest',
  description: 'How Murivest Group Ltd presents live and near-term UK investment opportunities from its managed dataset, with mandate, KYC and confidentiality explained.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/invest/opportunities' },
  openGraph: {
    title: 'Investment Opportunities in the United Kingdom | Murivest',
    description: 'How Murivest Group Ltd presents live and near-term UK investment opportunities from its managed dataset, with mandate, KYC and confidentiality explained.',
    url: 'https://murivest.com/united-kingdom/invest/opportunities',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Investment Opportunities in the United Kingdom | Murivest',
    description: 'How Murivest Group Ltd presents live and near-term UK investment opportunities from its managed dataset, with mandate, KYC and confidentiality explained.',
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
      { '@type': 'ListItem', position: 3, name: 'Invest', item: `${SITE_URL}/united-kingdom/invest` },
      { '@type': 'ListItem', position: 4, name: PAGE_NAME, item: `${SITE_URL}${PAGE_PATH}` },
    ] },
    { '@type': 'FAQPage', mainEntity: [
      { '@type': 'Question', name: 'Where can I see the investment opportunities currently published?', acceptedAnswer: { '@type': 'Answer', text: 'The live record sits on the investment properties listings page, which is drawn from the managed dataset and updated as instructions are added, sold or withdrawn. Records are published as engagements and authorisations permit. Registered clients receive fuller access through the Investor Suite once verification is complete.' } },
      { '@type': 'Question', name: 'What does near-term mean for an opportunity?', acceptedAnswer: { '@type': 'Answer', text: 'A near-term opportunity is an engagement that has not yet reached the published record: an asset an owner has authorised for discrete introduction, or a mandate search expected to produce candidates shortly. Near-term engagements are presented discretely to qualified clients, and nothing confidential about them appears on the open site.' } },
      { '@type': 'Question', name: 'Do I need a mandate to see opportunities?', acceptedAnswer: { '@type': 'Answer', text: 'Published records are open to read without any instruction. What a mandate adds is depth: tailored presentations, off-market introductions under owner authorisation, and analysis worked against the client’s own requirement. Access to that depth follows the mandate and KYC/AML verification.' } },
      { '@type': 'Question', name: 'Does Murivest Group Ltd pool capital or sell investment products?', acceptedAnswer: { '@type': 'Answer', text: 'No. Murivest Group Ltd does not pool capital, does not operate collective investment schemes and does not offer unlicensed financial products. Engagements are mandate-only and subject to KYC and AML verification, and the client owns any acquired asset outright in its own name or structure.' } },
      { '@type': 'Question', name: 'Which jurisdictions does the opportunities practice cover?', acceptedAnswer: { '@type': 'Answer', text: 'Murivest Group Ltd provides commercial real estate services across the United Kingdom. England, Wales, Scotland and Northern Ireland each maintain their own property law, tenure and transaction tax regime, so jurisdiction-specific points are confirmed during transaction work rather than assumed on the page.' } },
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
    title: 'Mandate-only',
    desc: 'One instruction at a time, with no pooled vehicles and no shared capital.',
  },
  {
    title: 'KYC and AML verification',
    desc: 'Identity, authority and source of funds are verified before work begins, as they are across institutional real estate.',
  },
  {
    title: 'Confidentiality',
    desc: 'Nothing an owner has authorised for discrete introduction is published on the open site.',
  },
];

const PRESENTATION_ROWS = [
  { k: 'Particulars', v: 'Location, description, specification and tenure, stated as the record supplies them and corrected where diligence finds otherwise.' },
  { k: 'Income record', v: 'The income as documented. Contracted rent is shown as contracted, and a target or estimated rent is shown with its label and its assumptions.' },
  { k: 'Expenditure', v: 'Management, service charges where they apply, planned capital works and non-recoverable costs, stated separately from income.' },
  { k: 'Documentation', v: 'Title, leases or tenancy agreements, statutory certificates and compliance records, in the form they actually exist.' },
  { k: 'Jurisdiction', v: 'The nation the asset sits in, because property law, tenure and transaction tax differ across England, Wales, Scotland and Northern Ireland.' },
];

const PROCESS = [
  {
    title: 'The written requirement',
    desc: 'Sector, location, size, income profile, expenditure tolerance and financing parameters, set down before any search begins. The requirement is the standard against which every candidate is measured.',
  },
  {
    title: 'The mandate',
    desc: 'Murivest Group Ltd is instructed on a named brief for a named client. Engagements are mandate-only: one instruction at a time, with no pooled vehicles and no shared capital.',
  },
  {
    title: 'KYC and AML verification',
    desc: 'Identity, authority and source of funds are verified before work begins, as they are across institutional real estate. Verification protects both parties and is completed once, not per opportunity.',
  },
  {
    title: 'Sourcing and presentation',
    desc: 'The desk works the requirement against the managed dataset, the open market and authorised off-market engagements, and presents the candidates that fit.',
  },
  {
    title: 'Decision and transaction',
    desc: 'The client decides on the evidence. Where an acquisition proceeds, it proceeds in the client’s own name or structure, with due diligence completed before exchange, not after.',
  },
];

const FAQS: { question: string; answer: React.ReactNode }[] = [
  {
    question: 'Where can I see the investment opportunities currently published?',
    answer: (
      <>The live record sits on the{' '}
      <Link href="/united-kingdom/listings/investment-properties" className={LINK_LIGHT}>investment properties</Link>{' '}
      listings page, which is drawn from the managed dataset and updated as instructions are added, sold or withdrawn. Records are published as engagements and authorisations permit. Registered clients receive fuller access through the Investor Suite once verification is complete.</>
    ),
  },
  {
    question: 'What does near-term mean for an opportunity?',
    answer: (
      <>A near-term opportunity is an engagement that has not yet reached the published record: an asset an owner has authorised for discrete introduction, or a mandate search expected to produce candidates shortly. Near-term engagements are presented discretely to qualified clients. Nothing confidential about them appears on the open site.</>
    ),
  },
  {
    question: 'Do I need a mandate to see opportunities?',
    answer: (
      <>Published records are open to read without any instruction. What a mandate adds is depth: tailored presentations, off-market introductions under owner authorisation, and analysis worked against the client’s own requirement. Access to that depth follows the mandate and KYC/AML verification.</>
    ),
  },
  {
    question: 'Does Murivest Group Ltd pool capital or sell investment products?',
    answer: (
      <>No. Murivest Group Ltd does not pool capital, does not operate collective investment schemes and does not offer unlicensed financial products. Engagements are mandate-only and subject to KYC and AML verification, and the client owns any acquired asset outright in its own name or structure.</>
    ),
  },
  {
    question: 'Which jurisdictions does the opportunities practice cover?',
    answer: (
      <>Murivest Group Ltd provides commercial real estate services across the United Kingdom. England, Wales, Scotland and Northern Ireland each maintain their own property law, tenure and transaction tax regime. Jurisdiction-specific points are therefore confirmed during transaction work rather than assumed on the page.</>
    ),
  },
];

const RELATED: { title: string; desc: string; href: string }[] = [
  {
    title: 'Off-market',
    desc: 'Discreet introductions under owner authorisation, with the disclosure controls explained.',
    href: '/united-kingdom/invest/off-market',
  },
  {
    title: 'Institutional investors',
    desc: 'Mandate structures, qualification and engagement for family offices, private banks and institutions.',
    href: '/united-kingdom/invest/institutional-investors',
  },
  {
    title: 'Investment property listings',
    desc: 'The live record of investment properties published from the managed dataset.',
    href: '/united-kingdom/listings/investment-properties',
  },
  {
    title: 'Investor Suite',
    desc: 'Registered access to off-market engagements, documents and investment briefs.',
    href: '/united-kingdom/investor',
  },
  {
    title: 'Acquisition mandate',
    desc: 'How a written requirement becomes an instruction and the search begins.',
    href: '/united-kingdom/acquisition-mandate',
  },
  {
    title: 'Contact',
    desc: 'General enquiries to the United Kingdom desk, before or after verification.',
    href: '/united-kingdom/contact',
  },
];

export default function InvestmentOpportunitiesPage() {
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
              <span className="text-white/80">Opportunities</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Invest — Opportunities</Eyebrow>
              <h1 className={H1}>Investment Opportunities in the United Kingdom</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                An investment opportunity, as this page uses the term, is a real engagement rather than a label: a property published from the managed dataset, or an owner-authorised introduction advancing toward presentation. Murivest Group Ltd presents opportunities where they can be verified, to clients whose requirement and verification come first. This page explains what is published, how material is presented and what confidentiality protects.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link href="/united-kingdom/acquisition-mandate" className={BTN_ON_DARK}>
                  Discuss an acquisition mandate
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            THE LIVE RECORD (manifesto)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>The live record</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>
              An opportunity is <em className="italic text-[#C9A87C]">verified</em>{' '}
              before it is presented, never afterwards.
            </h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#F8F7F4] md:text-2xl`}>
                  Live and near-term opportunities, where verified
                </h3>
                <p className="tnr mt-6 text-[14px] leading-[1.95] text-white/75">
                  Live opportunities are the records published on the listings pages: investment properties on the market now, documented and available for consideration. Near-term opportunities are engagements that have not reached that point — assets an owner has authorised for discrete introduction, or a search advancing under a client mandate that is expected to produce candidates shortly. Both categories rest on the same foundation. A verifiable engagement sits behind each one, and the engagement, not the headline, decides what may be shown.
                </p>
                <p className="tnr mt-6 text-[14px] leading-[1.95] text-white/75">
                  Verification comes first because a presented opportunity without its documents is only a suggestion. Before anything reaches a client, the particulars are checked against the record, the tenure is read, the income is traced to its documentation and the expenditure profile is stated alongside it. Where a figure is an estimate, it is presented as an estimate with the assumption that produced it written next to it. Where income is a target rather than a contracted rent, the label says so.
                </p>
                <p className="tnr mt-6 text-[14px] leading-[1.95] text-white/75">
                  The live record itself sits on the{' '}
                  <Link href="/united-kingdom/listings/investment-properties" className={LINK_DARK}>investment properties</Link>{' '}
                  listings page, which is drawn from the managed dataset and updated as instructions are added, sold or withdrawn. This page deliberately does not reproduce that record, because a copy would fall out of date the moment a transaction completed. The listings page is the source of truth; the sections below explain how the material behind it reaches a client.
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

            <div className="mt-14 max-w-2xl border-l-2 border-[#C9A87C]/70 bg-white/[0.03] p-8 lg:p-10">
              <p className="tnr text-[13px] leading-[1.9] text-white/60">
                Records for this category are published from Murivest Group Ltd’s managed dataset as engagements and authorisations permit. Registered clients receive fuller access through the{' '}
                <Link href="/united-kingdom/investor" className={LINK_DARK}>Investor Suite</Link>{' '}
                once verification is complete. To discuss current availability, contact the United Kingdom desk.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            HOW OPPORTUNITIES ARE PRESENTED
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Presentation</Eyebrow>
              <h2 className={H2}>How opportunities are presented</h2>
              <div className={`${BODY} mt-6`}>
                <p>
                  A presentation follows a settled shape, so that one engagement can be compared against another on the same terms. The elements are consistent across sectors and across England, Wales, Scotland and Northern Ireland:
                </p>
              </div>
            </div>

            <KVTable className="mt-14" rows={PRESENTATION_ROWS} />

            <div className={`${BODY} mt-14 max-w-2xl space-y-6`}>
              <p>
                The discipline runs in both directions. Material that would flatter an asset is not added, and material that would unflatter it is not omitted; a presentation is a working document for a decision, not a brochure for a purchase. Views on price are stated as views, and nothing in a presentation is a formal valuation. Where one is required, it is commissioned explicitly, with its basis, purpose and limitations stated.
              </p>
              <p>
                For many investors the point of this process is not any single acquisition but the position the acquisitions add up to over time: income held in durable leases across more than one jurisdiction, capital stored in buildings that can be documented to the next generation, and a portfolio that can be defended line by line when it is examined. That aspiration is served by patient, verified presentation. It is defeated quietly by the asset that arrives with its story polished and its papers missing.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            THE MANDATE AND KYC PROCESS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Process</Eyebrow>
              <h2 className={H2}>The mandate and KYC process</h2>
              <div className={`${BODY} mt-6`}>
                <p>
                  Access to opportunities runs through the same gate for every client, private or institutional, and the sequence is deliberately plain:
                </p>
              </div>
            </div>

            <div className="mt-16">
              {PROCESS.map((s, i) => (
                <IndexRow
                  key={s.title}
                  n={i + 1}
                  title={s.title}
                  desc={s.desc}
                  last={i === PROCESS.length - 1}
                />
              ))}
            </div>

            <div className={`${BODY} mt-14 max-w-2xl space-y-6`}>
              <p>
                The sequence matters because it keeps the order of operations honest. The requirement precedes the search, verification precedes disclosure, and analysis precedes the offer. A client who sees an opportunity has already been verified, and an opportunity that reaches a client has already been checked; neither step is skipped to save time, because each is what makes the other safe.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            CONFIDENTIALITY
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Confidentiality</Eyebrow>
              <h2 className={H2}>Confidentiality and what it protects</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Confidentiality in this context is specific, not ceremonial. Owner identities are not disclosed without the owner’s agreement, internal pricing and terms under negotiation remain private to the parties, and nothing an owner has authorised for discrete introduction is published on the open site. What the public record shows is the fact that an engagement exists — a category, a location band and a status — and nothing beyond it.
                </p>
                <p>
                  The same protection runs the other way. A client’s requirement, financing position and negotiating posture are the client’s own, and mandate work is conducted for the instructing client rather than for an audience. The <Link href="/united-kingdom/invest/off-market" className={LINK_LIGHT}>off-market</Link> page sets out the disclosure controls in full, and the <Link href="/united-kingdom/invest/institutional-investors" className={LINK_LIGHT}>institutional investors</Link> page describes how these standards extend to family offices, private banks and institutions. General enquiries can begin on the <Link href="/united-kingdom/contact" className={LINK_LIGHT}>contact</Link> page.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            LIMITS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Limits</Eyebrow>
              <h2 className={H2}>What an opportunity is not</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  A presented opportunity is not a recommendation, and it is not an assurance of outcome. Availability changes as instructions are added, sold or withdrawn; an engagement that is live this month may be under offer the next, and near-term engagements can stall at any point before presentation. Direct property is illiquid relative to financial assets, and an exit takes months to organise even when everything goes well.
                </p>
                <p>
                  Estimates inside a presentation remain estimates. A rent review outcome, a refurbishment cost and an exit view each carry assumptions, and each can be wrong in either direction. Competition is real as well: a candidate that fits one requirement may fit several, and the price that secures it is set by the process rather than by the particulars. No income level, yield or outcome is guaranteed, and views on price and yield are not formal valuations.
                </p>
                <p>
                  Jurisdiction shapes what an opportunity means in practice. England, Wales, Scotland and Northern Ireland each maintain their own property law, land registration and transaction tax regime, so the same category of asset can carry different obligations across a border. Jurisdiction-specific points are confirmed during transaction work rather than assumed on this page.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            CHOOSING THE ROUTE IN
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Engagement</Eyebrow>
              <h2 className={H2}>Choosing the route in</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Three routes lead in, and the right one depends on how settled the requirement is. Investors who know what they are looking for begin with the <Link href="/united-kingdom/acquisition-mandate" className={LINK_LIGHT}>acquisition mandate</Link>, which turns the requirement into an instruction and puts the search to work. Those who prefer to establish the relationship before publishing a requirement may <Link href="/united-kingdom/register-interest" className={LINK_LIGHT}>register interest</Link> instead. Registered clients who have completed verification receive fuller access through the <Link href="/united-kingdom/investor" className={LINK_LIGHT}>Investor Suite</Link>.
                </p>
                <p>
                  Whichever route is taken, the destination is the same: a written requirement, worked against criteria, answered with verified material. The pages around this one describe the same process from their own angles — off-market practice, investment strategy and institutional engagement each add a layer of detail to what is set out here.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            FAQ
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
                    <div className="tnr mt-4 max-w-2xl text-[14px] leading-[1.85] text-[#5A5A5A]">
                      {faq.answer}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            RELATED PAGES (numbered index)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Related</Eyebrow>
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
