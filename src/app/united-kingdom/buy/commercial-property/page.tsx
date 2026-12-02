import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/buy/commercial-property';
const PAGE_NAME = 'Commercial property for sale in the United Kingdom';

export const metadata: Metadata = {
  title: 'Commercial Property for Sale in the UK | Murivest',
  description: 'Commercial property acquisition across the United Kingdom: offices, retail, industrial and logistics assets sourced through qualified, verified buyer mandates.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/buy/commercial-property' },
  openGraph: {
    title: 'Commercial Property for Sale in the UK | Murivest',
    description: 'Commercial property acquisition across the United Kingdom: offices, retail, industrial and logistics assets sourced through qualified, verified buyer mandates.',
    url: 'https://murivest.com/united-kingdom/buy/commercial-property',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Commercial Property for Sale in the UK | Murivest',
    description: 'Commercial property acquisition across the United Kingdom: offices, retail, industrial and logistics assets sourced through qualified, verified buyer mandates.',
  },
};

const FAQS = [
  {
    q: 'How does Murivest source commercial property for buyers?',
    a: 'Three routes operate in parallel: screening of listed stock against the mandate criteria, off-market introductions through long-standing owner relationships, and research screens that test sectors and locations before capital is deployed. The mix depends on the mandate — a single occupied building is found differently from a multi-let income asset.',
  },
  {
    q: 'What is tenant covenant strength and why does it matter?',
    a: 'Covenant strength is the financial capacity and payment record of the tenant behind the rent. It matters because the income a buyer is acquiring is only as reliable as the party paying it: a strong covenant supports refinancing and exit liquidity, whilst a weak covenant converts an income asset into a letting problem the day the tenant fails.',
  },
  {
    q: 'Which transaction tax applies to a commercial purchase?',
    a: 'It depends on the jurisdiction in which the asset sits. England and Northern Ireland apply Stamp Duty Land Tax (SDLT); Scotland applies Land and Buildings Transaction Tax (LBTT); Wales applies Land Transaction Tax (LTT). (source: GOV.UK) Rates, thresholds and reliefs differ between the regimes and change over time, so confirm the position on the official government calculator for the relevant nation before setting a budget.',
  },
  {
    q: 'How is an acquisition mandate opened?',
    a: 'An engagement begins with a conversation about the requirement — use, location, budget and timing — followed by KYC and AML verification, which Murivest applies to every mandate. Once verified, the mandate is documented with search criteria and the process, reporting rhythm and decision points are agreed before any search begins.',
  },
];

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', name: 'Murivest Group Ltd', url: SITE_URL, slogan: 'Principal Intelligence in Institutional Real Estate' },
    { '@type': 'WebPage', name: PAGE_NAME, url: `${SITE_URL}${PAGE_PATH}` },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'United Kingdom', item: `${SITE_URL}/united-kingdom` },
      { '@type': 'ListItem', position: 3, name: 'Buy', item: `${SITE_URL}/united-kingdom/buy` },
      { '@type': 'ListItem', position: 4, name: PAGE_NAME, item: `${SITE_URL}${PAGE_PATH}` },
    ] },
    { '@type': 'FAQPage', mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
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

const ASSET_TYPES = [
  {
    title: 'Office',
    body: 'Office acquisitions serve occupiers seeking premises and investors seeking covenant-backed income. Grade, floorplate efficiency, amenity provision and transport access determine both occupier demand today and letting prospects when a lease ends. Specification ages, so the cost of staying competitive belongs in the analysis.',
  },
  {
    title: 'Retail',
    body: 'Retail assets range from neighbourhood parade units to flagship stores. Footfall, catchment spending and the covenant of the occupying trade carry the analysis, whilst the structural shift towards online retail is a consideration every retail buyer must weigh rather than ignore.',
  },
  {
    title: 'Industrial',
    body: 'Industrial premises — manufacturing and processing space — trade on power supply, floor loading, clear height and yard provision. Demand follows the productive economy of the surrounding region, and plant condition is a capital expenditure question as much as a condition question.',
  },
  {
    title: 'Logistics',
    body: 'Logistics assets are judged on motorway access, distribution reach, eaves height and yard depth. The occupier base is broad, from national operators to regional carriers, which diversifies letting risk but also compresses pricing for secondary specification.',
  },
  {
    title: 'Warehousing',
    body: 'Warehousing covers storage and light distribution space, often at lower specification than prime logistics. Cost per square metre and lease flexibility drive both occupier and investor decisions, and the segment rewards buyers who understand the difference between storage demand and distribution demand.',
  },
  {
    title: 'Hospitality',
    body: 'Hospitality assets — hotels, licensed premises and restaurants — combine property with trading businesses. Valuation leans on trading performance as much as on the building itself, and specialist due diligence applies to licences, fittings and operator agreements.',
  },
  {
    title: 'Mixed-use',
    body: 'Mixed-use schemes combine residential, retail and workspace elements within a single asset. They diversify income across occupier types, but they demand management capacity and a clear view of the economics of each component rather than a blended average.',
  },
];

const NINE_CONSIDERATIONS = [
  { k: 'Location', v: 'Access, catchment and the surrounding occupier economy set both rent prospects now and exit demand later.' },
  { k: 'Net operating income', v: 'Income after property-level costs — the figure a buyer is actually acquiring, before any financing is applied.' },
  { k: 'Tenant covenant', v: 'The financial strength and payment record of the tenant or tenants behind the rent, sector by sector.' },
  { k: 'Lease expiry profile', v: 'When each lease ends: income expiring in the near term carries re-letting risk that belongs in the price.' },
  { k: 'Occupancy', v: 'Whether the asset is fully let, part-let or vacant — and what it would cost, in time and works, to close any gap.' },
  { k: 'Yield', v: 'Income expressed against price; always labelled gross or net, and always a view to be tested rather than a valuation to be relied upon.' },
  { k: 'Tenure', v: 'Freehold or leasehold title, and the obligations — rent, covenants, reversions — each carries at the asset level.' },
  { k: 'Capital expenditure', v: 'Committed and foreseeable works: dilapidations, plant replacement, compliance and specification catch-up, priced before offer.' },
  { k: 'Due diligence', v: 'Title, technical survey, environmental review and lease verification, coordinated with the client’s own counsel.' },
];

const PROCESS = [
  {
    title: 'Qualification',
    body: 'The requirement is defined and the buyer is verified through KYC and AML checks, which Murivest applies to every mandate. Budget, criteria and timing are documented in the mandate before the search opens.',
  },
  {
    title: 'Search and screening',
    body: 'Listed stock, off-market introductions and research screens are combined into a shortlist. Each candidate is tested against the mandate in writing, so the reasons for pursuing or discarding an asset are visible.',
  },
  {
    title: 'Viewings and analysis',
    body: 'Shortlisted assets are inspected and the nine considerations are applied: income, covenant, occupancy, lease profile, condition and the capital expenditure the building will actually demand.',
  },
  {
    title: 'Offer and heads of terms',
    body: 'Price, conditions, timetables and assumptions are recorded in a written offer before legal work begins. Heads of terms align both sides on what is being bought and on what conditions, reducing later friction.',
  },
  {
    title: 'Due diligence',
    body: 'Legal and technical investigation proceeds in parallel — title, leases, surveys, environmental reports — coordinated with the client’s own counsel, who remain the legal decision-makers throughout.',
  },
  {
    title: 'Exchange and completion',
    body: 'Contracts are exchanged when conditions are satisfied, at which point the transaction becomes binding, and completes on the agreed date with funding drawn and possession handed over.',
  },
];

const AVAILABILITY_ROUTES = [
  { title: 'Commercial listings', desc: 'Office, retail, industrial and mixed-use assets currently available.', href: '/united-kingdom/listings/commercial-property' },
  { title: 'Offices sector', desc: 'Sector analysis for office assets across the United Kingdom.', href: '/united-kingdom/sectors/offices' },
  { title: 'Register interest', desc: 'The route to off-market introductions matched to your mandate.', href: '/united-kingdom/register-interest' },
];

const RELATED_ROUTES = [
  { title: 'Offices', desc: 'The office sector across the United Kingdom: stock, demand and dynamics.', href: '/united-kingdom/sectors/offices' },
  { title: 'Retail', desc: 'Retail assets and the catchment economics that drive them.', href: '/united-kingdom/sectors/retail' },
  { title: 'Industrial & logistics', desc: 'Industrial and logistics assets, from urban units to distribution sheds.', href: '/united-kingdom/sectors/industrial-logistics' },
  { title: 'Locations', desc: 'City and district pages for grounding a location decision in evidence.', href: '/united-kingdom/locations' },
  { title: 'Invest', desc: 'The investment section: analysis, off-market routes and market intelligence.', href: '/united-kingdom/invest' },
  { title: 'Contact', desc: 'Speak to the acquisitions desk about a commercial requirement.', href: '/united-kingdom/contact' },
];

/* ─── MAIN PAGE ───────────────────────────────────────────────── */

export default function CommercialPropertyPage() {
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
                href="/united-kingdom/buy"
                className="transition-colors duration-300 hover:text-[#C9A87C]"
              >
                Buy
              </Link>
              <span aria-hidden="true" className="h-px w-5 bg-white/25" />
              <span className="text-white/80">Commercial property</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>Buy — commercial</Eyebrow>
              <h1 className={H1}>Commercial property for sale in the United Kingdom</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Commercial property for sale in the United Kingdom spans offices, retail units,
                industrial buildings, logistics facilities, warehousing, hospitality venues and
                mixed-use schemes. Murivest Group Ltd sources commercial assets for occupiers and
                investors under qualified mandates, assessing each opportunity on income, covenant
                and condition before price is discussed.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            MANIFESTO — how Murivest sources commercial property
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Sourcing</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>How Murivest sources commercial property</h2>
            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Sourcing begins with the mandate criteria, which are written down and agreed
                  before any asset is pursued: use, location, budget envelope, income requirement,
                  acceptable lease profiles and the intended holding period. Ambiguity in the brief
                  is treated as a defect to be corrected, because a search built on an unstable
                  brief wastes the buyer’s time and weakens their negotiating position.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Off-market relationships are the second route. A material share of commercial
                  assets changes hands without ever being advertised, because owners value
                  discretion or prefer a prepared buyer to an open process. Murivest maintains
                  those owner relationships over years, and an off-market introduction is only put
                  to a client when it matches the mandate — discretion is offered to owners on the
                  condition that approaches are targeted, not broadcast.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  Research screens are the third route. Published, sourced market intelligence is
                  used to test which sectors and locations can support the mandate’s assumptions
                  before viewings begin, and to exclude areas where the evidence contradicts the
                  brief. For many private buyers, a commercial acquisition marks the point at which
                  property moves from premises to portfolio — the aspiration is an income-bearing
                  asset that compounds quietly over a holding period — and the research discipline
                  exists to serve that ambition with evidence rather than enthusiasm.
                </p>
                <div className="mt-10 flex flex-wrap gap-4">
                  <Link href="/united-kingdom/acquisition-mandate" className={BTN_ON_DARK}>
                    Open an acquisition mandate
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {[
                    {
                      title: 'Qualified mandates',
                      desc: 'An engagement begins with a conversation about the requirement — use, location, budget and timing — followed by KYC and AML verification, which Murivest applies to every mandate.',
                    },
                    {
                      title: 'Covenant strength',
                      desc: 'Covenant strength is the financial capacity and payment record of the tenant behind the rent.',
                    },
                    {
                      title: 'Views, not valuations',
                      desc: 'Yield is always labelled gross or net, and always a view to be tested rather than a valuation to be relied upon.',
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

        {/* ═════════════════════════════════════════════════════════
            I — WHAT COMMERCIAL PROPERTY COVERS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Asset types</Eyebrow>
              <h2 className={H2}>What commercial property covers</h2>
              <p className={`${BODY} mt-6`}>
                Each commercial format carries its own economics, occupier base and diligence
                demands. A buyer who understands the format buys better than one who simply
                understands the building.
              </p>
            </div>

            {ASSET_TYPES.map((t) => (
              <div key={t.title} className="mt-16 border-t border-[#E5E2DC] pt-10">
                <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                  {t.title}
                </h3>
                <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                  <p>{t.body}</p>
                </div>
              </div>
            ))}

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Investment properties
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Investment properties are held for income rather than occupation — multi-let
                  buildings, single-let assets on long leases and tenanted residential blocks.
                  Covenant, lease term and income sustainability define pricing, and the{' '}
                  <Link href="/united-kingdom/buy/investment-property" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    investment property
                  </Link>{' '}
                  page treats that discipline in depth.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            II — THE NINE ACQUISITION CONSIDERATIONS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Analysis</Eyebrow>
              <h2 className={H2}>The nine acquisition considerations</h2>
              <p className={`${BODY} mt-6`}>
                Every commercial purchase is examined through the same nine lenses before an offer
                is shaped. They are listed here in the order in which they tend to disqualify an
                asset, and a buyer who can answer all nine for a specific building is ready to
                negotiate on evidence.
              </p>
            </div>

            <KVTable className="mt-14" rows={NINE_CONSIDERATIONS} />

            <div className={`${BODY} mt-14 max-w-2xl space-y-6`}>
              <p>
                No single consideration disqualifies an asset on its own; the interaction does. A
                strong covenant with a single lease expiring imminently is a different risk from
                the same covenant on a long unexpired term, and a low price with heavy capital
                expenditure ahead is rarely the favourable price it appears — the nine lenses exist
                precisely to surface those interactions.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            III — THE MANDATE PROCESS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Process</Eyebrow>
              <h2 className={H2}>The mandate process, from qualification to exchange</h2>
              <p className={`${BODY} mt-6`}>
                A commercial acquisition through Murivest follows the same sequence whatever the
                asset, with decision points documented at each stage so the client can see why the
                process is where it is.
              </p>
            </div>

            <div className="mt-14">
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
            IV — AVAILABLE PROPERTIES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Availability</Eyebrow>
              <h2 className={H2}>Available properties</h2>
              <p className={`${BODY} mt-6`}>
                Commercial availability is published on the listings pages rather than summarised
                here, so that every asset carries its own verified record — tenure, occupancy,
                income where supplied and supporting detail. Off-market opportunities are
                introduced only to verified mandates, which is why some of the stock a mandate will
                see never appears on any public page. Use the links below to view what is live
                today.
              </p>
            </div>

            <div className="mt-14">
              {AVAILABILITY_ROUTES.map((r, i) => (
                <IndexRow
                  key={r.href}
                  n={i + 1}
                  title={r.title}
                  desc={r.desc}
                  href={r.href}
                  last={i === AVAILABILITY_ROUTES.length - 1}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            PRINCIPLE BAND
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-20 lg:py-28`}>
            <p className={`${SEASONS} max-w-3xl text-2xl italic leading-[1.35] text-[#2C2C2C] md:text-3xl`}>
              An income stream is only as durable as the covenant behind it.
            </p>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            V — RISKS AND CONSIDERATIONS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Candour</Eyebrow>
              <h2 className={H2}>Risks and considerations</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">Covenant deterioration.</strong> A
                tenant who is sound today may not be sound at the next rent review. Covenant
                analysis is a snapshot, not a prediction, and concentrated income from a single
                occupier or sector magnifies the effect of any deterioration. Diversification of
                covenant, where achievable, is a risk response rather than an afterthought.
              </p>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">Void risk.</strong> Every lease
                ends. When it does, the asset carries no income while carrying full running costs,
                and re-letting takes time and works. Buyers should model the void they would face
                if the worst-placed lease failed, not merely the income if everything renews.
              </p>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">Capital expenditure surprises.</strong>{' '}
                Roofs, plant and compliance obligations surface after exchange at the buyer’s cost.
                Dilapidations at lease end, building surveys and a priced schedule of foreseeable
                works are the ordinary defence; optimism is not.
              </p>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">Obsolescence.</strong>{' '}
                Specification ages faster than structure. An office without competitive amenity or
                a warehouse below modern eaves and yard standards loses occupiers gradually and
                value quickly. The question is not whether the building works today but whether it
                will let at the next rent review.
              </p>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">Liquidity.</strong> Commercial
                property trades infrequently, and lot size narrows the buyer pool. An exit planned
                around an assumed disposal date can fail quietly. Liquidity deserves as much
                thought at acquisition as yield does — the price of a quick exit is often a
                discount that no spreadsheet assumed.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VI — FAQ (details/summary)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-4">
                <Eyebrow>Questions</Eyebrow>
                <h2 className={`${H2} mb-6`}>Frequently asked questions</h2>
              </div>

              <div className="lg:col-span-8">
                {FAQS.map((faq) => (
                  <details key={faq.q} className="group border-b border-[#E5E2DC] py-6 first:border-t">
                    <summary
                      className={`flex list-none cursor-pointer items-start justify-between gap-4 [&::-webkit-details-marker]:hidden ${FOCUS}`}
                    >
                      <span
                        className={`${SEASONS} text-[17px] leading-snug text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8B7355] md:text-[18px]`}
                      >
                        {faq.q}
                      </span>
                      <span
                        aria-hidden="true"
                        className="mt-0.5 text-lg font-light leading-none text-[#8B7355] transition-transform duration-300 group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <p className="tnr mt-4 max-w-2xl text-[14px] leading-[1.85] text-[#5A5A5A]">
                      {faq.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VII — RELATED PAGES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Related</Eyebrow>
              <h2 className={H2}>Related pages</h2>
            </div>

            <div className="mt-16">
              {RELATED_ROUTES.map((r, i) => (
                <IndexRow
                  key={r.href}
                  n={i + 1}
                  title={r.title}
                  desc={r.desc}
                  href={r.href}
                  last={i === RELATED_ROUTES.length - 1}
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
