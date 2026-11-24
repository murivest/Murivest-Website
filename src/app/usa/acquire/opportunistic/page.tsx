/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — USA OPPORTUNISTIC ACQUISITIONS PAGE (fully revised)

   Design system: aligned 1:1 with the revised USA homepage, About page and
   Off-Market page.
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
import { Zap, GitBranch, Gauge, ShieldCheck } from 'lucide-react';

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
const PATH = '/usa/acquire/opportunistic';
const URL = `${BASE}${PATH}`;
const ORG_ID = `${BASE}/#organization`;
const WEBSITE_ID = `${BASE}/#website`;
const LAST_REVIEWED = '2026-11-21';
const HERO_IMAGE =
  'https://images.pexels.com/photos/12589487/pexels-photo-12589487.jpeg?auto=compress&cs=tinysrgb&w=1920';

const TITLE =
  'Opportunistic Acquisitions | Murivest USA — U.S. Commercial Real Estate';
const DESCRIPTION =
  'Opportunistic acquisition advisory for complex, time-sensitive and structurally mispriced U.S. commercial real estate — conviction pricing, downside-first underwriting and execution speed.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'opportunistic real estate acquisitions',
    'opportunistic commercial real estate USA',
    'opportunistic buy-side advisory',
    'distressed asset acquisition advisory',
    'recapitalization real estate',
    'conviction pricing real estate',
    'downside-first underwriting',
    'institutional opportunistic mandate',
    'family office opportunistic real estate',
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
        alt: 'Murivest USA — opportunistic commercial real estate acquisition advisory',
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
  { name: 'Opportunistic Acquisitions', path: PATH },
];

const KEY_FACTS = [
  { value: 'Downside-First', label: 'Worst-case modeled before commitment' },
  { value: 'Pre-Positioned', label: 'Capital coordinated before situations arise' },
  { value: 'Complexity-Priced', label: 'Structures underwritten line by line' },
  { value: 'Advisory-Only', label: 'No pooled capital · KYC/AML verified' },
];

const EDGE = [
  {
    icon: Zap,
    title: 'Speed & Certainty',
    desc: 'Opportunistic situations reward buyers who can move decisively. We compress diligence and structuring timelines without sacrificing discipline — readiness, not haste, is what wins a quiet negotiation.',
  },
  {
    icon: GitBranch,
    title: 'Structural Complexity',
    desc: 'Distressed debt attachments, entitlements, ground leases, fractured ownership — situations most buyers discount because they cannot price the complexity. Complexity is our underwriting surface, not our obstacle.',
  },
  {
    icon: Gauge,
    title: 'Conviction Pricing',
    desc: 'Where the market applies a wide bid-ask gap, we anchor to fundamental value and structure around it rather than following the consensus. The discount is earned by understanding the situation better.',
  },
  {
    icon: ShieldCheck,
    title: 'Downside-First Underwriting',
    desc: 'Higher return targets demand stricter downside testing. We model the worst-case path explicitly — rents, capex, carry, exit — before any commitment to the thesis is made.',
  },
];

const OPERATE = [
  `Opportunistic does not mean indiscriminate. The highest-return situations are also the most capable of destroying capital when underwritten loosely. We bring the same downside-first culture to opportunistic deals that we bring to core — applied with the speed and structuring creativity the situation demands.`,
  `Capital readiness is the differentiator. We coordinate with our capital introduction and equity practices so that when a situation appears, the capital is pre-positioned rather than still being sourced — the difference between a bid and a credible one.`,
];

const SITUATIONS = [
  'Time-sensitive sales and negotiated resolutions.',
  'Structurally complex ownership or capital stacks.',
  'Assets requiring recapitalization or repositioning capital.',
  'Mispriced assets in dislocated or transitional submarkets.',
];

const PROCESS = [
  {
    title: 'Mandate',
    desc: 'Return targets, basis tolerance, risk appetite and complexity budget are documented in writing before origination begins. The mandate defines what opportunistic means for your capital.',
  },
  {
    title: 'Origination',
    desc: 'We source disorder directly — time-pressured owners, dislocated submarkets, fractured capital stacks — through principal-level relationships rather than broadcast lists.',
  },
  {
    title: 'Underwriting',
    desc: 'The worst-case path is modeled explicitly before the upside is considered. Complexity is priced line by line — ground leases, entitlements, debt attachments — not assumed away.',
  },
  {
    title: 'Execution',
    desc: 'We structure around the situation and compress timelines without sacrificing diligence, carrying the negotiation quietly to close alongside your counsel and licensed professionals.',
  },
];

