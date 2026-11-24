/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — USA VALUE-ADD ACQUISITIONS PAGE (fully revised)

   Design system: aligned 1:1 with the revised USA homepage, About page,
   Off-Market, Opportunistic and Stabilized acquire pages.
   Fonts:   Cinzel 400 (HERO ONLY — wordmark + H1) via next/font/google.
            The Seasons (all headings outside the hero) — licensed display
            serif by My Creative Land; NOT on Google Fonts or any free CDN,
            so it is self-hosted via @font-face with a serif fallback stack.
            Times New Roman (all paragraphs / body copy) — system font.
            Jost 300/400 (eyebrows, labels, buttons, breadcrumb, FAQ chrome).
   Palette: hero #17251D · ivory #F8F7F4 · border #E5E2DC · ink #2C2C2C ·
            muted #5A5A5A · bronze #8B7355 · gold #C9A87C · deep green #0B3D2E.
   Motifs:  hairline gap-px grids · gold-rule eyebrows · hero-reveal motion ·
            details/summary FAQ with rotating gold tick.
   Compliance: advisory-only · no pooled capital · buy-side only under
            written mandate · KYC/AML · not a licensed US real estate broker.
─────────────────────────────────────────────────────────────────────────────── */

import { Cinzel, Jost } from 'next/font/google';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Wrench, TrendingUp, Layers, ShieldAlert } from 'lucide-react';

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

/* ─── HERO MOTION (same as homepage & About; safe if globals.css defines it too) ─── */
const HERO_CSS = `
@keyframes mrFadeUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
.hero-reveal { animation: mrFadeUp .9s cubic-bezier(.25,.1,.25,1) .05s both; }
.hero-reveal-delayed { animation: mrFadeUp .9s cubic-bezier(.25,.1,.25,1) .3s both; }
@media (prefers-reduced-motion: reduce) {
  .hero-reveal, .hero-reveal-delayed { animation: none; }
}`;

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/acquire/value-add';
const URL = `${BASE}${PATH}`;
const ORG_ID = `${BASE}/#organization`;
const WEBSITE_ID = `${BASE}/#website`;
const LAST_REVIEWED = '2026-11-21';
const HERO_IMAGE =
  'https://images.pexels.com/photos/12589487/pexels-photo-12589487.jpeg?auto=compress&cs=tinysrgb&w=1920';

const TITLE =
  'Value-Add Acquisitions | Murivest USA — U.S. Commercial Real Estate';
const DESCRIPTION =
  'Value-add acquisition advisory for U.S. commercial real estate with a defined improvement thesis — repositioning, lease-up and operational gains underwritten with the upside held at a discount.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'value-add acquisitions',
    'value-add commercial real estate',
    'value-add real estate advisory USA',
    'repositioning real estate advisory',
    'lease-up acquisition advisory',
    'NOI growth real estate strategy',
    'basis recovery real estate',
    'institutional value-add mandate',
    'family office value-add real estate',
    'buy-side acquisition advisory USA',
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
        alt: 'Murivest USA — value-add commercial real estate acquisition advisory',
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
  { name: 'Acquire', path: '/usa/acquire' },
  { name: 'Value-Add Acquisitions', path: PATH },
];

const KEY_FACTS = [
  { value: 'Plan-Led', label: 'Return earned by execution, not appreciation' },
  { value: 'Cost-Tested', label: 'Improvement budget underwritten with contingency' },
  { value: 'Exit-Benchmarked', label: 'Refinance or sale basis vs. stabilised comps' },
  { value: 'Advisory-Only', label: 'No pooled capital · KYC/AML verified' },
];

const THESIS = [
  {
    icon: Wrench,
    title: 'Physical Repositioning',
    desc: 'Assets where targeted capital expenditure — renovation, re-tenanting, amenitisation — unlocks a step-change in net operating income and recovers basis.',
  },
  {
    icon: TrendingUp,
    title: 'Lease-Up & Re-Leasing',
    desc: 'Stabilisation of in-place vacancy or near-term rollover through an active leasing strategy, executed through operator and broker relationships we already maintain.',
  },
  {
    icon: Layers,
    title: 'Operational Improvement',
    desc: 'Expense restructuring, management transition or operational realignment that improves yield without relying on market appreciation alone.',
  },
  {
    icon: ShieldAlert,
    title: 'Defined Downside',
    desc: 'The cost and execution risk of the improvement plan are underwritten explicitly — the thesis must hold even if the upside is only partially realised.',
  },
];

const EXECUTION = [
  'Value-add is where sourcing and underwriting converge most intensely. The entry only works if the improvement plan is realistic, costed and executable by a known team. We pressure-test the operator, the budget and the lease-up assumptions before recommending a basis — and we model the return holding the upside at a discount.',
  'Capital structure matters more here than in any other strategy: the right leverage and timeline can make or break a value-add return. We coordinate closely with our capital advisory practice so the financing is aligned with the execution plan, not negotiated against it.',
];

