import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/buy/luxury-property';
const PAGE_NAME = 'Luxury property';

export const metadata: Metadata = {
  title: 'Luxury Property | Murivest United Kingdom',
  description: 'Prime residential acquisition for private buyers in the United Kingdom: location analysis, ownership structures, discretion and international considerations.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/buy/luxury-property' },
  openGraph: {
    title: 'Luxury Property | Murivest United Kingdom',
    description: 'Prime residential acquisition for private buyers in the United Kingdom: location analysis, ownership structures, discretion and international considerations.',
    url: 'https://murivest.com/united-kingdom/buy/luxury-property',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Luxury Property | Murivest United Kingdom',
    description: 'Prime residential acquisition for private buyers in the United Kingdom: location analysis, ownership structures, discretion and international considerations.',
  },
};

const FAQS = [
  {
    q: 'How does off-market acquisition work?',
    a: 'Off-market acquisition means an asset is introduced to a specific, verified buyer rather than exposed to the open market. Owners choose the route for privacy and control; buyers gain access to stock that never reaches a portal. Murivest Group Ltd makes off-market introductions only against a qualified mandate, with KYC and AML verification completed first, so discretion operates in both directions and approaches are targeted rather than broadcast.',
  },
  {
    q: 'Should a prime property be bought personally or through a company?',
    a: 'Both routes are used, and each carries different consequences for transaction tax, ongoing compliance, privacy and eventual disposal. The choice belongs to the buyer\u2019s own solicitor and tax advisers, taken with full knowledge of the buyer\u2019s residence position and plans. Murivest presents the transaction-level implications of each structure for the advisers to weigh; it does not provide tax or legal advice.',
  },
  {
    q: 'What should an international buyer settle before searching?',
    a: 'Four things, in order: the currency and funding plan, including how capital will be moved and when; the tax residence position with professional advice; the ownership structure, with counsel; and the repatriation plan — how proceeds would leave the jurisdiction on a future sale. Buyers who settle these first search faster and negotiate better, because neither funding nor structure interrupts a transaction that is already prepared.',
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
  { title: 'Residential listings', desc: 'Open-market stock, including prime properties released publicly.', href: '/united-kingdom/listings/residential-property' },
  { title: 'Register interest', desc: 'The confidential route to off-market introductions under a mandate.', href: '/united-kingdom/register-interest' },
];

const RELATED_ROUTES = [
  { title: 'Mayfair', desc: 'District analysis for one of London’s principal prime locations.', href: '/united-kingdom/locations/london/mayfair' },
  { title: 'Knightsbridge', desc: 'Stock, setting and buyer profile of the Knightsbridge district.', href: '/united-kingdom/locations/london/knightsbridge' },
  { title: 'Chelsea', desc: 'Period housing stock and the garden squares that anchor it.', href: '/united-kingdom/locations/london/chelsea' },
  { title: 'International buyers', desc: 'The sequence of considerations for buying the UK from abroad.', href: '/united-kingdom/international-buyers' },
  { title: 'Off-market sourcing', desc: 'How discreet acquisition routes operate under a mandate.', href: '/united-kingdom/services/off-market-sourcing' },
];

/* ─── MAIN PAGE ───────────────────────────────────────────────── */

export default function LuxuryPropertyPage() {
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
              <span className="text-white/80">Luxury property</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>Buy — prime residential</Eyebrow>
              <h1 className={H1}>Luxury property</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                At the prime end of the market, a property is judged on evidence: land value,
                specification integrity, the reliability of its developer or management, and the
                liquidity of its eventual resale. This page describes how Murivest Group Ltd acquires
                prime residential property for private buyers — through qualified mandates, verified
                data and discreet routes — and what such a purchase demands of the buyer’s advisers.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            MANIFESTO — prime residential locations
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Locations</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>Prime residential locations</h2>
            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Prime London is a collection of identifiable districts rather than a single market,
                  and each district has a distinct physical stock and buyer profile.{' '}
                  <Link href="/united-kingdom/locations/london/mayfair" className="text-[#C9A87C] underline decoration-[#C9A87C]/50 underline-offset-4 transition-colors hover:text-white">
                    Mayfair
                  </Link>{' '}
                  concentrates Georgian and interwar houses and lateral apartments around its garden
                  squares, with the commercial core of the West End at its edge.{' '}
                  <Link href="/united-kingdom/locations/london/knightsbridge" className="text-[#C9A87C] underline decoration-[#C9A87C]/50 underline-offset-4 transition-colors hover:text-white">
                    Knightsbridge
                  </Link>{' '}
                  pairs its diagnostic retail anchor with a compact stock of substantial houses and
                  serviced apartment buildings facing the park.{' '}
                  <Link href="/united-kingdom/locations/london/chelsea" className="text-[#C9A87C] underline decoration-[#C9A87C]/50 underline-offset-4 transition-colors hover:text-white">
                    Chelsea
                  </Link>{' '}
                  trades on its streets of period houses and garden squares, with a deeper supply of
                  family-scale stock than either neighbour.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Beyond these, the wider{' '}
                  <Link href="/united-kingdom/locations/london" className="text-[#C9A87C] underline decoration-[#C9A87C]/50 underline-offset-4 transition-colors hover:text-white">
                    London
                  </Link>{' '}
                  map includes districts whose prime character rests on particular buildings, rivers
                  or planned estates rather than a whole neighbourhood. The practical point is that
                  proximity alone does not confer prime status: two streets apart can differ
                  materially in stock quality, management and buyer depth, which is why district-level
                  analysis precedes any specific viewing.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  For many private buyers the aspiration is precise and worth naming: a residence that
                  holds its position — physically, socially and financially — across a long holding
                  period, whether as the primary base or one anchor among several in an internationally
                  diversified life. The districts above are where that position has historically been
                  established, and the analysis of any specific asset within them is a matter of
                  evidence rather than reputation.
                </p>
                <div className="mt-10 flex flex-wrap gap-4">
                  <Link href="/united-kingdom/register-interest" className={BTN_ON_DARK}>
                    Register interest confidentially
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {[
                    {
                      title: 'Mandate-only discretion',
                      desc: 'Introductions are made only against a qualified mandate; KYC and AML verification is completed before any approach.',
                    },
                    {
                      title: 'Evidence, not reputation',
                      desc: 'The analysis of any specific asset within them is a matter of evidence rather than reputation.',
                    },
                    {
                      title: 'Advisers decide structure',
                      desc: 'The choice affects transaction tax, ongoing compliance, the visibility of ownership and the mechanics of eventual disposal, and the decision belongs to the buyer’s own legal and tax counsel.',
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
            I — DEVELOPMENT AND SPECIFICATION ANALYSIS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Assessment</Eyebrow>
              <h2 className={H2}>Development and specification analysis</h2>
              <p className={`${BODY} mt-6`}>
                Architectural quality and specification are assessed against the building’s own
                claims, not against adjectives. In new development, the questions are structural: who
                authored the architecture and the interiors, and is the design resolved in the
                drawings rather than the marketing; what is the construction method and the building
                warranty; how are the services — plant, ventilation, glazing — specified and by whom;
                and what does the maintenance regime cost once the building is occupied.
              </p>
              <p className={`${BODY} mt-6`}>
                Specification is read in the schedule, not the showroom. Floorplate efficiency,
                ceiling heights, the proportion of the gross area that is usable, storage, and the
                acoustical separation between units are measurable and comparable. So is the
                durability of the materials chosen: stone, joinery and finishes that will still look
                maintained at resale are a different proposition from fashionable surfaces that date
                within a decade.
              </p>
              <p className={`${BODY} mt-6`}>
                In period stock, the same discipline applies with different documents: the history of
                works, the condition of the envelope, and the consent position for any planned
                alteration. In both cases the output is the same — a written assessment of what the
                building actually is, which the buyer’s own surveyor and counsel verify independently.
                A prime purchase justified only by presentation is a premium paid for photography.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            II — OWNERSHIP AND TENURE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Structure</Eyebrow>
              <h2 className={H2}>Ownership and tenure</h2>
              <p className={`${BODY} mt-6`}>
                Prime property is held through a range of structures: directly by an individual,
                through a corporate vehicle, or through other arrangements whose purpose may be
                privacy, succession planning or tax. All are legitimate and ordinary; none is without
                consequence. The choice affects transaction tax, ongoing compliance, the visibility of
                ownership and the mechanics of eventual disposal, and the decision belongs to the
                buyer’s own legal and tax counsel, taken with the buyer’s residence position and plans
                in view.
              </p>
              <p className={`${BODY} mt-6`}>
                Tenure follows the property itself. Freehold houses convey the building and its land
                outright. Apartments are ordinarily leasehold, with the building’s common parts
                managed and charged through a service charge, and in prime buildings the quality of
                that management is part of what is being bought. Commonhold exists for some
                multi-occupied buildings, and its availability and practice differ by jurisdiction.
              </p>
              <p className={`${BODY} mt-6`}>
                Which jurisdiction matters here, as throughout tenure. Leasehold law in England and
                Wales differs materially from the Scottish tenure system, and Northern Ireland
                operates its own registration framework; the same words carry different legal weight
                in different nations. Every ownership and tenure question is therefore answered under
                the law of the nation where the property stands, by counsel qualified there. Murivest
                coordinates that review and presents the transaction implications; the advice itself
                is the client’s counsel’s.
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
              Exceptional property requires exceptional consideration.
            </p>
            <p className="mt-6 text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]">
              Murivest Group Ltd
            </p>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            III — PRIVACY AND DISCRETION IN ACQUISITION
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Discretion</Eyebrow>
              <h2 className={H2}>Privacy and discretion in acquisition</h2>
              <p className={`${BODY} mt-6`}>
                A significant share of prime property never reaches the open market. Owners of
                substantial houses and apartments value privacy — no portals, no boards, no strangers
                walking their corridors — and they prefer a prepared, verified buyer to an exposed
                process. Off-market acquisition is the institutional answer to that preference: an
                asset introduced to a small number of qualified buyers whose seriousness has been
                established before the conversation begins.
              </p>
              <p className={`${BODY} mt-6`}>
                Murivest operates these routes under discipline rather than sentiment. Introductions
                are made only against a qualified mandate; KYC and AML verification is completed
                before any approach; and an owner’s confidentiality is preserved because approaches
                are targeted, not broadcast. The buyer’s own discretion is protected symmetrically — a
                search can proceed without the buyer’s name appearing anywhere the market would
                notice it.
              </p>
              <p className={`${BODY} mt-6`}>
                For the buyer, the practical entry point is the confidential{' '}
                <Link href="/united-kingdom/register-interest" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                  register interest
                </Link>{' '}
                route, which opens the mandate conversation without public commitment. The service
                behind it is described on the{' '}
                <Link href="/united-kingdom/services/off-market-sourcing" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                  off-market sourcing
                </Link>{' '}
                page. The cost of discretion is patience: off-market stock appears when an owner is
                ready, not when a buyer is, and the mandate exists to catch it at that moment.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IV — INTERNATIONAL BUYER CONSIDERATIONS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>International</Eyebrow>
              <h2 className={H2}>International buyer considerations</h2>
              <p className={`${BODY} mt-6`}>
                An international buyer carries considerations a domestic buyer does not, and they are
                best settled in a defined order. Currency comes first: the purchase currency, the
                funding currency and the timing of the exchange are a risk position of their own, and
                the movement between agreeing a price and completing can change the effective cost of
                the transaction materially. How that exposure is managed — and by whom — is a decision
                for professional advisers before the search.
              </p>
              <p className={`${BODY} mt-6`}>
                Tax comes second. Residence status, the treatment of foreign income and gains,
                transaction tax surcharges that can apply to non-UK buyers, and ongoing obligations
                all interact, and none of them is stable enough to be summarised on a web page. The
                third consideration is repatriation: how proceeds would leave the jurisdiction on a
                future sale, and what documentation and timelines that involves. It is cheaper to know
                the answer before buying than to discover it when selling.
              </p>
              <p className={`${BODY} mt-6`}>
                The mechanics of buying at distance — powers of attorney, remote verification, banking
                logistics — are ordinary procedures that experienced counsel handle routinely. What
                the{' '}
                <Link href="/united-kingdom/international-buyers/buying-property-in-the-uk" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                  buying property in the UK guide
                </Link>{' '}
                and the wider{' '}
                <Link href="/united-kingdom/international-buyers" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                  international buyers
                </Link>{' '}
                section provide is the sequence in which these questions should be answered, so that
                the transaction is never waiting on a decision that should have been made months
                earlier.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            V — RESALE AND LIQUIDITY CONSIDERATIONS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Exit</Eyebrow>
              <h2 className={H2}>Resale and liquidity considerations</h2>
              <p className={`${BODY} mt-6`}>
                Liquidity at the prime end is thin by nature. The buyer pool for a substantial house
                or lateral apartment is small, transactions are infrequent, and the interval between
                offer and completion is longer than the general market’s. None of this makes prime
                property a poor holding; it makes exit timing a design input rather than an
                afterthought, and the design begins at acquisition.
              </p>
              <p className={`${BODY} mt-6`}>
                Three features shape a prime asset’s resale. The first is the asset’s own specificity:
                an apartment or house configured for a particular taste narrows its future buyer pool
                with every bespoke decision, whilst specification resolved around proportion,
                materials and light ages into the market rather than away from it. The second is the
                building’s management and financial position — service charge levels, reserve funds
                and the record of the management company, which a future buyer’s counsel will read as
                carefully as the current one did. The third is the district’s depth: locations with
                many substitutable buildings trade faster than single-asset reputations.
              </p>
              <p className={`${BODY} mt-6`}>
                The disciplined framing is to underwrite the purchase on the evidence available today
                and to treat any resale as a separate, dated view. What resale analysis can do is
                reveal which features of the asset are assumptions about other people’s taste — and
                those assumptions, once named, can be managed.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VI — AVAILABLE PROPERTIES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Availability</Eyebrow>
              <h2 className={H2}>Available properties</h2>
              <p className={`${BODY} mt-6`}>
                Prime stock appears on the residential listings where it has been released to the
                open market, with each property carrying its own record. A material proportion of
                prime assets, however, is offered only through discreet routes and never appears on
                any public page — which is why the listings below are the beginning of the search, not
                the whole of it. Verified mandates are matched to off-market introductions as owners
                become ready to transact.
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
            VII — RISKS AND CONSIDERATIONS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Candour</Eyebrow>
              <h2 className={H2}>Risks and considerations</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">Branded-development premium.</strong>{' '}
                A recognised name attached to a development is priced into its units from the first
                sale. The premium is defensible where the brand reflects verified service, management
                and build quality; it is an assumption where it rests on marketing. The test is
                whether the building would stand on its specification and management without the
                name, and what remains of the premium at resale.
              </p>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">Developer reliability.</strong> A
                prime purchase from plan is a bet on the counterparty. Developers vary in delivery,
                aftercare and solvency, exactly as any business does, and the buyer’s protection is
                documentary: completed precedents, warranty terms, contract specification schedules
                and verified completion records rather than reputation alone.
              </p>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">Ownership opacity.</strong> At the
                top of the market, ownership can be layered through corporate and nominee structures,
                and the buyer inherits whatever the structure carries — service company finances,
                freeholder identity, enforcement history. Unpicking the ownership stack is
                conveyancing, not curiosity, and it belongs in the legal review before exchange.
              </p>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">Hidden acquisition costs.</strong>{' '}
                Beyond the price sit transaction tax and any surcharges, counsel and survey costs at
                prime-service levels, and the recurring costs of staffed buildings and managed
                estates. Discretion has a cost line as well. A prime budget is assembled from written
                figures, and its assumptions are stated openly — the same discipline applied to any
                other asset, at prices where it matters most.
              </p>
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
