import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/legal';
const PAGE_NAME = 'Legal and Regulatory';

export const metadata: Metadata = {
  title: 'Legal and Regulatory | Murivest United Kingdom',
  description: 'Legal and regulatory area of the Murivest United Kingdom website: terms of use, privacy policy, cookie policy and regulatory disclosures, and how they apply.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/legal' },
  openGraph: {
    title: 'Legal and Regulatory | Murivest United Kingdom',
    description: 'Legal and regulatory area of the Murivest United Kingdom website: terms of use, privacy policy, cookie policy and regulatory disclosures, and how they apply.',
    url: 'https://murivest.com/united-kingdom/legal',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Legal and Regulatory | Murivest United Kingdom',
    description: 'Legal and regulatory area of the Murivest United Kingdom website: terms of use, privacy policy, cookie policy and regulatory disclosures, and how they apply.',
  },
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', name: 'Murivest Group Ltd', url: SITE_URL, slogan: 'Principal Intelligence in Institutional Real Estate' },
    { '@type': 'WebPage', name: PAGE_NAME, url: `${SITE_URL}${PAGE_PATH}` },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'United Kingdom', item: `${SITE_URL}/united-kingdom` },
      { '@type': 'ListItem', position: 3, name: PAGE_NAME, item: `${SITE_URL}${PAGE_PATH}` },
    ] },
  ],
};

const STYLE_BLOCK = `
  :root {
    --charcoal: #2C2C2C;
    --ivory: #F8F7F4;
    --brass: #8B7355;
    --grey: #5A5A5A;
    --hairline: #E5E2DC;
    --white: #FFFFFF;
  }
  .m-charcoal { color: var(--charcoal); }
  .bg-[#0B3D2E] { background-color: var(--charcoal); }
  .m-brass { color: var(--brass); }
  .m-brass-bg { background-color: var(--brass); }
  .m-ivory { color: var(--ivory); }
  .m-ivory-bg { background-color: var(--ivory); }
  .m-cream-dark-bg { background-color: #F5F4F0; }
  .m-grey { color: var(--grey); }
  .m-hairline { border-color: var(--hairline); }
  .font-serif {
    font-family: 'Playfair Display', 'Cormorant Garamond', 'Libre Baskerville', Georgia, 'Times New Roman', serif;
  }
  .font-sans {
    font-family: 'Montserrat', 'Inter', 'Helvetica Neue', Arial, sans-serif;
  }

  .eyebrow {
    font-family: 'Montserrat', 'Inter', 'Helvetica Neue', Arial, sans-serif;
    font-size: 0.75rem;
    font-weight: 500;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--brass);
    margin-bottom: 1rem;
    display: block;
  }

  .hover-lift {
    transition: box-shadow 0.4s ease, transform 0.4s ease, border-color 0.4s ease;
  }
  .hover-lift:hover {
    box-shadow: 0 16px 48px rgba(44, 44, 44, 0.06);
    transform: translateY(-3px);
    border-color: var(--brass);
  }

  .market-cell {
    transition: background-color 0.3s ease;
  }
  .market-cell:hover {
    background-color: rgba(255, 255, 255, 0.04);
  }

  .investor-cell {
    transition: background-color 0.3s ease, border-color 0.3s ease;
  }
  .investor-cell:hover {
    background-color: rgba(248, 247, 244, 0.04);
    border-color: rgba(139, 115, 85, 0.4);
  }

  .link-hover {
    transition: color 0.3s ease;
  }
  .link-hover:hover {
    color: var(--brass);
  }

  .footer-link {
    color: rgba(248, 247, 244, 0.6);
    transition: color 0.3s ease;
    text-decoration: none;
    font-size: 0.8rem;
  }
  .footer-link:hover {
    color: var(--ivory);
  }

  .leadership-card {
    transition: transform 0.4s ease, box-shadow 0.4s ease, border-color 0.4s ease;
  }
  .leadership-card:hover {
    transform: translateY(-3px);
    box-shadow: 0 16px 48px rgba(44, 44, 44, 0.06);
    border-color: var(--brass);
  }
`;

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

