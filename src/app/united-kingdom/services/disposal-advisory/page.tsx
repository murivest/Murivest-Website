import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/services/disposal-advisory';
const PAGE_NAME = 'Disposal Advisory';

export const metadata: Metadata = {
  title: 'Disposal Advisory | Murivest United Kingdom',
  description: 'Disposal advisory from Murivest Group Ltd for owners and mandate holders — pricing views, sale preparation, buyer qualification and transaction management.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/services/disposal-advisory' },
  openGraph: {
    title: 'Disposal Advisory | Murivest United Kingdom',
    description: 'Disposal advisory from Murivest Group Ltd for owners and mandate holders — pricing views, sale preparation, buyer qualification and transaction management.',
    url: 'https://murivest.com/united-kingdom/services/disposal-advisory',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Disposal Advisory | Murivest United Kingdom',
    description: 'Disposal advisory from Murivest Group Ltd for owners and mandate holders — pricing views, sale preparation, buyer qualification and transaction management.',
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
    desc: 'A written instruction defining the asset, the route to market, the fees and the reporting.',
  },
  {
    title: 'KYC and AML verification',
    desc: 'Identity and, where applicable, proof of authority to sell, completed before the mandate is signed.',
  },
  {
    title: 'Confidentiality',
    desc: 'Undertakings in place before any off-market approach is made.',
  },
  {
    title: 'Client capital',
    desc: 'The seller transacts in their own name; no pooled capital and no collective investment schemes.',
  },
  {
    title: 'Scope boundary',
    desc: 'Commercial real estate services, not regulated financial advice.',
  },
];

const PROCESS = [
  {
    title: 'Enquiry',
    body: 'The owner states the disposal in outline — the asset, the reason for sale, the timing and any constraints such as tenancies in place or works outstanding. No advice is given at this stage and none is implied.',
  },
  {
    title: 'Qualification',
    body: 'KYC and AML verification is completed, together with proof of authority to sell where the instruction comes from a trustee, executor, lender or board. The fit between the asset and the track is assessed honestly, including whether auction or a private-treaty process serves the seller better.',
  },
  {
    title: 'Mandate definition',
    body: 'The instruction is written down: the asset, the pricing view, the route to market, the preparation plan, the fees and the reporting. The pricing view records its evidence openly, and the preparation plan lists what will be fixed, assembled or disclosed before marketing begins.',
  },
  {
    title: 'Execution',
    body: 'The asset is prepared and the data room assembled; marketing runs to qualified buyers; offers are compared on terms as well as price; and the preferred buyer is carried through due diligence and negotiation to exchange, with the seller’s position protected at each stage.',
  },
  {
    title: 'Reporting',
    body: 'The client receives a disciplined account of the campaign: viewings and approaches, offers received and declined, diligence findings, and the decisions sitting with the seller. Reporting continues at agreed intervals through to completion.',
  },
];

const DELIVERABLES = [
  'A pricing view with its evidence stated — income, expenditure, lease events and comparable reasoning — labelled as a view, not a formal valuation.',
  'A preparation and data-room plan, listing what will be remediated, assembled and disclosed before marketing.',
  'Sale memoranda and particulars that describe the asset as the documents support, not as the campaign would flatter.',
  'Buyer qualification records, so that offers are compared against proof of funds and proof of authority.',
  'Negotiation and transaction representation, from offer through due diligence to exchange and completion.',
  'Campaign reporting at agreed intervals, ending with a completion account.',
];

const KV_ROWS = [
  {
    k: 'Basis of engagement',
    v: 'Mandate only — a written instruction defining asset, route, fees and reporting.',
  },
  {
    k: 'Client verification',
    v: 'KYC and AML checks, including proof of authority to sell, before the mandate.',
  },
  {
    k: 'Confidentiality',
    v: 'Undertakings in place before off-market approaches are made.',
  },
  {
    k: 'Client capital',
    v: 'The sale proceeds to the seller directly; no pooled or intermediated capital.',
  },
  {
    k: 'Scope boundary',
    v: 'Commercial real estate services — not regulated financial advice.',
  },
];

