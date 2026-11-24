/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — USA STRATEGY ADVISORY PAGE (fully revised)

   Design system: aligned 1:1 with the revised USA homepage, About page,
   Advisory hub, Acquisition Advisory, Disposition Advisory and Portfolio
   Advisory — the portfolio page is the structural twin of this file.
   Fonts:   Cinzel 400 (HERO ONLY — wordmark + H1) via next/font/google.
            The Seasons (all headings outside the hero) — licensed display
            serif by My Creative Land; NOT on Google Fonts or any free CDN,
            so it is self-hosted via @font-face with a serif fallback stack.
            Times New Roman (all paragraphs / body copy) — system font.
            Jost 300/400 (eyebrows, labels, buttons, breadcrumb, FAQ chrome).
   Palette: hero #17251D · ivory #F8F7F4 · border #E5E2DC · ink #2C2C2C ·
            muted #5A5A5A · bronze #8B7355 · gold #C9A87C · deep green #0B3D2E.
   Motifs:  hairline gap-px grids · gold-rule eyebrows · hero-reveal motion ·
            numbered disciplines · details/summary FAQ with rotating tick.
   Fixes vs. previous version: the old shared Section/SectionHeading/Eyebrow
            and CTABanner components (and the SITE lib import) are removed —
            the page is now fully self-contained on the Murivest design
            system. Off-palette surfaces (#0F2E22 hero, #E8E6E1 borders,
            #8B8680 muted text, text-gold-400 token, rounded-xl cards,
            generic font-serif) are replaced with the brand palette. The
            broken canonical URL (a stray quote inside the template literal)
            is fixed. Metadata, JSON-LD (Organization / WebSite / WebPage /
            Service / Breadcrumb / FAQPage), at-a-glance strip, execution
            discipline, strategy lens, safeguards, FAQ and closing CTA are
            added to twin parity. All six disciplines, the What-We-Do block,
            the hero introduction and the closing CTA lines are preserved
            verbatim.
   Compliance: advisory-only · strategy counsel under written mandate · no
            pooled capital / client funds · KYC/AML · not a licensed U.S.
            real estate broker · general information, not tax/legal/investment
            advice.
─────────────────────────────────────────────────────────────────────────────── */

import { Cinzel, Jost } from 'next/font/google';
import type { Metadata } from 'next';
import Link from 'next/link';

/* ─── FONTS (Google-hosted) ───────────────────────────────────── */
const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400'],
  display: 'swap',
});

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400'],
  display: 'swap',
});

/* ─── NON-GOOGLE FONTS ──────────────────────────────────────────
   "The Seasons" (My Creative Land) is a licensed commercial font — it is not
   available from Google Fonts or any free webfont CDN. Drop your licensed
   .woff2 files into /public/fonts/ using the exact filenames below and the
   @font-face rules activate automatically. Until then, headings fall back to
   an equivalent serif stack (Georgia → Times), so nothing ever breaks.
   Times New Roman is a universal system font and needs no download. */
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

/* ─── HERO MOTION (same as homepage, About & the advisory twins; safe if globals.css defines it too) ─── */
const HERO_CSS = `
@keyframes mrFadeUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
.hero-reveal { animation: mrFadeUp .9s cubic-bezier(.25,.1,.25,1) .05s both; }
.hero-reveal-delayed { animation: mrFadeUp .9s cubic-bezier(.25,.1,.25,1) .3s both; }
@media (prefers-reduced-motion: reduce) {
  .hero-reveal, .hero-reveal-delayed { animation: none; }
}`;

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/advisory/strategy';
const URL = `${BASE}${PATH}`;
const ORG_ID = `${BASE}/#organization`;
const WEBSITE_ID = `${BASE}/#website`;
const LAST_REVIEWED = '2026-11-23';
const HERO_IMAGE =
  'https://images.pexels.com/photos/12589487/pexels-photo-12589487.jpeg?auto=compress&cs=tinysrgb&w=1920';

