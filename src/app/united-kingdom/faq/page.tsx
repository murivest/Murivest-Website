import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/faq';
const PAGE_NAME = 'Frequently Asked Questions';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions | Murivest United Kingdom',
  description: 'Frequently asked questions about buying, renting, investing in and selling United Kingdom property through Murivest Group Ltd — engagement, mandates and confidentiality.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/faq' },
  openGraph: {
    title: 'Frequently Asked Questions | Murivest United Kingdom',
    description: 'Frequently asked questions about buying, renting, investing in and selling United Kingdom property through Murivest Group Ltd — engagement, mandates and confidentiality.',
    url: 'https://murivest.com/united-kingdom/faq',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Frequently Asked Questions | Murivest United Kingdom',
    description: 'Frequently asked questions about buying, renting, investing in and selling United Kingdom property through Murivest Group Ltd — engagement, mandates and confidentiality.',
  },
};

const FAQ_SECTIONS = [
  {
    id: 'general',
    roman: 'I',
    eyebrow: 'General',
    heading: 'General questions',
    intro: 'The questions asked most often about the firm, the boundaries of its engagement and the jurisdictions it covers. Each answer states the position directly, and the pages named in the answers carry the detail.',
    questions: [
      {
        q: 'What does Murivest Group Ltd do in the United Kingdom?',
        a: 'Murivest Group Ltd provides commercial real estate services — brokerage, property and asset management, and investment property services — across the United Kingdom, alongside its work in East Africa, the United Arab Emirates and international markets. The desk represents buyers, sellers, occupiers and investors. Every engagement is conducted by mandate and is subject to KYC and AML verification before it begins.',
      },
      {
        q: 'Does Murivest provide regulated financial advice?',
        a: 'No. Murivest Group Ltd provides commercial real estate services — representation, analysis and transaction management — and does not provide regulated financial advice, pool capital or operate collective investment schemes. Where formal advice of any kind is required, it is obtained from the appropriate professional and stated with its basis, purpose and limitations.',
      },
      {
        q: 'Which parts of the United Kingdom does the practice cover?',
        a: 'The practice works across England, Wales, Scotland and Northern Ireland. Each nation maintains its own property law, land registration framework, tenure system and transaction tax regime, so jurisdiction-specific points are confirmed during transaction work rather than assumed on these pages. The locations pages set out the places published in detail.',
      },
      {
        q: 'How does an engagement begin?',
        a: 'With a conversation, not a commitment. Most relationships begin through the contact desk, by registering interest or, where a requirement is already formed, through an acquisition mandate. Identity, authority and source of funds are verified before any work begins, as they are across institutional real estate.',
      },
    ],
  },
  {
    id: 'buying',
    roman: 'II',
    eyebrow: 'Buying',
    heading: 'Questions from buyers',
    intro: 'What the buying service covers, how engagement begins, what the transaction costs involve and how the process works for buyers operating from outside the country. The buying-process guide sets out the stages in full.',
    questions: [
      {
        q: 'What does the buying service cover?',
        a: 'The acquisition service runs from a written requirement through sourcing, analysis, negotiation and due diligence to exchange and completion. It covers commercial and residential property, and the acquisition advisory page describes each stage in the order it happens. Buyers who already know their requirement can begin with the acquisition route; those who prefer to establish the relationship first may register interest instead.',
      },
      {
        q: 'Do I need a mandate to buy through Murivest?',
        a: 'Engagements are conducted by mandate — a named instruction for a named client — which is how the desk keeps one client’s requirement, budget and negotiating position its own. Before a mandate begins, KYC and AML verification is completed. The conversation that precedes any of this is straightforward and carries no obligation.',
      },
      {
        q: 'How are purchase costs handled in the analysis?',
        a: 'Transaction costs — legal fees, surveys and the transaction tax that applies in the relevant nation — are stated as part of the analysis rather than left outside it. Transaction tax differs across England, Northern Ireland, Scotland and Wales, so the applicable regime is identified for each asset rather than quoted generically. No rates are published on this site; official government calculators and the client’s professional advisers confirm the figures for a specific transaction.',
      },
      {
        q: 'Can I buy without visiting the United Kingdom?',
        a: 'Remote engagement is possible, and the process is built to support it: documentation handled through the desk, viewings and inspections arranged with local professionals, and reporting arranged to the client’s own rhythm. The legal work is carried out by the client’s solicitor or licensed conveyancer, and jurisdiction-specific requirements are confirmed during the transaction. The buying-process guide walks through the stages a remote buyer should expect.',
      },
    ],
  },
  {
    id: 'renting',
    roman: 'III',
    eyebrow: 'Renting',
    heading: 'Questions from tenants and occupiers',
    intro: 'Questions from residential tenants and commercial occupiers. Letting and leasing are addressed separately here, as they are throughout the site, because the two relationships are governed by different law and different documents.',
    questions: [
      {
        q: 'What is the difference between letting and leasing?',
        a: 'The two words describe different relationships and are kept separate throughout the site. Letting is residential: a home occupied under a tenancy agreement, with the protections and obligations that housing law provides. Leasing is commercial: business premises occupied under a lease, with terms measured in years and obligations assigned between landlord and tenant by the lease document.',
      },
      {
        q: 'How do I find a property to rent?',
        a: 'Published residential and commercial availability is listed on the rent pages, separated by type so the two markets are not confused. Availability changes as tenancies are agreed and properties are withdrawn, so the listings are a live record rather than a catalogue. Where nothing published fits, a requirement can be registered and the desk can search on the client’s behalf.',
      },
      {
        q: 'What should I check before signing a lease?',
        a: 'The rent and the review pattern, the term and any break rights, the repairing and insurance obligations, service charge arrangements where they apply, and any works the tenant is required to fund. These points determine what the occupation actually costs over its full term, not only at the outset. Independent legal advice on the lease is expected practice, and the desk supplies the documentation needed for it.',
      },
      {
        q: 'What does a deposit or guarantee involve?',
        a: 'Requirements vary by property and by landlord, and are stated per listing or per negotiation rather than assumed. Commercial landlords commonly require a rent deposit or guarantee against the obligations of the lease; residential deposits follow the regime that applies in the relevant nation. The applicable arrangement is confirmed in writing before any commitment is made.',
      },
    ],
  },
  {
    id: 'investing',
    roman: 'IV',
    eyebrow: 'Investing',
    heading: 'Questions from investors',
    intro: 'Questions from private and institutional investors on the routes into the practice, the boundaries that govern it, how returns are discussed and how off-market access works. The invest pages carry the detail behind each answer.',
    questions: [
      {
        q: 'How do I start investing in UK property through Murivest?',
        a: 'Two routes exist, and neither carries an obligation at the outset. Where a requirement is already formed — sector, location, budget and income profile — the acquisition mandate sets it out in writing and the search follows. Where the relationship should come first, registering interest establishes contact, and verification and mandate definition follow at the client’s pace.',
      },
      {
        q: 'Does Murivest pool capital or operate funds?',
        a: 'No. Murivest Group Ltd does not pool capital, does not operate collective investment schemes and does not offer unlicensed financial products. Engagements are mandate-only, and any acquired asset is owned outright by the client’s own structure. The regulatory disclosures page states the boundaries in full.',
      },
      {
        q: 'What returns can I expect from UK property?',
        a: 'No return can be promised, and this site publishes none as such. Income and yield views are stated as views, gross figures are shown separately from net, and a target rent is never presented as a contracted rent. Views on price and yield are not formal valuations; where a formal valuation is required it will be explicitly stated with its basis, purpose and limitations.',
      },
      {
        q: 'What is off-market access and who qualifies for it?',
        a: 'Some owners authorise a discrete introduction of their property to qualified counterparties before, or instead of, a public campaign. Off-market engagements are introduced only to verified clients, because the owner’s confidentiality depends on it. KYC and AML verification is therefore the gate, and the off-market sourcing page explains how authorisation and disclosure controls work.',
      },
    ],
  },
  {
    id: 'selling',
    roman: 'V',
    eyebrow: 'Selling',
    heading: 'Questions from owners and sellers',
    intro: 'Questions from owners considering a disposal — how an instruction runs, how pricing is formed, what the marketing choices are and what documentation the seller provides.',
    questions: [
      {
        q: 'How does a disposal instruction work?',
        a: 'The owner instructs the desk, the asset is analysed — tenure, income, documentation, condition and the likely buyer — and a strategy is agreed before anything is marketed. The disposal advisory page describes the stages from instruction through to exchange. Views of value formed during this work are views, not formal valuations.',
      },
      {
        q: 'How is the asking price set?',
        a: 'From the evidence the asset itself provides: the lease or tenancy documentation behind the income, the covenant behind that income, and comparable transactions where they can be established. The outcome is a reasoned view stated with its assumptions, and it is distinguished from a formal valuation. Where a formal valuation is needed, it is obtained separately and stated with its basis, purpose and limitations.',
      },
      {
        q: 'Will my sale be marketed publicly?',
        a: 'That is the owner’s choice. Some disposals run as open campaigns across the published listings and the usual market channels; others proceed as discrete introductions to verified counterparties under recorded authorisation. The disclosure controls are the same in either case: nothing confidential — owner identity, internal pricing, terms under negotiation — is published without agreement.',
      },
      {
        q: 'What documentation does a seller provide?',
        a: 'Title documents, the lease or tenancy documentation behind any income, compliance records, and the service charge and expenditure history where they exist. Due diligence is completed by the buyer’s side before exchange, and a well-prepared document set is the fastest route to a clean transaction. The desk assembles and reviews the set with the owner at the start of the instruction.',
      },
    ],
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
      { '@type': 'ListItem', position: 3, name: 'Frequently asked questions', item: `${SITE_URL}${PAGE_PATH}` },
    ] },
    { '@type': 'FAQPage', mainEntity: FAQ_SECTIONS.flatMap((section) =>
      section.questions.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      }))
    ) },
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

