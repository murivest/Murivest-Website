import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/buy';
const PAGE_NAME = 'Buy property in the United Kingdom';

export const metadata: Metadata = {
  title: 'Buy Property in the United Kingdom | Murivest',
  description: 'Acquisition services for residential, commercial, investment and development property across the United Kingdom, from qualified mandate to completion.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/buy' },
  openGraph: {
    title: 'Buy Property in the United Kingdom | Murivest',
    description: 'Acquisition services for residential, commercial, investment and development property across the United Kingdom, from qualified mandate to completion.',
    url: 'https://murivest.com/united-kingdom/buy',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Buy Property in the United Kingdom | Murivest',
    description: 'Acquisition services for residential, commercial, investment and development property across the United Kingdom, from qualified mandate to completion.',
  },
};

const FAQS = [
  {
    q: 'What does buying property through Murivest involve?',
    a: 'Every engagement begins with a qualified mandate: a documented requirement, a verified buyer and agreed search criteria. From there Murivest Group Ltd screens listed and off-market stock, arranges viewings, analyses each shortlisted asset and negotiates on the client\u2019s behalf, coordinating with the client\u2019s own solicitor and advisers through to exchange and completion.',
  },
  {
    q: 'Do I need a mandate to buy a home, or only for commercial assets?',
    a: 'Murivest works by mandate across all four acquisition categories — residential, commercial, investment and development land. A residential homebuyer and an institutional investor follow the same discipline: a defined brief, KYC and AML verification, and a structured search before any offer is made.',
  },
  {
    q: 'What costs should I budget for beyond the purchase price?',
    a: 'Beyond the price itself, a buyer should expect transaction tax, legal fees, survey and valuation costs, lender arrangement charges where financing is used, and, for leasehold property, service charges and ground rent on an ongoing basis. Moving costs and buildings insurance complete a realistic budget. Specific figures belong to your solicitor, your adviser and the official tax calculators.',
  },
  {
    q: 'Which transaction tax applies to my purchase?',
    a: 'It depends on where in the United Kingdom the property sits. England and Northern Ireland apply Stamp Duty Land Tax (SDLT); Scotland applies Land and Buildings Transaction Tax (LBTT); Wales applies Land Transaction Tax (LTT). (source: GOV.UK) The rates and thresholds differ between the regimes and change over time, so confirm the position for your purchase on the official government calculator for the relevant jurisdiction.',
  },
];

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', name: 'Murivest Group Ltd', url: SITE_URL, slogan: 'Principal Intelligence in Institutional Real Estate' },
    { '@type': 'WebPage', name: PAGE_NAME, url: `${SITE_URL}${PAGE_PATH}` },
    { '@type': 'CollectionPage', name: PAGE_NAME, url: `${SITE_URL}${PAGE_PATH}`, description: 'Acquisition categories, guidance and considerations for buying property in the United Kingdom through Murivest Group Ltd.' },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'United Kingdom', item: `${SITE_URL}/united-kingdom` },
      { '@type': 'ListItem', position: 3, name: 'Buy', item: `${SITE_URL}${PAGE_PATH}` },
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

const AVAILABILITY_ROUTES = [
  { title: 'Residential listings', desc: 'Houses and apartments currently marketed for owner-occupation.', href: '/united-kingdom/listings/residential-property' },
  { title: 'Commercial listings', desc: 'Office, retail, industrial and mixed-use assets available now.', href: '/united-kingdom/listings/commercial-property' },
  { title: 'Investment properties', desc: 'Income-producing assets with tenancy and covenant detail.', href: '/united-kingdom/listings/investment-properties' },
  { title: 'Apartments for sale', desc: 'Apartment availability across the United Kingdom, location by location.', href: '/united-kingdom/apartments-for-sale' },
  { title: 'Developments', desc: 'New-build schemes with construction status published where verified.', href: '/united-kingdom/developments' },
];

