import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/services/international-capital';
const PAGE_NAME = 'International Capital';

export const metadata: Metadata = {
  title: 'International Capital | Murivest United Kingdom',
  description: 'International capital services from Murivest Group Ltd for cross-border allocators — jurisdiction guidance, currency awareness and documented diligence.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/services/international-capital' },
  openGraph: {
    title: 'International Capital | Murivest United Kingdom',
    description: 'International capital services from Murivest Group Ltd for cross-border allocators — jurisdiction guidance, currency awareness and documented diligence.',
    url: 'https://murivest.com/united-kingdom/services/international-capital',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'International Capital | Murivest United Kingdom',
    description: 'International capital services from Murivest Group Ltd for cross-border allocators — jurisdiction guidance, currency awareness and documented diligence.',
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
    desc: 'A written instruction defining the requirement, the jurisdictions in scope, the fees and the reporting.',
  },
  {
    title: 'KYC and AML verification',
    desc: 'Identity, source of funds and the structure through which the capital will move, completed before the mandate is signed.',
  },
  {
    title: 'Confidentiality',
    desc: 'Undertakings in place before any position is discussed.',
  },
  {
    title: 'Client capital',
    desc: 'Capital moves in the client’s own name and structure; no pooling.',
  },
  {
    title: 'Scope boundary',
    desc: 'Commercial real estate services, not regulated financial advice.',
  },
];

const PROCESS = [
  {
    title: 'Enquiry',
    body: 'The client states the objective in outline — the capital’s origin, the objective in the United Kingdom, the horizon and the governance available. No advice is given at this stage and none is implied.',
  },
  {
    title: 'Qualification',
    body: 'KYC and AML verification is completed, including source of funds and the holding structure. The fit between the objective and the track is assessed honestly, and the questions the client should answer before searching are put to them plainly.',
  },
  {
    title: 'Mandate definition',
    body: 'The instruction is written down: the requirement and criteria as any acquisition would state them, plus the cross-border frame — jurisdictions in view, the structure through which the client will hold, and the professionals engaged on each side.',
  },
  {
    title: 'Execution',
    body: 'The search and analysis run through the buying and ownership tracks, with the cross-border frame applied at each step: tenure and taxes verified per jurisdiction against official sources, documents translated where needed, and representation conducted across time zones and by written record wherever the client cannot attend.',
  },
  {
    title: 'Reporting',
    body: 'The client receives a disciplined account, delivered in a form their own advisers can use: what was examined, what was found, the taxes and tenure confirmed and their official sources, and the decisions sitting with the client. Reporting continues across the holding’s life at agreed intervals.',
  },
];

const DELIVERABLES = [
  'Jurisdiction overviews for the assets in view — tenure, registration and the tax framework, stated with official sources.',
  'Underwriting views and asset selection memoranda prepared by the buying and ownership tracks, with the cross-border frame applied.',
  'Document review summaries — title, leases, compliance — with translation noted where the underlying documents are in another language.',
  'Remote-governance arrangements — reporting, authority to act, and the calendar of lease events — agreed before exchange rather than after.',
  'Negotiation and transaction representation conducted by written record, with the client’s decisions minuted.',
  'Periodic reporting across the holding’s life, in a form usable by the client and their advisers at home and in the United Kingdom.',
];

const KV_ROWS = [
  {
    k: 'Basis of engagement',
    v: 'Mandate only — a written instruction defining requirement, scope and reporting.',
  },
  {
    k: 'Client verification',
    v: 'KYC and AML checks, including source of funds and holding structure, before the mandate.',
  },
  {
    k: 'Confidentiality',
    v: 'Undertakings in place before any position or structure is discussed.',
  },
  {
    k: 'Client capital',
    v: 'Capital moves in the client’s own name and structure; no pooling.',
  },
  {
    k: 'Scope boundary',
    v: 'Commercial real estate services — not regulated financial advice.',
  },
];

