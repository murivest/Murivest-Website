/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — GLOBAL HOMEPAGE (private-office grade, non-standard structure)

   Brief: minimalistic and luxurious — a first impression for significant
   private capital. Not a standard commercial real estate homepage: no metric
   strip, no card stack, no lead-gen above the fold. The page reads like the
   entrance hall of a private office — cinematic hero, a quiet manifesto, the
   Private Workspace entrance, a numbered practice index, and the concierge
   close. Every section is separated by hairlines and whitespace, never boxes.

   Design system: aligned 1:1 with the revised USA homepage, About page,
   Advisory hub, Leadership page and acquire subpages.
   Fonts:   Cinzel 400 (HERO ONLY — wordmark) via next/font/google.
            The Seasons (all headings outside the hero) — licensed display
            serif by My Creative Land; NOT on Google Fonts or any free CDN,
            so it is self-hosted via @font-face with a serif fallback stack.
            Times New Roman (all paragraphs / body copy) — system font.
            Jost 300/400 (eyebrows, labels, buttons, FAQ chrome).
   Palette: hero #17251D · ivory #F8F7F4 · white cards · border #E5E2DC ·
            ink #2C2C2C · muted #5A5A5A · bronze #8B7355 · gold #C9A87C ·
            deep green #0B3D2E.
   Motifs:  gold-rule eyebrows · hairline gap-px grids · hero-reveal motion ·
            Seasons wordmark + region chip · details/summary FAQ.
   New in this revision:
     • THE PRIVATE WORKSPACE — an institutional, minimal section for private
       clients to enter or request admission to investors.murivest.com, plus
       the Private Investor application install button (PWA) via the shared
       InstallAppButton component. The language of the room — principals,
       family offices, written mandates, discretion — does the positioning;
       it is never named outright.
     • Structure reordered: manifesto replaces the trust-metric strip; the
       practice is a numbered hairline index, not a card grid; the newsletter
       becomes "Correspondence"; the page closes on the firm's slogan.
   Compliance: advisory-only · no pooled capital · mandate-based · KYC/AML.
─────────────────────────────────────────────────────────────────────────────── */

import { Cinzel, Jost } from 'next/font/google';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import CEOInstitutionalProfile from '@/components/CEOInstitutionalProfile';
import InstallAppButton from '@/components/InstallAppButton';

