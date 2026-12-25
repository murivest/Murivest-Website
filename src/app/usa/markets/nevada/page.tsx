import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialCrumb,
  type EditorialFaq,
  type EditorialSection,
  type EditorialStat,
} from '../../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/markets/nevada';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Nevada Commercial Real Estate Advisory | Murivest';
const DESCRIPTION =
  'Mandate-only commercial real estate advisory across Nevada — Las Vegas, Reno–Sparks and the data-centre and industrial corridors. Multifamily, industrial, hospitality and data-centre mandates for institutions, family offices and private principals.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'Nevada commercial real estate',
    'Las Vegas multifamily investment',
    'Las Vegas hospitality real estate',
    'Reno industrial real estate',
    'Nevada data centres',
    'Tahoe Reno Industrial Center',
    'Nevada 1031 exchange',
    'institutional real estate advisory Nevada',
    'family office real estate Nevada',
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
  { name: 'Nevada', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: 'No State Income Tax', label: 'Nevada levies no personal income tax' },
  { value: '2 Metros', label: 'Las Vegas and Reno–Sparks, plus rural Nevada' },
  { value: 'Gaming & Hospitality', label: 'Las Vegas remains a global tourism and convention centre' },
  { value: 'Data Centres', label: 'Reno–Tahoe and Storey County clusters anchor the sector' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'overview',
    eyebrow: 'Market Overview',
    variant: 'editorial',
    title: 'Two economies, one state —',
    titleEm: 'and a shared constraint.',
    paragraphs: [
      'Nevada is best understood as two distinct commercial real estate markets. Las Vegas is a global tourism, gaming and convention economy that has diversified into logistics, healthcare, technology and professional services. Reno–Sparks is a smaller, fast-growing distribution, advanced-manufacturing and data-centre market that serves northern California and the Mountain West, anchored by the Tahoe–Reno Industrial Center in Storey County.',
      'Both economies have expanded well beyond their historical stereotypes. Las Vegas has built a substantial industrial base serving the Southwest and has attracted corporate back-office and technology operations alongside its resort corridor. Reno has become one of the most important data-centre markets in the country, drawn by power, land and a favourable business climate, and the surrounding counties host major logistics and manufacturing campuses.',
      'The shared constraint is resources. Southern Nevada depends on the Colorado River and careful water management, and both metros face questions of power capacity, land availability and infrastructure as data-centre and industrial demand accelerates. Much of Nevada is federally owned, so developable land is allocated through a deliberate process. Tourism cyclicality, construction cost and a thin local labour pool for specialised trades are recurring features of the underwriting.',
      'Murivest advises institutions, family offices and private principals on Nevada acquisitions and exchanges. We source off-market and brokered opportunities, frame the water, power, land and tax questions before a letter of intent, and coordinate local counsel, lenders and operating partners through closing. Our engagement is mandate-only and advisory; we are not a licensed Nevada real estate broker or a tax adviser.',
    ],
    atAGlance:
      'Nevada’s institutional commercial real estate is concentrated in Las Vegas and Clark County and the Reno–Sparks and Storey County corridor, with rural markets such as Elko, Carson City and Mesquite adding niche opportunities. Murivest focuses on multifamily, industrial and logistics, data centres, hospitality and gaming-related real estate, retail and land mandates.',
  },
  {
    id: 'metros',
    eyebrow: 'Metro Architecture',
    variant: 'cards',
    title: 'Resort corridor, valley suburbs,',
    titleEm: 'and the northern industrial belt.',
    intro:
      'Las Vegas and Reno are not a single market any more than they are a single economy. We frame every Nevada mandate against the specific corridor, its infrastructure and its buyer pool.',
    cards: [
      {
        tag: 'Las Vegas Strip & Resort Corridor',
        title: 'Hospitality, gaming and convention',
        desc: 'The Strip and its surrounding resort corridor are a global destination underpinned by convention demand, entertainment and event calendars. Hospitality assets here require specialist operator and brand diligence.',
      },
      {
        tag: 'Las Vegas Valley suburbs',
        title: 'Summerlin, Henderson, North Las Vegas',
        desc: 'Master-planned communities and growth corridors support multifamily, retail and medical office demand. Employment diversification into healthcare, technology and logistics has widened the resident base.',
      },
      {
        tag: 'Las Vegas industrial',
        title: 'North Las Vegas and the Apex corridor',
        desc: 'Warehousing, distribution and manufacturing users serve the Southwest and California markets. Sites with rail, power and freeway access command a premium, and entitlement timelines vary.',
      },
      {
        tag: 'Reno–Sparks',
        title: 'Distribution, technology and downtown renewal',
        desc: 'Reno distributes to northern California and the Mountain West and has attracted technology and back-office employers. Downtown and midtown are small but active multifamily and mixed-use markets.',
      },
      {
        tag: 'Storey County & TRIC',
        title: 'Tahoe–Reno Industrial Center',
        desc: 'The Tahoe–Reno Industrial Center hosts large-scale data centres, advanced manufacturing and logistics campuses, including Tesla’s Gigafactory. Power, water and rail access define the value of every parcel.',
      },
      {
        tag: 'Rural Nevada',
        title: 'Elko, Carson City, Mesquite',
        desc: 'Gold mining, state government and border-adjacent growth create niche industrial, retail and hospitality opportunities. These markets are smaller and more specialist, and exit liquidity matters.',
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
      'A directional view of the Nevada asset classes we see most frequently in mandate discussions. Characterisations are indicative and are not forecasts; every acquisition is underwritten from primary documents.',
    table: {
      caption: 'Exhibit A · Nevada asset-class lens',
      sideNote: 'Indicative characterisation only',
      columns: ['Asset class', 'Market character', 'Diligence focus'],
      rows: [
        [
          'Multifamily',
          'Las Vegas and Reno growth supported by in-migration and relative affordability',
          'Submarket supply, concessions, rent-to-income and insurance',
        ],
        [
          'Industrial & logistics',
          'Las Vegas and Reno distribution serving the Southwest and northern California',
          'Clear height, tenant credit, power, rail and labour availability',
        ],
        [
          'Data centres',
          'Reno–Tahoe and Storey County clusters with hyperscale and colocation demand',
          'Power capacity, water, interconnection, zoning and incentives',
        ],
        [
          'Hospitality & gaming',
          'Las Vegas resort corridor supported by conventions, entertainment and events',
          'Operator quality, brand, event calendar and capital reserves',
        ],
        [
          'Retail',
          'Grocery-anchored and necessity retail in valley growth corridors',
          'Tenant sales, co-tenancy and development optionality',
        ],
        [
          'Land & development',
          'Federal land allocations and master-planned corridors',
          'Entitlements, water, power, infrastructure and construction cost',
        ],
      ],
      note: 'This exhibit is a general orientation for principals beginning a Nevada mandate. It is not investment advice, a forecast or an offer of any security, and it should not be relied upon without independent underwriting and local professional advice.',
    },
  },
  {
    id: 'drivers',
    eyebrow: 'Capital & Drivers',
    variant: 'kv',
    title: 'What moves Nevada pricing —',
    titleEm: 'and what we test first.',
    intro:
      'Nevada’s tax advantage and resource constraints are both well known. Our work is to price the cyclicality and the infrastructure dependencies that sit beneath them.',
    rows: [
      {
        k: 'Tourism, conventions and events',
        v: 'Las Vegas hospitality and gaming demand depends on visitation, convention calendars and discretionary spending. We examine operator quality, brand affiliation and the resilience of non-gaming revenue before underwriting hospitality assets.',
      },
      {
        k: 'Logistics and the California border',
        v: 'Both Las Vegas and Reno serve as distribution platforms for California and the Southwest. We test tenant concentration, freight costs and whether a lease’s economics survive a slower trade environment.',
      },
      {
        k: 'Data centres and power',
        v: 'Reno–Tahoe and Storey County have become leading data-centre markets, but power availability and interconnection timelines are the gating factors. A site without a utility commitment is not a data-centre opportunity.',
      },
      {
        k: 'Water and land',
        v: 'Southern Nevada relies on the Colorado River and a tightly managed water system, while most Nevada land is federally owned. Water allocation, land auctions and infrastructure sequencing determine what can be developed and when.',
      },
      {
        k: 'Taxes and business climate',
        v: 'Nevada has no personal income tax and a comparatively light regulatory posture, although it levies a commerce tax on gross receipts and property tax rules include abatement features that should be confirmed for any acquisition. Take Nevada tax advice on your own position.',
      },
      {
        k: 'Exchange capital from California',
        v: 'Nevada is a natural destination for 1031 exchange buyers leaving California and other high-tax states, particularly in Reno and Las Vegas. That demand supports liquidity, but competition for core assets is strong and price-sensitive.',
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
      'Nevada can deliver strong outcomes for disciplined capital. The market’s history is also a reminder that concentration and resource constraints deserve respect.',
    cards: [
      {
        title: 'Water security',
        desc: 'Southern Nevada’s water supply is carefully managed but finite. For development and large-scale mandates, confirm water availability, allocation and conservation requirements with the relevant authority before commitment.',
      },
      {
        title: 'Power and interconnection',
        desc: 'Data centres and energy-intensive industry depend on utility capacity that is not created by zoning. Verify substation, transmission and interconnection timelines with the utility before contracting.',
      },
      {
        title: 'Tourism cyclicality',
        desc: 'Las Vegas hospitality and gaming assets are exposed to visitation and discretionary spending cycles. Stress-test cash flows against a meaningful downturn in convention and leisure demand.',
      },
      {
        title: 'Supply and construction',
        desc: 'Las Vegas multifamily and industrial have absorbed significant new supply, and specialised labour and construction costs can surprise. Underwrite lease-up, concessions and hard costs with local advisers.',
      },
      {
        title: 'Insurance and climate',
        desc: 'Wildfire exposure in and around Reno and the Sierra foothills, extreme heat and wind can affect insurance costs and building operations. Obtain current bindable quotes before removing contingencies.',
      },
      {
        title: 'Execution under a hard clock',
        desc: 'A 1031 buyer cannot extend the 45-day identification or the 180-day closing. Nevada diligence — water, power, land use, utility commitments — takes time, so we begin it before an asset is identified.',
      },
    ],
    quote:
      'Nevada sells tax advantage. We underwrite water, power and the visitor economy.',
  },
  {
    id: 'mandate',
    eyebrow: 'The Mandate',
    variant: 'steps',
    title: 'How Murivest works',
    titleEm: 'in Nevada.',
    intro:
      'Every engagement begins with a written scope and ends with an accountable file. We are advisers and sourcers, not a broker of record, a fund or a tax practice.',
    steps: [
      {
        step: '01',
        title: 'Confidential briefing',
        desc: 'We establish the target asset class, Las Vegas or Reno focus, cheque size, leverage, hold period and any exchange deadline, alongside the client’s tax and legal advisers.',
      },
      {
        step: '02',
        title: 'Written mandate',
        desc: 'Scope, fees, reporting, confidentiality and KYC/AML verification are documented before work begins. Mandates are accepted selectively and only where we believe the brief is achievable.',
      },
      {
        step: '03',
        title: 'Sourcing and screening',
        desc: 'Off-market relationships, operator networks and brokered processes are screened against the brief and presented with underwriting summaries covering water, power and capital needs.',
      },
      {
        step: '04',
        title: 'Execution coordination',
        desc: 'We coordinate local counsel, lenders, insurers, utility consultants and, where relevant, the qualified intermediary and licensed Nevada brokers through closing.',
      },
    ],
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'Which Nevada markets does Murivest cover?',
    answer:
      'We focus on Las Vegas and Clark County, Reno–Sparks and the Storey County industrial corridor, with selective coverage of Elko, Carson City and Mesquite where a mandate supports it. Coverage follows the client’s brief and our ability to diligence the opportunity properly.',
  },
  {
    question: 'Why do investors choose Nevada?',
    answer:
      'No personal income tax, a comparatively light regulatory environment, proximity to California markets and fast-growing Las Vegas and Reno economies make Nevada attractive to both residents and capital. The state also has real resource and infrastructure constraints, so the case depends on sector, location and infrastructure certainty.',
  },
  {
    question: 'Is water a constraint for Nevada real estate?',
    answer:
      'It is a material consideration, especially in Southern Nevada, which relies on the Colorado River and a carefully managed water system. Water availability, allocation and conservation requirements can affect development, landscaping and building operations. We treat water as a primary diligence item and confirm the position with the relevant authority before commitment.',
  },
  {
    question: 'What is driving Reno’s data-centre market?',
    answer:
      'Power, land, fibre connectivity and a business-friendly environment have drawn hyperscale and colocation operators to Storey County and the surrounding corridor, alongside advanced manufacturing and logistics. The key diligence question is utility capacity and interconnection timing; land and zoning alone do not make a data-centre site.',
  },
  {
    question: 'How dependent is Las Vegas on tourism?',
    answer:
      'Tourism, gaming and conventions remain central to the Las Vegas economy, though employment has diversified into logistics, healthcare, technology and professional services. Hospitality assets remain exposed to visitation and discretionary spending cycles, which we stress-test explicitly. Other asset classes benefit from the broader diversification.',
  },
  {
    question: 'Does Nevada have a state income tax?',
    answer:
      'Nevada levies no personal income tax, which is a major attraction for residents and exchange buyers. It does impose a commerce tax on certain business gross receipts and other levies, and property tax rules include abatement features. Confirm the current position and your own treatment with a Nevada tax adviser. Nothing here is tax advice.',
  },
  {
    question: 'Why are California investors active in Nevada?',
    answer:
      'Proximity, lower taxes, relative affordability and strong growth in Reno and Las Vegas make Nevada a natural destination for California capital, including 1031 exchange buyers. Competition for well-located assets is strong, which is why off-market sourcing and a pre-agreed brief matter.',
  },
  {
    question: 'Is the Las Vegas multifamily market oversupplied?',
    answer:
      'Las Vegas has absorbed significant new apartment supply, and concessions have been evident in some submarkets. Older, well-located assets and supply-constrained pockets look different. We underwrite submarket supply, lease-up pace and rent-to-income rather than relying on metro-wide averages.',
  },
  {
    question: 'Is Murivest a licensed Nevada real estate broker?',
    answer:
      'No. Murivest provides mandate-based commercial real estate advisory and sourcing. Where a transaction requires a licensed Nevada broker or agent, we work alongside one — just as we work alongside your tax counsel, qualified intermediary and lender. Murivest does not provide tax, legal or investment advice.',
  },
  {
    question: 'How does a Nevada mandate begin?',
    answer:
      'With a confidential briefing. We discuss your objectives, constraints and timeline, then document a written scope covering mandate parameters, fees, reporting and confidentiality, subject to KYC/AML verification. No engagement proceeds without a signed scope.',
  },
];

const RELATED = [
  { label: 'All US Markets', href: '/usa/markets' },
  { label: 'Hospitality', href: '/usa/properties/hospitality' },
  { label: 'Data Centres', href: '/usa/properties/data-centers' },
  { label: 'US Multifamily Advisory', href: '/usa/properties/multifamily' },
  { label: '1031 Exchange Advisory', href: '/usa/1031-exchange' },
  { label: 'Arizona Market Practice', href: '/usa/markets/arizona' },
  { label: 'California Market Practice', href: '/usa/markets/california' },
];

const SOURCES = [
  { label: 'Nevada Governor’s Office of Economic Development', href: 'https://goed.nv.gov/' },
  { label: 'Southern Nevada Water Authority', href: 'https://www.snwa.com/' },
  { label: 'US Census Bureau — QuickFacts', href: 'https://www.census.gov/quickfacts/' },
];

const NOTICE =
  'This page is general information about the Nevada commercial real estate market and is not tax, legal or investment advice, nor an offer of any security. Murivest provides mandate-based commercial real estate advisory and sourcing, working alongside the investor’s own advisers and licensed US professionals. All engagements are subject to written scope, KYC/AML verification and confidentiality. Market characterisations are indicative and subject to change.';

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
        name: 'Nevada',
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
export default function NevadaMarketPage() {
  return (
    <EditorialPage
      eyebrow="Nevada · Market Practice"
      title="Tax advantage is the invitation."
      titleEm="Resource discipline is the underwriting."
      description="Murivest advises institutions, family offices and private principals on Nevada commercial real estate — multifamily, industrial, hospitality and data-centre mandates across Las Vegas, Reno–Sparks and the Storey County corridor. Engagements are mandate-only and adviser-coordinated."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="The questions principals and their advisers raise first when they look at Nevada — and the answers we would give at the briefing table."
      related={RELATED}
      sources={SOURCES}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="Nevada rewards the prepared buyer."
      closingEm="Begin with a confidential briefing."
      closingDescription="We will map the metros, asset classes and resource dependencies that fit your brief — and tell you plainly where water, power or basis makes an opportunity unworkable."
      primaryLabel="Discuss a Nevada Mandate"
      primaryHref="/usa/contact"
      secondaryLabel="All US Markets"
      secondaryHref="/usa/markets"
      midCtaTitle="In Nevada, the utility and water diligence can make or break the deal."
      midCtaEm="Start it before day 45."
      midCtaLabel="Request a Confidential Briefing"
      midCtaHref="/usa/contact"
      jsonLd={jsonLd}
    />
  );
}
