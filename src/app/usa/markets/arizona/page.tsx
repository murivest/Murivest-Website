import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialCrumb,
  type EditorialFaq,
  type EditorialSection,
  type EditorialStat,
} from '../../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/markets/arizona';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Arizona Commercial Real Estate Advisory | Murivest';
const DESCRIPTION =
  'Mandate-only commercial real estate advisory across Arizona — Phoenix and Tucson multifamily, industrial, data centre and office mandates for institutions, family offices and private principals, with water, power and supply discipline underwritten.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'Arizona commercial real estate',
    'Phoenix multifamily investment',
    'Phoenix industrial real estate',
    'Arizona data centres',
    'Tucson commercial property',
    'Arizona 1031 exchange',
    'institutional real estate advisory Arizona',
    'Phoenix real estate sourcing',
    'family office real estate Arizona',
    'commercial real estate advisory USA',
    'Murivest Group Ltd',
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: 'Murivest Group Ltd',
    locale: 'en_US',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
  robots: {
    index: true,
    follow: true,
    'max-snippet': -1,
    'max-image-preview': 'large',
  },
};

/* ─── DATA ────────────────────────────────────────────────────── */
const CRUMBS: EditorialCrumb[] = [
  { name: 'Home', path: '/' },
  { name: 'United States', path: '/usa' },
  { name: 'Markets', path: '/usa/markets' },
  { name: 'Arizona', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: '2 Metros', label: 'Phoenix and Tucson — plus northern Arizona' },
  { value: '2.5% Flat', label: 'Arizona individual income tax rate' },
  { value: 'Semiconductors', label: 'TSMC and Intel clusters anchor advanced manufacturing' },
  { value: 'Sun Belt', label: 'Sustained domestic in-migration into Greater Phoenix' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'overview',
    eyebrow: 'Market Overview',
    variant: 'editorial',
    title: 'A growth market that has learned',
    titleEm: 'to price its constraints.',
    paragraphs: [
      'Arizona’s commercial real estate story begins with migration. Greater Phoenix has absorbed domestic residents — disproportionately from California and the Pacific Northwest — for more than a decade, and household formation has followed. That has made Phoenix one of the deepest multifamily and industrial markets in the Sun Belt, and it has drawn institutional capital from across the United States and overseas.',
      'The second chapter is industrial policy. Semiconductor fabrication, advanced manufacturing, electric-vehicle supply chains and hyperscale data centres have widened Arizona’s employment base beyond construction, tourism and back-office services. TSMC’s north Phoenix fab and Intel’s Chandler campus anchor a supplier ecosystem that reaches into Goodyear, Buckeye, Queen Creek and Casa Grande. Tucson adds a materially different economy: defence electronics, aerospace, optics, mining and the University of Arizona.',
      'The third chapter is constraint. Water is the defining diligence question in central Arizona, and the regulatory architecture around groundwater and assured water supply differs across Active Management Areas. Power availability now shapes the data-centre and industrial map. Insurance, construction costs and a heavy pipeline of new multifamily supply have each reset assumptions that were reliable in 2021. A credible Arizona underwriting must price all of it.',
      'Murivest advises institutions, family offices and private principals on Arizona acquisitions and exchanges. We source off-market and brokered opportunities, frame the water, power, tax and insurance questions before a letter of intent, and coordinate local counsel, lenders and operating partners through closing. Our engagement is mandate-only and advisory; we are not a licensed Arizona real estate broker or a tax adviser.',
    ],
    atAGlance:
      'Arizona comprises two primary commercial real estate markets — Greater Phoenix (Maricopa County and the surrounding West Valley and East Valley corridors) and Tucson (Pima County) — with niche opportunities in northern Arizona and along the southern border. Murivest focuses on multifamily, industrial, data centre, select office and land mandates, underwritten with explicit water, power and supply analysis.',
  },
  {
    id: 'metros',
    eyebrow: 'Metro Architecture',
    variant: 'cards',
    title: 'One Valley, many submarkets —',
    titleEm: 'and a separate Tucson economy.',
    intro:
      'Greater Phoenix is a grid of distinct submarkets, each with its own rent profile, supply pipeline and buyer pool. Treating the Valley as one market is the most common analytical error we see.',
    cards: [
      {
        tag: 'Central Phoenix',
        title: 'Camelback, Biltmore, Arcadia',
        desc: 'Established, amenity-rich and supply-constrained. Older office and multifamily assets here are repositioning plays as much as income plays, with infill land scarce and entitlements taking time.',
      },
      {
        tag: 'Scottsdale',
        title: 'Paradise Valley and the 101 corridor',
        desc: 'The Valley’s premium retail, office and luxury residential address. Retail and medical office along the Loop 101 corridor trade to local and institutional capital; pricing assumes resilient affluence.',
      },
      {
        tag: 'East Valley',
        title: 'Tempe, Chandler, Gilbert, Mesa',
        desc: 'Technology employment, Arizona State University and the Intel campus support multifamily and office demand. Mesa and Gilbert remain active industrial and data-centre markets where power access is decisive.',
      },
      {
        tag: 'West Valley',
        title: 'Goodyear, Buckeye, Surprise, Peoria',
        desc: 'The Valley’s growth frontier. Large-format industrial, build-to-rent and master-planned residential land dominate; infrastructure and water-assured supply sequencing determine what can actually be built.',
      },
      {
        tag: 'Tucson',
        title: 'Defence, aerospace and the university',
        desc: 'Raytheon, Davis–Monthan Air Force Base and the University of Arizona give Tucson a steadier, lower-basis economy. It offers value relative to Phoenix for patient mandates with local operating expertise.',
      },
      {
        tag: 'Northern Arizona',
        title: 'Flagstaff, Prescott and the high country',
        desc: 'Tourism, education and seasonal demand create niche hospitality and multifamily opportunities. These are smaller, thinner markets where exit liquidity deserves as much attention as the entry case.',
      },
    ],
  },
  {
    id: 'assets',
    eyebrow: 'Asset Classes',
    variant: 'table',
    title: 'Where institutional capital',
    titleEm: 'is leaning.',
    intro:
      'A directional view of the Arizona asset classes we see most frequently in mandate discussions. Characterisations are indicative and are not forecasts; every acquisition is underwritten from primary documents.',
    table: {
      caption: 'Exhibit A · Arizona asset-class lens',
      sideNote: 'Indicative characterisation only',
      columns: ['Asset class', 'Market character', 'Diligence focus'],
      rows: [
        [
          'Multifamily',
          'Deep Phoenix market working through a heavy supply pipeline',
          'Submarket concessions, lease-up, rent-to-income and insurance',
        ],
        [
          'Industrial & logistics',
          'West Valley and Mesa big-box corridors tied to manufacturing reshoring',
          'Power capacity, clear height, tenant credit and land basis',
        ],
        [
          'Data centres',
          'Mesa, Chandler, Goodyear and Buckeye hyperscale and colocation demand',
          'Power availability, water use, zoning and interconnection timeline',
        ],
        [
          'Office',
          'Tempe and Scottsdale outperform; older Central Phoenix needs capital',
          'Lease rollover, amenity, capital expenditure and employee demand',
        ],
        [
          'Retail',
          'Grocery-anchored and high-growth West Valley corridors',
          'Tenant sales, co-tenancy and development optionality',
        ],
        [
          'Land & build-to-rent',
          'Outer-ring residential expansion across the West Valley and Pinal County',
          'Assured water supply, entitlements, lot absorption and construction cost',
        ],
      ],
      note: 'This exhibit is a general orientation for principals beginning an Arizona mandate. It is not investment advice, a forecast or an offer of any security, and it should not be relied upon without independent underwriting and local professional advice.',
    },
  },
  {
    id: 'drivers',
    eyebrow: 'Capital & Drivers',
    variant: 'kv',
    title: 'What moves Arizona pricing —',
    titleEm: 'and what we test first.',
    intro:
      'The Arizona growth narrative is priced into most assets. Our work is to distinguish durable demand from momentum, and to identify the constraints that will govern value through a hold period.',
    rows: [
      {
        k: 'Domestic migration and affordability',
        v: 'Phoenix continues to attract households and employers from higher-cost states. We test whether in-migration is converting into occupancy at a given rent level, not merely into headline population growth.',
      },
      {
        k: 'Semiconductor and advanced manufacturing',
        v: 'TSMC, Intel and a growing supplier network have changed the industrial and housing map of the Valley. We examine the timeline to full employment, the wage profile and whether a submarket’s rents depend on a single plant’s ramp.',
      },
      {
        k: 'Water and assured supply',
        v: 'Groundwater regulation, Colorado River allocations and Assured Water Supply designations vary by Active Management Area. We treat water as a primary underwriting item for land, multifamily and data-centre mandates, and coordinate hydrology and land-use counsel.',
      },
      {
        k: 'Power and utility capacity',
        v: 'For data centres and energy-intensive industry, power availability and interconnection timing can govern the entire business case. We verify utility commitments early rather than assuming they follow zoning.',
      },
      {
        k: 'Insurance and climate exposure',
        v: 'Monsoon wind, hail and flood risk, and wildfire exposure in northern Arizona, have repriced insurance. Current bindable quotes and realistic expense ratios are required before an asset is identified.',
      },
      {
        k: 'Exchange capital from higher-tax states',
        v: 'Arizona’s flat 2.5% individual income tax and quality of life make it a natural destination for 1031 capital from California and the Pacific Northwest. That demand is persistent but price-sensitive, especially in the multifamily sector.',
      },
    ],
  },
  {
    id: 'risk',
    eyebrow: 'Risk & Governance',
    variant: 'dark',
    title: 'The risks we underwrite',
    titleEm: 'before the upside.',
    intro:
      'Arizona can be an excellent market for disciplined capital. It can also punish a buyer who treats population growth as a substitute for underwriting.',
    cards: [
      {
        title: 'Water security and entitlement',
        desc: 'Whether a parcel has an assured water supply, a certificated allocation or access to a municipal system is a legal and technical question. We require documentary evidence and specialist counsel before commitment.',
      },
      {
        title: 'Multifamily supply and concessions',
        desc: 'Phoenix has absorbed a large pipeline of new apartments. Underwrite lease-up pace, concession levels and the depth of the exit buyer pool against a stabilised rent roll, not pro forma rent growth.',
      },
      {
        title: 'Power and interconnection',
        desc: 'Utility capacity for data centres and industrial users is not guaranteed by land ownership. Verify the substation, transmission and interconnection timeline with the utility before contracting.',
      },
      {
        title: 'Insurance and catastrophe',
        desc: 'Wind, hail, flood and wildfire exposure reprice quickly. Obtain current quotes, test deductibles and confirm whether the lender requires additional coverage before removing contingencies.',
      },
      {
        title: 'Construction cost and labour',
        desc: 'Phoenix has been a high-cost construction market with skilled-trade constraints. For value-add and development mandates we stress hard costs and timeline, and prefer fixed-price certainty where possible.',
      },
      {
        title: 'Execution under a hard clock',
        desc: 'A 1031 buyer cannot extend the 45-day identification or the 180-day closing. Water, power and zoning diligence take time in Arizona, so we begin them before an asset goes on the identification list.',
      },
    ],
    quote:
      'In Arizona, growth is the headline and constraint is the story. We underwrite the constraint.',
  },
  {
    id: 'mandate',
    eyebrow: 'The Mandate',
    variant: 'steps',
    title: 'How Murivest works',
    titleEm: 'in Arizona.',
    intro:
      'Every engagement begins with a written scope and ends with an accountable file. We are advisers and sourcers, not a broker of record, a fund or a tax practice.',
    steps: [
      {
        step: '01',
        title: 'Confidential briefing',
        desc: 'We establish the target asset class, Phoenix or Tucson focus, cheque size, leverage, hold period and any exchange deadline, alongside the client’s tax and legal advisers.',
      },
      {
        step: '02',
        title: 'Written mandate',
        desc: 'Scope, fees, reporting, confidentiality and KYC/AML verification are documented before work begins. Mandates are accepted selectively and only where we believe the brief is achievable.',
      },
      {
        step: '03',
        title: 'Sourcing and screening',
        desc: 'Off-market relationships, developer networks and brokered processes are screened against the brief and presented with underwriting summaries, including water, power and insurance findings.',
      },
      {
        step: '04',
        title: 'Execution coordination',
        desc: 'We coordinate local counsel, lenders, insurers, hydrology and utility consultants and, where relevant, the qualified intermediary and licensed Arizona brokers through closing.',
      },
    ],
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'Which Arizona markets does Murivest cover?',
    answer:
      'We focus on Greater Phoenix — including the Central Corridor, Scottsdale, the East Valley and the West Valley — and Tucson, with selective coverage of northern Arizona and Pinal County growth corridors where a mandate supports it. Coverage follows the brief and our ability to diligence the opportunity, not a fixed map.',
  },
  {
    question: 'Why does water matter so much in Arizona real estate?',
    answer:
      'Central Arizona depends on a regulated mix of Colorado River water, groundwater and reclaimed water, and groundwater is managed through Active Management Areas with different rules. Whether a parcel has an assured water supply, a municipal commitment or a certificated allocation affects what can be built and financed. We treat water as a primary diligence item and require documentary evidence and specialist counsel before commitment.',
  },
  {
    question: 'How have semiconductor investments changed the Phoenix market?',
    answer:
      'TSMC’s north Phoenix fab, Intel’s Chandler campus and a growing supplier network have widened the employment base and pulled industrial, housing and retail demand into new corridors. For investors, the question is timing and dependence: we test whether a submarket’s demand is broad-based or tied to a single employer’s ramp schedule and wage profile.',
  },
  {
    question: 'Is the Phoenix multifamily market oversupplied?',
    answer:
      'Parts of the Valley have absorbed a substantial pipeline of new apartments, and concessions have been evident in some submarkets. Older, well-located assets and supply-constrained pockets look different. We underwrite submarket supply, lease-up pace and rent-to-income rather than relying on metro-wide averages.',
  },
  {
    question: 'Does Arizona have a state income tax?',
    answer:
      'Arizona levies a flat individual income tax, which has been set at 2.5% in recent years, alongside a state transaction privilege tax regime that can apply to commercial leasing. Tax law changes, and the treatment of any transaction depends on your own position — take advice from a qualified US tax adviser. Nothing here is tax advice.',
  },
  {
    question: 'Why do California investors buy Arizona property?',
    answer:
      'Lower taxes, lower entry prices, a shorter regulatory path in many municipalities and a familiar climate make Arizona a natural destination for California capital, including 1031 exchange buyers. That demand supports liquidity but also intensifies competition for well-located assets, which is why off-market sourcing matters.',
  },
  {
    question: 'What should investors know about Arizona data centres?',
    answer:
      'Data centres are an important Arizona asset class, but power availability, water use, zoning and interconnection timing are decisive. A site with land and zoning but no utility commitment is not a data-centre site. We verify utility and municipal positions before an opportunity is presented as executable.',
  },
  {
    question: 'How does Murivest source Arizona opportunities?',
    answer:
      'Through off-market relationships with owners, developers and operators, monitoring of brokered processes, and direct outreach aligned to the acquisition brief. Every opportunity is screened for basis, physical condition, tenancy, water and power exposure, insurance and fit with the mandate before it reaches a client.',
  },
  {
    question: 'Is Murivest a licensed Arizona real estate broker?',
    answer:
      'No. Murivest provides mandate-based commercial real estate advisory and sourcing. Where a transaction requires a licensed Arizona broker or agent, we work alongside one — just as we work alongside your tax counsel, qualified intermediary and lender. Murivest does not provide tax, legal or investment advice.',
  },
  {
    question: 'How does an Arizona mandate begin?',
    answer:
      'With a confidential briefing. We discuss your objectives, constraints and timeline, then document a written scope covering mandate parameters, fees, reporting and confidentiality, subject to KYC/AML verification. No engagement proceeds without a signed scope.',
  },
];

