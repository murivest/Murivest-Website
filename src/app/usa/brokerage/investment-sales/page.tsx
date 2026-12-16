/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — USA INVESTMENT SALES BROKERAGE PAGE (fully revised)

   Design system: aligned 1:1 with the revised USA homepage, About page,
   Advisory hub, Acquisition Advisory, Disposition Advisory, Portfolio
   Advisory, Strategy Advisory, Valuation Advisory, Acquisition Brokerage
   and Disposition Brokerage — the portfolio, strategy and brokerage pages
   are the structural twins of this file.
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
            execution discipline, investment-sales lens, safeguards, FAQ and
            closing CTA are added to twin parity. The hero introduction, the
            What-We-Do block, all six investment-sales stages and the closing
            CTA lines are preserved verbatim.
   Positioning: the institutional tier of the sell-side — institutional-
            quality assets sold into institutional capital (pension funds,
            sovereign wealth funds, private equity, family offices), where
            disposition brokerage covers the broader sale mandate.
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
const PATH = '/usa/brokerage/investment-sales';
const URL = `${BASE}${PATH}`;
const ORG_ID = `${BASE}/#organization`;
const WEBSITE_ID = `${BASE}/#website`;
const LAST_REVIEWED = '2026-11-23';
const HERO_IMAGE =
  'https://images.pexels.com/photos/12589487/pexels-photo-12589487.jpeg?auto=compress&cs=tinysrgb&w=1920';

const TITLE =
  'Investment Sales Brokerage | Murivest USA — U.S. Commercial Real Estate';
const DESCRIPTION =
  'Murivest represents sellers of commercial real estate assets to institutional buyers, private equity, and family offices — asset positioning, buyer identification, confidential marketing, competitive tension, negotiation and portfolio sales, executed through licensed broker relationships where required. Advisory-led, compliance-first.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'investment sales brokerage',
    'institutional investment sales',
    'commercial real estate investment sales',
    'institutional asset disposition',
    'confidential marketing process',
    'competitive bidding process real estate',
    'portfolio investment sales',
    'institutional buyers commercial real estate',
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
        alt: 'Murivest USA — institutional investment sales for U.S. commercial real estate',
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
  { name: 'Investment Sales Brokerage', path: PATH },
];

const KEY_FACTS = [
  {
    value: 'Investment Sales',
    label: 'Institutional-quality assets, advisory-led',
  },
  {
    value: 'Six Stages',
    label: 'Asset positioning through portfolio sales',
  },
  {
    value: 'Institutional Buyers',
    label: 'Pension · sovereign · private equity · family offices',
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
    text: 'We position assets to attract the right capital — developing investment narratives, identifying target buyer pools, and preparing marketing materials.',
  },
  {
    title: 'Buyer Identification',
    text: 'We identify and pre-qualify institutional buyers — pension funds, sovereign wealth funds, private equity, and family offices — through our institutional relationships.',
  },
  {
    title: 'Confidential Marketing',
    text: 'For sensitive mandates, we execute controlled, confidential marketing processes — managing information flow to protect the seller’s position.',
  },
  {
    title: 'Competitive Tension',
    text: 'We create and manage competitive tension — through structured bidding processes, deadline strategies, and multi-party negotiations — to maximize outcomes.',
  },
  {
    title: 'Negotiation & Closing',
    text: 'We manage LOI negotiation, due diligence coordination, and contract negotiation — protecting seller interests and optimizing terms.',
  },
  {
    title: 'Portfolio Sales',
    text: 'We coordinate multi-asset and portfolio investment sales — managing complexity across assets, markets, and counterparties.',
  },
];

/* What We Do — heading block preserved verbatim from the previous version. */
const WHAT_WE_DO = {
  heading: 'Investment sales for institutional-quality assets',
  intro:
    'We advise on the sale of institutional-quality commercial real estate — from positioning and buyer identification through negotiation and closing.',
};

const EXECUTION = [
  'Institutional buyers do not buy buildings; they buy investment narratives that survive underwriting. A sale into pension, sovereign or private-equity capital is won in the preparation: the narrative that frames the cash flows, the buyer pools matched to the asset, the materials that stand up to committee scrutiny. So every investment sales mandate opens with asset positioning — investment narratives, target buyer pools and marketing materials — before a single buyer is engaged.',
  'And because Murivest is advisory-led, execution stays compliant: where transaction execution requires a license, we operate through licensed broker relationships, ensuring full compliance with jurisdictional regulations — while the outcome is earned through managed competitive tension rather than promised by a listing.',
];

const PREP = [
  'Investment narrative — the asset’s story, cash flows and value drivers, framed for institutional underwriting and committee scrutiny.',
  'Buyer pool map — pension funds, sovereign wealth funds, private equity and family offices, matched and pre-qualified against the asset.',
  'Marketing package — positioning materials and data room architecture, with a controlled information protocol for sensitive mandates.',
  'Process design — structured bidding rounds, deadline strategy and multi-party negotiation choreography to create competitive tension.',
  'Closing plan — LOI, diligence and contract postures sequenced to protect seller interests and optimize terms.',
];

