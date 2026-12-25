/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — USA CAPITAL ADVISORY PAGE (fully revised)

   Design system: aligned 1:1 with the revised USA homepage, About page,
   Advisory hub, Acquisition Advisory, Disposition Advisory, Portfolio
   Advisory, Strategy Advisory, Valuation Advisory, Acquisition Brokerage,
   Disposition Brokerage, Investment Sales Brokerage and the Brokerage hub —
   the advisory and brokerage child pages are the structural twins of this
   file. This is the first revised page of the Capital cluster.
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
            grays, #B8956B legacy gold, gold-400/navy-950/ink-400 utility
            tokens, rounded-lg/xl cards, generic font-serif) are replaced
            with the brand palette. The one-node JSON-LD Service blob is
            upgraded to the twin @graph (Organization / WebSite / WebPage /
            Service / Breadcrumb / FAQPage) and full metadata (keywords,
            OpenGraph, Twitter, robots) is added to twin parity, alongside
            the at-a-glance strip, the engagement stages, safeguards, FAQ
            and closing CTA. The hero introduction, the four-part framework
            (titles and descriptions), the Why-Independent block (heading,
            both paragraphs, coverage card and its four bullets), the
            Adjacent Services block (heading, description and the three
            service links) and the old CTA-banner copy are preserved
            verbatim — hyphen dash pairs normalized to em dashes and
            apostrophes to typographic quotes, wording unchanged.
   Compliance: advisory-only capital structuring · no balance sheet — does
            not lend or invest its own capital · capital sourced through
            third-party providers via the introduction practice · written
            mandate · no pooled capital / client funds · KYC/AML · not a
            lender, securities broker-dealer or licensed U.S. real estate
            broker · general information, not tax/legal/investment advice.
─────────────────────────────────────────────────────────────────────────────── */

import { Cinzel, Jost } from 'next/font/google';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Scale, Layers, GitBranch, ShieldCheck } from 'lucide-react';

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
const PATH = '/usa/capital/capital-advisory';
const URL = `${BASE}${PATH}`;
const ORG_ID = `${BASE}/#organization`;
const WEBSITE_ID = `${BASE}/#website`;
const LAST_REVIEWED = '2026-12-10';
const HERO_IMAGE =
  'https://images.pexels.com/photos/12589487/pexels-photo-12589487.jpeg?auto=compress&cs=tinysrgb&w=1920';

const TITLE =
  'Capital Advisory | Murivest USA — U.S. Commercial Real Estate';
const DESCRIPTION =
  'Independent capital advisory for U.S. commercial real estate — structuring the optimal equity and debt stack against the asset business plan and sponsor objectives, without a balance sheet to push. Advisory-led, compliance-first stack design under written mandate.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'capital advisory',
    'capital structuring advisory',
    'capital stack design',
    'equity and debt optimization',
    'preferred equity structuring',
    'JV waterfall design',
    'mezzanine debt advisory',
    'senior debt structuring',
    'real estate stress testing',
    'independent capital advice',
    'US commercial real estate capital markets',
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
        alt: 'Murivest USA — independent capital advisory for U.S. commercial real estate',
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
  { name: 'Capital Advisory', path: PATH },
];

const KEY_FACTS = [
  {
    value: 'Independent',
    label: 'No balance sheet · no product to favor',
  },
  {
    value: 'Deliberate',
    label: 'Structure designed against the plan, not by convention',
  },
  {
    value: 'Stress-Tested',
    label: 'Rate, occupancy and timeline scenarios before committing',
  },
  {
    value: 'Documented',
    label: 'To the standard institutional investors expect',
  },
];

/* The framework — titles and descriptions preserved verbatim from the
   previous version (dash typography normalized). */