const TITLE =
  'Strategy Advisory | Murivest USA — U.S. Commercial Real Estate';
const DESCRIPTION =
  'Murivest provides strategic commercial real estate advisory for U.S. market entry, expansion and positioning — helping investors and owners define where to compete, how to compete, and when to act. Independent, advisory-only counsel under written mandate.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'strategy advisory',
    'US market entry strategy',
    'commercial real estate strategy',
    'competitive positioning advisory',
    'capital allocation advisory',
    'real estate expansion planning',
    'cross-border real estate strategy',
    'real estate scenario analysis',
    'international investors US real estate',
    'US commercial real estate advisory',
    'Murivest USA',
    'Murivest Group Ltd',
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: 'Murivest Group Ltd',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: HERO_IMAGE,
        alt: 'Murivest USA — strategic commercial real estate advisory',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [HERO_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    'max-snippet': -1,
    'max-image-preview': 'large',
  },
};

/* ─── DATA ────────────────────────────────────────────────────── */
const CRUMBS = [
  { name: 'Home', path: '/' },
  { name: 'United States', path: '/usa' },
  { name: 'Advisory', path: '/usa/advisory' },
  { name: 'Strategy Advisory', path: PATH },
];

const KEY_FACTS = [
  { value: 'Where · How · When', label: 'The three questions every mandate answers' },
  { value: 'Six Disciplines', label: 'From market entry to scenario analysis' },
  { value: 'Strategy First', label: 'Decisions framed before capital moves' },
  { value: 'Independent', label: 'No listings · no dual agency · no pooled capital' },
];

/* Six disciplines — content preserved verbatim from the previous version. */
const DISCIPLINES = [
  {
    title: 'Market Entry Strategy',
    text: 'We advise on U.S. market entry — selecting markets, asset classes, and entry strategies that align with investor objectives and risk tolerance.',
  },
  {
    title: 'Competitive Positioning',
    text: 'We analyze competitive dynamics in target markets — supply, demand, rents, cap rates, and buyer/tenant pools — to position assets and portfolios for success.',
  },
  {
    title: 'Capital Allocation',
    text: 'We advise on capital allocation across asset classes, markets, and strategies — optimizing risk-adjusted returns within portfolio constraints.',
  },
  {
    title: 'Expansion Planning',
    text: 'We help existing U.S. investors expand their footprint — identifying adjacent markets, new asset classes, and portfolio augmentation opportunities.',
  },
  {
    title: 'Cross-Border Strategy',
    text: 'We advise international capital on U.S. market entry — navigating jurisdictional, tax, financing, and operational considerations.',
  },
  {
    title: 'Scenario Analysis',
    text: 'We develop scenario-based analyses for major decisions — helping clients understand upside, downside, and risk-adjusted outcomes before committing capital.',
  },
];

/* What We Do — heading block preserved verbatim from the previous version. */
const WHAT_WE_DO = {
  heading: 'Strategic advisory for U.S. CRE decisions',
  intro:
    'We help clients make better strategic decisions — not just execute transactions — by combining market intelligence, underwriting discipline, and institutional relationships.',
};

const EXECUTION = [
  'A strategy is only as good as the decisions it produces. The questions that decide performance sit above any single transaction: which markets justify capital, which asset classes fit the mandate, how to position against competing supply, and when the window opens — or closes. So every strategy mandate opens with market intelligence and competitive analysis — supply, demand, rents, cap rates, and the buyer and tenant pools — before any recommendation is made.',
  'And because Murivest is advisory-only, the counsel is undivided: we are the client’s adviser alone, engaged under written mandate. Positioning and allocation recommendations carry no transaction to win and no capital to raise — with listing, brokerage execution and closing routed through appropriately licensed U.S. professionals.',
];

