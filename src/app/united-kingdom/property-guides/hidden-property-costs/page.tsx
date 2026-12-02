/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — UNITED KINGDOM · HIDDEN PROPERTY COSTS (guide)

   Restyled to align 1:1 with the delivered United Kingdom hub page: dark page
   hero, quiet manifesto, hairline and KVTable cost sections, details/summary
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
const PAGE_PATH = '/united-kingdom/property-guides/hidden-property-costs';
const PAGE_NAME = 'Hidden Property Costs';

export const metadata: Metadata = {
  title: 'Hidden Property Costs in the UK | Murivest United Kingdom',
  description: 'The costs beyond a UK purchase price — transaction taxes, legal fees, surveys, service charges and compliance — described openly so budgets can be set first.',
  alternates: { canonical: `${SITE_URL}${PAGE_PATH}` },
  openGraph: {
    title: 'Hidden Property Costs in the UK | Murivest United Kingdom',
    description: 'The costs beyond a UK purchase price — transaction taxes, legal fees, surveys, service charges and compliance — described openly so budgets can be set first.',
    url: `${SITE_URL}${PAGE_PATH}`,
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hidden Property Costs in the UK | Murivest United Kingdom',
    description: 'The costs beyond a UK purchase price — transaction taxes, legal fees, surveys, service charges and compliance — described openly so budgets can be set first.',
  },
};