const FRAMEWORK = [
  {
    icon: Scale,
    title: 'Objective Stack Design',
    description:
      'We model the trade-off between equity, debt, and hybrid capital against the business plan, the hold period, and the sponsor’s return objectives — with no product to favor.',
  },
  {
    icon: Layers,
    title: 'Structure Engineering',
    description:
      'Preferred equity, JV waterfalls, mezzanine, and senior debt are structured to allocate risk and return deliberately, not by convention.',
  },
  {
    icon: GitBranch,
    title: 'Scenario & Risk Mapping',
    description:
      'We stress the structure across rate, occupancy, and timeline scenarios so the sponsor understands the behavior of the capital under stress before committing.',
  },
  {
    icon: ShieldCheck,
    title: 'Independent Recommendation',
    description:
      'Because we do not lend or invest our own capital, the advisory is aligned to the asset and the sponsor — not to placing a specific product.',
  },
];

/* Why independent — heading, paragraphs and coverage bullets preserved
   verbatim from the previous version (dash typography normalized). */
const INDEPENDENCE = {
  heading: 'No balance sheet means no conflict',
  paragraphs: [
    'Advisors who lend their own capital are incentivized to place that capital, often at the expense of structure quality. By remaining independent, Murivest advises on the structure that best serves the asset and the sponsor — and then sources the capital to match it through our introduction practice.',
    'The result is a capital stack designed for the business plan, with risk and return allocated intentionally and documented to the standard institutional investors expect.',
  ],
  cardTitle: 'What independent advisory covers',
  coverage: [
    'Equity versus debt optimization modeling.',
    'JV and preferred-equity waterfall design.',
    'Senior, mezzanine, and structured debt comparison.',
    'Stress testing across rate, occupancy, and timeline.',
  ],
  cardLinkLabel: 'Move to capital introduction',
  cardLinkHref: '/usa/capital/capital-introduction',
};

/* Adjacent services — heading, description and links preserved verbatim
   from the previous version. */
const ADJACENT = {
  eyebrow: 'Adjacent Services',
  heading: 'Advisory leads to sourcing and structuring',
  description:
    'Once the optimal structure is defined, we introduce the capital and document the equity and debt to execute it.',
  links: [
    { label: 'Capital Introduction', href: '/usa/capital/capital-introduction' },
    { label: 'Equity Financing', href: '/usa/capital/equity' },
    { label: 'Debt Financing', href: '/usa/capital/debt' },
  ],
};

const PROCESS = [
  {
    title: 'Discovery',
    desc: 'The asset, the business plan, the hold period and the sponsor’s return objectives are reviewed in full — the inputs every structuring decision depends on.',
  },
  {
    title: 'Stack Design',
    desc: 'Equity, debt and hybrid capital are modeled against the business plan — preferred equity, JV waterfalls, mezzanine and senior debt allocated deliberately.',
  },
  {
    title: 'Stress Mapping',
    desc: 'The structure is stressed across rate, occupancy and timeline scenarios, so the behavior of the capital is understood before committing.',
  },
  {
    title: 'Recommendation',
    desc: 'A documented, independent recommendation — and, where wanted, sourcing of the matching capital through the introduction practice.',
  },
];

const SAFEGUARDS = [
  {
    title: 'No balance sheet to push',
    desc: 'Murivest does not lend or invest its own capital, so no recommendation steers toward a product we have to place.',
  },
  {
    title: 'Written mandate, every engagement',
    desc: 'No advisory begins before scope, fee basis and reporting standards are documented and agreed. The mandate is signed, not implied.',
  },
  {
    title: 'Institutional documentation',
    desc: 'The recommended stack is documented to the standard institutional investors expect — assumptions stated, scenarios shown, allocations deliberate.',
  },
  {
    title: 'Advisory-only discipline',
    desc: 'No pooled capital, no client funds held, no outcome guarantees. KYC/AML completed on all parties before engagement.',
  },
];

