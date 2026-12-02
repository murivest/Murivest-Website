import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/services';
const PAGE_NAME = 'Commercial Real Estate Services';

export const metadata: Metadata = {
  title: 'Commercial Real Estate Services | Murivest United Kingdom',
  description: 'Commercial real estate services from Murivest Group Ltd — brokerage, property and asset management, and investment property services across the United Kingdom.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/services' },
  openGraph: {
    title: 'Commercial Real Estate Services | Murivest United Kingdom',
    description: 'Commercial real estate services from Murivest Group Ltd — brokerage, property and asset management, and investment property services across the United Kingdom.',
    url: 'https://murivest.com/united-kingdom/services',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Commercial Real Estate Services | Murivest United Kingdom',
    description: 'Commercial real estate services from Murivest Group Ltd — brokerage, property and asset management, and investment property services across the United Kingdom.',
  },
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', name: 'Murivest Group Ltd', url: SITE_URL, slogan: 'Principal Intelligence in Institutional Real Estate' },
    { '@type': 'WebPage', name: PAGE_NAME, url: `${SITE_URL}${PAGE_PATH}` },
    { '@type': 'CollectionPage', name: PAGE_NAME, url: `${SITE_URL}${PAGE_PATH}`, hasPart: [
      { '@type': 'ItemPage', name: 'Acquisition Advisory', url: `${SITE_URL}/united-kingdom/services/acquisition-advisory` },
      { '@type': 'ItemPage', name: 'Disposal Advisory', url: `${SITE_URL}/united-kingdom/services/disposal-advisory` },
      { '@type': 'ItemPage', name: 'Investment Advisory', url: `${SITE_URL}/united-kingdom/services/investment-advisory` },
      { '@type': 'ItemPage', name: 'Off-Market Sourcing', url: `${SITE_URL}/united-kingdom/services/off-market-sourcing` },
      { '@type': 'ItemPage', name: 'Portfolio Advisory', url: `${SITE_URL}/united-kingdom/services/portfolio-advisory` },
      { '@type': 'ItemPage', name: 'Occupier Advisory', url: `${SITE_URL}/united-kingdom/services/occupier-advisory` },
      { '@type': 'ItemPage', name: 'Auction Advisory', url: `${SITE_URL}/united-kingdom/services/auction-advisory` },
      { '@type': 'ItemPage', name: 'International Capital', url: `${SITE_URL}/united-kingdom/services/international-capital` },
    ] },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'United Kingdom', item: `${SITE_URL}/united-kingdom` },
      { '@type': 'ListItem', position: 3, name: 'Commercial Real Estate Services', item: `${SITE_URL}${PAGE_PATH}` },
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
const SERVICE_LINES = [
  {
    title: 'Brokerage',
    desc: 'Transacts the asset — sale, purchase and leasing, with the negotiation and documentation discipline those processes demand.',
  },
  {
    title: 'Property and asset management',
    desc: 'Stewards the asset — the collection of rent, the administration of leases, the planning of works and the reporting that keeps an owner informed.',
  },
  {
    title: 'Investment property services',
    desc: 'Analyses the asset — the evidence and judgment that decide whether an asset, a sector or a whole portfolio belongs in a client’s position at all.',
  },
];

const BUYING_TRACKS = [
  {
    title: 'Acquisition Advisory',
    desc: 'The buy-side track for commercial investors and international capital. A requirement is written down, a search is worked against agreed criteria, candidates are examined document-first, and the client is represented through negotiation to exchange. The track suits buyers of income-producing assets, and those building a position across several. It begins where a purchase should begin: with the requirement, not with the market’s current inventory.',
    href: '/united-kingdom/services/acquisition-advisory',
  },
  {
    title: 'Off-Market Sourcing',
    desc: 'The track for discretion-led buyers. Opportunities that are not publicly marketed are introduced under the owner’s authorisation, with confidentiality undertakings before disclosure and the same document-first diligence applied to a quiet process as to an open one. It suits buyers whose requirement, timing or financing is best kept out of the market. Discretion constrains volume, not standards: fewer candidates, examined more carefully.',
    href: '/united-kingdom/services/off-market-sourcing',
  },
  {
    title: 'Auction Advisory',
    desc: 'The track for buyers and sellers of auction-suited assets. For buyers, lot assessment and legal pack review before the room, and disciplined bidding on the day. For sellers, an honest assessment of whether an asset suits the auction process at all, and a reserve strategy that reflects its condition and its documentation. The auction process is unconditional on the fall of the hammer, which is why the preparation in this track is weighted so heavily before the date.',
    href: '/united-kingdom/services/auction-advisory',
  },
  {
    title: 'International Capital',
    desc: 'The track for cross-border allocators, whose questions begin before the search does: which jurisdiction an asset sits in, what the transaction taxes are, how the currency position is carried and how an asset is governed from abroad. The risks these clients face — currency exposure, remote management, unfamiliar legal systems, fraud, capital repatriation — are named openly on the track’s page. Nothing in the track is reassuring by tone; it is reassuring by documentation.',
    href: '/united-kingdom/services/international-capital',
  },
];

