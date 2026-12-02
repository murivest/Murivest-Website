/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — ABOUT THE UNITED KINGDOM PRACTICE (hub)

   Restyled 1:1 with the delivered United Kingdom hub reference: dark page
   hero, dark manifesto with gold-label right rail, hairline practice
   sections, KV engagement table, details/summary FAQ, numbered sub-page
   index, concierge close. All original content and JSON-LD preserved
   verbatim.

   Fonts:   The Seasons (headings) — self-hosted via @font-face.
            Times New Roman (body copy) — system font.
            Jost 300/400 (breadcrumb, eyebrows, labels, FAQ chrome).
   Palette: hero #17251D · ivory #F8F7F4 · border #E5E2DC · ink #2C2C2C ·
            muted #5A5A5A · bronze #8B7355 · gold #C9A87C · deep green #0B3D2E.
─────────────────────────────────────────────────────────────────────────────── */

import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/about';
const PAGE_NAME = 'About Murivest United Kingdom';

export const metadata: Metadata = {
  title: 'About Murivest United Kingdom | Institutional Commercial Real Estate',
  description: 'How Murivest Group Ltd provides brokerage, property and asset management and investment property services in the United Kingdom, on a mandate-only basis.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/about' },
  openGraph: {
    title: 'About Murivest United Kingdom | Institutional Commercial Real Estate',
    description: 'How Murivest Group Ltd provides brokerage, property and asset management and investment property services in the United Kingdom, on a mandate-only basis.',
    url: 'https://murivest.com/united-kingdom/about',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Murivest United Kingdom | Institutional Commercial Real Estate',
    description: 'How Murivest Group Ltd provides brokerage, property and asset management and investment property services in the United Kingdom, on a mandate-only basis.',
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
      { '@type': 'Question', name: 'Does Murivest pool client capital or operate a fund?', acceptedAnswer: { '@type': 'Answer', text: 'No. Murivest Group Ltd is mandate-only: clients acquire and hold assets in their own name and in their own structures. The firm does not pool capital, operate collective investment schemes or offer unlicensed financial products.' } },
      { '@type': 'Question', name: 'Who does the United Kingdom practice act for?', acceptedAnswer: { '@type': 'Answer', text: 'The practice acts for family offices, private capital, institutional investors and corporate occupiers with commercial real estate requirements in the United Kingdom. Every engagement begins with qualification and KYC/AML verification before a mandate is agreed.' } },
      { '@type': 'Question', name: 'Does Murivest provide regulated financial advice?', acceptedAnswer: { '@type': 'Answer', text: 'No. Murivest provides commercial real estate services — brokerage, property and asset management, and investment property services — and does not provide regulated financial advice. Where formal advice is given, its basis, purpose and limitations are stated explicitly, and clients take regulated financial, tax and legal advice from appropriately authorised advisers.' } },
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

const ENGAGEMENT_STAGES = [
  {
    k: 'Qualification',
    v: 'Before any mandate is discussed in specifics, the firm verifies who the prospective client is. Qualification covers identity, source of funds and the capacity in which capital will be deployed — personal, corporate or fiduciary. The step protects both sides: it ensures the firm acts only for principals it can verify, and it gives the client a counterparty that can answer the same questions from its own counterparties.',
  },
  {
    k: 'Mandate',
    v: 'A mandate is a written instruction. It defines the client, the asset class and geography, the budget or disposal parameters, the timetable and the limits of the firm’s authority, and nothing is executed outside it. The mandate also disciplines the firm: it converts an intention into obligations that can be measured, which is what an institutional principal should require of any counterparty.',
  },
  {
    k: 'Underwriting',
    v: 'Underwriting is where the firm’s value is concentrated. Each candidate asset is examined for income quality, covenant strength, lease structure, location fundamentals and downside exposure before it is pursued, and the examination follows the firm’s Differential Underwriting discipline. Capital preservation is the first test: an asset that cannot survive adverse assumptions is not pursued, however attractive its headline figures appear.',
  },
  {
    k: 'Confidentiality',
    v: 'Mandates are confidential by default. Information moves under non-disclosure agreement, market soundings are controlled, and the identity of a client is never disclosed without consent. Discretion is not a courtesy in institutional real estate; it is a condition of access, because owners release sensitive information only to counterparties who protect it.',
  },
];

const FAQS = [
  {
    question: 'Does Murivest pool client capital or operate a fund?',
    answer: 'No. Murivest Group Ltd is mandate-only: clients acquire and hold assets in their own name and in their own structures. The firm does not pool capital, operate collective investment schemes or offer unlicensed financial products.',
  },
  {
    question: 'Who does the United Kingdom practice act for?',
    answer: 'The practice acts for family offices, private capital, institutional investors and corporate occupiers with commercial real estate requirements in the United Kingdom. Every engagement begins with qualification and KYC/AML verification before a mandate is agreed.',
  },
  {
    question: 'Does Murivest provide regulated financial advice?',
    answer: 'No. Murivest provides commercial real estate services — brokerage, property and asset management, and investment property services — and does not provide regulated financial advice. Where formal advice is given, its basis, purpose and limitations are stated explicitly, and clients take regulated financial, tax and legal advice from appropriately authorised advisers.',
  },
];

const SUB_PAGES = [
  {
    title: 'Why Murivest',
    desc: 'What distinguishes the firm: Differential Underwriting, discreet sourcing and mandate-based engagement.',
    href: '/united-kingdom/about/why-murivest',
  },
  {
    title: 'Our approach',
    desc: 'The 11-stage transaction lifecycle, from initial engagement to completion.',
    href: '/united-kingdom/about/our-approach',
  },
  {
    title: 'Investment philosophy',
    desc: 'The 10 principles that govern the firm’s underwriting, from capital preservation to downside risk.',
    href: '/united-kingdom/about/investment-philosophy',
  },
  {
    title: 'Our team',
    desc: 'How engagement teams are structured, with profiles published as appointments are confirmed.',
    href: '/united-kingdom/about/our-team',
  },
  {
    title: 'How we work',
    desc: 'Documentation, confidentiality, qualification and the workflow from instruction to completion.',
    href: '/united-kingdom/about/how-we-work',
  },
];

export default function AboutPage() {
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
              <span className="text-white/80">About</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>Firm overview</Eyebrow>
              <h1 className={H1}>About Murivest United Kingdom</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Murivest United Kingdom is the British practice of Murivest Group Ltd, an
                international commercial real estate services and investment firm. The firm
                provides brokerage, property and asset management, and investment property
                services in respect of Grade A income-producing commercial assets, acting for
                family offices, private capital and institutional investors on a mandate-only
                basis.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            I — WHO WE ARE (manifesto)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>The firm</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>Who we are</h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Murivest Group Ltd is an international commercial real estate services and
                  investment firm organised around a single proposition: principal intelligence
                  in institutional real estate. The firm acts for principals — family offices,
                  private capital and institutional investors — rather than marketing property
                  to an undifferentiated audience. Its work is concentrated on Grade A
                  income-producing commercial assets: office, logistics, retail and mixed-use
                  stock let to institutional covenant and held as investment rather than
                  trading inventory.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Three service lines define the practice. Brokerage covers the acquisition and
                  disposal of commercial assets, executed as representation rather than
                  listing. Property and asset management covers the stewardship of
                  income-producing buildings once a transaction has completed: collections and
                  reporting, lease administration, service-charge governance and the capital
                  planning that protects income and exit alike. Investment property services is
                  the analytical layer that surrounds a transaction — underwriting, sourcing,
                  market intelligence and portfolio guidance — delivered through the firm’s
                  investment advisory track.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  The firm operates across East Africa, the United Kingdom, the United Arab
                  Emirates and other international markets. The United Kingdom practice exists
                  for a specific reason: principals in those markets allocate capital into
                  British commercial property and require a counterparty that understands both
                  the asset class and the investor. Murivest Group Ltd is the entity behind
                  every engagement described on this site, and the name is used consistently
                  across jurisdictions so that counterparties know precisely with whom they are
                  dealing.
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {[
                    {
                      title: 'Mandate-only',
                      desc: 'The firm does not pool capital, does not operate collective investment schemes and does not offer unlicensed financial products.',
                    },
                    {
                      title: 'KYC and AML verification',
                      desc: 'Every engagement is subject to know-your-client (KYC) and anti-money-laundering (AML) verification before property work begins.',
                    },
                    {
                      title: 'Fiduciary standards',
                      desc: 'The client’s interest defines the work, and the firm’s compensation follows the mandate rather than the volume of property moved.',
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
            II — OUR ROLE IN THE MARKET (operating model)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Operating model</Eyebrow>
              <h2 className={H2}>Our role in the market</h2>
              <p className={`${BODY} mt-6`}>
                Murivest operates a mandate-only model. The firm does not pool capital, does
                not operate collective investment schemes and does not offer unlicensed
                financial products, and every engagement is subject to know-your-client (KYC)
                and anti-money-laundering (AML) verification before property work begins.
                Engagements are conducted to fiduciary standards: the client’s interest defines
                the work, and the firm’s compensation follows the mandate rather than the
                volume of property moved. What the model means in practice differs by service
                line, and each is described plainly below.
              </p>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Brokerage in practice
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  In a brokerage engagement the firm represents one principal at a time on a
                  defined acquisition or disposal. On the acquisition side, candidates are
                  sourced — frequently off-market — tested against the mandate’s criteria and
                  negotiated on the client’s instruction. On the disposal side, the asset is
                  prepared properly, information is released to qualified counterparties under
                  agreement, and the process is run to a completion rather than left to drift.
                  The firm is not a listing site, and nothing is broadcast to a general
                  audience.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Property and asset management in practice
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Where the firm manages an asset, its responsibilities are operational and
                  financial: rent collection and reporting, lease administration,
                  service-charge governance, maintenance oversight and the capital expenditure
                  decisions that protect a building’s income and its prospects at exit.
                  Management is reported against agreed instructions, so the owner always knows
                  what has been done and why. The same discipline applies whether the asset is
                  a single building or a portfolio held across districts.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Investment property services in practice
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Investment property services is where the analytical work is concentrated:
                  income is verified rather than assumed, lease structures are examined for how
                  they behave under stress, covenant strength is tested and downside scenarios
                  are modelled before capital is committed. The service also carries the
                  intelligence a principal needs after completion — market context, asset
                  performance and the timing questions that surround a future exit. Guidance
                  under this line is grounded in the firm’s published research rather than in
                  the momentum of a campaign.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            III — WHY THE UNITED KINGDOM (the market)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>The market</Eyebrow>
              <h2 className={H2}>Why the United Kingdom</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                The United Kingdom hosts one of the deepest and most liquid commercial property
                markets in the world, and depth of this kind matters to principals for a
                practical reason: it is what makes an exit possible. Institutional-grade stock,
                active cross-border capital and a long-established investment community mean an
                asset can be examined, transacted and later sold without leaving the owner
                stranded. For family offices and institutional investors building international
                allocations, that liquidity is a structural characteristic of the market rather
                than a promotional claim.
              </p>
              <p>
                A United Kingdom allocation serves a purpose beyond any single transaction. For
                a family office it anchors international diversification and the stewardship of
                wealth across generations; for an institutional investor it completes an
                exposure to one of the world’s established commercial markets. The aspiration
                is durable: income held in a jurisdiction where ownership is registered and
                enforceable, under structures that survive changes of management and
                generation. Murivest’s role is to make that pursuit achievable without the
                ordinary failures of remote investment — poor selection, opaque process and
                weak reporting.
              </p>
              <p>
                The legal and title framework reinforces the case. Ownership interests are
                recorded in public land registers, contracts are enforced through a mature
                court system, and transaction practice is documented to a standard international
                counterparties recognise. Transparency of this kind does not remove risk — no
                framework does — but it makes risk legible, and legible risk can be underwritten.
                England, Wales, Scotland and Northern Ireland each maintain their own property
                law and registration regimes, so the applicable framework is identified at the
                outset of every mandate rather than assumed.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            IV — HOW WE ENGAGE (stages table)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Engagement</Eyebrow>
              <h2 className={H2}>How we engage</h2>
              <p className={`${BODY} mt-6`}>
                Engagement follows the same sequence for every client, and the sequence is
                published deliberately: a principal should be able to see what a mandate
                involves before asking for one. Four stages carry most of the weight, and each
                is a gate rather than a formality. The full transaction lifecycle, from initial
                engagement to completion, is set out on the{' '}
                <Link
                  href="/united-kingdom/about/our-approach"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  Our approach
                </Link>{' '}
                page.
              </p>
            </div>

            <KVTable className="mt-14" rows={ENGAGEMENT_STAGES} />
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            V — FAQ (details/summary)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-4">
                <Eyebrow>Questions</Eyebrow>
                <h2 className={`${H2} mb-6`}>Frequently asked questions</h2>
                <p className={BODY}>
                  The questions below are the ones prospective clients ask most often before
                  their first conversation. The answers are deliberately short; the fuller
                  position is set out in the sections above and on the pages linked at the foot
                  of this page.
                </p>
              </div>

              <div className="lg:col-span-8">
                {FAQS.map((faq) => (
                  <details key={faq.question} className="group border-b border-[#E5E2DC] py-6 first:border-t">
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
            VI — RELATED PAGES (numbered index of the five sub-pages)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Related</Eyebrow>
              <h2 className={H2}>Related pages</h2>
            </div>

            <div className="mt-16">
              {SUB_PAGES.map((r, i) => (
                <IndexRow
                  key={r.href}
                  n={i + 1}
                  title={r.title}
                  desc={r.desc}
                  href={r.href}
                  last={i === SUB_PAGES.length - 1}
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
