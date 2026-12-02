/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — USA COMMERCIAL REAL ESTATE ADVISORY PAGE (fully revised)

   Design system: aligned 1:1 with the revised USA homepage, About page,
   Off-Market, Opportunistic, Stabilized and Value-Add pages.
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
   Compliance: advisory-only · independent (no listings, no dual agency) ·
            no pooled capital · written mandate · KYC/AML · not a licensed
            US real estate broker, securities broker, QI or tax adviser.
─────────────────────────────────────────────────────────────────────────────── */

import { Cinzel, Jost } from '@/lib/fonts';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Search,
  Tag,
  Layers,
  Compass,
  Scale,
  ShieldCheck,
} from 'lucide-react';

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
const PATH = '/usa/advisory';
const URL = `${BASE}${PATH}`;
const ORG_ID = `${BASE}/#organization`;
const WEBSITE_ID = `${BASE}/#website`;
const LAST_REVIEWED = '2026-11-21';
const HERO_IMAGE =
  'https://images.pexels.com/photos/12589487/pexels-photo-12589487.jpeg?auto=compress&cs=tinysrgb&w=1920';

const TITLE =
  'Commercial Real Estate Advisory Services | Murivest USA — U.S. CRE';
const DESCRIPTION =
  'Independent commercial real estate advisory across acquisition, disposition, portfolio strategy and valuation for institutional investors and private capital in the United States — delivered under written mandate.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'commercial real estate advisory',
    'CRE advisory services USA',
    'acquisition advisory',
    'disposition advisory',
    'portfolio advisory',
    'real estate valuation support',
    'market entry strategy US real estate',
    'institutional real estate advisory',
    'family office real estate advisory',
    'buy-side advisory USA',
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
        alt: 'Murivest USA — independent commercial real estate advisory',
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
  { name: 'Advisory', path: PATH },
];

const KEY_FACTS = [
  { value: 'Mandate-Led', label: 'Scope defined in writing before any work begins' },
  { value: 'Independent', label: 'No listings · no dual agency · no pooled capital' },
  { value: 'Full-Lifecycle', label: 'Acquisition through disposition, portfolio to valuation' },
  { value: 'Advisory-Only', label: 'KYC/AML verified · licensed US professionals alongside' },
];

const SERVICES = [
  {
    icon: Search,
    tag: 'Buy-Side',
    title: 'Acquisition Advisory',
    desc: 'End-to-end buy-side support — mandate definition, sourcing, underwriting, negotiation and closing — executed on the buyer’s side of the table alone.',
    href: '/usa/advisory/acquisition',
  },
  {
    icon: Tag,
    tag: 'Sell-Side Counsel',
    title: 'Disposition Advisory',
    desc: 'Positioning, buyer identification, process management and negotiation to maximize outcomes for sellers — advisory counsel alongside appropriately licensed U.S. brokerage.',
    href: '/usa/advisory/disposition',
  },
  {
    icon: Layers,
    tag: 'Hold · Sell · Refinance',
    title: 'Portfolio Advisory',
    desc: 'Portfolio-level strategy — hold, sell or refinance sequencing, asset allocation and optimization for institutional owners and family offices.',
    href: '/usa/advisory/portfolio',
  },
  {
    icon: Compass,
    tag: 'Direction',
    title: 'Strategy',
    desc: 'Market entry, expansion and strategic positioning — defining and executing a U.S. commercial real estate strategy from the mandate up.',
    href: '/usa/advisory/strategy',
  },
  {
    icon: Scale,
    tag: 'Independent View',
    title: 'Valuation',
    desc: 'Independent valuation and underwriting support for acquisition, disposition, financing and portfolio reporting decisions.',
    href: '/usa/advisory/valuation',
  },
  {
    icon: ShieldCheck,
    tag: 'Standards',
    title: 'Independent by Design',
    desc: 'No listings to feed, no dual agency, no pooled capital. Every recommendation is biased only to your position — and the mandate that governs it is in writing.',
    href: '/governance',
  },
];

const ENGAGEMENT = [
  'Advisory work is only as good as the mandate behind it. Before any service begins, the engagement is documented in writing: the scope, the exclusivity, the fee basis, the reporting cadence and the standards of conduct. That document governs everything that follows — it is what keeps our advice independent and our discipline enforceable.',
  'Because Murivest is advisory-only, execution is coordinated, not replaced: we work alongside your own counsel and appropriately licensed U.S. professionals — brokers, appraisers, attorneys, tax advisers — so every recommendation can be acted on without conflicts of interest.',
];

const MANDATE_TERMS = [
  'Scope of service — acquisition, disposition, portfolio or strategy, stated precisely.',
  'Exclusivity and conflicts — who we represent, and who we do not.',
  'Fee basis — advisory fees only, with no transaction-contingent steering.',
  'Reporting cadence and escalation — institutional reporting at defined intervals.',
];

