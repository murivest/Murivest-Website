/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — USA BROKERAGE SERVICES HUB PAGE (fully revised)

   Design system: aligned 1:1 with the revised USA homepage, About page,
   Advisory hub, Acquisition Advisory, Disposition Advisory, Portfolio
   Advisory, Strategy Advisory, Valuation Advisory, Acquisition Brokerage,
   Disposition Brokerage and Investment Sales Brokerage — the advisory hub
   is the structural twin of this file (both are service-line hubs).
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
            borders and muted grays, the legacy gold text token, rounded-2xl
            cards, generic font-serif) are replaced with the brand palette.
            The broken canonical URL (a stray quote inside the template
            literal) is fixed. Metadata, JSON-LD (Organization / WebSite /
            WebPage / Service / Breadcrumb / ItemList / FAQPage), the
            at-a-glance strip, the compliance architecture block, the
            brokerage-vs-advisory routing block, the engagement stages,
            safeguards, FAQ and closing CTA are added to twin parity. The
            hero introduction, the three service-line cards (titles,
            descriptions and links) and the old CTA-banner copy are
            preserved verbatim.
   Compliance: advisory-led representation · brokerage execution routed
            through licensed broker relationships, co-brokerage arrangements
            and referral relationships where required · written mandate ·
            no pooled capital / client funds · KYC/AML · not itself a
            licensed U.S. real estate broker · general information, not
            tax/legal/investment advice.
─────────────────────────────────────────────────────────────────────────────── */

import { Cinzel, Jost } from 'next/font/google';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Search, Tag, Building2 } from 'lucide-react';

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
const PATH = '/usa/brokerage';
const URL = `${BASE}${PATH}`;
const ORG_ID = `${BASE}/#organization`;
const WEBSITE_ID = `${BASE}/#website`;
const LAST_REVIEWED = '2026-12-09';
const HERO_IMAGE =
  'https://images.pexels.com/photos/12589487/pexels-photo-12589487.jpeg?auto=compress&cs=tinysrgb&w=1920';

const TITLE =
  'Brokerage Services | Murivest USA — U.S. Commercial Real Estate';
const DESCRIPTION =
  'Murivest provides brokerage-related services for commercial real estate acquisition, disposition, and investment sales across the United States, operating through licensed broker relationships where applicable. Advisory-led, compliance-first buy-side and sell-side execution under written mandate.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'commercial real estate brokerage',
    'CRE brokerage services USA',
    'acquisition brokerage',
    'buyer representation commercial real estate',
    'disposition brokerage',
    'seller representation commercial real estate',
    'institutional investment sales',
    'investment sales brokerage',
    'co-brokerage arrangements',
    'licensed broker relationships',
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
        alt: 'Murivest USA — commercial real estate brokerage services',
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
  { name: 'Brokerage', path: PATH },
];

const KEY_FACTS = [
  {
    value: 'Three Lines',
    label: 'Acquisition · Disposition · Investment Sales',
  },
  {
    value: 'Licensed Execution',
    label: 'Through licensed U.S. broker relationships where required',
  },
  {
    value: 'Compliance-First',
    label: 'Co-brokerage and referral arrangements across jurisdictions',
  },
  {
    value: 'Institutional Reach',
    label: 'Institutional buyers, private equity and family offices',
  },
];

/* Service lines — titles, descriptions and links preserved verbatim
   from the previous version. */
const SERVICES = [
  {
    icon: Search,
    tag: 'Buy-Side',
    title: 'Acquisition Brokerage',
    desc: 'Buyer representation for commercial real estate acquisitions — from mandate definition through LOI negotiation and closing coordination.',
    href: '/usa/brokerage/acquisition',
  },
  {
    icon: Tag,
    tag: 'Sell-Side',
    title: 'Disposition Brokerage',
    desc: 'Seller representation for commercial real estate dispositions — positioning, marketing, buyer outreach, and negotiation.',
    href: '/usa/brokerage/disposition',
  },
  {
    icon: Building2,
    tag: 'Institutional',
    title: 'Investment Sales',
    desc: 'Institutional investment sales — representing sellers of commercial real estate assets to institutional buyers, private equity, and family offices. We operate through licensed broker relationships where required.',
    href: '/usa/brokerage/investment-sales',
  },
];

const COMPLIANCE_MODEL = [
  'Licensed broker relationships — transaction execution routed through appropriately licensed U.S. brokers where required.',
  'Co-brokerage arrangements — structured cooperation with in-market licensed brokers to satisfy jurisdictional requirements.',
  'Referral relationships — formalized referrals where a local license must hold the transaction.',
];

