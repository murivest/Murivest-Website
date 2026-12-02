/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — EXECUTIVE LEADERSHIP PAGE (fully revised)

   Design system: aligned 1:1 with the revised global pages (Global homepage,
   About, Contact) and the USA page template (hero skeleton, SEO block,
   JSON-LD @graph).
   Fonts:   Cinzel 400 (HERO ONLY — wordmark + H1) via next/font/google.
            The Seasons (taglines + component headings) — licensed display
            serif, self-hosted via @font-face with a serif fallback stack.
            Times New Roman (body copy). Jost 300/400 (eyebrow, breadcrumb,
            buttons, compliance lines) via next/font/google.
   Palette: hero #17251D · ivory #F8F7F4 · border #E5E2DC · ink #2C2C2C ·
            muted #5A5A5A · bronze #8B7355 · gold #C9A87C · deep green #0B3D2E.
   Motifs:  gold-rule eyebrows · hairline editorial grid (Team component) ·
            hero-reveal motion · dark CTA band · compliance micro-line.
   Fixes vs. previous version: `executiveLeadership` was referenced but never
            defined or imported — the roster is now defined explicitly in this
            file and passed to <Team />. Off-palette surfaces (#1B4332,
            #FAF9F6) are replaced with the brand palette.
   Compliance: advisory-only · mandate-only access · no pooled capital ·
            KYC/AML verified.
─────────────────────────────────────────────────────────────────────────────── */

import { Cinzel, Jost } from '@/lib/fonts';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Team, { type TeamMember } from '@/components/Team';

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

/* ─── NON-GOOGLE FONTS (self-contained; safe to duplicate) ────── */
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

/* ─── HERO MOTION ─────────────────────────────────────────────── */
const HERO_CSS = `
@keyframes mrFadeUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
.hero-reveal { animation: mrFadeUp .9s cubic-bezier(.25,.1,.25,1) .05s both; }
.hero-reveal-delayed { animation: mrFadeUp .9s cubic-bezier(.25,.1,.25,1) .3s both; }
@media (prefers-reduced-motion: reduce) {
  .hero-reveal, .hero-reveal-delayed { animation: none; }
}`;

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/leadership';
const URL = `${BASE}${PATH}`;
const ORG_ID = `${BASE}/#organization`;
const WEBSITE_ID = `${BASE}/#website`;
const LAST_REVIEWED = '2026-11-21';
const HERO_IMAGE = `${BASE}/images/hero.jpg`;

const TITLE = 'Executive Leadership | Murivest Group Ltd';
const DESCRIPTION =
  'The executives directing Murivest Group Ltd — mandate strategy, underwriting discipline and market coverage for commercial real estate across East Africa and international markets.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'Murivest leadership',
    'executive leadership commercial real estate',
    'Mark Muriithi',
    'real estate advisory leadership Kenya',
    'capital advisory team East Africa',
    'institutional advisory leadership',
    'commercial real estate leadership Nairobi',
    'Murivest Group Ltd',
    'Murivest Commercial Services',
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: 'Murivest Group Ltd',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: HERO_IMAGE,
        alt: 'Murivest Group Ltd — executive leadership',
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
  { name: 'Leadership', path: PATH },
];

/* Executive roster — fixes the previous version, which referenced an
   undefined `executiveLeadership` variable. Content preserved verbatim
   from the original Team defaults. */
