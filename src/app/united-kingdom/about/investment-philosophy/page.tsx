/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — INVESTMENT PHILOSOPHY (United Kingdom)

   Restyled 1:1 with the delivered United Kingdom hub reference: dark page
   hero, dark manifesto with gold-label right rail, the 10 underwriting
   principles as one numbered hairline index carried across three grouped
   sections, dark statement band, numbered related index, concierge close.
   All original content and JSON-LD preserved verbatim.

   Fonts:   The Seasons (headings) — self-hosted via @font-face.
            Times New Roman (body copy) — system font.
            Jost 300/400 (breadcrumb, eyebrows, labels).
   Palette: hero #17251D · ivory #F8F7F4 · border #E5E2DC · ink #2C2C2C ·
            muted #5A5A5A · bronze #8B7355 · gold #C9A87C · deep green #0B3D2E.
─────────────────────────────────────────────────────────────────────────────── */

import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/about/investment-philosophy';
const PAGE_NAME = 'Investment philosophy';

export const metadata: Metadata = {
  title: 'Investment Philosophy | Murivest United Kingdom',
  description: 'The 10 principles guiding Murivest underwriting in the United Kingdom, from capital preservation and income quality to exit planning and downside risk.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/about/investment-philosophy' },
  openGraph: {
    title: 'Investment Philosophy | Murivest United Kingdom',
    description: 'The 10 principles guiding Murivest underwriting in the United Kingdom, from capital preservation and income quality to exit planning and downside risk.',
    url: 'https://murivest.com/united-kingdom/about/investment-philosophy',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Investment Philosophy | Murivest United Kingdom',
    description: 'The 10 principles guiding Murivest underwriting in the United Kingdom, from capital preservation and income quality to exit planning and downside risk.',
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
      { '@type': 'ListItem', position: 3, name: 'About', item: `${SITE_URL}/united-kingdom/about` },
      { '@type': 'ListItem', position: 4, name: PAGE_NAME, item: `${SITE_URL}${PAGE_PATH}` },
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
const BTN_PRIMARY = `inline-flex items-center justify-center px-8 py-4 bg-[#0B3D2E] text-[#F8F7F4] text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#8B7355] transition-colors duration-500 shrink-0 ${FOCUS}`;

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

/* ─── PAGE CONTENT ────────────────────────────────────────────── */

const PRINCIPLES_PRESERVATION = [
  {
    title: 'Capital preservation',
    desc: 'Capital preservation is the first principle and the ordering principle: no prospective return justifies a structure in which the return of capital is doubtful. Underwriting therefore begins with the ways an investment could fail — covenant collapse, lease expiry without re-letting, physical or functional obsolescence, a financing mismatch — and proceeds only when those risks are identified, priced and acceptable to the client. Yield is the reward for surviving this examination, never a substitute for it.',
  },
  {
    title: 'Income quality',
    desc: 'Income is examined for durability, not size. Contracted rent is distinguished from estimated or target rent, and lease terms, review patterns and tenant concentration determine whether today’s income resembles tomorrow’s. An asset with modest but durable income is preferred to one whose headline depends on assumptions the market has not tested. Contracted income and estimated income are reported separately in all the firm’s analysis, and a target rent is never presented as a contracted rent.',
  },
  {
    title: 'Tenant covenant analysis',
    desc: 'Covenant analysis asks who is actually obligated to pay, for how long, and with what capacity to do so. The strength of the tenant’s business, the resilience of its sector, the remaining lease term and the presence of guarantors or security all bear on the durability of income. Covenant is examined before yield is compared, because the same headline rent carries materially different risk under different covenants.',
  },
];

const PRINCIPLES_SELECTION = [
  {
    title: 'Location fundamentals',
    desc: 'Location is assessed through the fundamentals that sustain demand: the depth of the occupier market, transport connectivity, the quality of surrounding infrastructure and the trajectory of the district. A building can be improved; a location’s fundamentals cannot be purchased. Underwriting therefore treats location as the least reversible of an asset’s characteristics and prices it accordingly.',
  },
  {
    title: 'Asset quality',
    desc: 'Asset quality concerns the physical and functional durability of the building itself: construction, specification, layout efficiency and environmental performance. Grade A income-producing stock is the firm’s focus precisely because quality governs letting prospects at exit as much as at acquisition. Deferred maintenance is treated as a liability to be quantified, not a cosmetic matter to be deferred to the next owner.',
  },
  {
    title: 'Lease structures',
    desc: 'Lease structure determines how income behaves under stress. Term certain, break options, review mechanics, repair obligations and service-charge arrangements each shift risk between owner and occupier, and each is examined explicitly rather than accepted as market standard. The firm’s analysis reports the structure as it is, including the provisions that would operate adversely to the owner in a declining letting market.',
  },
  {
    title: 'Yield analysis',
    desc: 'Yield is analysed with its assumptions visible. Gross and net figures are shown separately, acquisition costs are stated, and the basis of every income assumption is identified. A yield that cannot be reconstructed from its inputs is not a yield the firm will underwrite; where figures are estimates, they are labelled as estimates, and no return figure is ever presented as assured.',
  },
];

const PRINCIPLES_EXIT = [
  {
    title: 'Exit considerations',
    desc: 'Every acquisition is underwritten with its exit in view: who the probable buyer is, what will make the asset lettable to them, and what condition, covenant and lease structure that buyer will require. Liquidity is a characteristic of the asset as much as of the market, and an asset with a narrow exit audience is underwritten more conservatively for that reason. An exit that exists only in the base case is not an exit.',
  },
  {
    title: 'Downside risk',
    desc: 'Downside is modelled before upside: vacancy, rent decline, capital expenditure, refinancing exposure and obsolescence are each stress-tested against the client’s capacity to hold. The question is not whether the asset performs in the base case but whether the client can carry it in the adverse one. Where the adverse case is uncarryable, the recommendation is not to proceed, whatever the headline figures suggest.',
  },
  {
    title: 'Differential Underwriting',
    desc: 'Differential Underwriting is the discipline that binds the principles together, and capital preservation remains its first test. The differential lies in the order of examination: downside before upside, covenant before yield, exit before entry, and verification before assumption at every step. Two assets with identical headline income can therefore receive different conclusions, because the firm underwrites what is beneath the headline — and reports the difference to the client in plain terms.',
  },
];

const RELATED = [
  {
    title: 'Investment advisory service',
    desc: 'The service track through which the firm’s investment analysis and guidance are delivered.',
    href: '/united-kingdom/services/investment-advisory',
  },
  {
    title: 'Research',
    desc: 'Published market research and sector analysis supporting the firm’s underwriting.',
    href: '/united-kingdom/research',
  },
  {
    title: 'Market outlook',
    desc: 'The firm’s current view of market conditions, dated and sourced as recorded.',
    href: '/united-kingdom/market-outlook',
  },
  {
    title: 'Investment strategy',
    desc: 'How the philosophy is applied within the firm’s investment route for principals.',
    href: '/united-kingdom/invest/strategy',
  },
];

export default function InvestmentPhilosophyPage() {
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
                href="/united-kingdom/about"
                className="transition-colors duration-300 hover:text-[#C9A87C]"
              >
                About
              </Link>
              <span aria-hidden="true" className="h-px w-5 bg-white/25" />
              <span className="text-white/80">Investment philosophy</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>Underwriting doctrine</Eyebrow>
              <h1 className={H1}>Investment philosophy</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Murivest’s investment philosophy is the set of 10 principles applied to every
                underwriting decision the firm makes in the United Kingdom. They are ordered
                deliberately: capital preservation comes first, and everything after it is
                examined in that light.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            I — HOW THE FIRM UNDERWRITES (manifesto)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Doctrine</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>How the firm underwrites</h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Institutional underwriting fails in predictable ways: income is assumed
                  rather than verified, covenant is admired rather than examined, and the
                  downside is modelled after the purchase rather than before it. The 10
                  principles below exist as a discipline against those failures. They apply to
                  acquisitions, to disposals — where they govern how an asset is prepared and
                  presented — and to the continuing management of assets the firm oversees.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  The aspiration behind the doctrine is wealth that survives its own success. A
                  family office or institution that allocates into commercial property is
                  pursuing income held across cycles, capital returned intact at exit, and a
                  record of decisions that can be explained to the next generation or the next
                  investment committee. Philosophy is what makes that pursuit repeatable: the
                  same tests, applied in the same order, on every asset, regardless of how
                  attractive the market moment appears.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  The principles are stated qualitatively on this page, and deliberately so.
                  The analytical work that applies them — market evidence, sector research and
                  the firm’s current view of conditions — is published on the{' '}
                  <Link
                    href="/united-kingdom/research"
                    className="text-[#C9A87C] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#F8F7F4]"
                  >
                    Research
                  </Link>{' '}
                  and{' '}
                  <Link
                    href="/united-kingdom/market-outlook"
                    className="text-[#C9A87C] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#F8F7F4]"
                  >
                    Market Outlook
                  </Link>{' '}
                  pages rather than asserted here. A philosophy that hides its evidence base
                  invites the exact credulity it is meant to prevent.
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {[
                    {
                      title: 'Capital preservation first',
                      desc: 'No prospective return justifies a structure in which the return of capital is doubtful.',
                    },
                    {
                      title: 'Downside before upside',
                      desc: 'The question is not whether the asset performs in the base case but whether the client can carry it in the adverse one.',
                    },
                    {
                      title: 'Verification before assumption',
                      desc: 'The differential lies in the order of examination: downside before upside, covenant before yield, exit before entry, and verification before assumption at every step.',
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

        {/* ═══════════════════════════════════════════════════════════
            II — CAPITAL AND INCOME DISCIPLINE (principles 01–03)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Preservation and income</Eyebrow>
              <h2 className={H2}>Capital and income discipline</h2>
            </div>

            <div className="mt-16">
              {PRINCIPLES_PRESERVATION.map((p, i) => (
                <IndexRow
                  key={p.title}
                  n={i + 1}
                  title={p.title}
                  desc={p.desc}
                  last={false}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            III — ASSET SELECTION AND STRUCTURE (principles 04–07)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Selection and structure</Eyebrow>
              <h2 className={H2}>Asset selection and structure</h2>
            </div>

            <div className="mt-16">
              {PRINCIPLES_SELECTION.map((p, i) => (
                <IndexRow
                  key={p.title}
                  n={i + 4}
                  title={p.title}
                  desc={p.desc}
                  last={false}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            STATEMENT — capital preservation is the first test
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-20 lg:py-28`}>
            <p
              className={`${SEASONS} max-w-4xl text-3xl italic leading-[1.3] text-[#F8F7F4] md:text-4xl`}
            >
              Capital preservation is the first test an asset must pass — the yield is the
              reward for surviving it.
            </p>
            <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            IV — EXIT, DOWNSIDE AND THE DIFFERENTIAL (principles 08–10)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Exit and downside</Eyebrow>
              <h2 className={H2}>Exit, downside and the differential</h2>
            </div>

            <div className="mt-16">
              {PRINCIPLES_EXIT.map((p, i) => (
                <IndexRow
                  key={p.title}
                  n={i + 8}
                  title={p.title}
                  desc={p.desc}
                  last={i === PRINCIPLES_EXIT.length - 1}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            RELATED PAGES — United Kingdom routes
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Related</Eyebrow>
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
