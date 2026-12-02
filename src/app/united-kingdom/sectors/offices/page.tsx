import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';
import { client } from '@/sanity/lib/client';
import { urlFor } from '@/sanity/lib/image';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/sectors/offices';
const PAGE_NAME = 'Office Property in the United Kingdom';

export const metadata: Metadata = {
  title: 'Office Property in the United Kingdom | Murivest',
  description: 'Office property in the United Kingdom — buildings, occupiers, lease income, market drivers, investment considerations, risks and available offices in major cities.',
  alternates: { canonical: `${SITE_URL}${PAGE_PATH}` },
  openGraph: {
    title: 'Office Property in the United Kingdom | Murivest',
    description: 'Office property in the United Kingdom — buildings, occupiers, lease income, market drivers, investment considerations, risks and available offices in major cities.',
    url: `${SITE_URL}${PAGE_PATH}`,
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Office Property in the United Kingdom | Murivest',
    description: 'Office property in the United Kingdom — buildings, occupiers, lease income, market drivers, investment considerations, risks and available offices in major cities.',
  },
};

export const revalidate = 300;

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', name: 'Murivest Group Ltd', url: SITE_URL, slogan: 'Principal Intelligence in Institutional Real Estate' },
    { '@type': 'WebPage', name: PAGE_NAME, url: `${SITE_URL}${PAGE_PATH}` },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'United Kingdom', item: `${SITE_URL}/united-kingdom` },
      { '@type': 'ListItem', position: 3, name: 'Sectors', item: `${SITE_URL}/united-kingdom/sectors` },
      { '@type': 'ListItem', position: 4, name: PAGE_NAME, item: `${SITE_URL}${PAGE_PATH}` },
    ] },
  ],
};

const SECTOR_QUERY = `*[_type == "ukProperty" && country == "united-kingdom" && status == "Available" && (!(defined(publicationStatus)) || publicationStatus != "archived") && (type == $t || assetType == $a)] [0...6] { title, slug, subtitle, location, city, region, type, assetType, listingType, status, price, "netYield": yield, sqft, mainImage, publicationDate }`;

