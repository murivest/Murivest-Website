/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — UNITED KINGDOM HUB (private-office grade)

   Restyled to align 1:1 with the global homepage: cinematic hero, quiet
   manifesto, numbered hairline practice index, gap-px grids, details/summary
   FAQ, concierge close. All original content, Sanity queries and JSON-LD
   preserved verbatim.

   Fonts:   Cinzel 400 (hero wordmark only) via next/font/google.
            The Seasons (all headings outside the hero) — self-hosted via
            @font-face with a serif fallback stack.
            Times New Roman (all body copy) — system font.
            Jost 300/400 (eyebrows, labels, buttons, FAQ chrome).
   Palette: hero #17251D · ivory #F8F7F4 · border #E5E2DC · ink #2C2C2C ·
            muted #5A5A5A · bronze #8B7355 · gold #C9A87C · deep green #0B3D2E.
─────────────────────────────────────────────────────────────────────────────── */

import type { Metadata } from 'next';
import Link from 'next/link';
import { Cinzel, Jost } from '@/lib/fonts';
import { client } from '@/sanity/lib/client';
import { urlFor } from '@/sanity/lib/image';

export const revalidate = 300;

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom';
const PAGE_NAME = 'United Kingdom Commercial Real Estate';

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

// ─── Metadata ──────────────────────────────────────────────────
export const metadata: Metadata = {
  title: "UK Commercial Real Estate Investment & Capital Markets | Murivest",
  description:
    "Murivest provides commercial real estate investment, acquisition and capital markets advisory for private and institutional investors across the United Kingdom.",
  keywords: [
    "UK commercial real estate investment",
    "commercial property acquisition UK",
    "institutional real estate advisory UK",
    "capital markets UK real estate",
    "family office property investment UK",
    "off market commercial property UK",
    "UK apartment investment",
    "buy-to-let apartment UK",
    "apartments for sale UK",
    "warehouse investment UK",
    "warehouse for sale UK",
    "industrial property investment UK",
    "UK logistics property",
  ],
  robots: "index, follow",
  authors: [{ name: "Murivest" }],
  openGraph: {
    type: "website",
    url: "https://murivest.co.uk",
    title: "UK Commercial Real Estate Investment & Capital Markets | Murivest",
    description:
      "Institutional-grade advisory for investors acquiring, repositioning and disposing of income-producing commercial real estate across the United Kingdom.",
    siteName: "Murivest",
  },
  twitter: {
    card: "summary_large_image",
    title: "UK Commercial Real Estate Investment & Capital Markets | Murivest",
    description:
      "Institutional-grade advisory for investors acquiring, repositioning and disposing of income-producing commercial real estate across the United Kingdom.",
  },
  alternates: { canonical: "https://murivest.co.uk" },
};

// ─── Helpers ───────────────────────────────────────────────────
function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}


// ─── Schema ────────────────────────────────────────────────────
function SchemaOrg() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Murivest UK",
    legalName: "Murivest",
    url: "https://murivest.co.uk",
    logo: "https://murivest.co.uk/logo.png",
    sameAs: ["https://www.linkedin.com/company/murivest"],
    description:
      "Institutional commercial real estate services and capital markets firm directing strategic capital acquisition across the United Kingdom.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "1 Royal Exchange Avenue",
      addressLocality: "London",
      postalCode: "EC3V 3DG",
      addressCountry: "GB",
    },
    telephone: "+44-7864-855742",
    email: "uk@murivest.co.uk",
    areaServed: {
      "@type": "Country",
      name: "United Kingdom",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "commercial real estate services",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Acquisition Advisory" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Capital Markets" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Portfolio Strategy" } },
      ],
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

function SchemaWebPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "UK Commercial Real Estate Investment & Capital Markets Advisory | Murivest",
    description:
      "Murivest provides institutional investors, private equity funds, and family offices with bespoke acquisition, disposition, and asset management advisory across the United Kingdom.",
    url: "https://murivest.co.uk",
    isPartOf: { "@type": "WebSite", name: "Murivest", url: "https://murivest.co.uk" },
    about: { "@type": "ProfessionalService", name: "Murivest" },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://murivest.co.uk" }],
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

/* ─── FONTS (Google-hosted) ───────────────────────────────────── */
const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400'],
  display: 'swap',
});

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400'],
  display: 'swap',
});

/* ─── NON-GOOGLE FONTS ────────────────────────────────────────── */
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

/* ─── HERO MOTION ─────────────────────────────────────────────── */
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

/* ─── SANITY QUERIES (preserved verbatim) ─────────────────────── */
const PROPERTY_QUERY = `*[_type == "ukProperty" && country == "united-kingdom" && status == "Available" && (!(defined(publicationStatus)) || publicationStatus != "archived")] | order(coalesce(publicationDate, _createdAt) desc) [0...6] { title, slug, subtitle, location, city, region, type, assetType, listingType, status, price, "netYield": yield, sqft, mainImage, publicationDate }`;

const DEVELOPMENT_QUERY = `*[_type == "ukDevelopment" && (!(defined(publicationStatus)) || publicationStatus != "archived")] [0...4] { developmentName, slug, developerName, developmentType, city, region, developmentStatus, expectedCompletionDate, startingPrice, currency, pricingDescription, mainImage, "configCount": count(configurations) }`;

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

type DevelopmentSummary = {
  developmentName: string;
  slug: { current: string };
  developerName?: string | null;
  developmentType?: string | null;
  city?: string | null;
  region?: string | null;
  developmentStatus?: string | null;
  expectedCompletionDate?: string | null;
  startingPrice?: number | string | null;
  currency?: string | null;
  pricingDescription?: string | null;
  mainImage?: unknown;
  configCount?: number | null;
};