const RELATED = [
  {
    title: 'Acquisition Advisory',
    desc: 'The buying counterpart: mandate-led searches and buyer representation.',
    href: '/united-kingdom/services/acquisition-advisory',
  },
  {
    title: 'Portfolio Advisory',
    desc: 'Phased exits, portfolio sales and rebalancing for multi-asset owners.',
    href: '/united-kingdom/services/portfolio-advisory',
  },
  {
    title: 'Auction Advisory',
    desc: 'Lot assessment and reserve strategy for assets suited to an unconditional process.',
    href: '/united-kingdom/services/auction-advisory',
  },
  {
    title: 'Occupier Advisory',
    desc: 'Lease strategy and occupation costs for corporates releasing surplus estate.',
    href: '/united-kingdom/services/occupier-advisory',
  },
  {
    title: 'Sell',
    desc: 'The disposal hub: sale routes by asset class, submission and consultation.',
    href: '/united-kingdom/sell',
  },
  {
    title: 'Submit property',
    desc: 'How an owner submits an asset for assessment before any mandate.',
    href: '/united-kingdom/sell/submit-property',
  },
  {
    title: 'Confidential consultation',
    desc: 'A private discussion of a disposal before marketing is considered.',
    href: '/united-kingdom/sell/confidential-consultation',
  },
  {
    title: 'Contact',
    desc: 'The enquiry route, qualification and the start of a disposal mandate.',
    href: '/united-kingdom/contact',
  },
];