const DISCIPLINE = [
  {
    title: 'Worst-case first',
    desc: 'The downside path is modeled explicitly and priced before any upside scenario is entertained.',
  },
  {
    title: 'Complexity priced, not assumed',
    desc: 'Ground leases, entitlements, debt attachments and fractured ownership are underwritten line by line.',
  },
  {
    title: 'Capital pre-positioned',
    desc: 'Equity and debt are coordinated with our capital practices in advance, so readiness never becomes haste.',
  },
  {
    title: 'Advisory-only discipline',
    desc: 'Murivest does not pool capital, hold client funds or guarantee outcomes. Engagements proceed under written mandate, with KYC/AML completed on all parties.',
  },
];

const STRATEGIES = [
  {
    label: 'Off-Market',
    href: '/usa/acquire/off-market',
    desc: 'Quiet, pre-competitive access that never reaches the open market.',
  },
  {
    label: 'Distressed',
    href: '/usa/acquire/distressed',
    desc: 'Capital events, workouts and receivership sales requiring certainty of close.',
  },
  {
    label: 'Value-Add',
    href: '/usa/acquire/value-add',
    desc: 'A defined upside plan: repositioning, renovation or management gains.',
  },
  {
    label: 'Recapitalization',
    href: '/usa/capital/recapitalization',
    desc: 'New capital structures for assets and sponsors in transition.',
  },
];

const FAQS = [
  {
    question: 'What counts as an opportunistic acquisition?',
    answer:
      'Any situation where the return is earned from complexity, time pressure or dislocation rather than from a stable, fully priced asset: negotiated rescues, fractured ownership, mispriced assets in transitional submarkets, or structures most buyers cannot underwrite.',
  },
  {
    question: 'How is opportunistic different from distressed?',
    answer:
      'The two overlap. Distressed situations arise from seller or capital distress — workouts, receiverships, forced sales. Opportunistic is broader: it also covers complexity and mispricing without distress. Many mandates straddle both, and we map the right framing to the situation.',
  },
  {
    question: 'How quickly can Murivest move on a situation?',
    answer:
      'Quickly, because of readiness rather than haste: mandates are documented in advance, capital is pre-positioned with our capital practices, and diligence is compressed without skipping the downside-first underwriting that protects the thesis.',
  },
  {
    question: 'How do you underwrite downside on high-return deals?',
    answer:
      'The worst-case path is modeled explicitly before commitment — rents, rollover, capex, carry and exit — and leverage is tested against the underwriting rather than the other way round. Higher return targets receive stricter testing, not looser.',
  },
  {
    question: 'Does Murivest invest its own capital or pool investor capital?',
    answer:
      'No. Murivest is purely advisory: we do not pool capital, hold client funds or guarantee outcomes. Clients transact through their own vehicles, with their own counsel and appropriately licensed U.S. professionals.',
  },
  {
    question: 'Who can engage Murivest for opportunistic mandates?',
    answer:
      'Institutional investors, family offices and private principals whose mandate can genuinely price complexity and act with speed. Every engagement begins with a written mandate and completed KYC/AML before any situation is pursued.',
  },
];