const ROUTING = [
  'Buying — Acquisition Brokerage represents the buyer from mandate definition through LOI negotiation and closing.',
  'Selling — Disposition Brokerage positions, markets and negotiates the disposition on the seller’s side of the table.',
  'Institutional scale — Investment Sales places institutional-quality assets with institutional buyers, private equity and family offices.',
  'Strategy first — Advisory mandates define hold, sell, refinance or market-entry strategy before execution begins.',
];

const PROCESS = [
  {
    title: 'Consultation',
    desc: 'A confidential consultation establishes the asset or acquisition brief, the objectives and the constraints — and whether brokerage or advisory engagement fits.',
  },
  {
    title: 'Mandate',
    desc: 'Scope, exclusivity and fee basis are documented in writing before any work begins. The mandate is the governing document of the engagement.',
  },
  {
    title: 'Execution',
    desc: 'Representation, marketing, buyer outreach or underwriting proceeds under the mandate — with transaction execution routed through licensed broker relationships where required.',
  },
  {
    title: 'Close & Compliance',
    desc: 'LOI negotiation, due diligence coordination and closing are managed to completion, with compliance documented at every jurisdictional step.',
  },
];

const SAFEGUARDS = [
  {
    title: 'Written mandate, every engagement',
    desc: 'No representation begins before scope, exclusivity and fee basis are documented and agreed. The mandate is signed, not implied.',
  },
  {
    title: 'One side of the table',
    desc: 'Each mandate represents a single client on a single side of the transaction — no dual agency.',
  },
  {
    title: 'Licensed where it counts',
    desc: 'Murivest is not a licensed U.S. real estate broker; brokerage execution is routed through appropriately licensed U.S. professionals.',
  },
  {
    title: 'Advisory-only discipline',
    desc: 'No pooled capital, no client funds held, no outcome guarantees. KYC/AML completed on all parties before engagement.',
  },
];

const FAQS = [
  {
    question: 'What brokerage services does Murivest provide?',
    answer:
      'Three service lines across the transaction lifecycle: Acquisition Brokerage (buyer representation), Disposition Brokerage (seller representation) and Investment Sales (institutional sell-side execution to institutional buyers, private equity and family offices). Each is delivered under a written mandate scoped to a single client.',
  },
  {
    question: 'Is Murivest a licensed U.S. real estate broker?',
    answer:
      'No. Murivest is an advisory firm. Where transaction execution requires a real estate license, we operate through licensed broker relationships, ensuring full compliance with jurisdictional regulations while outcomes are maximized for our client.',
  },
  {
    question: 'How does the compliance model work?',
    answer:
      'Through licensed broker relationships, co-brokerage arrangements and referral relationships — structured so every transaction is executed in full compliance with the jurisdiction it closes in. The structure is defined before any work begins, as part of the written mandate.',
  },
  {
    question: 'Who does Murivest represent?',
    answer:
      'Institutional investors, family offices, private equity and private principals acquiring, holding or disposing of U.S. commercial real estate — one client, one side of the table per mandate, buy-side or sell-side.',
  },
  {
    question: 'How does an engagement begin?',
    answer:
      'With a confidential consultation, followed by a written mandate defining scope, exclusivity and fee basis. KYC/AML is completed on all parties before any service begins.',
  },
  {
    question: 'What is the difference between brokerage and advisory?',
    answer:
      'Advisory mandates advise — strategy, underwriting, portfolio and valuation work, with advisory fees only and no transaction-contingent steering. Brokerage engagements execute — representation and transaction management, routed through licensed broker relationships where required. Which model fits is established in the first consultation.',
  },
];