const PREP = [
  'Market entry brief — target markets, asset classes and entry strategies, mapped against investor objectives and risk tolerance.',
  'Competitive positioning analysis — supply, demand, rents, cap rates and the competing buyer and tenant pools, documented market by market.',
  'Capital allocation framework — exposure across asset classes, markets and strategies, optimized for risk-adjusted return within portfolio constraints.',
  'Expansion roadmap — adjacent markets, new asset classes and portfolio augmentation opportunities, sequenced over a defined horizon.',
  'Scenario analysis — upside, downside and risk-adjusted outcomes for each major decision, before capital is committed.',
];

const LENS = [
  {
    label: 'Market Selection',
    desc: 'Which U.S. markets justify capital — weighed on depth, liquidity and competitive intensity.',
  },
  {
    label: 'Asset Class',
    desc: 'Which sectors fit the mandate — core, value-add or opportunistic, stated precisely.',
  },
  {
    label: 'Entry Structure',
    desc: 'How to enter — direct acquisition, joint venture or programmatic pipeline, with financing and tax considerations flagged for your own advisers.',
  },
  {
    label: 'Positioning',
    desc: 'How the asset or portfolio competes — against supply, pricing and the competing pools of buyers and tenants.',
  },
  {
    label: 'Capital Allocation',
    desc: 'How much, where, and in what order — risk-adjusted across markets and strategies within portfolio constraints.',
  },
  {
    label: 'Timing',
    desc: 'When to act — entry and exit windows tested against market cycles and scenario outcomes.',
  },
];

const SAFEGUARDS = [
  {
    title: 'Independent, under written mandate',
    desc: 'We advise the client alone. One client, one strategy — no listings to feed, no dual agency, no divided interests.',
  },
  {
    title: 'Decisions before transactions',
    desc: 'Recommendations serve the strategy, not a deal. Entry, positioning and allocation are decided on risk-adjusted return, nothing else.',
  },
  {
    title: 'Licensed execution',
    desc: 'Murivest is not a licensed U.S. real estate broker; listing, brokerage and closing are routed through appropriately licensed U.S. professionals.',
  },
  {
    title: 'Advisory-only discipline',
    desc: 'No pooled capital, no client funds held, no outcome guarantees. KYC/AML completed on all parties before engagement.',
  },
];

const FAQS = [
  {
    question: 'What does strategy advisory include?',
    answer:
      'U.S. market entry, expansion and competitive positioning: market selection, asset-class and entry-structure decisions, capital allocation and scenario analysis — delivered under one written mandate.',
  },
  {
    question: 'How is strategy advisory different from transaction advisory?',
    answer:
      'Transaction advisory executes a defined deal. Strategy advisory works above the deal line — which markets justify capital, how to enter and position, and when to act — so every transaction that follows serves the strategy.',
  },
  {
    question: 'Do you advise international investors entering the U.S.?',
    answer:
      'Yes. Cross-border mandates address the jurisdictional, financing and operational considerations of U.S. market entry; tax and legal questions are assessed with the client’s own tax and legal counsel.',
  },
  {
    question: 'How does a strategy mandate begin?',
    answer:
      'With a confidential consultation and a written mandate: objectives, risk tolerance, target markets and constraints — followed by market intelligence and competitive analysis before any recommendation is made.',
  },
  {
    question: 'Is Murivest a licensed U.S. real estate broker?',
    answer:
      'No. Murivest is an advisory firm; listing, brokerage execution and closing are carried out by appropriately licensed U.S. professionals working alongside the engagement.',
  },
  {
    question: 'Does Murivest pool capital or guarantee outcomes?',
    answer:
      'No. Murivest is purely advisory: we do not pool capital, hold client funds or guarantee outcomes. Strategic outcomes depend on market conditions and third parties.',
  },
];

const RELATED = [
  { label: 'Acquisition Advisory', href: '/usa/advisory/acquisition' },
  { label: 'Disposition Advisory', href: '/usa/advisory/disposition' },
  { label: 'Portfolio Advisory', href: '/usa/advisory/portfolio' },
  { label: 'Advisory Services', href: '/usa/advisory' },
];