/* ─── SHARED STYLES ───────────────────────────────────────────── */
const SEASONS = 'seasons';

const SECTION_PAD = 'mx-auto max-w-[1400px] px-6 md:px-12 lg:px-16';
const H2 = `${SEASONS} text-3xl md:text-4xl lg:text-[2.75rem] text-[#2C2C2C] leading-[1.15] tracking-[0.005em]`;
const H2_DARK = `${SEASONS} text-3xl md:text-4xl lg:text-[2.75rem] text-[#F8F7F4] leading-[1.15] tracking-[0.005em]`;
const BODY = 'tnr text-[14px] leading-[1.9] text-[#5A5A5A]';
const H1 = `${SEASONS} text-[2.1rem] leading-[1.12] tracking-[0.005em] text-[#F8F7F4] md:text-5xl lg:text-[3.4rem]`;
const FOCUS =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B7355] focus-visible:ring-offset-2';

const BTN_ON_DARK = `inline-flex items-center justify-center px-8 py-4 bg-[#F8F7F4] text-[#0B3D2E] text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#C9A87C] hover:text-[#17251D] transition-colors duration-500 ${FOCUS}`;
const BTN_GHOST_DARK = `inline-flex items-center justify-center px-8 py-4 border border-white/40 text-[#F8F7F4] text-[11px] tracking-[0.2em] uppercase font-medium hover:border-[#C9A87C] hover:text-[#C9A87C] transition-colors duration-500 ${FOCUS}`;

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

