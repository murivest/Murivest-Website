import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/invest/investment-analysis';
const PAGE_NAME = 'Investment Analysis';

export const metadata: Metadata = {
  title: 'Investment Analysis | Murivest United Kingdom',
  description: 'How Murivest Group Ltd frames investment analysis for acquisitions: the income, asset, location and exit readings, assumptions and limitations stated.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/invest/investment-analysis' },
  openGraph: {
    title: 'Investment Analysis | Murivest United Kingdom',
    description: 'How Murivest Group Ltd frames investment analysis for acquisitions: the income, asset, location and exit readings, assumptions and limitations stated.',
    url: 'https://murivest.com/united-kingdom/invest/investment-analysis',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Investment Analysis | Murivest United Kingdom',
    description: 'How Murivest Group Ltd frames investment analysis for acquisitions: the income, asset, location and exit readings, assumptions and limitations stated.',
  },
};

const FAQS = [
  {
    q: 'What does an acquisition analysis answer?',
    a: 'It answers the questions a commitment should rest on: what income the asset produces today under its existing tenancies, what it could produce when those tenancies end, what it costs to hold, what could end or erode the income, how the location’s demand and supply behave, and what the exit would look like. The readings are kept separate so that a weakness in one is not hidden by strength in another.',
  },
  {
    q: 'How are contracted and estimated income kept apart?',
    a: 'Contracted income is documentary — the rent existing tenancies oblige — and it is verified against the documents themselves. Estimated income is an opinion of what the asset could achieve once let, built from comparable evidence and stated with its assumptions. The two are never presented as one figure, and a decision is underwritten on the evidence, with the gap between estimate and contracted income treated as a risk to be priced.',
  },
  {
    q: 'Is the analysis a valuation?',
    a: 'No. Views on price and yield expressed in a Murivest Group Ltd analysis are views — documented, dated and open to revision — and are not formal valuations. Where a client requires a formal valuation, it is obtained separately and explicitly stated with its basis, purpose and limitations. Every figure presented carries its assumptions alongside it, and nothing in the analysis is a forecast or a promise of performance.',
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
      { '@type': 'ListItem', position: 3, name: 'Invest', item: `${SITE_URL}/united-kingdom/invest` },
      { '@type': 'ListItem', position: 4, name: PAGE_NAME, item: `${SITE_URL}${PAGE_PATH}` },
    ] },
    { '@type': 'FAQPage', mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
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
    title: 'Separate readings',
    desc: 'The readings are kept separate because they answer different questions and fail in different ways.',
  },
  {
    title: 'Stated assumptions',
    desc: 'What distinguishes an analysis from an opinion is that its assumptions are stated and can be tested.',
  },
  {
    title: 'Not a valuation',
    desc: 'A view on price and yield expressed in the course of an engagement is not a formal valuation and is not presented as one.',
  },
];

const INCOME_ROWS = [
  { k: 'Contracted income', v: 'The rent existing tenancies oblige. Documentary, dated and verified against the agreements.' },
  { k: 'Estimated income', v: 'An opinion of achievable rent from comparable evidence, stated with its assumptions. Never presented as contracted.' },
  { k: 'Covenant', v: 'The standing, stake and record of the party that owes the rent, read on evidence with any lease supports.' },
  { k: 'Term', v: 'How long the contracted income runs before the lease ends or is renewed.' },
  { k: 'Rent reviews', v: 'When and how the rent resets during the term, under the review clause.' },
  { k: 'Break rights', v: 'The points at which either party may end the lease early, and the notice each requires.' },
  { k: 'Service charge', v: 'How the building’s running costs are apportioned and recovered, and the trajectory those costs are following.' },
];

