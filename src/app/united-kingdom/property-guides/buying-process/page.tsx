/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — UNITED KINGDOM · THE UK PROPERTY BUYING PROCESS (guide)

   Restyled to align 1:1 with the delivered United Kingdom hub page: dark page
   hero, quiet manifesto, hairline stage sections, details/summary FAQ,
   concierge close. All original content and JSON-LD preserved verbatim.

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
const PAGE_PATH = '/united-kingdom/property-guides/buying-process';
const PAGE_NAME = 'The UK Property Buying Process';

export const metadata: Metadata = {
  title: 'The UK Property Buying Process | Murivest United Kingdom',
  description: 'How a UK property purchase proceeds, from enquiry and qualification through search, diligence and exchange to completion, with the risks each stage carries.',
  alternates: { canonical: `${SITE_URL}${PAGE_PATH}` },
  openGraph: {
    title: 'The UK Property Buying Process | Murivest United Kingdom',
    description: 'How a UK property purchase proceeds, from enquiry and qualification through search, diligence and exchange to completion, with the risks each stage carries.',
    url: `${SITE_URL}${PAGE_PATH}`,
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The UK Property Buying Process | Murivest United Kingdom',
    description: 'How a UK property purchase proceeds, from enquiry and qualification through search, diligence and exchange to completion, with the risks each stage carries.',
  },
};

