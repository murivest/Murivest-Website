/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — USA DISPOSITION ADVISORY PAGE (fully revised)

   Design system: aligned 1:1 with the revised USA homepage, About page,
   Advisory hub, Acquisition Advisory and the acquire subpages — the
   acquisition page is the structural twin of this file.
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
            generic font-serif) are replaced with the brand palette.
            All six disciplines and both CTA actions are preserved verbatim.
   Compliance: advisory-only · sell-side counsel under written mandate · no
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
const PATH = '/usa/advisory/disposition';
const URL = `${BASE}${PATH}`;
const ORG_ID = `${BASE}/#organization`;
const WEBSITE_ID = `${BASE}/#website`;
const LAST_REVIEWED = '2026-11-21';
const HERO_IMAGE =
  'https://images.pexels.com/photos/12589487/pexels-photo-12589487.jpeg?auto=compress&cs=tinysrgb&w=1920';

const TITLE =
  'Disposition Advisory | Murivest USA — U.S. Commercial Real Estate';
const DESCRIPTION =
  'Murivest provides strategic disposition advisory for commercial real estate owners seeking to maximize outcomes through institutional-quality positioning and execution.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'disposition advisory',
    'sell-side advisory',
    'commercial real estate disposition services',
    'asset positioning advisory',
    'buyer identification advisory',
    'confidential real estate disposition',
    'portfolio disposition advisory',
    'structured bidding process',
    'institutional buyer access',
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
        alt: 'Murivest USA — sell-side commercial real estate disposition advisory',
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
  { name: 'Disposition Advisory', path: PATH },
];

const KEY_FACTS = [
  { value: 'Sell-Side Counsel', label: 'The owner’s adviser alone, under written mandate' },
  { value: 'Six Disciplines', label: 'From positioning to competitive closing' },
  { value: 'Pre-Qualified Buyers', label: 'Principal-level pools before broader exposure' },
  { value: 'Confidential', label: 'Controlled information flow · KYC/AML verified' },
];

/* Six disciplines — content preserved verbatim from the previous version. */
const DISCIPLINES = [
  {
    title: 'Asset Positioning',
    desc: 'We analyze the asset, its market position, and potential buyer pools to develop a positioning strategy that maximizes value and attracts qualified capital.',
  },
  {
    title: 'Buyer Identification',
    desc: 'We identify and pre-qualify potential buyers — institutional investors, family offices, private equity, and strategic operators — through our institutional relationships.',
  },
  {
    title: 'Marketing & Confidentiality',
    desc: 'We execute targeted outreach through controlled, confidential processes. For sensitive mandates, we manage information flow to protect the seller’s position.',
  },
  {
    title: 'Negotiation',
    desc: 'We manage LOI negotiation, due diligence coordination, and contract negotiation to optimize terms and protect your interests.',
  },
  {
    title: 'Portfolio Dispositions',
    desc: 'We advise on multi-asset and portfolio dispositions, coordinating across assets to optimize aggregate outcomes and execution timing.',
  },
  {
    title: 'Auction & Bidding Processes',
    desc: 'We manage structured bidding processes when appropriate, creating competitive tension and transparent evaluation frameworks.',
  },
];

const EXECUTION = [
  'Outcomes are decided before the first buyer is contacted — in the positioning, the pricing architecture and the quality of the buyer pool. We begin with the asset: its story, its market position, its most probable capital. Then we reach those buyers directly — institutional investors, family offices, private equity and strategic operators — pre-qualified before anyone sees the first page of the data room.',
  'And because Murivest is advisory-only, the counsel is undivided: we are the owner’s adviser alone, engaged under written mandate. We manage LOI negotiation, due-diligence coordination and contract negotiation alongside your counsel, with listing, brokerage execution and closing routed through appropriately licensed U.S. professionals.',
];

const LAUNCH_PREP = [
  'Positioning brief — the asset’s story, its market position and its most probable capital, documented before launch.',
  'Pricing strategy — comparable evidence, basis review and the competitive-tension plan, agreed in writing.',
  'Buyer-pool map — institutional investors, family offices, private equity and strategic operators, pre-qualified.',
  'Data room and disclosure set — staged release, executed NDAs and controlled information flow.',
  'Confidentiality plan — what is said, to whom and when — protecting the seller’s position throughout.',
];