export const metadata: Metadata = {
  title: 'Murivest Group Ltd | Global Commercial Real Estate Services',
  description:
    'Murivest Group is the global leader in commercial real estate services and investment advisory specializing in institutional-grade opportunities. Mandate-based advisory for office, industrial, and investment Globally.',
  keywords: [
    'commercial real estate services Kenya',
    'Nairobi commercial property',
    'office space Nairobi',
    'industrial property Kenya',
    'investment advisory Kenya',
    'East Africa real estate',
    'Murivest Group Ltd',
    'Mark Muriithi',
    'commercial property underwriting',
    'exit strategy advisory',
    'private client real estate advisory',
    'family office real estate advisory',
  ],
  openGraph: {
    title: 'Murivest Group Ltd | Global Commercial Real Estate Services',
    description:
      'Murivest Group is the global leader in commercial real estate services and investment advisory specializing in institutional-grade opportunities. Mandate-based advisory for office, industrial, and investment Globally.',
    url: 'https://murivest.com',
    siteName: 'Murivest Group Ltd',
    locale: 'en_KE',
    type: 'website',
    images: [
      {
        url: 'https://murivest.com/images/hero.jpg',
        alt: "Luxury architectural setting representing Murivest's global presence",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Murivest Group Ltd | Global Commercial Real Estate Services',
    description:
      'Murivest Group is the global leader in commercial real estate services and investment advisory specializing in institutional-grade opportunities.',
  },
  alternates: { canonical: 'https://murivest.com' },
  robots: {
    index: true,
    follow: true,
    'max-snippet': -1,
    'max-image-preview': 'large',
  },
};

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
   an equivalent serif stack (Georgia → Times), so nothing ever breaks. */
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

/* ─── HERO MOTION (safe if globals.css defines it too) ────────── */
const HERO_CSS = `
@keyframes mrFadeUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
.hero-reveal { animation: mrFadeUp .9s cubic-bezier(.25,.1,.25,1) .05s both; }
.hero-reveal-delayed { animation: mrFadeUp .9s cubic-bezier(.25,.1,.25,1) .3s both; }
@keyframes mrCue { 0%, 100% { opacity: .35; transform: scaleY(.45); } 50% { opacity: 1; transform: scaleY(1); } }
.mr-cue { animation: mrCue 2.6s ease-in-out infinite; transform-origin: top; }
@media (prefers-reduced-motion: reduce) {
  .hero-reveal, .hero-reveal-delayed, .mr-cue { animation: none; }
}
details > summary::-webkit-details-marker { display: none; }
`;

/* ─── DATA (preserved verbatim from the previous revision) ────── */
const SERVICES = [
  {
    title: 'Commercial Advisory',
    desc: 'End-to-end advisory for office, industrial, and mixed-use assets. Site selection, lease structuring, and transaction execution aligned with institutional underwriting standards.',
    href: '/kenya/commercial-real-estate',
  },
  {
    title: 'Investment Advisory',
    desc: 'Acquisition and disposition counsel for commercial property portfolios. Discreet mandate-based engagements with confidentiality and pricing discipline on every transaction.',
    href: '/kenya/process',
  },
  {
    title: 'Exit Strategy & Risk Engineering',
    desc: 'Structured exit planning, lease reversion analysis, and counterparty risk mitigation. We engineer de-risking pathways before capital is deployed, not after.',
    href: '/kenya/exit-strategy-planning',
  },
  {
    title: 'Market Intelligence',
    desc: 'Primary research from Nairobi ground data. Market theses, sector analysis, and allocation briefings drawn from on-the-ground due diligence, not third-party aggregates.',
    href: '/kenya/research',
  },
];

const INSIGHTS = [
  {
    category: 'Investment and Wealth',
    date: 'July 2026',
    title: 'Where are Institutions deploying their capital for investments & income in 2026?',
    subtitle: 'Global de-dollarization is not an academic debate. It is a capital flow reality reshaping commercial real estate pricing in selected African markets.',
    href: '/research/global-macro-allocation-commercial-real-estate-dedollarization-2026',
    image: '/research-images/global-macro-allocation-commercial-real-estate-dedollarization-2026.webp',
  },
  {
    href: '/united-kingdom/research/industrial-property-investment-uk-growth-corridors-2026',
    title: 'Where to Buy UK Industrial Property in 2026?',
    subtitle: "Infrastructure-led analysis of the UK's premier logistics corridors, examining motorway networks, port connectivity, and land constraints to identify optimal industrial deployment locations.",
    image: '/research-images/industrial-property-investment-uk-growth-corridors-2026.webp',
    category: 'Asset Class Intelligence',
    date: 'June 2026',
  },
  {
    href: '/usa/research/us-investors-rotating-into-uk-property-2026',
    title: 'Why American Capital Is Rotating Into UK Real Estate',
    subtitle: 'US investors are increasingly allocating capital into UK residential and commercial property as taxes, insurance costs, and market fragmentation reshape global investment strategy.',
    image: '/research-images/us-investors-uk-property-2026.webp',
    category: 'USA Capital Markets',
    date: 'May 2026',
  },
];

const COMMITMENTS = [
  {
    title: 'Our Story',
    desc: 'We bring the diverse knowledge of our people, clients, and partners to realize potential in every market we serve.',
    href: '/about',
  },
  {
    title: 'Governance',
    desc: 'Formal scope documentation, KYC/AML verification, and transparent fee structures on every mandate. Upholding the highest standards in the way we do business.',
    href: '/governance',
  },
  {
    title: 'Sustainability',
    desc: 'Minimizing the environmental impact of the built environment is both a responsibility and an opportunity. ESG-integrated advisory.',
    href: '/sustainability',
  },
  {
    title: 'Culture',
    desc: 'An inclusive culture is a thriving culture. We are committed to our people feeling valued, heard, and empowered to lead.',
    href: '/careers',
  },
];

const FAQS = [
  {
    question: 'What distinguishes Murivest from global brokerage networks like CBRE, JLL, or Knight Frank?',
    answer:
      'Unlike global brokerage networks such as CBRE, JLL, Knight Frank, Savills, Colliers, and Cushman & Wakefield, Murivest maintains a dedicated on-the-ground presence in Kenya and East Africa with a mandate-based advisory model. We do not operate a franchised network. Every professional is a direct employee, and every mandate is underwritten to institutional standards.',
  },
  {
    question: "Who are Murivest's typical clients?",
    answer:
      'We advise private capital, family offices, and institutional-minded investors on commercial property acquisitions, dispositions, and strategy Globally. Our relationships are mandate-based, confidential, and typically initiated through direct referral.',
  },
  {
    question: 'What asset classes does Murivest cover?',
    answer:
      'Our advisory spans Grade A office, industrial and logistics, retail and mixed-use, and hospitality Globally. We maintain specialist knowledge for each sector rather than broad, shallow coverage.',
  },
  {
    question: 'How does Murivest verify counterparty compliance?',
    answer:
      'All engagements require KYC and AML verification, source-of-funds review, and formal scope documentation before commencement. Murivest maintains full professional indemnity coverage.',
  },
  {
    question: 'Does Murivest manage capital or operate investment funds?',
    answer:
      'No. Murivest does not operate collective investment schemes, pool investor capital, or offer regulated financial products. All engagements are advisory in nature.',
  },
];

const ABOUT_PARAGRAPHS = [
  `Murivest Group Ltd was founded in 2025 in Nairobi, Kenya by Mark Muriithi to address a structural gap in East African commercial real estate markets. Institutional-grade advisory—disciplined underwriting, title risk mitigation, exit planning, and off-market execution—remains scarce in frontier markets. Most operators function as brokers or developers, leaving investors without the rigorous mandate architecture expected in mature markets.`,
  `Murivest bridges this divide by combining structured advisory, disciplined underwriting, and off-market execution for commercial real estate Globally. Every mandate is advisory-only. We do not pool capital or operate collective investment schemes. Our model is built on transparency, verifiable ground data, and alignment with institutional expectations—governance, reporting, and risk engineering that withstands scrutiny from private capital, family offices, and institutional-minded investors.`,
];

const TRUST_METRICS = [
  { value: '8–15%', label: 'Targeted Risk-Adjusted Returns' },
  { value: 'Decades', label: 'Leadership Experience' },
  { value: 'Institutional Real Estate', label: 'Focus' },
  { value: 'Global', label: 'Coverage' },
];

/* ─── NEW DATA — private workspace, principles, geography ─────── */
const WORKSPACE_ROWS = [
  {
    title: 'Mandate Progress',
    desc: 'Live status of every open instruction — origination, underwriting, execution.',
  },
  {
    title: 'Off-Market Briefings',
    desc: 'Opportunities circulated to clients under mandate before they reach the wider market.',
  },
  {
    title: 'Desk Correspondence',
    desc: 'A direct, documented line to the advisory desk. No queues, no intermediaries.',
  },
  {
    title: 'The Private Archive',
    desc: 'Executed mandates, valuations and reporting held in one authenticated place.',
  },
];

const PRINCIPLES = [
  {
    title: 'Discretion',
    desc: 'Engagements are confidential by design. Names, positions and objectives are never circulated.',
  },
  {
    title: 'Mandate',
    desc: 'Every advisory relationship begins with written instruction and ends with documented delivery.',
  },
  {
    title: 'Underwriting',
    desc: 'Institutional discipline — title, counterparty, exit — applied to every transaction, at every size.',
  },
];

const GEOGRAPHY = [
  { city: 'Nairobi', region: 'East Africa · Headquarters', coords: '1.2921° S, 36.8219° E' },
  { city: 'London', region: 'United Kingdom', coords: '51.5074° N, 0.1278° W' },
  { city: 'Global', region: 'International Mandates', coords: 'Served by correspondence' },
];

/* ─── SHARED STYLES ───────────────────────────────────────────── */
const SEASONS = 'seasons'; // The Seasons display serif — see FONT_CSS above

const SECTION_PAD = 'mx-auto max-w-[1400px] px-6 md:px-12 lg:px-16';
const H2 = `${SEASONS} text-3xl md:text-4xl lg:text-[2.75rem] text-[#2C2C2C] leading-[1.15] tracking-[0.005em]`;
const H2_DARK = `${SEASONS} text-3xl md:text-4xl lg:text-[2.75rem] text-[#F8F7F4] leading-[1.15] tracking-[0.005em]`;
const BODY = 'tnr text-[14px] leading-[1.9] text-[#5A5A5A]';
const FOCUS =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B7355] focus-visible:ring-offset-2';

const BTN_ON_DARK = `inline-flex items-center justify-center px-8 py-4 bg-[#F8F7F4] text-[#0B3D2E] text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#C9A87C] hover:text-[#17251D] transition-colors duration-500 ${FOCUS}`;
const BTN_GHOST_DARK = `inline-flex items-center justify-center px-8 py-4 border border-white/40 text-[#F8F7F4] text-[11px] tracking-[0.2em] uppercase font-medium hover:border-[#C9A87C] hover:text-[#C9A87C] transition-colors duration-500 ${FOCUS}`;
const BTN_PRIMARY = `inline-flex items-center justify-center px-8 py-4 bg-[#0B3D2E] text-[#F8F7F4] text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#8B7355] transition-colors duration-500 shrink-0 ${FOCUS}`;

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span
        className={`w-8 h-[1px] ${light ? 'bg-[#C9A87C]' : 'bg-[#8B7355]'}`}
        aria-hidden="true"
      />
      <p
        className={`text-[10px] tracking-[0.35em] uppercase font-medium ${
          light ? 'text-[#C9A87C]' : 'text-[#8B7355]'
        }`}
      >
        {children}
      </p>
    </div>
  );
}