const FAQS = [
  {
    question: 'What does Murivest capital advisory cover?',
    answer:
      'Independent structuring of the full capital stack for U.S. commercial real estate: equity versus debt optimization modeling, JV and preferred-equity waterfall design, senior, mezzanine and structured debt comparison, and stress testing across rate, occupancy and timeline scenarios.',
  },
  {
    question: 'Does Murivest lend its own capital?',
    answer:
      'No. We do not lend our own capital, so the recommendation is dictated by the deal, not by a balance sheet. Because we do not lend or invest our own capital, the advisory is aligned to the asset and the sponsor — not to placing a specific product.',
  },
  {
    question: 'How is the engagement structured?',
    answer:
      'Under a written mandate: the scope, the fee basis and the reporting cadence are documented in writing before any work begins, with KYC/AML completed on all parties. The advisory is delivered against the asset business plan and the sponsor’s return objectives.',
  },
  {
    question: 'Which structures do you advise on?',
    answer:
      'The full stack: common equity, preferred equity, JV waterfalls, mezzanine and senior debt, and structured debt — allocated deliberately to the business plan, the hold period and the sponsor’s objectives rather than by convention.',
  },
  {
    question: 'Can Murivest source the capital once the structure is defined?',
    answer:
      'Yes — through our capital introduction practice. Once the optimal structure is defined, we introduce the capital and document the equity and debt to execute it.',
  },
  {
    question: 'Who is capital advisory for?',
    answer:
      'Sponsors, investors and principals capitalizing U.S. commercial real estate assets or funds — particularly those who want an independent view of the stack before committing to a financing path.',
  },
];

