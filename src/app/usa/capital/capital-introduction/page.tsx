/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — USA CAPITAL INTRODUCTION PAGE (fully revised)

   Design system: aligned 1:1 with the revised USA homepage, About page,
   Advisory hub, Brokerage hub, the advisory and brokerage child pages and
   Capital Advisory — the Capital Advisory page is the direct structural twin
   of this file. This is the second revised page of the Capital cluster.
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
            system. Off-palette surfaces (the #1B4332 legacy hero and its
            navy/ink gradient tokens, legacy #E8E6E1 borders, #8B8680 muted
            grays, #B8956B legacy gold, gold-400/ink-400 utility tokens,
            rounded-lg/xl cards, generic font-serif) are replaced with the
            brand palette. The one-node JSON-LD Service blob is upgraded to
            the twin @graph (Organization / WebSite / WebPage / Service /
            Breadcrumb / FAQPage) and full metadata (keywords, OpenGraph,
            Twitter, robots) is added to twin parity, alongside the
            at-a-glance strip, the engagement stages, safeguards, FAQ and
            Related & Notice block. The hero introduction, the four-part
            process (titles and descriptions), the Why-Relationship-Led
            block (heading, both paragraphs, preparation card and its four
            bullets), the Adjacent Services block (heading, description and
            the three service links) and the old CTA-banner copy are
            preserved verbatim — hyphen dash pairs normalized to em dashes,
            wording unchanged.
   Compliance: advisory-only introduction practice · introductions made to
            independent third-party capital providers — does not lend or
            invest its own capital · written mandate · no pooled capital /
            client funds · KYC/AML · not a lender, securities broker-dealer
            or licensed U.S. real estate broker · general information, not
            tax/legal/investment advice.
─────────────────────────────────────────────────────────────────────────────── */

import { Cinzel, Jost } from 'next/font/google';
import type { Metadata } from 'next';
import Link from 'next/link';
import { FileSearch, Users, Handshake, ShieldCheck } from 'lucide-react';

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

/* ─── HERO MOTION (same as homepage, About & the cluster twins; safe if globals.css defines it too) ─── */
const HERO_CSS = `
@keyframes mrFadeUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
.hero-reveal { animation: mrFadeUp .9s cubic-bezier(.25,.1,.25,1) .05s both; }
.hero-reveal-delayed { animation: mrFadeUp .9s cubic-bezier(.25,.1,.25,1) .3s both; }
@media (prefers-reduced-motion: reduce) {
  .hero-reveal, .hero-reveal-delayed { animation: none; }
}`;

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/capital/capital-introduction';
const URL = `${BASE}${PATH}`;
const ORG_ID = `${BASE}/#organization`;
const WEBSITE_ID = `${BASE}/#website`;
const LAST_REVIEWED = '2026-12-10';
const HERO_IMAGE =
  'https://images.pexels.com/photos/12589487/pexels-photo-12589487.jpeg?auto=compress&cs=tinysrgb&w=1920';

const TITLE =
  'Capital Introduction | Murivest USA — U.S. Commercial Real Estate';
const DESCRIPTION =
  'Targeted capital introduction for U.S. commercial real estate sponsors — connecting qualified sponsors with a curated universe of equity and debt providers through relationship-led, mandate-matched outreach. Introductions made under written mandate — no balance sheet, no pooled capital.';
const OG_DESCRIPTION =
  'Relationship-led capital introduction connecting sponsors with qualified U.S. CRE capital providers.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'capital introduction',
    'capital introduction real estate',
    'CRE capital sourcing',
    'equity provider introductions',
    'debt provider introductions',
    'mandate-matched capital outreach',
    'relationship-led capital introduction',
    'institutional capital networks',
    'US commercial real estate capital markets',
    'Murivest USA',
    'Murivest Group Ltd',
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: OG_DESCRIPTION,
    url: URL,
    siteName: 'Murivest Group Ltd',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: HERO_IMAGE,
        alt: 'Murivest USA — relationship-led capital introduction for U.S. commercial real estate',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: OG_DESCRIPTION,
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
  { name: 'Capital Introduction', path: PATH },
];

const KEY_FACTS = [
  {
    value: 'Relationship-Led',
    label: 'Introductions made on standing relationships and credibility',
  },
  {
    value: 'Mandate-Matched',
    label: 'Providers engaged only where mandates align',
  },
  {
    value: 'Curated Universe',
    label: 'Targeted equity and debt sources — never a broad blast',
  },
  {
    value: 'Institutional-Grade',
    label: 'Materials and diligence that convert into terms',
  },
];

/* The four-part process — titles and descriptions preserved verbatim from
   the previous version (dash typography normalized). */
