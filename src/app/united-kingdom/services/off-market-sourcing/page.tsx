import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/services/off-market-sourcing';
const PAGE_NAME = 'Off-Market Sourcing';

export const metadata: Metadata = {
  title: 'Off-Market Sourcing | Murivest United Kingdom',
  description: 'Off-market sourcing from Murivest Group Ltd for discretion-led buyers — authorised introductions, confidential processes and diligence before commitment.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/services/off-market-sourcing' },
  openGraph: {
    title: 'Off-Market Sourcing | Murivest United Kingdom',
    description: 'Off-market sourcing from Murivest Group Ltd for discretion-led buyers — authorised introductions, confidential processes and diligence before commitment.',
    url: 'https://murivest.com/united-kingdom/services/off-market-sourcing',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Off-Market Sourcing | Murivest United Kingdom',
    description: 'Off-market sourcing from Murivest Group Ltd for discretion-led buyers — authorised introductions, confidential processes and diligence before commitment.',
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
    desc: 'A written instruction defining the requirement, the scope of the search, the fees and the reporting.',
  },
  {
    title: 'KYC and AML verification',
    desc: 'Identity and, where applicable, source of funds, completed before the mandate is signed — an undisclosed process must rest on verified participants.',
  },
  {
    title: 'Confidentiality',
    desc: 'Undertakings executed before any owner, asset or introduction is named.',
  },
  {
    title: 'Owner authorisation',
    desc: 'Every approach to an owner is made under that owner’s express authorisation.',
  },
  {
    title: 'Client capital',
    desc: 'The client transacts in their own name; the track does not pool capital.',
  },
  {
    title: 'Scope boundary',
    desc: 'Commercial real estate services, not regulated financial advice.',
  },
];

const PROCESS = [
  {
    title: 'Enquiry',
    body: 'The buyer states the requirement in outline — sector, location, size, income profile, timing — and the reasons discretion is needed. No advice is given at this stage and none is implied.',
  },
  {
    title: 'Qualification',
    body: 'KYC and AML verification is completed, and confidentiality undertakings are executed before anything is named. The fit between the requirement and the track is assessed honestly, including whether an open-market process would in fact serve the buyer better.',
  },
  {
    title: 'Mandate definition',
    body: 'The requirement and the criteria are written down as they would be for any acquisition, together with the confidentiality framework: who may know, what may be disclosed, and under what authorisation an owner is approached.',
  },
  {
    title: 'Execution',
    body: 'Authorised introductions are made and verified — the owner’s consent confirmed before anything is examined. Candidates are examined document-first, underwriting views are prepared with assumptions visible, and the client is represented through negotiation and diligence to exchange, with the process held to its confidentiality terms throughout.',
  },
  {
    title: 'Reporting',
    body: 'The client receives a disciplined account of the search: what was introduced, what was examined, what was rejected and why, and which decisions sit with them. Reporting observes the same confidentiality framework as the search itself.',
  },
];

const DELIVERABLES = [
  'A written requirement and criteria, with the confidentiality framework recorded alongside them.',
  'Introduction memoranda for each authorised approach — who consented, on what basis, and what was disclosed.',
  'Underwriting views on introduced candidates, with every assumption visible and every estimate labelled as an estimate.',
  'Document review summaries — title, leases, costs, compliance — read before opinions are formed.',
  'Negotiation and transaction representation, from the quiet approach through diligence to exchange.',
  'Search reporting that accounts for the candidates examined and the introductions declined as well as those pursued.',
];

const KV_ROWS = [
  {
    k: 'Basis of engagement',
    v: 'Mandate only — a written instruction defining requirement, scope and reporting.',
  },
  {
    k: 'Client verification',
    v: 'KYC and AML checks completed before the mandate is signed.',
  },
  {
    k: 'Confidentiality',
    v: 'Undertakings executed before any owner, asset or introduction is named.',
  },
  {
    k: 'Owner authorisation',
    v: 'Every approach is made under the owner’s express authorisation.',
  },
  {
    k: 'Scope boundary',
    v: 'Commercial real estate services — not regulated financial advice.',
  },
];