function IndexRow({
  n,
  title,
  desc,
  href,
  last = false,
}: {
  n: number;
  title: string;
  desc: string;
  href?: string;
  last?: boolean;
}) {
  const inner = (
    <>
      <p className={`${SEASONS} text-[15px] text-[#8B7355] lg:col-span-1`}>
        {String(n).padStart(2, '0')}
      </p>
      <h3
        className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8B7355] md:text-2xl lg:col-span-4`}
      >
        {title}
      </h3>
      <p className="tnr text-[13.5px] leading-[1.8] text-[#5A5A5A] lg:col-span-5">{desc}</p>
      {href ? (
        <span className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#8B7355] lg:col-span-2 lg:justify-end">
          <span className="hidden lg:inline">Learn More</span>
          <span className="w-6 h-[1px] bg-current transition-all duration-300 group-hover:w-10" />
        </span>
      ) : null}
    </>
  );
  const cls = `group grid grid-cols-1 gap-3 border-t border-[#E5E2DC] py-10 transition-colors duration-300 hover:bg-[#F8F7F4]/60 lg:grid-cols-12 lg:items-baseline lg:gap-8 lg:px-4 ${
    last ? 'border-b' : ''
  } ${FOCUS}`;
  return href ? (
    <Link href={href} className={cls}>{inner}</Link>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

/* ─── MAIN PAGE ───────────────────────────────────────────────── */

export default function LegalHubPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <style>{STYLE_BLOCK}</style>
      <style>{FONT_CSS}</style>
      <style>{HERO_CSS}</style>
      <main className="m-ivory-bg">
        {/* ═════════════════════════════════════════════════════════
            PAGE HERO
        ═════════════════════════════════════════════════════════ */}
        <section className="relative overflow-hidden bg-[#17251D]">
          <div
            className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/30"
            aria-hidden="true"
          />
          <div className={`${SECTION_PAD} relative py-20 lg:py-28`}>
            <nav
              aria-label="Breadcrumb"
              className={`${jost.className} mb-10 flex flex-wrap items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-white/50`}
            >
              <Link
                href="/united-kingdom"
                className="transition-colors duration-300 hover:text-[#C9A87C]"
              >
                United Kingdom
              </Link>
              <span aria-hidden="true" className="h-px w-5 bg-white/25" />
              <span className="text-white/80">Legal</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>Legal</Eyebrow>
              <h1 className={H1}>Legal and regulatory</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                This area holds the legal documents that govern the use of the Murivest
                United Kingdom website and state the regulatory position from which its
                content is published. The documents are short, they are written to be
                read, and they apply to every visitor to the site. This page explains
                what each document covers and how the set fits together.
              </p>
              <div className="hero-reveal-delayed mt-10 flex flex-wrap gap-4">
                <Link href="/united-kingdom/legal/regulatory-disclosures" className={BTN_ON_DARK}>
                  Read the regulatory disclosures
                </Link>
                <Link href="/united-kingdom/contact" className={BTN_GHOST_DARK}>
                  Ask a question
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            I — PURPOSE OF THIS AREA
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Purpose</Eyebrow>
              <h2 className={H2}>Purpose of this area</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  A website that publishes property particulars, market commentary and
                  descriptions of services carries obligations: to say on what terms its
                  content may be used, to state how information about its visitors is
                  handled, and to make the limits of what is published clear. The
                  documents in this area exist for those reasons. They are part of how
                  Murivest Group Ltd operates rather than formalities attached to it —
                  the same mandate-only, verified discipline that governs engagements
                  governs what the site publishes and how the site may be used.
                </p>
                <p>
                  The documents are reviewed as the site and its regulatory context
                  change, and the version published here is the operative one. Where a
                  document names a route for questions about itself, that route is the
                  fastest way to an answer. Nothing in the documents is drafted to
                  surprise: the boundaries they describe — what the content may be
                  relied on for, what is collected and why, what the services are and
                  are not — are the same boundaries stated throughout the site.
                </p>
                <p>
                  Readers use the documents in different ways. A visitor who wants to
                  know what may be done with the content reads the terms; one who wants
                  to know what the site collects reads the privacy policy and the cookie
                  policy; one weighing an engagement reads the regulatory disclosures
                  first of all. This hub page exists so that a reader does not have to
                  guess which document answers which question.
                </p>
                <p>
                  Reading the set before engaging with the site’s content is the
                  intended use of this area. Readers who go on to an engagement will
                  meet the same boundaries again in the mandate itself, in writing,
                  where they carry contractual force.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            II — THE DOCUMENTS (numbered index)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>The set</Eyebrow>
              <h2 className={H2}>The documents</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Four documents make up the set. Each opens in its own page, and each
                  is written to stand on its own: the terms govern use of the site, the
                  privacy and cookie documents govern information about visitors, and
                  the regulatory disclosures state the boundaries of the services
                  themselves.
                </p>
                <p>
                  The four are drafted to be consistent with one another, and to be read
                  together where a question spans them: what the terms permit, what the
                  privacy documents collect and what the disclosures state about the
                  services are one position described from three directions. Where a
                  reader finds an apparent inconsistency between them, the desk would
                  rather hear about it than not.
                </p>
              </div>
            </div>

            <div className="mt-14">
              <IndexRow
                n={1}
                title="Website terms of use"
                desc="The rules for using this website: what the content may be used for, what the site does and does not promise about the information it publishes, and the limits of liability for reliance on it."
                href="/united-kingdom/legal/terms"
              />
              <IndexRow
                n={2}
                title="Privacy policy"
                desc="What information the site collects, how it is used and stored, the lawful bases relied on, and the rights available to visitors over their own information."
                href="/united-kingdom/legal/privacy-policy"
              />
              <IndexRow
                n={3}
                title="Cookie policy"
                desc="The cookies the site uses, what each category does, and how preferences are controlled in the visitor’s browser."
                href="/united-kingdom/legal/cookie-policy"
              />
              <IndexRow
                n={4}
                title="Regulatory disclosures"
                desc="The boundaries of the services Murivest Group Ltd provides — mandate-only engagements, no pooled capital, no collective investment schemes, no regulated financial advice — stated in full."
                href="/united-kingdom/legal/regulatory-disclosures"
                last
              />
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            III — HOW THE DOCUMENTS APPLY (manifesto)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Application</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>How the documents apply</h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Taken together, the documents govern use of the website and set out
                  the limits of the information published on it. Property particulars
                  are shown as supplied by owners or their representatives and are
                  confirmed during due diligence; market commentary is qualitative and
                  is not a formal valuation; and nothing published here constitutes
                  legal, tax or financial advice to any reader. The documents are the
                  site’s terms of engagement with its readers, in the same way a mandate
                  is the desk’s terms of engagement with a client.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  They bind the use of the website; they are not themselves legal advice
                  about a transaction. Property law, tenure and transaction tax differ
                  across England, Wales, Scotland and Northern Ireland, and
                  jurisdiction-specific points are confirmed during transaction work
                  rather than assumed on the site. Anyone needing advice on a specific
                  property, a tax position or a legal question should take that advice
                  from the appropriate professional, stated with its basis, purpose and
                  limitations.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Where the site links to other pages — listings, services, research,
                  engagement routes — the use of those pages is governed by the same
                  set. Where the site publishes nothing on a subject, the absence is not
                  a statement about it; the correct reading of a gap is that the
                  material is not published here, not that it does not exist.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  The same discipline applies to the engagement pages the site links to.
                  A mandate is written before work begins; verification precedes it; and
                  the boundaries in the regulatory disclosures are restated in the
                  mandate itself. A reader who has understood the documents has, in
                  effect, already read the first page of any engagement the site offers.
                </p>
              </div>
              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {[
                    {
                      title: 'Use of the site',
                      desc: 'Governed by the website terms of use — what the content may be used for and the limits of reliance on it.',
                    },
                    {
                      title: 'Visitor information',
                      desc: 'Governed by the privacy policy and the cookie policy — what is collected, why, and the rights over it.',
                    },
                    {
                      title: 'Service boundaries',
                      desc: 'Stated by the regulatory disclosures — mandate-only engagements, no pooled capital, no regulated financial advice.',
                    },
                    {
                      title: 'Everything else',
                      desc: 'The four documents read together. Where a question spans two of them, the answer is the same position read from both.',
                    },
                  ].map((pr) => (
                    <div key={pr.title} className="py-6 first:pt-0 last:pb-0">
                      <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#C9A87C]">{pr.title}</p>
                      <p className="tnr mt-3 text-[13px] leading-[1.85] text-white/60">{pr.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-16 max-w-3xl border-l-2 border-[#C9A87C]/50 pl-8">
              <p className={`${SEASONS} text-2xl italic leading-[1.45] text-[#F8F7F4]`}>
                A mandate is the desk’s terms of engagement with a client; these
                documents are the site’s terms of engagement with its readers.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IV — QUESTIONS ABOUT THE DOCUMENTS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Questions</Eyebrow>
              <h2 className={H2}>Questions about the documents</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Questions about the documents — their scope, their application, or a
                  point they leave unclear — are answered through the{' '}
                  <Link href="/united-kingdom/contact" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    contact desk
                  </Link>
                  . Questions that begin as document questions and turn out to be
                  engagement questions are routed to the right part of the desk from
                  there, and the answer arrives from the person who can act on it.
                </p>
                <p>
                  Corrections are treated the same way. If a document states something
                  inaccurately, or if a practice has changed from the one a document
                  describes, the desk wants to know; the document is corrected and the
                  version published here is updated. The set is meant to be accurate
                  rather than merely present, and accuracy is easier to maintain when
                  readers say where it has slipped.
                </p>
                <p>
                  Questions are also welcomed from readers who are simply curious about
                  a boundary — why the site does not publish certain figures, why
                  engagements are mandate-only, why nothing here is presented as
                  financial advice. The answers are the ones the documents give, said in
                  plainer terms, and they are part of how the site earns the word
                  institutional in its own tagline.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            CLOSING — slogan, desk routes, compliance.
        ═══════════════════════════════════════════════════════════ */}
        <section className="bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-32`}>
            <div className="flex flex-col gap-12 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <Eyebrow light>Murivest Group Ltd — United Kingdom desk</Eyebrow>
                <p
                  className={`${SEASONS} text-3xl italic leading-[1.2] text-[#F8F7F4] md:text-4xl lg:text-[2.75rem]`}
                >
                  Principal Intelligence in Institutional Real Estate.
                </p>
                <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
                <p className="tnr mt-6 max-w-xl text-[14px] leading-[1.9] text-white/70">
                  Engagements open with a stated requirement or asset, followed by a
                  written mandate. Advisory-only: Murivest does not pool capital,
                  operates no collective investment schemes, and verifies every
                  counterparty through KYC/AML before work begins.
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row lg:items-end">
                <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                  Contact the United Kingdom desk
                </Link>
                <Link href="/united-kingdom/listings" className={BTN_GHOST_DARK}>
                  Browse UK listings
                </Link>
              </div>
            </div>

            <div className="mt-16 grid gap-10 border-t border-white/10 pt-12 sm:grid-cols-3">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#C9A87C]">
                  United Kingdom
                </p>
                <ul className="mt-4 space-y-2.5">
                  {[
                    { label: 'About', href: '/united-kingdom/about' },
                    { label: 'Services', href: '/united-kingdom/services' },
                    { label: 'Listings', href: '/united-kingdom/listings' },
                    { label: 'Locations', href: '/united-kingdom/locations' },
                    { label: 'Sectors', href: '/united-kingdom/sectors' },
                    { label: 'Research', href: '/united-kingdom/research' },
                  ].map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="text-[11px] uppercase tracking-[0.2em] text-white/55 transition-colors duration-300 hover:text-[#C9A87C]"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#C9A87C]">
                  Engagement
                </p>
                <ul className="mt-4 space-y-2.5">
                  {[
                    { label: 'Invest', href: '/united-kingdom/invest' },
                    { label: 'Sell', href: '/united-kingdom/sell' },
                    { label: 'Contact', href: '/united-kingdom/contact' },
                    { label: 'Book consultation', href: '/united-kingdom/book-consultation' },
                    { label: 'Frequently asked questions', href: '/united-kingdom/faq' },
                    { label: 'Regulatory disclosures', href: '/united-kingdom/legal/regulatory-disclosures' },
                  ].map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="text-[11px] uppercase tracking-[0.2em] text-white/55 transition-colors duration-300 hover:text-[#C9A87C]"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#C9A87C]">
                  The desk
                </p>
                <p className="tnr mt-4 text-[13px] leading-[1.9] text-white/55">
                  Commercial real estate services across East Africa, the United
                  Kingdom, the United Arab Emirates and international markets.
                </p>
                <p className="mt-4 text-[10px] uppercase tracking-[0.3em] text-white/40">
                  London · United Kingdom
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-white/10 pt-8">
              <p className="tnr max-w-4xl text-[12px] leading-[1.9] text-white/50">
                <strong className="text-white/75">Murivest Group Ltd</strong> provides
                commercial real estate services — brokerage, property and asset
                management, and investment property services — across East Africa, the
                United Kingdom, the United Arab Emirates and international markets.
                Murivest does not pool capital, operate collective investment schemes,
                or offer unlicensed financial products. All engagements are by mandate
                only and subject to KYC/AML verification.
              </p>
              <p className="tnr mt-4 max-w-4xl border-l-2 border-[#C9A87C]/50 pl-4 text-[11px] leading-[1.8] text-white/40">
                Views on price and yield are not formal valuations and must not be
                relied upon as such. Formal advice will be explicitly stated with its
                basis, purpose and limitations.
              </p>
              <p className="mt-6 text-[10px] uppercase tracking-[0.3em] text-white/35">
                Advisory-only engagement · No pooled capital · Written mandate ·
                KYC/AML verified · Not tax, legal or investment advice
              </p>
              <p className="mt-4 text-[10px] uppercase tracking-[0.3em] text-white/35">
                © {new Date().getFullYear()} Murivest Group Ltd. All rights reserved.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