/* ─── MAIN PAGE ───────────────────────────────────────────────── */

export default function GlobalHomePage() {
  return (
    <main
      className={`${jost.className} bg-[#F8F7F4] text-[#2C2C2C] antialiased selection:bg-[#8B7355]/20`}
    >
      {/* NON-GOOGLE FONTS + HERO MOTION */}
      <style dangerouslySetInnerHTML={{ __html: FONT_CSS }} />
      <style dangerouslySetInnerHTML={{ __html: HERO_CSS }} />

      {/* SCHEMA.ORG */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'WebSite',
                '@id': 'https://murivest.com/#website',
                url: 'https://murivest.com',
                name: 'Murivest Group Ltd',
                publisher: { '@id': 'https://murivest.com/#organization' },
                inLanguage: 'en-KE',
              },
              {
                '@type': 'Organization',
                '@id': 'https://murivest.com/#organization',
                name: 'Murivest Group Ltd',
                alternateName: 'Murivest',
                url: 'https://murivest.com',
                logo: 'https://murivest.com/logo.png',
                foundingDate: '2025',
                founder: {
                  '@type': 'Person',
                  name: 'Mark Muriithi',
                  jobTitle: 'Chief Executive Officer',
                },
                address: {
                  '@type': 'PostalAddress',
                  addressLocality: 'Nairobi',
                  addressCountry: 'KE',
                },
                foundingLocation: {
                  '@type': 'City',
                  name: 'Nairobi',
                  containedInCountry: {
                    '@type': 'Country',
                    name: 'Kenya',
                  },
                },
                description:
                  'Global commercial real estate services firm founded in 2025 by Mark Muriithi. Mandate-based advisory for office, industrial, and investment Globally.',
                contactPoint: {
                  '@type': 'ContactPoint',
                  contactType: 'Advisory Enquiries',
                  email: 'capital@murivest.com',
                  telephone: '+254-115-277-610',
                  areaServed: ['KE', 'RW', 'UG', 'TZ'],
                  availableLanguage: ['English'],
                },
              },
              {
                '@type': 'WebPage',
                '@id': 'https://murivest.com/#webpage',
                url: 'https://murivest.com',
                name: 'Murivest Group Ltd | Global Commercial Real Estate Services',
                isPartOf: { '@id': 'https://murivest.com/#website' },
                publisher: { '@id': 'https://murivest.com/#organization' },
                inLanguage: 'en-KE',
              },
              {
                '@type': 'FAQPage',
                '@id': 'https://murivest.com/#faq',
                mainEntity: FAQS.map((f) => ({
                  '@type': 'Question',
                  name: f.question,
                  acceptedAnswer: { '@type': 'Answer', text: f.answer },
                })),
              },
            ],
          }).replace(/</g, '\\u003c'),
        }}
      />

      {/* ═══════════════════════════════════════════════════════════
          HERO — Cinzel wordmark, the only Cinzel use.
          Reads like the title card of a private film: wordmark, rule,
          "Presents", the slogan, and a bottom strip of coordinates.
      ═══════════════════════════════════════════════════════════ */}
      <section className="relative flex min-h-[100svh] w-full flex-col overflow-hidden bg-[#17251D]">
        <Image
          src="/images/hero.jpg"
          alt="Luxury architectural setting representing Murivest's global presence"
          fill
          priority
          quality={85}
          sizes="100vw"
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/5 to-black/20" />

        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pt-[8svh] text-center text-white">
          <div className="hero-reveal inline-flex flex-col items-center drop-shadow-[0_1px_8px_rgba(0,0,0,0.25)]">
            <h1
              className={`${cinzel.className} pl-[0.1em] text-[1.9rem] font-normal uppercase leading-none tracking-[0.1em] sm:text-4xl md:text-5xl lg:text-[3.5rem]`}
            >
              Murivest
            </h1>

            <div className="mt-2 h-px w-full bg-white/90" />

            <p
              className={`${jost.className} mt-2 pl-[0.5em] text-[9px] font-light uppercase tracking-[0.5em] sm:text-[10px] md:text-xs`}
            >
              Group
            </p>
          </div>

          <div className="hero-reveal-delayed mt-20 drop-shadow-[0_1px_6px_rgba(0,0,0,0.25)] sm:mt-24 md:mt-28">
            <p
              className={`${jost.className} pl-[0.9em] text-sm font-light uppercase tracking-[0.9em] text-white/90 sm:text-base md:text-lg`}
            >
              Presents
            </p>
            <p
              className={`${jost.className} mt-4 pl-[0.5em] text-xs font-normal uppercase tracking-[0.5em] sm:text-sm md:text-base`}
            >
              Global Commercial Real Estate Services
            </p>
            <p
              className={`${SEASONS} mt-10 text-lg italic text-white/85 sm:text-xl md:text-2xl`}
            >
              The Concierge of Capital.
            </p>
          </div>
        </div>

        {/* Bottom strip — coordinates, establishment, invitation */}
        <div className="relative z-10 w-full border-t border-white/15">
          <div
            className={`${SECTION_PAD} flex items-center justify-between gap-6 py-5 text-[9px] font-light uppercase tracking-[0.35em] text-white/55`}
          >
            <span>By introduction</span>
            <span className="hidden md:inline">Est. MMXXV — Nairobi</span>
            <span className="hidden sm:inline">1.2921° S, 36.8219° E</span>
            <span className="flex items-center gap-3 text-white/70">
              Enter
              <span className="mr-cue block h-6 w-[1px] bg-[#C9A87C]/80" aria-hidden="true" />
            </span>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          THE OFFICE — quiet manifesto. Replaces the trust-metric
          strip: the statement does the positioning, the paragraphs
          carry the foundation, the principles carry the proof.
      ═══════════════════════════════════════════════════════════ */}
      <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
        <div className={`${SECTION_PAD} py-24 lg:py-36`}>
          <Eyebrow light>The Office</Eyebrow>
          <h2 className={`${H2_DARK} max-w-4xl`}>
            Quiet counsel for <em className="italic text-[#C9A87C]">private</em> capital.
          </h2>

          <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
            <div className="lg:col-span-7">
              {ABOUT_PARAGRAPHS.map((p, i) => (
                <p key={i} className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  {p}
                </p>
              ))}
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
              <div className="divide-y divide-white/10">
                {PRINCIPLES.map((pr) => (
                  <div key={pr.title} className="py-6 first:pt-0 last:pb-0">
                    <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#C9A87C]">
                      {pr.title}
                    </p>
                    <p className="tnr mt-3 text-[13px] leading-[1.85] text-white/60">
                      {pr.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

 
      {/* ============================================================
          MURIVEST INVESTOR SUITE
          Private investor portal showcase
          investors.murivest.com
      ============================================================ */}

      <section
        id="investor-suite"
        className="overflow-hidden border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#17251D]"
      >
        <div className={`${SECTION_PAD} py-24 lg:py-32`}>

          {/* INTRODUCTION */}
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Eyebrow>THE MURIVEST PRIVATE CLIENT EXPERIENCE</Eyebrow>

              <h2 className={`${H2} mt-5`}>
                Introducing Investor Suite.
              </h2>

              <p className={`${BODY} mt-6 max-w-xl`}>
                A dedicated digital environment for principals, private
                investors and family offices to access curated real estate
                opportunities, institutional investment intelligence and
                confidential portfolio information.
              </p>
            </div>

            <div className="lg:col-span-5 lg:pb-2 lg:text-right">
              <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#A47E50]">
                Private access · Institutional intelligence
              </p>

              <p className="tnr mt-3 text-sm leading-7 text-[#66665F]">
                Your relationship with Murivest, extended into a
                secure and dedicated digital experience.
              </p>
            </div>
          </div>

          {/* PRODUCT SHOWCASE */}
          <div className="relative mt-14 overflow-hidden border border-[#E5E0D6] bg-[#F1EFE9]">

            <div className="grid lg:grid-cols-12">

              {/* LEFT: PLATFORM DESCRIPTION */}
              <div className="relative z-10 flex flex-col justify-center px-8 py-12 md:px-14 lg:col-span-6 lg:px-16 lg:py-20">

                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-[#B8956B]" />
                  <span className="text-[9px] font-medium uppercase tracking-[0.35em] text-[#94754F]">
                    Your private investment environment
                  </span>
                </div>

                <h3 className="mt-8 font-serif text-4xl leading-[1.12] tracking-tight text-[#17251D] md:text-5xl">
                  Real estate intelligence.
                  <span className="block italic text-[#A9855C]">
                    Within your reach.
                  </span>
                </h3>

                <p className="tnr mt-7 max-w-lg text-[14px] leading-[2] text-[#66665F]">
                  Investor Suite brings your investment relationship
                  into one dedicated environment. Discover opportunities,
                  review investment propositions, track mandates and
                  access the information relevant to your capital.
                </p>

                {/* PLATFORM CAPABILITIES */}
                <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8">

                  {[
                    {
                      number: "01",
                      title: "Private Opportunities",
                      desc: "Curated and confidential property briefs."
                    },
                    {
                      number: "02",
                      title: "Investment Studio",
                      desc: "Financial modelling and investment analysis."
                    },
                    {
                      number: "03",
                      title: "Portfolio Oversight",
                      desc: "Track your investments and interests."
                    },
                    {
                      number: "04",
                      title: "Mandate Management",
                      desc: "Define criteria and investment instructions."
                    }
                  ].map((item) => (
                    <div key={item.number} className="border-t border-[#DCD6CA] pt-4">
                      <span className="text-[9px] tracking-[0.2em] text-[#B8956B]">
                        {item.number}
                      </span>

                      <h4 className="mt-2 font-serif text-base text-[#17251D]">
                        {item.title}
                      </h4>

                      <p className="mt-2 text-[11px] leading-6 text-[#77766E]">
                        {item.desc}
                      </p>
                    </div>
                  ))}

                </div>

                <div className="mt-12 flex flex-wrap items-center gap-5">
                  <a
                    href="https://investors.murivest.com"
                    className="inline-flex min-h-12 items-center justify-center gap-4 bg-[#17251D] px-7 py-4 text-[9px] font-medium uppercase tracking-[0.22em] text-white transition-colors hover:bg-[#294735]"
                  >
                    Explore Investor Suite
                    <span aria-hidden="true">↗</span>
                  </a>

                  <span className="text-[9px] uppercase tracking-[0.2em] text-[#77766E]">
                    investors.murivest.com
                  </span>
                </div>

              </div>

              {/* RIGHT: IPHONE PRODUCT PREVIEW */}
              <div className="relative flex min-h-[480px] items-center justify-center overflow-hidden bg-[#EAE7DF] px-6 pt-10 lg:col-span-6 lg:min-h-[700px]">

                {/* Decorative background */}
                <div
                  className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#B8956B]/20"
                  aria-hidden="true"
                />

                <div
                  className="absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#B8956B]/20"
                  aria-hidden="true"
                />

                <div className="relative z-10 w-full max-w-[460px]">
                  <Image
                    src="/investor-suite.png"
                    alt="Murivest Investor Suite displayed on a premium smartphone"
                    width={1170}
                    height={1400}
                    priority
                    className="h-auto w-full object-contain drop-shadow-2xl"
                    sizes="(max-width: 1024px) 90vw, 460px"
                  />
                </div>

                {/* Floating label */}
                <div className="absolute bottom-8 left-6 z-20 border border-[#D8CDBB] bg-[#F8F7F4]/95 px-5 py-3 backdrop-blur-sm md:bottom-12 md:left-10">
                  <p className="text-[8px] uppercase tracking-[0.3em] text-[#A47E50]">
                    The Murivest platform
                  </p>
                  <p className="mt-1 font-serif text-sm text-[#17251D]">
                    Your capital. Your perspective.
                  </p>
                </div>

              </div>
            </div>
          </div>

          {/* PRIVATE ACCESS PANEL */}
          <div className="mt-8 border border-[#17251D]/20 bg-[#17251D] text-[#F8F7F4]">

            <div className="grid lg:grid-cols-12">

              {/* LEFT: PRIVATE ACCESS */}
              <div className="p-8 md:p-12 lg:col-span-7 lg:p-14">

                <p className="text-[9px] font-medium uppercase tracking-[0.35em] text-[#C9A87C]">
                  Private Client Access
                </p>

                <h3 className="mt-6 font-serif text-3xl leading-tight md:text-4xl">
                  An extension of your
                  <span className="block italic text-[#C9A87C]">
                    Murivest relationship.
                  </span>
                </h3>

                <p className="tnr mt-6 max-w-lg text-[13px] leading-[2] text-white/60">
                  Enter Investor Suite using your existing credentials,
                  or request admission for consideration as a private
                  client, principal or nominated representative.
                </p>

                {/* ACCESS ACTIONS */}
                <div className="mt-9 flex flex-col gap-4 sm:flex-row">

                  <a
                    href="https://investors.murivest.com"
                    className={BTN_ON_DARK}
                  >
                    Enter Investor Suite
                  </a>

                  <a
                    href="https://investors.murivest.com/register"
                    className={BTN_GHOST_DARK}
                  >
                    Request Investor Access
                  </a>

                </div>

                <p className="mt-9 text-[9px] uppercase leading-6 tracking-[0.2em] text-white/35">
                  Admission subject to verification · Written mandates ·
                  Confidential client engagement
                </p>

              </div>

              {/* RIGHT: INSTALL APPLICATION */}
              <div className="flex flex-col justify-center border-t border-white/10 p-8 md:p-12 lg:col-span-5 lg:border-l lg:border-t-0 lg:p-14">

                <div className="flex h-12 w-12 items-center justify-center border border-[#C9A87C]/50 text-[#C9A87C]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <rect x="5" y="2" width="14" height="20" rx="2" />
                    <path d="M9 18h6" />
                  </svg>
                </div>

                <p className="mt-7 text-[9px] font-medium uppercase tracking-[0.3em] text-[#C9A87C]">
                  Take Investor Suite With You
                </p>

                <h4 className="mt-3 font-serif text-2xl">
                  Your private office.
                  <span className="block italic text-white/65">
                    On your device.
                  </span>
                </h4>

                <p className="tnr mt-5 text-[13px] leading-[1.9] text-white/55">
                  Install the Murivest Investor Suite application on
                  your phone or desktop for convenient, app-like access
                  to your private investment environment.
                </p>

                {/* EXISTING PWA INSTALL COMPONENT */}
                <div className="mt-8">
                  <InstallAppButton tone="dark" />
                </div>

                <p className="mt-5 text-[10px] leading-6 text-white/35">
                  Installation options depend on your device and browser.
                  On iPhone, follow the Add to Home Screen instructions.
                </p>

              </div>
            </div>
          </div>

          {/* FOOTNOTE */}
          <div className="mt-7 flex flex-col justify-between gap-3 border-t border-[#E5E2DC] pt-6 sm:flex-row sm:items-center">

            <p className="text-[9px] uppercase tracking-[0.25em] text-[#77766E]">
              MURIVEST GROUP LTD
            </p>

            <p className="text-[9px] uppercase tracking-[0.2em] text-[#A47E50]">
              Discreet · Strategic · Institutional · Exceptional
            </p>

          </div>

        </div>
      </section>


      {/* ═══════════════════════════════════════════════════════════
          THE PRACTICE — a numbered hairline index, not a card grid.
      ═══════════════════════════════════════════════════════════ */}
      <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
        <div className={`${SECTION_PAD} py-24 lg:py-36`}>
          <div className="max-w-2xl">
            <Eyebrow>Commercial Real Estate Services</Eyebrow>
            <h2 className={H2}>Four disciplines. One standard of care.</h2>
          </div>

          <div className="mt-16">
            {SERVICES.map((s, i) => (
              <Link
                key={s.title}
                href={s.href}
                className={`group grid grid-cols-1 gap-3 border-t border-[#E5E2DC] py-10 transition-colors duration-300 hover:bg-[#F8F7F4]/60 lg:grid-cols-12 lg:items-baseline lg:gap-8 lg:px-4 ${
                  i === SERVICES.length - 1 ? 'border-b' : ''
                } ${FOCUS}`}
              >
                <p
                  className={`${SEASONS} text-[15px] text-[#8B7355] lg:col-span-1`}
                >
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3
                  className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8B7355] md:text-2xl lg:col-span-4`}
                >
                  {s.title}
                </h3>
                <p className="tnr text-[13.5px] leading-[1.8] text-[#5A5A5A] lg:col-span-5">
                  {s.desc}
                </p>
                <span className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#8B7355] lg:col-span-2 lg:justify-end">
                  <span className="hidden lg:inline">Learn More</span>
                  <span className="w-6 h-[1px] bg-current transition-all duration-300 group-hover:w-10" />
                </span>
              </Link>
            ))}
          </div>

          {/* Geography — coverage stated like a private bank */}
          <div className="mt-20 border-t border-[#E5E2DC] pt-12">
            <div className="grid gap-10 sm:grid-cols-3">
              {GEOGRAPHY.map((g) => (
                <div key={g.city}>
                  <p className={`${SEASONS} text-xl text-[#2C2C2C]`}>{g.city}</p>
                  <p className="mt-2 text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]">
                    {g.region}
                  </p>
                  <p className="tnr mt-2 text-[12px] italic text-[#5A5A5A]/80">
                    {g.coords}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          LEADERSHIP
      ═══════════════════════════════════════════════════════════ */}
      <CEOInstitutionalProfile />

      {/* ═══════════════════════════════════════════════════════════
          RESEARCH & INTELLIGENCE
      ═══════════════════════════════════════════════════════════ */}
      <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
        <div className={`${SECTION_PAD} py-24 lg:py-36`}>
          <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Eyebrow>Research &amp; Intelligence</Eyebrow>
              <h2 className={H2}>Global Commercial Real Estate Research</h2>
            </div>
            <Link
              href="/research"
              className={`group inline-flex shrink-0 items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#8B7355] transition-colors duration-300 hover:text-[#2C2C2C] ${FOCUS}`}
            >
              <span>Explore All Research</span>
              <span className="w-6 h-[1px] bg-current transition-all duration-300 group-hover:w-10" />
            </Link>
          </div>

          <div className="grid gap-8 md:grid-cols-3 lg:gap-10">
            {INSIGHTS.map((item) => (
              <Link key={item.title} href={item.href} className="group block">
                <div className="relative mb-6 aspect-[16/10] overflow-hidden border border-[#E5E2DC]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mb-3 flex items-center gap-3">
                  <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#8B7355]">
                    {item.category}
                  </span>
                  <span className="h-[1px] w-3 bg-[#E5E2DC]" aria-hidden="true" />
                  <span className="text-[11px] text-[#5A5A5A]/70">{item.date}</span>
                </div>
                <h3
                  className={`${SEASONS} mb-3 text-[19px] leading-[1.35] text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8B7355]`}
                >
                  {item.title}
                </h3>
                <p className="tnr text-[13px] leading-[1.7] text-[#5A5A5A]">
                  {item.subtitle}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          OUR COMMITMENT
      ═══════════════════════════════════════════════════════════ */}
      <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
        <div className={`${SECTION_PAD} py-24 lg:py-36`}>
          <div className="mb-16 text-center">
            <div className="mb-6 flex items-center justify-center gap-3">
              <span className="h-[1px] w-8 bg-[#8B7355]" aria-hidden="true" />
              <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-[#8B7355]">
                Our Commitment
              </p>
              <span className="h-[1px] w-8 bg-[#8B7355]" aria-hidden="true" />
            </div>
            <h2 className={H2}>Principles That Govern Our Practice</h2>
          </div>

          <div className="grid gap-px border border-[#E5E2DC] bg-[#E5E2DC] sm:grid-cols-2 lg:grid-cols-4">
            {COMMITMENTS.map((c) => (
              <div
                key={c.title}
                className="group bg-white p-8 transition-colors duration-500 hover:bg-[#F8F7F4] lg:p-10"
              >
                <h3
                  className={`${SEASONS} mb-4 text-[1.15rem] leading-[1.3] text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8B7355]`}
                >
                  {c.title}
                </h3>
                <p className="tnr mb-6 text-[13px] leading-[1.8] text-[#5A5A5A]">
                  {c.desc}
                </p>
                <Link
                  href={c.href}
                  className={`group/link inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.2em] text-[#8B7355]/80 transition-colors duration-300 hover:text-[#8B7355] ${FOCUS}`}
                >
                  <span>Read More</span>
                  <span className="h-[1px] w-4 bg-current transition-all duration-300 group-hover/link:w-8" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          CORRESPONDENCE — the newsletter, restated quietly.
      ═══════════════════════════════════════════════════════════ */}
      <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
        <div className={`${SECTION_PAD} py-24 lg:py-32`}>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-24">
            <div className="lg:col-span-5">
              <Eyebrow>Correspondence</Eyebrow>
              <h2 className={`${H2} mb-6`}>
                Quarterly intelligence, quietly delivered.
              </h2>
              <p className={BODY}>
                Quarterly market intelligence, sector theses, and allocation strategy
                briefings delivered directly to institutional inboxes.
              </p>
            </div>

            <div className="lg:col-span-7">
              <form
                className="flex flex-col gap-6 sm:flex-row sm:items-end sm:gap-8"
                action="/api/subscribe"
                method="POST"
              >
                <input
                  type="email"
                  name="email"
                  placeholder="Institutional email address"
                  required
                  className="tnr flex-1 border-b border-[#E5E2DC] bg-transparent px-1 py-4 text-[14px] text-[#2C2C2C] placeholder:text-[#5A5A5A]/50 transition-colors duration-300 focus:border-[#8B7355] focus:outline-none"
                />
                <button type="submit" className={BTN_PRIMARY}>
                  Subscribe
                </button>
              </form>
              <p className="tnr mt-4 text-[11px] italic text-[#5A5A5A]/70">
                By subscribing, you agree to receive institutional research communications.
                You may unsubscribe at any time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          FAQ
      ═══════════════════════════════════════════════════════════ */}
      <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
        <div className={`${SECTION_PAD} py-24 lg:py-36`}>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-24">
            <div className="lg:col-span-4">
              <Eyebrow>Institutional Enquiries</Eyebrow>
              <h2 className={`${H2} mb-6`}>Frequently Asked Questions</h2>
              <p className={BODY}>
                Answers to common questions from private capital, family offices, and institutional allocators.
              </p>
            </div>

            <div className="lg:col-span-8">
              {FAQS.map((faq) => (
                <details key={faq.question} className="group border-b border-[#E5E2DC] py-6">
                  <summary
                    className={`flex list-none cursor-pointer items-start justify-between gap-4 [&::-webkit-details-marker]:hidden ${FOCUS}`}
                  >
                    <span
                      className={`${SEASONS} text-[17px] leading-snug text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8B7355] md:text-[18px]`}
                    >
                      {faq.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="mt-0.5 text-lg font-light leading-none text-[#8B7355] transition-transform duration-300 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="tnr mt-4 max-w-2xl text-[14px] leading-[1.85] text-[#5A5A5A]">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          CLOSING — the slogan, the desk, the compliance line.
      ═══════════════════════════════════════════════════════════ */}
      <section className="bg-[#17251D] text-[#F8F7F4]">
        <div className={`${SECTION_PAD} py-24 lg:py-32`}>
          <div className="flex flex-col gap-12 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <Eyebrow light>Murivest Group Ltd</Eyebrow>
              <p className={`${SEASONS} text-3xl italic leading-[1.2] text-[#F8F7F4] md:text-4xl lg:text-[2.75rem]`}>
                The Concierge of Capital.
              </p>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-xl text-[14px] leading-[1.9] text-white/70">
                Engagements open with a confidential discussion of objectives,
                followed by a written mandate. Advisory-only: Murivest does not pool
                capital and verifies every counterparty through KYC/AML.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row lg:items-end">
              <Link href="/contact" className={BTN_ON_DARK}>
                Request a Private Briefing
              </Link>
              <a
                href="https://investors.murivest.com"
                className={BTN_GHOST_DARK}
              >
                Enter the Workspace
              </a>
            </div>
          </div>

          <div className="mt-16 border-t border-white/10 pt-8">
            <p className="text-[10px] uppercase tracking-[0.3em] text-white/50">
              capital@murivest.com · +254 115 277 610 · Nairobi · East Africa · United Kingdom · International Markets
            </p>
            <p className="mt-4 text-[10px] uppercase tracking-[0.3em] text-white/40">
              Advisory-only engagement · No pooled capital · Written mandate · KYC/AML verified · General information and not tax, legal or investment advice
            </p>
            <p className="mt-4 text-[10px] uppercase tracking-[0.3em] text-white/40">
              Last reviewed 2026-11-21
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}