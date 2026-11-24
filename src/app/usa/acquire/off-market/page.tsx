/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — USA OFF-MARKET ACQUISITIONS PAGE (fully revised)

   Design system: aligned 1:1 with the revised USA homepage & About page.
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
import { EyeOff, Handshake, Search, ShieldCheck } from 'lucide-react';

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
const PATH = '/usa/acquire/off-market';
const URL = `${BASE}${PATH}`;
const ORG_ID = `${BASE}/#organization`;
const WEBSITE_ID = `${BASE}/#website`;
const LAST_REVIEWED = '2026-11-21';
const HERO_IMAGE =
  'https://images.pexels.com/photos/12589487/pexels-photo-12589487.jpeg?auto=compress&cs=tinysrgb&w=1920';

const TITLE =
  'Off-Market Acquisitions | Murivest USA — U.S. Commercial Real Estate';
const DESCRIPTION =
  'Discreet, relationship-led off-market acquisition advisory for institutional and private capital seeking U.S. commercial real estate that is never broadly marketed.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'off-market acquisitions',
    'off-market commercial real estate',
    'off-market property USA',
    'buy-side real estate advisory',
    'exclusive buyer representation real estate',
    'institutional real estate sourcing',
    'family office real estate acquisitions',
    'off-market multifamily',
    'quiet process acquisition',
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
        alt: 'Murivest USA — off-market commercial real estate acquisition advisory',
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
  { name: 'Off-Market Acquisitions', path: PATH },
];

const KEY_FACTS = [
  { value: 'Buy-Side Only', label: 'No sell-side book, no dual mandates' },
  { value: 'Owner-Direct', label: 'Engaged before broad marketing' },
  { value: 'Mandate-Led', label: 'Written scope before work begins' },
  { value: 'Advisory-Only', label: 'No pooled capital · KYC/AML verified' },
];

const APPROACH = [
  {
    icon: EyeOff,
    title: 'Confidential by Design',
    desc: 'No auction, no broad marketing and no information leakage. We engage owners directly, under terms of confidentiality that protect both parties, and diligence proceeds on a need-to-know basis from the first conversation.',
  },
  {
    icon: Handshake,
    title: 'Principal-Level Relationships',
    desc: 'Sourcing originates from standing relationships with owners, operators, lenders and advisers — the layer where an asset surfaces before it is packaged, teasered or broadcast.',
  },
  {
    icon: Search,
    title: 'Targeted Origination',
    desc: 'We build a precise target list against your mandate — sector, geography, ownership type and basis — and work it systematically rather than waiting for the market to come to us.',
  },
  {
    icon: ShieldCheck,
    title: 'Exclusive Buy-Side Representation',
    desc: 'We represent the acquirer only. There is no competing sell-side book and no conflict of interest: your interests are the mandate, and the mandate is the whole engagement.',
  },
];

const WHY = [
  `A broadly marketed process invites the full field of capital, compresses negotiating leverage and commoditises the asset. Off-market acquisition inverts that dynamic: fewer parties at the table, deeper diligence and terms shaped around a known, underwritten counterparty.`,
  `For institutional and private capital, the advantage is not only price. It is certainty of execution, control over the flow of information and the ability to underwrite without the distortion of a competitive auction — often at a basis a listed process could never deliver.`,
];

const REQUIREMENTS = [
  'A defined mandate: target sectors, geographies and hold period.',
  'A return profile and basis tolerance we can underwrite against.',
  'An indication of capital structure — equity, debt, or a need for introduction.',
  'Confidentiality expectations for counterparty engagement.',
];

const PROCESS = [
  {
    title: 'Mandate',
    desc: 'We formalise the search in writing: sectors, submarkets, basis ceilings, hold profile and decision cadence. The mandate becomes the underwriting lens for every target we approach.',
  },
  {
    title: 'Origination',
    desc: 'We map ownership, capital events and motivation across your target set, then approach principals directly under mutual confidentiality. No listings, no broadcast lists.',
  },
  {
    title: 'Evaluation',
    desc: 'Off-market opportunities arrive with imperfect data. We assemble the underwriting — rents, rollover, capex, basis — and test it against your return requirements before you commit.',
  },
  {
    title: 'Execution',
    desc: 'Terms are negotiated directly with the counterparty, diligence is sequenced quietly and the process is carried to close without exposure to the open market.',
  },
];