const VALUATION_USES = [
  'Acquisition — an independent underwriting view before a basis is committed.',
  'Disposition — a pricing posture tested against the live buyer pool.',
  'Financing — support for lender discussions and capital structuring.',
  'Portfolio reporting — periodic marks for owner and investor reporting.',
];

const PROCESS = [
  {
    title: 'Mandate',
    desc: 'Scope, exclusivity, fee basis and reporting standards are documented in writing before any work begins. The mandate is the governing document of the engagement.',
  },
  {
    title: 'Discovery',
    desc: 'Your portfolio, objectives, constraints and capital position are reviewed in full — with your counsel and advisers at the table from the first session.',
  },
  {
    title: 'Recommendation',
    desc: 'A written strategy: acquire, dispose, hold or refinance — sequenced, priced and supported by an independent underwriting view.',
  },
  {
    title: 'Execution & Reporting',
    desc: 'Recommendations are carried through with your counsel and appropriately licensed U.S. professionals, with institutional reporting at defined intervals.',
  },
];

const SAFEGUARDS = [
  {
    title: 'Written mandate, every engagement',
    desc: 'No service begins before scope, exclusivity and fee basis are documented and agreed. The mandate is signed, not implied.',
  },
  {
    title: 'Nothing to sell but judgment',
    desc: 'No listings, no dual agency, no transaction-contingent steering. Our only product is independent advice.',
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
    question: 'What services does Murivest Commercial Services cover?',
    answer:
      'Five service lines across the commercial real estate lifecycle: acquisition advisory, disposition advisory, portfolio advisory, strategy and valuation support. Each is delivered under a written mandate scoped to a single client.',
  },
  {
    question: 'Is Murivest a licensed U.S. real estate broker?',
    answer:
      'No. Murivest is an advisory firm and does not act as a licensed U.S. real estate broker, securities broker, qualified intermediary or tax adviser. Brokerage execution and formal appraisal work are carried out by appropriately licensed U.S. professionals working alongside the engagement.',
  },
  {
    question: 'Who does Murivest advise?',
    answer:
      'Institutional investors, family offices and private principals acquiring, holding or disposing of U.S. commercial real estate. Engagements are under written mandate: we advise one client per position, on that client’s side of the table only.',
  },
  {
    question: 'How does an engagement begin?',
    answer:
      'With a confidential consultation, followed by a written mandate defining scope, exclusivity, fee basis and reporting cadence. KYC/AML is completed on all parties before any service begins.',
  },
  {
    question: 'Can Murivest provide valuation for portfolio reporting?',
    answer:
      'Yes — independent valuation and underwriting support for acquisition, disposition, financing and portfolio reporting decisions. Formal appraisals for regulatory or audit purposes are performed by licensed appraisers; our role is the independent advisory view.',
  },
  {
    question: 'Does Murivest pool capital or co-invest alongside clients?',
    answer:
      'No. Murivest is purely advisory: we do not pool capital, hold client funds or guarantee outcomes. Clients transact through their own vehicles, with their own counsel and appropriately licensed U.S. professionals.',
  },
];

