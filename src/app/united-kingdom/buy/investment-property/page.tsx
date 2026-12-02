import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/buy/investment-property';
const PAGE_NAME = 'Investment property for sale in the United Kingdom';

export const metadata: Metadata = {
  title: 'Investment Property for Sale in the UK | Murivest',
  description: 'Investment property for sale in the United Kingdom: how income-producing assets are assessed, from tenant covenant and lease structure to pricing, sustainability and exit.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/buy/investment-property' },
  openGraph: {
    title: 'Investment Property for Sale in the UK | Murivest',
    description: 'Investment property for sale in the United Kingdom: how income-producing assets are assessed, from tenant covenant and lease structure to pricing, sustainability and exit.',
    url: 'https://murivest.com/united-kingdom/buy/investment-property',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Investment Property for Sale in the UK | Murivest',
    description: 'Investment property for sale in the United Kingdom: how income-producing assets are assessed, from tenant covenant and lease structure to pricing, sustainability and exit.',
  },
};

const FAQS = [
  {
    q: 'What makes a property an investment property?',
    a: 'An investment property is held principally for the income it produces and the capital outcome it delivers, rather than for occupation. In practice that means the asset is judged on the security of its tenancies, the durability of its income, the costs of ownership and the realistic exit. The same building can be an occupier decision or an investment decision; the difference is the underwriting.',
  },
  {
    q: 'Why does tenant covenant matter so much?',
    a: 'The income stream is only as reliable as the party obliged to pay it. Covenant assessment looks at the tenant\u2019s financial standing, the importance of the premises to their business, and their record of performing under lease. Strong covenants support longer income visibility and wider exit audiences; weak covenants can make a headline yield irrelevant.',
  },
  {
    q: 'How are views on price presented?',
    a: 'Where a view on price or yield is expressed on this site, it is an observation to support enquiry, not a valuation. Formal advice will be explicitly stated with its basis, purpose and limitations. Investors should commission formal valuation where a transaction or financing decision requires one.',
  },
  {
    q: 'What is WAULT and why does it appear on investment pages?',
    a: 'WAULT — the weighted average unexpired lease term — measures how long the contracted income of a multi-let asset runs across its tenants. It is a shorthand for income visibility: a long WAULT with solid covenants supports financing and exit, while a short one shifts the investment towards re-letting and asset management. It is one indicator among several, not a verdict on its own.',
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

const AVAILABILITY_ROUTES = [
  { title: 'Investment properties listings', desc: 'Published income-producing availability across the United Kingdom.', href: '/united-kingdom/listings/investment-properties' },
  { title: 'Off-market opportunities', desc: 'How authorised off-market introductions are handled and disclosed.', href: '/united-kingdom/invest/off-market' },
];

const RELATED_ROUTES = [
  { title: 'Property investment', desc: 'The United Kingdom investment proposition and its coverage.', href: '/united-kingdom/invest' },
  { title: 'Investment analysis', desc: 'How returns are assessed with every assumption itemised.', href: '/united-kingdom/invest/investment-analysis' },
  { title: 'Off-market', desc: 'Discreet acquisition routes for qualified capital.', href: '/united-kingdom/invest/off-market' },
  { title: 'Research', desc: 'Dated, sourced analysis to underwrite a decision.', href: '/united-kingdom/research' },
  { title: 'Register interest', desc: 'The confidential route to opportunities and investment briefs.', href: '/united-kingdom/register-interest' },
];

/* ─── MAIN PAGE ───────────────────────────────────────────────── */

export default function InvestmentPropertyPage() {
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
              <span className="text-white/80">Investment property</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>Acquisition — Income-producing Assets</Eyebrow>
              <h1 className={H1}>Investment property for sale in the United Kingdom</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Investment property for sale in the United Kingdom is property acquired for the
                income it produces and the capital outcome it preserves or improves. This page
                describes how a disciplined buyer examines tenant quality, lease structure, pricing,
                income sustainability and exit before committing to an asset.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            MANIFESTO — what defines an income-producing property
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Understanding the subject</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>What defines an income-producing property</h2>
            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  An income-producing property is one where a tenant’s obligation to pay rent
                  creates a contracted income stream that survives the day of purchase. The asset
                  may be a single-let office, a multi-let industrial estate, a retail terrace or a
                  residential block held on institutional leases; the form varies, but the substance
                  is the same — a lease, a covenant and a price that must be reconciled with both.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  The aspiration behind such an acquisition is usually stability: recurring income
                  in a mature jurisdiction, held for income today and for the option value of growth
                  over the hold period. A portfolio that compounds rather than one that simply
                  accumulates is built from assets chosen for the durability of their income, not
                  from assets chosen for the boldness of their headline figures.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  That is why this page concentrates on the questions an investor carries before
                  contacting anyone: who pays, for how long, on what terms, at what price, and what
                  happens at the end. The sections below answer each in the order a disciplined
                  underwriter would ask them.
                </p>
                <div className="mt-10 flex flex-wrap gap-4">
                  <Link href="/united-kingdom/register-interest" className={BTN_ON_DARK}>
                    Register investment interest
                  </Link>
                  <Link href="/united-kingdom/listings/investment-properties" className={BTN_GHOST_DARK}>
                    Investment listings
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {[
                    {
                      title: 'Covenant first',
                      desc: 'The income stream is only as reliable as the party obliged to pay it.',
                    },
                    {
                      title: 'Observations, not valuations',
                      desc: 'Where a view on price or yield is expressed, it is an observation to support enquiry, not a valuation. Formal advice will be explicitly stated with its basis, purpose and limitations.',
                    },
                    {
                      title: 'Liquidity designed at acquisition',
                      desc: 'Liquidity is designed at acquisition, not improvised at sale.',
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
            I — TENANT QUALITY AND COVENANT ANALYSIS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Covenant</Eyebrow>
              <h2 className={H2}>Tenant quality and covenant analysis</h2>
              <p className={`${BODY} mt-6`}>
                Every income stream rests on a counterparty, and covenant analysis is the discipline
                of understanding that counterparty. The assessment considers the tenant’s financial
                standing, the strategic importance of the premises to their operation, their record
                of meeting obligations, and the corporate form behind the lease — group company,
                subsidiary or guarantor — together with any security the lease provides.
              </p>
              <p className={`${BODY} mt-6`}>
                Covenant interacts with the lease. A financially strong tenant on a lease with a
                near-term break offers less income security than the covenant alone suggests, while
                a modest covenant with a long unexpired term and no break can underpin a durable
                income. The two facts must be read together, which is why the same asset can carry
                very different risk depending on its documentation.
              </p>
              <p className={`${BODY} mt-6`}>
                Murivest Group Ltd treats covenant as a first-order input rather than a footnote.
                Where an asset is presented, the tenant information available is set out plainly, and
                where covenant detail is restricted or unverified, that is stated rather than
                glossed. Secure occupancy and covenant quality can matter more than an attractive
                headline yield — a point worth holding on to in any market.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            II — LEASE STRUCTURES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Documentation</Eyebrow>
              <h2 className={H2}>Lease structures</h2>
              <p className={`${BODY} mt-6`}>
                The lease is the instrument that converts occupation into income, and its structure
                determines how dependable that income is. The elements that matter most are the term
                remaining, the rent review mechanism, any break options and their conditions, the
                repairing and insuring obligations, and the security of tenure arrangements that
                apply in the jurisdiction where the asset stands.
              </p>
              <p className={`${BODY} mt-6`}>
                Repairing obligations deserve particular attention because they convert time into
                cost. A full repairing and insuring lease passes building risk to the tenant, while
                an internal repairing lease keeps structural and external risk with the landlord —
                often the most under-estimated cost line in an acquisition. Schedules of condition,
                dilapidations history and service charge arrangements complete the picture.
              </p>
              <p className={`${BODY} mt-6`}>
                Leasehold law differs across the United Kingdom: England and Wales share much
                leasehold doctrine, while Scotland operates a materially different tenure system and
                Northern Ireland maintains its own framework. Any assessment must therefore be made
                under the law of the asset’s own jurisdiction, and cross-border comparisons should be
                drawn carefully.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            III — PRICING AND YIELD
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Pricing</Eyebrow>
              <h2 className={H2}>Pricing and yield</h2>
              <p className={`${BODY} mt-6`}>
                Price and yield are two views of the same fact. A price implies a yield against the
                passing income; a yield observation implies a price. The analytical work is to test
                whether the implied yield fairly compensates for the quality of the income — its
                covenant, its remaining term, its review pattern, its reversionary potential and its
                exposure to costs — rather than to compare headline yields across unlike assets.
              </p>
              <p className={`${BODY} mt-6`}>
                Where a property record on this site shows a price or a yield, the figure is shown as
                supplied, with any assumptions noted, and it is an observation to support enquiry
                rather than a valuation. Views on price and yield are not formal valuations and must
                not be relied upon as such; formal advice will be explicitly stated with its basis,
                purpose and limitations.
              </p>
              <p className={`${BODY} mt-6`}>
                Investors building a comparison across candidates should insist on like-for-like
                presentation: the same income definitions, the same treatment of costs and the same
                covenant visibility. A structured comparison is exactly what the investment analysis
                framework exists to support, and it is a better instrument than any single headline
                number.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IV — INCOME SUSTAINABILITY
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Durability</Eyebrow>
              <h2 className={H2}>Income sustainability</h2>
              <p className={`${BODY} mt-6`}>
                Income sustainability asks how long the contracted income lasts and what stands
                behind it after the term ends. The headline measure for multi-let assets is WAULT —
                the weighted average unexpired lease term — read alongside the expiry profile, the
                break structure and the occupancy history of the building. A single metric never
                tells the whole story; the shape of the expiry profile matters as much as its
                average.
              </p>
              <p className={`${BODY} mt-6`}>
                Sustainability also has a market dimension. Passing rent is what the lease collects
                today; market rent is what the space would command if re-let now, and the gap between
                them — the reversion — is either an opportunity or a warning depending on how it
                arose. Occupational demand in the asset’s sector and district, examined through the
                relevant sector and location pages, determines which.
              </p>
              <p className={`${BODY} mt-6`}>
                Finally, sustainability includes the cost base the income must fund: management,
                service charge discipline, compliance and the capital programme the building
                realistically requires. Net operating income, not gross rent, is what services debt
                and justifies price, and an assessment that skips it has not yet been made.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            V — EXIT CONSIDERATIONS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Exit</Eyebrow>
              <h2 className={H2}>Exit considerations</h2>
              <p className={`${BODY} mt-6`}>
                An investment is not finished at purchase; it is finished at exit, and the qualities
                that make an asset sellable should be considered before it is bought. The exit
                audience for a let asset is wider than the entry audience: institutions, family
                offices, private capital and the occupier-owners of neighbouring premises all
                participate in income-producing markets, and each reads a different part of the
                story.
              </p>
              <p className={`${BODY} mt-6`}>
                The features that widen that audience are familiar: durable covenants, a clean lease
                profile, honest cost documentation, a building whose specification still competes,
                and a location with occupational depth. The features that narrow it are equally
                familiar — concentrated expiries, unresolved building issues, income propped up by
                arrangements that will not survive scrutiny. Liquidity is designed at acquisition,
                not improvised at sale.
              </p>
              <p className={`${BODY} mt-6`}>
                Murivest Group Ltd plans exits with clients from the outset: what the buyer universe
                would look like in three, five or ten years, which improvements would broaden it,
                and what documentation the asset will need ready. The disposal services pages
                describe how that coordination runs in practice.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VI — WHAT CAN GO WRONG
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Risks and considerations</Eyebrow>
              <h2 className={H2}>What can go wrong</h2>
              <p className={`${BODY} mt-6`}>
                Income-producing property carries a defined set of risks, none of them exotic and
                none of them hidden from a buyer who looks. Stating them plainly is the point of this
                page.
              </p>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">Covenant failure.</strong> A tenant
                may underperform or fail, and a break may be exercised earlier than expected.
                Diversification of tenancy, covenant diligence and realistic break pricing are the
                mitigations.
              </p>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">Void and re-letting risk.</strong>{' '}
                Expired terms and exercised breaks create unlet periods during which costs continue.
                Occupational demand evidence and an asset-management plan are the mitigations.
              </p>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">Capital expenditure.</strong>{' '}
                Buildings consume capital on their own schedule, and a specification that lags the
                market costs more to correct than to maintain. Condition surveys and a costed capital
                plan are the mitigations.
              </p>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">Financing mismatch.</strong> Debt
                that matures before the income story matures forces decisions at the wrong moment.
                Term discipline and conservative cover are the mitigations.
              </p>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">Liquidity.</strong> Assets with
                documented income and clean leases sell; assets with complications wait.
                Documentation discipline is the mitigation.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            PRINCIPLE BAND
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-20 lg:py-28`}>
            <p className={`${SEASONS} max-w-3xl text-2xl italic leading-[1.35] text-[#2C2C2C] md:text-3xl`}>
              Secure occupancy and covenant quality can matter more than an attractive headline
              yield.
            </p>
            <p className="mt-6 text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]">
              Murivest Group Ltd — underwriting principle
            </p>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VII — AVAILABLE PROPERTIES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Availability</Eyebrow>
              <h2 className={H2}>Available properties</h2>
              <p className={`${BODY} mt-6`}>
                Current income-producing availability is published on the investment properties
                listings page, drawn from Murivest Group Ltd’s managed dataset, with prices and
                yields shown per record where supplied and assumptions noted alongside. Assets
                introduced discreetly, where the owner’s mandate permits, are described to qualified
                investors through the confidential routes rather than listed publicly.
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
            VIII — FAQ (details/summary)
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
            IX — RELATED PAGES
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