const RELATED = [
  { label: 'All US Markets', href: '/usa/markets' },
  { label: 'US Multifamily Advisory', href: '/usa/properties/multifamily' },
  { label: 'Data Centres', href: '/usa/properties/data-centers' },
  { label: '1031 Exchange Advisory', href: '/usa/1031-exchange' },
  { label: 'Nevada Market Practice', href: '/usa/markets/nevada' },
  { label: 'Colorado Market Practice', href: '/usa/markets/colorado' },
];

const SOURCES = [
  { label: 'Arizona Commerce Authority', href: 'https://www.azcommerce.com/' },
  { label: 'Arizona Department of Water Resources', href: 'https://www.azwater.gov/' },
  { label: 'US Census Bureau — QuickFacts', href: 'https://www.census.gov/quickfacts/' },
];

const NOTICE =
  'This page is general information about the Arizona commercial real estate market and is not tax, legal or investment advice, nor an offer of any security. Murivest provides mandate-based commercial real estate advisory and sourcing, working alongside the investor’s own advisers and licensed US professionals. All engagements are subject to written scope, KYC/AML verification and confidentiality. Market characterisations are indicative and subject to change.';

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${URL}#webpage`,
      url: URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: 'en-US',
      dateModified: LAST_REVIEWED,
      isPartOf: { '@type': 'WebSite', name: 'Murivest Group Ltd', url: BASE },
      breadcrumb: { '@id': `${URL}#breadcrumb` },
      about: {
        '@type': 'Place',
        name: 'Arizona',
        containedInPlace: { '@type': 'Country', name: 'United States' },
      },
      publisher: { '@type': 'Organization', name: 'Murivest Group Ltd', url: BASE },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${URL}#breadcrumb`,
      itemListElement: CRUMBS.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        item: `${BASE}${c.path === '/' ? '' : c.path}`,
      })),
    },
    {
      '@type': 'FAQPage',
      '@id': `${URL}#faq`,
      mainEntity: FAQS.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
  ],
};