/* ─── NON-GOOGLE FONTS ────────────────────────────────────────── */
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

/* ─── HERO MOTION ─────────────────────────────────────────────── */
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

const DARK_LINK =
  'text-[#C9A87C] underline decoration-[#C9A87C]/50 underline-offset-4 transition-colors hover:text-[#F8F7F4]';
const LIGHT_LINK =
  'text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]';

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

/* ─── CONTENT DATA ────────────────────────────────────────────── */

const NEXT_ROUTES = [
  { title: 'Contact', desc: 'General enquiries to the United Kingdom desk, answered by the desk itself.', href: '/united-kingdom/contact' },
  { title: 'Acquisition advisory', desc: 'The buying service — requirement, sourcing, analysis, due diligence and exchange.', href: '/united-kingdom/services/acquisition-advisory' },
  { title: 'Disposal advisory', desc: 'The selling service — instruction, analysis, strategy and transaction management.', href: '/united-kingdom/services/disposal-advisory' },
  { title: 'Buying process guide', desc: 'The stages of a UK property purchase, from offer through due diligence to completion.', href: '/united-kingdom/property-guides/buying-process' },
  { title: 'Register interest', desc: 'The confidential first step for clients establishing a relationship with the desk.', href: '/united-kingdom/register-interest' },
  { title: 'Acquisition mandate', desc: 'How a written requirement becomes an instruction and the search begins.', href: '/united-kingdom/acquisition-mandate' },
  { title: 'Book consultation', desc: 'A confidential conversation in person, by video call or by telephone.', href: '/united-kingdom/book-consultation' },
  { title: 'Regulatory disclosures', desc: 'What the firm does, what it does not do, and the boundaries of engagement.', href: '/united-kingdom/legal/regulatory-disclosures' },
];