const FAQ_ITEMS = [
  {
    q: 'How long does a UK property purchase take?',
    a: 'There is no standard timetable, and none can be promised. Chains, financing conditions, search results, survey findings and title queries each hold a transaction, and their combination differs on every file. The discipline that shortens transactions is preparation — a well-assembled document set and diligence begun early — rather than an assumed duration.',
  },
  {
    q: 'Does the process differ in Scotland and Northern Ireland?',
    a: 'It differs materially. The stages described on this page follow England and Wales convention: offer and acceptance, the contract and registration all work differently in Scotland, where the binding agreement is formed through missives, and Northern Ireland practice carries its own conventions and registration framework. The jurisdiction the property sits in is confirmed before the process is assumed.',
  },
  {
    q: 'Does Murivest act as my solicitor or mortgage adviser?',
    a: 'No. Murivest Group Ltd provides commercial real estate services — sourcing, analysis, negotiation and transaction management — and does not provide regulated financial or legal advice. The legal work belongs to your solicitor or licensed conveyancer, and where borrowing is involved, lending questions are taken to a regulated mortgage adviser. The desk coordinates the process; the regulated professionals carry their own roles.',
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

const STAGES: { title: string; body: string }[] = [
  {
    title: 'Enquiry and qualification',
    body: 'An acquisition begins with an enquiry, and the enquiry is qualified before it becomes a search: identity, source of funds and the requirement itself are established and recorded, as they are across institutional real estate. A written requirement — sector, location, budget, purpose — is the document every later stage refers back to.',
  },
  {
    title: 'Search and offer',
    body: 'The search tests published and off-market availability against the written requirement, and analysis precedes any offer. An offer is made subject to contract: it states price and terms without binding either side, and it is supported by a pricing view stated with its assumptions — a view rather than a formal valuation.',
  },
  {
    title: 'Diligence and documentation',
    body: 'With terms agreed, the buyer’s solicitor or licensed conveyancer examines title, raises searches and reviews the contract pack, whilst a survey addresses condition. Where borrowing is involved, the lender’s requirements run in parallel; Murivest Group Ltd is not a mortgage adviser, and lending questions are taken to a regulated mortgage adviser. This is the transaction’s quality control, and it is where a purchase is properly won or abandoned.',
  },
  {
    title: 'Exchange',
    body: 'Exchange is the point at which the transaction becomes binding: contracts are exchanged, the deposit is paid and a completion date is fixed. From this point neither side walks away without consequence, so the discipline is to complete diligence before exchange rather than after it. Insurance and risk pass between the parties in line with the contract.',
  },
  {
    title: 'Completion',
    body: 'Completion is the transfer itself: the balance is paid, possession passes under the terms agreed and the transaction is done in the everyday sense. The legal work is not finished — registration of the new ownership follows — and a completion statement records the money that moved.',
  },
  {
    title: 'Post-completion',
    body: 'After completion the practical work begins: registration, utility transfers, service charge handovers where the tenure provides for them, and compliance records filed where the asset requires them. For an investor, this is where management starts — income collected, obligations diarised, costs recorded from the first day of ownership. The asset is now held in fact as well as in law.',
  },
];

const RELATED: { tag: string; title: string; desc: string; href: string }[] = [
  {
    tag: 'Guide',
    title: 'Hidden property costs',
    desc: 'The costs beyond the purchase price, described openly so the budget holds.',
    href: '/united-kingdom/property-guides/hidden-property-costs',
  },
  {
    tag: 'Guide',
    title: 'Leasehold vs freehold',
    desc: 'The two tenure forms defined, and what the difference means in practice.',
    href: '/united-kingdom/property-guides/leasehold-vs-freehold',
  },
  {
    tag: 'Guide',
    title: 'Mortgage guide',
    desc: 'Borrowing as process and discipline, with the boundaries of our role stated.',
    href: '/united-kingdom/property-guides/mortgage-guide',
  },
  {
    tag: 'Guide',
    title: 'Stamp duty',
    desc: 'Transaction tax as a budget input, with a pointer to the official calculators.',
    href: '/united-kingdom/property-guides/stamp-duty',
  },
  {
    tag: 'Listings',
    title: 'Published listings',
    desc: 'Commercial and residential availability, live as instructions permit.',
    href: '/united-kingdom/listings',
  },
  {
    tag: 'Engagement',
    title: 'Contact the United Kingdom desk',
    desc: 'State a requirement or an enquiry and the desk receives it directly.',
    href: '/united-kingdom/contact',
  },
];

export default function BuyingProcessGuidePage() {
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
              <span className="text-white/80">The buying process</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Property guides</Eyebrow>
              <h1 className={H1}>The UK Property Buying Process</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                The UK property buying process is the sequence of stages through which a
                purchase moves from first enquiry to completed acquisition: the buyer is
                qualified, the search narrows to a specific property, an offer is agreed,
                diligence and documentation test what is actually being bought, contracts are
                exchanged, and completion transfers the asset. This page sets out the stages in
                order, names the jurisdiction whose conventions they follow and states the risks
                plainly.
              </p>
            </div>
            <div className="hero-reveal-delayed mt-10 flex flex-wrap gap-4">
              <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                Enquire about an acquisition
              </Link>
              <Link href="/united-kingdom/listings" className={BTN_GHOST_DARK}>
                Browse the published listings
              </Link>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            I — WHAT THE BUYING PROCESS IS (manifesto)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>The subject</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>
              What the buying process is
            </h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  It is written for every kind of buyer — a household acquiring a home, an
                  investor adding an asset, a company acquiring premises.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  The process exists to convert an intention into a documented, defensible
                  position. Each stage narrows the uncertainty: the enquiry establishes who is
                  buying and with what resources; the search and the offer establish price and
                  terms; diligence establishes what the buyer is actually taking — the title, the
                  condition, the obligations that travel with the property; exchange makes the
                  transaction binding; completion transfers it. Read in that order, the process
                  is a sequence of questions answered in writing before money moves permanently.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  The work is divided between professionals, and the division matters. Murivest
                  Group Ltd provides commercial real estate services — sourcing, analysis,
                  negotiation and transaction management — and coordinates the sequence on the
                  client’s behalf. The legal work belongs to the client’s solicitor or licensed
                  conveyancer; condition belongs to the surveyor; and where borrowing is
                  involved, the lending questions belong to a regulated mortgage adviser, because
                  Murivest is not a mortgage adviser. Every party carries its own role, and the
                  process is strongest when each is kept to it.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  Nor is the process a formality to be hurried. The stages are checkpoints, and
                  findings at any of them can justify renegotiation or withdrawal — which is the
                  process working as designed, not failing. A buyer who understands that in
                  advance makes better decisions at every stage than one who expects a straight
                  line from offer to keys.
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {[
                    {
                      title: 'Commercial real estate services',
                      desc: 'Sourcing, analysis, negotiation and transaction management — coordinated by Murivest on the client’s behalf.',
                    },
                    {
                      title: 'Legal and surveying work',
                      desc: 'The legal work belongs to the client’s solicitor or licensed conveyancer; condition belongs to the surveyor.',
                    },
                    {
                      title: 'Lending questions',
                      desc: 'Where borrowing is involved, lending questions belong to a regulated mortgage adviser, because Murivest is not a mortgage adviser.',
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
            II — WHO THIS GUIDE IS FOR
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>The audience</Eyebrow>
              <h2 className={H2}>Who this guide is for</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  For a first-time buyer, the guide exists because the fears are structural
                  rather than imaginary: the deposit, the mortgage decision, the transaction tax
                  that arrives late, the costs nobody budgeted for, the stages nobody explained.
                  The stages below are written so that each can be recognised when it arrives, and
                  the cost pages —{' '}
                  <Link href="/united-kingdom/property-guides/hidden-property-costs" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    hidden property costs
                  </Link>{' '}
                  and{' '}
                  <Link href="/united-kingdom/property-guides/stamp-duty" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    transaction tax
                  </Link>{' '}
                  — carry what the price alone does not. The aspiration behind the discipline is a
                  first home held securely, purchased without surprises that surface after
                  exchange.
                </p>
                <p>
                  For a household already on the ladder, the guide is a chain-management document:
                  a purchase dependent on a sale carries timing risk that margin, not optimism,
                  absorbs. For an investor, it is the same sequence with an added lens — the income
                  is analysed against the full cost base before the offer, because a rent that
                  looks impressive against the price may be modest once the costs of holding are
                  paid. For a buyer operating from outside the United Kingdom, the guide is a map
                  of unfamiliar territory: the process runs remotely as well as in person, and the
                  jurisdiction questions in the section below matter more, not less, at a distance.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            III — THE SIX STAGES, IN ORDER
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>The stages</Eyebrow>
              <h2 className={H2}>The six stages, in order</h2>
              <div className={`${BODY} mt-6`}>
                <p>
                  The stages are the same in outline for a flat, a house, an office or an
                  industrial unit; what changes is the weight of the documentation. The sequence
                  below follows England and Wales convention — the section that follows explains
                  what differs elsewhere.
                </p>
              </div>
            </div>

            {STAGES.map((stage) => (
              <div key={stage.title} className="mt-16 border-t border-[#E5E2DC] pt-10">
                <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                  {stage.title}
                </h3>
                <div className={`${BODY} mt-5 max-w-3xl`}>
                  <p>{stage.body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IV — JURISDICTION
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Jurisdiction</Eyebrow>
              <h2 className={H2}>Which jurisdiction the process follows</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  The stages above follow England and Wales convention, and the jurisdiction
                  matters more than most guides admit. Scottish conveyancing differs materially:
                  offer and acceptance run differently, the binding contract is formed through
                  missives rather than through the exchange of English-style contracts, and
                  registration proceeds on Scotland’s own land register. Northern Ireland practice
                  differs again, with its own contract conventions and its own registration
                  framework. The sequence a Scottish purchase follows is recognisably the same in
                  purpose but different in mechanism, and the documents differ with it.
                </p>
                <p>
                  No single process is UK-wide, and none is presented as such here. Before any
                  timetable is assumed or any document expected, confirm the jurisdiction the
                  property sits in and instruct professionals who work in it daily. Where an
                  acquisition spans more than one nation, the processes run in parallel rather
                  than to one template, and the budget and the timeline carry both.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            V — DOCUMENTATION
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Documentation</Eyebrow>
              <h2 className={H2}>The documents a purchase gathers</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  A purchase is, in large part, a file that grows. The documents a UK acquisition
                  gathers include proof of identity and source of funds; the written requirement;
                  the offer and the agreed terms; the title and tenure documents; the searches;
                  the survey reports; the mortgage offer where there is one; the contract pack
                  prepared for exchange; the completion statement; and, where the property is
                  leasehold, the lease itself with its covenants, service charge accounts and
                  consultation history. None of these is exotic; all of them are ordinary, and
                  together they are the transaction.
                </p>
                <p>
                  The practical point is that documents decide speed. A well-prepared file is the
                  fastest route to a clean transaction, and document gaps are the most common
                  source of avoidable delay. The desk assembles and reviews the set with the
                  client at the start, and the legal opinion on it remains the client’s solicitor’s
                  to give — coordination is a service; regulated advice is not.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VI — RISKS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Risks</Eyebrow>
              <h2 className={H2}>Risks and considerations</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Delay is the ordinary condition of the process, not the exception. A chain, a
                  financing condition, a slow search result, a title query or a survey finding
                  each holds a transaction, and they arrive in combination more often than alone.
                  The timetable deserves margin rather than optimism, and the honest budget for a
                  purchase includes the cost of time.
                </p>
                <p>
                  Financing conditions deserve their own caution. A mortgage offered in principle
                  is not a mortgage completed: valuation, underwriting or a change in
                  circumstances can alter the terms or end the offer, and the transaction carries
                  that risk until the funds are in place. Diligence findings — defects,
                  restrictive covenants, service charge arrears, boundary questions — can justify
                  renegotiation or withdrawal, and a buyer who has budgeted for the process can
                  act on them without unsettling the whole plan.
                </p>
                <p>
                  The genuine disadvantage worth stating is that the process costs money before
                  certainty exists. Legal fees, survey fees and search fees are spent on findings
                  that may be unwelcome, and they are spent whether or not the purchase completes.
                  That is the price of buying carefully, and it belongs in the budget at the
                  outset rather than in the surprise column afterwards — the{' '}
                  <Link href="/united-kingdom/property-guides/hidden-property-costs" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    hidden property costs
                  </Link>{' '}
                  page lists the categories.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VII — FAQ (details/summary)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-4">
                <Eyebrow>Questions</Eyebrow>
                <h2 className={`${H2} mb-6`}>Questions buyers ask</h2>
                <p className={BODY}>
                  Three of the questions the desk answers most often about the process are
                  answered here. The{' '}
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