const OWNERSHIP_TRACKS = [
  {
    title: 'Disposal Advisory',
    desc: 'The selling track for owners and mandate holders. A pricing view is formed on evidence, the asset is prepared before marketing begins, buyers are qualified before they are engaged, and the negotiation is conducted on documents. The track also covers partial disposals and structured exits from multi-let assets. Preparation is the discipline that most often decides outcome: the sale is largely won before the first buyer calls.',
    href: '/united-kingdom/services/disposal-advisory',
  },
  {
    title: 'Investment Advisory',
    desc: 'The track for income-focused allocators building or refining a United Kingdom commercial holding. Asset selection against stated criteria, income analysis on leases rather than particulars, and portfolio construction that treats each lot as a decision in its own right. The questions the track answers are about endurance: what the income is, what it costs to keep, and what could interrupt it.',
    href: '/united-kingdom/services/investment-advisory',
  },
  {
    title: 'Portfolio Advisory',
    desc: 'The track for multi-asset owners. A portfolio is read lot by lot and then as a whole: aggregation analysis, rebalancing between sectors and tenures, phased acquisition and disposal programmes, and consolidated reporting that lets the owner see the position as it is. Scale changes the sequencing of decisions, not the standards applied to each lot.',
    href: '/united-kingdom/services/portfolio-advisory',
  },
  {
    title: 'Occupier Advisory',
    desc: 'The track for corporates and tenants. Lease strategy, renewal and regear negotiation, expansion and contraction planning, and a disciplined account of occupation costs — the operating decisions that a lease quietly turns into capital commitments. The work is conducted against the lease events calendar, because in occupation, timing is most of the leverage.',
    href: '/united-kingdom/services/occupier-advisory',
  },
];

const STAGES = [
  {
    title: 'Enquiry',
    body: 'The client states the decision in front of them — acquire, dispose, hold, reposition or occupy — together with the assets, sectors, timing and constraints in view. No advice is given at this stage, and none is implied.',
  },
  {
    title: 'Qualification',
    body: 'KYC and AML verification is completed, and the fit between the requirement and the firm’s scope is assessed honestly. Where an engagement does not fit, the client is told so rather than fitted around.',
  },
  {
    title: 'Mandate definition',
    body: 'The instruction is written down: scope, parameters, fees, confidentiality and reporting. The mandate is the boundary of the work, and everything outside it is out of scope until the mandate is varied.',
  },
  {
    title: 'Execution',
    body: 'The track’s work is carried out — search, analysis, preparation, negotiation or management — with documents preferred to opinion at every step, and estimates labelled as estimates throughout.',
  },
  {
    title: 'Reporting',
    body: 'The client receives a disciplined account of what has been done, what has been found and what decisions now sit with them. Reporting is the engagement’s evidence trail, not an accessory to it.',
  },
];

const KV_ROWS = [
  {
    k: 'Basis of engagement',
    v: 'Mandate only — a written instruction defining scope, parameters and reporting.',
  },
  {
    k: 'Client verification',
    v: 'KYC and AML checks completed before a mandate is signed.',
  },
  {
    k: 'Confidentiality',
    v: 'Undertakings in place before any confidential material is disclosed.',
  },
  {
    k: 'Client capital',
    v: 'Clients transact in their own name, with their own capital and financing.',
  },
  {
    k: 'Scope boundary',
    v: 'Commercial real estate services — not regulated financial advice.',
  },
];

