/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — UNITED KINGDOM · OFF-PLAN PROPERTY RISKS (guide)

   Restyled to align 1:1 with the delivered United Kingdom hub page: dark page
   hero, quiet manifesto, hairline risk sections, details/summary FAQ,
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
const PAGE_PATH = '/united-kingdom/property-guides/off-plan-property-risks';
const PAGE_NAME = 'Off-Plan Property Risks';

export const metadata: Metadata = {
  title: 'Off-Plan Property Risks | Murivest United Kingdom',
  description: 'Off-plan risks named plainly: build delay, specification drift, developer solvency, valuation shortfall, market movement, tenure surprises and exit liquidity.',
  alternates: { canonical: `${SITE_URL}${PAGE_PATH}` },
  openGraph: {
    title: 'Off-Plan Property Risks | Murivest United Kingdom',
    description: 'Off-plan risks named plainly: build delay, specification drift, developer solvency, valuation shortfall, market movement, tenure surprises and exit liquidity.',
    url: `${SITE_URL}${PAGE_PATH}`,
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Off-Plan Property Risks | Murivest United Kingdom',
    description: 'Off-plan risks named plainly: build delay, specification drift, developer solvency, valuation shortfall, market movement, tenure surprises and exit liquidity.',
  },
};

const FAQS = [
  {
    q: 'Which off-plan risk should a buyer price first?',
    a: 'Delay, because it touches everything else. Completion dates move, and a buyer whose timing or financing assumes the earliest published date carries the whole of the movement. Contingency in the timetable and in the financing arrangement is the discipline that answers it, and the contract remedies answer the breach, not the inconvenience.',
  },
  {
    q: 'Does the new-build warranty cover everything at handover?',
    a: 'No. A warranty covers defined defects for defined periods, and its documents say what qualifies and what does not. Handover inspection records the condition of the unit against the specification at the point of transfer, and drift from the specification is judged against the documents rather than against impressions. Neither instrument answers a buyer who simply prefers what has been built to what was specified.',
  },
  {
    q: 'How difficult is it to resell a newly completed unit?',
    a: 'A resale competes with the developer’s remaining stock in the same building, often at pricing a new sale can move in ways a resale cannot. Exit liquidity is therefore thinner than the completed building makes it look. Buyers who may need to sell close to completion weigh the depth of the local market and their margin for patience before committing.',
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
    { '@type': 'FAQPage', mainEntity: FAQS.map((item) => ({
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

const RISKS: { title: string; body: React.ReactNode }[] = [
  {
    title: 'Build delay',
    body: 'Completion dates move, and they move for reasons a buyer does not control: weather, labour, materials, approvals and the developer’s own programme. The buyer’s plans — occupancy, financing, the sale of an existing home — are pinned to a date that is not contractual until the contract makes it so. Contingency in timing and in financing is the discipline; contract remedies answer the breach, not the inconvenience.',
  },
  {
    title: 'Build quality and specification drift',
    body: 'What is handed over can differ from what was specified, in finishes, in fittings and in standards. The handover inspection records the condition of the unit against the specification at transfer, and the warranty answers defined defects for defined periods; neither answers a preference the buyer changes their mind about after the fact. Drift is judged against the documents, which is why the documents are read before commitment.',
  },
  {
    title: 'Developer solvency',
    body: 'A scheme is a multi-year undertaking, and the entity behind it can fail before the build completes. Stage-payment structures exist precisely for this: capital enters the scheme as value is created, so the amount exposed before completion is bounded by the contract. What the contract and the warranty allocate to each party if a scheme fails is a matter of their terms, and those terms are read with a solicitor before exchange.',
  },
  {
    title: 'Valuation shortfall at completion',
    body: 'The contract price is fixed at reservation; the value of the completed unit is set by the market that exists at completion. Where the two diverge, the buyer has paid the contract price and holds an asset worth what the market says — the gap is the buyer’s. It arises from the same commitment that makes off-plan attractive, which is why it belongs in the decision rather than in the small print.',
  },
  {
    title: 'Market movement',
    body: 'The completed asset enters the market that exists at completion, not the one that existed at reservation. Demand, rents, finance costs and the local comparables can all differ, in either direction, by the time the building finishes. A buyer whose case assumes the reservation-date market is exposed to every movement in between; a buyer who prices the range is not surprised by it.',
  },
  {
    title: 'Tenure and service charge surprises',
    body: (
      <>
        The obligations that travel with the completed unit — leasehold covenants, service charges,
        management arrangements — are set in documents that exist at reservation, and they persist
        after completion. They are easier to read before commitment than to dispute afterwards. The{' '}
        <Link href="/united-kingdom/property-guides/leasehold-vs-freehold" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
          leasehold guide
        </Link>{' '}
        covers what tenure obliges; the discipline here is to read the documents at reservation, not
        at handover.
      </>
    ),
  },
  {
    title: 'Exit liquidity',
    body: 'A resale of a newly completed unit competes with the developer’s remaining stock in the same building, often at pricing a new sale can move in ways a resale cannot. Exit liquidity is therefore thinner than the completed building makes it look. Buyers who may need to sell close to completion weigh the depth of the local market and their margin for patience before they commit.',
  },
];

const RELATED: { tag: string; title: string; desc: string; href: string }[] = [
  {
    tag: 'Guide',
    title: 'Buying off-plan property',
    desc: 'What off-plan means and how a staged purchase proceeds.',
    href: '/united-kingdom/property-guides/buying-off-plan',
  },
  {
    tag: 'Guide',
    title: 'Property developer due diligence',
    desc: 'The checklist a buyer runs before committing to a developer.',
    href: '/united-kingdom/property-guides/property-developer-due-diligence',
  },
  {
    tag: 'Guide',
    title: 'Leasehold versus freehold',
    desc: 'What each tenure gives an owner, and what it obliges.',
    href: '/united-kingdom/property-guides/leasehold-vs-freehold',
  },
  {
    tag: 'Guide',
    title: 'Hidden property costs',
    desc: 'Service charges and the costs that continue after completion.',
    href: '/united-kingdom/property-guides/hidden-property-costs',
  },
  {
    tag: 'Developments',
    title: 'Published developments',
    desc: 'The development schemes published by Murivest Group Ltd in the United Kingdom.',
    href: '/united-kingdom/developments',
  },
  {
    tag: 'Engagement',
    title: 'Contact the United Kingdom desk',
    desc: 'Discuss a scheme with the desk before committing.',
    href: '/united-kingdom/contact',
  },
];

export default function OffPlanPropertyRisksPage() {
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
              <span className="text-white/80">Off-plan property risks</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Property guides — Risk</Eyebrow>
              <h1 className={H1}>Off-plan property risks</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Buying off-plan carries risks that are structural, not incidental: the buyer commits
                capital to a building that does not yet exist, on terms fixed today, for an outcome
                delivered tomorrow. This page names those risks plainly, one by one, because a buyer
                who names them first negotiates better, budgets better and decides better.
              </p>
            </div>
            <div className="hero-reveal-delayed mt-10 flex flex-wrap gap-4">
              <Link href="/united-kingdom/property-guides/property-developer-due-diligence" className={BTN_ON_DARK}>
                Read the developer due diligence guide
              </Link>
              <Link href="/united-kingdom/contact" className={BTN_GHOST_DARK}>
                Contact the United Kingdom desk
              </Link>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            I — WHY A RISKS PAGE EXISTS (manifesto)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Why this page</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>
              Why a risks page exists
            </h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  It then sets out the disciplines that answer each of them.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Most property writing arranges itself around what a purchase could be; this page
                  arranges itself around what can go wrong. The reason is practical rather than
                  pessimistic. The risks of an off-plan purchase are visible in advance — they are
                  structural features of committing today for a delivery tomorrow — and a buyer who
                  names them can contract around them, reserve against them or decline them. A buyer
                  who does not, meets each one at completion without having priced it.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  Naming a risk is not a case against off-plan. It is the difference between a
                  commitment made deliberately and one made on enthusiasm, and the difference shows
                  up in the contract terms a buyer negotiates and the contingency a buyer holds.
                  Every risk below can be carried — some buyers should carry them — but they should
                  be carried knowingly.
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {[
                    {
                      title: 'Named in advance',
                      desc: 'Risks visible in advance can be contracted around, reserved against or declined.',
                    },
                    {
                      title: 'Carried knowingly',
                      desc: 'Every risk can be carried — some buyers should carry them.',
                    },
                    {
                      title: 'Priced, not met blind',
                      desc: 'A buyer who names them first negotiates better, budgets better and decides better.',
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
            II — THE RISKS, ONE BY ONE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>The risks</Eyebrow>
              <h2 className={H2}>The risks of an off-plan purchase, one by one</h2>
              <div className={`${BODY} mt-6`}>
                <p>
                  Seven risks belong in the decision before it is made. None of them is hypothetical,
                  and none of them is an argument against the route on its own; together they are the
                  price of committing early, and they are stated here without softening.
                </p>
              </div>
            </div>

            {RISKS.map((risk) => (
              <div key={risk.title} className="mt-16 border-t border-[#E5E2DC] pt-10">
                <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                  {risk.title}
                </h3>
                <div className={`${BODY} mt-5 max-w-3xl`}>
                  <p>{risk.body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            III — MITIGATIONS AND DISCIPLINES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Mitigations</Eyebrow>
              <h2 className={H2}>Mitigations and disciplines</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Five disciplines answer the seven risks, and they are ordinary professional work
                  rather than exotic instruments. Due diligence on the developer answers solvency and
                  build quality before commitment, and the{' '}
                  <Link href="/united-kingdom/property-guides/property-developer-due-diligence" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    due diligence guide
                  </Link>{' '}
                  runs it as eight points. Contract review answers delay, drift and failure: stages,
                  remedies, consent mechanics and change control are negotiated terms, not defaults.
                  The warranty answers defects after completion, within its defined scope and
                  periods. Stage-payment linkage answers exposure: capital follows progress, and the
                  amount at risk before completion is bounded. And independent advice — legal,
                  surveying and, where financing is involved, regulated advice from a mortgage
                  adviser — keeps each judgement honest.
                </p>
                <p>
                  None of the disciplines removes a risk; each converts it into a position the buyer
                  has chosen. The contract that follows a proper review is different from the
                  contract that does not, and the buyer who holds contingency in timing and financing
                  completes differently from the one who does not. The{' '}
                  <Link href="/united-kingdom/property-guides/buying-off-plan" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    buying off-plan guide
                  </Link>{' '}
                  sets out the process the disciplines protect, and the hidden property costs guide
                  gathers what continues after completion.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IV — JURISDICTION
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Which jurisdiction</Eyebrow>
              <h2 className={H2}>Which jurisdiction governs the risks</h2>
              <div className={`${BODY} mt-6`}>
                <p>
                  The weight and the wording of each risk differ by jurisdiction. Contract mechanics,
                  land registration, tenure frameworks and transaction taxes differ across England,
                  Wales, Scotland and Northern Ireland, and the protections a contract can carry are
                  drawn from the law of the property’s jurisdiction. A risk that is well answered in
                  one nation’s practice may be answered differently in another’s, and the solicitor
                  who advises should practise where the property sits. Nothing on this page applies
                  one nation’s answers to another’s questions.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            V — FAQ (details/summary)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-4">
                <Eyebrow>FAQ</Eyebrow>
                <h2 className={`${H2} mb-6`}>Frequently asked questions</h2>
                <p className={BODY}>
                  Three questions come back most often; the sections above carry the detail.
                </p>
              </div>

              <div className="lg:col-span-8">
                {FAQS.map((item) => (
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

            <div className="mt-16 max-w-3xl border-l-2 border-[#8B7355] bg-white p-8 lg:p-10">
              <p className={`${SEASONS} text-xl italic leading-[1.5] text-[#2C2C2C] md:text-2xl`}>
                Naming a risk does not create it; it prices it.
              </p>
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
