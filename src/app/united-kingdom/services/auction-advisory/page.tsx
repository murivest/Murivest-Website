import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/services/auction-advisory';
const PAGE_NAME = 'Auction Advisory';

export const metadata: Metadata = {
  title: 'Auction Advisory | Murivest United Kingdom',
  description: 'Auction advisory from Murivest Group Ltd for buyers and sellers of auction-suited assets — lot assessment, reserve strategy and bidding representation.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/services/auction-advisory' },
  openGraph: {
    title: 'Auction Advisory | Murivest United Kingdom',
    description: 'Auction advisory from Murivest Group Ltd for buyers and sellers of auction-suited assets — lot assessment, reserve strategy and bidding representation.',
    url: 'https://murivest.com/united-kingdom/services/auction-advisory',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Auction Advisory | Murivest United Kingdom',
    description: 'Auction advisory from Murivest Group Ltd for buyers and sellers of auction-suited assets — lot assessment, reserve strategy and bidding representation.',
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
      { '@type': 'ListItem', position: 3, name: 'Commercial Real Estate Services', item: `${SITE_URL}/united-kingdom/services` },
      { '@type': 'ListItem', position: 4, name: PAGE_NAME, item: `${SITE_URL}${PAGE_PATH}` },
    ] },
  ],
};

/* ─── STYLE BLOCK ─────────────────────────────────────────────── */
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

/* ─── FONT CSS ────────────────────────────────────────────────── */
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

/* ─── HERO CSS ────────────────────────────────────────────────── */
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
const H1 = `${SEASONS} text-[2.1rem] leading-[1.12] tracking-[0.005em] text-[#F8F7F4] md:text-5xl lg:text-[3.4rem]`;
const H2 = `${SEASONS} text-3xl md:text-4xl lg:text-[2.75rem] text-[#2C2C2C] leading-[1.15] tracking-[0.005em]`;
const H2_DARK = `${SEASONS} text-3xl md:text-4xl lg:text-[2.75rem] text-[#F8F7F4] leading-[1.15] tracking-[0.005em]`;
const BODY = 'tnr text-[14px] leading-[1.9] text-[#5A5A5A]';
const FOCUS =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B7355] focus-visible:ring-offset-2';
const INLINE_LINK =
  'text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]';
const DARK_INLINE_LINK =
  'text-[#C9A87C] underline decoration-[#C9A87C]/40 underline-offset-4 transition-colors hover:text-[#F8F7F4]';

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
const PRINCIPLES = [
  {
    title: 'Mandate-only',
    desc: 'A written instruction defining the lots or the asset in scope, the side of the process, the fees and the reporting.',
  },
  {
    title: 'KYC and AML verification',
    desc: 'Identity, proof of funds for buyers and proof of authority to sell for sellers and their fiduciaries, completed before the mandate is signed.',
  },
  {
    title: 'Confidentiality',
    desc: 'Undertakings in place where the client’s interest requires them.',
  },
  {
    title: 'Client capital',
    desc: 'Bids and reserves are the client’s own; deposits are paid from the client’s funds.',
  },
  {
    title: 'Scope boundary',
    desc: 'Commercial real estate services, not regulated financial advice.',
  },
];

const PROCESS = [
  {
    title: 'Enquiry',
    body: 'The client states the brief in outline — the asset or lots in view, the side of the process, and the timing. No advice is given at this stage and none is implied.',
  },
  {
    title: 'Qualification',
    body: 'KYC and AML verification is completed, with proof of funds for buyers and proof of authority for sellers and fiduciaries. The fit between the asset and the auction process is assessed honestly, including whether a conditional route would serve the client better.',
  },
  {
    title: 'Mandate definition',
    body: 'The instruction is written down: for buyers, the lots to be examined and the parameters of the bidding brief; for sellers, the entry assessment, the preparation plan and the basis on which the reserve will be set. Fees and reporting are defined before the timetable starts.',
  },
  {
    title: 'Execution',
    body: 'For buyers, the legal pack is reviewed — title, tenancies, searches and the auction’s own conditions — the lot is assessed on condition, income and costs, and the bidding brief is set and represented on the day. For sellers, the pack is assembled and disclosed completely, the reserve is set on evidence, and the entry is managed through to the room.',
  },
  {
    title: 'Reporting',
    body: 'The client receives a disciplined account: what was examined and what it showed, the brief or reserve agreed and why, and the outcome against it. Where a lot is bought or sold, reporting continues through completion; where it is not, the account records what was declined and why.',
  },
];