const RELATED = [
  {
    title: 'Invest',
    desc: 'The investment hub: strategy, institutional investors, off-market and opportunities.',
    href: '/united-kingdom/invest',
  },
  {
    title: 'Sell',
    desc: 'The disposal side of the practice: sale routes, submission and confidential consultation.',
    href: '/united-kingdom/sell',
  },
  {
    title: 'Listings',
    desc: 'Current available property, presented from the managed dataset as supplied.',
    href: '/united-kingdom/listings',
  },
  {
    title: 'Sectors',
    desc: 'Sector pages for offices, retail, industrial and logistics, and the wider estate.',
    href: '/united-kingdom/sectors',
  },
  {
    title: 'Locations',
    desc: 'City and district pages, including London and the principal regional markets.',
    href: '/united-kingdom/locations',
  },
  {
    title: 'Investor',
    desc: 'The investor entry point, from first commercial holding to established portfolio.',
    href: '/united-kingdom/investor',
  },
  {
    title: 'Book consultation',
    desc: 'A scheduled discussion of a requirement before any mandate is proposed.',
    href: '/united-kingdom/book-consultation',
  },
  {
    title: 'Frequently asked questions',
    desc: 'Engagement terms, verification, confidentiality and scope, answered directly.',
    href: '/united-kingdom/faq',
  },
  {
    title: 'Acquisition mandate',
    desc: 'How a written requirement becomes an instruction and the search begins.',
    href: '/united-kingdom/acquisition-mandate',
  },
  {
    title: 'Register interest',
    desc: 'The confidential first step for buyers who prefer not to begin in the open market.',
    href: '/united-kingdom/register-interest',
  },
  {
    title: 'How we work',
    desc: 'The engagement structure, qualification and reporting standards in fuller form.',
    href: '/united-kingdom/about/how-we-work',
  },
  {
    title: 'Investment strategy',
    desc: 'The underwriting discipline that sits beneath the acquisition and investment tracks.',
    href: '/united-kingdom/invest/strategy',
  },
  {
    title: 'Regulatory disclosures',
    desc: 'The formal statements on scope, capital and the boundaries of the engagement.',
    href: '/united-kingdom/legal/regulatory-disclosures',
  },
];

