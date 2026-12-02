/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — UNITED KINGDOM · BUYING OFF-PLAN PROPERTY (guide)

   Restyled to align 1:1 with the delivered United Kingdom hub page: dark page
   hero, quiet manifesto, hairline stage and document sections, details/summary
   FAQ, concierge close. All original content and JSON-LD preserved verbatim.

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
const PAGE_PATH = '/united-kingdom/property-guides/buying-off-plan';
const PAGE_NAME = 'Buying Off-Plan Property';

export const metadata: Metadata = {
  title: 'Buying Off-Plan Property in the UK | Murivest United Kingdom',
  description: 'What buying off-plan means, how a staged purchase proceeds from reservation to completion, the documents to read, and the risks of committing stated plainly.',
  alternates: { canonical: `${SITE_URL}${PAGE_PATH}` },
  openGraph: {
    title: 'Buying Off-Plan Property in the UK | Murivest United Kingdom',
    description: 'What buying off-plan means, how a staged purchase proceeds from reservation to completion, the documents to read, and the risks of committing stated plainly.',
    url: `${SITE_URL}${PAGE_PATH}`,
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Buying Off-Plan Property in the UK | Murivest United Kingdom',
    description: 'What buying off-plan means, how a staged purchase proceeds from reservation to completion, the documents to read, and the risks of committing stated plainly.',
  },
};