const RELATED = [
  { label: 'Acquisition Strategies — Stabilized to Distressed', href: '/usa/acquire' },
  { label: 'Capital Markets & Financing', href: '/usa/capital' },
  { label: 'Governance & Mandate Standards', href: '/governance' },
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
        'Commercial real estate advisory',
        'Buy-side acquisition advisory',
        'Disposition strategy',
        'Portfolio strategy and asset allocation',
        'Independent valuation and underwriting support',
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
      name: 'Commercial Real Estate Advisory',
      serviceType:
        'Buy-side CRE advisory across acquisition, disposition, portfolio, strategy and valuation',
      description:
        'Independent commercial real estate advisory for institutional investors, family offices and private capital in the United States — acquisition, disposition, portfolio strategy and valuation support, delivered under written mandate.',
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
      '@id': `${URL}#services`,
      name: 'Advisory service lines',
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
export default function AdvisoryPage() {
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
              Commercial Real Estate Advisory.
            </h1>

            <p
              className={`${SEASONS} italic hero-reveal mt-5 text-xl md:text-2xl leading-snug text-[#C9A87C]`}
            >
              Independence is the service. The mandate is the proof.
            </p>

            <p className="hero-reveal-delayed tnr mt-7 max-w-2xl text-[15px] sm:text-[16px] leading-[1.9] text-white/80">
              Murivest acts as an independent adviser across the U.S.
              commercial real estate lifecycle — acquisition, disposition,
              portfolio strategy, market positioning and valuation. Every
              engagement is structured around a clearly defined mandate and
              executed with institutional discipline: no listings to feed, no
              dual agency, no pooled capital. One client, one side of the
              table — yours.
            </p>

            <div className="hero-reveal-delayed mt-10 flex flex-col gap-4 sm:flex-row">
              <Link href="/usa/contact" className={BTN_DARK}>
                Discuss an Advisory Mandate
              </Link>
              <Link href="/usa/acquire" className={BTN_GHOST}>
                Acquisition Strategies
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
        aria-label="Murivest Commercial Services services at a glance"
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
          THE ADVISORY MANDATE — five service lines
      ═══════════════════════════════════════════════════════════ */}
      <section id="services" className="scroll-mt-24 bg-white border-b border-[#E5E2DC]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-16">
            <div className="lg:col-span-7">
              <Eyebrow>The Advisory Mandate</Eyebrow>
              <h2 className={H2}>
                Five service lines. One side of the table.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className={BODY}>
                Murivest advises across the commercial real estate lifecycle —
                but every line of service is delivered the same way: under a
                written mandate, for a single client, on that client’s side of
                the table only.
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
          HOW WE ENGAGE
      ═══════════════════════════════════════════════════════════ */}
      <section id="engagement" className="scroll-mt-24 bg-[#F8F7F4]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
            <div className="lg:col-span-7">
              <Eyebrow>How We Engage</Eyebrow>
              <h2 className={`${H2} mb-10`}>
                The mandate is the engagement.
              </h2>
              <p className="tnr text-[16px] leading-[1.9] text-[#2C2C2C] mb-6">
                {ENGAGEMENT[0]}
              </p>
              <p className={`${BODY} mb-8`}>{ENGAGEMENT[1]}</p>
              <TextLink href="/usa/contact">Request a Mandate</TextLink>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white border border-[#E5E2DC] p-8 lg:p-10">
                <h3 className={`${CARD_TITLE} text-[#2C2C2C]`}>
                  What every mandate defines
                </h3>
                <ul className="mt-6 space-y-4">
                  {MANDATE_TERMS.map((r) => (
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
                  <TextLink href="/governance">
                    Governance &amp; Mandate Standards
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
            Advice without independence is just distribution.{' '}
            <span className="text-[#C9A87C]">
              We have nothing to sell but judgment.
            </span>
          </p>
          <Link href="/usa/contact" className={`${BTN_DARK} shrink-0`}>
            Discuss an Advisory Mandate
          </Link>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          VALUATION
      ═══════════════════════════════════════════════════════════ */}
      <section id="valuation" className="scroll-mt-24 bg-white border-b border-[#E5E2DC]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
            <div className="lg:col-span-7">
              <Eyebrow>Valuation</Eyebrow>
              <h2 className={`${H2} mb-10`}>
                Independent valuation and underwriting.
              </h2>
              <p className="tnr text-[16px] leading-[1.9] text-[#2C2C2C] mb-6">
                Independent judgment extends to value itself. Murivest provides
                valuation and underwriting support for acquisition, disposition,
                financing and portfolio reporting — an unconflicted view of what
                an asset is worth, and why.
              </p>
              <p className={`${BODY} mb-8`}>
                The same discipline that governs every mandate governs the
                number: assumptions are stated, comparables are live, and the
                view belongs to you alone — not to a listing, a lender or a
                deal.
              </p>
              <TextLink href="/usa/advisory/valuation">Valuation Advisory</TextLink>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-[#F8F7F4] border border-[#E5E2DC] p-8 lg:p-10">
                <h3 className={`${CARD_TITLE} text-[#2C2C2C]`}>
                  Valuation support, by purpose
                </h3>
                <ul className="mt-6 space-y-4">
                  {VALUATION_USES.map((r) => (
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
                  Formal appraisals for regulatory or audit purposes are
                  performed by appropriately licensed appraisers; Murivest’s
                  valuation support is advisory.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          PROCESS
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
                Four stages govern every advisory mandate — the same governance
                model applied across all Murivest services.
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
                Four safeguards govern every advisory mandate. They are what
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
              <Eyebrow>Advisory Enquiries</Eyebrow>
              <h2 className={`${H2} mb-6`}>
                Advisory services: frequently asked questions
              </h2>
              <p className="tnr text-[14px] leading-[1.8] text-[#5A5A5A]">
                What the service lines cover, who Murivest advises and how an
                engagement begins.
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
                real estate broker. Brokerage execution and formal appraisal
                work are performed by appropriately licensed U.S. professionals;
                Murivest works alongside the investor&rsquo;s own advisers.
                Advisory engagements proceed under written mandate with KYC/AML
                completed on all parties; strategies and outcomes depend on
                market conditions and execution, and no outcome is guaranteed.
                This page is general information and not tax, legal or
                investment advice.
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
            One adviser. One side of the table. Yours.
          </h2>
          <p className="tnr mx-auto mt-8 max-w-2xl text-[14px] leading-[1.9] text-white/70">
            Bring the mandate — or bring the question. We will scope the
            engagement, define it in writing and advise it independently.
          </p>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/usa/contact" className={BTN_DARK}>
              Discuss an Advisory Mandate
            </Link>
            <Link href="/usa/acquire" className={BTN_GHOST}>
              Acquisition Strategies
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}