/* ─── MAIN PAGE ───────────────────────────────────────────────── */

export default function FaqPage() {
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
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Questions</Eyebrow>
              <h1 className={H1}>Frequently Asked Questions</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                This page collects the questions the United Kingdom desk answers most often, from buyers, tenants, investors and owners, and answers each one directly.
              </p>
              <div className="mt-10">
                <Link href="/united-kingdom/contact" className={BTN_GHOST_DARK}>
                  Contact the United Kingdom desk
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            I — THE FIVE AREAS (dark manifesto)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>The five areas</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>
              Principal Intelligence in Institutional Real Estate.
            </h2>
            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  The questions are grouped into five areas — general, buying, renting, investing and selling — and each answer points to the page that carries the fuller treatment.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  If a question is not answered here, the{' '}
                  <Link href="/united-kingdom/contact" className={DARK_LINK}>
                    contact desk
                  </Link>{' '}
                  receives it directly.
                </p>
              </div>
              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {FAQ_SECTIONS.map((section) => (
                    <div key={section.id} className="py-6 first:pt-0 last:pb-0">
                      <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#C9A87C]">
                        {section.heading}
                      </p>
                      <p className="tnr mt-3 text-[13px] leading-[1.85] text-white/60">
                        {section.intro}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            II — FAQ (details/summary, grouped)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-4">
                <Eyebrow>Questions</Eyebrow>
                <h2 className={H2}>Frequently asked questions</h2>
              </div>
              <div className="lg:col-span-8">
                {FAQ_SECTIONS.map((section) => (
                  <div key={section.id} className="mt-12 first:mt-0">
                    <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                      {section.heading}
                    </h3>
                    <div className="mt-4">
                      {section.questions.map((item) => (
                        <details
                          key={item.q}
                          className="group border-b border-[#E5E2DC] py-6 first:border-t"
                        >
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
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            III — FROM ANSWERS TO THE NEXT STEP
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Next step</Eyebrow>
              <h2 className={H2}>From answers to the next step</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                Where an answer above is only the short version, the detail lives on the page it names. The{' '}
                <Link href="/united-kingdom/services" className={LIGHT_LINK}>
                  services
                </Link>{' '}
                hub sets out the practice as a whole, and the individual tracks are described on the{' '}
                <Link href="/united-kingdom/services/acquisition-advisory" className={LIGHT_LINK}>
                  acquisition advisory
                </Link>
                ,{' '}
                <Link href="/united-kingdom/services/disposal-advisory" className={LIGHT_LINK}>
                  disposal advisory
                </Link>{' '}
                and{' '}
                <Link href="/united-kingdom/services/off-market-sourcing" className={LIGHT_LINK}>
                  off-market sourcing
                </Link>{' '}
                pages. Buyers working through a first or subsequent purchase will find the transaction stages on the{' '}
                <Link href="/united-kingdom/property-guides/buying-process" className={LIGHT_LINK}>
                  buying process
                </Link>{' '}
                guide.
              </p>
              <p>
                Where the next step is a conversation, three routes are open. A general enquiry reaches the desk through the{' '}
                <Link href="/united-kingdom/contact" className={LIGHT_LINK}>
                  contact
                </Link>{' '}
                page. A formed requirement — sector, location, budget and income profile — is set out through the{' '}
                <Link href="/united-kingdom/acquisition-mandate" className={LIGHT_LINK}>
                  acquisition mandate
                </Link>
                , and the search follows. Where the relationship should come before the requirement,{' '}
                <Link href="/united-kingdom/register-interest" className={LIGHT_LINK}>
                  register interest
                </Link>{' '}
                and the desk will take it from there.
              </p>
              <p>
                A confidential consultation can be arranged in person, by video call or by telephone through the{' '}
                <Link href="/united-kingdom/book-consultation" className={LIGHT_LINK}>
                  consultation
                </Link>{' '}
                page, and the boundaries of the engagement — mandate-only, verified, and free of pooled capital — are stated in full on the{' '}
                <Link href="/united-kingdom/legal/regulatory-disclosures" className={LIGHT_LINK}>
                  regulatory disclosures
                </Link>{' '}
                page.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            IV — RELATED PAGES
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Related</Eyebrow>
              <h2 className={H2}>Related pages</h2>
            </div>
            <div className="mt-14">
              {NEXT_ROUTES.map((r, i) => (
                <IndexRow
                  key={r.href}
                  n={i + 1}
                  title={r.title}
                  desc={r.desc}
                  href={r.href}
                  last={i === NEXT_ROUTES.length - 1}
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