/* ─── CONTENT DATA ────────────────────────────────────────────── */
const SERVICES = [
  {
    title: 'Acquisition advisory',
    desc: 'Search, analysis and negotiation for buyers working to a written requirement.',
    href: '/united-kingdom/services/acquisition-advisory',
  },
  {
    title: 'Disposal advisory',
    desc: 'Campaign design, buyer qualification and negotiation for owners bringing assets to market.',
    href: '/united-kingdom/services/disposal-advisory',
  },
  {
    title: 'Capital Analyst',
    desc: 'Income analysis, asset strategy and hold–sell decisions for holders of UK property.',
    href: '/united-kingdom/services/investment-advisory',
  },
  {
    title: 'Off-market sourcing',
    desc: 'Discreet introductions to engagements owners have authorised, with disclosure controls.',
    href: '/united-kingdom/services/off-market-sourcing',
  },
  {
    title: 'Portfolio advisory',
    desc: 'Whole-portfolio readings: weightings, lease events, expenditure and exit planning.',
    href: '/united-kingdom/services/portfolio-advisory',
  },
  {
    title: 'Occupier advisory',
    desc: 'Acquisition and lease strategy for businesses taking space to operate from.',
    href: '/united-kingdom/services/occupier-advisory',
  },
  {
    title: 'Auction advisory',
    desc: 'Lot assessment, bidding strategy and diligence on properties offered at auction.',
    href: '/united-kingdom/services/auction-advisory',
  },
  {
    title: 'International capital',
    desc: 'Cross-border requirements: currency, jurisdiction and the practicalities of buying from abroad.',
    href: '/united-kingdom/services/international-capital',
  },
];

const LOCATIONS = [
  { tag: 'Capital', city: 'London', desc: 'The capital’s markets, published city-wide and district by district.', href: '/united-kingdom/locations/london' },
  { tag: 'City', city: 'Manchester', desc: 'The North West’s principal commercial market and its regeneration story.', href: '/united-kingdom/locations/manchester' },
  { tag: 'City', city: 'Birmingham', desc: 'The West Midlands core: offices, industry and a broad regional catchment.', href: '/united-kingdom/locations/birmingham' },
  { tag: 'City', city: 'Leeds', desc: 'The largest commercial market in the North, with deep professional occupier demand.', href: '/united-kingdom/locations/leeds' },
  { tag: 'City', city: 'Bristol', desc: 'The South West’s commercial centre, from offices to port-side industry.', href: '/united-kingdom/locations/bristol' },
  { tag: 'City', city: 'Liverpool', desc: 'City-centre offices, waterfront regeneration and logistics on the motorway grid.', href: '/united-kingdom/locations/liverpool' },
  { tag: 'Capital', city: 'Edinburgh', desc: 'Scotland’s capital, under Scots law, with a distinct office and tenement stock.', href: '/united-kingdom/locations/edinburgh' },
  { tag: 'City', city: 'Glasgow', desc: 'Scotland’s largest city by population and its broadest commercial market.', href: '/united-kingdom/locations/glasgow' },
];

const SECTORS = [
  { title: 'Offices', desc: 'Specification, leases, covenant and the occupier markets behind the rent.', href: '/united-kingdom/sectors/offices' },
  { title: 'Retail', desc: 'High street units and larger formats, and the trade that supports them.', href: '/united-kingdom/sectors/retail' },
  { title: 'Industrial and logistics', desc: 'Estates and distribution buildings: specification, occupation and income durability.', href: '/united-kingdom/sectors/industrial-logistics' },
  { title: 'Warehousing', desc: 'Warehouse space and what occupiers read before committing to a building.', href: '/united-kingdom/sectors/warehousing' },
  { title: 'Hospitality', desc: 'Hotels and hospitality assets: trading character, tenure and ownership.', href: '/united-kingdom/sectors/hospitality' },
  { title: 'Residential', desc: 'Residential assets held for income or sale, and the regulation that shapes them.', href: '/united-kingdom/sectors/residential' },
  { title: 'Build to rent', desc: 'Purpose-built rented schemes: management, service charges and income structure.', href: '/united-kingdom/sectors/build-to-rent' },
  { title: 'Mixed use', desc: 'Buildings combining uses — commercial below, residential above — and how they are read.', href: '/united-kingdom/sectors/mixed-use' },
];

const STEPS = [
  {
    title: 'Enquiry',
    body: 'An engagement begins with a stated requirement or asset, set out through the contact desk or drawn from a published listing. The enquiry is acknowledged and answered with matching availability, an honest description of the gap, or the questions needed to sharpen the requirement into something the desk can work.',
  },
  {
    title: 'Qualification and KYC/AML',
    body: 'Where an enquiry becomes an engagement, identity, authority and source of funds are verified before work begins. The checks are administrative rather than onerous, and they run in both directions: a client is entitled to know who will act for them and on what terms before anything is instructed.',
  },
  {
    title: 'Mandate',
    body: 'The engagement is written down: the requirement, the scope of the work, the disclosure arrangements and the reporting. A mandate is deliberately narrow — one client, one instruction — so that accountability is never diffused across a book of simultaneous commitments.',
  },
  {
    title: 'Execution',
    body: 'The mandate is worked: search, analysis, negotiation and transaction management, with diligence completed before exchange rather than after. Estimates enter the analysis labelled as estimates, with the assumptions that produced them written alongside, and the client sees the documents before the recommendation.',
  },
  {
    title: 'Reporting',
    body: 'Work in progress is reported against the mandate at agreed intervals, in writing. When the transaction completes, or when the market answers no, the record shows what was done, what was assumed and what the evidence said at each stage — which is what makes the next engagement faster.',
  },
];

