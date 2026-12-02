/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — UNITED KINGDOM LOCATIONS HUB (private-office grade)

   Restyled 1:1 with the delivered United Kingdom hub reference: dark page hero,
   dark manifesto with key-characteristics rail, hairline prose sections,
   gap-px CellCard city grid, London-districts inline-link paragraph, numbered
   related index and the closing desk block. All original content and JSON-LD
   preserved verbatim.

   Fonts:   The Seasons (headings) — self-hosted via @font-face with a serif
            fallback stack.
            Times New Roman (all body copy) — system font.
            Jost 300/400 (breadcrumb, labels, buttons).
   Palette: hero #17251D · ivory #F8F7F4 · border #E5E2DC · ink #2C2C2C ·
            muted #5A5A5A · bronze #8B7355 · gold #C9A87C · deep green #0B3D2E.
─────────────────────────────────────────────────────────────────────────────── */

import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/locations';
const PAGE_NAME = 'Property Locations Across the United Kingdom';

export const metadata: Metadata = {
  title: 'UK Property Locations | Murivest United Kingdom',
  description: 'A directory of United Kingdom property locations published by Murivest Group Ltd, covering city markets, commercial centres, regions and residential coverage.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/locations' },
  openGraph: {
    title: 'UK Property Locations | Murivest United Kingdom',
    description: 'A directory of United Kingdom property locations published by Murivest Group Ltd, covering city markets, commercial centres, regions and residential coverage.',
    url: 'https://murivest.com/united-kingdom/locations',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'UK Property Locations | Murivest United Kingdom',
    description: 'A directory of United Kingdom property locations published by Murivest Group Ltd, covering city markets, commercial centres, regions and residential coverage.',
  },
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', name: 'Murivest Group Ltd', url: SITE_URL, slogan: 'Principal Intelligence in Institutional Real Estate' },
    { '@type': 'WebPage', name: PAGE_NAME, url: `${SITE_URL}${PAGE_PATH}` },
    { '@type': 'CollectionPage', name: PAGE_NAME, url: `${SITE_URL}${PAGE_PATH}` },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'United Kingdom', item: `${SITE_URL}/united-kingdom` },
      { '@type': 'ListItem', position: 3, name: PAGE_NAME, item: `${SITE_URL}${PAGE_PATH}` },
    ] },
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

function CellCard({
  tag,
  title,
  desc,
  href,
}: {
  tag: string;
  title: string;
  desc: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className={`group block bg-white p-8 transition-colors duration-500 hover:bg-[#F8F7F4] lg:p-10 ${FOCUS}`}
    >
      <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]">
        {tag}
      </p>
      <h3
        className={`${SEASONS} mt-4 mb-4 text-[1.15rem] leading-[1.3] text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8B7355]`}
      >
        {title}
      </h3>
      <p className="tnr mb-6 text-[13px] leading-[1.8] text-[#5A5A5A]">{desc}</p>
      <span className="group/link inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.2em] text-[#8B7355]/80 transition-colors duration-300 hover:text-[#8B7355]">
        <span>Read More</span>
        <span className="h-[1px] w-4 bg-current transition-all duration-300 group-hover/link:w-8" />
      </span>
    </Link>
  );
}

const CITIES = [
  { tag: 'Capital', city: 'London', slug: 'london', desc: 'The capital market, spanning the City, the West End, Docklands and the growth districts of east London.' },
  { tag: 'City', city: 'Manchester', slug: 'manchester', desc: 'City-centre offices and residential development serving the commercial economy of the north west.' },
  { tag: 'City', city: 'Birmingham', slug: 'birmingham', desc: 'The commercial centre of the Midlands, with a concentrated office core and an extensive regeneration programme.' },
  { tag: 'City', city: 'Leeds', slug: 'leeds', desc: 'The principal commercial market of Yorkshire, serving financial, legal and digital occupiers.' },
  { tag: 'City', city: 'Bristol', slug: 'bristol', desc: 'A south-west commercial centre with creative, technology and engineering employers and a broad residential market.' },
  { tag: 'City', city: 'Liverpool', slug: 'liverpool', desc: 'A maritime commercial city with a waterfront business district and an extensive residential stock.' },
  { tag: 'Capital', city: 'Edinburgh', slug: 'edinburgh', desc: 'The capital of Scotland, whose property law and transaction taxes differ and are addressed on their own terms.' },
  { tag: 'City', city: 'Glasgow', slug: 'glasgow', desc: 'The largest city in Scotland, with a commercial core, an established rental market and a distinct legal framework.' },
];