type ListingSummary = {
  title: string;
  slug: { current: string };
  subtitle?: string | null;
  location?: string | null;
  city?: string | null;
  region?: string | null;
  type?: string | null;
  assetType?: string | null;
  listingType?: string | null;
  status?: string | null;
  price?: string | null;
  netYield?: string | null;
  sqft?: string | null;
  mainImage?: unknown;
  publicationDate?: string | null;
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

function EmptyNote() {
  return (
    <div className="mt-14 max-w-2xl border-l-2 border-[#8B7355] bg-white p-8 lg:p-10">
      <p className="tnr text-[13px] leading-[1.9] text-[#5A5A5A]">
        Records for this category are published from Murivest Group Ltd’s managed
        dataset as engagements and authorisations permit. Registered clients
        receive fuller access through the Investor Suite. To discuss current
        availability, contact the United Kingdom desk.
      </p>
    </div>
  );
}

function hasValidSanityImageAsset(source: unknown): source is Parameters<typeof urlFor>[0] {
  if (!source || typeof source !== 'object' || !('asset' in source)) return false;
  const asset = source.asset;
  if (!asset || typeof asset !== 'object' || !('_ref' in asset)) return false;
  const ref = asset._ref;
  return typeof ref === 'string' && /^image-[A-Za-z0-9]+-\d+x\d+-[A-Za-z0-9]+$/.test(ref);
}

function safeImageUrl(source: unknown, itemName: string): string | null {
  if (source == null) return null;
  if (!hasValidSanityImageAsset(source)) {
    console.error(`Invalid Sanity mainImage reference for UK homepage item "${itemName}".`);
    return null;
  }
  return urlFor(source).width(900).height(560).url();
}

function ListingCard({ p }: { p: ListingSummary }) {
  const img = safeImageUrl(p.mainImage, p.title);
  return (
    <Link
      href={`/united-kingdom/listings/${p.slug.current}`}
      className={`group block ${FOCUS}`}
    >
      <div className="relative mb-6 aspect-[16/10] overflow-hidden border border-[#E5E2DC] bg-[#EAE7DF]">
        {img ? (
          <img
            src={img}
            alt={p.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : null}
      </div>
      <div className="mb-3 flex items-center gap-3">
        <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#8B7355]">
          {p.status ?? p.type ?? 'Property'}
        </span>
        <span className="h-[1px] w-3 bg-[#E5E2DC]" aria-hidden="true" />
        <span className="text-[11px] text-[#5A5A5A]/70">
          {p.listingType === 'for-lease' ? 'To let' : p.listingType === 'for-sale' ? 'For sale' : p.assetType ?? 'United Kingdom'}
        </span>
      </div>
      <h3
        className={`${SEASONS} mb-3 text-[19px] leading-[1.35] text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8B7355]`}
      >
        {p.title}
      </h3>
      <p className="tnr text-[13px] leading-[1.7] text-[#5A5A5A]">
        {[p.location, p.city, p.region].filter(Boolean).join(' · ') || 'United Kingdom'}
      </p>
      <p className="tnr mt-1 text-[13px] leading-[1.7] text-[#5A5A5A]">
        {[
          p.price,
          p.netYield ? `Net yield ${p.netYield}` : null,
          p.sqft,
        ]
          .filter(Boolean)
          .join(' · ')}
      </p>
    </Link>
  );
}

/* ─── PAGE CONTENT ────────────────────────────────────────────── */
const STANDFIRST_REMAINDER =
  'This page sets out how the sector works, what it rewards and where it demands care, for occupiers and investors alike.';

const CHARACTERISTICS_RAIL = [
  {
    title: 'Specification',
    desc: 'Office buildings are read along a specification ladder rather than a simple age line — floor plates, cores, plant and amenity decide where a building stands.',
  },
  {
    title: 'Occupiers and covenant',
    desc: 'The rent is only as durable as the organisation behind it, and reading an occupier is a commercial exercise, not a property one.',
  },
  {
    title: 'Income',
    desc: 'Rent reserved on lease with costs passed through the service charge, incentives read against the headline rent, and the unexpired pattern of leases timing the re-let.',
  },
  {
    title: 'Exposures',
    desc: 'Vacancy between lettings, obsolescence, tenant default and capital expenditure are the points where office risk concentrates.',
  },
];

const INCOME_NOTES = [
  {
    k: 'Covenant',
    v: 'Covenant quality matters as much as the building: the rent is only as durable as the organisation behind it, and that reading belongs in every office acquisition.',
  },
  {
    k: 'Gross to net',
    v: 'Income quoted gross does not establish a net return once non-recoverable costs, voids and management are counted.',
  },
  {
    k: 'Unexpired term',
    v: 'The unexpired pattern of leases across a building tells an investor when the income must be re-let — the date the market will test the assumption.',
  },
];

const RELATED_ROUTES = [
  { title: 'Office investment', desc: 'The investor’s frame for office acquisitions, from covenant to exit.', href: '/united-kingdom/invest/office-investment' },
  { title: 'Offices to let', desc: 'Leasing office space — requirements, terms, incentives and service charges.', href: '/united-kingdom/rent/offices' },
  { title: 'Commercial property for sale', desc: 'The disposal side of the dataset across commercial categories.', href: '/united-kingdom/commercial-property-for-sale' },
  { title: 'London', desc: 'The capital’s districts and the office market they carry.', href: '/united-kingdom/locations/london' },
  { title: 'Research', desc: 'Sourced, dated sector commentary rather than unsourced figures.', href: '/united-kingdom/research' },
  { title: 'Contact the United Kingdom desk', desc: 'State an office requirement and receive a response built around it.', href: '/united-kingdom/contact' },
];

const INLINE_LINK =
  'text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]';

export default async function OfficesSectorPage() {
  const records = await client.fetch<ListingSummary[]>(SECTOR_QUERY, { t: 'Office', a: 'office' });
  const items = Array.isArray(records) ? records : [];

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
                href="/united-kingdom/sectors"
                className="transition-colors duration-300 hover:text-[#C9A87C]"
              >
                Sectors
              </Link>
              <span aria-hidden="true" className="h-px w-5 bg-white/25" />
              <span className="text-white/80">Offices</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Sectors — Offices</Eyebrow>
              <h1 className={H1}>Office Property in the United Kingdom</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Office property comprises buildings planned for business occupation — the
                headquarters, regional suites, studios and serviced floors let to professional,
                financial, technology and public-sector occupiers. In the United Kingdom the
                sector spans city-centre towers, campus headquarters and converted period
                buildings, and it remains the reference point for income held on commercial lease.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                  Discuss an office requirement or acquisition
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            I — THE SECTOR DEFINED (dark manifesto)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>The sector defined</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>
              What office property is, and how its buildings differ
            </h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  {STANDFIRST_REMAINDER}
                </p>

                <h3 className={`${SEASONS} mb-5 mt-12 text-xl leading-[1.3] text-[#F8F7F4] md:text-2xl`}>
                  What the sector covers
                </h3>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Offices are buildings whose primary purpose is the accommodation of
                  administrative, professional and service work. The category reaches from a
                  single-let headquarters in a regional centre, through a multi-let city building
                  with many tenants on separate floors, to campus pavilions in a business park and
                  individual floors occupied by flexible-workspace operators. Medical suites,
                  studios and training space sit within the sector where the local planning
                  definitions allow them, and those definitions vary between the jurisdictions of
                  the United Kingdom.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  What the buildings share is less their shape than their function: they house
                  organisations whose costs, headcount and client-facing ambitions are expressed
                  through space. That is why office demand tracks employment in service industries
                  more closely than it tracks any property statistic, and why an office’s story
                  begins with who works in it.
                </p>

                <h3 className={`${SEASONS} mb-5 mt-12 text-xl leading-[1.3] text-[#F8F7F4] md:text-2xl`}>
                  Asset characteristics
                </h3>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Office buildings are read along a specification ladder rather than a simple age
                  line. At the upper end sit buildings with large clear floor plates, efficient
                  cores, raised access floors, modern cooling and ventilation, presentable
                  entrance halls and amenity that supports the working day. Older secondary space —
                  often well located, frequently period stock — competes on character and price but
                  carries narrower floor plates, plant nearing renewal and higher running burdens.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  Between the two ends sit buildings in various states of modernisation, and much
                  of the sector’s work is the honest assessment of where a particular building
                  stands on that ladder. Energy performance standards, access arrangements,
                  floor-to-ceiling heights and the cost of the service charge all feed the
                  judgement. No figure on any record settles it; specification is inspected,
                  costed and compared.
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {CHARACTERISTICS_RAIL.map((pr) => (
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
            II — OCCUPIERS AND INCOME
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Occupiers and income</Eyebrow>
              <h2 className={H2}>Who occupies offices, and how the income is built</h2>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Tenant and occupier profile
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  The occupier base is the widest in the commercial property world: professional
                  services firms, financial institutions, technology companies, consultancies,
                  public-sector bodies, charities and the workspace operators who sub-let floors in
                  turn. Each states its requirement in the same currency — area, location,
                  specification, budget and timing — and each behaves differently at lease end. A
                  professional practice renews or relocates deliberately; a technology occupier
                  grows in jumps; a workspace operator holds a headlease that must itself be
                  underwritten.
                </p>
                <p>
                  Covenant quality therefore matters as much as the building. The rent is only as
                  durable as the organisation behind it, and the organisation’s own customers sit
                  one layer further back. Reading an occupier is a commercial exercise, not a
                  property one, and it belongs in every office acquisition.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Income structures
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Office income is built from rent reserved on lease, with the costs of running the
                  building passed through the service charge. Lease terms commonly run across a
                  number of years, with rent reviews at agreed intervals whose mechanics differ
                  between England, Wales, Scotland and Northern Ireland. Incentives — rent-free
                  periods, fit-out contributions, stepped arrangements — are part of the market’s
                  ordinary vocabulary, and they must be read against the headline rent rather than
                  forgotten after completion.
                </p>
                <p>
                  Two disciplines apply to every figure. Income quoted gross does not establish a
                  net return once non-recoverable costs, voids and management are counted; and the
                  unexpired pattern of leases across a building tells an investor when the income
                  must be re-let, which is the date the market will test the assumption. Neither
                  discipline is a formality — both are where office underwriting is won or lost.
                </p>
              </div>
            </div>

            <KVTable className="mt-14" rows={INCOME_NOTES} />
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            III — MARKET DRIVERS AND THE INVESTMENT CASE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Demand and money</Eyebrow>
              <h2 className={H2}>Market drivers and the investment case</h2>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Market drivers
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Office demand begins with employment. Where service-sector headcount grows, space
                  is taken; where it contracts, space returns to the market. Corporate location
                  decisions layer on top of that — the pull of transport connectivity, the depth of
                  the local labour pool, the presence of universities and the amenity a city offers
                  the people a firm wants to hire.
                </p>
                <p>
                  Workplace strategy has reshaped the market’s geometry. Patterns of working that
                  mix office and remote days concentrate demand on better buildings — those that
                  justify the commute — while weaker, secondary space must compete harder for fewer
                  requirements. Regulatory standards, notably on energy performance, raise the
                  specification bar over time and push the cost of holding older stock up rather
                  than down. None of these forces is a forecast; each is a structural direction an
                  occupier or investor can observe.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Investment considerations
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  An office acquisition is underwritten in a known order: the covenant first, then
                  the lease — its term, its breaks and its review pattern — then the incentives
                  netted against the rent, then the specification judged against what occupiers
                  currently require. Lot size matters, because larger single assets trade to a
                  narrower buyer pool than smaller multi-let buildings. Management intensity
                  matters too: a multi-let building earns its keep through service charge
                  discipline, letting velocity and maintenance.
                </p>
                <p>
                  A headquarters address does more than house a business — it signals standing to
                  clients and to the people a firm wants to hire. For an investor, the same
                  buildings offer something quieter: income held on documented leases, in the
                  country’s most documented occupier market, that can be assembled into a portfolio
                  matching a chosen balance of term and risk. Review the covenant, the unexpired
                  term and the specification before committing, and read the building’s costs as
                  carefully as its rent. The{' '}
                  <Link href="/united-kingdom/invest/office-investment" className={INLINE_LINK}>
                    office investment page
                  </Link>{' '}
                  carries the investor’s frame in more detail.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IV — RISKS, STATED OPENLY
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Risks</Eyebrow>
              <h2 className={H2}>Risks and considerations, stated openly</h2>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                The exposures to weigh
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Office risk concentrates at known points. Vacancy between lettings is the first:
                  every month without an occupier is a cost, and re-letting a floor takes
                  marketing, negotiation and fit-out time. Obsolescence is slower but larger —
                  specification, amenity and regulation move together, and a building that priced
                  well against yesterday’s requirement can be expensive against tomorrow’s. Tenant
                  default concentrates the covenant question at a date, and capital expenditure
                  follows from condition that particulars rarely capture in full.
                </p>
                <p>
                  Incentive structures deserve their own caution. A headline rent supported by a
                  long rent-free period is a weaker income than it looks until the incentive is
                  amortised into the analysis, and stepped arrangements that defer rent shift risk
                  rather than remove it. Flexible-workspace occupiers add a layer: their headleases
                  can be substantial, but the underlying demand must be judged as the operator’s
                  business, not as the investor’s. None of these risks is a reason to avoid the
                  sector; each is a reason the sector rewards diligence.
                </p>
                <p>
                  One jurisdictional point belongs on the record. Lease law and review mechanics are
                  documented differently across England, Wales, Scotland and Northern Ireland, and
                  the regime that governs a specific building is a matter for the jurisdiction in
                  which it sits. That regime is confirmed during transaction work rather than
                  assumed from a page.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            V — LOCATION RELEVANCE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Location relevance</Eyebrow>
              <h2 className={H2}>Where office demand concentrates</h2>
              <p className={`${BODY} mt-6`}>
                Office demand concentrates where service employment concentrates. London remains the
                deepest market in the country, and the{' '}
                <Link href="/united-kingdom/locations/london" className={INLINE_LINK}>
                  London page
                </Link>{' '}
                with its district guides sets out how the capital divides. Beyond the capital, the
                regional centres each support an office market of their own, shaped by their
                industry mix and their transport.
              </p>
            </div>

            <div className={`${BODY} mt-14 max-w-2xl space-y-6`}>
              <p>
                The desk’s published coverage includes{' '}
                <Link href="/united-kingdom/locations/manchester" className={INLINE_LINK}>
                  Manchester
                </Link>
                ,{' '}
                <Link href="/united-kingdom/locations/birmingham" className={INLINE_LINK}>
                  Birmingham
                </Link>
                ,{' '}
                <Link href="/united-kingdom/locations/leeds" className={INLINE_LINK}>
                  Leeds
                </Link>{' '}
                and{' '}
                <Link href="/united-kingdom/locations/edinburgh" className={INLINE_LINK}>
                  Edinburgh
                </Link>
                , each with the same structure: the city’s economy, its districts and the property
                dataset recorded for it. The{' '}
                <Link href="/united-kingdom/locations" className={INLINE_LINK}>
                  locations hub
                </Link>{' '}
                indexes the full list. City choice is usually the first decision in an office
                strategy, and it deserves the same evidence as the building itself.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VI — CURRENT AVAILABILITY (dataset grid)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Current availability</Eyebrow>
              <h2 className={H2}>Available office properties in the dataset</h2>
              <p className={`${BODY} mt-6`}>
                The grid below draws on Murivest Group Ltd’s managed dataset, filtered to office
                records whose status is recorded as available. It is a schedule of instructions
                rather than a survey of the market: buildings appear as they are mandated, and
                records are amended or withdrawn as engagements progress. Particulars are shown as
                supplied and are confirmed during due diligence.
              </p>
            </div>

            <div className={`${BODY} mt-14 max-w-2xl space-y-6`}>
              <p>
                For the wider commercial set, the{' '}
                <Link href="/united-kingdom/listings/commercial-property" className={INLINE_LINK}>
                  commercial property listings
                </Link>{' '}
                carry the full category, and office premises to lease are described on the{' '}
                <Link href="/united-kingdom/rent/offices" className={INLINE_LINK}>
                  offices to let
                </Link>{' '}
                page. Where a requirement is specific — floor plates, districts, timing — stating
                it through the desk is usually faster than browsing.
              </p>
            </div>

            {items.length > 0 ? (
              <div className="mt-14 grid gap-8 border-t border-[#E5E2DC] pt-14 md:grid-cols-3 lg:gap-10">
                {items.map((p) => (
                  <ListingCard key={p.slug.current} p={p} />
                ))}
              </div>
            ) : null}

            <EmptyNote />
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VII — MARKET INTELLIGENCE, AND MURIVEST’S ROLE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Intelligence and role</Eyebrow>
              <h2 className={H2}>Market intelligence, and Murivest’s role in the sector</h2>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Relevant market intelligence
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  This page is deliberately qualitative: it carries no market statistics, because
                  numbers without their sourcing and their date mislead more than they inform. The
                  desk’s sector commentary is published instead on the{' '}
                  <Link href="/united-kingdom/research" className={INLINE_LINK}>
                    research pages
                  </Link>
                  , where each item carries its own references, and the structural view of the year
                  sits on the{' '}
                  <Link href="/united-kingdom/market-outlook" className={INLINE_LINK}>
                    market outlook
                  </Link>{' '}
                  page. Readers who need figures should read them there, with their sources
                  attached, rather than infer them here.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Murivest and the office sector
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Murivest Group Ltd acts in the office sector by mandate: representing
                  acquisitions and disposals for investors, and search and negotiation for
                  occupiers. Engagements are accepted individually, verified through KYC and AML
                  checks, and worked by the United Kingdom desk from requirement to completion. The
                  firm does not pool capital and does not offer unlicensed financial products; its
                  work is representation, research and transaction management.
                </p>
                <p>
                  For an investor weighing an office acquisition, or an occupier weighing a
                  relocation, the first step is a stated requirement and a conversation. The{' '}
                  <Link
                    href="/united-kingdom/commercial-property-for-sale"
                    className={INLINE_LINK}
                  >
                    commercial property for sale
                  </Link>{' '}
                  pages show the disposal side of the dataset, and the desk remains the route to
                  availability that is instructed but not yet published.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            PULLQUOTE — the sector’s discipline
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-20 lg:py-28`}>
            <figure className="max-w-4xl">
              <blockquote>
                <p
                  className={`${SEASONS} text-2xl italic leading-[1.35] text-[#F8F7F4] md:text-3xl lg:text-[2.5rem]`}
                >
                  “Office income is only as durable as the covenant behind it — and only as
                  valuable as the specification beneath it.”
                </p>
              </blockquote>
              <figcaption className="mt-6 text-[10px] font-medium uppercase tracking-[0.3em] text-[#C9A87C]">
                Murivest Group Ltd — United Kingdom desk
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            RELATED PAGES — numbered routes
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
                  key={r.title}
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
