/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — UNITED KINGDOM · STAMP DUTY AND TRANSACTION TAXES (guide)

   Restyled to align 1:1 with the delivered United Kingdom hub page: dark page
   hero, quiet manifesto, hairline and KVTable sections, details/summary FAQ,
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
const PAGE_PATH = '/united-kingdom/property-guides/stamp-duty';
const PAGE_NAME = 'Stamp Duty and Transaction Taxes';

export const metadata: Metadata = {
  title: 'Stamp Duty and Property Transaction Taxes | Murivest United Kingdom',
  description: 'The three UK property transaction tax regimes and where each applies, what drives a liability, and why rates and thresholds belong to the official calculators.',
  alternates: { canonical: `${SITE_URL}${PAGE_PATH}` },
  openGraph: {
    title: 'Stamp Duty and Property Transaction Taxes | Murivest United Kingdom',
    description: 'The three UK property transaction tax regimes and where each applies, what drives a liability, and why rates and thresholds belong to the official calculators.',
    url: `${SITE_URL}${PAGE_PATH}`,
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Stamp Duty and Property Transaction Taxes | Murivest United Kingdom',
    description: 'The three UK property transaction tax regimes and where each applies, what drives a liability, and why rates and thresholds belong to the official calculators.',
  },
};

const FAQS = [
  {
    q: 'Is stamp duty a single tax across the United Kingdom?',
    a: 'No. England and Northern Ireland apply Stamp Duty Land Tax (SDLT); Scotland applies Land and Buildings Transaction Tax (LBTT); Wales applies Land Transaction Tax (LTT). The colloquial name covers a family of taxes that differ by nation, and the regime that governs a purchase is the one of the jurisdiction in which the property sits.',
  },
  {
    q: 'Why are rates and thresholds not published on this page?',
    a: 'Because they change, and because the profile of reliefs is individual to the buyer and the transaction. A table copied into a guide ages quickly and invites the wrong answer to be budgeted. The official calculators on GOV.UK and on the Scottish and Welsh government sites compute the position from the current rules, and a solicitor confirms the liability for the specific purchase.',
  },
  {
    q: 'How does the surcharge for non-UK residents work?',
    a: 'England and Northern Ireland apply a 2% SDLT surcharge for qualifying purchases by non-UK residents. Qualification turns on individual circumstances — residence, and the documentation that evidences it — and is confirmed during conveyancing rather than assumed. Scotland and Wales apply their own residency rules to their own taxes, and the position in each regime is confirmed for the specific purchase.',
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

const LIABILITY_DRIVERS: { k: string; v: string }[] = [
  {
    k: 'The price',
    v: 'The consideration paid for the property, from which the tax is computed in bands.',
  },
  {
    k: 'The use',
    v: 'Residential and non-residential property are treated differently in every regime, and mixed use raises its own questions.',
  },
  {
    k: 'Residency status',
    v: 'Where the buyer lives, and how the regime evidences it.',
  },
  {
    k: 'Additional-property status',
    v: 'Whether the purchase adds to property the buyer already owns, which several regimes treat separately.',
  },
  {
    k: 'Ownership structure',
    v: 'Who or what is buying — an individual, a company, a trust or a collective vehicle — and what follows from that.',
  },
];

const RELATED: { tag: string; title: string; desc: string; href: string }[] = [
  {
    tag: 'Guide',
    title: 'The buying process guide',
    desc: 'The sequence from enquiry and qualification to exchange and completion.',
    href: '/united-kingdom/property-guides/buying-process',
  },
  {
    tag: 'Guide',
    title: 'Hidden property costs',
    desc: 'Legal fees, surveys and the running costs that accompany a purchase.',
    href: '/united-kingdom/property-guides/hidden-property-costs',
  },
  {
    tag: 'Guide',
    title: 'UK property mortgage guide',
    desc: 'Lender assessment, deposits and an indicative repayment calculator.',
    href: '/united-kingdom/property-guides/mortgage-guide',
  },
  {
    tag: 'Guide',
    title: 'Buying property in the UK from abroad',
    desc: 'The route for buyers coming to the United Kingdom from overseas.',
    href: '/united-kingdom/international-buyers/buying-property-in-the-uk',
  },
  {
    tag: 'Guide',
    title: 'Leasehold versus freehold',
    desc: 'What each tenure gives an owner, and what it obliges.',
    href: '/united-kingdom/property-guides/leasehold-vs-freehold',
  },
  {
    tag: 'Engagement',
    title: 'Contact the United Kingdom desk',
    desc: 'State a requirement and the desk will respond with the next step.',
    href: '/united-kingdom/contact',
  },
];

export default function StampDutyPage() {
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
              <span className="text-white/80">Stamp duty</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Property guides — Transaction taxes</Eyebrow>
              <h1 className={H1}>Stamp duty and property transaction taxes</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                A property transaction tax is a tax charged on the purchase of property, collected
                as part of the transaction itself and calculated from the consideration paid. In
                the United Kingdom the colloquial name — stamp duty — is inherited from the
                stamping of documents and now covers a family of taxes that differ by nation.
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
            I — WHAT A PROPERTY TRANSACTION TAX IS (manifesto)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>The concept</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>
              What a property transaction tax is
            </h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  This guide sets out the regimes, explains why no rates are published here, and
                  points every reader to the official calculators that compute the current
                  position.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  A transaction tax on property is levied when property changes hands. It is
                  calculated from the price paid — the consideration — together with the
                  characteristics of the buyer and of the purchase, and it is collected within the
                  conveyancing process rather than billed afterwards. The buyer pays it; the
                  solicitor or conveyancer who acts on the purchase accounts for it as part of
                  completion. It arrives at the same moment as the legal fees and the balance of
                  the price, which is why it belongs in the budget from the first enquiry, not at
                  the end.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  The name most buyers use for it is stamp duty. The name is a relic of the
                  stamping of documents and is now shorthand for a family of taxes that are not one
                  tax at all: three separate regimes, three sets of rules and three official
                  calculators. Using one name for all three is convenient in conversation and
                  hazardous in budgeting, because the tax that governs a purchase is determined by
                  where the property sits — not by the name the buyer uses.
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {[
                    {
                      title: 'England and Northern Ireland',
                      desc: 'Stamp Duty Land Tax (SDLT).',
                    },
                    {
                      title: 'Scotland',
                      desc: 'Land and Buildings Transaction Tax (LBTT).',
                    },
                    {
                      title: 'Wales',
                      desc: 'Land Transaction Tax (LTT).',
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
            II — THE THREE REGIMES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>The three regimes</Eyebrow>
              <h2 className={H2}>The three regimes and where each applies</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  The regimes are set by nation. England and Northern Ireland apply Stamp Duty Land
                  Tax (SDLT); Scotland applies Land and Buildings Transaction Tax (LBTT); Wales
                  applies Land Transaction Tax (LTT). A purchase in Edinburgh is taxed under the
                  Scottish regime, a purchase in Cardiff under the Welsh one, and a purchase in
                  Birmingham or Belfast under SDLT — whatever the buyer’s home nation or the
                  seller’s location. The jurisdiction of the property, and only that, determines
                  the regime.
                </p>
              </div>
              <ul className="tnr mt-8 max-w-2xl space-y-3 text-[14px] leading-[1.9] text-[#5A5A5A]">
                <li className="flex gap-4">
                  <span className="mt-[0.85em] h-[1px] w-6 shrink-0 bg-[#C9A87C]" aria-hidden="true" />
                  <span>Source: GOV.UK.</span>
                </li>
              </ul>
              <div className={`${BODY} mt-6`}>
                <p>
                  The three regimes share a shape — tax charged in bands from the price, with
                  different treatment for different uses of the property and different buyer
                  circumstances — and they differ in everything that matters to a calculation: the
                  bands, the thresholds, the reliefs and the residency rules. That shared shape is
                  why this guide can explain the questions without publishing any numbers, and why
                  the numbers themselves belong to the official calculators of each regime. The
                  sections that follow take the shared shape apart, question by question.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            III — NO PUBLISHED RATES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>No published rates</Eyebrow>
              <h2 className={H2}>Why rates and thresholds are not published here</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  No rates, bands, thresholds or relief figures are published on this page, and none
                  are coded into any calculator on this site. The reasons are practical. Bands and
                  thresholds move, sometimes more than once in a year; reliefs depend on the buyer’s
                  circumstances and the property’s use; and a table copied into a guide ages faster
                  than any other sentence in it. A buyer who budgets from a stale table has bought
                  the wrong answer and usually discovers it at completion.
                </p>
                <p>
                  The correct instruments are official. GOV.UK publishes the calculator for SDLT in
                  England and Northern Ireland, and the Scottish and Welsh governments publish the
                  calculators for LBTT and LTT respectively. Each computes the position from the
                  current rules for the circumstances entered, and each is the source a solicitor
                  will reconcile the completion statement against. This guide explains what the
                  calculators will ask; the calculators answer.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IV — WHAT DRIVES A LIABILITY
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>What drives liability</Eyebrow>
              <h2 className={H2}>What drives a transaction tax liability</h2>
              <div className={`${BODY} mt-6`}>
                <p>
                  Within any regime, the same questions drive the liability, and none of them can be
                  answered from the price alone. The drivers are worth naming because they are the
                  questions the official calculators will ask:
                </p>
              </div>
            </div>

            <KVTable className="mt-14" rows={LIABILITY_DRIVERS} />

            <div className={`${BODY} mt-14 max-w-2xl`}>
              <p>
                Each driver interacts with the others, and the interactions are where budgets go
                wrong: a second property bought through a company by a buyer who lives abroad is a
                different calculation from a first home bought by a resident, even at the same
                price. The honest sequence is to answer the questions for the specific purchase and
                let the official calculator of the correct regime compute the result. Where an
                answer is not obvious, a solicitor or tax adviser practising in the property’s
                jurisdiction determines it before contracts are exchanged.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            V — NON-UK RESIDENTS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Non-UK residents</Eyebrow>
              <h2 className={H2}>Non-UK residents</h2>
              <div className={`${BODY} mt-6`}>
                <p>
                  Residency is one of the drivers above, and it is the one that most often surprises
                  buyers arriving from abroad. England and Northern Ireland apply a 2% SDLT
                  surcharge for qualifying purchases by non-UK residents. The surcharge sits on top
                  of the tax the purchase otherwise attracts, and whether it applies is a question
                  of qualification — of the buyer’s circumstances and of the documentation that
                  evidences them — rather than of the property itself.
                </p>
              </div>
              <ul className="tnr mt-8 max-w-2xl space-y-3 text-[14px] leading-[1.9] text-[#5A5A5A]">
                <li className="flex gap-4">
                  <span className="mt-[0.85em] h-[1px] w-6 shrink-0 bg-[#C9A87C]" aria-hidden="true" />
                  <span>Source: GOV.UK.</span>
                </li>
              </ul>
              <div className={`${BODY} mt-6`}>
                <p>
                  The documentation is worth expecting in advance. Questions about where the buyer
                  lives and works, how time is spent in the United Kingdom and elsewhere, prior
                  property history and the structure through which the purchase is made are
                  ordinary parts of conveyancing where residency is in question, and the answers are
                  evidenced rather than asserted. Buyers assembling a purchase from abroad should
                  expect their solicitor to ask for that evidence early, because the completion
                  statement depends on it. The{' '}
                  <Link href="/united-kingdom/international-buyers/buying-property-in-the-uk" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    international buyers guide
                  </Link>{' '}
                  walks through the wider route for purchasers coming to the United Kingdom.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VI — CORPORATE AND COLLECTIVE OWNERSHIP
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Ownership structures</Eyebrow>
              <h2 className={H2}>Corporate and collective ownership</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Where a property is bought through a company, a trust or a collective vehicle, the
                  transaction is taxed under rules that attach to the structure as well as to the
                  property. Structures change what reliefs may be available, what obligations the
                  regime requires and how the tax is computed, and collective arrangements carry
                  their own treatment in each regime. None of this is published as figures here, for
                  the same reason as everywhere else on this page: the rules move, and the profile
                  is individual.
                </p>
                <p>
                  The practical position is that structure questions are specialist questions. A
                  solicitor or tax adviser who works with the relevant regime confirms the treatment
                  of a specific structure before the purchase proceeds, and the cost of that
                  confirmation is small against the cost of discovering the treatment at completion.
                  Murivest Group Ltd does not provide tax advice, and nothing on this page is tax
                  advice; the guide exists to name the questions and to route them to the people and
                  instruments that answer them.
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
                  Three exposures recur in transaction tax. The first is the budgeting surprise: the
                  tax falls due at completion, alongside legal fees and the balance of the price,
                  and a buyer who has not provided for it as a liquid sum discovers the shortfall at
                  the worst moment. The second is the relief assumed but not met: a buyer who
                  budgets for a relief that their circumstances do not, on inspection, qualify for
                  pays the difference. The third is jurisdiction misapplication: budgeting the wrong
                  nation’s regime for a property — a common error where buyers assume one United
                  Kingdom tax — produces a number that is simply wrong.
                </p>
                <p>
                  The disciplines are the same for all three: answer the drivers for the specific
                  purchase, run the official calculator of the correct regime, and have a solicitor
                  confirm the figure before exchange. Transaction tax is not an area where an
                  estimate carried to completion is harmless; it is one of the fixed costs a
                  purchase turns on, and it is confirmable well before the commitment is made. The{' '}
                  <Link href="/united-kingdom/property-guides/buying-process" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    buying process guide
                  </Link>{' '}
                  shows where the confirmation sits in the sequence.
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
                  The three questions most often asked of this guide, answered briefly; the sections
                  above carry the detail.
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
                The tax that governs a purchase is the tax of the jurisdiction in which the
                property sits.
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