const EVALUATION = [
  'A costed capital plan with contingency and a realistic timeline.',
  'Lease-up or re-leasing assumptions benchmarked to market absorption.',
  'Operator capability and alignment of incentives.',
  'Refinance or exit basis supported by stabilised comparables.',
];

const PROCESS = [
  {
    title: 'Mandate',
    desc: 'Execution appetite, risk tolerance, leverage parameters and hold horizon are documented in writing. The mandate defines what value-add means for your capital before any thesis is screened.',
  },
  {
    title: 'Origination',
    desc: 'We source assets with a visible improvement thesis — vacancy, deferred capex, dated positioning, mismanagement — through principal-level relationships rather than broadcast lists.',
  },
  {
    title: 'Underwriting',
    desc: 'The improvement plan is costed line by line with contingency, lease-up is benchmarked to absorption, and the return is modeled holding the upside at a discount.',
  },
  {
    title: 'Execution',
    desc: 'The plan is carried through acquisition, works and lease-up alongside your operator and counsel, with the exit or refinance basis tested against stabilised comparables before commitment.',
  },
];

const SAFEGUARDS = [
  {
    title: 'Plan costed, not promised',
    desc: 'Every improvement line is budgeted with contingency and a realistic timeline before a basis is recommended.',
  },
  {
    title: 'Upside held at a discount',
    desc: 'Returns are modeled with the lease-up or repositioning outcome only partially realised. A thesis that fails that test is declined.',
  },
  {
    title: 'Operator before asset',
    desc: 'The plan is only as good as its execution: operator capability and incentive alignment are diligenced before the basis is defended.',
  },
  {
    title: 'Advisory-only discipline',
    desc: 'Murivest does not pool capital, hold client funds or guarantee outcomes. Engagements proceed under written mandate, with KYC/AML completed on all parties.',
  },
];

const STRATEGIES = [
  {
    label: 'Stabilized Assets',
    href: '/usa/acquire/stabilized',
    desc: 'Core, income-producing assets with durable in-place cash flow.',
  },
  {
    label: 'Opportunistic',
    href: '/usa/acquire/opportunistic',
    desc: 'Complexity, time pressure and dislocation, priced with conviction.',
  },
  {
    label: 'Distressed',
    href: '/usa/acquire/distressed',
    desc: 'Capital events, workouts and receivership sales requiring certainty of close.',
  },
  {
    label: 'Off-Market',
    href: '/usa/acquire/off-market',
    desc: 'Quiet, pre-competitive access that never reaches the open market.',
  },
];

const FAQS = [
  {
    question: 'What counts as a value-add acquisition?',
    answer:
      'Any acquisition whose return depends on a defined, costed improvement plan — physical repositioning, lease-up of vacancy, or operational realignment — rather than on market appreciation. The thesis must be specific enough to underwrite line by line.',
  },
  {
    question: 'How is value-add different from opportunistic?',
    answer:
      'Value-add has a known, budgeted path to higher income; opportunistic earns its return from complexity, dislocation or time pressure. Value-add sits between stabilised core and opportunistic on the risk spectrum, and mandates often lean toward one neighbour or the other.',
  },
  {
    question: 'How do you underwrite the improvement plan?',
    answer:
      'Line by line, with contingency and a realistic timeline. Lease-up assumptions are benchmarked to market absorption, operator capability and incentives are diligenced, and the exit or refinance basis is tested against stabilised comparables.',
  },
  {
    question: 'What happens if the upside only partially materialises?',
    answer:
      'The underwriting holds the upside at a discount by design: the thesis must survive with only part of the improvement realised. If it cannot pass that test, we do not recommend the basis — the plan is the asset, so a weak plan disqualifies the entry.',
  },
  {
    question: 'How does capital structure affect a value-add return?',
    answer:
      'Decisively. Leverage and timeline can make or break the return, so we coordinate with our capital advisory practice to align the financing with the execution plan before the acquisition is structured.',
  },
  {
    question: 'Does Murivest pool capital or co-invest alongside clients?',
    answer:
      'No. Murivest is purely advisory: we do not pool capital, hold client funds or guarantee outcomes. Clients transact through their own vehicles, with their own counsel and appropriately licensed U.S. professionals.',
  },
];