const FAQS = [
  {
    q: 'What does buying off-plan actually commit a buyer to?',
    a: 'To a unit defined by its contract, its specification and its plans rather than by an inspection of a finished building. The reservation identifies the configuration, the contract binds both parties to a completion process, and the money moves on the stages the contract sets. What is bought is the promise the documents record, which is why the documents are read before the commitment is made.',
  },
  {
    q: 'What do stage payments protect a buyer from?',
    a: 'From holding a developer’s full capital against a building that does not yet exist. Where payments are linked to build milestones, capital enters the scheme as the work reaches defined points, and the amount at risk before completion is bounded by the contract. What each release condition requires is a matter for close reading with a solicitor before exchange.',
  },
  {
    q: 'What happens if the build is delayed or the specification changes?',
    a: 'The contract answers, which is why it is read before commitment rather than after. A well-drafted contract sets the remedies for delay, the consent required for a change of specification, and the buyer’s position if the scheme does not proceed as written. The off-plan risks guide names the exposures in full, and the developer due diligence guide sets out the checks that inform the decision.',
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

const STAGES: { title: string; body: string }[] = [
  {
    title: 'Reservation',
    body: 'The buyer reserves a specific configuration against the plan, the specification and the published price. A reservation agreement holds the unit off the market for a defined period while the legal work begins, and the reservation fee is credited against the price where the purchase proceeds. Nothing at this stage binds the buyer to complete; the documents that do are the next stage’s work.',
  },
  {
    title: 'Contract and exchange mechanics',
    body: 'The buyer’s solicitor reviews the contract, the specification and the title, and negotiates the points that need negotiating. The contract fixes what is built, what is paid, when payments fall due and what remedies exist if the programme or the specification changes. Exchange binds both parties; the mechanics of how that happens differ by jurisdiction, and the solicitor practising in the property’s jurisdiction manages them.',
  },
  {
    title: 'Stage payments linked to build milestones',
    body: 'Where the contract provides for stage payments, each payment falls due when the build reaches a defined milestone, and the release conditions are written into the contract. Capital enters the scheme as value is created, which bounds the amount at risk before completion. Each condition deserves close reading, because what a milestone means and who certifies it are contractual questions, not assumptions.',
  },
  {
    title: 'Build completion and handover',
    body: 'When the build reaches completion the developer serves notice, and the buyer inspects the unit against the specification before handover. Defects and omissions are recorded as snags and answered under the contract and the warranty. Handover is the moment the promise and the building meet, and the specification is the reference against which the meeting is judged.',
  },
  {
    title: 'Legal completion and registration',
    body: 'Legal completion transfers the title: the balance of the price is paid, the transfer documents are executed, and the ownership is registered in the land register of the property’s jurisdiction. The service charge and management arrangements take effect from completion, and the warranty provision begins its defined periods. From this point the unit is an owned asset with the obligations its tenure carries.',
  },
];

const DOCUMENTS: { title: string; body: React.ReactNode }[] = [
  {
    title: 'The contract',
    body: 'The contract is the spine of the purchase: it fixes the parties, the price, the programme, the stage payments, the consent required for changes and the remedies if things go wrong. Everything the buyer can enforce lives in it, and everything that can go wrong is answered in it or is not answered at all. It is read with a solicitor before commitment, not after.',
  },
  {
    title: 'The specification',
    body: 'The specification defines what the finished unit contains: the layout, the finishes, the standards of construction and the fittings, at whatever level of detail the scheme publishes. It is the reference against which handover is judged, and the document that answers most of the questions a buyer would otherwise ask at a viewing. A buyer who commits off a vague specification has bought a vague promise.',
  },
  {
    title: 'The warranty',
    body: 'The warranty provision underwrites the build against defined defects for defined periods from completion. What matters before committing is who underwrites it, what it covers and what it excludes — the answers are in the warranty documents, and the provider’s standing is part of the developer due diligence checklist. A warranty is only as good as its terms and its underwriter.',
  },
  {
    title: 'The service charge structure',
    body: (
      <>
        The service charge structure sets what the completed building will charge its owners for
        and how the charge is governed: the management arrangement, the budgeting process and the
        obligations that persist after completion. For leasehold units these obligations travel
        with the tenure and are set out in the lease; the{' '}
        <Link href="/united-kingdom/property-guides/leasehold-vs-freehold" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
          leasehold guide
        </Link>{' '}
        covers what they mean. Reading them at reservation is cheaper than discovering them at
        completion.
      </>
    ),
  },
];

const RELATED: { tag: string; title: string; desc: string; href: string }[] = [
  {
    tag: 'Guide',
    title: 'Off-plan property risks',
    desc: 'The risks of off-plan purchase, named plainly.',
    href: '/united-kingdom/property-guides/off-plan-property-risks',
  },
  {
    tag: 'Guide',
    title: 'Property developer due diligence',
    desc: 'An eight-point checklist for assessing the developer behind a scheme.',
    href: '/united-kingdom/property-guides/property-developer-due-diligence',
  },
  {
    tag: 'Developments',
    title: 'Published developments',
    desc: 'The development schemes published by Murivest Group Ltd in the United Kingdom.',
    href: '/united-kingdom/developments',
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
    desc: 'The costs that arrive alongside the price and continue after it.',
    href: '/united-kingdom/property-guides/hidden-property-costs',
  },
  {
    tag: 'Engagement',
    title: 'Contact the United Kingdom desk',
    desc: 'Enquire about a scheme or a configuration before committing.',
    href: '/united-kingdom/contact',
  },
];

export default function BuyingOffPlanPage() {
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
              <span className="text-white/80">Buying off-plan</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Property guides — Off-plan</Eyebrow>
              <h1 className={H1}>Buying off-plan property in the UK</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Buying off-plan means committing to a property before it is built — reserving a
                unit in a scheme from its plans, its specification and its build programme rather
                than from an inspection of a finished building. The purchase proceeds in stages
                that follow the construction, and the contract, not a viewing, defines what is
                bought.
              </p>
            </div>
            <div className="hero-reveal-delayed mt-10 flex flex-wrap gap-4">
              <Link href="/united-kingdom/developments" className={BTN_ON_DARK}>
                Explore published developments
              </Link>
              <Link href="/united-kingdom/contact" className={BTN_GHOST_DARK}>
                Contact the United Kingdom desk
              </Link>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            I — WHAT BUYING OFF-PLAN MEANS (manifesto)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>The definition</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>
              What buying off-plan means
            </h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  This guide explains how the process runs, what the documents do, what a buyer
                  verifies before committing, and the risks stated plainly.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  An off-plan purchase is a commitment made on the strength of a plan. The buyer
                  reserves a specific unit — a configuration within a development — while the scheme
                  is still being built, or in some cases before construction has begun, and the
                  contract records what will be delivered, on what programme and for what price. At
                  the moment of commitment the property exists as drawings, a specification and a
                  site; the inspection that a second-hand purchase begins with is not available, and
                  its substitute is documentation.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  The definition matters because it frames every advantage and every risk that
                  follows. What the buyer gains is influence over a product that does not yet exist —
                  a configuration chosen from a range, a specification set in advance. What the
                  buyer accepts is that the promise and the building are different things until the
                  building is finished, and that the distance between them is managed by contract
                  rather than by viewing. The rest of this guide is about managing that distance
                  well.
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {[
                    {
                      title: 'The promise',
                      desc: 'The contract records what will be delivered, on what programme and for what price.',
                    },
                    {
                      title: 'The substitute',
                      desc: 'Documentation — contract, specification, plans — stands where the inspection would be.',
                    },
                    {
                      title: 'The distance',
                      desc: 'Between promise and building, managed by contract rather than by viewing.',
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
            II — WHY BUYERS COMMIT OFF-PLAN
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>The case for it</Eyebrow>
              <h2 className={H2}>Why buyers commit off-plan</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Four motives recur, and they are reasonable ones when they are honestly weighed. A
                  new specification: the unit is delivered to a defined standard, with the finishes
                  and configuration set out in documents the buyer can read before committing.
                  Warranty cover: new-build properties come with the warranty provision of the
                  scheme, underwritten by a warranty provider, which a resale purchase does not
                  carry in the same way. Choice of configuration: the buyer selects from the
                  scheme’s published range while the range is still available, rather than accepting
                  what the resale market happens to hold. And payment spread: the contract’s stage
                  structure means capital enters the purchase across the build rather than in a
                  single completion payment.
                </p>
                <p>
                  Behind the four motives sits an aspiration worth naming: for some buyers it is a
                  home designed around how they intend to live, and for others it is wealth creation
                  through an asset acquired at a defined price with a defined specification. Both
                  are legitimate, and neither is a reason to skip the diligence. The aspiration
                  disciplines the process rather than excusing it — a buyer who knows why they are
                  committing off-plan is the buyer who reads the contract.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            III — HOW AN OFF-PLAN PURCHASE PROCEEDS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>The sequence</Eyebrow>
              <h2 className={H2}>How an off-plan purchase proceeds</h2>
              <div className={`${BODY} mt-6`}>
                <p>
                  The stages below describe the common shape of the process. Their mechanics differ
                  by jurisdiction, and the contract of a specific scheme governs in every case.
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
            IV — THE DOCUMENTATION
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>The documents</Eyebrow>
              <h2 className={H2}>The documentation an off-plan purchase rests on</h2>
              <div className={`${BODY} mt-6`}>
                <p>
                  Four documents do the work that an inspection does in a second-hand purchase.
                  Each answers a different question, and each is read before the commitment rather
                  than after.
                </p>
              </div>
            </div>

            {DOCUMENTS.map((doc) => (
              <div key={doc.title} className="mt-16 border-t border-[#E5E2DC] pt-10">
                <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                  {doc.title}
                </h3>
                <div className={`${BODY} mt-5 max-w-3xl`}>
                  <p>{doc.body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            V — VERIFICATION
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Verification</Eyebrow>
              <h2 className={H2}>What a buyer verifies before committing</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Four verifications belong before commitment, and they are run as a checklist
                  rather than as impressions. Developer standing asks who is behind the scheme, in
                  what entity, and with what resourcing to complete it. Build track record asks what
                  the developer has completed before and what those schemes look like today, because
                  the condition of a finished building years on is the most honest evidence
                  available. Warranty and management ask who underwrites the build’s warranty and
                  who will run the completed building, on what basis and at what charge.
                </p>
                <p>
                  None of the four is a formality, and none of them is answered by a brochure. The
                  evidence lives in company registrations, in completed buildings, in warranty
                  documents and in management agreements — sources a buyer can reach directly or
                  through a solicitor and a surveyor. Where a verification cannot be answered, that
                  fact is itself a finding, and the{' '}
                  <Link href="/united-kingdom/property-guides/property-developer-due-diligence" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    developer due diligence guide
                  </Link>{' '}
                  explains what a buyer does with it.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VI — JURISDICTION
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Which jurisdiction</Eyebrow>
              <h2 className={H2}>Which jurisdiction governs an off-plan purchase</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Off-plan practice differs across England, Wales, Scotland and Northern Ireland.
                  The process by which a contract becomes binding, the land registration system that
                  records the completed transfer, the tenure frameworks that govern the finished
                  building and the transaction taxes that fall due at completion all differ by
                  nation. A reservation on a scheme in Belfast proceeds inside a different legal
                  envelope from a reservation on an identical scheme in Glasgow.
                </p>
                <p>
                  The rule is the one this site applies everywhere: the solicitor who acts should
                  practise in the property’s jurisdiction, and the position for a specific scheme is
                  confirmed there rather than assumed from a guide. The developments published on
                  this site carry their own particulars, and the desk confirms the jurisdictional
                  position with buyers during the enquiry. Nothing on this page applies one nation’s
                  process to another’s.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VII — RISKS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Risks</Eyebrow>
              <h2 className={H2}>Risks and considerations</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  The genuine disadvantages come first, without softening. Delay: completion dates
                  move, and a buyer whose occupancy plans or financing assume the published date
                  carries the whole of the movement. Specification change: what is built can drift
                  from what was specified, and the consent mechanics in the contract govern what can
                  change and how the buyer is told. Completion quality: the unit is judged at
                  handover against the specification, and what the inspection finds is answered by
                  the contract and the warranty, not by goodwill. Valuation at completion: the price
                  was fixed at reservation, and the value is set by the market that exists when the
                  building finishes; where those diverge, the buyer carries the difference. Exit
                  timing: a buyer who needs to sell close to completion competes with the
                  developer’s remaining stock in the same building.
                </p>
                <p>
                  Each risk has a discipline that mitigates it, and the{' '}
                  <Link href="/united-kingdom/property-guides/off-plan-property-risks" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    off-plan risks guide
                  </Link>{' '}
                  pairs them one to one: contingency in timing and financing against delay; a
                  specification read and a consent mechanism agreed against change; an inspection
                  discipline and the warranty against quality; independent valuation advice against
                  the completion gap; and honest margin for exit against liquidity. None of the
                  disciplines removes the risk; each converts it from a surprise into a priced
                  assumption. That conversion is what separates a deliberate off-plan purchase from
                  an enthusiastic one.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VIII — FAQ (details/summary)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-4">
                <Eyebrow>FAQ</Eyebrow>
                <h2 className={`${H2} mb-6`}>Frequently asked questions</h2>
                <p className={BODY}>
                  Three questions recur before a commitment is made; the answers are short and the
                  sections above carry the detail.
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

            <div className="mt-16 max-w-3xl border-l-2 border-[#8B7355] bg-[#F8F7F4] p-8 lg:p-10">
              <p className={`${SEASONS} text-xl italic leading-[1.5] text-[#2C2C2C] md:text-2xl`}>
                An off-plan commitment is a contract on a building that does not yet exist; the
                discipline is to treat it as one.
              </p>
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