const RELATED = [
  {
    title: 'Off-market',
    desc: 'The disclosure controls and authorisation framework, explained in fuller form.',
    href: '/united-kingdom/invest/off-market',
  },
  {
    title: 'Acquisition Advisory',
    desc: 'The open-market counterpart: mandate-led searches and buyer representation.',
    href: '/united-kingdom/services/acquisition-advisory',
  },
  {
    title: 'International Capital',
    desc: 'Jurisdiction, currency and remote-governance guidance for cross-border buyers.',
    href: '/united-kingdom/services/international-capital',
  },
  {
    title: 'Auction Advisory',
    desc: 'The opposite channel: unconditional processes, run in the open.',
    href: '/united-kingdom/services/auction-advisory',
  },
  {
    title: 'Opportunities',
    desc: 'How live and near-term engagements are presented to registered clients.',
    href: '/united-kingdom/invest/opportunities',
  },
  {
    title: 'Register interest',
    desc: 'The confidential first step for buyers who prefer not to begin in the open market.',
    href: '/united-kingdom/register-interest',
  },
  {
    title: 'Invest',
    desc: 'The investment hub: strategy, institutional investors, off-market and opportunities.',
    href: '/united-kingdom/invest',
  },
  {
    title: 'Listings',
    desc: 'The open-market inventory, presented from the managed dataset as supplied.',
    href: '/united-kingdom/listings',
  },
];

