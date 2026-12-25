import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialCrumb,
  type EditorialFaq,
  type EditorialSection,
  type EditorialStat,
} from '../../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/markets/california';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'California Commercial Real Estate Advisory | Murivest';
const DESCRIPTION =
  'Mandate-only commercial real estate advisory across California — Los Angeles, the Bay Area, San Diego and the Inland Empire. Industrial, life sciences, multifamily and repositioning mandates for institutions, family offices and private principals.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'California commercial real estate',
    'Los Angeles multifamily investment',
    'San Francisco Bay Area real estate',
    'San Diego life sciences real estate',
    'Inland Empire industrial',
    'California 1031 exchange',
    'institutional real estate advisory California',
    'California real estate sourcing',
    'family office real estate California',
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
  { name: 'California', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: '4 Markets', label: 'Los Angeles, Bay Area, San Diego, Inland Empire' },
  { value: '3 Ports', label: 'Los Angeles, Long Beach and Oakland container gateways' },
  { value: '13.3% Top', label: 'California top marginal individual income tax rate' },
  { value: '3 Clusters', label: 'Life sciences across the Bay Area, San Diego and Los Angeles' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'overview',
    eyebrow: 'Market Overview',
    variant: 'editorial',
    title: 'The most complex market in America —',
    titleEm: 'and still the deepest.',
    paragraphs: [
      'California is not one real estate market so much as a set of adjacent economies with different employers, different politics and different capital. Los Angeles is a global gateway of entertainment, trade, healthcare and logistics. The Bay Area concentrates technology, venture capital and life sciences. San Diego pairs biotechnology with defence and tourism. The Inland Empire is one of the largest logistics markets in the world. Orange County, Sacramento and the Central Valley each add their own character.',
      'The state’s challenges are genuine and well documented. Housing costs push residents and employers toward Texas, Arizona, Nevada and the Southeast. Hybrid work has left older office product structurally impaired. Entitlement is slow and litigious, rent regulation is layered, insurance is expensive and the state’s tax structure resets property tax basis at sale. None of this is a reason for an institutional investor to ignore California. It is a reason to underwrite it properly.',
      'Because California is a high-cost, high-tax jurisdiction, it also exports capital. A Californian owner selling an appreciated apartment building or industrial park faces a top marginal state income tax rate, local transfer taxes and a property tax reassessment. Many of those owners become 1031 exchange buyers in Texas, Arizona, Nevada and the Southeast — and the state tracks deferred gain when replacement property is acquired elsewhere. Understanding both the inbound and outbound flows is part of how we advise in California.',
      'Murivest advises institutions, family offices and private principals on California acquisitions, dispositions and exchange mandates. We focus on sectors where California still leads — industrial and logistics, life sciences, supply-constrained multifamily and selective value-add office — and we coordinate the local legal, entitlement, tax and operating expertise a California transaction requires. Engagements are mandate-only and advisory; we are not a licensed California real estate broker or a tax adviser.',
    ],
    atAGlance:
      'California covers four principal institutional markets — Los Angeles County, the San Francisco Bay Area, San Diego County and the Inland Empire — plus Orange County, Sacramento and the Central Valley. Murivest sources and advises on industrial, life sciences, multifamily, office and select retail and development mandates, with explicit attention to rent regulation, property tax reassessment, transfer taxes and exchange tracking.',
  },
  {
    id: 'metros',
    eyebrow: 'Metro Architecture',
    variant: 'cards',
    title: 'Six markets, six capital stories —',
    titleEm: 'one state.',
    intro:
      'From Silicon Valley to the Inland Empire, California’s submarkets can be in different phases of their own cycles. We frame every California mandate against the specific employment base, regulatory regime and buyer pool of each market.',
    cards: [
      {
        tag: 'Los Angeles',
        title: 'Gateway, entertainment and trade',
        desc: 'A sprawling market of multifamily, retail, healthcare and industrial submarkets, with the Ports of Los Angeles and Long Beach to the south. Pricing is deep but highly selective by product type and location.',
      },
      {
        tag: 'Orange County',
        title: 'Corporate and coastal affluence',
        desc: 'Office, medical, retail and multifamily in a market with a strong corporate base and high barriers to entry. It often trades at a premium to Los Angeles for comparable product.',
      },
      {
        tag: 'San Francisco & Peninsula',
        title: 'Technology and life sciences capital',
        desc: 'A dense urban market where office values have reset and life sciences, healthcare and well-located multifamily continue to attract institutional capital. Basis and capital expenditure dominate the underwriting.',
      },
      {
        tag: 'Silicon Valley',
        title: 'Innovation economy at scale',
        desc: 'San Jose, Santa Clara, Palo Alto and adjacent cities combine technology employment, venture capital and some of the strongest industrial and R&D demand in the country.',
      },
      {
        tag: 'San Diego',
        title: 'Biotech, defence and coastal living',
        desc: 'Life sciences clustering in Torrey Pines, UTC and Carlsbad, defence and maritime employment, and a housing shortage support multifamily and laboratory demand. Supply is constrained by geography and regulation.',
      },
      {
        tag: 'Inland Empire',
        title: 'The logistics engine',
        desc: 'Riverside and San Bernardino counties form one of the largest industrial markets in the United States, tied to the ports and the regional consumer economy, with housing demand at a lower basis than the coast.',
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
      'A directional view of the California asset classes we see most frequently in mandate discussions. Characterisations are indicative and are not forecasts; every acquisition is underwritten from primary documents.',
    table: {
      caption: 'Exhibit A · California asset-class lens',
      sideNote: 'Indicative characterisation only',
      columns: ['Asset class', 'Market character', 'Diligence focus'],
      rows: [
        [
          'Industrial & logistics',
          'Inland Empire, Central Valley and port-adjacent corridors remain institutionally favoured',
          'Clear height, tenant credit, rent rollover, power and truck court capacity',
        ],
        [
          'Life sciences & R&D',
          'Bay Area, San Diego and Los Angeles clusters with constrained lab supply',
          'Tenant fit-out, lab infrastructure, rollover and funding interdependence',
        ],
        [
          'Multifamily',
          'Supply-constrained coastal markets and more affordable inland corridors',
          'Rent regulation, property tax reassessment, insurance and capex',
        ],
        [
          'Office',
          'Structural reset in older stock; flight to quality and conversion potential',
          'Lease rollover, capital expenditure, entitlements and adaptive reuse feasibility',
        ],
        [
          'Retail',
          'Neighbourhood, grocery and street retail in dense, affluent catchments',
          'Tenant sales, co-tenancy, local approvals and redevelopment optionality',
        ],
        [
          'Land & development',
          'Infill residential, industrial and mixed-use sites with long entitlement paths',
          'CEQA, local zoning, utility capacity, construction cost and timeline',
        ],
      ],
      note: 'This exhibit is a general orientation for principals beginning a California mandate. It is not investment advice, a forecast or an offer of any security, and it should not be relied upon without independent underwriting and local professional advice.',
    },
  },
  {
    id: 'drivers',
    eyebrow: 'Capital & Drivers',
    variant: 'kv',
    title: 'What moves California pricing —',
    titleEm: 'and what we test first.',
    intro:
      'California is a market where policy and tax are not background conditions. They are direct inputs to cash flow, exit value and the arithmetic of an exchange.',
    rows: [
      {
        k: 'Technology and venture capital',
        v: 'The Bay Area remains the centre of the US technology economy, and each cycle reshapes office demand and housing affordability. We test tenant concentration and whether a submarket’s demand is tied to a narrow segment of the technology sector.',
      },
      {
        k: 'Life sciences and research funding',
        v: 'Biotechnology and pharmaceutical employment supports laboratory and medical office demand in San Diego, the Bay Area and Los Angeles. Tenant funding, government research budgets and lease rollover are material to the durability of that demand.',
      },
      {
        k: 'Ports and global trade',
        v: 'The Ports of Los Angeles and Long Beach, and the Port of Oakland, anchor the state’s logistics complex. We examine trade volumes, tenant concentration and the age and efficiency of industrial stock.',
      },
      {
        k: 'Housing affordability and policy',
        v: 'High housing costs drive out-migration and support ongoing political pressure for rent regulation and tenant protections. We review state and local ordinances, including local rent caps and just-cause rules, before underwriting rent growth.',
      },
      {
        k: 'Property tax reassessment and transfer taxes',
        v: 'Proposition 13 limits increases for a held property, but a sale generally resets assessed value to the purchase price, and city and county transfer taxes can be substantial — Los Angeles’ so-called mansion tax applies to larger transfers. Model both in basis and in any exchange arithmetic.',
      },
      {
        k: 'Outbound 1031 capital',
        v: 'California owners selling appreciated assets often exchange into Texas, Arizona, Nevada or the Southeast for lower taxes and higher yields. California generally tracks deferred gain when the replacement property is outside the state, so outbound exchanges require early tax advice and careful reporting.',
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
      'An institutional approach to California accepts the state’s complexity and prices it. The most common failures are regulatory and tax surprises that should have been identified before the letter of intent.',
    cards: [
      {
        title: 'Entitlement and CEQA',
        desc: 'Development and repositioning can be delayed by environmental review and local approval processes. We map entitlement risk, likely challenges and the timeline before a site is introduced as executable.',
      },
      {
        title: 'Rent regulation and tenant law',
        desc: 'Statewide rent caps and local ordinances, including just-cause and rent-control rules, restrict revenue assumptions. We confirm the regime governing each property and stress-test rent growth within it.',
      },
      {
        title: 'Property tax and transfer tax',
        desc: 'Proposition 13 resets on sale, and local transfer taxes — including Los Angeles’ larger-transfer surtax — affect both basis and exchange arithmetic. We model the post-closing position, not the seller’s.',
      },
      {
        title: 'Insurance, wildfire and seismic',
        desc: 'Wildfire exposure, earthquake risk and a stressed insurance market can materially change operating costs and lender requirements. Current bindable quotes and structural reports are required before contingencies are removed.',
      },
      {
        title: 'Office structural demand',
        desc: 'Hybrid work has impaired older office product. Flight to quality, conversion to residential or life sciences and lower-basis acquisitions can work, but they require honest assumptions on capital cost and leasing pace.',
      },
      {
        title: 'Execution under a hard clock',
        desc: 'A 1031 buyer cannot extend the 45-day identification or the 180-day closing. California diligence — environmental, rent regulation, entitlement, insurance — takes time, so we begin it before an asset is identified.',
      },
    ],
    quote:
      'California is not expensive because it is California. It is expensive because of specifics — and the specifics can be underwritten.',
  },
  {
    id: 'mandate',
    eyebrow: 'The Mandate',
    variant: 'steps',
    title: 'How Murivest works',
    titleEm: 'in California.',
    intro:
      'Every engagement begins with a written scope and ends with an accountable file. We are advisers and sourcers, not a broker of record, a fund or a tax practice.',
    steps: [
      {
        step: '01',
        title: 'Confidential briefing',
        desc: 'We establish the target asset class, market, cheque size, leverage, hold period and any exchange objective, alongside the client’s tax and legal advisers.',
      },
      {
        step: '02',
        title: 'Written mandate',
        desc: 'Scope, fees, reporting, confidentiality and KYC/AML verification are documented before work begins. Mandates are accepted selectively and only where we believe the brief is achievable.',
      },
      {
        step: '03',
        title: 'Sourcing and screening',
        desc: 'Off-market relationships, operator networks and brokered processes are screened against the brief and presented with underwriting summaries covering tax, regulation and capital needs.',
      },
      {
        step: '04',
        title: 'Execution coordination',
        desc: 'We coordinate local counsel, entitlement consultants, lenders, insurers, environmental advisers and, where relevant, the qualified intermediary and licensed California brokers through closing.',
      },
    ],
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'Which California markets does Murivest cover?',
    answer:
      'We work across Los Angeles County, Orange County, the San Francisco Bay Area — including the Peninsula and Silicon Valley — San Diego County and the Inland Empire, with selective coverage of Sacramento and the Central Valley. Coverage follows the client’s brief and our ability to diligence the opportunity properly.',
  },
  {
    question: 'Why should institutional investors still look at California?',
    answer:
      'California remains the largest state economy in the United States, with deep capital markets, global ports, leading technology and life-sciences clusters and high barriers to new supply in many submarkets. The state is expensive and heavily regulated, but those characteristics also protect incumbent assets. The case depends on sector, submarket and entry basis, not on a blanket view of the state.',
  },
  {
    question: 'How does Proposition 13 affect a California acquisition?',
    answer:
      'Proposition 13 limits annual increases in assessed value for property that does not change ownership, but a sale generally triggers reassessment at the purchase price. A buyer should underwrite property taxes on the post-closing assessed value rather than the seller’s historical bill, and should confirm any exclusions or special assessments with a California property tax adviser.',
  },
  {
    question: 'What rent regulations apply to California multifamily?',
    answer:
      'California has a statewide rent cap and just-cause framework for many residential properties, and several cities impose stricter local rent control and eviction rules. The regime depends on the property’s age, location and type. We confirm the applicable rules and stress-test revenue growth within them before an asset is identified.',
  },
  {
    question: 'What are the transfer taxes on a California sale?',
    answer:
      'California imposes documentary transfer taxes at the county level, and cities may add their own. Los Angeles also applies a significant surtax to larger property transfers. Because transfer taxes affect net proceeds, basis and the arithmetic of an exchange, they should be modelled early with counsel and a qualified intermediary.',
  },
  {
    question: 'How does California treat a 1031 exchange into another state?',
    answer:
      'California generally continues to track deferred gain when a California relinquished property is exchanged for replacement property located outside the state, and the Franchise Tax Board requires reporting in the year of a later disposition. This does not prevent the exchange, but it makes early California tax advice essential — particularly for owners considering Texas, Arizona, Nevada or the Southeast.',
  },
  {
    question: 'Is the California office market investable?',
    answer:
      'Selectively. Older office buildings face structural demand questions, but well-located Class A assets, life-science conversions and lower-basis repositioning can be compelling where the entry price reflects the capital required. We underwrite lease rollover, conversion cost and entitlement timeline before presenting an office opportunity.',
  },
  {
    question: 'How does Murivest approach life sciences real estate?',
    answer:
      'Life-science assets require specialist diligence: laboratory infrastructure, tenant fit-out, funding sources, lease structures and the concentration of demand in a few clusters. We work with technical consultants and local counsel to test whether a property can serve laboratory or research users, and we do not treat a general office building as lab space without evidence.',
  },
  {
    question: 'Is Murivest a licensed California real estate broker?',
    answer:
      'No. Murivest provides mandate-based commercial real estate advisory and sourcing. Where a transaction requires a licensed California broker or agent, we work alongside one — just as we work alongside your tax counsel, qualified intermediary and lender. Murivest does not provide tax, legal or investment advice.',
  },
  {
    question: 'How does a California mandate begin?',
    answer:
      'With a confidential briefing. We discuss your objectives, constraints and timeline, then document a written scope covering mandate parameters, fees, reporting and confidentiality, subject to KYC/AML verification. No engagement proceeds without a signed scope.',
  },
];

const RELATED = [
  { label: 'All US Markets', href: '/usa/markets' },
  { label: 'Industrial & Logistics', href: '/usa/properties/industrial' },
  { label: 'Life Sciences', href: '/usa/properties/life-sciences' },
  { label: 'US Multifamily Advisory', href: '/usa/properties/multifamily' },
  { label: '1031 Exchange Advisory', href: '/usa/1031-exchange' },
  { label: 'Arizona Market Practice', href: '/usa/markets/arizona' },
  { label: 'Nevada Market Practice', href: '/usa/markets/nevada' },
];

const SOURCES = [
  { label: 'California Governor’s Office of Business and Economic Development', href: 'https://business.ca.gov/' },
  { label: 'California Franchise Tax Board', href: 'https://www.ftb.ca.gov/' },
  { label: 'US Census Bureau — QuickFacts', href: 'https://www.census.gov/quickfacts/' },
];

const NOTICE =
  'This page is general information about the California commercial real estate market and is not tax, legal or investment advice, nor an offer of any security. Murivest provides mandate-based commercial real estate advisory and sourcing, working alongside the investor’s own advisers and licensed US professionals. All engagements are subject to written scope, KYC/AML verification and confidentiality. Market characterisations are indicative and subject to change.';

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
        name: 'California',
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
export default function CaliforniaMarketPage() {
  return (
    <EditorialPage
      eyebrow="California · Market Practice"
      title="The deepest market in America"
      titleEm="rewards precision, not conviction."
      description="Murivest advises institutions, family offices and private principals on California commercial real estate — industrial, life sciences, multifamily and selective repositioning across Los Angeles, the Bay Area, San Diego and the Inland Empire. Engagements are mandate-only and adviser-coordinated."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="The questions principals and their advisers raise first when they look at California — and the answers we would give at the briefing table."
      related={RELATED}
      sources={SOURCES}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="California is complicated."
      closingEm="That is where advisory earns its keep."
      closingDescription="Begin with a confidential briefing. We will map the sectors, submarkets and regulatory realities that fit your brief — and tell you plainly where the entry basis does not justify the risk."
      primaryLabel="Discuss a California Mandate"
      primaryHref="/usa/contact"
      secondaryLabel="All US Markets"
      secondaryHref="/usa/markets"
      midCtaTitle="California rewards the buyer who has done the work before the deadline."
      midCtaEm="Let us start early."
      midCtaLabel="Request a Confidential Briefing"
      midCtaHref="/usa/contact"
      jsonLd={jsonLd}
    />
  );
}