const FAQS = [
  {
    question: 'What does Murivest Group Ltd do in the United Kingdom?',
    answer:
      'Murivest Group Ltd provides commercial real estate services across the United Kingdom — brokerage, property and asset management, and investment property services — organised by mandate for each client. The desk works for buyers acquiring assets and for owners disposing of them, across the principal cities and the main asset classes. Engagements are mandate-only and subject to KYC and AML verification before work begins. The firm does not pool capital, does not operate collective investment schemes and does not provide regulated financial advice.',
  },
  {
    question: 'How are listings published on this site?',
    answer:
      'Listings are published from Murivest Group Ltd’s managed dataset as engagements and authorisations permit, with particulars shown as supplied by the owner or their representatives. Records appear when the necessary authorisations are in place and are withdrawn when a transaction completes or an instruction ends, so the pages read as a live view rather than a fixed catalogue. Nothing confidential is published. Off-market engagements appear only as authorised, and never with owner details or terms under negotiation.',
  },
  {
    question: 'Does Murivest pool capital or offer financial products?',
    answer:
      'No. Murivest Group Ltd does not pool capital, does not operate collective investment schemes and does not offer unlicensed financial products. Engagements are mandate-only — one client, one instruction — and each asset is owned outright by the client in its own name or structure. The services are commercial real estate services rather than regulated financial advice, and the regulatory disclosures page states these boundaries in full.',
  },
  {
    question: 'How does an engagement begin?',
    answer:
      'It begins with a stated requirement or asset, set out through the contact desk or through the registration route for clients who prefer a confidential first step. An enquiry is acknowledged and qualified against the requirement, and answered with matching availability or an honest description of the gap. Where an enquiry becomes an engagement, KYC and AML verification is completed first and the mandate is written before work starts. The stages are set out in the section above, and the same route serves an enquiry about one asset and one about a portfolio.',
  },
];

const RELATED = [
  { title: 'Listings', desc: 'The full listing routes: commercial, residential, for-sale, to-let, investment, developments, off-market and auctions.', href: '/united-kingdom/listings' },
  { title: 'Services', desc: 'The eight service tracks of the United Kingdom desk, from acquisition to disposal to international capital.', href: '/united-kingdom/services' },
  { title: 'Locations', desc: 'City and district pages across the United Kingdom, from London to Edinburgh and Glasgow.', href: '/united-kingdom/locations' },
  { title: 'Sectors', desc: 'The asset classes the desk works with, analysed before they are listed.', href: '/united-kingdom/sectors' },
  { title: 'Research', desc: 'Sourced, dated research work organised by category, cited to its sources.', href: '/united-kingdom/research' },
  { title: 'Market outlook', desc: 'How the main UK markets and sectors are reading, stated as views with their limits.', href: '/united-kingdom/market-outlook' },
];

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', name: 'Murivest Group Ltd', url: SITE_URL, slogan: 'Principal Intelligence in Institutional Real Estate' },
    { '@type': 'WebPage', name: PAGE_NAME, url: `${SITE_URL}${PAGE_PATH}` },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'United Kingdom', item: `${SITE_URL}/united-kingdom` },
    ] },
    { '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })) },
  ],
};

/* ─── SHARED STYLES ───────────────────────────────────────────── */
const SEASONS = 'seasons';

const SECTION_PAD = 'mx-auto max-w-[1400px] px-6 md:px-12 lg:px-16';
const H2 = `${SEASONS} text-3xl md:text-4xl lg:text-[2.75rem] text-[#2C2C2C] leading-[1.15] tracking-[0.005em]`;
const H2_DARK = `${SEASONS} text-3xl md:text-4xl lg:text-[2.75rem] text-[#F8F7F4] leading-[1.15] tracking-[0.005em]`;
const BODY = 'tnr text-[14px] leading-[1.9] text-[#5A5A5A]';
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

/* ─── PRESENTATIONAL PIECES ───────────────────────────────────── */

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

function safeImageUrl(source: unknown): string | null {
  if (source == null) return null;
  if (!hasValidSanityImageAsset(source)) {
    return null;
  }
  return urlFor(source).width(900).height(560).url();
}