const FAQ_ITEMS = [
  {
    q: 'Which costs arrive before completion?',
    a: 'At acquisition: the transaction tax of the jurisdiction, the legal fees, the survey and search fees, and the lender fees where borrowing is involved. All of them are spent before the property is owned, and most of them are spent before certainty exists. They belong in the budget at the outset — the official government calculators for the tax, and written quotes for the fees.',
  },
  {
    q: 'How much should be added on top of the price?',
    a: 'No percentage is published here, because a rule of thumb that fits one property misfits the next. The budget is assembled from the property itself: quotes for the professional fees, the official government calculators for the transaction tax, the service charge accounts and maintenance history for the holding costs, and a contingency sized against the condition the survey finds. That document is the honest answer, and it is property-specific by construction.',
  },
  {
    q: 'Do these costs differ across the four nations?',
    a: 'They do. Transaction taxes differ across England, Northern Ireland, Scotland and Wales; leasehold and service charge regimes differ, with Scotland and Northern Ireland operating their own systems; and compliance obligations follow the jurisdiction of the property. The costs that bind an owner are those of the property’s jurisdiction, confirmed during transaction work rather than assumed on a page.',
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

const ACQUISITION_COSTS: { k: string; v: string }[] = [
  {
    k: 'Transaction taxes',
    v: 'Every acquisition carries the transaction tax of the jurisdiction the property sits in, and it is always an input to the budget rather than a footnote. The regimes differ across England, Northern Ireland, Scotland and Wales and the rules change, so no rate is coded here: the official government calculator for the relevant tax, applied to the specific price and buyer profile, is the figure to budget.',
  },
  {
    k: 'Legal fees',
    v: 'The solicitor or licensed conveyancer is paid for the diligence, the contract work and the completion mechanics. The fee varies with the complexity of the title and the tenure, and it is quoted before instruction.',
  },
  {
    k: 'Surveys and searches',
    v: 'Condition is surveyed, and the searches raise what the title and the locality hold. These fees buy findings, and findings are sometimes unwelcome; that is the service working.',
  },
  {
    k: 'Lender fees',
    v: 'Where borrowing is involved, the lender charges for arrangement and valuation, and the borrowing itself carries a cost over its term. The lender’s own documentation sets out what applies to a specific facility.',
  },
  {
    k: 'Moving and fit-out',
    v: 'Removals, insurance from the contractual date, and the works a property needs before it serves its purpose. For a commercial occupier, the fit-out is often the largest single item in this family.',
  },
];

const RELATED: { tag: string; title: string; desc: string; href: string }[] = [
  {
    tag: 'Guide',
    title: 'The buying process',
    desc: 'The stages of a purchase, from enquiry and qualification to completion.',
    href: '/united-kingdom/property-guides/buying-process',
  },
  {
    tag: 'Guide',
    title: 'Property ownership costs',
    desc: 'The recurring and event-driven costs of holding the property once acquired.',
    href: '/united-kingdom/property-guides/property-ownership-costs',
  },
  {
    tag: 'Guide',
    title: 'Stamp duty',
    desc: 'Transaction tax as a budget input, with a pointer to the official calculators.',
    href: '/united-kingdom/property-guides/stamp-duty',
  },
  {
    tag: 'Guide',
    title: 'Leasehold vs freehold',
    desc: 'The tenure forms behind the service charge and the ground rent.',
    href: '/united-kingdom/property-guides/leasehold-vs-freehold',
  },
  {
    tag: 'Guide',
    title: 'Rental yields',
    desc: 'Gross and net yield, with every assumption visible and nothing promised.',
    href: '/united-kingdom/property-guides/rental-yields',
  },
  {
    tag: 'Engagement',
    title: 'Contact the United Kingdom desk',
    desc: 'The desk receives enquiries, requirements and questions directly.',
    href: '/united-kingdom/contact',
  },
];

export default function HiddenPropertyCostsGuidePage() {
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
              <span className="text-white/80">Hidden property costs</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Property guides</Eyebrow>
              <h1 className={H1}>Hidden Property Costs</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Hidden property costs are the costs that sit beyond the purchase price of a UK
                transaction and decide whether it works: the transaction taxes, professional fees
                and lender charges due at acquisition, and the service charges, insurance,
                maintenance and compliance obligations that continue for as long as the property
                is held. They are hidden not because anyone conceals them but because a budget
                built around the price alone leaves them nowhere to sit.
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
            I — WHAT HIDDEN PROPERTY COSTS ARE (manifesto)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>The subject</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>
              What hidden property costs are
            </h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  This page names the categories, describes each qualitatively and points the
                  transaction-specific figures to the official government calculators that
                  confirm them.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  The mechanism by which costs become hidden is under-budgeting, not concealment.
                  A buyer computes what the purchase itself requires — deposit, price, borrowing —
                  and treats everything else as detail. The detail is where the transaction
                  actually lives: the legal work, the survey, the searches, the transaction tax of
                  the jurisdiction, the costs of moving or fitting out, and, from the day of
                  completion, the recurring costs of holding. None of these is optional, and none
                  is included in the price.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  The costs divide into three families, and the division organises this page.
                  Costs at acquisition are one-off and arrive before or at completion. Costs of
                  holding are recurring and continue for as long as the property is owned.
                  Event-driven costs — major works under a lease, compliance upgrades, exceptional
                  repairs — arrive when they arrive, and a contingency is the only honest answer
                  to them. Each family is budgeted differently, and the budgets belong together in
                  one document rather than in three surprises.
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {[
                    {
                      title: 'Costs at acquisition',
                      desc: 'One-off; they arrive before or at completion.',
                    },
                    {
                      title: 'Costs of holding',
                      desc: 'Recurring; they continue for as long as the property is owned.',
                    },
                    {
                      title: 'Event-driven costs',
                      desc: 'Major works under a lease, compliance upgrades, exceptional repairs — a contingency is the only honest answer.',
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
            II — THE COSTS AT ACQUISITION
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>At acquisition</Eyebrow>
              <h2 className={H2}>The costs at acquisition</h2>
              <div className={`${BODY} mt-6`}>
                <p>
                  Five families of cost arrive with the acquisition itself, and all five are spent
                  before the property has paid for anything.
                </p>
              </div>
            </div>

            <KVTable className="mt-14" rows={ACQUISITION_COSTS} />

            <div className={`${BODY} mt-14 max-w-2xl`}>
              <p>
                Every item in this family stays qualitative until it is quoted: fees are quoted by
                professionals, taxes are calculated by the official calculators, and lender costs
                are set out by the lender. The honest budget quotes rather than guesses, and it
                quotes before the offer rather than after it.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            III — THE COSTS OF HOLDING
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Of holding</Eyebrow>
              <h2 className={H2}>The costs of holding</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  From completion onwards, ownership has a monthly rhythm. Service charges apply
                  where the property sits within a managed structure — a leasehold flat, an estate,
                  a multi-let building — and they pay for the communal services and maintenance
                  that structure provides. Insurance continues, and the policy must match the
                  obligations the tenure or the business actually carries. Maintenance and repairs
                  arrive on their own schedule, planned and reactive, and they arrive whether or
                  not the budget has a line for them.
                </p>
                <p>
                  Where a property is let or managed on the owner’s behalf, management fees join
                  the rhythm, and compliance obligations — certificates, standards, records — add
                  work that is either paid for or done personally. The recurring total is what
                  separates a price from an ownership: two properties at the same price can carry
                  materially different holding costs, and the difference is visible in the accounts
                  of the property itself, which is where a careful budget starts. The{' '}
                  <Link href="/united-kingdom/property-guides/property-ownership-costs" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    property ownership costs
                  </Link>{' '}
                  page sets the recurring categories out in full.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IV — LEASEHOLD CHARGES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Leasehold</Eyebrow>
              <h2 className={H2}>Leasehold charges, where tenure creates them</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Where the tenure is leasehold — this paragraph addresses the England and Wales
                  regime — three charge families travel with the property. Ground rent is paid
                  where the lease provides for it, on the terms the lease sets. The service charge
                  funds the communal services and maintenance of the building, in the proportions
                  the lease allocates between the flats. Major works — roof, structure,
                  significant refurbishment — arrive as event-driven costs, and the regime provides
                  for leaseholders to be consulted before the charge lands, with the accounts and
                  the consultation record as the documents to read.
                </p>
                <p>
                  The jurisdiction rule matters here as it does everywhere on this site: the
                  leasehold regime of England and Wales differs materially from the Scottish
                  tenure system, and Northern Ireland operates its own registration framework and
                  leasehold practice. What a lease can charge, what consultation is required and
                  how charges are challenged are jurisdiction-specific questions. The lease is the
                  primary document, the accounts are the secondary one, and both are read before
                  the offer rather than after completion — the{' '}
                  <Link href="/united-kingdom/property-guides/leasehold-vs-freehold" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    leasehold vs freehold
                  </Link>{' '}
                  guide explains the tenure itself.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            V — THE INVESTOR LENS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Investors</Eyebrow>
              <h2 className={H2}>The investor lens</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  For an investor, the cost page is the yield page in disguise. Voids are the first
                  cost: periods without income in which the holding costs continue unreimbursed.
                  Letting and management costs are the second — the fees of finding and keeping a
                  tenant, or the cost of the time it takes personally. Compliance is the third:
                  the standards a let property must meet are obligations with costs attached, and
                  they move as policy moves. A residential letting and a commercial leasing are
                  different relationships under different law, and their cost structures differ
                  with them.
                </p>
                <p>
                  The discipline that ties the lens together is the separation of estimates from
                  commitments. A projected rent is an estimate until a tenancy or a lease makes it
                  contracted, and the net position — rent received less every cost of holding it —
                  is the figure the decision actually turns on. The{' '}
                  <Link href="/united-kingdom/property-guides/rental-yields" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    rental yields
                  </Link>{' '}
                  page provides a calculator that shows gross and net separately and keeps every
                  assumption visible.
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
                  The cost of under-budgeting is not cosmetic. A buyer who stretches to the price
                  leaves nothing for the findings, the works and the charges that follow, and the
                  property is held precariously from the first month: maintenance deferred becomes
                  deterioration, and deterioration costs more than the maintenance would have.
                  The transaction that overpays for the property by underpaying for the process is
                  the one that fails quietly later — the aspiration behind every purchase, whether
                  family security or income, is fragile when the budget beneath it is thin.
                </p>
                <p>
                  Contingency discipline is the antidote, and it is unglamorous. A written
                  contingency — held for the property, sized against its own age, tenure and
                  condition rather than against a rule of thumb — turns event-driven costs from
                  crises into entries. The honest disadvantage is that the contingency may never
                  be spent; that is the cost of owning carefully, and it is a better outcome than
                  its alternative by any measure that matters.
                </p>
              </div>
            </div>

            <div className="mt-16 max-w-3xl border-l-2 border-[#8B7355] bg-[#F8F7F4] p-8 lg:p-10">
              <p className={`${SEASONS} text-xl italic leading-[1.5] text-[#2C2C2C] md:text-2xl`}>
                A budget built around the price alone leaves every other cost nowhere to sit.
              </p>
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
                <h2 className={`${H2} mb-6`}>Questions about costs</h2>
                <p className={BODY}>
                  Three of the questions the desk answers most often about costs are answered
                  here. The{' '}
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