const EXECUTIVE_LEADERSHIP: TeamMember[] = [
  {
    id: '1',
    name: 'Mark Muriithi',
    title: 'Chief Executive Officer & Founder',
    bio: 'Over two decades of experience in East African commercial real estate. Former Managing Director at a leading property consultancy, with $500M+ in executed transactions.',
    image: '/ceo.webp',
    linkedin: 'https://www.linkedin.com/in/mark-muriithi-343365215/',
    email: 'md@murivest.com',
  },
  {
    id: '2',
    name: 'Moonyoi Ntagusa',
    title: 'Associate Capital Advisor',
    bio: 'Advises private investors and institutional clients on commercial real estate acquisitions, capital structuring, and investment opportunities across key African markets.',
    image: '/images/team/Moonyoi_Ntagusa.png',
    linkedin: 'https://www.linkedin.com/in/moonyoi-ntagusa-6bb3a2171',
    email: 'moonyoi@murivest.com',
  },
  {
    id: '3',
    name: 'Michael Chang',
    title: 'Head of Asset Management',
    bio: 'MSc Real Estate, University of Reading. RICS Member with 12+ years managing institutional portfolios exceeding $200M across East Africa.',
    image: '/p2/profile-placeholder.webp',
    linkedin: '#',
    email: 'michael@murivest.com',
  },
  {
    id: '4',
    name: 'Julie Maina',
    title: 'Head of Marketing',
    bio: 'MBA, BM. Former Marketing Director with deep network Global commercial real estate markets.',
    image: '/p2/profile-placeholder.webp',
    linkedin: '#',
    email: 'julie@murivest.com',
  },
  {
    id: '5',
    name: 'Sarah Wanjiku',
    title: 'Head of Origination',
    bio: 'MBA, INSEAD. Former investment banker with deep network Global commercial real estate markets.',
    image: '/p2/profile-placeholder.webp',
    linkedin: '#',
    email: 'sarah@murivest.com',
  },
];

/* ─── STRUCTURED DATA ─────────────────────────────────────────── */
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: 'Murivest Group Ltd',
      url: BASE,
      slogan: 'The Concierge of Capital',
      foundingDate: '2025',
      email: 'capital@murivest.com',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Nairobi',
        addressCountry: 'KE',
      },
      founder: {
        '@type': 'Person',
        name: 'Mark Muriithi',
        jobTitle: 'Chief Executive Officer & Founder',
      },
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: BASE,
      name: 'Murivest Group Ltd',
      publisher: { '@id': ORG_ID },
    },
    {
      '@type': 'WebPage',
      '@id': URL,
      url: URL,
      name: TITLE,
      description: DESCRIPTION,
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': ORG_ID },
      inLanguage: 'en-GB',
      dateModified: LAST_REVIEWED,
      primaryImageOfPage: HERO_IMAGE,
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: CRUMBS.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        item: `${BASE}${c.path}`,
      })),
    },
    {
      '@type': 'ItemList',
      name: 'Murivest executive leadership',
      itemListElement: EXECUTIVE_LEADERSHIP.map((m, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Person',
          name: m.name,
          jobTitle: m.title,
          worksFor: { '@id': ORG_ID },
          ...(m.email ? { email: `mailto:${m.email}` } : {}),
          ...(m.linkedin && m.linkedin !== '#' ? { sameAs: m.linkedin } : {}),
        },
      })),
    },
  ],
};

/* ─── DESIGN TOKENS ───────────────────────────────────────────── */
const SEASONS = 'seasons'; // The Seasons display serif — see FONT_CSS above
const FOCUS =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B7355] focus-visible:ring-offset-2';
const BTN_DARK = `inline-flex items-center justify-center px-8 py-4 bg-[#F8F7F4] text-[#0B3D2E] text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#C9A87C] transition-colors duration-500 ${FOCUS} focus-visible:ring-offset-[#17251D]`;
const BTN_GHOST = `inline-flex items-center justify-center px-8 py-4 border border-white/40 text-[#F8F7F4] text-[11px] tracking-[0.2em] uppercase font-medium hover:border-[#C9A87C] hover:text-[#C9A87C] transition-colors duration-500 ${FOCUS} focus-visible:ring-offset-[#17251D]`;