const RELATED = [
  { title: 'Listings', desc: 'The live record of properties and developments currently published across the locations.', href: '/united-kingdom/listings' },
  { title: 'Sectors', desc: 'Asset-class detail — offices, retail, industrial and logistics, hospitality and residential.', href: '/united-kingdom/sectors' },
  { title: 'Investment opportunities', desc: 'How investment engagements are structured, qualified and taken forward under mandate.', href: '/united-kingdom/invest' },
  { title: 'Research', desc: 'Published market reports, sector studies and economic commentary with sources dated.', href: '/united-kingdom/research' },
  { title: 'Buy', desc: 'Acquisition paths for commercial and residential buyers, by audience and asset.', href: '/united-kingdom/buy' },
  { title: 'Rent', desc: 'Commercial leasing for occupiers and residential letting for private tenants.', href: '/united-kingdom/rent' },
];

export default function LocationsHubPage() {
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
              <span className="text-white/80">Locations</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Locations</Eyebrow>
              <h1 className={H1}>Property Locations Across the United Kingdom</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                A property locations directory is an organised map of the markets in which a
                firm publishes, works and can answer for. This directory sets out the United
                Kingdom locations covered by Murivest Group Ltd — the principal cities, the
                commercial centres within them and the residential markets that surround them —
                and routes each reader to the page, listing set or enquiry route that matches
                the requirement in view. It is the starting point for any search in this
                section of the site.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                  Enquire about a location
                </Link>
                <Link href="/united-kingdom/listings" className={BTN_GHOST_DARK}>
                  Browse listings
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            MANIFESTO — how the directory is organised
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Directory</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>
              How the United Kingdom market directory is organised
            </h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  The directory is organised in three layers. The first layer is the city: a published page for each market in which Murivest Group Ltd works, setting out the economy, the commercial and residential markets and the considerations that shape an acquisition or a letting there. The second layer is the district: the neighbourhoods and business districts within a city, of which London carries the deepest coverage because its districts differ from one another in character, occupier base and price discipline. The third layer is the listing: the individual properties and developments published from the managed dataset, each of which sits within a city and, where stated, a district.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Reading in that order saves work. A reader who understands the market first arrives at individual properties with the context needed to judge them — what the district offers, what the transport allows, what the occupier base supports. A reader who starts with a single listing can work upward through the same pages, because every listing route connects back to its city and district.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  The directory is maintained rather than archived. City pages are revised as the markets they describe change in structure, and the listings they link to are the live record of what is currently published. Where a location is not yet listed below, the enquiry route remains open — a requirement can be registered and worked against the market even before a page exists to describe it.
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {[
                    {
                      title: 'The city',
                      desc: 'A published page for each market in which Murivest Group Ltd works, setting out the economy, the commercial and residential markets and the considerations that shape an acquisition or a letting there.',
                    },
                    {
                      title: 'The district',
                      desc: 'The neighbourhoods and business districts within a city, of which London carries the deepest coverage because its districts differ from one another in character, occupier base and price discipline.',
                    },
                    {
                      title: 'The listing',
                      desc: 'The individual properties and developments published from the managed dataset, each of which sits within a city and, where stated, a district.',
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
            COVERAGE — cities, regions and jurisdiction
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Coverage</Eyebrow>
              <h2 className={H2}>Main cities and regions</h2>
              <p className={`${BODY} mt-6`}>
                The published locations span the principal commercial centres of the United Kingdom. London is covered in the greatest depth, with district pages for Canary Wharf, Docklands, Mayfair, the West End and Stratford. Beyond the capital, the directory covers Manchester, Birmingham, Leeds, Bristol and Liverpool in England, and Edinburgh and Glasgow in Scotland. Each city page follows the same structure — economy, commercial market, residential market, investment considerations and current availability — so that two cities can be read against each other on equal terms.
              </p>
              <p className={`${BODY} mt-6`}>
                The regions behind the cities matter as much as the cities themselves. Office markets draw their workforces from commuter regions; logistics markets follow the road network rather than the boundary of any one city; residential markets grade outward from the centre through suburbs and market towns. The city pages therefore describe the region each city serves, not only the built-up area within its administrative boundary.
              </p>
              <p className={`${BODY} mt-6`}>
                Which jurisdiction applies is part of the picture. England, Scotland, Wales and Northern Ireland each maintain their own property law, land registration system, leasehold and tenancy regime and transaction taxes. The pages for Edinburgh and Glasgow address Scottish tenure on its own terms rather than borrowing English assumptions, and jurisdiction-specific points on every page are confirmed during transaction work rather than asserted in the abstract. Readers comparing markets across borders should expect the legal framework, not only the market, to differ.
              </p>
            </div>

            <KVTable
              className="mt-14"
              rows={[
                {
                  k: 'Jurisdiction matters',
                  v: 'Tenure, land registration, transaction taxes and landlord and tenant law differ across England, Scotland, Wales and Northern Ireland.',
                },
                {
                  k: 'Application',
                  v: 'Nothing on these pages should be read as applying the rules of one nation to another; jurisdiction-specific points are confirmed during transaction work.',
                },
              ]}
            />
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            CITY PAGES — gap-px grid
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Published locations</Eyebrow>
              <h2 className={H2}>City pages in this directory</h2>
            </div>

            <div className="mt-14 grid gap-px border border-[#E5E2DC] bg-[#E5E2DC] sm:grid-cols-2 lg:grid-cols-4">
              {CITIES.map((c) => (
                <CellCard
                  key={c.slug}
                  tag={c.tag}
                  title={c.city}
                  desc={c.desc}
                  href={`/united-kingdom/locations/${c.slug}`}
                />
              ))}
            </div>

            <div className={`${BODY} mt-14 max-w-2xl space-y-6`}>
              <p>
                London is covered in the greatest depth: a{' '}
                <Link href="/united-kingdom/locations/london" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                  city hub
                </Link>{' '}
                with district pages for{' '}
                <Link href="/united-kingdom/locations/london/canary-wharf" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">Canary Wharf</Link>,{' '}
                <Link href="/united-kingdom/locations/london/docklands" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">Docklands</Link>,{' '}
                <Link href="/united-kingdom/locations/london/mayfair" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">Mayfair</Link>, the{' '}
                <Link href="/united-kingdom/locations/london/west-end" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">West End</Link> and{' '}
                <Link href="/united-kingdom/locations/london/stratford" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">Stratford</Link>. The London hub gathers the districts and the city-wide availability in one place, and it is the route into the capital’s markets from every other page of this site.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            COMMERCIAL
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Commercial</Eyebrow>
              <h2 className={H2}>Commercial property markets across the locations</h2>
              <p className={`${BODY} mt-6`}>
                Commercial coverage follows the sectors in which work is actually done rather than a fixed template. Offices anchor the city pages: the central business districts of London, Manchester, Birmingham and Leeds, the established office cores of Edinburgh and Glasgow, and the regeneration districts where newer stock has been added. Retail coverage runs from city-centre units to retail warehouses and neighbourhood parades, and is read against the strength of each location as a trading environment. Industrial and logistics coverage follows the freight economy — estates near motorway junctions, urban last-mile sites and the larger sheds of the logistics corridors.
              </p>
              <p className={`${BODY} mt-6`}>
                The commercial pages of each location describe three things in common: the occupier base that generates demand, the physical stock that serves it, and the lease structures through which it is occupied. Occupier base explains why one district commands stronger covenants than another; stock explains what is available and what would need to be built; lease structures explain the commitments a tenancy carries — term, reviews, service charge and repair.
              </p>
              <p className={`${BODY} mt-6`}>
                For occupiers, the directory is a way to shortlist locations before premises are compared. For investors, it is a way to understand where demand comes from before yield is discussed. The{' '}
                <Link href="/united-kingdom/sectors" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">sectors pages</Link>{' '}
                carry the asset-class detail that the location pages summarise, and the two are designed to be read together.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            RESIDENTIAL
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Residential</Eyebrow>
              <h2 className={H2}>Residential market coverage</h2>
              <p className={`${BODY} mt-6`}>
                Residential coverage spans two audiences with different questions. Homebuyers ask what a location offers daily life — schools, transport, green space, the character of the streets — and what ownership there involves, from tenure to service charges. Residential investors ask what the rental market supports: the occupier base, the depth of demand, the management arrangements and the regulatory environment that governs letting. The location pages answer both, keeping the two audiences separate in tone and in the routes they recommend.
              </p>
              <p className={`${BODY} mt-6`}>
                The residential markets of the published cities differ in structure. London offers everything from prime central districts to large-scale regeneration areas where new neighbourhoods are still being formed; the regional cities offer concentrated city-centre apartment markets alongside suburban housing stock; the Scottish cities operate under a tenure and tenancy framework distinct from that of England and Wales. A buyer or investor moving between them is changing legal systems as well as markets, and the pages say so plainly.
              </p>
              <p className={`${BODY} mt-6`}>
                New development is a thread through the residential coverage. Purpose-built apartment schemes, build-to-rent neighbourhoods and regeneration districts appear across the directory, each linking to the{' '}
                <Link href="/united-kingdom/developments" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">developments pages</Link>{' '}
                where the schemes themselves are published. Where a buyer prefers an established house to a new apartment, the same city pages route to the residential listings.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            INVESTMENT
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Investment</Eyebrow>
              <h2 className={H2}>Investment opportunities across the locations</h2>
              <p className={`${BODY} mt-6`}>
                Investment interest in the United Kingdom is usually a search for one of three things: income from let property, growth from regeneration and development, or diversification across markets and currencies. The location pages are built to inform all three searches without promising any of them. Each describes where demand comes from, what the physical stock is and what the commitments and costs of ownership there involve, so that an investment comparison begins from structure rather than from headline numbers.
              </p>
              <p className={`${BODY} mt-6`}>
                Two disciplines apply throughout. The first is that nothing on these pages is a forecast: yields, rents and values are matters for transaction-specific advice, supported where relevant by the research published elsewhere on the site. The second is that gross figures never stand in for net outcomes — acquisition costs, transaction taxes that differ by jurisdiction, management, service charges and vacant periods all sit between a gross yield and the return an owner actually receives. Both disciplines are set out in full on the{' '}
                <Link href="/united-kingdom/invest" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">investment pages</Link>.
              </p>
              <p className={`${BODY} mt-6`}>
                For readers pursuing wealth creation or international diversification, the location directory is the map of where those ambitions could be worked on — and the{' '}
                <Link href="/united-kingdom/contact" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">contact desk</Link>{' '}
                is where a requirement is stated, qualified and, where it proceeds, formalised under mandate with the usual verification.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            INTELLIGENCE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Intelligence</Eyebrow>
              <h2 className={H2}>Market reports and research by location</h2>
              <p className={`${BODY} mt-6`}>
                Location pages describe structure; research describes evidence. The{' '}
                <Link href="/united-kingdom/research" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">research pages</Link>{' '}
                carry the published work — market reports, sector studies and economic commentary — that supports the qualitative statements made across this directory, and the{' '}
                <Link href="/united-kingdom/market-outlook/london" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">market outlook for London</Link>{' '}
                and the outlooks for the other cities apply that evidence to the locations themselves. A reader weighing a decision in a specific market is directed to the outlook for that market before relying on anything generalised here.
              </p>
              <p className={`${BODY} mt-6`}>
                The division of labour is deliberate. Location pages answer what a place is and how its market works; outlook pages answer how the market is moving and what the published data shows; research pages carry the sourcing, dating and references behind both. Keeping the layers separate keeps each one honest — a structural description should not drift into a forecast, and a forecast should never stand without its evidence.
              </p>
              <p className={`${BODY} mt-6`}>
                Where a reader needs evidence this directory does not yet carry, the enquiry route is the same as for property: the question is registered, the answer is built from published sources, and anything that cannot be sourced is said to be unsourced rather than estimated.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            AVAILABILITY
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Availability</Eyebrow>
              <h2 className={H2}>Available property listings by location</h2>
              <p className={`${BODY} mt-6`}>
                Availability is published from a managed dataset rather than assembled for display. Properties and developments appear as they are instructed, with particulars that state what is offered and on what basis, and they leave the dataset as they are sold, let or withdrawn. The{' '}
                <Link href="/united-kingdom/listings" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">listings pages</Link>{' '}
                carry the live record, filterable by the categories that structure this section of the site — commercial and residential, sale and lease, and the special categories such as off-market and auction instructions where disclosure rules apply.
              </p>
              <p className={`${BODY} mt-6`}>
                Each location page in this directory carries the listings for its own market, drawn from the same dataset and refreshed as instructions change. A city page is therefore both a description of a market and a view of what is currently available in it — the two are kept on one page so that context and availability can be read together.
              </p>
              <p className={`${BODY} mt-6`}>
                Where nothing currently published fits a requirement, the requirement itself becomes the search. Stated through the{' '}
                <Link href="/united-kingdom/contact" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">contact desk</Link>, it is registered and worked against the market as instructed, which is how specific searches are intended to run in every location this directory covers.
              </p>
              <div className="mt-10">
                <Link href="/united-kingdom/listings" className={BTN_PRIMARY}>
                  View current listings
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            RELATED PAGES — numbered index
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