const RELATED: { title: string; desc: string; href: string }[] = [
  {
    title: 'Invest',
    desc: 'The invest hub: how Murivest Group Ltd works with investors across the United Kingdom.',
    href: '/united-kingdom/invest',
  },
  {
    title: 'Investment strategy',
    desc: 'Objectives, allocation and holding discipline ahead of any single acquisition.',
    href: '/united-kingdom/invest/strategy',
  },
  {
    title: 'Commercial property investment',
    desc: 'The class-level application of the method to commercial income assets.',
    href: '/united-kingdom/invest/commercial-property',
  },
  {
    title: 'Buy-to-let investment',
    desc: 'The method applied to residential income assets, with the same disciplines.',
    href: '/united-kingdom/invest/buy-to-let',
  },
  {
    title: 'Rental yield guide',
    desc: 'Work gross and net yields on your own inputs, with every assumption shown.',
    href: '/united-kingdom/property-guides/rental-yields',
  },
  {
    title: 'Market outlook',
    desc: 'The sourced, dated evidence view of the markets an analysis draws upon.',
    href: '/united-kingdom/market-outlook',
  },
  {
    title: 'Contact',
    desc: 'The desk route for requirements, enquiries and engagement.',
    href: '/united-kingdom/contact',
  },
];

export default function InvestmentAnalysisPage() {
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
              <span className="text-white/80">Investment analysis</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>Invest — method</Eyebrow>
              <h1 className={H1}>Investment analysis</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Investment analysis is the discipline of reading an asset before committing to it: the income it produces, the fabric that stands behind it, the location that sustains it and the exit that realises it. This page sets out how Murivest Group Ltd frames that analysis for acquisitions in the United Kingdom — the readings, the assumptions and the limitations stated alongside every view.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link href="/united-kingdom/acquisition-mandate" className={BTN_ON_DARK}>
                  Discuss an acquisition mandate
                </Link>
                <Link href="/united-kingdom/invest/strategy" className={BTN_GHOST_DARK}>
                  Investment strategy
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            SCOPE (manifesto)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Scope</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>
              A view of price and yield is a view — documented, dated and open to
              revision. It is <em className="italic text-[#C9A87C]">not a valuation</em>.
            </h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#F8F7F4] md:text-2xl`}>
                  What analysis covers
                </h3>
                <p className="tnr mt-6 text-[14px] leading-[1.95] text-white/75">
                  An acquisition analysis answers the questions a commitment should rest on. What income does the asset produce today, and under what documents. What could it produce when the current tenancies end, and on what evidence. What will it cost to hold, in charges, works, management and compliance. What could end or erode the income — an expiry, a default, a market moving against the asset. What does the exit look like, to whom, and on what timing. And what would have to be true, at the price asked, for the arithmetic to hold.
                </p>
                <p className="tnr mt-6 text-[14px] leading-[1.95] text-white/75">
                  The readings are kept separate because they answer different questions and fail in different ways. The income reading tests the documents; the asset reading tests the building; the location reading tests the demand; and the exit reading tests the market that will exist when the client sells. A blended summary — one figure that stands for all four — hides the weakness that matters, and a weakness hidden at acquisition compounds across the hold.
                </p>
                <p className="tnr mt-6 text-[14px] leading-[1.95] text-white/75">
                  What distinguishes an analysis from an opinion is that its assumptions are stated and can be tested. The output is not a certificate of quality; it is a documented view, with its sources visible and its limitations explicit, that a client can interrogate, challenge and update as evidence arrives.
                </p>
                <p className="tnr mt-6 text-[14px] leading-[1.95] text-white/75">
                  The readings have an order, and it is the order of dependence. The location reading frames the demand the asset can reach; the income reading tests what that demand will pay for, under the documents that govern it; the asset reading tests what stands behind the income; and the exit reading tests the market that will price the whole. An analysis that begins with the price has skipped every reading that determines it.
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
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            THE INCOME READING
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Income</Eyebrow>
              <h2 className={H2}>The income reading</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  The income reading begins with the distinction that governs the rest. Contracted income is the rent existing tenancies oblige — documentary, dated and verifiable against the agreements themselves. Estimated income is an opinion of what the asset could achieve once let or re-let, built from comparable evidence and stated with its assumptions. The two are never blended into one figure, because they carry different evidential weight: the first is an obligation, the second a hypothesis, and the gap between them is priced rather than assumed away.
                </p>
                <p>
                  Behind the rent stands the covenant: the strength of the party that owes it. Covenant is read through the occupier’s financial standing, its stake in the premises and its record of performance — assessed on evidence gathered in diligence rather than on the prominence of a name — and it is read alongside any supports the lease provides, such as a rent deposit or a third-party surety.
                </p>
                <p>
                  Lease structure completes the reading, because the lease decides how the income behaves over time: the term, and therefore how long the contracted income runs; the review pattern, and therefore when and how the rent resets; and the break rights, and therefore when either party can end the arrangement early. A schedule of these events is built for every asset, and the concentration of expiries and breaks into a single date is treated as a risk in its own right.
                </p>
              </div>
            </div>

            <KVTable className="mt-14" rows={INCOME_ROWS} />
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            THE ASSET READING
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Asset</Eyebrow>
              <h2 className={H2}>The asset reading</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Specification is read against the occupiers the asset must hold or attract, not against a general standard. Floor plates, services, access, division and amenity are compared with what the demand in the district currently requires, and the question the reading answers is direct: for the use in view, is this building still the building a tenant chooses, and if not, what would change the answer.
                </p>
                <p>
                  Obsolescence is the quiet counterpart of specification. Buildings age physically, and they also age against regulation, technology and the expectations of the occupiers who must occupy them; a building can be structurally sound and functionally dated at the same time. The reading prices the works that keep the asset lettable — planned, reactive and regulatory — and treats a specification maintained only by deferral as a liability rather than a saving.
                </p>
                <p>
                  Capital expenditure is stated separately from income, because a figure that blends the two flatters the asset. Condition is verified by inspection and survey rather than by particulars; plant and components carry lives of their own; and the works between lettings are scheduled and costed rather than discovered. An asset whose income is quoted without its expenditure alongside it has not yet been read.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            THE LOCATION READING
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Location</Eyebrow>
              <h2 className={H2}>The location reading</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Occupier demand is the first question of the location reading: who rents or buys space in this place, whether that base is broadening or thinning, and how the asset’s specific use sits within it. A strong city with a weak street is still a weak street, so the evidence is gathered at the scale the asset actually competes — the district, the corridor, the immediately comparable stock — rather than at the scale of a headline.
                </p>
                <p>
                  Supply is read alongside demand, because the two set the balance the asset will live within: what has been built and recently let, what is under construction or consented, and what the pipeline adds to the stock the asset must compete against at re-letting and at sale. Access completes the reading — the journey the demand actually makes to reach the place, and the connections that widen or narrow the catchment.
                </p>
                <p>
                  The place readings travel with the asset-class readings rather than replacing them: the{' '}
                  <Link href="/united-kingdom/sectors" className={LINK_LIGHT}>sectors pages</Link>{' '}
                  carry the building types and their markets, the{' '}
                  <Link href="/united-kingdom/locations" className={LINK_LIGHT}>locations pages</Link>{' '}
                  carry the cities and districts, and the{' '}
                  <Link href="/united-kingdom/market-outlook" className={LINK_LIGHT}>market outlook</Link>{' '}
                  carries the sourced, dated evidence for direction and level. An analysis cites what those sources state and labels what remains a view.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            THE EXIT READING
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Exit</Eyebrow>
              <h2 className={H2}>The exit reading</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  An exit is planned before an entry, because the buyers of the future read the same documents the analysis reads today: the unexpired terms, the covenant, the review pattern, the works completed and the place’s demand. Liquidity varies by lot size, sector and format, and the analysis treats exit liquidity as a criterion of the acquisition rather than an afterthought of the disposal.
                </p>
                <p>
                  The buyer profile at exit is stated specifically. A large single-let asset answers to a different market from a multi-let estate, a management-heavy holding, or a lot whose next owner must be an occupier; and each profile has its own depth, its own cycle and its own evidence. Naming the profile at entry sets the test the asset must keep meeting across the hold.
                </p>
                <p>
                  Timing is read with the same honesty: expiries and breaks fall when they fall, works run to their programmes, and direct property transacts over months rather than days. Where a hold is financed, the exit is also a refinancing date, and the analysis tests the asset against that date rather than leaving the meeting of the two to chance.
                </p>
                <p>
                  The documentation of the exit is part of the entry analysis: what a buyer at exit will need to see, how long assembling it takes, and which conclusions in the current analysis will be re-tested at that point. An asset whose papers are in order sells on its evidence; an asset whose papers are assembled after a decision to sell sells on its price.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            RISKS AND CONSIDERATIONS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Risks</Eyebrow>
              <h2 className={H2}>Risks and considerations</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  An analysis is arithmetic performed on assumptions, and its first risk is therefore itself: where an assumption is wrong, the model is precisely wrong, and precision can lend a false confidence to a fragile figure. The discipline is to expose the assumptions rather than bury them — each stated, sourced where a source exists and labelled where it remains a judgement — so that a reader can see exactly which parts of the conclusion stand on evidence and which stand on opinion.
                </p>
                <p>
                  The second risk is forecast reliance. Futures are not delivered on schedule: rents reset late, works over-run, expiries land in soft markets and financing tightens on dates of its own choosing. Concentration sharpens the exposure — a single tenant, a single asset, a single district — and financing adds a schedule of obligations that continues through the soft patches. None of these is exotic; each is ordinary, and each is survivable where it is priced.
                </p>
                <p>
                  What an analysis cannot do is remove uncertainty, and this page states that plainly: no analysis removes uncertainty, nothing on this page is a forecast, and nothing here is a promise of performance. The purpose of the discipline is not to know the future but to know what is being paid for, on what evidence, and what would have to change for the conclusion to change.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            HOW ANALYSIS TRAVELS WITH A MANDATE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Mandate</Eyebrow>
              <h2 className={H2}>How analysis travels with a mandate</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Where an acquisition proceeds by mandate, the analysis is a working paper rather than a marketing document, and the client receives it in that form: the assumptions documented, the sources stated, the limitations explicit and every estimate labelled as an estimate with its basis alongside it. Where evidence is missing, the gap is named rather than filled, and where a judgement has been made, the judgement is identified as such so the client can test it.
                </p>
                <p>
                  Formal valuations are a separate instrument, obtained separately, and they are explicitly stated as such: a view on price and yield expressed in the course of an engagement is not a formal valuation and is not presented as one. Where a client requires a formal valuation — for financing, reporting or any other purpose — it is obtained with its basis, purpose and limitations stated, in the terms the standard caveat sets out.
                </p>
                <p>
                  The mandate is also where the readings become a process rather than a document: sourcing tested against the income, asset, location and exit readings; diligence completing what the desk evidence leaves open; and pricing discipline applied at the offer, not assumed at the shortlist. The route in is the{' '}
                  <Link href="/united-kingdom/acquisition-mandate" className={LINK_LIGHT}>acquisition mandate</Link>; the class-level application of the method is on the{' '}
                  <Link href="/united-kingdom/invest/commercial-property" className={LINK_LIGHT}>commercial property investment</Link>{' '}
                  page and the{' '}
                  <Link href="/united-kingdom/invest/buy-to-let" className={LINK_LIGHT}>buy-to-let</Link>{' '}
                  page.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            FAQ
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-4">
                <Eyebrow>Questions</Eyebrow>
                <h2 className={`${H2} mb-6`}>Frequently asked questions</h2>
              </div>

              <div className="lg:col-span-8">
                {FAQS.map((f) => (
                  <details key={f.q} className="group border-b border-[#E5E2DC] py-6 first:border-t">
                    <summary
                      className={`flex list-none cursor-pointer items-start justify-between gap-4 [&::-webkit-details-marker]:hidden ${FOCUS}`}
                    >
                      <span
                        className={`${SEASONS} text-[17px] leading-snug text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8B7355] md:text-[18px]`}
                      >
                        {f.q}
                      </span>
                      <span
                        aria-hidden="true"
                        className="mt-0.5 text-lg font-light leading-none text-[#8B7355] transition-transform duration-300 group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <p className="tnr mt-4 max-w-2xl text-[14px] leading-[1.85] text-[#5A5A5A]">
                      {f.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            RELATED PAGES (numbered index)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Method routes</Eyebrow>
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