const RELATED_ROUTES = [
  { title: 'Commercial property', desc: 'Offices, retail, industrial and mixed-use assets sourced under buyer mandates.', href: '/united-kingdom/buy/commercial-property' },
  { title: 'Residential property', desc: 'Homes for owner-occupation, with guidance on process, tenure and location.', href: '/united-kingdom/buy/residential-property' },
  { title: 'Apartments', desc: 'Studio to penthouse apartments, with tenure and service charge guidance.', href: '/united-kingdom/buy/apartments' },
  { title: 'New-build apartments', desc: 'Development information, construction status and the risks of buying off plan.', href: '/united-kingdom/buy/new-build-apartments' },
  { title: 'First-time buyers', desc: 'Deposits, affordability, transaction tax and a first-purchase cost calculator.', href: '/united-kingdom/buy/first-time-buyers' },
  { title: 'Luxury property', desc: 'Prime residential acquisition with discretion for private buyers.', href: '/united-kingdom/buy/luxury-property' },
  { title: 'Buy-to-let', desc: 'Residential investment: estimated income, yields, regulation and taxation.', href: '/united-kingdom/buy/buy-to-let' },
  { title: 'Investment property', desc: 'Income-producing assets: covenant, lease structures and exit planning.', href: '/united-kingdom/buy/investment-property' },
  { title: 'Development land', desc: 'Sites and assemblies: planning status, title, access and infrastructure.', href: '/united-kingdom/buy/development-land' },
  { title: 'Buying process guide', desc: 'The stages of a UK property purchase from offer to completion.', href: '/united-kingdom/property-guides/buying-process' },
  { title: 'Leasehold vs freehold guide', desc: 'How tenure differs across the UK and what each form obliges an owner to do.', href: '/united-kingdom/property-guides/leasehold-vs-freehold' },
  { title: 'Hidden property costs guide', desc: 'The costs that sit beyond the purchase price, from tax to service charges.', href: '/united-kingdom/property-guides/hidden-property-costs' },
];

/* ─── MAIN PAGE ───────────────────────────────────────────────── */

