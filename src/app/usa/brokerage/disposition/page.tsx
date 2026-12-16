/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — USA DISPOSITION BROKERAGE PAGE (fully revised)

   Design system: aligned 1:1 with the revised USA homepage, About page,
   Advisory hub, Acquisition Advisory, Disposition Advisory, Portfolio
   Advisory, Strategy Advisory, Valuation Advisory and Acquisition
   Brokerage — the portfolio, strategy and acquisition-brokerage pages are
   the structural twins of this file.
   Fonts:   Cinzel 400 (HERO ONLY — wordmark + H1) via next/font/google.
            The Seasons (all headings outside the hero) — licensed display
            serif by My Creative Land; NOT on Google Fonts or any free CDN,
            so it is self-hosted via @font-face with a serif fallback stack.
            Times New Roman (all paragraphs / body copy) — system font.
            Jost 300/400 (eyebrows, labels, buttons, breadcrumb, FAQ chrome).
   Palette: hero #17251D · ivory #F8F7F4 · border #E5E2DC · ink #2C2C2C ·
            muted #5A5A5A · bronze #8B7355 · gold #C9A87C · deep green #0B3D2E.
   Motifs:  hairline gap-px grids · gold-rule eyebrows · hero-reveal motion ·
            numbered stages · details/summary FAQ with rotating tick.
   Fixes vs. previous version: the old shared Section/SectionHeading/Eyebrow
            and CTABanner components (and the SITE lib import) are removed —
            the page is now fully self-contained on the Murivest design
            system. Off-palette surfaces (the dark-green legacy hero, legacy
            borders and muted grays, the legacy gold text token, rounded-xl
            cards, generic font-serif) are replaced with the brand palette.
            The broken canonical URL (a stray quote inside the template
            literal) is fixed. Metadata, JSON-LD (Organization / WebSite /
            WebPage / Service / Breadcrumb / FAQPage), at-a-glance strip,
            execution discipline, disposition lens, safeguards, FAQ and
            closing CTA are added to twin parity. The hero introduction, the
            What-We-Do block, all six disposition stages and the closing CTA
            lines are preserved verbatim.
   Compliance: advisory-led seller representation · brokerage execution routed
            through licensed broker relationships where required · written
            mandate · no pooled capital / client funds · KYC/AML · not itself
            a licensed U.S. real estate broker · general information, not
            tax/legal/investment advice.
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
const PATH = '/usa/brokerage/disposition';
const URL = `${BASE}${PATH}`;
const ORG_ID = `${BASE}/#organization`;
const WEBSITE_ID = `${BASE}/#website`;
const LAST_REVIEWED = '2026-11-23';
const HERO_IMAGE =
  'https://images.pexels.com/photos/12589487/pexels-photo-12589487.jpeg?auto=compress&cs=tinysrgb&w=1920';

const TITLE =
  'Disposition Brokerage | Murivest USA — U.S. Commercial Real Estate';
const DESCRIPTION =
  'Murivest provides seller representation for commercial real estate dispositions across the United States — asset positioning, marketing strategy, buyer identification, negotiation, portfolio dispositions and confidential execution, executed through licensed broker relationships where required. Advisory-led, compliance-first.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'disposition brokerage',
    'seller representation',
    'commercial real estate dispositions',
    'US commercial real estate seller representation',
    'confidential off-market disposition',
    'portfolio disposition',
    'buyer identification and qualification',
    'real estate marketing strategy',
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
        alt: 'Murivest USA — seller representation for U.S. commercial real estate dispositions',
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
  { name: 'Disposition Brokerage', path: PATH },
];

const KEY_FACTS = [
  {
    value: 'Seller Representation',
    label: 'Sell-side execution, advisory-led',
  },
  {
    value: 'Six Stages',
    label: 'Asset positioning through confidential execution',
  },
  {
    value: 'Qualified Buyers',
    label: 'Pre-qualified through institutional relationships',
  },
  {
    value: 'Licensed Execution',
    label: 'Through licensed U.S. broker relationships',
  },
];

/* Six stages — content preserved verbatim from the previous version. */
const CAPABILITIES = [
  {
    title: 'Asset Positioning',
    text: 'We analyze the asset, its market position, and potential buyer pools to develop a positioning strategy that maximizes value and attracts qualified capital.',
  },
  {
    title: 'Marketing Strategy',
    text: 'We develop targeted marketing strategies — from confidential off-market processes to controlled public campaigns — based on seller objectives and asset characteristics.',
  },
  {
    title: 'Buyer Identification',
    text: 'We identify and pre-qualify potential buyers — institutional investors, family offices, private equity, and strategic operators — through our institutional relationships.',
  },
  {
    title: 'Negotiation',
    text: 'We manage LOI negotiation, due diligence coordination, and contract negotiation to optimize terms and protect seller interests.',
  },
  {
    title: 'Portfolio Dispositions',
    text: 'We coordinate multi-asset and portfolio dispositions — managing complexity across assets, markets, and counterparties to optimize aggregate outcomes.',
  },
  {
    title: 'Confidential Execution',
    text: 'For sensitive mandates, we manage information flow and buyer qualification to preserve confidentiality and prevent market disruption.',
  },
];