/* ─── PAGE ────────────────────────────────────────────────────── */
export default function LeadershipPage() {
  return (
    <div className={`${jost.className} bg-[#F8F7F4] text-[#2C2C2C] antialiased`}>
      <style dangerouslySetInnerHTML={{ __html: FONT_CSS + HERO_CSS }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* ═══════════ HERO ═════════════════════════════════════════ */}
      <section className="relative flex min-h-[76svh] items-end overflow-hidden bg-[#17251D]">
        {/* Background image */}
        <div className="absolute inset-0" aria-hidden="true">
          <Image
            src="/images/hero.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#17251D]/80 via-[#17251D]/55 to-[#17251D]/95" />
        </div>

        <div className="relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col px-6 pb-20 pt-16 md:px-12 lg:px-16 lg:pb-24 lg:pt-20">
          <nav aria-label="Breadcrumb" className="mb-14 lg:mb-20">
            <ol className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] uppercase tracking-[0.25em]">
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
                          className="text-[#C9A87C] transition-colors duration-300 hover:text-white"
                        >
                          {c.name}
                        </Link>
                        <span aria-hidden="true" className="text-white/30">
                          /
                        </span>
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
                className={`${cinzel.className} text-sm uppercase tracking-[0.3em] text-[#C9A87C] sm:text-base`}
              >
                Murivest
                <span className={`${jost.className} ml-4 text-[10px] font-light tracking-[0.5em]`}>
                  Nairobi
                </span>
              </p>
              <div className="mt-4 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
            </div>

            <h1
              className={`${cinzel.className} hero-reveal mt-10 max-w-4xl text-3xl leading-[1.15] tracking-[0.01em] text-[#F8F7F4] sm:text-5xl lg:text-[3.5rem]`}
            >
              Executive Leadership.
            </h1>

            <p
              className={`${SEASONS} italic hero-reveal mt-5 text-xl leading-snug text-[#C9A87C] md:text-2xl`}
            >
              The people behind the mandate.
            </p>

            <p className="hero-reveal-delayed tnr mt-7 max-w-2xl text-[15px] leading-[1.9] text-white/80 sm:text-[16px]">
              The executives directing Murivest&apos;s mandate strategy, underwriting
              discipline and market coverage — serving institutional investors and
              private capital across East Africa, the United Kingdom and
              international markets.
            </p>

            <div className="hero-reveal-delayed mt-10">
              <Link href="/contact" className={BTN_GHOST}>
                Request a Private Briefing
              </Link>
            </div>

            <p className="hero-reveal-delayed mt-8 text-[10px] uppercase tracking-[0.3em] text-white/50">
              Advisory-only engagement · Mandate-only access · No pooled capital · KYC/AML verified
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════ TEAM GRID ════════════════════════════════════ */}
      <Team members={EXECUTIVE_LEADERSHIP} />

      {/* ═══════════ CTA BAND ═════════════════════════════════════ */}
      <section className="bg-[#17251D]">
        <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-12 lg:px-16 lg:py-32">
          <div className="flex flex-col gap-12 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#C9A87C]" aria-hidden="true" />
                <p className="text-[11px] font-medium uppercase tracking-[0.4em] text-[#F8F7F4]/70">
                  Speak with the Desk
                </p>
              </div>
              <h2
                className={`${SEASONS} mt-8 text-3xl leading-[1.15] tracking-[0.005em] text-[#F8F7F4] md:text-4xl lg:text-[2.75rem]`}
              >
                A mandate begins with a <em className="italic text-[#C9A87C]">conversation.</em>
              </h2>
              <p className="tnr mt-6 max-w-xl text-[14px] leading-[1.9] text-white/75">
                Engagements open with a confidential discussion of objectives, followed
                by a written mandate. Advisory-only: Murivest does not pool capital and
                verifies every counterparty through KYC/AML.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row lg:items-end">
              <Link href="/contact" className={BTN_DARK}>
                Request a Private Briefing
              </Link>
            </div>
          </div>
          <div className="mt-16 border-t border-white/10 pt-8">
            <p className="text-[10px] uppercase tracking-[0.3em] text-white/50">
              capital@murivest.com · Nairobi · East Africa · United Kingdom · International Markets
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════ NOTICE ═══════════════════════════════════════ */}
      <section className="border-t border-[#E5E2DC] bg-[#F8F7F4]">
        <div className="mx-auto max-w-[1400px] px-6 py-10 md:px-12 lg:px-16">
          <p className="tnr max-w-3xl text-[12px] italic leading-[1.9] text-[#5A5A5A]">
            General information only — not tax, legal or investment advice. Murivest
            Group Ltd provides advisory services under written mandate; capital
            placement, where appropriate, is executed alongside appropriately licensed
            professionals. Contact details are provided for mandate enquiries from
            KYC/AML-verified counterparties.
          </p>
          <p className="mt-4 text-[10px] uppercase tracking-[0.3em] text-[#5A5A5A]">
            Last reviewed {LAST_REVIEWED}
          </p>
        </div>
      </section>
    </div>
  );
}