/* ─── MAIN PAGE ───────────────────────────────────────────────── */
export default function OffMarketSourcingPage() {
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
              <span className="text-white/80">Off-Market Sourcing</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Services — Off-Market Sourcing</Eyebrow>
              <h1 className={H1}>Off-Market Sourcing</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Off-Market Sourcing is the engagement track through which Murivest Group
                Ltd introduces acquisition opportunities that are not publicly marketed,
                to discretion-led buyers, under the owner’s authorisation.
                Confidentiality is in place before disclosure, and the same
                document-first diligence applies to a quiet process as to an open one.
                This page describes who the track serves, what it requires, how it
                proceeds and what it delivers.
              </p>
            </div>
            <div className="hero-reveal-delayed mt-10 flex flex-wrap gap-4">
              <Link href="/united-kingdom/register-interest" className={BTN_ON_DARK}>
                Register interest confidentially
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
                  Off-Market Sourcing is the representation of a buyer whose requirement is better served outside the open market. Some owners will sell, but will not campaign; some buyers will purchase, but will not appear in a process. The track introduces the two, under conditions both have agreed in advance: the owner authorises the approach, the buyer accepts confidentiality undertakings, and the introduction proceeds only while both hold. An off-market introduction is a permission, not an entitlement — the track works because that is understood on every side.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  Discretion changes the channel, not the standards. A candidate introduced quietly is examined document-first, exactly as an open-market candidate would be: leases, costs, compliance records before opinions, and estimates labelled as estimates. Where the open-market side of a requirement is wanted alongside, the track runs with the{' '}
                  <Link href="/united-kingdom/services/acquisition-advisory" className={DARK_INLINE_LINK}>Acquisition Advisory</Link>{' '}
                  track under one mandate, so the search is joined rather than duplicated. The disclosure controls are described further on the{' '}
                  <Link href="/united-kingdom/invest/off-market" className={DARK_INLINE_LINK}>off-market</Link>{' '}
                  page.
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
                The track serves discretion-led buyers: private clients and families whose acquisitions are better conducted without an audience, institutions testing a market through quiet approaches before committing to a process, and buyers whose timing, financing or governance makes a public campaign costly. What they share is not secrecy for its own sake but a genuine reason why exposure would work against them — in price, in privacy or in the conduct of their wider affairs.
              </p>
              <p>
                The aspiration behind a discreet search is composure: the ability to examine an asset thoroughly, at the client’s own pace, without the price consequences of a visible appetite and without the client’s name circulating in the market. The fears are equally concrete — a requirement leaked and priced against them, a process that exposes their position to counterparties, and the opposite failure: an ‘off-market’ label used as marketing, with nothing behind it. The track’s discipline exists for both — confidentiality that holds, and candidates that are real.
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
                Engagement follows the firm’s standard structure, with confidentiality carrying extra weight. Work is undertaken by mandate only: a written instruction defining the requirement, the scope of the search, the fees and the reporting. Before the mandate is signed, the client completes KYC and AML verification — identity and, where applicable, source of funds — because an undisclosed process must rest on verified participants. Confidentiality undertakings are executed before any owner, asset or introduction is named, and every approach to an owner is made under that owner’s authorisation. The client transacts in their own name; the track does not pool capital, and these are commercial real estate services, not regulated financial advice.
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
              “Discretion is a discipline, not a courtesy.”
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
                The track delivers written work and executed representation, conducted inside the confidentiality framework. Each item is prepared so the buyer can review the evidence without the process ever requiring exposure:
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
              An introduction under this track is never presented as an exclusive insight or a certainty; it is a verified permission to examine an asset, and nothing more is claimed for it. Views on price and yield are not formal valuations.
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
                Off-market introductions arise in every sector, but they concentrate where owners have reasons of privacy, occupancy or family circumstances to avoid a campaign. Single-owner offices and industrial and logistics stock, hotels and hospitality assets in private ownership, development land whose consent position is not yet public, and mixed-use buildings held by one family for generations — these are the assets for which a quiet examination serves both sides. The sector pages set out asset characteristics, income structures and risk factors:{' '}
                <Link href="/united-kingdom/sectors/offices" className={INLINE_LINK}>offices</Link>,{' '}
                <Link href="/united-kingdom/sectors/hospitality" className={INLINE_LINK}>hospitality</Link>,{' '}
                <Link href="/united-kingdom/sectors/development-land" className={INLINE_LINK}>development land</Link>{' '}
                and{' '}
                <Link href="/united-kingdom/sectors/mixed-use" className={INLINE_LINK}>mixed-use</Link>,
                with the wider estate described on the{' '}
                <Link href="/united-kingdom/sectors" className={INLINE_LINK}>sectors</Link>{' '}
                hub.
              </p>
              <p>
                Where a discreet requirement sits alongside an open-market search, the two channels are run together under one mandate with the{' '}
                <Link href="/united-kingdom/services/acquisition-advisory" className={INLINE_LINK}>Acquisition Advisory</Link>{' '}
                track. Cross-border buyers whose discretion extends to jurisdiction and currency questions are served with the{' '}
                <Link href="/united-kingdom/services/international-capital" className={INLINE_LINK}>International Capital</Link>{' '}
                track alongside this one.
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
                A quiet process carries costs beyond the price agreed: fees defined in the mandate, legal work, surveys and technical diligence, and financing costs where debt is used. These are described generically here because every engagement differs; the figures applicable to a specific acquisition are confirmed during the mandate, and transaction tax is verified against the official sources for the jurisdiction concerned rather than against figures quoted on this page. No figure on this page is a quotation.
              </p>
              <p>
                Which jurisdiction governs matters as much off-market as on. England, Wales, Scotland and Northern Ireland each maintain their own property law, land registration, transaction tax and leasehold regime. Leasehold law in England and Wales differs materially from the Scottish tenure system, and Northern Ireland operates its own registration framework. The process is adapted to the jurisdiction the asset actually sits in, and jurisdiction-specific points are confirmed during transaction work rather than assumed.
              </p>
              <p>
                The limits are stated plainly, because discretion can be mistaken for advantage. An off-market introduction is not an assurance of price, quality or outcome; no purchase is guaranteed, and the track does not provide regulated financial advice. To begin,{' '}
                <Link href="/united-kingdom/register-interest" className={INLINE_LINK}>register interest</Link>{' '}
                through the confidential route, send an{' '}
                <Link href="/united-kingdom/contact" className={INLINE_LINK}>enquiry</Link>, or review how a requirement becomes an instruction on the{' '}
                <Link href="/united-kingdom/acquisition-mandate" className={INLINE_LINK}>acquisition mandate</Link>{' '}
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