/* ─── MAIN PAGE ───────────────────────────────────────────────── */
export default function ServicesPage() {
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
              <span className="text-white/80">Services</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Services</Eyebrow>
              <h1 className={H1}>Commercial Real Estate Services</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Commercial real estate services are the disciplines that carry an asset from
                market to ownership, from ownership to income, and from income to exit.
                Murivest Group Ltd provides brokerage, property and asset management, and
                investment property services across the United Kingdom, organised around eight
                specialist engagement tracks. This page describes the full scope, the structure
                every engagement follows and where to begin.
              </p>
            </div>
            <div className="hero-reveal-delayed mt-10 flex flex-wrap gap-4">
              <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                Enquire about an engagement
              </Link>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            SCOPE — dark manifesto with the three service lines
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Scope</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>What the services cover</h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  The scope is best understood as three service lines that follow the life of an asset. Brokerage transacts it — sale, purchase and leasing, with the negotiation and documentation discipline those processes demand. Property and asset management stewards it — the collection of rent, the administration of leases, the planning of works and the reporting that keeps an owner informed. Investment property services analyse it — the evidence and judgment that decide whether an asset, a sector or a whole portfolio belongs in a client’s position at all.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Around those lines sit eight specialist engagement tracks, described in sections V and VI below. A client typically enters through one track — an acquisition, a disposal, a portfolio review — and draws on the other lines as the engagement requires. The scope is deliberately joined: the same standards of evidence apply whether Murivest Group Ltd is transacting, managing or analysing an asset, and the same structure governs every instruction, whatever its size.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  The order matters more than it first appears. Services are not interchangeable: a buyer represented well is served by the analytical line before the transactional one, because the criteria that decide whether an asset is right are set before the search begins. An owner served well is served by the management line before the disposal one, because the file a buyer’s diligence will test is assembled during the hold. The scope is presented whole so that clients can see those connections rather than discover them late.
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {SERVICE_LINES.map((pr) => (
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
            SERVICE LINE ONE — Brokerage
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Service line one</Eyebrow>
              <h2 className={H2}>Brokerage</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                Brokerage is the transactional core of commercial real estate services: representing a buyer in a purchase, an owner in a sale, a landlord in a letting or a tenant in a lease. The work is often reduced to marketing, but its substance is process — pricing supported by evidence rather than sentiment, counterparties qualified before they are engaged, terms negotiated on documents rather than assumptions, and a transaction shepherded from offer through due diligence to exchange without drift.
              </p>
              <p>
                Representation is the operative word. Murivest Group Ltd acts for a named client on a named instruction, and the client’s interest defines the work — what is disclosed, when, to whom and on what terms. Transactions in the United Kingdom move across four legal jurisdictions, and the process is adapted to the law the asset actually sits under rather than to the nearest analogy. The{' '}
                <Link href="/united-kingdom/sell" className={INLINE_LINK}>sell</Link>{' '}
                and{' '}
                <Link href="/united-kingdom/invest" className={INLINE_LINK}>invest</Link>{' '}
                pages describe how the transactional lines are applied in practice.
              </p>
              <p>
                Brokerage also carries a duty of restraint that marketing-first practices do not always observe. A sale is not accelerated past its evidence, a purchase is not hurried past its diligence, and a letting is not filled with a covenant the income cannot support. The transaction ends at exchange; the consequences run for years, and the process is conducted with that proportion in view.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            SERVICE LINE TWO — Property and asset management
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Service line two</Eyebrow>
              <h2 className={H2}>Property and asset management</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                Property management is the administration of an owned asset: rent collection and arrears control, lease administration and diary management, service charge oversight, statutory compliance and the day-to-day contact with occupiers. Asset management is the direction of it — the plan for the income, the works programme, the lease events that fall due and the decisions that prepare an asset for its eventual exit. The two are separate disciplines, and both are distinct from letting: residential letting and commercial leasing follow different regimes, and they are kept separate in the firm’s work.
              </p>
              <p>
                Management is also where reporting earns its keep. An owner who receives a disciplined account of income, expenditure, lease events and compliance is in a position to act — to reposition, to refinance, to sell — without first having to reconstruct the file. That readiness is the practical output of the management line, and it is deliberately maintained to the standard a future buyer’s diligence will test.
              </p>
              <p>
                The management line serves the other two. A sale draws on the managed file for the particulars, the compliance record and the works history; an acquisition draws on it, in reverse, to understand what a building has actually cost and earned rather than what its particulars claim. Managed well, the record is part of the asset — one reason the same standards of documentation apply across every service line.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            SERVICE LINE THREE — Investment property services
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Service line three</Eyebrow>
              <h2 className={H2}>Investment property services</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                Investment property services cover the analytical work: identifying assets that fit a stated requirement, underwriting their income and expenditure, testing scenarios, and advising on the construction of a holding or a portfolio. The discipline is qualitative and document-led — leases, costs, compliance records read before opinions are formed — and every figure that enters an analysis is labelled as an estimate where it is one. Where market context is required it is drawn from the{' '}
                <Link href="/united-kingdom/research" className={INLINE_LINK}>research</Link>{' '}
                and{' '}
                <Link href="/united-kingdom/market-outlook" className={INLINE_LINK}>market outlook</Link>{' '}
                pages, sourced and dated as recorded there.
              </p>
              <p>
                The boundary of the line is stated as plainly as its content. These are commercial real estate services, not investment, legal or tax advice; Murivest Group Ltd does not pool capital, does not operate collective investment schemes and does not offer unlicensed financial products. Clients transact in their own name, with their own capital and financing, on evidence the firm presents and they weigh. Nothing about an outcome is guaranteed, because nothing can be.
              </p>
              <p>
                Within that boundary the analytical line is the connective tissue of the practice. It produces the underwriting views that a purchase is decided on, the income analysis a management plan is built from, and the exit reasoning a disposal is timed against. Clients who engage one track often meet this line first, because the track that fits a requirement is clearer once the requirement itself is written down and tested against the evidence.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            ENGAGEMENT TRACKS — the buying side (numbered index)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Engagement tracks</Eyebrow>
              <h2 className={H2}>The buying side</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-2xl space-y-6`}>
              <p>
                Four tracks serve clients acquiring into the United Kingdom market. Each is introduced in two to four sentences here, and each has its own page describing the client it serves, its engagement requirements, its process and its deliverables.
              </p>
              <p>
                Choosing between them is simpler than it looks, because the tracks are separated by circumstance rather than by seniority. A buyer with a stated requirement and time to search is served by Acquisition Advisory; a buyer whose requirement is better kept private is served by Off-Market Sourcing; an asset whose documentation and condition suit an unconditional process belongs with Auction Advisory; and a buyer whose first questions are jurisdictional begins with International Capital. Where the circumstances overlap, the tracks are combined under one mandate rather than run in parallel uncoordinated.
              </p>
            </div>

            <div className="mt-16">
              {BUYING_TRACKS.map((s, i) => (
                <IndexRow
                  key={s.title}
                  n={i + 1}
                  title={s.title}
                  desc={s.desc}
                  href={s.href}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            ENGAGEMENT TRACKS — the ownership side (numbered index)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Engagement tracks</Eyebrow>
              <h2 className={H2}>The ownership side</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-2xl space-y-6`}>
              <p>
                Four tracks serve clients who already own, occupy or allocate capital in the United Kingdom, and whose decisions are about holding, refining or releasing a position.
              </p>
              <p>
                These tracks are read against the same test as the buying side: what decision is actually in front of the client. An owner weighing a sale against a repositioning is served by Disposal Advisory; an allocator deciding what to hold next is served by Investment Advisory; an owner of several assets asking how they fit together is served by Portfolio Advisory; and a tenant whose lease events are approaching is served by Occupier Advisory. In practice the ownership-side tracks often precede a buying-side instruction, because the decision to release one position is the decision to acquire another.
              </p>
            </div>

            <div className="mt-16">
              {OWNERSHIP_TRACKS.map((s, i) => (
                <IndexRow
                  key={s.title}
                  n={i + 5}
                  title={s.title}
                  desc={s.desc}
                  href={s.href}
                  last={i === OWNERSHIP_TRACKS.length - 1}
                />
              ))}
            </div>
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
              “Principal Intelligence in Institutional Real Estate.”
            </p>
            <div className="mt-8 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            STRUCTURE — how engagements are structured
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Structure</Eyebrow>
              <h2 className={H2}>How engagements are structured</h2>
              <p className={`${BODY} mt-6`}>
                Every engagement, whatever the track, follows the same structure. Work is undertaken by mandate only: a written instruction that defines the scope, the parameters, the fees and the reporting, so that both parties know what has been commissioned and what has not. Before a mandate is signed, the client is verified through KYC and AML checks — identity and, where applicable, source of funds — because qualification protects both parties to an engagement. During the mandate the firm works to a fiduciary standard: the client’s interest governs what is recommended, what is disclosed and what is executed.
              </p>
            </div>
            <div className={`${BODY} mt-10 max-w-2xl space-y-6`}>
              <p>
                The boundaries are stated as clearly as the structure. Murivest Group Ltd does not pool capital, does not operate collective investment schemes and does not offer unlicensed financial products. Views on price and yield are not formal valuations and must not be relied upon as such; where a formal valuation is required it is commissioned explicitly, with its basis, purpose and limitations stated. The firm’s services are commercial real estate services, and questions of law and tax are confirmed with the client’s own professional advisers.
              </p>
              <p>
                Costs follow the same principle of visibility. Fees are defined in the mandate before work begins — what is included, what is additional, and on what basis third-party costs such as legal, survey and valuation work are incurred — and are described generically on this site because every engagement differs. No figure on these pages is a quotation, and no engagement proceeds on terms that exist only in conversation.
              </p>
              <p>
                In sequence, an engagement proceeds through five stages, and the sequence is the same whether the instruction is a single purchase or a programme across several assets:
              </p>
            </div>

            <div className="mt-14">
              {STAGES.map((s, i) => (
                <IndexRow
                  key={s.title}
                  n={i + 1}
                  title={s.title}
                  desc={s.body}
                  last={i === STAGES.length - 1}
                />
              ))}
            </div>

            <KVTable className="mt-14" rows={KV_ROWS} />
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            BEGINNING — where an engagement starts
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Beginning</Eyebrow>
              <h2 className={H2}>Where an engagement starts</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                The aspiration behind an engagement is rarely the asset itself. It is the position the asset makes possible: income that continues through difficult years, a portfolio that can be defended line by line, an institution or a family holding property in the United Kingdom with the paperwork in order and the risks named rather than discovered. The services described on this page exist to serve that position, and they are structured so the client can see, at every stage, what has been done and why.
              </p>
              <p>
                An engagement begins with an{' '}
                <Link href="/united-kingdom/contact" className={INLINE_LINK}>enquiry</Link>, followed
                by qualification and a written mandate; a consultation can also be booked directly
                through the{' '}
                <Link href="/united-kingdom/book-consultation" className={INLINE_LINK}>consultation</Link>{' '}
                page. Buyers who prefer a confidential first step may{' '}
                <Link href="/united-kingdom/register-interest" className={INLINE_LINK}>register interest</Link>,
                and acquisition requirements can be set out in full through the{' '}
                <Link href="/united-kingdom/acquisition-mandate" className={INLINE_LINK}>acquisition mandate</Link>.
                Questions about engagement terms, verification and scope are answered on the{' '}
                <Link href="/united-kingdom/faq" className={INLINE_LINK}>frequently asked questions</Link>{' '}
                page and in the{' '}
                <Link href="/united-kingdom/legal/regulatory-disclosures" className={INLINE_LINK}>regulatory disclosures</Link>.
              </p>
              <p>
                Little preparation is required to begin, and what is helps most. A statement of the decision in front of the client — acquire, dispose, hold, reposition, occupy — the assets or sectors in view, the timing, and any constraints of financing or governance. The qualification conversation settles the rest: verification, the form of the mandate, and the reporting the client expects to receive once the engagement is running.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            RELATED — United Kingdom routes
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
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