const DISCRETION = [
  {
    title: 'Confidentiality first',
    desc: 'No target is approached before terms of confidentiality are in place. Owners see the process before they see anything else.',
  },
  {
    title: 'Need-to-know information',
    desc: 'Materials move under NDA, in stages, to a defined deal team. Nothing circulates beyond the parties to the transaction.',
  },
  {
    title: 'One counterparty at a time',
    desc: 'A quiet process means exactly that: single-buyer negotiation, no teaser leaks and no parallel bidder lists.',
  },
  {
    title: 'Advisory-only discipline',
    desc: 'Murivest does not pool capital, hold client funds or maintain a licensed U.S. brokerage. Engagements proceed under written mandate, with KYC/AML completed on all parties.',
  },
];

const STRATEGIES = [
  {
    label: 'Stabilized Assets',
    href: '/usa/acquire/stabilized',
    desc: 'Core, income-producing assets with durable in-place cash flow.',
  },
  {
    label: 'Value-Add',
    href: '/usa/acquire/value-add',
    desc: 'A defined upside plan: repositioning, renovation or management gains.',
  },
  {
    label: 'Opportunistic',
    href: '/usa/acquire/opportunistic',
    desc: 'Ground-up development, adaptive reuse and transformational projects.',
  },
  {
    label: 'Distressed',
    href: '/usa/acquire/distressed',
    desc: 'Capital events, workouts and receivership sales requiring certainty of close.',
  },
];

const FAQS = [
  {
    question: 'What does “off-market” actually mean at Murivest?',
    answer:
      'An owner is engaged directly, before any broad marketing decision and under confidentiality. There is no listing, no call for offers and no bidder pool; the process exists only between the owner and the mandated buyer.',
  },
  {
    question: 'How are off-market opportunities sourced?',
    answer:
      'Through standing principal-level relationships — owners, operators, lenders and advisers — combined with a systematic origination programme built against your written mandate. We work the target list continuously rather than waiting for referrals.',
  },
  {
    question: 'Who can engage Murivest for off-market acquisition?',
    answer:
      'Institutional investors, family offices and private principals with a defined U.S. mandate and demonstrated capacity. Every engagement begins with a written mandate and completed KYC/AML before any counterparty is approached.',
  },
  {
    question: 'Does Murivest ever represent the seller?',
    answer:
      'No. Murivest is buy-side only. There is no sell-side book, no dual mandates and no information advantage sold to the other side — exclusivity is the foundation of the practice.',
  },
  {
    question: 'How is confidentiality protected during diligence?',
    answer:
      'Information moves under NDA, in stages, to a defined deal team. Approaches are made owner-direct and one counterparty at a time. Nothing reaches a listing platform or a broadcast list at any point in the process.',
  },
  {
    question: 'Does Murivest pool capital or co-invest alongside clients?',
    answer:
      'No. Murivest is purely advisory: we do not pool capital, hold client funds or guarantee outcomes. Clients transact through their own vehicles, with their own counsel and appropriately licensed U.S. professionals.',
  },
];