const RELATED = [
  { label: 'Stabilized Asset Acquisitions', href: '/usa/acquire/stabilized' },
  { label: 'Opportunistic Acquisitions', href: '/usa/acquire/opportunistic' },
  { label: 'Capital Markets & Financing', href: '/usa/capital' },
  { label: 'About Murivest USA', href: '/usa/about' },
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
        'Value-add acquisition advisory',
        'Commercial repositioning and lease-up strategy',
        'Multifamily apartment investment',
        'Commercial real estate advisory',
        'Cross-border real estate investment',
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
      name: 'Value-Add Acquisition Advisory',
      serviceType: 'Value-add buy-side acquisition advisory',
      description:
        'Acquisition advisory for U.S. commercial real estate with a defined, underwritable improvement thesis — physical, operational or leasing-led — for institutional investors, family offices and private capital.',
      url: URL,
      provider: { '@id': ORG_ID },
      areaServed: { '@type': 'Country', name: 'United States' },
      audience: {
        '@type': 'Audience',
        audienceType:
          'Institutional investors, family offices, private principals',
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
      '@id': `${URL}#strategies`,
      name: 'Related acquisition strategies',
      itemListElement: STRATEGIES.map((s, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Service',
          name: s.label,
          url: `${BASE}${s.href}`,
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
export default function ValueAddPage() {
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
              Value-Add Acquisitions.
            </h1>

            <p
              className={`${SEASONS} italic hero-reveal mt-5 text-xl md:text-2xl leading-snug text-[#C9A87C]`}
            >
              The plan is the asset — and the plan must be defensible.
            </p>

            <p className="hero-reveal-delayed tnr mt-7 max-w-2xl text-[15px] sm:text-[16px] leading-[1.9] text-white/80">
              Value-add returns are earned through execution, not appreciation.
              Murivest sources U.S. commercial real estate with a clear,
              underwritable improvement thesis — physical, operational or
              leasing-led — and structures the acquisition around the cost and
              risk of delivering it. We advise the buyer alone, under written
              mandate: no pooled capital, no sell-side book, no hope underwriting.
            </p>

            <div className="hero-reveal-delayed mt-10 flex flex-col gap-4 sm:flex-row">
              <Link href="/usa/contact" className={BTN_DARK}>
                Discuss a Value-Add Mandate
              </Link>
              <Link href="/usa/acquire" className={BTN_GHOST}>
                All Acquisition Strategies
              </Link>
            </div>

            <p className="hero-reveal-delayed mt-8 text-[10px] tracking-[0.3em] uppercase text-white/50">
              Advisory-only engagement · No pooled capital · Written mandate · KYC/AML verified
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          AT A GLANCE
      ═══════════════════════════════════════════════════════════ */}
      <section
        aria-label="Value-add acquisition advisory at a glance"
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
          THE VALUE-ADD THESIS
      ═══════════════════════════════════════════════════════════ */}
      <section id="thesis" className="scroll-mt-24 bg-white border-b border-[#E5E2DC]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-16">
            <div className="lg:col-span-7">
              <Eyebrow>The Value-Add Thesis</Eyebrow>
              <h2 className={H2}>
                Underwriting the plan, not the promise.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className={BODY}>
                A credible value-add deal has a specific, costed and
                time-bound path to improved net operating income. We underwrite
                that path before we underwrite the upside.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#E5E2DC] border border-[#E5E2DC]">
            {THESIS.map((item) => (
              <article
                key={item.title}
                className="group bg-[#F8F7F4] p-8 lg:p-10 hover:bg-white transition-colors duration-500"
              >
                <div className="flex h-11 w-11 items-center justify-center border border-[#E5E2DC] bg-white text-[#8B7355] mb-6">
                  <item.icon size={20} strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h3 className={`${CARD_TITLE} text-[#2C2C2C] group-hover:text-[#8B7355] transition-colors duration-300`}>
                  {item.title}
                </h3>
                <p className="tnr text-[13.5px] leading-[1.8] text-[#5A5A5A] mb-6">
                  {item.desc}
                </p>
              </article>
            ))}
          </div>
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
                The plan is the asset — so the plan must be defensible.
              </h2>
              <p className="tnr text-[16px] leading-[1.9] text-[#2C2C2C] mb-6">
                {EXECUTION[0]}
              </p>
              <p className={`${BODY} mb-8`}>{EXECUTION[1]}</p>
              <TextLink href="/usa/capital/equity">Align the Capital Structure</TextLink>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white border border-[#E5E2DC] p-8 lg:p-10">
                <h3 className={`${CARD_TITLE} text-[#2C2C2C]`}>
                  What we evaluate before recommending basis
                </h3>
                <ul className="mt-6 space-y-4">
                  {EVALUATION.map((r) => (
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
                  <TextLink href="/usa/capital/equity">Explore Equity Financing</TextLink>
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
            The market does not create value-add returns. Execution does.{' '}
            <span className="text-[#C9A87C]">Underwrite the plan first.</span>
          </p>
          <Link href="/usa/contact" className={`${BTN_DARK} shrink-0`}>
            Discuss a Value-Add Mandate
          </Link>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          PROCESS
      ═══════════════════════════════════════════════════════════ */}
      <section id="process" className="scroll-mt-24 bg-white border-b border-[#E5E2DC]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-16">
            <div className="lg:col-span-7">
              <Eyebrow>The Engagement</Eyebrow>
              <h2 className={H2}>
                From mandate to close, with the upside discounted.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className={BODY}>
                Every value-add engagement follows the same four stages — the
                same governance model applied across all Murivest mandates.
              </p>
            </div>
          </div>

          <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#E5E2DC] border border-[#E5E2DC]">
            {PROCESS.map((m, i) => (
              <li key={m.title} className="bg-[#F8F7F4] p-8 lg:p-10">
                <p className={`${SEASONS} text-4xl text-[#8B7355] mb-6`}>
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className={`${CARD_TITLE} text-[#2C2C2C]`}>{m.title}</h3>
                <p className="tnr text-[13.5px] leading-[1.8] text-[#5A5A5A]">
                  {m.desc}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          EXECUTION SAFEGUARDS
      ═══════════════════════════════════════════════════════════ */}
      <section id="safeguards" className="scroll-mt-24 bg-[#17251D] text-white">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-16">
            <div className="lg:col-span-7">
              <Eyebrow dark>Execution Safeguards</Eyebrow>
              <h2 className={H2_DARK}>
                The thesis must hold with the upside discounted.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className="tnr text-[14px] leading-[1.9] text-white/70">
                Four safeguards govern every value-add mandate. They are how a
                plan stays an underwriting — not a hope.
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
              Governance & Mandate Standards
            </TextLink>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          ADJACENT STRATEGIES
      ═══════════════════════════════════════════════════════════ */}
      <section id="strategies" className="scroll-mt-24 bg-[#F8F7F4]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
            <div className="lg:col-span-4">
              <Eyebrow>Adjacent Strategies</Eyebrow>
              <h2 className={H2}>
                One point on the risk spectrum.
              </h2>
              <p className={`${BODY} mt-8`}>
                Value-add sits between stabilised core and opportunistic.
                Depending on execution risk, a mandate may lean toward either
                neighbour — sourced through the same relationship network and
                governed by the same standards.
              </p>
              <div className="w-16 h-[1px] bg-[#E5E2DC] mt-8 hidden lg:block" />
            </div>

            <div className="lg:col-span-8">
              {STRATEGIES.map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  className="group flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 sm:gap-8 border-t border-[#E5E2DC] py-8 first:border-t-0 first:pt-0"
                >
                  <h3 className="sm:max-w-md">
                    <span
                      className={`${SEASONS} text-2xl text-[#2C2C2C] group-hover:text-[#8B7355] transition-colors duration-300`}
                    >
                      {s.label}
                    </span>
                  </h3>
                  <p className="tnr text-[14px] leading-[1.75] text-[#5A5A5A] sm:max-w-sm">
                    {s.desc}
                  </p>
                </Link>
              ))}
              <div className="border-t border-[#E5E2DC] pt-8">
                <TextLink href="/usa/acquire">All Acquisition Strategies</TextLink>
              </div>
            </div>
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
              <Eyebrow>Value-Add Enquiries</Eyebrow>
              <h2 className={`${H2} mb-6`}>
                Value-add acquisitions: frequently asked questions
              </h2>
              <p className="tnr text-[14px] leading-[1.8] text-[#5A5A5A]">
                What qualifies as value-add, how the plan is underwritten and
                who the strategy is for.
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
                qualified intermediary, securities broker or licensed US real
                estate broker. It works alongside the investor&rsquo;s own
                advisers and appropriately licensed US professionals.
                Value-add strategies depend on execution: costs, timelines and
                lease-up outcomes can vary materially from plan, income and
                valuation can be impaired, and no outcome is guaranteed. This
                page is general information and not tax, legal or investment
                advice.
              </p>
              <p className="tnr text-[11px] text-[#5A5A5A]/70 mt-4 italic">
                Last reviewed <time dateTime={LAST_REVIEWED}>21 November 2026</time>.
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
            Bring the thesis. We will underwrite the plan and source the asset.
          </h2>
          <p className="tnr mx-auto mt-8 max-w-2xl text-[14px] leading-[1.9] text-white/70">
            If you have a defined improvement plan, we will source against it
            and align the capital to execute — on your behalf alone.
          </p>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/usa/contact" className={BTN_DARK}>
              Discuss a Value-Add Mandate
            </Link>
            <Link href="/usa/capital/equity" className={BTN_GHOST}>
              Explore Equity Financing
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