const RELATED = [
  { label: 'All Capital Services', href: '/usa/capital' },
  { label: 'Advisory Services', href: '/usa/advisory' },
  { label: 'Acquisition Strategies — Stabilized to Distressed', href: '/usa/acquire' },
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
        'Capital stack structuring',
        'Equity and debt optimization',
        'Preferred equity and JV waterfall design',
        'Mezzanine and senior debt strategy',
        'Scenario and stress testing',
        'Cross-border real estate investment',
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'Capital Advisory Enquiries',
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
      name: 'Capital Advisory',
      serviceType:
        'Independent capital structuring advisory — equity, debt and hybrid capital stack design for U.S. commercial real estate',
      description:
        'Independent capital advisory for U.S. commercial real estate — structuring the optimal equity and debt stack against the asset business plan and sponsor objectives, without a balance sheet to push.',
      url: URL,
      provider: { '@id': ORG_ID },
      areaServed: { '@type': 'Country', name: 'United States' },
      audience: {
        '@type': 'Audience',
        audienceType: 'Sponsors, investors and principals capitalizing U.S. commercial real estate',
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
export default function CapitalAdvisoryPage() {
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
              Capital Advisory.
            </h1>

            <p
              className={`${SEASONS} italic hero-reveal mt-5 text-xl md:text-2xl leading-snug text-[#C9A87C]`}
            >
              The stack is structured around the asset — not the other way around.
            </p>

            <p className="hero-reveal-delayed tnr mt-7 max-w-2xl text-[15px] sm:text-[16px] leading-[1.9] text-white/80">
              Murivest provides independent capital structuring advice for U.S.
              commercial real estate — designing the optimal mix of equity,
              debt, and hybrid capital against the business plan and the
              sponsor&rsquo;s objectives. We do not lend our own capital, so the
              recommendation is dictated by the deal, not by a balance sheet.
            </p>

            <div className="hero-reveal-delayed mt-10 flex flex-col gap-4 sm:flex-row">
              <Link href="/usa/contact" className={BTN_DARK}>
                Discuss Capital Advisory
              </Link>
              <Link href="/usa/capital" className={BTN_GHOST}>
                All Capital Services
              </Link>
            </div>

            <p className="hero-reveal-delayed mt-8 text-[10px] tracking-[0.3em] uppercase text-white/50">
              Advisory-only engagement · No balance sheet to push · Written mandate · KYC/AML verified
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          AT A GLANCE
      ═══════════════════════════════════════════════════════════ */}
      <section
        aria-label="Murivest capital advisory at a glance"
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
          OUR FRAMEWORK — four disciplines, preserved verbatim
      ═══════════════════════════════════════════════════════════ */}
      <section id="framework" className="scroll-mt-24 bg-white border-b border-[#E5E2DC]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-16">
            <div className="lg:col-span-7">
              <Eyebrow>Our Framework</Eyebrow>
              <h2 className={H2}>
                Structure is a decision, not a default.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className={BODY}>
                The capital stack determines who earns what, who bears which
                risk, and how the asset behaves under stress. We treat that as
                a deliberate design problem rather than a conventional
                template.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#E5E2DC] border border-[#E5E2DC]">
            {FRAMEWORK.map((item) => (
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
          WHY INDEPENDENT ADVICE — preserved verbatim
      ═══════════════════════════════════════════════════════════ */}
      <section id="independence" className="scroll-mt-24 bg-[#F8F7F4]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
            <div className="lg:col-span-7">
              <Eyebrow>Why Independent Advice</Eyebrow>
              <h2 className={`${H2} mb-10`}>
                No balance sheet means no conflict.
              </h2>
              <p className="tnr text-[16px] leading-[1.9] text-[#2C2C2C] mb-6">
                {INDEPENDENCE.paragraphs[0]}
              </p>
              <p className={`${BODY} mb-8`}>{INDEPENDENCE.paragraphs[1]}</p>
              <TextLink href="/usa/contact">Discuss Capital Advisory</TextLink>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white border border-[#E5E2DC] p-8 lg:p-10">
                <h3 className={`${CARD_TITLE} text-[#2C2C2C]`}>
                  {INDEPENDENCE.cardTitle}
                </h3>
                <ul className="mt-6 space-y-4">
                  {INDEPENDENCE.coverage.map((r) => (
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
                  <TextLink href={INDEPENDENCE.cardLinkHref}>
                    {INDEPENDENCE.cardLinkLabel}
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
            The stack determines who earns what — and who bears which risk.{' '}
            <span className="text-[#C9A87C]">
              Design it deliberately.
            </span>
          </p>
          <Link href="/usa/contact" className={`${BTN_DARK} shrink-0`}>
            Discuss Capital Advisory
          </Link>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          ADJACENT SERVICES — preserved verbatim
      ═══════════════════════════════════════════════════════════ */}
      <section id="sourcing" className="scroll-mt-24 bg-white border-b border-[#E5E2DC]">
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
      <section id="process" className="scroll-mt-24 bg-[#F8F7F4]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-16">
            <div className="lg:col-span-7">
              <Eyebrow>The Engagement</Eyebrow>
              <h2 className={H2}>
                From business plan to documented stack.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className={BODY}>
                Four stages govern every capital advisory mandate — the same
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
                Independence you can audit.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className="tnr text-[14px] leading-[1.9] text-white/70">
                Four safeguards govern every capital advisory mandate. They are
                what keep the recommendation independent — and keep it that
                way.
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
              <Eyebrow>Capital Enquiries</Eyebrow>
              <h2 className={`${H2} mb-6`}>
                Capital advisory: frequently asked questions
              </h2>
              <p className="tnr text-[14px] leading-[1.8] text-[#5A5A5A]">
                What the advisory covers, why independence matters and how an
                engagement runs.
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
                or licensed U.S. real estate broker. Where capital is sourced
                following a structuring recommendation, it is introduced
                through third-party capital providers; financing, securities
                and licensing considerations are assessed with the
                client&rsquo;s own counsel. Engagements proceed under written
                mandate with KYC/AML completed on all parties; market
                conditions and third parties affect outcomes, and no outcome
                is guaranteed. This page is general information and not tax,
                legal or investment advice.
              </p>
              <p className="tnr text-[11px] text-[#5A5A5A]/70 mt-4 italic">
                Last reviewed <time dateTime={LAST_REVIEWED}>10 December 2026</time>.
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
            Design the right capital structure.
          </h2>
          <p className="tnr mx-auto mt-8 max-w-2xl text-[14px] leading-[1.9] text-white/70">
            If you are weighing how to capitalize an asset or fund, we will
            advise on the optimal stack — independently.
          </p>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/usa/contact" className={BTN_DARK}>
              Discuss Capital Advisory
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