const RELATED = [
  { label: 'US Multifamily Advisory', href: '/usa/multifamily' },
  { label: '1031 Exchange Advisory', href: '/usa/1031-exchange' },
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
        'Off-market acquisition advisory',
        'Multifamily apartment investment',
        '1031 like-kind exchanges',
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
      name: 'Off-Market Acquisition Advisory',
      serviceType: 'Off-market buy-side sourcing and acquisition advisory',
      description:
        'Confidential, relationship-led sourcing and acquisition of off-market U.S. commercial real estate for institutional investors, family offices and private principals.',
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
      name: 'Acquisition strategies',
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
export default function OffMarketPage() {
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
              Off-Market Acquisitions.
            </h1>

            <p
              className={`${SEASONS} italic hero-reveal mt-5 text-xl md:text-2xl leading-snug text-[#C9A87C]`}
            >
              For capital that competes on relationships, not auctions.
            </p>

            <p className="hero-reveal-delayed tnr mt-7 max-w-2xl text-[15px] sm:text-[16px] leading-[1.9] text-white/80">
              The most compelling entries are rarely listed. Murivest sources
              off-market U.S. commercial real estate through principal-level
              relationships and targeted origination — discreet, pre-competitive
              access to owners who prefer a quiet, negotiated process. We advise
              the buyer alone, under written mandate: no pooled capital, no
              sell-side book, no auction.
            </p>

            <div className="hero-reveal-delayed mt-10 flex flex-col gap-4 sm:flex-row">
              <Link href="/usa/contact" className={BTN_DARK}>
                Request Off-Market Access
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
        aria-label="Off-market advisory at a glance"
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
          OUR APPROACH
      ═══════════════════════════════════════════════════════════ */}
      <section id="approach" className="scroll-mt-24 bg-white border-b border-[#E5E2DC]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-16">
            <div className="lg:col-span-7">
              <Eyebrow>Our Approach</Eyebrow>
              <h2 className={H2}>
                How we surface what is not for sale — yet.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className={BODY}>
                Off-market acquisition is a discipline of relationships and
                discretion, not a database. We earn access through trust and
                protect it through process.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#E5E2DC] border border-[#E5E2DC]">
            {APPROACH.map((item) => (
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
          WHY OFF-MARKET
      ═══════════════════════════════════════════════════════════ */}
      <section id="why" className="scroll-mt-24 bg-[#F8F7F4]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
            <div className="lg:col-span-7">
              <Eyebrow>Why Off-Market</Eyebrow>
              <h2 className={`${H2} mb-10`}>
                Pre-competitive basis, negotiated terms, protected confidentiality.
              </h2>
              <p className="tnr text-[16px] leading-[1.9] text-[#2C2C2C] mb-6">
                {WHY[0]}
              </p>
              <p className={`${BODY} mb-8`}>{WHY[1]}</p>
              <TextLink href="/usa/multifamily">Core Focus: US Multifamily</TextLink>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white border border-[#E5E2DC] p-8 lg:p-10">
                <h3 className={`${CARD_TITLE} text-[#2C2C2C]`}>
                  What we require to begin
                </h3>
                <ul className="mt-6 space-y-4">
                  {REQUIREMENTS.map((r) => (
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
            The best assets are never listed. They are introduced.{' '}
            <span className="text-[#C9A87C]">Access begins with a mandate.</span>
          </p>
          <Link href="/usa/contact" className={`${BTN_DARK} shrink-0`}>
            Request Off-Market Access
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
                From mandate to close, without touching the open market.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className={BODY}>
                Every off-market engagement follows the same four stages — the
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
          DISCRETION SAFEGUARDS
      ═══════════════════════════════════════════════════════════ */}
      <section id="discretion" className="scroll-mt-24 bg-[#17251D] text-white">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-16">
            <div className="lg:col-span-7">
              <Eyebrow dark>Discretion Safeguards</Eyebrow>
              <h2 className={H2_DARK}>Quiet is a process, not a promise.</h2>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className="tnr text-[14px] leading-[1.9] text-white/70">
                Four safeguards govern every off-market mandate. They are the
                reason owners open doors to us — and the reason they open them
                again.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10">
            {DISCRETION.map((p, i) => (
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
              <h2 className={H2}>One point on the risk spectrum.</h2>
              <p className={`${BODY} mt-8`}>
                Depending on the mandate, the same relationship network supports
                stabilised, value-add, opportunistic and distressed acquisition
                across U.S. commercial real estate.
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
              <Eyebrow>Off-Market Enquiries</Eyebrow>
              <h2 className={`${H2} mb-6`}>
                Off-market acquisitions: frequently asked questions
              </h2>
              <p className="tnr text-[14px] leading-[1.8] text-[#5A5A5A]">
                How confidential sourcing works, who it is for and what it is not.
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
                advisers and appropriately licensed US professionals. Off-market
                opportunities are introduced on a best-efforts basis under a
                written mandate; no outcome is guaranteed. This page is general
                information and not tax, legal or investment advice.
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
            Off-market access begins with a mandate, not a search.
          </h2>
          <p className="tnr mx-auto mt-8 max-w-2xl text-[14px] leading-[1.9] text-white/70">
            Define your acquisition criteria and we will originate against them —
            quietly, and on your behalf alone.
          </p>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/usa/contact" className={BTN_DARK}>
              Request Off-Market Access
            </Link>
            <Link href="/usa/acquire" className={BTN_GHOST}>
              All Acquisition Strategies
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}