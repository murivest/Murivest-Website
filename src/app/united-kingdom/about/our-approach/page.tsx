/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — OUR APPROACH (United Kingdom)

   Restyled 1:1 with the delivered United Kingdom hub reference: dark page
   hero, dark manifesto with gold-label right rail, numbered hairline
   lifecycle index, KV table for both sides of the transaction, numbered
   related index, concierge close. All original content and JSON-LD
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
const PAGE_PATH = '/united-kingdom/about/our-approach';
const PAGE_NAME = 'Our approach';

export const metadata: Metadata = {
  title: 'Our Approach | Murivest United Kingdom',
  description: 'The 11-stage Murivest transaction lifecycle in the United Kingdom, from initial engagement and mandate definition through to due diligence and completion.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/about/our-approach' },
  openGraph: {
    title: 'Our Approach | Murivest United Kingdom',
    description: 'The 11-stage Murivest transaction lifecycle in the United Kingdom, from initial engagement and mandate definition through to due diligence and completion.',
    url: 'https://murivest.com/united-kingdom/about/our-approach',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Our Approach | Murivest United Kingdom',
    description: 'The 11-stage Murivest transaction lifecycle in the United Kingdom, from initial engagement and mandate definition through to due diligence and completion.',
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

function KVTable({ rows, className = '' }: { rows: { k: string; v: string }[]; className?: string }) {
  return (
    <div className={`border-b border-[#E5E2DC] ${className}`}>
      {rows.map((r) => (
        <div
          key={r.k}
          className="grid grid-cols-1 gap-2 border-t border-[#E5E2DC] py-6 transition-colors duration-300 hover:bg-[#F8F7F4]/60 sm:grid-cols-12 sm:gap-8"
        >
          <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355] sm:col-span-3 lg:col-span-2">
            {r.k}
          </p>
          <p className="tnr text-[13.5px] leading-[1.8] text-[#5A5A5A] sm:col-span-9 lg:col-span-10">
            {r.v}
          </p>
        </div>
      ))}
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

const LIFECYCLE_STAGES = [
  {
    title: 'Initial engagement',
    desc: 'The prospective principal approaches the firm through the consultation or enquiry routes, and the discussion is confidential from the first exchange. The purpose is to establish whether a mandate is the right instrument before either side commits time.',
  },
  {
    title: 'Mandate definition',
    desc: 'The parties define the mandate in writing: client, asset class, geography, budget or disposal parameters, timetable and the limits of authority. The mandate is the governing document for everything that follows.',
  },
  {
    title: 'Client qualification',
    desc: 'Qualification verifies identity, source of funds and the capacity in which capital will be deployed, completed to know-your-client (KYC) and anti-money-laundering (AML) standards. No property-specific work begins until qualification has closed.',
  },
  {
    title: 'Investment criteria',
    desc: 'The firm and the client agree the criteria a candidate asset must satisfy: income quality, covenant strength, lease structure, location fundamentals and the downside tests it must survive. Written criteria prevent drift and make every exclusion explicable.',
  },
  {
    title: 'Property identification',
    desc: 'Candidates are sourced through mandate-led enquiry, frequently off-market, and screened against the agreed criteria. A shortlist is presented with the reasoning for each inclusion.',
  },
  {
    title: 'Preliminary underwriting',
    desc: 'Each shortlisted asset is examined for income sustainability, covenant, lease structure and location fundamentals, with downside scenarios modelled before upside ones. Assets that fail the adverse tests are eliminated before deeper cost is incurred.',
  },
  {
    title: 'Information memorandum',
    desc: 'Where a candidate survives underwriting, the firm prepares or reviews the information memorandum: the asset’s income, tenancies, condition and structure set out for decision-makers. The memorandum is a working document, not marketing.',
  },
  {
    title: 'NDA and KYC',
    desc: 'Information moves under non-disclosure agreement, and counterparties complete their own verification checks in parallel. The stage protects the client’s identity and the asset’s confidentiality in equal measure.',
  },
  {
    title: 'Due diligence',
    desc: 'Legal, technical and commercial examination proceeds against the agreed criteria, coordinated with the client’s own advisers. Findings are reported plainly, including the findings that argue against proceeding.',
  },
  {
    title: 'Offer and negotiation',
    desc: 'Offers are formulated from the underwriting rather than from asking terms, and negotiation is conducted strictly within the mandate’s authority. The client decides; the firm executes the instruction.',
  },
  {
    title: 'Transaction coordination',
    desc: 'From accepted offer to completion the firm coordinates solicitors, counterparties and timelines, keeping the client informed at each gate. The stage closes when the transaction completes and the record reconciles.',
  },
];

const SIDES_OF_THE_TRANSACTION = [
  {
    k: 'Acquisition mandates',
    v: 'On an acquisition mandate the weight falls on the middle stages: criteria, identification, underwriting, information, verification and negotiation. The client’s capital is committed only at the end of a documented chain, and every exclusion along the way is recorded with its reason, so the eventual purchase can be explained to an investment committee or to the next generation without reconstruction.',
  },
  {
    k: 'Disposal mandates',
    v: 'On a disposal mandate the sequence inverts. The asset is prepared before it is presented: documentation assembled, income verified, and condition addressed where the mandate requires it. Information then moves under non-disclosure to qualified counterparties — qualification applying to buyers as rigorously as it applies to sellers — and offers are compared against the underwriting rather than against the loudest bid. Discretion through the process protects the asset’s income and the client’s position simultaneously, because a poorly controlled disposal is read by a market faster than any memorandum can correct it.',
  },
];

const RELATED = [
  {
    title: 'Services',
    desc: 'The firm’s service lines: brokerage, property and asset management, and investment property services.',
    href: '/united-kingdom/services',
  },
  {
    title: 'Invest',
    desc: 'The acquisition route: criteria, sourcing and underwriting for investors entering the market.',
    href: '/united-kingdom/invest',
  },
  {
    title: 'Sell',
    desc: 'The disposal route: preparation, controlled release of information and negotiation.',
    href: '/united-kingdom/sell',
  },
  {
    title: 'Contact',
    desc: 'Routes to the firm, including consultation booking and initial enquiries.',
    href: '/united-kingdom/contact',
  },
];

export default function OurApproachPage() {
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
              <span className="text-white/80">Our approach</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>The lifecycle</Eyebrow>
              <h1 className={H1}>Our approach</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                This page sets out the Murivest transaction lifecycle in the United Kingdom —
                11 defined stages from initial engagement to transaction coordination — so that
                a principal knows what happens next at every point in an engagement. The
                sequence is the same for acquisitions and disposals, with the emphasis adjusted
                to the side of the transaction the client occupies.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            I — A LEGIBLE TRANSACTION LIFECYCLE (manifesto)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Process design</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>A legible transaction lifecycle</h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Uncertainty about process is a genuine cost in commercial real estate. A
                  principal who cannot see the next step cannot plan capital, instruct advisers
                  or hold an intermediary accountable, and the fear of an opaque engagement is
                  one of the rational reasons institutions hesitate before instructing a firm
                  they have not worked with. The lifecycle below exists to remove that
                  uncertainty before a mandate is signed rather than after it.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  The sequence is deliberate. Early stages establish who the client is and what
                  the mandate requires; middle stages convert requirement into candidate assets
                  and tested analysis; later stages protect information, examine evidence and
                  carry the transaction to completion. Each stage has a defined output — a
                  document, a decision or a gate — and no stage begins until the previous one
                  has closed. Where a stage produces an adverse finding, the finding is
                  reported rather than absorbed.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  Clarity of process is itself part of the outcome a principal is buying. The
                  achievement a family office or institution pursues — a durable,
                  income-producing allocation held with confidence — depends on decisions taken
                  calmly at each stage, and calm decisions require legible stages. That is the
                  standard this lifecycle is built to meet, and it is the standard against
                  which the firm asks to be judged.
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {[
                    {
                      title: 'Defined outputs',
                      desc: 'Each stage has a defined output — a document, a decision or a gate — and no stage begins until the previous one has closed.',
                    },
                    {
                      title: 'Findings reported',
                      desc: 'Where a stage produces an adverse finding, the finding is reported rather than absorbed.',
                    },
                    {
                      title: 'Legible stages',
                      desc: 'Calm decisions require legible stages. That is the standard this lifecycle is built to meet.',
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
            II — THE 11 STAGES OF AN ENGAGEMENT (numbered index)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>The lifecycle</Eyebrow>
              <h2 className={H2}>The 11 stages of an engagement</h2>
            </div>

            <div className="mt-16">
              {LIFECYCLE_STAGES.map((s, i) => (
                <IndexRow
                  key={s.title}
                  n={i + 1}
                  title={s.title}
                  desc={s.desc}
                  last={i === LIFECYCLE_STAGES.length - 1}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            III — ACQUISITION AND DISPOSAL MANDATES (KV table)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Both sides of the transaction</Eyebrow>
              <h2 className={H2}>Acquisition and disposal mandates</h2>
              <p className={`${BODY} mt-6`}>
                The same lifecycle serves both sides of a transaction, with the emphasis
                shifted.
              </p>
            </div>

            <KVTable className="mt-14" rows={SIDES_OF_THE_TRANSACTION} />
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            IV — WHAT A MANDATE DOES NOT PROMISE (limitations)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Limitations</Eyebrow>
              <h2 className={H2}>What a mandate does not promise</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                A mandate defines the work, not the outcome, and the distinction should be
                stated plainly. The lifecycle does not promise that a suitable asset will be
                found within a given timetable, that a seller will accept an offer, that a
                transaction will complete, or that any yield or return will follow from
                ownership. Markets move; counterparties withdraw; diligence occasionally finds
                what underwriting could not. Any firm that promises otherwise is describing a
                process it does not control.
              </p>
              <p>
                What the mandate does promise is narrower and more useful: a defined process, a
                recorded basis for every recommendation, confidentiality under agreement, and
                execution within the authority the client has set. Those are the commitments
                the firm can make honestly, and they are the ones that matter when a principal
                needs to reconstruct why a decision was taken. Where a candidate fails, the
                client receives the reasoning — which is itself a service.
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