function ListingCard({ p }: { p: ListingSummary }) {
  const img = safeImageUrl(p.mainImage);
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

function DevelopmentCard({ d }: { d: DevelopmentSummary }) {
  const img = safeImageUrl(d.mainImage);
  const price =
    typeof d.startingPrice === 'number'
      ? new Intl.NumberFormat('en-GB', {
          style: 'currency',
          currency: d.currency || 'GBP',
          maximumFractionDigits: 0,
        }).format(d.startingPrice)
      : d.startingPrice
        ? String(d.startingPrice)
        : null;
  const completion = d.expectedCompletionDate
    ? new Date(d.expectedCompletionDate).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : null;
  return (
    <Link
      href={`/united-kingdom/developments/${d.slug.current}`}
      className={`group block ${FOCUS}`}
    >
      <div className="relative mb-6 aspect-[16/10] overflow-hidden border border-[#E5E2DC] bg-[#EAE7DF]">
        {img ? (
          <img
            src={img}
            alt={d.developmentName}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : null}
      </div>
      <div className="mb-3 flex items-center gap-3">
        <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#8B7355]">
          {d.developmentStatus ?? 'Development'}
        </span>
        <span className="h-[1px] w-3 bg-[#E5E2DC]" aria-hidden="true" />
        <span className="text-[11px] text-[#5A5A5A]/70">
          {d.developmentType ?? 'United Kingdom'}
        </span>
      </div>
      <h3
        className={`${SEASONS} mb-3 text-[19px] leading-[1.35] text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8B7355]`}
      >
        {d.developmentName}
      </h3>
      <p className="tnr text-[13px] leading-[1.7] text-[#5A5A5A]">
        {[d.developerName, d.city, d.region].filter(Boolean).join(' · ') || 'United Kingdom'}
      </p>
      <p className="tnr mt-1 text-[13px] leading-[1.7] text-[#5A5A5A]">
        {[
          price ? `From ${price}` : null,
          completion ? `Completion ${completion}` : null,
          typeof d.configCount === 'number' && d.configCount > 0
            ? `${d.configCount} configuration${d.configCount === 1 ? '' : 's'}`
            : null,
        ]
          .filter(Boolean)
          .join(' · ')}
      </p>
    </Link>
  );
}

/* ─── MAIN PAGE ───────────────────────────────────────────────── */

export default async function UnitedKingdomHubPage() {
  let properties: ListingSummary[] = []
  let developments: DevelopmentSummary[] = []

  try {
    const [props, devs] = await Promise.all([
      client.fetch<ListingSummary[]>(PROPERTY_QUERY),
      client.fetch<DevelopmentSummary[]>(DEVELOPMENT_QUERY),
    ])
    properties = props ?? []
    developments = devs ?? []
  } catch (error) {
    console.warn('Failed to fetch UK page data from Sanity:', error)
    properties = []
    developments = []
  }

  return (
      <>
    <SchemaOrg />
      <SchemaWebPage />
      <style>{STYLE_BLOCK}</style>

      <main className="m-ivory-bg">
        {/* ═════════════════════════════════════════════════════════
            1. HERO
        ═════════════════════════════════════════════════════════ */}
            <section className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#17251D]">
      {/* Background video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover object-center"
          aria-label="Murivest luxury architectural background video"
        >
          <source src="/images/herouk.mp4" type="video/mp4" />
          
        </video>

      {/* Very light overlay, just enough for legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/5 to-black/20" />

      {/* Content, sits slightly below centre like the reference */}
      <div className="relative z-10 flex w-full flex-col items-center px-6 pt-[10svh] text-center text-white">
        {/* Wordmark */}
        <div className="hero-reveal inline-flex flex-col items-center drop-shadow-[0_1px_8px_rgba(0,0,0,0.25)]">
          <h1
            className={`${cinzel.className} pl-[0.1em] text-[1.9rem] font-normal uppercase leading-none tracking-[0.1em] sm:text-4xl md:text-5xl lg:text-[3.5rem]`}
          >
            Murivest
          </h1>

          {/* Underline matches wordmark width */}
          <div className="mt-2 h-px w-full bg-white/90" />

          <p
            className={`${jost.className} mt-2 pl-[0.5em] text-[9px] font-light uppercase tracking-[0.5em] sm:text-[10px] md:text-xs`}
          >
            Group
          </p>
        </div>

        {/* Presents / Country */}
        <div className="hero-reveal-delayed mt-20 sm:mt-24 md:mt-28 drop-shadow-[0_1px_6px_rgba(0,0,0,0.25)]">
          <p
            className={`${jost.className} pl-[0.9em] text-sm font-light uppercase tracking-[0.9em] text-white/90 sm:text-base md:text-lg`}
          >
            Presents
          </p>
          <p
            className={`${jost.className} mt-4 pl-[0.5em] text-xs font-normal uppercase tracking-[0.5em] sm:text-sm md:text-base`}
          >
            United Kingdom
          </p>
        </div>
      </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          I — THE UNITED KINGDOM DESK (manifesto)
      ═══════════════════════════════════════════════════════════ */}
      <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
        <div className={`${SECTION_PAD} py-24 lg:py-36`}>
          <Eyebrow light>The United Kingdom desk</Eyebrow>
          <h2 className={`${H2_DARK} max-w-4xl`}>
            A mandate-only practice,{' '}
            <em className="italic text-[#C9A87C]">verified</em> before it begins.
          </h2>

          <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
            <div className="lg:col-span-7">
              <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                Murivest Group Ltd provides commercial real estate services — brokerage, property and asset management, and investment property services — across East Africa, the United Kingdom, the United Arab Emirates and international markets. Within the United Kingdom, the desk works across the whole country and across the main asset classes: offices, retail, industrial and logistics, hospitality, residential and mixed-use buildings, and the development schemes that produce them. The work is organised by mandate rather than by product. A client states a requirement, and the desk applies its research, its dataset and its negotiation to that requirement alone.
              </p>
              <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                Three boundaries shape every engagement, and they are stated before work begins rather than discovered during it. Engagements are mandate-only: one client, one instruction, no shared vehicles. Every new relationship completes KYC and AML verification — identity, authority and source of funds — as it does across institutional real estate. And the desk provides commercial real estate services rather than regulated financial advice; where formal advice of any kind is required in a transaction, it is obtained from the appropriate professional and stated with its basis, purpose and limitations.
              </p>
              <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                The consequence is a particular kind of accountability. Capital is never aggregated, so results cannot be averaged; each mandate stands on its own requirement and its own evidence. The regulatory disclosures page states the boundaries in full, and the pages linked from this hub describe the practice piece by piece — the service tracks, the listings, the locations, the sectors and the research that sits behind the analysis.
              </p>
              <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                The hub is deliberately broad, because the desk’s work is broad. A reader with a specific requirement will find the shortest path through it in the sections below: the service tracks for what the desk does, the listings for what is published, the locations and sectors for where and in what, and the engagement routes — invest for acquirers, sell for owners — that turn a requirement into a mandate.
              </p>
              <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                Readers arrive at this page from different positions, and the hub serves each of them differently. An investor reads the platform, the services and the listings, and reaches the invest section through the routes below. An owner reads the same platform from the other side and reaches the sell section. An occupier — a business taking premises rather than an investor taking income — finds its route in the occupier service track. The hub does not distinguish its readers in tone; it distinguishes them in routes.
              </p>
              <p className="tnr text-[14px] leading-[1.95] text-white/75">
                What does not vary with the reader is the standard of evidence. Whether the instruction is a single acquisition, a portfolio disposal or a service mandate, the desk works from documents rather than descriptions, states assumptions where documents are silent, and reports in writing at agreed intervals. Those habits are the platform; everything else on this page is its organisation.
              </p>
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
              <div className="divide-y divide-white/10">
                {[
                  {
                    title: 'Mandate-only',
                    desc: 'One client, one instruction, no shared vehicles and no pooled capital.',
                  },
                  {
                    title: 'KYC and AML verification',
                    desc: 'Identity, authority and source of funds verified before work begins.',
                  },
                  {
                    title: 'Commercial real estate services',
                    desc: 'Not regulated financial advice — formal advice obtained from the appropriate professional where a transaction requires it.',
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

      {/* ═══════════════════════════════════════════════════════════
          II — SERVICES (numbered hairline index)
      ═══════════════════════════════════════════════════════════ */}
      <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
        <div className={`${SECTION_PAD} py-24 lg:py-36`}>
          <div className="max-w-2xl">
            <Eyebrow>Service tracks</Eyebrow>
            <h2 className={H2}>Eight tracks. One standard of care.</h2>
            <p className={`${BODY} mt-6`}>
              The desk’s work is organised into eight service tracks, each described on its own page with its scope, its process and its boundaries stated in the same terms. The tracks are not packages to be bought individually; a mandate draws on whichever of them the requirement needs, and most engagements combine two or three. What follows is the map rather than the detail: what each track does, and where its page sits.
            </p>
          </div>

          <div className="mt-16">
            {SERVICES.map((s, i) => (
              <IndexRow
                key={s.title}
                n={i + 1}
                title={s.title}
                desc={s.desc}
                href={s.href}
                last={i === SERVICES.length - 1}
              />
            ))}
          </div>

          <div className={`${BODY} mt-14 max-w-2xl space-y-6`}>
            <p>
              Each track page carries the same structure — scope, process, boundaries — so that a requirement can be routed quickly to the right combination of them. The contact desk performs that routing: a requirement stated once is answered with the tracks it needs and with the availability or market evidence relevant to it.
            </p>
            <p>
              Because mandates combine tracks, it helps to read the eight pages less as departments than as capabilities that attach to an instruction. A single acquisition mandate might draw on sourcing, analysis and negotiation; a portfolio instruction might draw on asset strategy, lease event management and, eventually, a disposal. The mandate is the unit of work; the tracks are how the work gets done.
            </p>
          </div>

          <KVTable
            className="mt-14"
            rows={[
              { k: 'Requirement', v: 'Stated by the client in writing: the use, the sector, the location, the budget and the timing. The requirement governs everything the desk does afterwards.' },
              { k: 'Tracks engaged', v: 'The service tracks the mandate draws on, named in the mandate document. Most engagements combine two or three; none runs without a mandate behind it.' },
              { k: 'Evidence applied', v: 'The managed dataset, the open market, authorised off-market engagements and the research pages — each used where it is relevant and named where it is used.' },
              { k: 'Reporting', v: 'Written reporting against the mandate at agreed intervals, with estimates labelled as estimates and assumptions shown alongside them.' },
              { k: 'Boundaries', v: 'What the mandate does not do is stated with the same clarity as what it does: no pooled capital, no collective investment schemes, no regulated financial advice. The boundaries travel with every track.' },
              { k: 'Jurisdiction', v: 'Property law, tenure and transaction tax differ across England, Wales, Scotland and Northern Ireland; jurisdiction-specific points are confirmed during transaction work rather than assumed.' },
            ]}
          />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          III — LISTINGS AND AVAILABILITY
      ═══════════════════════════════════════════════════════════ */}
      <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
        <div className={`${SECTION_PAD} py-24 lg:py-36`}>
          <div className="max-w-2xl">
            <Eyebrow>Availability</Eyebrow>
            <h2 className={H2}>Listings and availability</h2>
            <p className={`${BODY} mt-6`}>
              Availability is published from Murivest Group Ltd’s managed dataset, and the records below are the properties currently shown as available across the United Kingdom. Particulars state what is offered and on what basis; each record links to a detail page carrying the fuller information held for it, and the grid refreshes as instructions are added, transacted or withdrawn. It is a live view rather than a catalogue, and it is deliberately selective.
            </p>
            <p className={`${BODY} mt-6`}>
              A quiet grid is not a statement about the market. Records appear as engagements and authorisations permit, and much of the desk’s work — searches run under mandate, off-market engagements authorised for discrete introduction — never appears in public at all. Where a requirement is specific, the{' '}
              <Link href="/united-kingdom/contact" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                contact desk
              </Link>{' '}
              applies it against the dataset and the wider market directly, which is the faster route to a shortlist than any public grid.
            </p>
            <p className={`${BODY} mt-6`}>
              A record is read the same way whatever it offers: the fields it carries are shown, the fields it does not carry are not invented, and the gaps in a record are the first questions diligence answers. That conditional rendering is deliberate — particulars that overstate what is known are worse than particulars honest about gaps — and it runs through every listing, development and research page on the site.
            </p>
            <p className={`${BODY} mt-6`}>
              The full listing routes sit behind the{' '}
              <Link href="/united-kingdom/listings" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                listings hub
              </Link>
              : commercial and residential categories, for-sale and to-let, investment properties, new developments, off-market and auctions, each with its own page and its own filtered view of the dataset.
            </p>
          </div>

          <KVTable
            className="mt-14"
            rows={[
              { k: 'For sale', v: 'Properties published with a sale instruction, commercial and residential together.' },
              { k: 'To let', v: 'Properties published to let, kept distinct from the sale record throughout the site.' },
              { k: 'Investment properties', v: 'Income-bearing records, where the investment character of the asset is what the instruction turns on.' },
              { k: 'Off-market', v: 'Engagements authorised for discrete introduction — shown only as authorised, never with owner details or terms under negotiation.' },
              { k: 'Auctions', v: 'Lots offered at auction, rendered with status, deadline and guide price only where the record supplies them.' },
            ]}
          />

          {properties.length > 0 ? (
            <div className="mt-14 grid gap-8 border-t border-[#E5E2DC] pt-14 md:grid-cols-3 lg:gap-10">
              {properties.map((p) => (
                <ListingCard key={p.slug.current} p={p} />
              ))}
            </div>
          ) : (
            <EmptyNote />
          )}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          IV — NEW DEVELOPMENTS
      ═══════════════════════════════════════════════════════════ */}
      <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
        <div className={`${SECTION_PAD} py-24 lg:py-36`}>
          <div className="max-w-2xl">
            <Eyebrow>New build</Eyebrow>
            <h2 className={H2}>New developments</h2>
            <p className={`${BODY} mt-6`}>
              The development records currently published for the United Kingdom are set out below, with status, completion and pricing as each record supplies them. Buying from plan is a process with its own stages — reservation, stage payments, build completion, warranty and the service charge structure of a managed building — and each development page carries that detail for its scheme, with configurations and their pricing where published.
            </p>
            <p className={`${BODY} mt-6`}>
              Where a scheme of a particular type is sought and none is published, the requirement route applies: the requirement is registered with the desk and worked against the pipeline as authorised. No scheme is described beyond what its record supplies, and nothing on this page is a forecast of what will be built.
            </p>
            <p className={`${BODY} mt-6`}>
              Development records are rendered on this site exactly as they are supplied. A status is shown where the record carries one; pricing is shown with its own description where the developer provides it rather than reduced to a single figure; and completion is shown as the record states it. Where a record is silent, the page is silent too — the scheme pages carry only what is authorised to publish, and the rest is confirmed in the documents during diligence.
            </p>
            <p className={`${BODY} mt-6`}>
              For a buyer comparing a scheme from plan against completed stock, the comparison is made on the documents as much as on the price: the warranty, the service charge structure and the stage payment schedule are part of the cost of the asset, and they are read before the reservation rather than after it.
            </p>
          </div>

          {developments.length > 0 ? (
            <div className="mt-14 grid gap-8 border-t border-[#E5E2DC] pt-14 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
              {developments.map((d) => (
                <DevelopmentCard key={d.slug.current} d={d} />
              ))}
            </div>
          ) : (
            <EmptyNote />
          )}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          V — LOCATIONS (gap-px grid)
      ═══════════════════════════════════════════════════════════ */}
      <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
        <div className={`${SECTION_PAD} py-24 lg:py-36`}>
          <div className="max-w-2xl">
            <Eyebrow>Where the desk works</Eyebrow>
            <h2 className={H2}>Locations</h2>
            <p className={`${BODY} mt-6`}>
              Property law, tenure and transaction tax differ across England, Wales, Scotland and Northern Ireland, and the markets differ more still. The desk publishes location pages for the cities below — each setting out how that market works before listing what is available in it — so that a requirement can be read in the context that will actually govern it.
            </p>
            <p className={`${BODY} mt-6`}>
              Each city page carries the same structure: how the market works, what its commercial and residential stock is like, how it is connected, and what is currently available. Reading a market before listing it is deliberate — availability without context is a list, and a list is not how a requirement is matched to a city.
            </p>
          </div>

          <div className="mt-14 grid gap-px border border-[#E5E2DC] bg-[#E5E2DC] sm:grid-cols-2 lg:grid-cols-4">
            {LOCATIONS.map((l) => (
              <CellCard key={l.city} tag={l.tag} title={l.city} desc={l.desc} href={l.href} />
            ))}
          </div>

          <div className={`${BODY} mt-14 max-w-2xl space-y-6`}>
            <p>
              London is published in the greatest depth: a{' '}
              <Link href="/united-kingdom/locations/london" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                city hub
              </Link>{' '}
              with district pages for{' '}
              <Link href="/united-kingdom/locations/london/canary-wharf" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">Canary Wharf</Link>,{' '}
              <Link href="/united-kingdom/locations/london/docklands" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">Docklands</Link>,{' '}
              <Link href="/united-kingdom/locations/london/mayfair" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">Mayfair</Link>, the{' '}
              <Link href="/united-kingdom/locations/london/west-end" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">West End</Link>,{' '}
              <Link href="/united-kingdom/locations/london/stratford" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">Stratford</Link>,{' '}
              <Link href="/united-kingdom/locations/london/chelsea" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">Chelsea</Link> and{' '}
              <Link href="/united-kingdom/locations/london/knightsbridge" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">Knightsbridge</Link>. The London hub gathers the districts and the city-wide availability in one place, and it is the route into the capital’s markets from every other page of this site.
            </p>
            <p>
              For a requirement that spans cities, the desk works it across the location pages and the dataset together, and reports the comparison in one document rather than leaving the reader to assemble it from separate pages.
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          VI — SECTORS (gap-px grid)
      ═══════════════════════════════════════════════════════════ */}
      <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
        <div className={`${SECTION_PAD} py-24 lg:py-36`}>
          <div className="max-w-2xl">
            <Eyebrow>Asset classes</Eyebrow>
            <h2 className={H2}>Sectors</h2>
            <p className={`${BODY} mt-6`}>
              The sector pages carry the asset classes the desk works with: how each is specified, how it is let and valued, what its income depends on and what its risks are. The pages are analytical rather than promotional, and each links to the availability currently published in that sector and to the research that covers it.
            </p>
          </div>

          <div className="mt-14 grid gap-px border border-[#E5E2DC] bg-[#E5E2DC] sm:grid-cols-2 lg:grid-cols-4">
            {SECTORS.map((s) => (
              <CellCard key={s.title} tag="Sector" title={s.title} desc={s.desc} href={s.href} />
            ))}
          </div>

          <div className={`${BODY} mt-14 max-w-2xl space-y-6`}>
            <p>
              Sectors and locations are read together rather than separately: an office requirement is an office requirement in a place, and the strength of a sector reading comes from the location it is applied to. The sector pages therefore link to their availability and to the research that covers them, and the location pages carry the sector mix of each city in their own terms.
            </p>
            <p>
              The sectors are also where the site keeps commercial leasing and residential letting distinct: the vocabulary of a lease — term, review, covenant — and the vocabulary of a tenancy are different instruments, and the sector pages keep the two apart so that an analysis does not borrow the wrong one.
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          VII — TWO ROUTES OF ENGAGEMENT
      ═══════════════════════════════════════════════════════════ */}
      <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
        <div className={`${SECTION_PAD} py-24 lg:py-36`}>
          <div className="max-w-2xl">
            <Eyebrow>Acquire or dispose</Eyebrow>
            <h2 className={H2}>Two routes of engagement</h2>
            <p className={`${BODY} mt-6`}>
              Most engagements begin at one of two doors. Acquirers — investors buying income-producing assets, occupiers buying premises, buyers assembling portfolios — start with a requirement, and the desk works it against the dataset, the open market and any authorised off-market engagements. Owners — holders weighing a disposal, landlords with space to let, estates planning an exit — start with an asset, and the desk works from the documents outward. The two routes share a discipline and end in different places, so the site separates them.
            </p>
          </div>

          <div className="mt-14">
            <IndexRow
              n={1}
              title="For acquirers"
              desc="The invest section: acquisition, capital allocation, income analysis and the mandate that starts a search."
              href="/united-kingdom/invest"
            />
            <IndexRow
              n={2}
              title="For owners"
              desc="The sell section: disposal campaigns, buyer qualification and a confidential consultation route."
              href="/united-kingdom/sell"
              last
            />
          </div>

          <div className={`${BODY} mt-14 max-w-2xl space-y-6`}>
            <p>
              Which door a reader enters is a matter of the instruction, not the asset: the same building can be the subject of an acquisition mandate for one client and a disposal instruction for its owner. The two sections use the same evidence base and the same verification, and an engagement can run both — a disposal and a reinvestment — as separate mandates under the same relationship.
            </p>
            <p>
              The routes are also the clearest statement of who the desk acts for. It acts for the buyer side of a transaction and for the owner side, never for both in the same transaction; the two mandates are kept separate by design, and where a disposal and a reinvestment run together, they run as two instructions under the same relationship, reported separately.
            </p>
            <p>
              Which of the two routes a reader takes is also the first question the desk asks, because the answer determines everything else — the documents read first, the evidence gathered, the disclosure arrangements and the shape of the mandate. A requirement and an asset are different starting points, and the discipline begins by knowing which one is on the table.
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          VIII — RESEARCH AND MARKET INTELLIGENCE
      ═══════════════════════════════════════════════════════════ */}
      <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
        <div className={`${SECTION_PAD} py-24 lg:py-36`}>
          <div className="max-w-2xl">
            <Eyebrow>Evidence</Eyebrow>
            <h2 className={H2}>Research and market intelligence</h2>
            <p className={`${BODY} mt-6`}>
              Where a view needs evidence, the desk points to its{' '}
              <Link href="/united-kingdom/research" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                research
              </Link>{' '}
              rather than improvising figures. The research pages carry sourced, dated work organised by category — investment, commercial property, the main sectors, market reports and economics. The{' '}
              <Link href="/united-kingdom/market-outlook" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                market outlook
              </Link>{' '}
              pages set out how the main United Kingdom markets and sectors are reading at the time of writing, stated as views with their limits visible.
            </p>
            <p className={`${BODY} mt-6`}>The research work is organised into named categories, each with its own page:</p>
            <ul className="tnr mt-4 space-y-3 text-[14px] leading-[1.9] text-[#5A5A5A]">
              {[
                'Investment — capital allocation, income and the analysis behind acquisition decisions.',
                'Commercial property — the market read across the sectors together.',
                'Offices, retail, industrial and residential — the sector-level readings.',
                'Market reports — the periodic views, with their dates and sources stated.',
                'Case studies and economics — the structural background the sector readings rest on.',
              ].map((item) => (
                <li key={item} className="flex gap-4">
                  <span className="mt-[0.85em] h-[1px] w-6 shrink-0 bg-[#C9A87C]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className={`${BODY} mt-6`}>
              Both sections are qualitative by design. Figures are published only where they are sourced and dated, and the sources are named; where the data would not support a figure, the page says so rather than rounding towards a number. Nothing on those pages is a forecast, and nothing on them replaces the analysis a mandate produces for a specific asset against a specific requirement.
            </p>
            <p className={`${BODY} mt-6`}>
              Where a reader needs a number rather than a reading, the honest answer is that the site does not publish one: figures appear on the research pages only where they are sourced and dated, and the outlook pages state views with their limits. The same discipline runs through the mandates — an assumption that cannot be evidenced is written down as an assumption, not rounded into a fact.
            </p>
            <p className={`${BODY} mt-6`}>
              The discipline matters because property analysis fails most often not through error but through substitution — a headline number standing in for the documents. The research section is the desk’s answer: read the sources, note the dates, and weigh what is known against what is assumed.
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          IX — INTERNATIONAL BUYERS
      ═══════════════════════════════════════════════════════════ */}
      <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
        <div className={`${SECTION_PAD} py-24 lg:py-36`}>
          <div className="max-w-2xl">
            <Eyebrow>Cross-border</Eyebrow>
            <h2 className={H2}>International buyers</h2>
            <p className={`${BODY} mt-6`}>
              A material share of the desk’s work is done for clients acquiring from outside the United Kingdom — buyers and investors for whom a purchase adds a jurisdiction, a currency and a tax system they do not know from home. The{' '}
              <Link href="/united-kingdom/international-buyers" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                international buyers
              </Link>{' '}
              section is written for that reader directly. It covers what an international acquisition involves, the jurisdiction rule that determines which law and tax apply, the money and reporting questions, the risks stated plainly and what owning from abroad requires.
            </p>
            <p className={`${BODY} mt-6`}>
              The section links to the{' '}
              <Link href="/united-kingdom/international-buyers/buying-property-in-the-uk" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                buying property in the UK
              </Link>{' '}
              guide, which takes the process stage by stage, and to the{' '}
              <Link href="/united-kingdom/services/international-capital" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                international capital
              </Link>{' '}
              service track, which describes the cross-border work in fuller form. International engagements run on the same terms as domestic ones: mandate-only, KYC and AML verified, with no pooled capital and no regulated financial advice.
            </p>
            <p className={`${BODY} mt-6`}>
              Language and time zones are practical matters the desk is used to working around. Requirements are taken in writing so that nothing depends on a call, and reporting is written so that it can be read at any hour. The same is true of the site itself — the pages a cross-border reader needs most, the jurisdiction rule, the costs and the process, are written to be complete without a conversation.
            </p>
            <p className={`${BODY} mt-6`}>
              Where an international requirement is also a commercial one — an office building, an industrial estate, a mixed-use asset — the sector pages carry the asset-class reading and the location pages carry the market reading, and the desk brings the two together in the analysis a mandate produces.
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          X — HOW AN ENGAGEMENT PROCEEDS (numbered index)
      ═══════════════════════════════════════════════════════════ */}
      <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
        <div className={`${SECTION_PAD} py-24 lg:py-36`}>
          <div className="max-w-2xl">
            <Eyebrow>Process</Eyebrow>
            <h2 className={H2}>How an engagement proceeds</h2>
            <p className={`${BODY} mt-6`}>
              An engagement is a written process from the first conversation to the final report, and the stages are the same whether the instruction is an acquisition, a disposal or a service mandate. Five stages carry it.
            </p>
            <p className={`${BODY} mt-6`}>
              What follows is the sequence as the desk runs it. It is written here in plain terms because a client is entitled to see the shape of the work before instructing it, and because the stages are the same in every engagement the desk runs — only the requirement inside them changes.
            </p>
          </div>

          <div className="mt-14">
            {STEPS.map((s, i) => (
              <IndexRow
                key={s.title}
                n={i + 1}
                title={s.title}
                desc={s.body}
                last={i === STEPS.length - 1}
              />
            ))}
          </div>

          <div className={`${BODY} mt-14 max-w-2xl`}>
            <p>
              The stages are deliberately unspectacular. An engagement that follows them produces a file — requirement, verification, mandate, analysis, documents, report — that the client can read end to end, and that makes the next instruction faster because the relationship already has its record. Nothing in the file depends on trust in place of evidence; the evidence is the file.
            </p>
          </div>

          <KVTable
            className="mt-14"
            rows={[
              { k: 'The requirement', v: 'The client’s instruction in writing: what is sought, where, at what budget and by when. The requirement is the standard the mandate is worked against.' },
              { k: 'Scope and disclosure', v: 'What the mandate covers, what it excludes, and what may be shared, shown or introduced — with off-market engagements named only as their authorisation permits.' },
              { k: 'Reporting', v: 'What the client receives, in what form and at what intervals, with estimates labelled as estimates and assumptions shown alongside them.' },
              { k: 'The record', v: 'The file the engagement produces — requirement, verification, mandate, analysis, documents, report — is the client’s record as much as the desk’s, delivered in a form the client can pass to its own advisers.' },
            ]}
          />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          XI — FAQ (details/summary)
      ═══════════════════════════════════════════════════════════ */}
      <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
        <div className={`${SECTION_PAD} py-24 lg:py-36`}>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-24">
            <div className="lg:col-span-4">
              <Eyebrow>Questions</Eyebrow>
              <h2 className={`${H2} mb-6`}>Frequently asked questions</h2>
              <p className={BODY}>
                The questions below are the ones the desk is asked most often about the United Kingdom practice itself — what it does, how its records are published, what it does not do, and where a reader starts. Where a question needs the detail of a service track or a listing route, the answer names the page that carries it.
              </p>
            </div>

            <div className="lg:col-span-8">
              {FAQS.map((faq) => (
                <details key={faq.question} className="group border-b border-[#E5E2DC] py-6 first:border-t">
                  <summary
                    className={`flex list-none cursor-pointer items-start justify-between gap-4 [&::-webkit-details-marker]:hidden ${FOCUS}`}
                  >
                    <span
                      className={`${SEASONS} text-[17px] leading-snug text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8B7355] md:text-[18px]`}
                    >
                      {faq.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="mt-0.5 text-lg font-light leading-none text-[#8B7355] transition-transform duration-300 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="tnr mt-4 max-w-2xl text-[14px] leading-[1.85] text-[#5A5A5A]">
                    {faq.answer}
                  </p>
                </details>
              ))}

              <p className={`${BODY} mt-10`}>
                The fuller set of questions — about the buying and selling routes, the sectors, the locations and the terms of engagement — is carried on the site-wide{' '}
                <Link href="/united-kingdom/faq" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                  frequently asked questions
                </Link>{' '}
                page. Where a question is not answered anywhere on the site, the contact desk answers it directly, and the answer is added where it belongs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          RELATED PAGES — United Kingdom routes
      ═══════════════════════════════════════════════════════════ */}
      <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
        <div className={`${SECTION_PAD} py-24 lg:py-36`}>
          <div className="max-w-2xl">
            <Eyebrow>United Kingdom routes</Eyebrow>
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