/* ─── SHARED STYLES ───────────────────────────────────────────── */
const SEASONS = 'seasons'; // The Seasons display serif — see FONT_CSS above

const H2 = `${SEASONS} text-3xl md:text-4xl lg:text-[2.75rem] text-[#2C2C2C] leading-[1.15] tracking-[0.005em]`;
const H2_DARK = `${SEASONS} text-3xl md:text-4xl lg:text-[2.75rem] text-[#F8F7F4] leading-[1.15] tracking-[0.005em]`;
const CARD_TITLE = `${SEASONS} text-[1.3rem] lg:text-[1.4rem] leading-[1.3] mb-3`;
const BODY = 'tnr text-[14px] leading-[1.9] text-[#5A5A5A]';
const SECTION_PAD =
  'max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-24 lg:py-36';
const FOCUS =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B7355] focus-visible:ring-offset-2';
const BTN_DARK = `inline-flex items-center justify-center px-8 py-4 bg-[#F8F7F4] text-[#0B3D2E] text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#C9A87C] transition-colors duration-500 ${FOCUS} focus-visible:ring-offset-[#17251D]`;
const BTN_GHOST = `inline-flex items-center justify-center px-8 py-4 border border-white/40 text-[#F8F7F4] text-[11px] tracking-[0.2em] uppercase font-medium hover:border-[#C9A87C] hover:text-[#C9A87C] transition-colors duration-500 ${FOCUS} focus-visible:ring-offset-[#17251D]`;

/* ─── LOCAL PRIMITIVES ────────────────────────────────────────── */
function Eyebrow({
  children,
  dark = false,
}: {
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span className={`w-8 h-[1px] ${dark ? 'bg-[#C9A87C]' : 'bg-[#8B7355]'}`} />
      <p
        className={`text-[10px] tracking-[0.35em] uppercase font-medium ${
          dark ? 'text-[#C9A87C]' : 'text-[#8B7355]'
        }`}
      >
        {children}
      </p>
    </div>
  );
}

function TextLink({
  href,
  children,
  dark = false,
}: {
  href: string;
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase font-medium transition-colors duration-300 ${
        dark ? 'text-[#C9A87C] hover:text-white' : 'text-[#8B7355] hover:text-[#2C2C2C]'
      }`}
    >
      <span>{children}</span>
      <span className="w-6 h-[1px] bg-current group-hover:w-10 transition-all duration-300" />
    </Link>
  );
}

/* ─── STRUCTURED DATA ─────────────────────────────────────────── */
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': ORG_ID,
      name: 'Murivest Group Ltd',
      alternateName: ['Murivest', 'Murivest USA'],
      url: BASE,
      logo: `${BASE}/logo.png`,
      slogan: 'The Concierge of Capital',
      foundingDate: '2025',
      description: DESCRIPTION,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Nairobi',
        addressCountry: 'KE',
      },
      founder: {
        '@type': 'Person',
        name: 'Mark Muriithi',
        jobTitle: 'Founder and Chief Executive Officer',
      },
      areaServed: { '@type': 'Country', name: 'United States' },
      knowsAbout: [
        'U.S. market entry strategy',
        'Competitive positioning of commercial real estate',
        'Capital allocation advisory',
        'Real estate expansion planning',
        'Cross-border capital strategy',
        'Real estate scenario analysis',
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'Advisory Enquiries',
        email: 'capital@murivest.com',
        availableLanguage: ['English'],
      },
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: BASE,
      name: 'Murivest Group Ltd',
      publisher: { '@id': ORG_ID },
      inLanguage: 'en-US',
    },
    {
      '@type': 'WebPage',
      '@id': `${URL}#webpage`,
      url: URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: 'en-US',
      dateModified: LAST_REVIEWED,
      isPartOf: { '@id': WEBSITE_ID },
      publisher: { '@id': ORG_ID },
      breadcrumb: { '@id': `${URL}#breadcrumb` },
      mainEntity: { '@id': `${URL}#service` },
    },
    {
      '@type': 'Service',
      '@id': `${URL}#service`,
      name: 'Strategy Advisory',
      serviceType:
        'Strategic commercial real estate advisory for U.S. market entry, expansion and positioning',
      description:
        'Strategy advisory for investors and owners — market entry, competitive positioning, capital allocation, expansion planning, cross-border strategy and scenario analysis, delivered under written mandate.',
      url: URL,
      provider: { '@id': ORG_ID },
      areaServed: { '@type': 'Country', name: 'United States' },
      audience: {
        '@type': 'Audience',
        audienceType:
          'Institutional investors, family offices, private capital, international capital entering the U.S.',
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${URL}#breadcrumb`,
      itemListElement: CRUMBS.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        item: `${BASE}${c.path === '/' ? '' : c.path}`,
      })),
    },
    {
      '@type': 'ItemList',
      '@id': `${URL}#related`,
      name: 'Related Murivest services',
      itemListElement: RELATED.map((r, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Service',
          name: r.label,
          url: `${BASE}${r.href}`,
          provider: { '@id': ORG_ID },
          areaServed: { '@type': 'Country', name: 'United States' },
        },
      })),
    },
    {
      '@type': 'FAQPage',
      '@id': `${URL}#faq`,
      mainEntity: FAQS.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
  ],
};

