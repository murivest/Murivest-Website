/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — HOW WE WORK (United Kingdom)

   Restyled 1:1 with the delivered United Kingdom hub reference: dark page
   hero, dark manifesto with gold-label right rail, hairline sections with a
   gold-dash document list, dark statement band, quiet compliance panel,
   numbered related index, concierge close. All original content and JSON-LD
   preserved verbatim.

   Fonts:   The Seasons (headings) — self-hosted via @font-face.
            Times New Roman (body copy) — system font.
            Jost 300/400 (breadcrumb, eyebrows, labels).
   Palette: hero #17251D · ivory #F8F7F4 · border #E5E2DC · ink #2C2C2C ·
            muted #5A5A5A · bronze #8B7355 · gold #C9A87C · deep green #0B3D2E.
─────────────────────────────────────────────────────────────────────────────── */

import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/about/how-we-work';
const PAGE_NAME = 'How we work';

export const metadata: Metadata = {
  title: 'How We Work | Murivest United Kingdom',
  description: 'How Murivest engagements operate in the United Kingdom: qualification, mandates, documentation, confidentiality and transaction coordination explained.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/about/how-we-work' },
  openGraph: {
    title: 'How We Work | Murivest United Kingdom',
    description: 'How Murivest engagements operate in the United Kingdom: qualification, mandates, documentation, confidentiality and transaction coordination explained.',
    url: 'https://murivest.com/united-kingdom/about/how-we-work',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How We Work | Murivest United Kingdom',
    description: 'How Murivest engagements operate in the United Kingdom: qualification, mandates, documentation, confidentiality and transaction coordination explained.',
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
      { '@type': 'ListItem', position: 3, name: 'About', item: `${SITE_URL}/united-kingdom/about` },
      { '@type': 'ListItem', position: 4, name: PAGE_NAME, item: `${SITE_URL}${PAGE_PATH}` },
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

/* ─── PAGE CONTENT ────────────────────────────────────────────── */

const DOCUMENT_CLASSES = [
  'The mandate is the governing instrument: a written instruction defining scope, authority, budget and timetable, against which the firm’s performance is measured.',
  'Non-disclosure agreements frame the exchange of information — both the client’s identity and the asset’s details — before any sensitive material moves in either direction.',
  'The information memorandum is the analytical document at the centre of a transaction: an asset’s income, tenancies, condition and structure set out for decision-makers, prepared or reviewed by the firm and kept current as diligence progresses.',
  'Board papers close the set. Where a client’s governance requires committee or board approval, the firm prepares papers that present the underwriting, the risks and the recommendation in a form a decision-maker can act on — including the arguments against proceeding.',
];

const RELATED = [
  {
    title: 'Services',
    desc: 'The firm’s service lines: brokerage, property and asset management, and investment property services.',
    href: '/united-kingdom/services',
  },
  {
    title: 'Contact',
    desc: 'Consultation booking and enquiry routes, with the firm’s response standards.',
    href: '/united-kingdom/contact',
  },
  {
    title: 'Request information',
    desc: 'The structured route for requesting firm information and engagement materials.',
    href: '/united-kingdom/request-information',
  },
  {
    title: 'Book consultation',
    desc: 'Book a confidential consultation to begin the qualification conversation.',
    href: '/united-kingdom/book-consultation',
  },
];

export default function HowWeWorkPage() {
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
              <Link
                href="/united-kingdom/about"
                className="transition-colors duration-300 hover:text-[#C9A87C]"
              >
                About
              </Link>
              <span aria-hidden="true" className="h-px w-5 bg-white/25" />
              <span className="text-white/80">How we work</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>Engagement mechanics</Eyebrow>
              <h1 className={H1}>How we work</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                This page describes how a Murivest engagement operates in the United Kingdom:
                the process from first contact, the documents that govern it, the
                confidentiality and verification standards that frame it, and the workflow that
                carries a transaction from instruction to completion. It is written to be read
                before an engagement begins, not only after.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            I — THE ENGAGEMENT PROCESS (manifesto)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Process</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>The engagement process</h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Every engagement begins the same way, whatever its eventual size. A
                  prospective principal makes contact through the consultation, enquiry or
                  request-information routes; the initial discussion is confidential and
                  establishes, at a high level, what the client is seeking to acquire, dispose
                  of or manage. If the requirement fits the firm’s mandate-only model, the
                  parties move to qualification; if it does not, the firm says so plainly
                  rather than shaping a mandate around work it should not undertake.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Qualification verifies identity, source of funds and the capacity in which
                  capital will be deployed, completed to know-your-client (KYC) and
                  anti-money-laundering (AML) standards. A written mandate follows, defining
                  the client, the requirement, the budget, the timetable and the limits of the
                  firm’s authority. From instruction onward, the engagement team reports at
                  agreed intervals and against the mandate’s decision gates, so the client
                  always knows what has been done and what the next step requires.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  The discipline exists for a reason the reader will recognise. A principal
                  pursuing financial independence through income-producing property — or a
                  family office securing wealth for the generation after this one — needs an
                  engagement that can be audited as easily as it can be felt. Documented
                  process is what turns an institutional allocation from an act of trust into
                  an act of governance.
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {[
                    {
                      title: 'Written mandate',
                      desc: 'A written mandate follows, defining the client, the requirement, the budget, the timetable and the limits of the firm’s authority.',
                    },
                    {
                      title: 'KYC and AML verification',
                      desc: 'Qualification verifies identity, source of funds and the capacity in which capital will be deployed, completed to know-your-client (KYC) and anti-money-laundering (AML) standards.',
                    },
                    {
                      title: 'Reporting at agreed intervals',
                      desc: 'The engagement team reports at agreed intervals and against the mandate’s decision gates, so the client always knows what has been done and what the next step requires.',
                    },
                  ].map((pr) => (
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

        {/* ═══════════════════════════════════════════════════════════
            II — DOCUMENTATION (gold-dash list)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Documents</Eyebrow>
              <h2 className={H2}>Documentation</h2>
              <p className={`${BODY} mt-6`}>
                Four classes of document govern a typical engagement.
              </p>
            </div>

            <div className="mt-14 max-w-3xl">
              <ul className="tnr space-y-3 text-[14px] leading-[1.9] text-[#5A5A5A]">
                {DOCUMENT_CLASSES.map((item) => (
                  <li key={item.slice(0, 24)} className="flex gap-4">
                    <span className="mt-[0.85em] h-[1px] w-6 shrink-0 bg-[#C9A87C]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={`${BODY} mt-14 max-w-2xl space-y-6`}>
              <p>
                Each document class has a defined owner on the engagement team and a defined
                point in the lifecycle at which it is produced, so nothing depends on memory.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            III — CONFIDENTIALITY
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Information control</Eyebrow>
              <h2 className={H2}>Confidentiality</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                Confidentiality is a condition of institutional real estate rather than a
                courtesy. Owners release sensitive information — tenancy schedules,
                service-charge histories, pending matters — only to counterparties who protect
                it, and a client’s identity is itself commercial information. In a Murivest
                engagement, information moves under non-disclosure agreement, market soundings
                are controlled and proportionate, and no client is named without consent.
              </p>
              <p>
                The same standards apply to the firm’s own knowledge. Mandate details are
                confined to the team serving them, candidate assets discussed with one client
                are not repurposed for another, and enquiry records are handled in accordance
                with the firm’s verification obligations. Discretion is extended equally to
                every client, from the largest institution to the single-asset private
                investor, because the value of the practice depends on all of it holding.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            STATEMENT — nothing is executed outside the mandate
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-20 lg:py-28`}>
            <p
              className={`${SEASONS} max-w-4xl text-3xl italic leading-[1.3] text-[#F8F7F4] md:text-4xl`}
            >
              Nothing is executed outside the mandate.
            </p>
            <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            IV — QUALIFICATION
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Verification</Eyebrow>
              <h2 className={H2}>Qualification</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                Qualification is the gate through which every engagement passes. The firm
                verifies who the prospective client is, the source of the funds to be deployed
                and the capacity in which the engagement will be conducted — personal,
                corporate or fiduciary — to KYC/AML standards. Verification is completed before
                property-specific work begins, and it is refreshed where an engagement’s
                circumstances change materially over its life.
              </p>
              <p>
                The requirement protects both parties. It ensures the firm acts only for
                principals it can verify, which is the foundation of every other standard on
                this page; and it equips the client with a counterparty that can answer the
                same questions from its own counterparties, because sellers, their advisers and
                the institutions on the other side of a transaction expect the discipline in
                reverse. A firm that cannot evidence its own verification is a poor guardian of
                an institutional mandate, whatever else it claims.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            V — THE SERVICES PROCESS ACROSS THE ENGAGEMENT
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Service lines</Eyebrow>
              <h2 className={H2}>The services process across the engagement</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                An engagement’s shape follows the service line it serves. A brokerage
                engagement runs the transaction lifecycle set out on the{' '}
                <Link
                  href="/united-kingdom/about/our-approach"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  Our approach
                </Link>{' '}
                page — from criteria and identification through underwriting, information
                control, diligence, offer and coordination to completion. An investment
                property services engagement may run wider and shallower: portfolio analysis,
                underwriting support or continuing intelligence under the firm’s investment
                advisory track, reported at agreed intervals rather than tied to a single
                transaction.
              </p>
              <p>
                A property and asset management engagement runs continuously. Instructions
                define the management scope — collections and reporting, lease administration,
                service-charge governance, maintenance oversight and capital planning — and
                performance is reported against them on a settled rhythm. Across all service
                lines the constants are the same: a written mandate, qualified counterparties,
                controlled information and reporting a principal can rely on without
                re-checking it.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            VI — TRANSACTION WORKFLOW (with compliance notice)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Workflow</Eyebrow>
              <h2 className={H2}>Transaction workflow from instruction to completion</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                On a transaction, the workflow from instruction to completion proceeds through
                defined gates. Instruction fixes the mandate; criteria convert it into
                testable standards; identification produces a screened shortlist; preliminary
                underwriting eliminates candidates that fail the downside tests; and the
                information stage moves documents under non-disclosure with counterparty
                verification running alongside. Due diligence examines what underwriting
                flagged, with findings reported plainly — including the findings that argue
                against proceeding.
              </p>
              <p>
                Offer and negotiation are conducted strictly within the mandate’s authority,
                with the client deciding and the firm executing the instruction. From accepted
                offer to completion the firm coordinates solicitors, counterparties and
                timelines, keeping the client informed at each gate and reconciling the record
                at the end. Completion is not the end of the engagement where management
                follows; the file passes to the management team with its history intact.
              </p>
            </div>

            <div className="mt-14 max-w-2xl border-l-2 border-[#8B7355] bg-white p-8 lg:p-10">
              <p className="tnr text-[13px] leading-[1.9] text-[#5A5A5A]">
                What an engagement does not include: Murivest does not provide regulated
                financial advice, tax advice or legal advice, and it does not promise outcomes,
                yields or returns. Where formal advice is given, its basis, purpose and
                limitations are stated explicitly. Clients take regulated financial, tax and
                legal advice from appropriately authorised advisers.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            RELATED PAGES — United Kingdom routes
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Related</Eyebrow>
              <h2 className={H2}>Related pages</h2>
            </div>

            <div className="mt-16">
              {RELATED.map((r, i) => (
                <IndexRow
                  key={r.href}
                  n={i + 1}
                  title={r.title}
                  desc={r.desc}
                  href={r.href}
                  last={i === RELATED.length - 1}
                />
              ))}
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
