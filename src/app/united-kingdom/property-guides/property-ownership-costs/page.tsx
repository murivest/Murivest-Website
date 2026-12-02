/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — UNITED KINGDOM · PROPERTY OWNERSHIP COSTS (guide)

   Restyled to align 1:1 with the delivered United Kingdom hub page: dark page
   hero, quiet manifesto, hairline sections, gold-dash sources, details/summary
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
const PAGE_PATH = '/united-kingdom/property-guides/property-ownership-costs';
const PAGE_NAME = 'Property Ownership Costs';

export const metadata: Metadata = {
  title: 'Property Ownership Costs | Murivest United Kingdom',
  description: 'The recurring and event-driven costs of holding UK property — running costs, service charges and compliance obligations — set out for owners and investors.',
  alternates: { canonical: `${SITE_URL}${PAGE_PATH}` },
  openGraph: {
    title: 'Property Ownership Costs | Murivest United Kingdom',
    description: 'The recurring and event-driven costs of holding UK property — running costs, service charges and compliance obligations — set out for owners and investors.',
    url: `${SITE_URL}${PAGE_PATH}`,
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Property Ownership Costs | Murivest United Kingdom',
    description: 'The recurring and event-driven costs of holding UK property — running costs, service charges and compliance obligations — set out for owners and investors.',
  },
};