/* ─── MAIN PAGE ───────────────────────────────────────────────── */
export default function StrategyAdvisoryPage() {
  return (
    <main
      className={`${jost.className} bg-[#F8F7F4] text-[#2C2C2C] antialiased selection:bg-[#8B7355]/20`}
    >
      {/* HERO MOTION + NON-GOOGLE FONTS */}
      <style dangerouslySetInnerHTML={{ __html: HERO_CSS }} />
      <style dangerouslySetInnerHTML={{ __html: FONT_CSS }} />

      {/* SCHEMA.ORG */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
        }}
      />

      {/* ═══════════════════════════════════════════════════════════
          HERO — the ONLY section set in Cinzel
      ═══════════════════════════════════════════════════════════ */}
      <section className="relative flex min-h-[76svh] flex-col overflow-hidden bg-[#17251D] text-white">
        <div aria-hidden="true" className="absolute inset-0">
          <video
            className="h-full w-full object-cover"
            src="/images/herous.mp4"
            poster={HERO_IMAGE}
            autoPlay
            muted
            loop
            playsInline
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#17251D]/85 via-[#17251D]/50 to-[#17251D]/95" />
        </div>

        <div className="relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col px-6 pt-16 pb-20 md:px-12 lg:px-16 lg:pt-20 lg:pb-24">
          <nav aria-label="Breadcrumb" className="mb-14 lg:mb-20">
            <ol className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] tracking-[0.25em] uppercase">
              {CRUMBS.map((c, i) => {
                const last = i === CRUMBS.length - 1;
                return (
                  <li key={c.path} className="flex items-center gap-3">
                    {last ? (
                      <span aria-current="page" className="text-white">
                        {c.name}
                      </span>
                    ) : (
                      <>
                        <Link
                          href={c.path}
                          className="text-[#C9A87C] hover:text-white transition-colors duration-300"
                        >
                          {c.name}
                        </Link>
                        <span aria-hidden="true" className="text-white/30">/</span>
                      </>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>

          <div className="mt-auto">
            <div className="hero-reveal">
              <p
                className={`${cinzel.className} text-sm sm:text-base uppercase tracking-[0.3em] text-[#C9A87C]`}
              >
                Murivest
                <span className={`${jost.className} ml-4 text-[10px] font-light tracking-[0.5em]`}>
                  United States
                </span>
              </p>
              <div className="mt-4 h-px w-16 bg-[#C9A87C]/60" />
            </div>

            <h1
              className={`${cinzel.className} hero-reveal mt-10 max-w-4xl text-3xl sm:text-5xl lg:text-[3.5rem] leading-[1.15] tracking-[0.01em] text-[#F8F7F4]`}
            >
              Strategy Advisory.
            </h1>

            <p
              className={`${SEASONS} italic hero-reveal mt-5 text-xl md:text-2xl leading-snug text-[#C9A87C]`}
            >
              Where to compete. How to compete. When to act.
            </p>

            <p className="hero-reveal-delayed tnr mt-7 max-w-2xl text-[15px] sm:text-[16px] leading-[1.9] text-white/80">
              Murivest advises investors and owners on U.S. commercial real estate
              strategy — from market entry and expansion to competitive
              positioning and capital allocation. We help clients define where to
              compete, how to compete, and when to act.
            </p>

            <div className="hero-reveal-delayed mt-10 flex flex-col gap-4 sm:flex-row">
              <Link href="/usa/contact" className={BTN_DARK}>
                Request a Mandate
              </Link>
              <Link href="/usa/advisory" className={BTN_GHOST}>
                All Advisory Services
              </Link>
            </div>

            <p className="hero-reveal-delayed mt-8 text-[10px] tracking-[0.3em] uppercase text-white/50">
              Advisory-only engagement · Written mandate · No pooled capital · KYC/AML verified · Not a licensed U.S. real estate broker
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          AT A GLANCE
      ═══════════════════════════════════════════════════════════ */}
      <section
        aria-label="Strategy advisory at a glance"
        className="bg-[#F8F7F4] text-[#2C2C2C] border-b border-[#E5E2DC]"
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-16 lg:py-20">
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {KEY_FACTS.map((f) => (
              <div
                key={f.label}
                className="text-center lg:text-left lg:border-l lg:border-[#E5E2DC] lg:pl-8 lg:first:border-l-0 lg:first:pl-0"
              >
                <dt
                  className={`${SEASONS} text-2xl sm:text-[1.7rem] md:text-3xl text-[#2C2C2C] mb-2 leading-[1.3]`}
                >
                  {f.value}
                </dt>
                <dd className="text-[11px] tracking-[0.2em] uppercase text-[#5A5A5A] font-medium">
                  {f.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          WHAT WE DO — six disciplines
      ═══════════════════════════════════════════════════════════ */}
      <section id="engagement" className="scroll-mt-24 bg-white border-b border-[#E5E2DC]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-16">
            <div className="lg:col-span-7">
              <Eyebrow>What We Do</Eyebrow>
              <h2 className={H2}>{WHAT_WE_DO.heading}</h2>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className={BODY}>{WHAT_WE_DO.intro}</p>
            </div>
          </div>

          <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#E5E2DC] border border-[#E5E2DC]">
            {DISCIPLINES.map((m, i) => (
              <li key={m.title} className="bg-[#F8F7F4] p-8 lg:p-10">
                <p className={`${SEASONS} text-4xl text-[#8B7355] mb-6`}>
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className={`${CARD_TITLE} text-[#2C2C2C]`}>{m.title}</h3>
                <p className="tnr text-[13.5px] leading-[1.8] text-[#5A5A5A]">
                  {m.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          EXECUTION DISCIPLINE
      ═══════════════════════════════════════════════════════════ */}
      <section id="execution" className="scroll-mt-24 bg-[#F8F7F4]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
            <div className="lg:col-span-7">
              <Eyebrow>Execution Discipline</Eyebrow>
              <h2 className={`${H2} mb-10`}>
                Most mandates start with a deal. Strategy starts before one
                exists.
              </h2>
              <p className="tnr text-[16px] leading-[1.9] text-[#2C2C2C] mb-6">
                {EXECUTION[0]}
              </p>
              <p className={`${BODY} mb-8`}>{EXECUTION[1]}</p>
              <TextLink href="/usa/advisory/portfolio">
                Pair It With Portfolio Advisory
              </TextLink>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white border border-[#E5E2DC] p-8 lg:p-10">
                <h3 className={`${CARD_TITLE} text-[#2C2C2C]`}>
                  What we prepare before a strategy mandate begins
                </h3>
                <ul className="mt-6 space-y-4">
                  {PREP.map((r) => (
                    <li key={r} className="flex gap-4">
                      <span
                        aria-hidden="true"
                        className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 bg-[#C9A87C]"
                      />
                      <span className="tnr text-[14px] leading-[1.8] text-[#5A5A5A]">
                        {r}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 pt-8 border-t border-[#E5E2DC]">
                  <TextLink href="/usa/contact">
                    Start With a Confidential Consultation
                  </TextLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          MID-PAGE CTA
      ═══════════════════════════════════════════════════════════ */}
      <section className="bg-[#17251D] text-white">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-16 lg:py-20 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <p
            className={`${SEASONS} max-w-2xl text-2xl md:text-3xl leading-[1.4] text-[#F8F7F4]`}
          >
            Where to compete, how to compete, when to act — decided before
            capital moves.{' '}
            <span className="text-[#C9A87C]">We advise on all three.</span>
          </p>
          <Link href="/usa/contact" className={`${BTN_DARK} shrink-0`}>
            Request a Mandate
          </Link>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          THE STRATEGY LENS
      ═══════════════════════════════════════════════════════════ */}
      <section id="lens" className="scroll-mt-24 bg-white border-b border-[#E5E2DC]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
            <div className="lg:col-span-4">
              <Eyebrow>The Strategy Lens</Eyebrow>
              <h2 className={H2}>
                Six decisions. Made in order.
              </h2>
              <p className={`${BODY} mt-8`}>
                Strategy is a sequence of decisions, not a document. Every
                strategy mandate works through the lenses below — and
                recommends only where the analysis supports the mandate’s
                objectives and risk tolerance.
              </p>
              <div className="w-16 h-[1px] bg-[#E5E2DC] mt-8 hidden lg:block" />
            </div>

            <div className="lg:col-span-8">
              {LENS.map((s) => (
                <div
                  key={s.label}
                  className="group flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 sm:gap-8 border-t border-[#E5E2DC] py-8 first:border-t-0 first:pt-0"
                >
                  <h3 className="sm:max-w-xs">
                    <span
                      className={`${SEASONS} text-2xl text-[#2C2C2C] group-hover:text-[#8B7355] transition-colors duration-300`}
                    >
                      {s.label}
                    </span>
                  </h3>
                  <p className="tnr text-[14px] leading-[1.75] text-[#5A5A5A] sm:max-w-md">
                    {s.desc}
                  </p>
                </div>
              ))}
              <div className="border-t border-[#E5E2DC] pt-8">
                <TextLink href="/usa/advisory/valuation">
                  Valuation &amp; Underwriting Support
                </TextLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          ENGAGEMENT SAFEGUARDS
      ═══════════════════════════════════════════════════════════ */}
      <section id="safeguards" className="scroll-mt-24 bg-[#17251D] text-white">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-16">
            <div className="lg:col-span-7">
              <Eyebrow dark>Engagement Safeguards</Eyebrow>
              <h2 className={H2_DARK}>
                Strategy counsel, without divided interests.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className="tnr text-[14px] leading-[1.9] text-white/70">
                Four safeguards govern every strategy mandate. They are what
                keep the advice independent — and keep it that way.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10">
            {SAFEGUARDS.map((p, i) => (
              <article
                key={p.title}
                className="group bg-[#17251D] p-8 lg:p-10 hover:bg-[#0B3D2E]/60 transition-colors duration-500"
              >
                <p className="text-[11px] tracking-[0.2em] text-[#C9A87C] font-medium mb-4">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className={`${CARD_TITLE} text-[#F8F7F4]`}>{p.title}</h3>
                <p className="tnr text-[13.5px] leading-[1.8] text-white/70">
                  {p.desc}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-14">
            <TextLink href="/governance" dark>
              Governance &amp; Mandate Standards
            </TextLink>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          FAQ
      ═══════════════════════════════════════════════════════════ */}
      <section id="faq" className="scroll-mt-24 bg-white border-t border-[#E5E2DC]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24">
            <div className="lg:col-span-4">
              <Eyebrow>Strategy Enquiries</Eyebrow>
              <h2 className={`${H2} mb-6`}>
                Strategy advisory: frequently asked questions
              </h2>
              <p className="tnr text-[14px] leading-[1.8] text-[#5A5A5A]">
                What the mandate covers, how entry and positioning decisions
                are made and how an engagement begins.
              </p>
            </div>

            <div className="lg:col-span-8">
              {FAQS.map((faq) => (
                <details key={faq.question} className="group border-b border-[#E5E2DC] py-6">
                  <summary
                    className={`list-none flex cursor-pointer items-start justify-between gap-4 [&::-webkit-details-marker]:hidden ${FOCUS}`}
                  >
                    <span
                      className={`${SEASONS} text-[17px] md:text-[18px] text-[#2C2C2C] leading-snug group-hover:text-[#8B7355] transition-colors duration-300`}
                    >
                      {faq.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-[#8B7355] text-lg leading-none mt-0.5 font-light group-open:rotate-45 transition-transform duration-300"
                    >
                      +
                    </span>
                  </summary>
                  <p className="tnr text-[14px] leading-[1.85] text-[#5A5A5A] mt-4 max-w-2xl">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          RELATED & NOTICE
      ═══════════════════════════════════════════════════════════ */}
      <section className="bg-[#F8F7F4] border-t border-[#E5E2DC]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-16 lg:py-24">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-24">
            <div>
              <p className="text-[10px] tracking-[0.35em] uppercase text-[#8B7355] font-medium mb-6">
                Continue Reading
              </p>
              <ul className="space-y-4">
                {RELATED.map((r) => (
                  <li key={r.href}>
                    <TextLink href={r.href}>{r.label}</TextLink>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.35em] uppercase text-[#8B7355] font-medium mb-6">
                Important Notice
              </p>
              <p className="tnr text-[12px] leading-[1.8] text-[#5A5A5A]">
                Murivest provides advisory services and is not a tax adviser,
                qualified intermediary, securities broker or licensed U.S.
                real estate broker. Listing, brokerage execution and closing
                are performed by appropriately licensed U.S. professionals;
                Murivest works alongside the client&rsquo;s own advisers, and tax,
                legal and jurisdictional considerations are assessed with the
                client&rsquo;s tax and legal counsel. Strategy engagements
                proceed under written mandate with KYC/AML completed on all
                parties; market conditions and third parties affect outcomes,
                and no outcome is guaranteed. This page is general information
                and not tax, legal or investment advice.
              </p>
              <p className="tnr text-[11px] text-[#5A5A5A]/70 mt-4 italic">
                Last reviewed <time dateTime={LAST_REVIEWED}>23 November 2026</time>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          CLOSING CTA
      ═══════════════════════════════════════════════════════════ */}
      <section className="bg-[#17251D] text-white">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-24 lg:py-32 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="w-8 h-[1px] bg-[#C9A87C]" />
            <p className="text-[10px] tracking-[0.35em] uppercase text-[#C9A87C] font-medium">
              Engage Murivest
            </p>
            <span className="w-8 h-[1px] bg-[#C9A87C]" />
          </div>
          <h2
            className={`${SEASONS} mx-auto max-w-3xl text-3xl md:text-4xl lg:text-[2.75rem] text-[#F8F7F4] leading-[1.2]`}
          >
            Engage Murivest on your strategy.
          </h2>
          <p className="tnr mx-auto mt-8 max-w-2xl text-[14px] leading-[1.9] text-white/70">
            Whether acquiring, disposing, or sourcing capital, our team is
            ready to advise. Start with a confidential consultation.
          </p>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/usa/contact" className={BTN_DARK}>
              Request a Mandate
            </Link>
            <Link href="/usa/advisory" className={BTN_GHOST}>
              All Advisory Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}