const DELIVERABLES = [
  'Lot assessment notes for buyers — condition, tenancies, costs and the points at which the asset could disappoint, stated before bidding.',
  'Legal pack review summaries, read with the auction’s special conditions alongside the title and tenancy documents.',
  'A written bidding brief — the maximum agreed in advance, and the conditions under which the brief is withdrawn rather than exceeded.',
  'Bidding representation on the day, conducted to the brief rather than to the room’s momentum.',
  'For sellers, an entry assessment, a preparation and disclosure plan, and a reserve strategy set on evidence and stated in writing.',
  'Outcome reporting against the brief or reserve, with the reasoning recorded for the client’s file.',
];

const KV_ROWS = [
  {
    k: 'Basis of engagement',
    v: 'Mandate only — a written instruction defining lots, side of process and reporting.',
  },
  {
    k: 'Client verification',
    v: 'KYC and AML checks, with proof of funds or authority to sell, before the mandate.',
  },
  {
    k: 'Confidentiality',
    v: 'Undertakings in place where the client’s interest requires them.',
  },
  {
    k: 'Client capital',
    v: 'Bids and reserves are the client’s own; deposits paid from the client’s funds.',
  },
  {
    k: 'Scope boundary',
    v: 'Commercial real estate services — not regulated financial advice.',
  },
];

const RELATED = [
  {
    title: 'Disposal Advisory',
    desc: 'The conditional counterpart: private-treaty sales for owners and mandate holders.',
    href: '/united-kingdom/services/disposal-advisory',
  },
  {
    title: 'Acquisition Advisory',
    desc: 'Mandate-led searches and buyer representation in conditional processes.',
    href: '/united-kingdom/services/acquisition-advisory',
  },
  {
    title: 'Portfolio Advisory',
    desc: 'Where auction lots form part of a wider disposal or acquisition programme.',
    href: '/united-kingdom/services/portfolio-advisory',
  },
  {
    title: 'Sectors: mixed-use',
    desc: 'Asset characteristics for a common auction lot type, read before bidding.',
    href: '/united-kingdom/sectors/mixed-use',
  },
  {
    title: 'Sectors: development land',
    desc: 'Consent, tenure and risk factors for land offered under unconditional terms.',
    href: '/united-kingdom/sectors/development-land',
  },
  {
    title: 'Commercial property for sale',
    desc: 'The open-market inventory, presented from the managed dataset as supplied.',
    href: '/united-kingdom/buy/commercial-property',
  },
  {
    title: 'Regulatory disclosures',
    desc: 'The formal statements on scope, capital and the boundaries of the engagement.',
    href: '/united-kingdom/legal/regulatory-disclosures',
  },
  {
    title: 'Contact',
    desc: 'The enquiry route, qualification and the start of an auction brief.',
    href: '/united-kingdom/contact',
  },
];

