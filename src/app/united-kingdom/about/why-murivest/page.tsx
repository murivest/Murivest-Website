/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — WHY MURIVEST (United Kingdom)

   Restyled 1:1 with the delivered United Kingdom hub reference: dark page
   hero, dark manifesto carrying the four exclusions as a gold-label right
   rail, numbered commitments index, KV table of client categories, dark
   statement band, details/summary FAQ, numbered related index, concierge
   close. All original content and JSON-LD preserved verbatim.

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
const PAGE_PATH = '/united-kingdom/about/why-murivest';
const PAGE_NAME = 'Why Murivest';

export const metadata: Metadata = {
  title: 'Why Murivest | Institutional Real Estate Services',
  description: 'What distinguishes Murivest in the United Kingdom: Differential Underwriting, discreet sourcing and mandate-led engagement for family offices and institutions.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/about/why-murivest' },
  openGraph: {
    title: 'Why Murivest | Institutional Real Estate Services',
    description: 'What distinguishes Murivest in the United Kingdom: Differential Underwriting, discreet sourcing and mandate-led engagement for family offices and institutions.',
    url: 'https://murivest.com/united-kingdom/about/why-murivest',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Why Murivest | Institutional Real Estate Services',
    description: 'What distinguishes Murivest in the United Kingdom: Differential Underwriting, discreet sourcing and mandate-led engagement for family offices and institutions.',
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
    { '@type': 'FAQPage', mainEntity: [
      { '@type': 'Question', name: 'Is Murivest a fund manager or does it offer investment products?', acceptedAnswer: { '@type': 'Answer', text: 'No. Murivest Group Ltd provides commercial real estate services — brokerage, property and asset management, and investment property services — under written mandate. It does not pool capital, operate collective investment schemes or offer unlicensed financial products.' } },
      { '@type': 'Question', name: 'What is Differential Underwriting?', acceptedAnswer: { '@type': 'Answer', text: 'Differential Underwriting is the firm’s discipline of testing every candidate asset against adverse assumptions before it is pursued. Income, covenant, lease structure and downside exposure are examined before yield, and capital preservation is the first test an asset must pass.' } },
      { '@type': 'Question', name: 'Can Murivest act for a private buyer of commercial property?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, provided the engagement fits the firm’s mandate-only model. Private capital is a core client category, and the same qualification, KYC/AML verification and written mandate apply as for any other principal; the firm acts only within the mandate agreed.' } },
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

const EXCLUSIONS = [
  {
    title: 'No capital pooling',
    desc: 'The firm does not pool client capital, structure collective investment schemes or offer unlicensed financial products. Clients acquire and hold assets in their own name, in their own structures.',
  },
  {
    title: 'No off-plan listing site',
    desc: 'Murivest does not operate a public catalogue of off-plan opportunities or speculative development inventory. Property is assessed against a mandate, not displayed to a browsing audience.',
  },
  {
    title: 'No syndication',
    desc: 'The firm does not assemble investor syndicates around individual assets and does not participate in syndicated distribution. Where co-ownership is required, the structures are established by the client’s own advisers and capital.',
  },
  {
    title: 'No volume-led distribution',
    desc: 'The firm does not broadcast listings, run mass marketing campaigns or measure success by transaction count. Capacity is deliberately limited to the mandates it can service properly.',
  },
];

const COMMITMENTS = [
  {
    title: 'Differential Underwriting',
    desc: 'Differential Underwriting is the firm’s underwriting discipline, and it begins from a simple premise: most underwriting is optimistic, so the test of an asset is how it behaves under adverse assumptions. Income is verified rather than assumed, covenant strength is examined before yield is admired, and downside scenarios are modelled before upside ones. Capital preservation comes first; the yield is the reward for surviving that examination, never a substitute for it.',
  },
  {
    title: 'Discreet sourcing',
    desc: 'Assets are sourced through mandate-led enquiry rather than broadcast marketing. The firm approaches owners and their representatives directly, under confidentiality, and many candidates never reach the open market at all. Discretion serves the client twice: it protects an acquiring principal from competing attention, and it protects a selling principal from signalling distress to its own tenants and lenders.',
  },
  {
    title: 'Investment intelligence',
    desc: 'The firm’s guidance is grounded in research rather than in the momentum of a campaign. Market context, sector analysis and jurisdictional frameworks are published on the Research and Market Outlook pages, and the same analytical base supports every mandate. A principal should be able to trace a recommendation back to evidence — and, where the evidence is thin, to hear that plainly.',
  },
  {
    title: 'Mandate-based engagement',
    desc: 'Murivest acts only under written mandate, and only after the client has completed qualification to know-your-client (KYC) and anti-money-laundering (AML) standards. The mandate defines what the firm may do, for whom, within what budget and by when, and it is the document against which the firm’s performance is measured. Because the firm does not distribute property to a general audience, its incentives align with the single client the mandate names — not with transaction volume.',
  },
  {
    title: 'A capital allocation perspective',
    desc: 'The firm approaches each transaction as allocators rather than as intermediaries: how an asset fits a portfolio, what it does to concentration and liquidity, and what it implies for financing and eventual exit. That perspective changes the guidance a client receives. An asset that transacts easily is not therefore an asset worth owning, and the firm will say so when the fit is wrong.',
  },
];

const CLIENT_CATEGORIES = [
  {
    k: 'Family offices',
    v: 'Family offices engage the firm to acquire, manage and eventually exit commercial assets as part of a long-horizon allocation, where stewardship across generations matters more than transaction speed.',
  },
  {
    k: 'Private capital',
    v: 'Private capital — entrepreneurs and private investors deploying personal or corporate wealth into commercial property — engages the same disciplines at a scale suited to single assets or small portfolios.',
  },
  {
    k: 'Institutional investors',
    v: 'Institutional investors use the firm for sourcing, underwriting support and asset management where local execution is required without establishing a local team.',
  },
  {
    k: 'Corporate occupiers',
    v: 'Corporate occupiers, whose requirement is operational as much as financial, engage the firm for premises strategy and the acquisition or disposal of occupied buildings.',
  },
];

const FAQS = [
  {
    question: 'Is Murivest a fund manager or does it offer investment products?',
    answer: 'No. Murivest Group Ltd provides commercial real estate services — brokerage, property and asset management, and investment property services — under written mandate. It does not pool capital, operate collective investment schemes or offer unlicensed financial products.',
  },
  {
    question: 'What is Differential Underwriting?',
    answer: 'Differential Underwriting is the firm’s discipline of testing every candidate asset against adverse assumptions before it is pursued. Income, covenant, lease structure and downside exposure are examined before yield, and capital preservation is the first test an asset must pass.',
  },
  {
    question: 'Can Murivest act for a private buyer of commercial property?',
    answer: 'Yes, provided the engagement fits the firm’s mandate-only model. Private capital is a core client category, and the same qualification, KYC/AML verification and written mandate apply as for any other principal; the firm acts only within the mandate agreed.',
  },
];

const RELATED = [
  {
    title: 'Investment philosophy',
    desc: 'The 10 principles behind the firm’s underwriting, from capital preservation to downside risk.',
    href: '/united-kingdom/about/investment-philosophy',
  },
  {
    title: 'Services',
    desc: 'Brokerage, property and asset management, and investment property services in the United Kingdom.',
    href: '/united-kingdom/services',
  },
  {
    title: 'Investor',
    desc: 'How investors engage the firm, from qualification through to acquisition mandate.',
    href: '/united-kingdom/investor',
  },
  {
    title: 'Contact',
    desc: 'Routes to the firm, including consultation booking and confidential enquiries.',
    href: '/united-kingdom/contact',
  },
];

export default function WhyMurivestPage() {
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
              <span className="text-white/80">Why Murivest</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>The proposition</Eyebrow>
              <h1 className={H1}>Why Murivest</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Why Murivest is a question of fit. The firm is built for principals — family
                offices, private capital and institutional investors — who want commercial
                property transacted and managed under a written mandate, with the underwriting
                discipline of an owner rather than the incentives of a volume intermediary.
                This page states what the firm offers, what it deliberately does not do, and
                who it is built to serve.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            I — WHAT WE DO NOT DO (manifesto, exclusions right rail)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Limits of the model</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>What we do not do</h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  An institutional counterparty is defined as much by what it declines as by
                  what it offers, so the exclusions are stated plainly. Four are absolute. Each
                  removes a category of business the firm could write and chooses not to,
                  because the model only works when these boundaries hold.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  These exclusions carry a consequence a prospective client should weigh
                  openly. A principal seeking pooled products, syndicated participation or an
                  inventory of off-plan stock to browse will not find them here, and instructing
                  the firm for such purposes would be a misfit on both sides. What the model
                  offers instead is singular representation, with a corresponding obligation:
                  the client supplies the capital, the structures and the final decision, and
                  the firm supplies the intelligence, the process and the execution within the
                  mandate.
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {EXCLUSIONS.map((pr) => (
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
            II — THE VALUE PROPOSITION (five commitments, numbered index)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Five commitments</Eyebrow>
              <h2 className={H2}>The value proposition</h2>
              <p className={`${BODY} mt-6`}>
                Murivest’s proposition rests on five commitments, and each is structural rather
                than rhetorical — a feature of how the firm is organised, observable in any
                engagement. For a principal allocating capital internationally, the underlying
                aspiration is familiar: income that is underwritten honestly, a process that
                can be audited after the event, and a counterparty whose interests align with
                the deployment rather than with transaction volume. The commitments below are
                how that aspiration is met in the United Kingdom.
              </p>
            </div>

            <div className="mt-16">
              {COMMITMENTS.map((c, i) => (
                <IndexRow
                  key={c.title}
                  n={i + 1}
                  title={c.title}
                  desc={c.desc}
                  last={i === COMMITMENTS.length - 1}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            III — HOW WE DIFFER (model comparison)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Model comparison</Eyebrow>
              <h2 className={H2}>How we differ</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                The difference between a mandate-led model and volume marketing is the
                difference between representation and distribution. In a distribution model,
                property is acquired or listed first and buyers are found afterwards; the
                intermediary’s income depends on throughput, so breadth of audience matters
                more than depth of service to any single buyer. In a mandate-led model the
                sequence is reversed: the client’s requirement is defined first, and property
                is sought — or disposed of — against that definition alone.
              </p>
              <p>
                Practically, this changes what a client experiences. Enquiries receive
                considered answers rather than catalogues. Shortlists contain assets that
                survive underwriting rather than assets that need moving. Negotiation is
                conducted from instruction rather than from inventory pressure, and information
                is disclosed on a need-to-know basis under non-disclosure agreement. None of
                this promises an outcome — markets can move against any strategy — but it is a
                difference of structure, and structure is what a principal can actually verify
                before engaging.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            STATEMENT — underwrite the downside first
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-20 lg:py-28`}>
            <p
              className={`${SEASONS} max-w-4xl text-3xl italic leading-[1.3] text-[#F8F7F4] md:text-4xl`}
            >
              Underwrite the downside first; an asset that cannot survive adverse assumptions
              is not pursued.
            </p>
            <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            IV — WHO WE SERVE (client categories KV table)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Client base</Eyebrow>
              <h2 className={H2}>Who we serve</h2>
              <p className={`${BODY} mt-6`}>
                Murivest’s United Kingdom practice serves four categories of principal.
              </p>
            </div>

            <KVTable className="mt-14" rows={CLIENT_CATEGORIES} />

            <div className={`${BODY} mt-14 max-w-2xl space-y-6`}>
              <p>
                The firm publishes no client names and no client counts; confidentiality is
                extended to every mandate equally, and references are handled through the
                consultation process rather than through testimonial marketing.
              </p>
            </div>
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
                  Three questions recur before most first conversations, and the answers are
                  stated here without qualification. Where a fuller treatment exists elsewhere
                  on the site, the related pages at the foot of this page carry it.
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
            RELATED PAGES — United Kingdom routes
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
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