const BUYER_POOLS = [
  {
    label: 'Institutional Investors',
    desc: 'Core and core-plus funds, REITs and separate accounts — reached directly, at principal level.',
  },
  {
    label: 'Family Offices',
    desc: 'Private capital with long horizons — often the most decisive bidder for trophy and transition assets.',
  },
  {
    label: 'Private Equity',
    desc: 'Opportunistic funds and operators underwriting repositioning, intensification and value creation.',
  },
  {
    label: 'Strategic Operators',
    desc: 'Owners and tenants acquiring for operational control — frequently the premium bid on the table.',
  },
  {
    label: '1031 Exchange Buyers',
    desc: 'Exchange capital on a clock — decision-ready, with qualified intermediaries already in place.',
  },
  {
    label: 'Cross-Border Capital',
    desc: 'International allocators entering U.S. markets — guided through the compliance perimeter with their own advisers.',
  },
];

const SAFEGUARDS = [
  {
    title: 'Sell-side, under written mandate',
    desc: 'We advise the owner alone. One client, one position — negotiated without divided interests.',
  },
  {
    title: 'Confidentiality by design',
    desc: 'Controlled outreach, staged disclosure and executed NDAs. Sensitive mandates never appear where they should not.',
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
    question: 'What does disposition advisory include?',
    answer:
      'Six disciplines under one mandate: asset positioning, buyer identification, controlled marketing, LOI and contract negotiation, portfolio coordination and structured bidding processes — delivered sell-side, for a single owner.',
  },
  {
    question: 'How do you protect confidentiality?',
    answer:
      'Outreach is controlled and targeted: staged information release, executed NDAs and a managed data room. On sensitive mandates we manage what is said, to whom and when, to protect the seller’s position.',
  },
  {
    question: 'Is Murivest a licensed U.S. real estate broker?',
    answer:
      'No. Murivest is an advisory firm; listing, brokerage execution and closing are carried out by appropriately licensed U.S. professionals working alongside the engagement.',
  },
  {
    question: 'How is the positioning and pricing strategy set?',
    answer:
      'Before launch: asset and market-position analysis, comparable evidence, basis review and a buyer-pool map — documented and agreed with the owner in writing.',
  },
  {
    question: 'Do you advise on portfolio dispositions?',
    answer:
      'Yes — multi-asset and portfolio sales, coordinated across assets to optimize aggregate outcomes and execution timing, including sequenced releases where appropriate.',
  },
  {
    question: 'Does Murivest guarantee outcomes or pool capital?',
    answer:
      'No. Murivest is purely advisory: we do not pool capital, hold client funds or guarantee outcomes. Marketing outcomes, buyer behavior and transaction closes depend on market conditions and third parties.',
  },
];