/* What We Do — heading block preserved verbatim from the previous version. */
const WHAT_WE_DO = {
  heading: 'Disposition support for owners and principals',
  intro:
    'We represent sellers across all major U.S. commercial real estate sectors — from individual assets to multi-property portfolios.',
};

const EXECUTION = [
  'A disposition is decided before the asset reaches the market. Positioning that misreads the buyer pool prices the asset twice — once too high, then too late; a process that matches the wrong marketing burns confidentiality or reach; a negotiation that concedes structure gives away what the price protected. So every disposition mandate opens with asset positioning — the asset, its market position, and the potential buyer pools — before a marketing strategy is chosen.',
  'And because Murivest is advisory-led, execution stays compliant: where transaction execution requires a license, we operate through licensed broker relationships, ensuring full compliance with jurisdictional regulations — while outcomes stay maximized for the seller, from positioning to confidential execution.',
];

const PREP = [
  'Positioning brief — the asset, its market position and the qualified buyer pools, mapped into a strategy that maximizes value and attracts qualified capital.',
  'Marketing plan — confidential off-market or controlled public process, matched to seller objectives and asset characteristics.',
  'Buyer qualification file — institutional investors, family offices, private equity and strategic operators, pre-qualified before engagement.',
  'Negotiation playbook — LOI, diligence and contract postures sequenced to optimize terms and protect seller interests.',
  'Information protocol — information flow and buyer qualification rules for sensitive mandates, preserving confidentiality throughout.',
];

const LENS = [
  {
    label: 'Buyer Pool First',
    desc: 'Who buys this asset, at this basis, in this cycle — identified before the process is designed.',
  },
  {
    label: 'Process Fit',
    desc: 'Off-market, controlled or public — the process serves the seller’s objectives, not the market’s convenience.',
  },
  {
    label: 'Competitive Tension',
    desc: 'Qualified buyers against each other — price is discovered, not guessed.',
  },
  {
    label: 'Terms & Certainty',
    desc: 'Deposit, diligence period and closing reliability weighed alongside the headline price.',
  },
  {
    label: 'Aggregate Outcome',
    desc: 'Multi-asset mandates sequenced across markets and counterparties to optimize the whole, not the parts.',
  },
  {
    label: 'Market Quiet',
    desc: 'Information flow managed so the sale never disrupts the asset, its tenants or its value.',
  },
];

const SAFEGUARDS = [
  {
    title: 'Compliance-first execution',
    desc: 'Murivest is not itself a licensed U.S. real estate broker; brokerage execution and closing are carried out through licensed broker relationships where required.',
  },
  {
    title: 'One seller, one mandate',
    desc: 'We represent the seller alone under written mandate — no dual agency, no divided interests between the sides of the transaction.',
  },
  {
    title: 'Confidential by default',
    desc: 'Seller objectives, reserve positions and buyer engagement stay confidential from positioning through closing.',
  },
  {
    title: 'Advisory-only discipline',
    desc: 'No pooled capital, no client funds held, no outcome guarantees. KYC/AML completed on all parties before engagement.',
  },
];

const FAQS = [
  {
    question: 'Does Murivest act as my broker?',
    answer:
      'Murivest is advisory-led: where transaction execution requires a real estate license, we operate through licensed broker relationships, ensuring full compliance with jurisdictional regulations while outcomes are maximized for the seller.',
  },
  {
    question: 'Can you run a confidential disposition?',
    answer:
      'Yes. For sensitive mandates we manage information flow and buyer qualification to preserve confidentiality and prevent market disruption — from confidential off-market processes to controlled public campaigns.',
  },
  {
    question: 'Which buyers do you bring to an asset?',
    answer:
      'Institutional investors, family offices, private equity and strategic operators — identified and pre-qualified against the asset before engagement, through our institutional relationships.',
  },
  {
    question: 'Can you handle a multi-property portfolio sale?',
    answer:
      'Yes. Portfolio dispositions are coordinated across assets, markets and counterparties — sequenced to optimize aggregate outcomes rather than individual sales.',
  },
  {
    question: 'Is Murivest a licensed U.S. real estate broker?',
    answer:
      'No. Murivest is an advisory firm; brokerage execution and closing are carried out by appropriately licensed U.S. broker partners working alongside the engagement.',
  },
  {
    question: 'Does Murivest pool capital or guarantee outcomes?',
    answer:
      'No. Murivest is purely advisory: we do not pool capital, hold client funds or guarantee outcomes. Disposition outcomes depend on market conditions, counterparties and third-party diligence.',
  },
];