const PROCESS = [
  {
    icon: FileSearch,
    title: 'Mandate Qualification',
    description:
      'We understand the asset, the business plan, the required capital, and the profile of provider that fits — before any introduction is made.',
  },
  {
    icon: Users,
    title: 'Curated Provider Matching',
    description:
      'We engage a targeted universe of equity and debt sources whose mandates align with the opportunity — not a broad, undifferentiated blast.',
  },
  {
    icon: Handshake,
    title: 'Relationship-Led Outreach',
    description:
      'Introductions are made on the basis of standing relationships and credibility, which materially improves response and term quality.',
  },
  {
    icon: ShieldCheck,
    title: 'Process & Diligence Support',
    description:
      'We prepare institutional-grade materials and manage the diligence dialogue so the introduction converts into a term, not just a conversation.',
  },
];

/* Why relationship-led — heading, paragraphs, preparation card and its
   bullets preserved verbatim from the previous version (dash typography
   normalized). */
const WHY = {
  heading: 'Credibility is the scarce input in capital sourcing',
  paragraphs: [
    'Capital providers are inundated with opportunities. What earns attention is not volume but relevance and endorsement. Our introductions are made on the basis of a standing relationship and a mandate we have already qualified — which is why the conversations that result are serious ones.',
    'For sponsors, this compresses the time from first conversation to term sheet, and improves the quality of the terms themselves.',
  ],
  cardTitle: 'What we prepare before introducing',
  coverage: [
    'Institutional-grade investment memo and model.',
    'Clear capital requirement and structured terms.',
    'Target provider profile matched to the mandate.',
    'Diligence data room ready for qualified parties.',
  ],
  cardLinkLabel: 'Structure the ask first',
  cardLinkHref: '/usa/capital/capital-advisory',
};

/* Adjacent services — heading, description and links preserved verbatim
   from the previous version. */
const ADJACENT = {
  eyebrow: 'Adjacent Services',
  heading: 'Introduction sits within the capital practice',
  description:
    'We typically pair introduction with structuring advice and the equity or debt placement that follows.',
  links: [
    { label: 'Capital Advisory', href: '/usa/capital/capital-advisory' },
    { label: 'Equity Financing', href: '/usa/capital/equity' },
    { label: 'Debt Financing', href: '/usa/capital/debt' },
  ],
};

const STAGES = [
  {
    title: 'Mandate',
    desc: 'The engagement opens under a written mandate — scope, fee basis and reporting standards documented, with KYC/AML completed on all parties.',
  },
  {
    title: 'Qualification',
    desc: 'The asset, the business plan, the required capital and the profile of provider that fits are qualified before any introduction is made.',
  },
  {
    title: 'Preparation',
    desc: 'Institutional-grade materials are assembled — investment memo and model, structured terms and a diligence data room ready for qualified parties.',
  },
  {
    title: 'Introduction & Diligence',
    desc: 'Relationship-led outreach is made to providers whose mandates align, and the diligence dialogue is managed through to terms.',
  },
];

const SAFEGUARDS = [
  {
    title: 'Qualified before introduced',
    desc: 'No introduction is made before the mandate is qualified on both sides. Serious conversations only — that is the discipline of a curated practice.',
  },
  {
    title: 'Mandate-matched, never blasted',
    desc: 'Providers are engaged because their mandates align with the opportunity — never a broad, undifferentiated blast that spends relationships for nothing.',
  },
  {
    title: 'Written mandate, every engagement',
    desc: 'No introduction begins before scope, fee basis and reporting standards are documented and agreed. The mandate is signed, not implied.',
  },
  {
    title: 'No pooled capital, no guarantees',
    desc: 'Murivest holds no client funds and pools no capital; introductions are made to independent third-party providers and no outcome is guaranteed.',
  },
];

const FAQS = [
  {
    question: 'What does Murivest capital introduction cover?',
    answer:
      'Targeted introduction of qualified U.S. commercial real estate sponsors to a curated universe of equity and debt providers: mandate qualification, curated provider matching, relationship-led outreach and process and diligence support through to terms.',
  },
  {
    question: 'How is this different from a cold capital search?',
    answer:
      'Cold searches win attention on volume; introductions win it on relevance and endorsement. Our outreach is relationship-led and mandate-matched, so the conversations that result are serious ones — and convert at a higher rate than cold capital searches.',
  },
  {
    question: 'What does Murivest prepare before introducing a mandate?',
    answer:
      'An institutional-grade investment memo and model, a clear capital requirement and structured terms, a target provider profile matched to the mandate, and a diligence data room ready for qualified parties.',
  },
  {
    question: 'Does Murivest lend or invest its own capital?',
    answer:
      'No. Introductions are made to independent third-party equity and debt providers whose mandates align with the opportunity. Our role is the introduction and the diligence dialogue — not the balance sheet.',
  },
  {
    question: 'How is the engagement structured?',
    answer:
      'Under a written mandate: scope, fee basis and reporting cadence documented in writing before any work begins, with KYC/AML completed on all parties. No introduction is made before the mandate is qualified.',
  },
  {
    question: 'Who is capital introduction for?',
    answer:
      'Sponsors with a qualified mandate and a clear capital requirement — typically those raising equity or debt for U.S. commercial real estate who want provider conversations that convert into terms, not just interest.',
  },
];

