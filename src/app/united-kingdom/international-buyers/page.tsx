import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/international-buyers';
const PAGE_NAME = 'International Buyers';

export const metadata: Metadata = {
  title: 'International Buyers | Murivest United Kingdom',
  description: 'United Kingdom property for international buyers through Murivest Group Ltd. Jurisdiction rules, transaction tax, process, risks and how an engagement begins.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/international-buyers' },
  openGraph: {
    title: 'International Buyers | Murivest United Kingdom',
    description: 'United Kingdom property for international buyers through Murivest Group Ltd. Jurisdiction rules, transaction tax, process, risks and how an engagement begins.',
    url: 'https://murivest.com/united-kingdom/international-buyers',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'International Buyers | Murivest United Kingdom',
    description: 'United Kingdom property for international buyers through Murivest Group Ltd. Jurisdiction rules, transaction tax, process, risks and how an engagement begins.',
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
      { '@type': 'ListItem', position: 3, name: PAGE_NAME, item: `${SITE_URL}${PAGE_PATH}` },
    ] },
    { '@type': 'FAQPage', mainEntity: [
      { '@type': 'Question', name: 'Can non-UK residents buy property in the United Kingdom?', acceptedAnswer: { '@type': 'Answer', text: 'In principle, yes: the purchase process does not turn on the buyer’s nationality, and overseas buyers complete acquisitions in all four jurisdictions. What follows the buyer is jurisdiction-specific — the law, registration and transaction tax of the country the property stands in, and, in England and Northern Ireland, the published rule that a 2% SDLT surcharge applies to qualifying purchases by non-UK residents. The practical work is procedural: verification of identity and funds, and professional representation in the jurisdiction where the property stands. The four jurisdictions are named on the location pages, so the question of where is answered before the question of how.' } },
      { '@type': 'Question', name: 'What taxes apply to an international purchase?', acceptedAnswer: { '@type': 'Answer', text: 'The transaction tax depends on where the property stands: England and Northern Ireland apply Stamp Duty Land Tax (SDLT); Scotland applies Land and Buildings Transaction Tax (LBTT); Wales applies Land Transaction Tax (LTT). Rates, thresholds and surcharges change and depend on circumstances, so figures are not stated here; the official calculators published on GOV.UK give the figure for a specific price and buyer profile, and the position is confirmed during transaction work. Ongoing tax obligations continue after completion and are established before the purchase rather than discovered after it. Where a figure matters to a live decision, the desk confirms it against the calculator and the transaction file together.' } },
      { '@type': 'Question', name: 'How are funds verified?', acceptedAnswer: { '@type': 'Answer', text: 'Verification covers identity, authority and source of funds, and it is completed before work begins on an engagement. In practice it means documents that establish who the buyer is, who acts for them and where the funds originate, checked through known channels. From abroad the checks are thorough rather than exceptional — the same standard institutional real estate applies everywhere — and preparation shortens them materially. Nothing confidential is published, and the checks are administrative rather than onerous. What cannot be verified is not worked around; it is answered before the engagement proceeds.' } },
      { '@type': 'Question', name: 'How does an engagement begin?', acceptedAnswer: { '@type': 'Answer', text: 'With a stated requirement or asset, set out through the contact desk or, for clients who prefer a confidential first step, through the register-interest route. An enquiry is acknowledged, qualified and answered with matching availability or an honest description of the gap. Where the enquiry becomes an engagement, KYC and AML verification is completed first and the mandate is written before the search begins. The two routes begin in different places and end in the same mandate.' } },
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

/* ─── CONTENT DATA ────────────────────────────────────────────── */

const ENGAGEMENT_TERMS = [
  {
    title: 'Engagements are mandate-only',
    desc: 'One client, one instruction, with the requirement written down before the search begins.',
  },
  {
    title: 'Every relationship completes KYC and AML verification',
    desc: 'Identity, authority and source of funds — before work starts.',
  },
  {
    title: 'The firm does not pool capital',
    desc: 'It does not operate collective investment schemes and does not provide regulated financial advice; where formal tax, legal or financial advice is required in a transaction, it is obtained from the appropriate professional and stated with its basis, purpose and limitations.',
  },
];

const ACQUISITION_COSTS = [
  { k: 'Jurisdiction', v: 'Which of the four legal systems governs the purchase: the property law, the land registration and the transaction tax follow from where the property stands.' },
  { k: 'Money', v: 'Funding and pricing across a currency boundary: banking, verification and reporting surround the funds wherever property is bought, and from abroad they are examined closely.' },
  { k: 'Distance', v: 'Representation in place of presence: the lawyers, surveyors, tax advisers and the desk act where the buyer cannot, which makes the choice of who acts a decision in its own right.' },
];

const COSTS_TABLE = [
  { k: 'Transaction tax', v: 'The jurisdiction’s own charge on the purchase, confirmed for the specific price and buyer profile against the official calculators and the transaction file.' },
  { k: 'Legal fees', v: 'The conveyancing and any lease or tenure review, quoted by the professionals acting in the jurisdiction before they are instructed.' },
  { k: 'Surveys', v: 'The inspection of condition, scaled to the property and to what the buyer intends to do with it.' },
  { k: 'Banking', v: 'The cost of moving funds across a border, planned as part of the route the money takes rather than discovered on the day.' },
  { k: 'Management and compliance', v: 'The ongoing costs where the property is let or managed, plus the filings the ownership generates — budgeted from the first day, not the first problem.' },
];

const FAQ_ITEMS = [
  {
    question: 'Can non-UK residents buy property in the United Kingdom?',
    answer:
      'In principle, yes: the purchase process does not turn on the buyer’s nationality, and overseas buyers complete acquisitions in all four jurisdictions. What follows the buyer is jurisdiction-specific — the law, registration and transaction tax of the country the property stands in, and, in England and Northern Ireland, the published rule that a 2% SDLT surcharge applies to qualifying purchases by non-UK residents. The practical work is procedural: verification of identity and funds, and professional representation in the jurisdiction where the property stands. The four jurisdictions are named on the location pages, so the question of where is answered before the question of how.',
  },
  {
    question: 'What taxes apply to an international purchase?',
    answer:
      'The transaction tax depends on where the property stands: England and Northern Ireland apply Stamp Duty Land Tax (SDLT); Scotland applies Land and Buildings Transaction Tax (LBTT); Wales applies Land Transaction Tax (LTT). Rates, thresholds and surcharges change and depend on circumstances, so figures are not stated here; the official calculators published on GOV.UK give the figure for a specific price and buyer profile, and the position is confirmed during transaction work. Ongoing tax obligations continue after completion and are established before the purchase rather than discovered after it. Where a figure matters to a live decision, the desk confirms it against the calculator and the transaction file together.',
  },
  {
    question: 'How are funds verified?',
    answer:
      'Verification covers identity, authority and source of funds, and it is completed before work begins on an engagement. In practice it means documents that establish who the buyer is, who acts for them and where the funds originate, checked through known channels. From abroad the checks are thorough rather than exceptional — the same standard institutional real estate applies everywhere — and preparation shortens them materially. Nothing confidential is published, and the checks are administrative rather than onerous. What cannot be verified is not worked around; it is answered before the engagement proceeds.',
  },
  {
    question: 'How does an engagement begin?',
    answer:
      'With a stated requirement or asset, set out through the contact desk or, for clients who prefer a confidential first step, through the register-interest route. An enquiry is acknowledged, qualified and answered with matching availability or an honest description of the gap. Where the enquiry becomes an engagement, KYC and AML verification is completed first and the mandate is written before the search begins. The two routes begin in different places and end in the same mandate.',
  },
];

const RELATED = [
  { title: 'Buying property in the UK', desc: 'The definitive guide: the process stage by stage, the costs and the risks, written for the buyer arriving from abroad.', href: '/united-kingdom/international-buyers/buying-property-in-the-uk' },
  { title: 'Contact', desc: 'The desk route for requirements, enquiries and the start of an engagement.', href: '/united-kingdom/contact' },
  { title: 'Register interest', desc: 'The confidential first step for clients who prefer not to publish a requirement.', href: '/united-kingdom/register-interest' },
  { title: 'International capital', desc: 'The cross-border service track: currency, jurisdiction and the practicalities of buying from abroad.', href: '/united-kingdom/services/international-capital' },
  { title: 'Locations', desc: 'City and district pages across the United Kingdom, with the jurisdiction visible for each.', href: '/united-kingdom/locations' },
  { title: 'Listings', desc: 'What is currently published for sale and to let across the United Kingdom.', href: '/united-kingdom/listings' },
];

/* ─── MAIN PAGE ───────────────────────────────────────────────── */

export default function InternationalBuyersHubPage() {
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
              <Eyebrow light>International buyers</Eyebrow>
              <h1 className={H1}>United Kingdom property for international buyers</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Buying United Kingdom property from outside the country adds a jurisdiction, a currency and a tax system to an acquisition, and it adds questions a domestic buyer never meets. This section is written for that reader: it sets out what an international acquisition involves, the taxes and reporting it carries, the risks stated plainly, and how Murivest Group Ltd works with clients acquiring from abroad.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                  Contact the desk
                </Link>
                <Link href="/united-kingdom/international-buyers/buying-property-in-the-uk" className={BTN_GHOST_DARK}>
                  Read the buying guide
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            I — HOW MURIVEST WORKS WITH INTERNATIONAL CLIENTS (dark manifesto)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Engagement</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>
              How Murivest works with international clients
            </h2>
            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Murivest Group Ltd works with international clients on the same terms as domestic ones.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  What the desk adds to an international engagement is structure. A requirement is worked against criteria rather than against whatever happens to be advertised; jurisdiction-specific points are confirmed rather than assumed; and the process states what is known and what is assumed at each stage, so that the buyer’s decision at each gate is an informed one. The{' '}
                  <Link href="/united-kingdom/services/international-capital" className={DARK_LINK}>
                    international capital
                  </Link>{' '}
                  service track describes the cross-border work in fuller form.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Clients who prefer a confidential first step may{' '}
                  <Link href="/united-kingdom/register-interest" className={DARK_LINK}>
                    register interest
                  </Link>{' '}
                  without publishing a requirement, and the conversation begins from whatever the client is comfortable stating. Either route — the desk or the discreet one — leads to the same place: a written requirement, worked against criteria, answered with evidence.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  The section is deliberately unsentimental about what the desk does and does not do, because international clients ask sharper questions than domestic ones and deserve sharper answers. What the desk does is represent; what it does not do is pool, promise or advise beyond its competence; and the mandate records both lists before the work begins.
                </p>
              </div>
              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {ENGAGEMENT_TERMS.map((pr) => (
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
            II — WHAT INTERNATIONAL ACQUISITION INVOLVES
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Definition</Eyebrow>
              <h2 className={H2}>What international acquisition involves</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                An international acquisition is the same transaction a domestic buyer completes — a property, a seller, a contract, a completion — with three layers added on top. The first is jurisdiction: the United Kingdom is four legal jurisdictions, and the law, registration and transaction tax that govern a purchase depend on where the property stands. The second is money: the purchase is funded and priced across a currency boundary, and the banking, verification and reporting that surround the funds are examined closely. The third is distance: the buyer is rarely present, so the people who act — lawyers, surveyors, tax advisers, the desk — carry weight they would not carry at home.
              </p>
              <p>
                None of the three layers makes an acquisition impractical. They make it procedural: more documents, more verification, more of the work done before an offer rather than after it. Buyers who treat the layers as structure tend to complete cleanly; buyers who discover them late tend to renegotiate under time pressure, which is where transactions lose value. The rest of this section, and the{' '}
                <Link href="/united-kingdom/international-buyers/buying-property-in-the-uk" className={LIGHT_LINK}>
                  stage-by-stage guide
                </Link>{' '}
                linked from it, exist to make the layers visible early.
              </p>
              <p>
                One expectation is worth setting before any of it: an international purchase is not a faster purchase. It is a purchase whose early stages are heavier so that its later stages are quieter. The reward for the heavier early work is a completion day that contains no surprises, which is the only kind of completion day worth having.
              </p>
              <p>
                The guide and this section are complementary rather than overlapping: this page sets out the landscape — jurisdictions, money, risks, ownership from abroad — and the{' '}
                <Link href="/united-kingdom/international-buyers/buying-property-in-the-uk" className={LIGHT_LINK}>
                  guide
                </Link>{' '}
                walks the transaction itself stage by stage. A reader with a live requirement will use both, and the desk will use the same documents in a mandate.
              </p>
            </div>
            <KVTable className="mt-14" rows={ACQUISITION_COSTS} />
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
                England, Wales, Scotland and Northern Ireland are separate property jurisdictions. Each has its own property law, its own land registration system, its own transaction tax and its own leasehold regime, and a statement that is accurate for one is not automatically accurate for another. Leasehold law in England and Wales differs materially from the Scottish tenure system, and Northern Ireland operates its own registration framework. Any statement about taxes, tenure or process on this site states which jurisdiction it addresses; points that are jurisdiction-specific are confirmed during transaction work rather than assumed on the page.
              </p>
              <p>
                The transaction taxes differ by jurisdiction in the same way, and the government publishes the distinction in these terms: “England and Northern Ireland apply Stamp Duty Land Tax (SDLT); Scotland applies Land and Buildings Transaction Tax (LBTT); Wales applies Land Transaction Tax (LTT).” (Source: GOV.UK.) For purchases from outside the United Kingdom, one residency-specific rule is published in the same terms: “England and Northern Ireland apply a 2% SDLT surcharge for qualifying purchases by non-UK residents.” (Source: GOV.UK.) No other figures are stated on this page, because numbers without a reader’s specific circumstances mislead more often than they inform.
              </p>
              <p>
                The practical consequence is procedural: the first question in any international engagement is where the property stands, because the answer determines the law, the tax and the process that follow. The{' '}
                <Link href="/united-kingdom/locations" className={LIGHT_LINK}>
                  locations
                </Link>{' '}
                pages group availability by city and make the jurisdiction visible for each, and the desk confirms the position for a specific property during transaction work.
              </p>
              <p>
                The rule also explains the shape of this section: it says less about rates than a reader might expect, because the rates belong to calculators and to transaction work, and more about the structure that determines which rates apply. Structure is what a buyer can settle early; figures settle themselves once the structure is known.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            IV — MONEY, TAX AND REPORTING
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Money</Eyebrow>
              <h2 className={H2}>Money, tax and reporting</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                The taxes that attach to a purchase are transaction taxes levied by the jurisdiction the property stands in, charged on tiers of the price rather than at a single rate. Rates, thresholds and surcharges change, and they differ by jurisdiction and by the buyer’s circumstances, so figures are not published on this page; the official calculators published on GOV.UK are the correct source for a figure, and the position for a specific property is confirmed during transaction work.
              </p>
              <p>
                Beyond transaction tax, the costs of an international acquisition are the costs of any careful purchase: legal fees for the conveyancing and any lease review, survey costs for the inspection of condition, banking costs for moving funds across borders, and, where the property is to be let or managed, the ongoing costs of management and compliance. Each is ordinary, each is budgetable, and the failures come from the costs left unbudgeted rather than the ones listed. The{' '}
                <Link href="/united-kingdom/property-guides/hidden-property-costs" className={LIGHT_LINK}>
                  hidden property costs
                </Link>{' '}
                guide covers the categories in detail.
              </p>
              <p>
                Source of funds is examined wherever property is bought, and from abroad it is examined thoroughly: identity, authority and the provenance of funds are verified before work begins, as they are across institutional real estate. Preparation shortens the process materially — documents that show where funds originate, gathered before they are asked for. The desk states what will be needed before it is needed, which is part of what a mandate is for.
              </p>
              <p>
                Where a purchase is funded from another jurisdiction, the banking route is planned as carefully as the legal one: the account the funds sit in, the route they take and the record they leave are all part of the file the verification reads. Buyers who plan the route early move through verification quickly; buyers who improvise it do not.
              </p>
            </div>
            <KVTable className="mt-14" rows={COSTS_TABLE} />
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            V — RISKS AND CONSIDERATIONS
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Stated plainly</Eyebrow>
              <h2 className={H2}>Risks and considerations</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                The risks of buying from abroad are real, and naming them is the purpose of this section rather than a formality. Each has a discipline that answers it, and the disciplines are ordinary — they are what careful buyers do everywhere, written down.
              </p>
              <p>
                The list is long, and it is long on purpose: a reader who has seen all ten can weigh the acquisition with both eyes open, and a reader who has not will meet the missing ones at the worst possible moment — after the deposit, after the exchange, after the commitment.
              </p>
            </div>
            <ul className="tnr mt-10 max-w-3xl space-y-4 text-[14px] leading-[1.9] text-[#5A5A5A]">
              {[
                ['Currency exposure.', 'The price is fixed in pounds while the buyer’s capital is not, and exchange movements change the effective cost between agreement and completion, and again across the ownership. The currency question is decided deliberately, with professional input where instruments are considered, rather than left to default.'],
                ['Foreign ownership complexity.', 'Rules on who may buy and how title is held differ by jurisdiction. The answer is jurisdiction-specific advice taken before exchange, not after it.'],
                ['UK tax obligations.', 'A transaction tax applies at purchase, and obligations continue after it. The tax position is established before the purchase, with the appropriate professional, so that the costs of ownership are known rather than discovered.'],
                ['Remote management.', 'A property owned from abroad still needs managing. Management, inspections and compliance are arranged before completion rather than improvised after it.'],
                ['Unfamiliar legal systems.', 'The documents of another jurisdiction read differently. Local professional representation reads them first, and the buyer reads them for meaning as well as language.'],
                ['Fraud.', 'Title fraud, seller fraud and payment diversion exist wherever property changes hands. Counterparties are verified through known channels, bank details are confirmed by voice with the counterparty before funds move, and nothing is paid on the strength of an email alone.'],
                ['Hidden costs.', 'The costs after the price are the ones that surprise. A written budget — transaction tax, legal fees, surveys, banking, management, the reserve for expenditure — is made before an offer, not after it.'],
                ['Capital repatriation.', 'The route a sale’s proceeds take back across the border is understood before the money goes in rather than worked out at exit.'],
                ['Uncertainty.', 'Unfamiliarity produces a sense that everything is unknown. The answer is a list: each unknown is written down, and each is answered in turn by a document, a professional or the desk.'],
                ['Poor selection.', 'The most expensive risk is the asset chosen badly. Criteria are set before the search, and analysis precedes the offer — the discipline the desk applies in every mandate.'],
              ].map(([lead, rest]) => (
                <li key={lead} className="flex gap-4">
                  <span
                    className="mt-[0.85em] h-[1px] w-6 shrink-0 bg-[#C9A87C]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-semibold text-[#2C2C2C]">{lead}</strong> {rest}
                  </span>
                </li>
              ))}
            </ul>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                None of these risks is a reason not to buy; all of them are reasons to buy deliberately. Nothing in this section is a forecast, no outcome is guaranteed, and the risks that attach to a specific property are confirmed in its documents during diligence.
              </p>
              <p>
                In a mandate these risks are handled the way the process handles everything else: written down early, priced where they can be priced, and assigned to the professional whose job they are. The client sees the list; the list does not shorten itself to make a transaction look simpler than it is.
              </p>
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
                &ldquo;The jurisdiction question comes first, because everything else in the transaction answers to it.&rdquo;
              </blockquote>
            </figure>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            VI — REMOTE OWNERSHIP AND MANAGEMENT
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Ownership</Eyebrow>
              <h2 className={H2}>Remote ownership and management</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                Owning from abroad is an operating posture as much as an ownership one. The obligations of ownership — compliance with the tenure’s requirements, the safety obligations that attach where a property is let, insurance, service charges where they apply, and the tax filings the ownership generates — do not pause for the owner’s absence. What distance changes is that every one of them runs through representation: a manager or agent who handles the property, advisers who handle the filings, and a record the owner can read from anywhere.
              </p>
              <p>
                The practical assembly is done before completion rather than after: banking that works from the owner’s own jurisdiction, management appointed where the property is to be let, and a reporting rhythm that shows income, expenditure and compliance items as they fall due. Owners who assemble that support early hold calmly; owners who assemble it late learn about each obligation from the letter that chases it.
              </p>
              <p>
                The obligations themselves are jurisdiction-specific — they differ across England, Wales, Scotland and Northern Ireland — and they are confirmed for the specific property during transaction work. The{' '}
                <Link href="/united-kingdom/international-buyers/buying-property-in-the-uk" className={LIGHT_LINK}>
                  buying guide
                </Link>{' '}
                covers what continues after completion in fuller form, and the desk’s property and asset management work is described among the{' '}
                <Link href="/united-kingdom/services" className={LIGHT_LINK}>
                  service tracks
                </Link>
                .
              </p>
              <p>
                One item of aftercare is worth naming early because it is the one most often left late: the tax filings the ownership generates from its first day. Where they are handled by an adviser, the adviser is appointed before completion, and the calendar of filings is written into the handover the buyer receives.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            VII — FAQ (details/summary)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-4">
                <Eyebrow>Questions</Eyebrow>
                <h2 className={H2}>Frequently asked questions</h2>
                <p className={`${BODY} mt-6`}>
                  The questions below are the four the desk answers most often for buyers arriving from abroad. Each is answered here in the same terms the desk uses in an engagement, and each links forward to the pages that carry the detail.
                </p>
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
            VIII — RELATED PAGES
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>International routes</Eyebrow>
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