/* ─── MAIN PAGE ───────────────────────────────────────────────── */
export default function AuctionAdvisoryPage() {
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
                href="/united-kingdom/services"
                className="transition-colors duration-300 hover:text-[#C9A87C]"
              >
                Services
              </Link>
              <span aria-hidden="true" className="h-px w-5 bg-white/25" />
              <span className="text-white/80">Auction Advisory</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Services — Auction Advisory</Eyebrow>
              <h1 className={H1}>Auction Advisory</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Auction Advisory is the engagement track through which Murivest Group
                Ltd represents buyers and sellers of auction-suited assets in the United
                Kingdom. For buyers, lot assessment and legal pack review before the
                room and disciplined bidding on the day. For sellers, an honest
                assessment of whether an asset suits the auction process at all, and a
                reserve strategy built on its condition and documentation. This page
                describes who the track serves, what it requires, how it proceeds and
                what it delivers.
              </p>
            </div>
            <div className="hero-reveal-delayed mt-10 flex flex-wrap gap-4">
              <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                Discuss an auction brief
              </Link>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            OVERVIEW — dark manifesto with the track's boundaries
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Overview</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>What the track is</h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Auction Advisory is representation inside an unconditional process. The auction room exchanges contracts on the fall of the hammer: there is no negotiation afterwards, no subject-to-contract period and no retreat. That finality is the process’s value to a prepared participant and its cost to an unprepared one, and the track exists to place the client in the first group — every question that could be asked answered before the bidding starts, because the process will not allow them to be asked afterwards.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  The track serves both sides of the room. For sellers, the first question is whether an auction suits the asset at all: unconditional processes favour assets whose title, tenancies and condition can be disclosed completely in a legal pack, and the track declines the route where they cannot. For buyers, the work is examination — the legal pack, the condition, the income and the costs — and a bidding brief set in advance, so that the discipline agreed in the week before the date is the one that operates in the room. Assets that suit a conditional, negotiated process are routed instead to the{' '}
                  <Link href="/united-kingdom/services/disposal-advisory" className={DARK_INLINE_LINK}>Disposal Advisory</Link>{' '}
                  or{' '}
                  <Link href="/united-kingdom/services/acquisition-advisory" className={DARK_INLINE_LINK}>Acquisition Advisory</Link>{' '}
                  tracks.
                </p>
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

        {/* ═════════════════════════════════════════════════════════
            INTENDED CLIENT — who the track serves
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Intended client</Eyebrow>
              <h2 className={H2}>Who the track serves</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                The track serves buyers and sellers of auction-suited assets: sellers releasing lots whose documentation and condition will bear full disclosure — tenanted investments, mixed-use buildings, land with a consent position, assets from estate or portfolio programmes; and buyers who prefer certainty of exchange to the conditional process, provided the risk is examined first. What they share is an acceptance that the auction’s speed has a price, and that the price is preparation.
              </p>
              <p>
                The aspiration behind an auction transaction is decisiveness: a sale that completes on the calendar, a purchase that exchanges without a counterparty able to withdraw, and the settlement that comes from a process with fixed rules. The fears are equally concrete — for buyers, a legal pack that disclosed less than the catalogue suggested, a bid carried past the brief in the room’s momentum, a condition problem bought unconditionally; for sellers, a reserve set from hope rather than evidence, and a lot that fails for want of a pack assembled in time. The track is built around those specific failures.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            REQUIREMENTS — engagement requirements
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Requirements</Eyebrow>
              <h2 className={H2}>Engagement requirements</h2>
              <p className={`${BODY} mt-6`}>
                Engagement follows the firm’s standard structure, adapted to the process’s timetable. Work is undertaken by mandate only: a written instruction defining the lots or the asset in scope, the side of the process, the fees and the reporting. Before the mandate is signed, the client completes KYC and AML verification — identity, proof of funds for buyers, and proof of authority to sell for sellers and their fiduciaries — because auction processes verify participants strictly and on the day itself. Confidentiality undertakings are in place where the client’s interest requires it. The client transacts in their own name; the track does not pool capital, and these are commercial real estate services, not regulated financial advice.
              </p>
            </div>

            <KVTable className="mt-14" rows={KV_ROWS} />
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            STATEMENT
        ═════════════════════════════════════════════════════════ */}
        <section className="bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-20 lg:py-24`}>
            <p
              className={`${SEASONS} max-w-4xl text-2xl italic leading-[1.45] text-[#F8F7F4] md:text-3xl`}
            >
              “In the room, preparation is the only advantage that travels.”
            </p>
            <div className="mt-8 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            PROCESS — how an engagement proceeds
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Process</Eyebrow>
              <h2 className={H2}>How an engagement proceeds</h2>
            </div>

            <div className="mt-16">
              {PROCESS.map((s, i) => (
                <IndexRow
                  key={s.title}
                  n={i + 1}
                  title={s.title}
                  desc={s.body}
                  last={i === PROCESS.length - 1}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            DELIVERABLES — what the client receives
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Deliverables</Eyebrow>
              <h2 className={H2}>What the client receives</h2>
              <p className={`${BODY} mt-6`}>
                The track delivers written work and executed representation, prepared before the date at which the process stops accepting questions:
              </p>
            </div>

            <ul className="tnr mt-12 max-w-3xl space-y-3 text-[14px] leading-[1.9] text-[#5A5A5A]">
              {DELIVERABLES.map((item) => (
                <li key={item} className="flex gap-4">
                  <span className="mt-[0.85em] h-[1px] w-6 shrink-0 bg-[#C9A87C]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className={`${BODY} mt-10 max-w-2xl`}>
              Views on lots and reserves are stated as views with their assumptions visible; they are not formal valuations, and no outcome in the room is guaranteed.
            </p>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            SECTORS — relevant property sectors
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Sectors</Eyebrow>
              <h2 className={H2}>Relevant property sectors</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                Auction lots concentrate in parts of the estate whose documentation can be disclosed completely and whose buyer base accepts unconditional terms: tenanted retail parades and single shops, mixed-use buildings with residential above commercial, development land with a defined consent position, and hospitality assets where the trade fixtures are part of the lot. The sector pages set out asset characteristics, income structures and risk factors:{' '}
                <Link href="/united-kingdom/sectors/retail" className={INLINE_LINK}>retail</Link>,{' '}
                <Link href="/united-kingdom/sectors/mixed-use" className={INLINE_LINK}>mixed-use</Link>,{' '}
                <Link href="/united-kingdom/sectors/development-land" className={INLINE_LINK}>development land</Link>{' '}
                and{' '}
                <Link href="/united-kingdom/sectors/hospitality" className={INLINE_LINK}>hospitality</Link>,
                with the wider estate described on the{' '}
                <Link href="/united-kingdom/sectors" className={INLINE_LINK}>sectors</Link>{' '}
                hub.
              </p>
              <p>
                Institutional assets whose income depends on lease covenants too complex for a standard pack are usually better served by the conditional routes —{' '}
                <Link href="/united-kingdom/services/disposal-advisory" className={INLINE_LINK}>Disposal Advisory</Link>{' '}
                for sellers and{' '}
                <Link href="/united-kingdom/services/acquisition-advisory" className={INLINE_LINK}>Acquisition Advisory</Link>{' '}
                for buyers — and the entry assessment says so where that is the honest answer. The auction process is one route among several, not a preference of this practice.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            CONSIDERATIONS — transaction considerations
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Considerations</Eyebrow>
              <h2 className={H2}>Transaction considerations</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                An auction transaction carries costs beyond the hammer price: the auctioneer’s entry and buyer fees, legal work on the pack or the purchase, the deposit payable on exchange, completion costs, and any works the condition assessment identifies. These are described generically here because every process and every lot differs; the figures applicable to a specific lot are confirmed during the mandate, and statutory taxes are verified against the official sources for the jurisdiction concerned. No figure on this page is a quotation.
              </p>
              <p>
                Which jurisdiction governs matters acutely in an unconditional process. England, Wales, Scotland and Northern Ireland each maintain their own property law, land registration, transaction tax and auction practice. Leasehold law in England and Wales differs materially from the Scottish tenure system, and Northern Ireland operates its own registration framework; auction conditions and completion timetables differ with them. The legal pack is reviewed against the law the lot actually sits under, and the client’s solicitor confirms the title before the brief is set — the track does not substitute for that legal review.
              </p>
              <p>
                The limits are stated plainly. An unconditional process transfers risk as well as certainty; no outcome in the room is guaranteed, views are not formal valuations, and the track does not provide regulated financial advice. To begin, send an{' '}
                <Link href="/united-kingdom/contact" className={INLINE_LINK}>enquiry</Link>{' '}
                or book a discussion through the{' '}
                <Link href="/united-kingdom/book-consultation" className={INLINE_LINK}>consultation</Link>{' '}
                page.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            RELATED — United Kingdom routes
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Related</Eyebrow>
              <h2 className={H2}>Related pages</h2>
            </div>

            <div className="mt-16">
              {RELATED.map((r, i) => (
                <IndexRow
                  key={r.title}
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