const RELATED = [
  {
    title: 'Acquisition Advisory',
    desc: 'The execution track: mandate-led searches and representation to exchange.',
    href: '/united-kingdom/services/acquisition-advisory',
  },
  {
    title: 'Investment Advisory',
    desc: 'Asset selection and income analysis for allocators building a United Kingdom position.',
    href: '/united-kingdom/services/investment-advisory',
  },
  {
    title: 'Off-Market Sourcing',
    desc: 'Authorised introductions under confidentiality, for discretion-led buyers.',
    href: '/united-kingdom/services/off-market-sourcing',
  },
  {
    title: 'Portfolio Advisory',
    desc: 'Aggregation and rebalancing where the United Kingdom position joins a wider whole.',
    href: '/united-kingdom/services/portfolio-advisory',
  },
  {
    title: 'Institutional investors',
    desc: 'Mandate structures, qualification and engagement for family offices and institutions.',
    href: '/united-kingdom/invest/institutional-investors',
  },
  {
    title: 'Invest',
    desc: 'The investment hub: strategy, institutional investors, off-market and opportunities.',
    href: '/united-kingdom/invest',
  },
  {
    title: 'Regulatory disclosures',
    desc: 'The formal statements on scope, capital and the boundaries of the engagement.',
    href: '/united-kingdom/legal/regulatory-disclosures',
  },
  {
    title: 'Contact',
    desc: 'The enquiry route, verification and the start of a cross-border mandate.',
    href: '/united-kingdom/contact',
  },
];

