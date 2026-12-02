import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/international-buyers/buying-property-in-the-uk';
const PAGE_NAME = 'Buying Property in the UK';

export const metadata: Metadata = {
  title: 'Buying Property in the UK | Murivest United Kingdom',
  description: 'Buying property in the United Kingdom: the process, jurisdiction rules, costs, risks and aftercare for international buyers, presented by Murivest Group Ltd.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/international-buyers/buying-property-in-the-uk' },
  openGraph: {
    title: 'Buying Property in the UK | Murivest United Kingdom',
    description: 'Buying property in the United Kingdom: the process, jurisdiction rules, costs, risks and aftercare for international buyers, presented by Murivest Group Ltd.',
    url: 'https://murivest.com/united-kingdom/international-buyers/buying-property-in-the-uk',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Buying Property in the UK | Murivest United Kingdom',
    description: 'Buying property in the United Kingdom: the process, jurisdiction rules, costs, risks and aftercare for international buyers, presented by Murivest Group Ltd.',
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
      { '@type': 'ListItem', position: 3, name: 'International buyers', item: `${SITE_URL}/united-kingdom/international-buyers` },
      { '@type': 'ListItem', position: 4, name: PAGE_NAME, item: `${SITE_URL}${PAGE_PATH}` },
    ] },
    { '@type': 'FAQPage', mainEntity: [
      { '@type': 'Question', name: 'Can I buy in the United Kingdom without travelling there?', acceptedAnswer: { '@type': 'Answer', text: 'Yes in practice: the process is document-based and runs through professional representatives, with identification verified remotely and execution arranged where the buyer cannot attend. Many international buyers complete without travelling at any stage. What travelling replaces is not procedure but judgement — the inspection of condition and the reading of a neighbourhood are done on the buyer’s behalf, so the choice of the people who do them matters more, not less.' } },
      { '@type': 'Question', name: 'What does the transaction tax depend on?', acceptedAnswer: { '@type': 'Answer', text: 'On the jurisdiction the property stands in and on the buyer’s circumstances. England and Northern Ireland apply Stamp Duty Land Tax (SDLT); Scotland applies Land and Buildings Transaction Tax (LBTT); Wales applies Land Transaction Tax (LTT); and England and Northern Ireland apply a 2% SDLT surcharge for qualifying purchases by non-UK residents. Rates and thresholds change, so the figure for a specific price and buyer profile comes from the official calculators published on GOV.UK, and the position for the specific property is confirmed during transaction work.' } },
      { '@type': 'Question', name: 'What costs continue after completion?', acceptedAnswer: { '@type': 'Answer', text: 'The ordinary costs of ownership: insurance, management where the property is let, service charges where the tenure applies them, maintenance the tenure assigns to the owner, and the tax filings the ownership generates. Where the property is let, voids between tenancies and the costs of compliance are budgeted rather than discovered. A reserve for expenditure, sized to the property, is part of the purchase budget rather than an afterthought.' } },
      { '@type': 'Question', name: 'Does Murivest act for international buyers on commercial as well as residential property?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. The desk works across offices, retail, industrial and logistics, hospitality, residential and mixed-use assets, for buyers acquiring and owners disposing, across the principal cities of the United Kingdom. Engagements are mandate-only and subject to KYC and AML verification; the firm does not pool capital and does not provide regulated financial advice. Where formal tax or legal advice is required in a transaction, it is obtained from the appropriate professional.' } },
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

const DISCIPLINE = [
  {
    title: 'The ambition, defeated',
    desc: 'A badly selected asset defeats the same ambition quietly too: through voids the particulars never mentioned, expenditure the budget omitted, and obligations the buyer never read.',
  },
  {
    title: 'The ambition, protected',
    desc: 'The difference between the two outcomes is rarely luck. It is the sequence — criteria before search, analysis before offer, diligence before exchange, and a budget that includes the costs after completion rather than stopping at the price.',
  },
];

const STAGES = [
  {
    title: 'Requirement and qualification',
    desc: 'The purchase begins as a written requirement: the use in view, the jurisdiction, the budget with its costs, and the timing. Identity, authority and source of funds are verified early, because funding that is proved late delays everything that follows it. A requirement stated at this stage is the standard every later decision is measured against.',
  },
  {
    title: 'Search and selection',
    desc: 'Properties are sourced from the published dataset, the open market and any authorised off-market engagements, and each candidate is read against the requirement before it earns a viewing, a file or an offer. Selection is comparative by design: the question is not whether an asset is typical of the market but whether it is right for the requirement.',
  },
  {
    title: 'Offer and acceptance',
    desc: 'An offer is made on stated terms — price, timetable, conditions — and, where accepted, agreed in writing. The agreement sets the process in motion; it is not itself the transfer, and the diligence that follows can still adjust the terms or end the transaction. Offers are made when the analysis supports them, not when the fear of losing an asset says otherwise.',
  },
  {
    title: 'Diligence and documentation',
    desc: 'Title, searches, lease or tenure documentation, statutory compliance and condition are verified by the buyer’s professional representatives before exchange. Anything the diligence surfaces enters the negotiation; a problem found at this stage is information, while the same problem found after exchange is a liability the buyer owns.',
  },
  {
    title: 'Completion',
    desc: 'Funds settle, the documents execute, and ownership passes on the completion date the contract records. Registration follows in the registry of the jurisdiction, and the keys, the possession and the obligations all change hands together. A quiet completion day is the product of the stages before it, which is the argument for doing them properly.',
  },
  {
    title: 'Post-completion obligations',
    desc: 'Ownership begins its own cycle: registrations and filings, insurance, management where the property is let, service charges where they apply, and the tax returns the ownership generates. The obligations are ordinary, but they start on the day of completion rather than when the owner first attends to them, so the support for them is arranged before the day arrives.',
  },
];

const FAQ_ITEMS = [
  {
    question: 'Can I buy in the United Kingdom without travelling there?',
    answer:
      'Yes in practice: the process is document-based and runs through professional representatives, with identification verified remotely and execution arranged where the buyer cannot attend. Many international buyers complete without travelling at any stage. What travelling replaces is not procedure but judgement — the inspection of condition and the reading of a neighbourhood are done on the buyer’s behalf, so the choice of the people who do them matters more, not less.',
  },
  {
    question: 'What does the transaction tax depend on?',
    answer:
      'On the jurisdiction the property stands in and on the buyer’s circumstances. England and Northern Ireland apply Stamp Duty Land Tax (SDLT); Scotland applies Land and Buildings Transaction Tax (LBTT); Wales applies Land Transaction Tax (LTT); and England and Northern Ireland apply a 2% SDLT surcharge for qualifying purchases by non-UK residents. Rates and thresholds change, so the figure for a specific price and buyer profile comes from the official calculators published on GOV.UK, and the position for the specific property is confirmed during transaction work.',
  },
  {
    question: 'What costs continue after completion?',
    answer:
      'The ordinary costs of ownership: insurance, management where the property is let, service charges where the tenure applies them, maintenance the tenure assigns to the owner, and the tax filings the ownership generates. Where the property is let, voids between tenancies and the costs of compliance are budgeted rather than discovered. A reserve for expenditure, sized to the property, is part of the purchase budget rather than an afterthought.',
  },
  {
    question: 'Does Murivest act for international buyers on commercial as well as residential property?',
    answer:
      'Yes. The desk works across offices, retail, industrial and logistics, hospitality, residential and mixed-use assets, for buyers acquiring and owners disposing, across the principal cities of the United Kingdom. Engagements are mandate-only and subject to KYC and AML verification; the firm does not pool capital and does not provide regulated financial advice. Where formal tax or legal advice is required in a transaction, it is obtained from the appropriate professional.',
  },
];

const RELATED = [
  { title: 'International buyers', desc: 'The parent section: what international acquisition involves, money and tax, and the risks stated plainly.', href: '/united-kingdom/international-buyers' },
  { title: 'Stamp duty guide', desc: 'How the transaction taxes work, and where the official figures come from.', href: '/united-kingdom/property-guides/stamp-duty' },
  { title: 'Buying process guide', desc: 'The stages of a UK purchase in fuller form, from offer to completion.', href: '/united-kingdom/property-guides/buying-process' },
  { title: 'Hidden property costs', desc: 'The costs that sit behind the price, item by item, so the budget includes them.', href: '/united-kingdom/property-guides/hidden-property-costs' },
  { title: 'Contact', desc: 'The desk route for requirements, enquiries and the start of an engagement.', href: '/united-kingdom/contact' },
  { title: 'Listings', desc: 'What is currently published for sale and to let across the United Kingdom.', href: '/united-kingdom/listings' },
];

/* ─── MAIN PAGE ───────────────────────────────────────────────── */

export default function BuyingPropertyInTheUkGuidePage() {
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
              <span className="text-white/80">International buyers</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>Guide</Eyebrow>
              <h1 className={H1}>Buying property in the United Kingdom</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                This guide sets out what buying property in the United Kingdom involves for a buyer arriving from abroad: the process stage by stage, the costs to budget, the jurisdiction rule that determines which law and which tax apply, and the risks stated plainly. It is written to be read before an engagement begins, and it is followed by the people who work the desk’s mandates.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                  Discuss a purchase with the desk
                </Link>
                <Link href="/united-kingdom/international-buyers" className={BTN_GHOST_DARK}>
                  International buyers section
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            I — THE ASPIRATION AND THE DISCIPLINE (dark manifesto)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Motivation</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>The aspiration and the discipline</h2>
            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  The aspiration behind a United Kingdom acquisition, for most international buyers, is durable: a store of value held in a jurisdiction with long-established property rights; an income-bearing asset where income is what is sought; a diversification of wealth across borders and across currencies; and in many cases a home for family use or a foothold for a generation that will follow. These are sound ambitions, and the property market of the United Kingdom exists to serve them. A well-selected asset serves the ambition quietly for years — income paid, documents in order, value held through cycles.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  What protects the ambition is the discipline that surrounds it.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  That sequence is not a formula for finding a perfect asset, because no such thing is for sale. It is a formula for knowing exactly what has been bought, on what assumptions and at what cost — which is the position from which every good ownership decision follows.
                </p>
              </div>
              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {DISCIPLINE.map((pr) => (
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
            II — WHAT BUYING IN THE UK INVOLVES
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Definition</Eyebrow>
              <h2 className={H2}>What buying in the UK involves</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                A purchase in the United Kingdom is a contract-based transaction: an offer is accepted, the terms are agreed in writing, and the transfer completes when the contract completes. Between acceptance and completion sit the stages that make the transaction safe — verification of title, searches, the inspection of condition, and the funding that settles on the day. Ownership passes at completion, and the registry of the jurisdiction where the property stands records it.
              </p>
              <p>
                What the guide adds to that outline is the buyer’s side of it. Each stage has documents to read and questions to answer before the next one starts, and the stages are sequential for a reason: an answer found early is information, while the same answer found late is a renegotiation conducted under time pressure. The discipline the guide asks of the reader is the one Murivest Group Ltd applies in its mandates — read the documents, state the assumptions, and let criteria rather than momentum decide.
              </p>
              <p>
                Nothing in what follows is jurisdiction-neutral, because nothing in an English, Scottish, Welsh or Northern Irish purchase is. The jurisdiction rule in the next section comes first for that reason, and every statement after it belongs to the jurisdiction it names.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            III — THE JURISDICTION RULE
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Which jurisdiction</Eyebrow>
              <h2 className={H2}>The jurisdiction rule</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                England, Wales, Scotland and Northern Ireland are separate property jurisdictions. Each has its own property law, its own land registration system, its own transaction tax and its own leasehold regime; leasehold law in England and Wales differs materially from the Scottish tenure system, and Northern Ireland operates its own registration framework. A statement that is accurate for one jurisdiction is not automatically accurate for another, and every page that discusses tax or tenure on this site states which jurisdiction it addresses.
              </p>
              <p>
                The government publishes the transaction tax distinction in these terms: “England and Northern Ireland apply Stamp Duty Land Tax (SDLT); Scotland applies Land and Buildings Transaction Tax (LBTT); Wales applies Land Transaction Tax (LTT).” (Source: GOV.UK.) For buyers arriving from outside the United Kingdom, one residency-specific rule is published in the same terms: “England and Northern Ireland apply a 2% SDLT surcharge for qualifying purchases by non-UK residents.” (Source: GOV.UK.) No other figures appear in this guide, because figures detached from a specific property and a specific buyer mislead more often than they inform.
              </p>
              <p>
                The rule has one practical consequence that shapes everything in this guide: the first question of the process is where the property stands. The answer determines the law that governs the contract, the registry that records it, the tax that attaches to it and the tenure the ownership takes — so the jurisdiction is fixed before the search begins, not discovered after the offer is made.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            IV — THE PROCESS STAGE BY STAGE (numbered index)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Process</Eyebrow>
              <h2 className={H2}>The process stage by stage</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl`}>
              <p>
                The stages below are the ordinary sequence of a purchase in the United Kingdom, described from the buyer’s side. The detail of each stage is jurisdiction-specific, and the professionals acting in the jurisdiction confirm it for the property in view; the sequence itself, however, holds across all four.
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
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            PULLQUOTE
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-32`}>
            <figure className="max-w-4xl">
              <blockquote
                className={`${SEASONS} text-2xl italic leading-[1.35] text-[#F8F7F4] md:text-3xl lg:text-[2.1rem]`}
              >
                &ldquo;The aspiration is sound; the discipline is what protects it.&rdquo;
              </blockquote>
            </figure>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            V — COSTS TO BUDGET
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Costs</Eyebrow>
              <h2 className={H2}>Costs to budget</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                The transaction tax is the jurisdiction’s own. England and Northern Ireland apply Stamp Duty Land Tax (SDLT); Scotland applies Land and Buildings Transaction Tax (LBTT); Wales applies Land Transaction Tax (LTT) — and the non-resident surcharge quoted above applies to qualifying purchases in England and Northern Ireland. Rates and thresholds change and depend on circumstances, so the official calculators published on GOV.UK are the correct source for a figure, and the position for a specific property is confirmed during transaction work rather than assumed in a guide.
              </p>
              <p>
                Around the tax sit the ordinary costs of a careful purchase: legal fees for the conveyancing and any lease review, survey costs for the inspection of condition, banking costs for moving funds across a border, and, where lending is involved, the lender’s own arrangement and valuation requirements. After completion the running costs begin — management where the property is let, insurance, service charges where the tenure applies them, and the compliance obligations of the jurisdiction. None of these is exotic; the failures come from the ones left unbudgeted, which is why the budget is written before the offer rather than after it.
              </p>
              <p>
                The{' '}
                <Link href="/united-kingdom/property-guides/hidden-property-costs" className={LIGHT_LINK}>
                  hidden property costs
                </Link>{' '}
                guide sets out the categories item by item, and the{' '}
                <Link href="/united-kingdom/property-guides/property-ownership-costs" className={LIGHT_LINK}>
                  ownership costs
                </Link>{' '}
                guide carries the running costs in fuller form. Where a figure matters to a decision, it is confirmed for the specific property; where a guide can only name a category, the guide says so.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            VI — RISKS AND CONSIDERATIONS
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Stated plainly</Eyebrow>
              <h2 className={H2}>Risks and considerations</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                A guide that listed the stages and the costs without the risks would be an advertisement rather than a guide. The risks of buying from abroad are the ones stated on the{' '}
                <Link href="/united-kingdom/international-buyers" className={LIGHT_LINK}>
                  international buyers
                </Link>{' '}
                section, and they apply with full force to the process this guide describes: currency exposure between agreement and completion; the complexity of ownership rules that differ by jurisdiction; tax obligations that continue after completion; the management of a property held at a distance; legal systems whose documents read differently; fraud, which concentrates around payment; the costs that hide behind the price; the route by which capital returns home; and the uncertainty that unfamiliarity produces until each unknown is written down and answered.
              </p>
              <p>
                The process in section four is the answer to most of them, in the same way that structure is the answer to complexity. Verification answers fraud; the budget answers hidden costs; the jurisdiction rule answers legal unfamiliarity; the early establishment of the tax position answers the obligations; and the criteria set before the search answer the most expensive risk of all, which is the asset chosen badly.
              </p>
              <p>
                What the process does not do is remove the risks. Nothing in a purchase is guaranteed, and nothing in this guide is a forecast of values, rents or outcomes. The risks are weighed, priced and timed so that each is answered before it can bite — which is the honest extent of what process can do, and the reason the professionals acting in the jurisdiction matter as much as they do.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            VII — AFTER COMPLETION
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Aftercare</Eyebrow>
              <h2 className={H2}>After completion</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                Completion transfers the property; it does not transfer the work. The ownership that follows has obligations of its own — the registrations and filings the jurisdiction requires, insurance kept in force, the tax returns the ownership generates, and, where the property is let, the safety and tenancy obligations of the tenure it is held under. These obligations are jurisdiction-specific, and they are confirmed for the specific property rather than assumed from a guide.
              </p>
              <p>
                The operating posture that makes ownership from abroad calm is the one assembled before completion: management appointed where the property is to be let, banking that works from the owner’s own jurisdiction, and a reporting rhythm that shows income, expenditure and compliance items as they fall due. A reserve for expenditure — sized to the property and its tenure — turns the costs of ownership from surprises into line items.
              </p>
              <p>
                It is worth keeping the exit in view from the first day of ownership as well. Owners who keep the records from completion onward sell from a position of strength, and the route by which a sale’s proceeds return across the border is understood long before it is needed. The desk’s disposal work for owners is described in the{' '}
                <Link href="/united-kingdom/sell" className={LIGHT_LINK}>
                  sell section
                </Link>
                , and it begins from the documents the ownership produced.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            VIII — FAQ (details/summary)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-4">
                <Eyebrow>Questions</Eyebrow>
                <h2 className={H2}>Frequently asked questions</h2>
              </div>
              <div className="lg:col-span-8">
                {FAQ_ITEMS.map((faq) => (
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
            IX — RELATED PAGES
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Guide routes</Eyebrow>
              <h2 className={H2}>Related pages</h2>
            </div>
            <div className="mt-14">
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