const RELATED = [
  { label: 'Acquisition Brokerage', href: '/usa/brokerage/acquisition' },
  { label: 'Disposition Brokerage', href: '/usa/brokerage/disposition' },
  { label: 'Investment Sales Brokerage', href: '/usa/brokerage/investment-sales' },
  { label: 'Advisory Services', href: '/usa/advisory' },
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
        jobTitle: 'Managing Director',
      },
      areaServed: { '@type': 'Country', name: 'United States' },
      knowsAbout: [
        'Commercial real estate brokerage',
        'Buyer representation and acquisition brokerage',
        'Seller representation and disposition brokerage',
        'Institutional investment sales',
        'Co-brokerage and referral structures',
        'Cross-border real estate investment',
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'Brokerage Enquiries',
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
      name: 'Commercial Real Estate Brokerage Services',
      serviceType:
        'Buy-side and sell-side CRE brokerage — acquisition, disposition and investment sales, executed through licensed broker relationships where required',
      description:
        'Murivest provides brokerage-related services for commercial real estate acquisition, disposition, and investment sales across the United States, operating through licensed broker relationships where applicable.',
      url: URL,
      provider: { '@id': ORG_ID },
      areaServed: { '@type': 'Country', name: 'United States' },
      audience: {
        '@type': 'Audience',
        audienceType:
          'Institutional investors, private equity, family offices, private principals',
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
      '@id': `${URL}#services`,
      name: 'Brokerage service lines',
      itemListElement: SERVICES.map((s, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Service',
          name: s.title,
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
export default function BrokeragePage() {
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
              Brokerage Services.
            </h1>

            <p
              className={`${SEASONS} italic hero-reveal mt-5 text-xl md:text-2xl leading-snug text-[#C9A87C]`}
            >
              Buy-side. Sell-side. Institutional execution.
            </p>

            <p className="hero-reveal-delayed tnr mt-7 max-w-2xl text-[15px] sm:text-[16px] leading-[1.9] text-white/80">
              Murivest provides brokerage-related services for commercial real
              estate acquisition, disposition, and investment sales across the
              United States. Where required, we operate through licensed broker
              relationships, co-brokerage arrangements, and referral
              relationships to ensure full compliance with jurisdictional
              requirements.
            </p>

            <div className="hero-reveal-delayed mt-10 flex flex-col gap-4 sm:flex-row">
              <Link href="/usa/contact" className={BTN_DARK}>
                Request a Mandate
              </Link>
              <Link href="/usa/advisory" className={BTN_GHOST}>
                Explore Advisory Services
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
        aria-label="Murivest brokerage services at a glance"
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
          SERVICE LINES — three brokerage lines
      ═══════════════════════════════════════════════════════════ */}
      <section id="services" className="scroll-mt-24 bg-white border-b border-[#E5E2DC]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-16">
            <div className="lg:col-span-7">
              <Eyebrow>The Brokerage Mandate</Eyebrow>
              <h2 className={H2}>
                Three service lines. One compliance spine.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className={BODY}>
                Murivest provides brokerage-related services across the
                commercial real estate transaction lifecycle — acquisition,
                disposition and investment sales — each delivered under a
                written mandate for a single client, on that client&rsquo;s
                side of the table only.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#E5E2DC] border border-[#E5E2DC]">
            {SERVICES.map((s) => (
              <Link
                key={s.title}
                href={s.href}
                className={`group block bg-[#F8F7F4] p-8 lg:p-10 hover:bg-white transition-colors duration-500 ${FOCUS}`}
              >
                <div className="flex h-11 w-11 items-center justify-center border border-[#E5E2DC] bg-white text-[#8B7355] mb-6">
                  <s.icon size={20} strokeWidth={1.5} aria-hidden="true" />
                </div>
                <p className="text-[10px] tracking-[0.3em] uppercase text-[#8B7355] font-medium mb-3">
                  {s.tag}
                </p>
                <h3
                  className={`${CARD_TITLE} text-[#2C2C2C] group-hover:text-[#8B7355] transition-colors duration-300`}
                >
                  {s.title}
                </h3>
                <p className="tnr text-[13.5px] leading-[1.8] text-[#5A5A5A]">
                  {s.desc}
                </p>
                <span
                  aria-hidden="true"
                  className="mt-6 inline-flex items-center gap-3 text-[10px] tracking-[0.25em] uppercase text-[#8B7355] font-medium"
                >
                  <span className="w-6 h-[1px] bg-current group-hover:w-10 transition-all duration-300" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          THE COMPLIANCE ARCHITECTURE
      ═══════════════════════════════════════════════════════════ */}
      <section id="compliance" className="scroll-mt-24 bg-[#F8F7F4]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
            <div className="lg:col-span-7">
              <Eyebrow>The Compliance Architecture</Eyebrow>
              <h2 className={`${H2} mb-10`}>
                Compliance is built into the structure.
              </h2>
              <p className="tnr text-[16px] leading-[1.9] text-[#2C2C2C] mb-6">
                Brokerage is only as strong as the compliance behind it.
                Murivest is advisory-led: representation, marketing and
                negotiation are governed by a written mandate, while
                transaction execution is routed through the structure each
                jurisdiction requires — licensed broker relationships,
                co-brokerage arrangements and referral relationships — so
                every transaction closes in full compliance.
              </p>
              <p className={`${BODY} mb-8`}>
                Execution never outruns the mandate. Every engagement begins
                with scope, exclusivity and fee basis documented in writing;
                KYC/AML is completed on all parties; and closing is
                coordinated with your own counsel and appropriately licensed
                U.S. professionals, so compliance is documented at every
                jurisdictional step.
              </p>
              <TextLink href="/usa/contact">Request a Mandate</TextLink>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white border border-[#E5E2DC] p-8 lg:p-10">
                <h3 className={`${CARD_TITLE} text-[#2C2C2C]`}>
                  What the compliance model covers
                </h3>
                <ul className="mt-6 space-y-4">
                  {COMPLIANCE_MODEL.map((r) => (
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
                  <TextLink href="/usa/advisory">Advisory Services</TextLink>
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
            Representation without compliance is just exposure.{' '}
            <span className="text-[#C9A87C]">
              Compliance is built into the structure.
            </span>
          </p>
          <Link href="/usa/contact" className={`${BTN_DARK} shrink-0`}>
            Request a Mandate
          </Link>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          BROKERAGE OR ADVISORY
      ═══════════════════════════════════════════════════════════ */}
      <section id="routing" className="scroll-mt-24 bg-white border-b border-[#E5E2DC]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
            <div className="lg:col-span-7">
              <Eyebrow>Choosing the Engagement</Eyebrow>
              <h2 className={`${H2} mb-10`}>
                Brokerage executes. Advisory advises.
              </h2>
              <p className="tnr text-[16px] leading-[1.9] text-[#2C2C2C] mb-6">
                Murivest operates across two engagement models. Advisory
                mandates advise — strategy, underwriting, portfolio and
                valuation work, with advisory fees only and no
                transaction-contingent steering. Brokerage engagements
                execute — buyer representation, seller representation and
                institutional investment sales, with transaction execution
                routed through licensed broker relationships where required.
              </p>
              <p className={`${BODY} mb-8`}>
                The two models share one governance spine: a written mandate,
                one client, one side of the table, and compliance documented
                at every step. Which model fits is established in the first
                consultation — before any work begins.
              </p>
              <TextLink href="/usa/advisory">Advisory Services</TextLink>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-[#F8F7F4] border border-[#E5E2DC] p-8 lg:p-10">
                <h3 className={`${CARD_TITLE} text-[#2C2C2C]`}>
                  Which engagement fits
                </h3>
                <ul className="mt-6 space-y-4">
                  {ROUTING.map((r) => (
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
                <p className="tnr text-[12px] leading-[1.8] text-[#5A5A5A] mt-8 pt-8 border-t border-[#E5E2DC] italic">
                  Advisory mandates carry advisory fees only, with no
                  transaction-contingent steering; brokerage execution is
                  routed through licensed broker relationships where
                  required.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          THE ENGAGEMENT — four stages
      ═══════════════════════════════════════════════════════════ */}
      <section id="process" className="scroll-mt-24 bg-[#F8F7F4]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-16">
            <div className="lg:col-span-7">
              <Eyebrow>The Engagement</Eyebrow>
              <h2 className={H2}>
                From consultation to close, governed in writing.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className={BODY}>
                Four stages govern every brokerage engagement — the same
                governance model applied across all Murivest services.
              </p>
            </div>
          </div>

          <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#E5E2DC] border border-[#E5E2DC]">
            {PROCESS.map((m, i) => (
              <li key={m.title} className="bg-white p-8 lg:p-10">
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
          ENGAGEMENT SAFEGUARDS
      ═══════════════════════════════════════════════════════════ */}
      <section id="safeguards" className="scroll-mt-24 bg-[#17251D] text-white">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-16">
            <div className="lg:col-span-7">
              <Eyebrow dark>Engagement Safeguards</Eyebrow>
              <h2 className={H2_DARK}>
                Compliance you can audit.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className="tnr text-[14px] leading-[1.9] text-white/70">
                Four safeguards govern every brokerage engagement. They are
                what keep the representation clean — and keep it that way.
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
            <TextLink href="/compliance" dark>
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
              <Eyebrow>Brokerage Enquiries</Eyebrow>
              <h2 className={`${H2} mb-6`}>
                Brokerage services: frequently asked questions
              </h2>
              <p className="tnr text-[14px] leading-[1.8] text-[#5A5A5A]">
                What the service lines cover, how licensed execution works and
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
                Murivest provides brokerage-related and advisory services and
                is not a tax adviser, qualified intermediary, securities
                broker or licensed U.S. real estate broker. Where transaction
                execution requires licensure, brokerage execution and closing
                are performed through licensed broker relationships,
                co-brokerage arrangements and referral relationships; Murivest
                works alongside the client&rsquo;s own advisers, and tax,
                legal and jurisdictional considerations are assessed with the
                client&rsquo;s tax and legal counsel. Engagements proceed
                under written mandate with KYC/AML completed on all parties;
                market conditions and third parties affect outcomes, and no
                outcome is guaranteed. This page is general information and
                not tax, legal or investment advice.
              </p>
              <p className="tnr text-[11px] text-[#5A5A5A]/70 mt-4 italic">
                Last reviewed <time dateTime={LAST_REVIEWED}>09 December 2026</time>.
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
            Engage Murivest on your next transaction.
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
              Explore Advisory Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}