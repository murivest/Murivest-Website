import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/buy/apartments';
const PAGE_NAME = 'Apartments for sale in the United Kingdom';

export const metadata: Metadata = {
  title: 'Apartments for Sale in the UK | UK Apartment Investment | Murivest',
  description: 'Apartments for sale across the United Kingdom, from studio and one-bedroom units to penthouses, with guidance on tenure, service charges, yields and process for UK apartment investment.',
  keywords: [
    'apartments for sale UK',
    'UK apartment investment',
    'buy-to-let apartment UK',
    'UK apartment yields',
    'London apartment investment',
    'leasehold apartment UK',
    'new-build apartments UK',
    'apartment service charges UK',
  ],
  alternates: { canonical: 'https://murivest.com/united-kingdom/buy/apartments' },
  openGraph: {
    title: 'Apartments for Sale in the UK | Murivest',
    description: 'Apartments for sale across the United Kingdom, from studio and one-bedroom units to penthouses, with guidance on tenure, service charges and process.',
    url: 'https://murivest.com/united-kingdom/buy/apartments',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Apartments for Sale in the UK | Murivest',
    description: 'Apartments for sale across the United Kingdom, from studio and one-bedroom units to penthouses, with guidance on tenure, service charges and process.',
  },
};

const FAQS = [
  {
    q: 'What tenure do most apartments hold?',
    a: 'Most apartments in the United Kingdom are held leasehold, because the building\u2019s structure and common parts are shared between owners. Commonhold exists for some multi-occupied buildings, and tenure practice differs across England, Wales, Scotland and Northern Ireland. The lease itself — its term, charges and consent regime — should be reviewed by a solicitor before any commitment is made.',
  },
  {
    q: 'How are service charges calculated?',
    a: 'The lease obliges the leaseholder to contribute to the cost of maintaining, insuring and managing the building\u2019s common parts, usually in proportion to unit size. Charges are set through a budget prepared by the landlord or management company, and actual costs are reconciled against it. Reading recent accounts, the reserve fund position and the lease\u2019s charging clauses is the buyer\u2019s protection against surprises.',
  },
  {
    q: 'Is a new-build apartment worth the premium?',
    a: 'New-build stock offers modern specification, building warranties and several years of low maintenance, and it often carries a premium over equivalent older stock nearby. Whether that premium is justified depends on the building\u2019s management, the service charge trajectory and how the specification will compare at resale. Compare like with like, including the older stock\u2019s likely works, rather than taking the premium on trust.',
  },
  {
    q: 'Where can I see current availability and prices?',
    a: 'Apartment availability is published on the listings pages, with pricing shown per record where it has been supplied. This guidance page deliberately carries no inventory or pricing of its own, so nothing here drifts out of date. Use the links in the available properties section below to view live stock by location.',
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

const CATEGORIES = [
  {
    title: 'Studios',
    body: 'A studio combines living and sleeping space in a single room, with separate bathroom and usually a kitchenette. It suits buyers optimising for location and budget, and its resale market is concentrated in renters and single occupants.',
  },
  {
    title: 'One-bedroom apartments',
    body: 'A separate bedroom makes a one-bedroom apartment the most broadly tradable small format. Demand is steady in city centres and transport-served districts, and the format holds its market better than a studio when resold.',
  },
  {
    title: 'Two-bedroom apartments',
    body: 'Two bedrooms serve couples, sharers and small families, and they anchor the deepest segment of the apartment market. A second bedroom also buys flexibility — a study, a guest room or an additional occupier — which is why the format is the default recommendation for undecided buyers.',
  },
  {
    title: 'Larger apartments',
    body: 'Three bedrooms and above move apartments into family territory, competing directly with houses on space but usually on a lower-maintenance basis. Stock is thinner, buildings are fewer, and the analysis leans more heavily on school access and internal layout.',
  },
  {
    title: 'Duplex and loft apartments',
    body: 'Duplexes span two floors and lofts occupy converted roof space, trading on volume, character and often stairs inside the unit. Converted stock rewards closer condition scrutiny, since alterations may have been made under different standards than purpose-built construction.',
  },
  {
    title: 'Penthouses',
    body: 'Penthouses occupy the top of a building and its market: large floorplates, private outdoor space and exclusivity of position. Their buyer pool is narrow by definition, so liquidity and service charge weight deserve particular attention at purchase.',
  },
];

const PROCESS = [
  {
    title: 'Reservation',
    body: 'Where an apartment is sold from plan or from a development, a reservation secures a specific unit for a defined period whilst documentation is prepared. The reservation terms — what is payable and what it protects — are recorded in writing before any money moves.',
  },
  {
    title: 'Deposit',
    body: 'The deposit is agreed in the contract and is ordinarily payable at exchange in an established-property transaction. Its amount and the conditions attached to its return are matters for the contract, reviewed by the buyer’s solicitor.',
  },
  {
    title: 'Exchange',
    body: 'At exchange the transaction becomes binding: the lease pack has been reviewed, searches are complete and a completion date is fixed. From this point the buyer ordinarily carries the property’s risk.',
  },
  {
    title: 'Completion',
    body: 'The balance is paid, keys are released and possession passes. Registration of the lease follows, and the service charge and management arrangements begin running in the buyer’s name.',
  },
];

const AVAILABILITY_ROUTES = [
  { title: 'Apartments for sale', desc: 'Current apartment availability across the United Kingdom.', href: '/united-kingdom/apartments-for-sale' },
  { title: 'Apartments for sale in London', desc: 'London apartment stock, district by district.', href: '/united-kingdom/apartments-for-sale/london' },
  { title: 'Developments', desc: 'New-build schemes with verified construction and tenure detail.', href: '/united-kingdom/developments' },
];

const RELATED_ROUTES = [
  { title: 'Apartments for sale in London', desc: 'Live London availability across the capital’s districts.', href: '/united-kingdom/apartments-for-sale/london' },
  { title: 'Locations', desc: 'City and district analysis to test an apartment location properly.', href: '/united-kingdom/locations' },
  { title: 'Developments', desc: 'Development pages with construction status published where verified.', href: '/united-kingdom/developments' },
  { title: 'New-build apartments', desc: 'Reservation schedules, tenure and the risks of buying off plan.', href: '/united-kingdom/buy/new-build-apartments' },
  { title: 'Leasehold vs freehold guide', desc: 'What each tenure form means for an apartment owner in practice.', href: '/united-kingdom/property-guides/leasehold-vs-freehold' },
  { title: 'UK apartment investment guide 2027', desc: 'Yields, service charges, lease length and city selection for UK apartment investors.', href: '/united-kingdom/research/uk-apartment-investment-guide-2027' },
];

/* ─── MAIN PAGE ───────────────────────────────────────────────── */

export default function ApartmentsPage() {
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
              <span className="text-white/80">Apartments</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>Buy — apartments</Eyebrow>
              <h1 className={H1}>Apartments for sale in the United Kingdom</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Apartments for sale in the United Kingdom range from compact studios to lateral
                penthouses, in converted period buildings and purpose-built blocks alike. This page
                explains how apartment categories, pricing, location and amenities are assessed,
                what the buying process involves, and where the recurring costs of shared-structure
                ownership sit.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            MANIFESTO — location considerations
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Location</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>Location considerations</h2>
            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Apartment buying is more location-dependent than house buying, because the unit
                  itself cannot be altered and the neighbourhood supplies what the building cannot.
                  The first test is daily practicality: the real journey time to work, the distance
                  to food shops and medical services, and whether the street remains comfortable at
                  the hours the buyer will actually walk it. The second test is the building’s
                  immediate context — what faces the windows, what sits beneath, and how the block
                  relates to the street.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Transport is decisive for resale as well as daily life. An apartment served by
                  rail or rapid transit holds a broader buyer pool than one accessible only by road,
                  and city-centre stock trades on walkability in the same way. Noise deserves
                  deliberate attention: proximity to a station helps value but brings traffic, and a
                  main-road aspect prices a discount that photographs do not show.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  The aspiration behind most apartment purchases is worth stating plainly: a life
                  with fewer maintenance obligations and more proximity — a residence where the
                  commute shortens, the weekend begins earlier and the building absorbs the upkeep a
                  house would demand. An apartment chosen for that lifestyle, in a location that
                  supports it at the hours it is actually lived, is the version of the purchase that
                  rewards the decision; the same unit in the wrong location is merely a cheaper
                  address.
                </p>
                <div className="mt-10 flex flex-wrap gap-4">
                  <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                    Enquire about apartments
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {[
                    {
                      title: 'Leasehold by default',
                      desc: 'Most apartments in the United Kingdom are held leasehold, because the building’s structure and common parts are shared between owners.',
                    },
                    {
                      title: 'Read the accounts',
                      desc: 'Reading recent accounts, the reserve fund position and the lease’s charging clauses is the buyer’s protection against surprises.',
                    },
                    {
                      title: 'Resale liquidity',
                      desc: 'Apartments trade within narrower pools than houses: the format appeals to specific households, and lenders’ attitudes to smaller units and shorter leases narrow it further.',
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
            I — APARTMENT CATEGORIES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Categories</Eyebrow>
              <h2 className={H2}>Apartment categories, from studio to penthouse</h2>
              <p className={`${BODY} mt-6`}>
                Apartment stock divides into recognisable categories, each answering a different
                household requirement and carrying a different pattern of running costs and resale
                demand.
              </p>
            </div>

            {CATEGORIES.map((c) => (
              <div key={c.title} className="mt-16 border-t border-[#E5E2DC] pt-10">
                <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                  {c.title}
                </h3>
                <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                  <p>{c.body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            II — PRICING CONSIDERATIONS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Pricing</Eyebrow>
              <h2 className={H2}>Pricing considerations</h2>
              <p className={`${BODY} mt-6`}>
                Pricing on this section is deliberately qualitative: apartment prices are published
                per record where they have been supplied, on the listings pages, and no price is
                summarised here because summaries age quickly and invite inaccuracy. What this
                section can do is explain how an apartment’s price is assembled, so that a buyer can
                judge whether an asking price is coherent.
              </p>
              <p className={`${BODY} mt-6`}>
                Location carries the largest share of any apartment’s value, followed by floor level
                and aspect — a protected view or a southern aspect is priced into the same building.
                Specification and condition explain much of the spread within one block: a
                refurbished unit and an original-condition unit are different assets sharing an
                address. Tenure weighs more heavily than buyers expect, since a short lease term or
                a heavy service charge is priced by the market even when it is invisible in the
                photographs.
              </p>
              <p className={`${BODY} mt-6`}>
                The honest comparison is like-for-like: similar buildings nearby, adjusted for
                floor, condition and remaining lease term, with the service charge and any ground
                rent included in the comparison. Where the record on the listings page supplies a
                price, it comes with the building’s tenure and charge context; where it does not,
                the enquiry route is the fastest way to obtain current figures.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            III — SIZES AND AMENITIES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Specification</Eyebrow>
              <h2 className={H2}>Sizes and amenities</h2>
              <p className={`${BODY} mt-6`}>
                Internal size is measured in square metres or square feet, and the useful comparison
                is not the headline number but the efficiency of the plan: circulation space,
                storage, the relationship of kitchen to living area and the proportion of the gross
                area that is actually usable. Two apartments of equal area can differ materially in
                what they make possible.
              </p>
              <p className={`${BODY} mt-6`}>
                Private amenities — balconies, terraces, allocated parking and storage rooms — add
                function and, at resale, differentiation within a block. Shared amenities —
                concierge provision, gyms, communal gardens, resident lounges — add to daily
                experience but are funded through the service charge, so each shared amenity is both
                a benefit and a recurring cost. The discipline is to price the amenity schedule
                alongside the charge schedule and decide which amenities the household would
                actually use.
              </p>
              <p className={`${BODY} mt-6`}>
                Building services deserve as much attention as resident amenities: lift provision in
                taller blocks, the age and maintenance record of plant, refuse and cycle storage,
                and the management company’s responsiveness. A well-run building shows itself in the
                accounts and the maintenance log long before it shows itself in the hallway, and
                those are the documents a disciplined buyer reads.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IV — THE BUYING PROCESS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Process</Eyebrow>
              <h2 className={H2}>The buying process</h2>
              <p className={`${BODY} mt-6`}>
                An apartment purchase follows the general residential process, with the addition of
                leasehold review and, for new developments, a reservation stage. The sequence below
                describes the generic flow; the development-specific version, including stage
                payments for off-plan purchases, is set out on the{' '}
                <Link href="/united-kingdom/buy/new-build-apartments" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                  new-build apartments
                </Link>{' '}
                page.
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
            PRINCIPLE BAND
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-20 lg:py-28`}>
            <p className={`${SEASONS} max-w-3xl text-2xl italic leading-[1.35] text-[#2C2C2C] md:text-3xl`}>
              The service charge is the second price of an apartment.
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
              <p className={`${BODY} mt-6`}>
                Apartment ownership concentrates its risks in the lease and the building’s
                management, which is where a buyer’s attention belongs. The four considerations
                below recur in almost every apartment purchase, in every part of the United Kingdom
                — and because leasehold practice differs across England, Wales, Scotland and
                Northern Ireland, each one is answered in the law of the jurisdiction where the
                building stands.
              </p>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">Leasehold obligations.</strong> The
                lease governs what the owner may do — alterations, subletting, keeping pets — and
                what the owner must pay and maintain. A short remaining term, restrictive consents
                or unusual clauses all reduce both usefulness and value, and every clause matters
                more the longer the apartment is held.
              </p>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">Service charges.</strong> The
                charge recurs for as long as the apartment is owned, and it can escalate when major
                works arrive or reserves are thin. Recent accounts, the reserve fund and the lease’s
                charging provisions are the evidence; a charge considered cheap today without regard
                to its trajectory is a liability mispriced.
              </p>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">New-build premium.</strong>{' '}
                Newness is priced on the day of purchase and discounted at resale, once the
                apartment is no longer new. The premium is defensible where specification, warranty
                and management justify it; it is not defensible as a matter of habit. The comparison
                against equivalent older stock, including that stock’s future works, is the honest
                test.
              </p>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">Resale liquidity.</strong>{' '}
                Apartments trade within narrower pools than houses: the format appeals to specific
                households, and lenders’ attitudes to smaller units and shorter leases narrow it
                further. Liquidity is a property of location, format and tenure combined, and it
                deserves to be considered at purchase rather than discovered at sale.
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
                Live apartment availability is published on the listings pages, location by
                location, with pricing shown per record where supplied. Nothing is summarised on
                this page, because an availability list that is not refreshed is a misleading one.
                Use the links below to view current stock, and enquire where a building of interest
                is not shown.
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
            VIII — RELATED PAGES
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