const RELATED = [
  { label: 'Acquisition Brokerage', href: '/usa/brokerage/acquisition' },
  { label: 'Disposition Advisory', href: '/usa/advisory/disposition' },
  { label: 'Valuation & Underwriting', href: '/usa/advisory/valuation' },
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
        jobTitle: 'Managing Director',
      },
      areaServed: { '@type': 'Country', name: 'United States' },
      knowsAbout: [
        'Seller representation for U.S. commercial real estate',
        'Disposition brokerage',
        'Confidential off-market disposition',
        'Buyer identification and qualification',
        'Portfolio dispositions',
        'Real estate negotiation',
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
      name: 'Disposition Brokerage',
      serviceType: 'Seller representation for U.S. commercial real estate dispositions',
      description:
        'Disposition brokerage for owners of U.S. commercial real estate — asset positioning, marketing strategy, buyer identification, negotiation, portfolio dispositions and confidential execution, executed through licensed broker relationships where required.',
      url: URL,
      provider: { '@id': ORG_ID },
      areaServed: { '@type': 'Country', name: 'United States' },
      audience: {
        '@type': 'Audience',
        audienceType:
          'Institutional investors, family offices, private equity and owners disposing of U.S. commercial real estate',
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
export default function DispositionBrokeragePage() {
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
              Seller Representation.
            </h1>

            <p
              className={`${SEASONS} italic hero-reveal mt-5 text-xl md:text-2xl leading-snug text-[#C9A87C]`}
            >
              Sell-side counsel. Licensed execution. Institutional discipline.
            </p>

            <p className="hero-reveal-delayed tnr mt-7 max-w-2xl text-[15px] sm:text-[16px] leading-[1.9] text-white/80">
              Murivest provides seller representation for commercial real estate
              dispositions across the United States. We operate through licensed
              broker relationships where required, ensuring full compliance with
              jurisdictional regulations while maximizing outcomes for sellers.
            </p>

            <div className="hero-reveal-delayed mt-10 flex flex-col gap-4 sm:flex-row">
              <Link href="/usa/contact" className={BTN_DARK}>
                Request a Mandate
              </Link>
              <Link href="/usa/submit-a-deal" className={BTN_GHOST}>
                Submit an Asset
              </Link>
            </div>

            <p className="hero-reveal-delayed mt-8 text-[10px] tracking-[0.3em] uppercase text-white/50">
              Advisory-led engagement · Written mandate · Licensed broker relationships · No pooled capital · KYC/AML verified
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          AT A GLANCE
      ═══════════════════════════════════════════════════════════ */}
      <section
        aria-label="Disposition brokerage at a glance"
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
          WHAT WE DO — six disposition stages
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
            {CAPABILITIES.map((m, i) => (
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
                Most sellers start with a listing. We start with the buyer
                pool.
              </h2>
              <p className="tnr text-[16px] leading-[1.9] text-[#2C2C2C] mb-6">
                {EXECUTION[0]}
              </p>
              <p className={`${BODY} mb-8`}>{EXECUTION[1]}</p>
              <TextLink href="/usa/advisory/disposition">
                Pair It With Disposition Advisory
              </TextLink>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white border border-[#E5E2DC] p-8 lg:p-10">
                <h3 className={`${CARD_TITLE} text-[#2C2C2C]`}>
                  What we prepare before a disposition mandate begins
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
            Asset positioning to confidential execution — six stages, one
            accountable team.{' '}
            <span className="text-[#C9A87C]">We run all six.</span>
          </p>
          <Link href="/usa/contact" className={`${BTN_DARK} shrink-0`}>
            Request a Mandate
          </Link>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          THE DISPOSITION LENS
      ═══════════════════════════════════════════════════════════ */}
      <section id="lens" className="scroll-mt-24 bg-white border-b border-[#E5E2DC]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
            <div className="lg:col-span-4">
              <Eyebrow>The Disposition Lens</Eyebrow>
              <h2 className={H2}>
                Six questions before the market.
              </h2>
              <p className={`${BODY} mt-8`}>
                A disposition is a sequence of tests, not a listing. Every
                mandate works through the lenses below — and goes to market
                only where the process serves the seller&rsquo;s objectives.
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
                Sell-side counsel, without divided interests.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className="tnr text-[14px] leading-[1.9] text-white/70">
                Four safeguards govern every disposition mandate. They are what
                keep the representation clean — and keep it that way.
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
              <Eyebrow>Disposition Enquiries</Eyebrow>
              <h2 className={`${H2} mb-6`}>
                Disposition brokerage: frequently asked questions
              </h2>
              <p className="tnr text-[14px] leading-[1.8] text-[#5A5A5A]">
                How seller representation works, what the mandate covers and
                how an engagement begins.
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
                real estate broker. Where transaction execution requires
                licensure, brokerage execution and closing are performed
                through licensed broker relationships; Murivest works alongside
                the client&rsquo;s own advisers, and tax, legal and
                jurisdictional considerations are assessed with the
                client&rsquo;s tax and legal counsel. Disposition engagements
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
            Engage Murivest on your next disposition.
          </h2>
          <p className="tnr mx-auto mt-8 max-w-2xl text-[14px] leading-[1.9] text-white/70">
            Whether acquiring, disposing, or sourcing capital, our team is
            ready to advise. Start with a confidential consultation.
          </p>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/usa/contact" className={BTN_DARK}>
              Request a Mandate
            </Link>
            <Link href="/usa/submit-a-deal" className={BTN_GHOST}>
              Submit an Asset
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}