/* ─── MAIN PAGE ───────────────────────────────────────────────── */
export default function DisposalAdvisoryPage() {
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
              <span className="text-white/80">Disposal Advisory</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Services — Disposal Advisory</Eyebrow>
              <h1 className={H1}>Disposal Advisory</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Disposal Advisory is the engagement track through which Murivest Group
                Ltd represents owners and mandate holders selling commercial property in
                the United Kingdom. A pricing view is formed on evidence, the asset is
                prepared before marketing begins, buyers are qualified before they are
                engaged, and the negotiation is conducted on documents through to
                exchange. This page describes who the track serves, what it requires, how
                it proceeds and what it delivers.
              </p>
            </div>
            <div className="hero-reveal-delayed mt-10 flex flex-wrap gap-4">
              <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                Discuss a disposal mandate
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
                  Disposal Advisory is the representation of an owner on a defined sale instruction. The track begins before marketing does: a pricing view is formed from the asset’s own documents — leases, income, expenditure, compliance — rather than from the last headline in the sector, and the gaps a buyer’s diligence will find are closed while they are still cheap to close. Only then does the asset go to market, to qualified buyers, under a process the seller controls.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  The discipline is candour before campaign. A pricing view that cannot be defended from the documents does the seller no service, because buyers discover the same documents a few weeks later and renegotiate from a stronger position. The track also covers partial disposals — individual lots from a multi-let asset — and structured exits where timing, tenancy profile and the seller’s wider position shape the route. Sales routed through auction are assessed honestly against that process under the{' '}
                  <Link href="/united-kingdom/services/auction-advisory" className={DARK_INLINE_LINK}>Auction Advisory</Link>{' '}
                  track.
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
                The track serves owners and mandate holders: private and institutional holders of commercial property deciding to release a position, executors and trustees acting under an instruction to sell, lenders and receivers managing enforced disposals, and corporate owners clearing surplus estate. What they share is that the decision to sell has usually been taken elsewhere — by a board, a trust instrument, a refinancing or a family — and the track’s work is to execute that decision well rather than to relitigate it.
              </p>
              <p>
                The aspiration behind a disposal is conversion: a position held in property becoming a position held in cash, without value leaking through preparation gaps, failed buyers or a process that ran past its evidence. The fears are equally concrete — a market that reads the documents before the seller has, a buyer who withdraws between offer and exchange, a completion that arrives later than the seller’s own obligations require. The track is built around those specific failure points, which is why preparation and buyer qualification carry so much of its weight.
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
                Engagement follows the firm’s standard structure. Work is undertaken by mandate only: a written instruction defining the asset, the route to market, the fees and the reporting. Before the mandate is signed, the client completes KYC and AML verification — identity and, where applicable, proof of authority to sell, which for trustees and receivers means the instrument of appointment. Confidentiality undertakings are in place before any off-market approach is made. The seller transacts in their own name; the track does not pool capital, and these are commercial real estate services, not regulated financial advice.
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
              “A disposal is decided in preparation, not in the final week of marketing.”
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
                The track delivers written work and executed representation, not assurances. Each item is prepared so the seller’s board, trustees or co-owners can review the reasoning as well as the outcome:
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
              Where a formal valuation is required — for lending, reporting or fiduciary purposes — it is commissioned explicitly, with its basis, purpose and limitations stated.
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
                Disposals arise across the commercial estate, and the sale process is adapted to the sector’s conventions. Institutional offices sell on covenant and unexpired term; multi-let retail sells on the aggregate of its tenancies; industrial and logistics stock sells on specification and scarcity; mixed-use assets sell on the balance of their parts. The sector pages set out the asset characteristics, income structures and risk factors in full:{' '}
                <Link href="/united-kingdom/sectors/offices" className={INLINE_LINK}>offices</Link>,{' '}
                <Link href="/united-kingdom/sectors/retail" className={INLINE_LINK}>retail</Link>,{' '}
                <Link href="/united-kingdom/sectors/industrial-logistics" className={INLINE_LINK}>industrial and logistics</Link>{' '}
                and{' '}
                <Link href="/united-kingdom/sectors/mixed-use" className={INLINE_LINK}>mixed-use</Link>,
                with the wider estate described on the{' '}
                <Link href="/united-kingdom/sectors" className={INLINE_LINK}>sectors</Link>{' '}
                hub.
              </p>
              <p>
                Where several assets are being released together — a phased exit, a portfolio sale or a programme of lot disposals — the sequencing is handled under the{' '}
                <Link href="/united-kingdom/services/portfolio-advisory" className={INLINE_LINK}>Portfolio Advisory</Link>{' '}
                track alongside this one. Asset classes whose condition and documentation suit an unconditional process are assessed for auction under the{' '}
                <Link href="/united-kingdom/services/auction-advisory" className={INLINE_LINK}>Auction Advisory</Link>{' '}
                track before a private-treaty route is assumed.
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
                A sale carries costs beyond the price achieved: fees defined in the mandate, legal work on both sides, compliance and remediation works revealed by preparation, and marketing costs where the route requires them. These are described generically here because every engagement differs; the figures applicable to a specific disposal are confirmed during the mandate, and no figure on this page is a quotation. Tax arising on a disposal is a matter for the seller’s own tax advisers, confirmed with them rather than by this firm.
              </p>
              <p>
                Which jurisdiction governs matters as much for sellers as for buyers. England, Wales, Scotland and Northern Ireland each maintain their own property law, land registration, transaction tax and leasehold regime. Leasehold law in England and Wales differs materially from the Scottish tenure system, and Northern Ireland operates its own registration framework. A sale process is adapted to the jurisdiction the asset actually sits in, and jurisdiction-specific points are confirmed during transaction work rather than assumed.
              </p>
              <p>
                The limits are stated plainly. A pricing view is not a formal valuation, no achieved price is guaranteed, and the track does not provide regulated financial advice. To begin, send an{' '}
                <Link href="/united-kingdom/contact" className={INLINE_LINK}>enquiry</Link>, review the{' '}
                <Link href="/united-kingdom/sell" className={INLINE_LINK}>sell</Link>{' '}
                pages, or submit an asset for assessment through{' '}
                <Link href="/united-kingdom/sell/submit-property" className={INLINE_LINK}>submit property</Link>; a confidential discussion can also be arranged through the{' '}
                <Link href="/united-kingdom/sell/confidential-consultation" className={INLINE_LINK}>confidential consultation</Link>{' '}
                route.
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