const RELATED = [
  { label: 'Acquisition Advisory', href: '/usa/advisory/acquisition' },
  { label: '1031 Exchange Advisory', href: '/usa/1031-exchange' },
  { label: 'Capital Markets & Financing', href: '/usa/capital' },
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
        'Sell-side disposition advisory',
        'Commercial real estate asset positioning',
        'Institutional buyer identification',
        'Confidential marketing processes',
        'Portfolio dispositions',
        'Structured bidding processes',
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
      name: 'Disposition Advisory',
      serviceType: 'Sell-side disposition advisory for U.S. commercial real estate',
      description:
        'Strategic disposition advisory for commercial real estate owners — asset positioning, buyer identification, controlled and confidential marketing, negotiation, portfolio dispositions and structured bidding processes.',
      url: URL,
      provider: { '@id': ORG_ID },
      areaServed: { '@type': 'Country', name: 'United States' },
      audience: {
        '@type': 'Audience',
        audienceType:
          'Commercial real estate owners, institutional investors, family offices',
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
export default function DispositionAdvisoryPage() {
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
              Disposition Advisory.
            </h1>

            <p
              className={`${SEASONS} italic hero-reveal mt-5 text-xl md:text-2xl leading-snug text-[#C9A87C]`}
            >
              A controlled process, from positioning to premium.
            </p>

            <p className="hero-reveal-delayed tnr mt-7 max-w-2xl text-[15px] sm:text-[16px] leading-[1.9] text-white/80">
              Murivest advises owners on the strategic disposition of commercial
              real estate assets — from positioning and buyer identification
              through marketing, negotiation, and closing — with the objective
              of maximizing outcomes while maintaining confidentiality where
              required. Sell-side counsel under written mandate: one client,
              one position, and listing, brokerage execution and closing routed
              through appropriately licensed U.S. professionals.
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
              Advisory-only engagement · Written mandate · KYC/AML verified · Not a licensed U.S. real estate broker
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          AT A GLANCE
      ═══════════════════════════════════════════════════════════ */}
      <section
        aria-label="Disposition advisory at a glance"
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
          THE ENGAGEMENT — six disciplines
      ═══════════════════════════════════════════════════════════ */}
      <section id="engagement" className="scroll-mt-24 bg-white border-b border-[#E5E2DC]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-16">
            <div className="lg:col-span-7">
              <Eyebrow>What We Do</Eyebrow>
              <h2 className={H2}>
                Six disciplines, from positioning to close.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className={BODY}>
                We advise on dispositions across all major U.S. commercial real
                estate sectors, with dedicated expertise in positioning assets
                to attract the right capital.
              </p>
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
                  {m.desc}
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
                The price is decided before the market sees the asset.
              </h2>
              <p className="tnr text-[16px] leading-[1.9] text-[#2C2C2C] mb-6">
                {EXECUTION[0]}
              </p>
              <p className={`${BODY} mb-8`}>{EXECUTION[1]}</p>
              <TextLink href="/usa/advisory/acquisition">
                Pair It With Acquisition Advisory
              </TextLink>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white border border-[#E5E2DC] p-8 lg:p-10">
                <h3 className={`${CARD_TITLE} text-[#2C2C2C]`}>
                  What we prepare before a disposition launches
                </h3>
                <ul className="mt-6 space-y-4">
                  {LAUNCH_PREP.map((r) => (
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
                  <TextLink href="/usa/submit-a-deal">Submit an Asset</TextLink>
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
            The price is set in the positioning.{' '}
            <span className="text-[#C9A87C]">Everything after is execution.</span>
          </p>
          <Link href="/usa/contact" className={`${BTN_DARK} shrink-0`}>
            Request a Mandate
          </Link>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          BUYER REACH
      ═══════════════════════════════════════════════════════════ */}
      <section id="buyers" className="scroll-mt-24 bg-white border-b border-[#E5E2DC]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
            <div className="lg:col-span-4">
              <Eyebrow>Buyer Reach</Eyebrow>
              <h2 className={H2}>
                Six buyer pools. Reached directly.
              </h2>
              <p className={`${BODY} mt-8`}>
                The buyer list is never left to the market. Every disposition
                mandate opens with a map of the most probable capital — built
                from institutional relationships and worked at principal level
                before any broader exposure.
              </p>
              <div className="w-16 h-[1px] bg-[#E5E2DC] mt-8 hidden lg:block" />
            </div>

            <div className="lg:col-span-8">
              {BUYER_POOLS.map((s) => (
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
                <TextLink href="/usa/1031-exchange">1031 Exchange Advisory</TextLink>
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
              <Eyebrow>Disposition Enquiries</Eyebrow>
              <h2 className={`${H2} mb-6`}>
                Disposition advisory: frequently asked questions
              </h2>
              <p className="tnr text-[14px] leading-[1.8] text-[#5A5A5A]">
                What the engagement covers, how confidentiality works and how a
                mandate begins.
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
                Murivest works alongside the owner&rsquo;s own advisers.
                Disposition engagements proceed under written mandate with
                KYC/AML completed on all parties; marketing outcomes, buyer
                behavior and transaction closes depend on market conditions
                and third parties, and no outcome is guaranteed. This page is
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
            Bring the asset. We will position, reach and negotiate.
          </h2>
          <p className="tnr mx-auto mt-8 max-w-2xl text-[14px] leading-[1.9] text-white/70">
            Engage the desk once — we will position the asset quietly, reach
            pre-qualified buyers directly and carry competitive tension to the
            closing table on your behalf alone.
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