const LENS = [
  {
    label: 'Narrative First',
    desc: 'The investment story institutional buyers underwrite — built before the first buyer is engaged.',
  },
  {
    label: 'Right Capital',
    desc: 'Pension, sovereign, private equity and family-office pools — matched to the asset and pre-qualified.',
  },
  {
    label: 'Controlled Flow',
    desc: 'What each bidder sees, when, and under what terms — information managed to protect the seller’s position.',
  },
  {
    label: 'Structured Tension',
    desc: 'Bidding rounds, deadline strategy and multi-party negotiation — price is discovered, not hoped for.',
  },
  {
    label: 'Committee Risk',
    desc: 'The buyer’s ability to close — governance, capital source and track record — weighed alongside price.',
  },
  {
    label: 'Portfolio Scale',
    desc: 'Multi-asset sales coordinated across assets, markets and counterparties to optimize aggregate outcomes.',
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
    desc: 'Seller position, buyer engagement and process design stay confidential from positioning through closing.',
  },
  {
    title: 'Advisory-only discipline',
    desc: 'No pooled capital, no client funds held, no outcome guarantees. KYC/AML completed on all parties before engagement.',
  },
];

const FAQS = [
  {
    question: 'How is this different from disposition brokerage?',
    answer:
      'Disposition brokerage covers the full sale process for commercial assets. Investment sales is its institutional tier: institutional-quality assets sold into institutional capital — pension funds, sovereign wealth funds, private equity and family offices — with narratives, processes and competitive tension built to that standard.',
  },
  {
    question: 'Which buyers do you reach?',
    answer:
      'Institutional buyers — pension funds, sovereign wealth funds, private equity and family offices — identified and pre-qualified against the asset through our institutional relationships.',
  },
  {
    question: 'Can the process stay confidential?',
    answer:
      'Yes. For sensitive mandates we execute controlled, confidential marketing processes — managing information flow to protect the seller’s position from first outreach to closing.',
  },
  {
    question: 'How is price maximized?',
    answer:
      'Through managed competitive tension: structured bidding processes, deadline strategies and multi-party negotiation — price is discovered between qualified buyers, not asserted to one.',
  },
  {
    question: 'Is Murivest a licensed U.S. real estate broker?',
    answer:
      'No. Murivest is an advisory firm; brokerage execution and closing are carried out by appropriately licensed U.S. broker partners working alongside the engagement.',
  },
  {
    question: 'Does Murivest pool capital or guarantee outcomes?',
    answer:
      'No. Murivest is purely advisory: we do not pool capital, hold client funds or guarantee outcomes. Investment sales outcomes depend on market conditions, counterparties and third-party diligence.',
  },
];

const RELATED = [
  { label: 'Disposition Brokerage', href: '/usa/brokerage/disposition' },
  { label: 'Acquisition Brokerage', href: '/usa/brokerage/acquisition' },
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
        'Institutional investment sales',
        'Investment narratives for commercial real estate',
        'Institutional buyer identification',
        'Confidential marketing processes',
        'Competitive bidding strategy',
        'Portfolio investment sales',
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
      name: 'Investment Sales Brokerage',
      serviceType: 'Institutional investment sales for U.S. commercial real estate',
      description:
        'Institutional investment sales — asset positioning, buyer identification, confidential marketing, competitive tension, negotiation and portfolio sales, executed through licensed broker relationships where required.',
      url: URL,
      provider: { '@id': ORG_ID },
      areaServed: { '@type': 'Country', name: 'United States' },
      audience: {
        '@type': 'Audience',
        audienceType:
          'Owners of institutional-quality U.S. commercial real estate — institutions, family offices, private equity and private capital',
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
export default function InvestmentSalesBrokeragePage() {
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
              Institutional Investment Sales.
            </h1>

            <p
              className={`${SEASONS} italic hero-reveal mt-5 text-xl md:text-2xl leading-snug text-[#C9A87C]`}
            >
              Institutional assets. Qualified capital. Competitive tension.
            </p>

            <p className="hero-reveal-delayed tnr mt-7 max-w-2xl text-[15px] sm:text-[16px] leading-[1.9] text-white/80">
              Murivest represents sellers of commercial real estate assets to
              institutional buyers, private equity, and family offices. We
              operate through licensed broker relationships where required,
              ensuring full compliance with jurisdictional regulations.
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
        aria-label="Investment sales brokerage at a glance"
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
          WHAT WE DO — six investment-sales stages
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
                Most assets go to market. Institutional assets go to the right
                capital.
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
                  What we prepare before an investment sales mandate begins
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
            Asset positioning to portfolio sales — six stages, one accountable
            team. <span className="text-[#C9A87C]">We run all six.</span>
          </p>
          <Link href="/usa/contact" className={`${BTN_DARK} shrink-0`}>
            Request a Mandate
          </Link>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          THE INVESTMENT SALES LENS
      ═══════════════════════════════════════════════════════════ */}
      <section id="lens" className="scroll-mt-24 bg-white border-b border-[#E5E2DC]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
            <div className="lg:col-span-4">
              <Eyebrow>The Investment Sales Lens</Eyebrow>
              <h2 className={H2}>
                Six questions before the process.
              </h2>
              <p className={`${BODY} mt-8`}>
                An institutional sale is a sequence of tests, not a listing.
                Every mandate works through the lenses below — and engages
                buyers only where the process protects the
                seller&rsquo;s position.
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
                Institutional counsel, without divided interests.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className="tnr text-[14px] leading-[1.9] text-white/70">
                Four safeguards govern every investment sales mandate. They are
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
              <Eyebrow>Investment Sales Enquiries</Eyebrow>
              <h2 className={`${H2} mb-6`}>
                Investment sales: frequently asked questions
              </h2>
              <p className="tnr text-[14px] leading-[1.8] text-[#5A5A5A]">
                How institutional sale processes work, what the mandate covers
                and how an engagement begins.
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
                client&rsquo;s tax and legal counsel. Investment sales
                engagements proceed under written mandate with KYC/AML
                completed on all parties; market conditions and third parties
                affect outcomes, and no outcome is guaranteed. This page is
                general information and not tax, legal or investment advice.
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