const RELATED = [
  { label: 'Capital Advisory', href: '/usa/capital/capital-advisory' },
  { label: 'Equity Financing', href: '/usa/capital/equity' },
  { label: 'Debt Financing', href: '/usa/capital/debt' },
  { label: 'All Capital Services', href: '/usa/capital' },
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
        'Capital introduction',
        'Institutional investor networks',
        'Equity provider matching',
        'Debt provider matching',
        'Mandate qualification',
        'Cross-border real estate investment',
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'Capital Introduction Enquiries',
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
      name: 'Capital Introduction',
      serviceType:
        'Relationship-led capital introduction — curated equity and debt provider introductions for U.S. commercial real estate',
      description:
        'Relationship-led capital introduction connecting U.S. commercial real estate sponsors with qualified equity and debt providers.',
      url: URL,
      provider: { '@id': ORG_ID },
      areaServed: { '@type': 'Country', name: 'United States' },
      audience: {
        '@type': 'Audience',
        audienceType:
          'Sponsors raising equity and debt for U.S. commercial real estate',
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
export default function CapitalIntroductionPage() {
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
              Capital Introduction.
            </h1>

            <p
              className={`${SEASONS} italic hero-reveal mt-5 text-xl md:text-2xl leading-snug text-[#C9A87C]`}
            >
              Built on relationships, not a database.
            </p>

            <p className="hero-reveal-delayed tnr mt-7 max-w-2xl text-[15px] sm:text-[16px] leading-[1.9] text-white/80">
              Murivest connects qualified sponsors with a curated universe of
              equity and debt providers across U.S. commercial real estate.
              Because our outreach is relationship-led and mandate-matched, the
              introductions we make carry credibility — and convert at a higher
              rate than cold capital searches.
            </p>

            <div className="hero-reveal-delayed mt-10 flex flex-col gap-4 sm:flex-row">
              <Link href="/usa/contact" className={BTN_DARK}>
                Request Capital Introduction
              </Link>
              <Link href="/usa/capital" className={BTN_GHOST}>
                All Capital Services
              </Link>
            </div>

            <p className="hero-reveal-delayed mt-8 text-[10px] tracking-[0.3em] uppercase text-white/50">
              Written mandate · Relationship-led outreach · KYC/AML verified · No pooled capital
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          AT A GLANCE
      ═══════════════════════════════════════════════════════════ */}
      <section
        aria-label="Murivest capital introduction at a glance"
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
          OUR PROCESS — four disciplines, preserved verbatim
      ═══════════════════════════════════════════════════════════ */}
      <section id="process" className="scroll-mt-24 bg-white border-b border-[#E5E2DC]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-16">
            <div className="lg:col-span-7">
              <Eyebrow>Our Process</Eyebrow>
              <h2 className={H2}>
                Introduction as a disciplined, qualified exercise.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className={BODY}>
                A capital introduction only creates value when the right
                provider meets the right mandate. We qualify both before the
                introduction is made.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#E5E2DC] border border-[#E5E2DC]">
            {PROCESS.map((item) => (
              <article
                key={item.title}
                className="group bg-[#F8F7F4] p-8 lg:p-10 hover:bg-white transition-colors duration-500"
              >
                <div className="flex h-11 w-11 items-center justify-center border border-[#E5E2DC] bg-white text-[#8B7355] mb-6">
                  <item.icon size={20} strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h3
                  className={`${CARD_TITLE} text-[#2C2C2C] group-hover:text-[#8B7355] transition-colors duration-300`}
                >
                  {item.title}
                </h3>
                <p className="tnr text-[13.5px] leading-[1.8] text-[#5A5A5A]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          WHY RELATIONSHIP-LED — preserved verbatim
      ═══════════════════════════════════════════════════════════ */}
      <section id="credibility" className="scroll-mt-24 bg-[#F8F7F4]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
            <div className="lg:col-span-7">
              <Eyebrow>Why Relationship-Led</Eyebrow>
              <h2 className={`${H2} mb-10`}>
                {WHY.heading}.
              </h2>
              <p className="tnr text-[16px] leading-[1.9] text-[#2C2C2C] mb-6">
                {WHY.paragraphs[0]}
              </p>
              <p className={`${BODY} mb-8`}>{WHY.paragraphs[1]}</p>
              <TextLink href="/usa/contact">Request Capital Introduction</TextLink>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white border border-[#E5E2DC] p-8 lg:p-10">
                <h3 className={`${CARD_TITLE} text-[#2C2C2C]`}>
                  {WHY.cardTitle}
                </h3>
                <ul className="mt-6 space-y-4">
                  {WHY.coverage.map((r) => (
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
                  <TextLink href={WHY.cardLinkHref}>
                    {WHY.cardLinkLabel}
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
            Providers respond to relevance and endorsement —{' '}
            <span className="text-[#C9A87C]">
              not volume.
            </span>
          </p>
          <Link href="/usa/contact" className={`${BTN_DARK} shrink-0`}>
            Request Capital Introduction
          </Link>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          ADJACENT SERVICES — preserved verbatim
      ═══════════════════════════════════════════════════════════ */}
      <section id="practice" className="scroll-mt-24 bg-white border-b border-[#E5E2DC]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-16">
            <div className="lg:col-span-7">
              <Eyebrow>{ADJACENT.eyebrow}</Eyebrow>
              <h2 className={H2}>{ADJACENT.heading}.</h2>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className={BODY}>{ADJACENT.description}</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-[#E5E2DC] border border-[#E5E2DC]">
            {ADJACENT.links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`group flex items-center justify-between bg-[#F8F7F4] p-8 lg:p-10 hover:bg-white transition-colors duration-500 ${FOCUS}`}
              >
                <span
                  className={`${SEASONS} text-[1.3rem] lg:text-[1.4rem] leading-[1.3] text-[#2C2C2C] group-hover:text-[#8B7355] transition-colors duration-300 pr-4`}
                >
                  {item.label}
                </span>
                <span
                  aria-hidden="true"
                  className="w-6 h-[1px] shrink-0 bg-[#8B7355] group-hover:w-10 transition-all duration-300"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          THE ENGAGEMENT — four stages
      ═══════════════════════════════════════════════════════════ */}
      <section id="engagement" className="scroll-mt-24 bg-[#F8F7F4]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-16">
            <div className="lg:col-span-7">
              <Eyebrow>The Engagement</Eyebrow>
              <h2 className={H2}>
                From qualified mandate to introduced capital.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className={BODY}>
                Four stages govern every capital introduction engagement — the
                same governance model applied across all Murivest services.
              </p>
            </div>
          </div>

          <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#E5E2DC] border border-[#E5E2DC]">
            {STAGES.map((m, i) => (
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
                A curated practice, properly governed.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className="tnr text-[14px] leading-[1.9] text-white/70">
                Four safeguards govern every capital introduction mandate. They
                are what keep the outreach credible — and keep it that way.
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
              <Eyebrow>Capital Enquiries</Eyebrow>
              <h2 className={`${H2} mb-6`}>
                Capital introduction: frequently asked questions
              </h2>
              <p className="tnr text-[14px] leading-[1.8] text-[#5A5A5A]">
                How the practice works, what we prepare before an introduction
                and how an engagement runs.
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
                Murivest provides advisory services and is not a lender,
                securities broker-dealer, tax adviser, qualified intermediary
                or licensed U.S. real estate broker. Capital introductions are
                made to independent third-party capital providers under written
                mandate; financing, securities and licensing considerations are
                assessed with the client&rsquo;s own counsel. KYC/AML is
                completed on all parties, provider participation and market
                conditions affect outcomes, and no outcome is guaranteed. This
                page is general information and not tax, legal or investment
                advice.
              </p>
              <p className="tnr text-[11px] text-[#5A5A5A]/70 mt-4 italic">
                Last reviewed <time dateTime={LAST_REVIEWED}>10 December 2026</time>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          CLOSING CTA — preserved verbatim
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
            Get introduced to the right capital.
          </h2>
          <p className="tnr mx-auto mt-8 max-w-2xl text-[14px] leading-[1.9] text-white/70">
            If you have a qualified mandate and a clear capital requirement, we
            will match it to providers whose mandates align.
          </p>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/usa/contact" className={BTN_DARK}>
              Request Capital Introduction
            </Link>
            <Link href="/usa/capital/capital-advisory" className={BTN_GHOST}>
              Explore Capital Advisory
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}