/* ─── MAIN PAGE ───────────────────────────────────────────────── */
export default function InternationalCapitalPage() {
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
              <span className="text-white/80">International Capital</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Services — International Capital</Eyebrow>
              <h1 className={H1}>International Capital</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                International Capital is the engagement track through which Murivest
                Group Ltd serves cross-border allocators entering or holding United
                Kingdom property. Its questions begin before the search does: which
                jurisdiction an asset sits in, what the transaction taxes are, how the
                currency position is carried and how the asset is governed from abroad.
                This page describes who the track serves, what it requires, the risks it
                names openly, how it proceeds and what it delivers.
              </p>
            </div>
            <div className="hero-reveal-delayed mt-10 flex flex-wrap gap-4">
              <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                Discuss a cross-border brief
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
                  International Capital is the cross-border frame around the firm’s buying and ownership tracks. A client arriving from another jurisdiction does not need a different kind of property; they need the same property examined with additional questions answered — the legal system the asset sits under, the taxes that attach on entry and exit, the currency the income is earned in versus the currency the capital is counted in, and the governance of a holding the owner cannot walk to. The track supplies that frame, and the execution runs through the{' '}
                  <Link href="/united-kingdom/services/acquisition-advisory" className={DARK_INLINE_LINK}>Acquisition Advisory</Link>{' '}
                  and ownership tracks under the same mandate.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  The track is documentary before it is reassuring. Its work is verification — of jurisdiction, of tenure, of the taxes quoted against official sources, of the professionals engaged in the client’s home jurisdiction and the United Kingdom — and its register is candour: the risks of a cross-border position are named on this page in plain terms, because a client who has not read them has not been served. Nothing in the track promises that the position will be comfortable; it promises that the position will be known.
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
                The track serves cross-border allocators with currency and jurisdiction concerns: private clients and families holding outside the United Kingdom and considering a first position in it; institutions allocating across borders; and international holders of United Kingdom assets whose questions have moved from entry to governance — service charges paid from abroad, lease events handled at a distance, and exits planned before they are needed. The{' '}
                <Link href="/united-kingdom/invest/institutional-investors" className={INLINE_LINK}>institutional investors</Link>{' '}
                page describes the mandate structures used for institutions specifically.
              </p>
              <p>
                The aspiration behind a cross-border position is diversification done properly: income earned in one jurisdiction counted in another, a family’s or an institution’s capital spread across legal systems rather than concentrated in one, and a holding that survives being governed from a distance. The track exists for clients who want that diversification examined before it is bought — because the distance that makes the position valuable is also what makes its failures expensive and slow to correct.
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
                Engagement follows the firm’s standard structure, with verification carrying particular weight. Work is undertaken by mandate only: a written instruction defining the requirement, the jurisdictions in scope, the fees and the reporting. Before the mandate is signed, the client completes KYC and AML verification — identity, source of funds and the structure through which the capital will move — because cross-border capital is examined more closely, not less, and the examination protects the client as much as the process. Confidentiality undertakings are in place before any position is discussed. The client transacts in their own name; the track does not pool capital, and these are commercial real estate services, not regulated financial advice.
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
              “Cross-border discipline begins before the search, in the jurisdiction itself.”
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
                The track delivers written work and executed representation, prepared so the client’s own advisers in each jurisdiction can read and rely on the same file:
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
              Views on price, yield and currency are stated as views with their assumptions visible; they are not formal valuations, and no outcome of a cross-border position is guaranteed.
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
                Cross-border capital concentrates in sectors whose income is legible from a distance: institutional offices let on longer leases, industrial and logistics stock with single-occupier covenants, and residential investment — build-to-rent and multi-unit freehold blocks — where management can be professionalised rather than improvised. The sector pages set out asset characteristics, income structures and risk factors:{' '}
                <Link href="/united-kingdom/sectors/offices" className={INLINE_LINK}>offices</Link>,{' '}
                <Link href="/united-kingdom/sectors/industrial-logistics" className={INLINE_LINK}>industrial and logistics</Link>,{' '}
                <Link href="/united-kingdom/sectors/build-to-rent" className={INLINE_LINK}>build-to-rent</Link>{' '}
                and{' '}
                <Link href="/united-kingdom/sectors/residential" className={INLINE_LINK}>residential</Link>,
                with the wider estate described on the{' '}
                <Link href="/united-kingdom/sectors" className={INLINE_LINK}>sectors</Link>{' '}
                hub.
              </p>
              <p>
                Sector selection is an output of the mandate, not an assumption of the track: the criteria are set against the client’s objective, and the sectors are chosen because they fit. Market context for any sector is drawn from the{' '}
                <Link href="/united-kingdom/research" className={INLINE_LINK}>research</Link>{' '}
                and{' '}
                <Link href="/united-kingdom/market-outlook" className={INLINE_LINK}>market outlook</Link>{' '}
                pages, sourced and dated as recorded there, and city-level questions are answered through the{' '}
                <Link href="/united-kingdom/locations" className={INLINE_LINK}>locations</Link>{' '}
                pages.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            RISKS AND CONSIDERATIONS — transaction considerations
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Risks and considerations</Eyebrow>
              <h2 className={H2}>Risks and transaction considerations</h2>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                The risks, named openly
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  A cross-border position carries risks that a domestic position does not, and this track names them rather than trading past them. Currency exposure — the income is earned in sterling while the capital is counted elsewhere, and the position can lose value without the property moving. Remote management — an asset governed from another time zone decays quietly when nobody local is accountable for it. Unfamiliar legal systems — the tenure, the lease conventions and the courts differ from the client’s home jurisdiction, and assumptions imported from it fail. Fraud — distance is an advantage to a counterparty who intends it, and the verification regime described in this track exists for that reason. Capital repatriation — getting money out of a position is a separate question from owning it, and it is planned before entry, not discovered at exit. None of these risks is eliminated by engagement; the track’s work is to make them visible, priced and owned before the position is taken.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Which jurisdiction governs
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  The United Kingdom is one market with four legal systems, and the difference is material to a cross-border buyer. England and Northern Ireland apply Stamp Duty Land Tax (SDLT); Scotland applies Land and Buildings Transaction Tax (LBTT); Wales applies Land Transaction Tax (LTT). England and Northern Ireland apply a 2% SDLT surcharge for qualifying purchases by non-UK residents. Leasehold law in England and Wales differs materially from the Scottish tenure system, and Northern Ireland operates its own registration framework. Tax and legal questions are confirmed with the client’s own advisers in the relevant jurisdiction; the track’s role is to make sure the right questions are asked of them, not to answer those questions itself.
                </p>
              </div>
              <ul className="tnr mt-8 max-w-3xl space-y-3 text-[13px] leading-[1.9] text-[#5A5A5A]/80">
                <li className="flex gap-4">
                  <span className="mt-[0.85em] h-[1px] w-6 shrink-0 bg-[#C9A87C]" aria-hidden="true" />
                  <span>Source: GOV.UK — transaction tax regimes across England, Northern Ireland, Scotland and Wales.</span>
                </li>
                <li className="flex gap-4">
                  <span className="mt-[0.85em] h-[1px] w-6 shrink-0 bg-[#C9A87C]" aria-hidden="true" />
                  <span>Source: GOV.UK — SDLT surcharge for non-UK residents.</span>
                </li>
              </ul>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Costs and limits
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  A cross-border acquisition carries costs beyond price: transaction tax in the jurisdiction concerned, legal work in two or more jurisdictions, surveys and technical diligence, structuring costs, and financing costs where debt is used. These are described generically here because every engagement differs; the figures applicable to a specific position are confirmed during the mandate. No figure on this page is a quotation. The track does not provide regulated financial advice, tax advice or legal advice, and no outcome of a cross-border position is guaranteed.
                </p>
                <p>
                  To begin, send an{' '}
                  <Link href="/united-kingdom/contact" className={INLINE_LINK}>enquiry</Link>{' '}
                  or book a discussion through the{' '}
                  <Link href="/united-kingdom/book-consultation" className={INLINE_LINK}>consultation</Link>{' '}
                  page; buyers who prefer a confidential first step may{' '}
                  <Link href="/united-kingdom/register-interest" className={INLINE_LINK}>register interest</Link>, and the engagement structure is described on the{' '}
                  <Link href="/united-kingdom/about/how-we-work" className={INLINE_LINK}>how we work</Link>{' '}
                  page.
                </p>
              </div>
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