const RELATED = [
  { label: 'Off-Market Acquisitions', href: '/usa/acquire/off-market' },
  { label: 'Distressed Acquisition Advisory', href: '/usa/acquire/distressed' },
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
        'Opportunistic acquisition advisory',
        'Off-market acquisition advisory',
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
      name: 'Opportunistic Acquisition Advisory',
      serviceType: 'Opportunistic buy-side sourcing and acquisition advisory',
      description:
        'Acquisition advisory for complex, time-sensitive and structurally mispriced U.S. commercial real estate for institutional investors, family offices and private principals.',
      url: URL,
      provider: { '@id': ORG_ID },
      areaServed: { '@type': 'Country', name: 'United States' },
      audience: {
        '@type': 'Audience',
        audienceType: 'Institutional investors, family offices, private principals',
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
export default function OpportunisticPage() {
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
              Opportunistic Acquisitions.
            </h1>

            <p
              className={`${SEASONS} italic hero-reveal mt-5 text-xl md:text-2xl leading-snug text-[#C9A87C]`}
            >
              Conviction, structure and speed — where others see disorder.
            </p>

            <p className="hero-reveal-delayed tnr mt-7 max-w-2xl text-[15px] sm:text-[16px] leading-[1.9] text-white/80">
              Opportunistic returns are generated where others see disorder —
              time pressure, structural complexity, or mispricing born of forced
              circumstances. Murivest sources these situations and brings the
              conviction, structuring capability and execution speed required to
              capture them, under a written mandate with the downside tested
              first.
            </p>

            <div className="hero-reveal-delayed mt-10 flex flex-col gap-4 sm:flex-row">
              <Link href="/usa/contact" className={BTN_DARK}>
                Discuss an Opportunistic Mandate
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
        aria-label="Opportunistic advisory at a glance"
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
          THE OPPORTUNISTIC EDGE
      ═══════════════════════════════════════════════════════════ */}
      <section id="edge" className="scroll-mt-24 bg-white border-b border-[#E5E2DC]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-16">
            <div className="lg:col-span-7">
              <Eyebrow>The Opportunistic Edge</Eyebrow>
              <h2 className={H2}>Where conviction meets execution.</h2>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className={BODY}>
                Opportunistic acquisition rewards buyers who can understand a
                situation faster and structure around it more creatively than
                the field. That is our function.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#E5E2DC] border border-[#E5E2DC]">
            {EDGE.map((item) => (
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
          HOW WE OPERATE
      ═══════════════════════════════════════════════════════════ */}
      <section id="operate" className="scroll-mt-24 bg-[#F8F7F4]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
            <div className="lg:col-span-7">
              <Eyebrow>How We Operate</Eyebrow>
              <h2 className={`${H2} mb-10`}>
                Discipline is what makes aggression safe.
              </h2>
              <p className="tnr text-[16px] leading-[1.9] text-[#2C2C2C] mb-6">
                {OPERATE[0]}
              </p>
              <p className={`${BODY} mb-8`}>{OPERATE[1]}</p>
              <TextLink href="/usa/capital/capital-introduction">
                Pre-Position Your Capital
              </TextLink>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white border border-[#E5E2DC] p-8 lg:p-10">
                <h3 className={`${CARD_TITLE} text-[#2C2C2C]`}>
                  Situations we pursue
                </h3>
                <ul className="mt-6 space-y-4">
                  {SITUATIONS.map((r) => (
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
                  <TextLink href="/usa/capital">Pair with capital advisory</TextLink>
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
            Opportunistic returns are not found. They are underwritten.{' '}
            <span className="text-[#C9A87C]">Readiness is the edge.</span>
          </p>
          <Link href="/usa/contact" className={`${BTN_DARK} shrink-0`}>
            Discuss an Opportunistic Mandate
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
                From mandate to close, underwritten for the worst case first.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className={BODY}>
                Every opportunistic engagement follows the same four stages —
                the same governance model applied across all Murivest mandates.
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
          DISCIPLINE SAFEGUARDS
      ═══════════════════════════════════════════════════════════ */}
      <section id="discipline" className="scroll-mt-24 bg-[#17251D] text-white">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-16">
            <div className="lg:col-span-7">
              <Eyebrow dark>Discipline Safeguards</Eyebrow>
              <h2 className={H2_DARK}>
                Discipline is what makes aggression safe.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className="tnr text-[14px] leading-[1.9] text-white/70">
                Four safeguards apply to every opportunistic mandate, whatever
                the return target. They are the reason our conviction pricing
                survives contact with the situation.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10">
            {DISCIPLINE.map((p, i) => (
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
                Opportunistic intersects with everything we do.
              </h2>
              <p className={`${BODY} mt-8`}>
                Many opportunistic mandates overlap with distressed situations
                or value-add execution — and almost all of them require capital
                that is ready before the situation arises.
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
              <Eyebrow>Opportunistic Enquiries</Eyebrow>
              <h2 className={`${H2} mb-6`}>
                Opportunistic acquisitions: frequently asked questions
              </h2>
              <p className="tnr text-[14px] leading-[1.8] text-[#5A5A5A]">
                What opportunistic means here, how risk is governed and who it
                is for.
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
                Opportunistic strategies involve elevated risk and are
                appropriate only for capital that can bear the loss of the
                entire investment; no outcome is guaranteed. This page is
                general information and not tax, legal or investment advice.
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
            The disorder is the discount.
          </h2>
          <p className="tnr mx-auto mt-8 max-w-2xl text-[14px] leading-[1.9] text-white/70">
            If your mandate can price complexity and act with speed, we will
            source and structure around it — quietly, and on your behalf alone.
          </p>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/usa/contact" className={BTN_DARK}>
              Discuss an Opportunistic Mandate
            </Link>
            <Link href="/usa/capital/capital-introduction" className={BTN_GHOST}>
              Pre-Position Capital
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}