/* ─── PAGE ────────────────────────────────────────────────────── */
export default function ArizonaMarketPage() {
  return (
    <EditorialPage
      eyebrow="Arizona · Market Practice"
      title="Growth is the headline."
      titleEm="Constraint is the opportunity."
      description="Murivest advises institutions, family offices and private principals on commercial real estate acquisitions and exchanges across Arizona — Greater Phoenix and Tucson, with water, power, supply and insurance underwritten as primary risks rather than footnotes."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="The questions principals and their advisers raise first when they look at Arizona — and the answers we would give at the briefing table."
      related={RELATED}
      sources={SOURCES}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="Arizona rewards the informed."
      closingEm="Begin with a confidential briefing."
      closingDescription="We will map the submarkets, asset classes and constraints that fit your brief — and tell you plainly where water, power or basis makes an opportunity unworkable."
      primaryLabel="Discuss an Arizona Mandate"
      primaryHref="/usa/contact"
      secondaryLabel="All US Markets"
      secondaryHref="/usa/markets"
      midCtaTitle="In Arizona, the diligence you complete before day 45 is the deal."
      midCtaEm="Start the conversation early."
      midCtaLabel="Request a Confidential Briefing"
      midCtaHref="/usa/contact"
      jsonLd={jsonLd}
    />
  );
}