export default function BuyPage() {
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
              <span className="text-white/80">Buy</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>Acquisition</Eyebrow>
              <h1 className={H1}>Buy property in the United Kingdom</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Buying property in the United Kingdom through Murivest Group Ltd begins with a
                qualified mandate: a documented requirement, a verified buyer and a structured
                search against defined criteria. Around that mandate, this section covers four
                acquisition categories — residential, commercial, investment and development land
                — across England, Wales, Scotland and Northern Ireland.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            MANIFESTO — how the search works from mandate criteria
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Discovery</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>How the search works from mandate criteria</h2>
            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  A mandate converts a vague intention into a workable brief. It records the
                  location or locations in scope, the budget envelope, the use or configuration
                  required, the timing, and the intended holding period. Where financing is
                  involved, the mandate also records the funding structure, because what a lender
                  will advance shapes what can realistically be pursued.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Discovery then proceeds on three fronts. Listed stock on the Murivest pages is
                  screened against the criteria. Off-market introductions — owners who would not
                  place an asset on the open market — are pursued where the brief justifies
                  discretion. Research screens use published market intelligence to test whether
                  the chosen locations and sectors can actually support the requirement, before
                  viewings consume the client’s time.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  Behind most mandates sits an aspiration that deserves to be named. Some buyers
                  are converting years of work into financial independence; others are securing a
                  family home that anchors the next two decades; others are placing capital
                  internationally for the first time. Writing that aspiration into the mandate
                  keeps the search honest — an asset is measured against the life it is meant to
                  support, not merely against the photographs in a brochure.
                </p>
                <div className="mt-10 flex flex-wrap gap-4">
                  <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                    Discuss an acquisition
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {[
                    {
                      title: 'Mandate-first',
                      desc: 'A documented requirement, a verified buyer and a structured search against defined criteria.',
                    },
                    {
                      title: 'KYC and AML verification',
                      desc: 'A residential homebuyer and an institutional investor follow the same discipline: a defined brief, KYC and AML verification, and a structured search before any offer is made.',
                    },
                    {
                      title: 'Advisory-only',
                      desc: 'Murivest does not provide tax or legal advice and does not purport to.',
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
            I — THE FOUR ACQUISITION CATEGORIES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Categories</Eyebrow>
              <h2 className={H2}>The four acquisition categories</h2>
              <p className={`${BODY} mt-6`}>
                Property is bought for four distinct purposes in the United Kingdom, and each
                purpose changes how an asset should be found, analysed and negotiated. Murivest
                separates these categories deliberately, because a mandate written for one is
                rarely suitable for another. The four categories below link to dedicated pages.
              </p>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Residential property
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Residential acquisition covers homes for owner-occupation, from apartments and
                  terraced houses to detached family homes. The search is driven by location,
                  transport, neighbourhood economics and the practical costs of running a home.
                  Tenure, service charges and condition deserve as much scrutiny as the headline
                  price. The dedicated{' '}
                  <Link href="/united-kingdom/buy/residential-property" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    residential property
                  </Link>{' '}
                  page sets out the process from offer to completion.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Commercial property
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Commercial acquisition covers offices, retail, industrial, logistics,
                  warehousing, hospitality and mixed-use assets, whether bought for occupation or
                  for income. The analysis is covenant-led: tenant strength, lease terms and
                  occupancy carry more weight than specification alone. Asset types and the nine
                  considerations that shape a commercial purchase are set out on the{' '}
                  <Link href="/united-kingdom/buy/commercial-property" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    commercial property
                  </Link>{' '}
                  page.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Investment property
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Investment acquisition covers income-producing assets held for return rather
                  than occupation — tenanted residential blocks, multi-let commercial buildings
                  and single-let assets on long leases. Income durability, covenant quality and
                  lease structure define value here, and the order of analysis matters: income
                  first, building second, price last. The{' '}
                  <Link href="/united-kingdom/buy/investment-property" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    investment property
                  </Link>{' '}
                  page describes that analysis.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Development land
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Development acquisition covers sites with or without consent, from small urban
                  plots to strategic land assemblies. Value rests on planning probability, title,
                  access and infrastructure rather than on any building standing on the land. The{' '}
                  <Link href="/united-kingdom/buy/development-land" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    development land
                  </Link>{' '}
                  page describes how those factors are assessed.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            II — ACQUISITION GUIDANCE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Guidance</Eyebrow>
              <h2 className={H2}>Acquisition guidance: structuring and due diligence</h2>
              <p className={`${BODY} mt-6`}>
                Structuring concerns how an asset is held — personally, through a company, or
                through another vehicle — and that choice affects transaction tax, income tax,
                liability and eventual disposal. Murivest does not provide tax or legal advice and
                does not purport to. What the firm does is present the consequences of each
                structure for the transaction itself, so that the client’s own solicitor and tax
                adviser can decide with full information.
              </p>
              <p className={`${BODY} mt-6`}>
                Due diligence follows the asset type. Residential purchases lean on title, survey,
                lease review and local searches. Commercial purchases add lease schedules, tenant
                covenant analysis, occupancy records and capital expenditure assessment. Land adds
                planning history, ground conditions, access rights and utilities capacity. In
                every case the principle is identical: the evidence is gathered before the offer
                becomes binding, not after.
              </p>
              <p className={`${BODY} mt-6`}>
                Coordination is the discipline that holds the process together. Murivest acts as a
                single point of accountability between the client, the client’s counsel, the
                selling side and any lenders, keeping timetables, information flow and negotiation
                position consistent. The client’s own lawyer remains the legal decision-maker
                throughout — representation organises the process; it does not replace independent
                counsel.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            III — PURCHASING CONSIDERATIONS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Considerations</Eyebrow>
              <h2 className={H2}>Purchasing considerations: tenure, charges and tax</h2>
              <p className={`${BODY} mt-6`}>
                Tenure determines what a buyer actually owns. Three forms cover most UK property,
                and they are not interchangeable:
              </p>
            </div>

            <KVTable
              className="mt-14"
              rows={[
                { k: 'Freehold', v: 'Outright ownership of the property and the land it stands on, without a term. The owner is responsible for the building’s upkeep and answers to no landlord.' },
                { k: 'Leasehold', v: 'The right to occupy and use a property for a fixed term under a lease, usually with service charges and, in some cases, ground rent. The lease’s remaining term and its clauses materially affect value.' },
                { k: 'Commonhold', v: 'A freehold structure for multi-occupied buildings in which each unit owner holds their unit outright and manages the common parts collectively. Availability and practice differ by jurisdiction.' },
              ]}
            />

            <div className={`${BODY} mt-14 max-w-2xl space-y-6`}>
              <p>
                Service charges are the recurring cost attached to leasehold tenure — the sums
                payable for the maintenance, insurance and management of a building’s common
                parts. They vary widely between buildings, and a buyer should read the accounts
                and the reserve fund position before committing, not after.
              </p>
              <p>
                Transaction tax is named differently in different parts of the United Kingdom, and
                this distinction matters at every price point. England and Northern Ireland apply
                Stamp Duty Land Tax (SDLT); Scotland applies Land and Buildings Transaction Tax
                (LBTT); Wales applies Land Transaction Tax (LTT). (source: GOV.UK) Murivest does
                not restate rates or thresholds here, because they change: use the official
                government calculator for the jurisdiction in which you are buying.
              </p>
              <p>
                Surveys and condition complete the picture. A purchase contract, once exchanged,
                ordinarily leaves condition risk with the buyer, so the survey is the last
                inexpensive opportunity to understand what is being acquired. The appropriate
                depth of survey depends on age, construction and proposed works.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IV — MARKET INTELLIGENCE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Intelligence</Eyebrow>
              <h2 className={H2}>Market intelligence behind the search</h2>
              <p className={`${BODY} mt-6`}>
                An acquisition decided on impulse is an acquisition decided on someone else’s
                narrative. Murivest prefers the reverse: published research first, viewings
                second. The firm’s{' '}
                <Link href="/united-kingdom/research" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                  Research
                </Link>{' '}
                pages carry sourced, dated analysis of the sectors and locations relevant to a
                mandate, and the{' '}
                <Link href="/united-kingdom/market-outlook" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                  Market outlook
                </Link>{' '}
                pages set out how the firm reads the conditions those findings describe.
              </p>
              <p className={`${BODY} mt-6`}>
                Intelligence is used in a defined order within a mandate. It narrows the location
                list before any asset is visited; it tests whether the client’s assumptions about
                demand, competition or future exit are supported; and it provides the reference
                against which each shortlisted asset is judged. What intelligence does not do is
                supply forecasts presented as certainties — conditions change, and every view is
                dated and sourced so the client can see on what basis it rests.
              </p>
              <p className={`${BODY} mt-6`}>
                Buyers are encouraged to read the research relevant to their mandate themselves. A
                client who understands the evidence negotiates better, tolerates the process more
                patiently, and is less exposed to pressure at the moments when property decisions
                are usually made badly.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            SLOGAN BAND
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-20 lg:py-28`}>
            <p className={`${SEASONS} max-w-3xl text-2xl italic leading-[1.35] text-[#2C2C2C] md:text-3xl`}>
              Principal Intelligence in Institutional Real Estate.
            </p>
            <p className="mt-6 text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]">
              Murivest Group Ltd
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
                <strong className="font-semibold text-[#2C2C2C]">Overpaying.</strong> The most
                common failure in property acquisition is paying a price that only makes sense
                under optimistic assumptions — future growth, easy refinancing, trouble-free
                occupation. The discipline is to price an asset on what is verifiable today, to
                record the assumptions behind any offer, and to be willing to walk away when the
                evidence and the seller’s expectations diverge.
              </p>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">Hidden costs.</strong> Beyond the
                price sit transaction tax, legal fees, surveys, lender charges and, for leasehold
                property, service charges and ground rent that continue for as long as the asset
                is held. Capital expenditure discovered after exchange belongs to the buyer. A
                budget built only around the deposit is not a budget.
              </p>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">Leasehold obligations.</strong> A
                lease is a contract with duties attached: charges to pay, consents to obtain,
                covenants to observe. Its remaining term, its review clauses and the financial
                position of the freeholder all deserve legal review. Leasehold law also differs
                across the United Kingdom’s jurisdictions, so the review must be made in the law
                that governs the specific lease.
              </p>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">Process delay.</strong>{' '}
                Conveyancing, searches, financing and chains take time, and timetables slip. Delay
                has costs of its own — rate offers expire, sellers lose patience, and the
                assumptions behind an offer age. Building realistic time into a mandate, and
                sequencing financing early, is the practical answer.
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
                Current inventory is published on the listings pages rather than summarised here,
                so that every property a buyer sees carries its own verified record — status,
                tenure, price where supplied and supporting detail. Use the links below to view
                what is live today in each category, and revisit as stock changes.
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
            VII — FAQ (details/summary)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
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
            VIII — RELATED PAGES — buying routes
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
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