const FAQ_ITEMS = [
  {
    q: 'What does it cost to run a property each year?',
    a: 'No single figure answers the question, because the running cost base is driven by the property itself — its size, its tenure, its services, its age and its use. The honest budget is assembled from the property’s own records: the accounts and service charge budget where one exists, the insurance terms, the maintenance history and the compliance requirements of the jurisdiction. A rule of thumb that fits one property misfits the next.',
  },
  {
    q: 'Do ownership obligations differ across the UK?',
    a: 'They do. England, Wales, Scotland and Northern Ireland each maintain their own standards, registration frameworks, licensing regimes and tenure law, so the obligations that bind an owner are those of the property’s jurisdiction. Where a portfolio spans more than one nation, the obligations are tracked per property rather than per portfolio, and professionals who practise in each jurisdiction confirm the position.',
  },
  {
    q: 'How far ahead should compliance be planned?',
    a: 'Ahead of the deadline, not at it. Assessments are commissioned early, records are kept as they arise, and any exemptions are checked against the applicable provisions rather than assumed. Published government policy is the reference point for standards and deadlines, and an ownership budget that absorbs compliance as a planned cost treats it as what it is — part of the cost base, not an interruption to it.',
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

const RELATED: { tag: string; title: string; desc: string; href: string }[] = [
  {
    tag: 'Guide',
    title: 'Hidden property costs',
    desc: 'The acquisition-side costs this page begins where they end.',
    href: '/united-kingdom/property-guides/hidden-property-costs',
  },
  {
    tag: 'Guide',
    title: 'Rental yields',
    desc: 'How the cost base separates a gross estimate from a net one.',
    href: '/united-kingdom/property-guides/rental-yields',
  },
  {
    tag: 'Guide',
    title: 'Leasehold vs freehold',
    desc: 'The tenure forms behind the service charge and the obligations it funds.',
    href: '/united-kingdom/property-guides/leasehold-vs-freehold',
  },
  {
    tag: 'Route',
    title: 'Buying to let',
    desc: 'The acquisition-side view of the buy-to-let route for residential investors.',
    href: '/united-kingdom/buy/buy-to-let',
  },
  {
    tag: 'Route',
    title: 'Invest — buy-to-let',
    desc: 'The investor view of the route, with income analysed against the full cost base.',
    href: '/united-kingdom/invest/buy-to-let',
  },
  {
    tag: 'Engagement',
    title: 'Contact the United Kingdom desk',
    desc: 'Cost questions, requirements and enquiries received directly.',
    href: '/united-kingdom/contact',
  },
];

export default function PropertyOwnershipCostsGuidePage() {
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
              <span className="text-white/80">Property ownership costs</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Property guides</Eyebrow>
              <h1 className={H1}>Property Ownership Costs</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Property ownership costs are the recurring and event-driven costs of holding UK
                property: the running costs a property incurs simply by existing, the charges that
                follow from its tenure or management structure, and the compliance obligations
                that attach to its use. Acquisition costs arrive once; ownership costs arrive for
                as long as the property is held.
              </p>
            </div>
            <div className="hero-reveal-delayed mt-10 flex flex-wrap gap-4">
              <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                Contact the United Kingdom desk
              </Link>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            I — WHAT OWNERSHIP COSTS ARE (manifesto)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>The subject</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>
              What ownership costs are
            </h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  This page sets out the categories owners and investors should budget for, keeps
                  the figures qualitative and states the jurisdiction each obligation follows.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Ownership costs are what a property costs between the day it is acquired and the
                  day it is sold, and they fall into three families. Running costs — utilities,
                  insurance, maintenance — are the price of keeping a building usable. Structural
                  costs — service charges and estate costs — follow from the property’s tenure or
                  management arrangement rather than from the building alone. Compliance costs —
                  certificates, standards, records — follow from the law of the jurisdiction the
                  property sits in, and they move as that law moves.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  The boundary with acquisition matters: the taxes, fees and surveys of the
                  purchase itself are dealt with on the{' '}
                  <Link
                    href="/united-kingdom/property-guides/hidden-property-costs"
                    className="text-[#C9A87C] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-white"
                  >
                    hidden property costs
                  </Link>{' '}
                  page, and this page begins where that one ends. The two are budgeted together,
                  because a buyer who plans only the acquisition has planned half the commitment.
                  For a household, the ownership budget is what keeps a home affordable in the
                  years after the move; for an investor, it is the difference between the rent and
                  the income, and it is the number the decision actually turns on.
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {[
                    {
                      title: 'Running costs',
                      desc: 'Utilities, insurance, maintenance — the price of keeping a building usable.',
                    },
                    {
                      title: 'Structural costs',
                      desc: 'Service charges and estate costs, following from the tenure or management arrangement.',
                    },
                    {
                      title: 'Compliance costs',
                      desc: 'Certificates, standards, records — following from the law of the jurisdiction the property sits in.',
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
            II — RUNNING COSTS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Running costs</Eyebrow>
              <h2 className={H2}>The running costs of a property</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Utilities are the most visible family: the energy a building consumes, the water
                  it uses and the standing charges that arrive regardless. What any specific
                  building consumes depends on its fabric, its systems and how it is occupied,
                  which is why running costs are read from the property rather than from a general
                  figure. Insurance follows: buildings insurance where the owner carries it, and
                  cover matched to the use the property is actually put to — an occupied home, a
                  let property and a commercial building each carry their own requirements, and the
                  policy is read against the obligations the tenure assigns.
                </p>
                <p>
                  Maintenance is the family that decides how the others age. Planned maintenance —
                  servicing, inspections, the works a schedule anticipates — keeps the fabric and
                  the systems ahead of their failures. Reactive maintenance repairs what arrives
                  unannounced, and it is the more expensive of the two precisely because it was not
                  planned. A property with a maintenance history is a property whose future costs
                  can be estimated; one without is a property whose costs arrive as surprises. The
                  distinction between the two is, in practice, the difference between an ownership
                  budget and a hope.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            III — SERVICE CHARGES AND ESTATE COSTS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Service charges</Eyebrow>
              <h2 className={H2}>Service charges and estate costs</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Where a property sits within a managed structure — a leasehold flat, a managed
                  estate, a multi-let building — the communal cost of the structure is recovered
                  through a service charge or its equivalent. The charge funds the services the
                  structure provides: cleaning, common maintenance, lifts, plant, insurance of the
                  common parts and the reserves that stand behind future works. What can be
                  charged, how it is apportioned and how it is accounted for are set by the lease
                  or the estate documents, and the accounts, the current budget and the reserve
                  position are the records a careful owner reads.
                </p>
                <p>
                  Estate costs extend the same idea to wider arrangements: roads, grounds, shared
                  amenities and the management that runs them, charged on whatever basis the
                  documentation sets. The qualitative discipline is the same in every case — the
                  charge is an ownership cost like any other, and it belongs in the budget at its
                  documented level rather than at an assumed one. Where the charge funds major
                  works, the consultation rights and the notice periods that apply are a matter for
                  the tenure documents and the jurisdiction, and the property’s own history of
                  charges is the best available guide to its future ones.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IV — COMPLIANCE OBLIGATIONS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Compliance</Eyebrow>
              <h2 className={H2}>Compliance obligations</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Owning property in the United Kingdom carries obligations that attach to its use,
                  and they are a cost family in their own right: assessments to commission,
                  certificates to hold and renew, records to keep, and standards to meet where the
                  property is let. The standards move as policy moves, and the honest budget treats
                  compliance as a planned cost rather than an interruption.
                </p>
                <p>
                  One published deadline deserves quotation rather than paraphrase. The
                  government’s published EPC policy sets an October 2030 compliance deadline for
                  the higher private-rental standard, subject to exemptions and applicable
                  provisions. The figure is stated here as published; the provisions and exemptions
                  that bear on a specific property are matters for the published guidance and for
                  professional advice, and the work of meeting a standard of this kind — assessment
                  first, works where they are required — is planned against the deadline rather
                  than at it.
                </p>
              </div>
              <ul className="tnr mt-8 max-w-2xl space-y-3 text-[14px] leading-[1.9] text-[#5A5A5A]">
                <li className="flex gap-4">
                  <span className="mt-[0.85em] h-[1px] w-6 shrink-0 bg-[#C9A87C]" aria-hidden="true" />
                  <span>Source: GOV.UK</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            V — OWNERSHIP, STRUCTURE AND TAX
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Structure and tax</Eyebrow>
              <h2 className={H2}>Ownership, structure and tax</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  How a property is owned shapes what it costs to own. The transaction taxes of
                  acquisition arrive once, and they are always an input calculated for the specific
                  transaction: the regimes differ across England, Northern Ireland, Scotland and
                  Wales, and no rate is coded on this site — the official government calculator for
                  the relevant tax is the figure to budget, and the{' '}
                  <Link href="/united-kingdom/property-guides/stamp-duty" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    transaction tax
                  </Link>{' '}
                  guide explains the discipline.
                </p>
                <p>
                  The ongoing obligations vary with the ownership structure and the jurisdiction: an
                  individual, a company, a trust and an institutional holder each meet different
                  reporting and compliance expectations, and the differences are
                  jurisdiction-specific. This page does not describe them, because describing them
                  generally would mislead somebody specifically. Where a structure decision is being
                  made — what holds the asset, in which jurisdiction, under what arrangements —
                  professional tax and legal advice is taken before the decision, not after it.
                  Murivest Group Ltd provides commercial real estate services and does not provide
                  regulated financial advice; structuring questions belong with the professionals
                  who are regulated to answer them.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VI — THE INVESTOR’S COST BASE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Investors</Eyebrow>
              <h2 className={H2}>The investor’s cost base</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  For an investor, the ownership cost base decides the gap between the rent and the
                  income. Management is the first family: a residential letting carries the cost of
                  finding and keeping tenants, whether paid as fees or as time, whilst a commercial
                  lease carries the management of the lease itself — rent collection, compliance
                  with lease covenants, and the administration of works and insurance the lease
                  assigns. The two relationships are governed by different law, and their costs are
                  modelled separately rather than merged.
                </p>
                <p>
                  Compliance is the second family, and it lands on the owner’s budget: the
                  certificates and standards the jurisdiction requires of a let property, renewed
                  on the schedule the rules set. Voids are the third, and they are a cost in time
                  rather than a line in an account — during a vacancy the running costs, the
                  charges and the obligations continue, and the rent does not. The{' '}
                  <Link href="/united-kingdom/property-guides/rental-yields" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    rental yields
                  </Link>{' '}
                  page shows how these costs separate a gross estimate from a net one, and the{' '}
                  <Link href="/united-kingdom/buy/buy-to-let" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    buy-to-let
                  </Link>{' '}
                  pages carry the acquisition-side view for investors.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VII — WHICH JURISDICTION THE OBLIGATIONS FOLLOW
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Jurisdiction</Eyebrow>
              <h2 className={H2}>Which jurisdiction the obligations follow</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Ownership obligations differ across England, Wales, Scotland and Northern
                  Ireland. Each nation maintains its own standards for property condition and
                  letting, its own registration and licensing frameworks where they apply, its own
                  tenure law and its own transaction taxes. A statement about obligations is
                  therefore always a statement about somewhere: the obligations that bind an owner
                  are those of the property’s jurisdiction, and the pages of this site state the
                  jurisdiction wherever obligations are discussed.
                </p>
                <p>
                  The practical consequence for a budget is straightforward: the compliance and cost
                  position is confirmed per property, in its own jurisdiction, by professionals who
                  practise there. Where a holding spans more than one nation, the obligations are
                  tracked property by property, because a generalisation across borders is where
                  under-provisioning begins. Published government guidance is the reference point
                  for the standards themselves, and it is read at source rather than summarised
                  here.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VIII — RISKS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Risks</Eyebrow>
              <h2 className={H2}>Risks and considerations</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Under-provisioning is the first risk, and it is the quietest: a budget built from
                  best-case running costs holds until the first unplanned works arrive, and the gap
                  is funded either from reserve or from compromise. Deferred maintenance is the
                  second, and it compounds — works postponed cost more than the works themselves,
                  and the fabric, the value and the letting position of the property carry the
                  difference. The ownership budget that funds maintenance as a planned cost is the
                  antidote to both, and it is unglamorous in the way that good discipline usually
                  is.
                </p>
                <p>
                  Regulatory change is the third risk, and it is structural rather than occasional.
                  Standards for condition, letting and energy performance move as policy moves, and
                  an ownership model that absorbs change — with reserve, with records and with a
                  habit of reading published guidance — treats it as part of the cost base. The
                  honest disadvantage worth stating is that some compliance expenditure improves
                  the property and some merely satisfies the rules; both are obligatory where they
                  apply, and only the first adds value. The budget carries both without pretending
                  otherwise.
                </p>
              </div>
            </div>

            <div className="mt-16 max-w-3xl border-l-2 border-[#8B7355] bg-[#F8F7F4] p-8 lg:p-10">
              <p className={`${SEASONS} text-xl italic leading-[1.5] text-[#2C2C2C] md:text-2xl`}>
                Acquisition costs arrive once. Ownership costs arrive for as long as the property
                is held.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IX — FAQ (details/summary)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-4">
                <Eyebrow>Questions</Eyebrow>
                <h2 className={`${H2} mb-6`}>Questions about ownership costs</h2>
                <p className={BODY}>
                  Three of the questions the desk answers most often about the cost of holding
                  property are answered here. The{' '}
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
