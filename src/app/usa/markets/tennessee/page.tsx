import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialCrumb,
  type EditorialFaq,
  type EditorialSection,
  type EditorialStat,
} from '../../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/markets/tennessee';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Tennessee Commercial Real Estate Advisory | Murivest';
const DESCRIPTION =
  'Mandate-only commercial real estate advisory across Tennessee — Nashville, Memphis, Knoxville and Chattanooga. Healthcare, industrial, multifamily and office mandates for institutions, family offices and private principals.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'Tennessee commercial real estate',
    'Nashville multifamily investment',
    'Nashville healthcare real estate',
    'Memphis industrial real estate',
    'FedEx logistics real estate',
    'Knoxville commercial property',
    'Chattanooga industrial',
    'Tennessee 1031 exchange',
    'institutional real estate advisory Tennessee',
    'family office real estate Tennessee',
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
  { name: 'Tennessee', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: 'No State Income Tax', label: 'Tennessee levies no personal income tax' },
  { value: '4 Markets', label: 'Nashville, Memphis, Knoxville and Chattanooga' },
  { value: 'Healthcare', label: 'Nashville anchors a national hospital and healthcare services cluster' },
  { value: 'Memphis', label: 'FedEx superhub and Mississippi River logistics gateway' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'overview',
    eyebrow: 'Market Overview',
    variant: 'editorial',
    title: 'Healthcare, logistics —',
    titleEm: 'and a manufacturing belt.',
    paragraphs: [
      'Tennessee’s commercial real estate is built on four distinct metropolitan economies. Nashville is a national healthcare capital, home to major hospital operators and healthcare services companies, and has grown into a corporate relocation destination with a deep technology, music, tourism and advanced-manufacturing base. Memphis is one of the most important logistics markets in the world, anchored by FedEx’s superhub, the Mississippi River port and a dense distribution and healthcare cluster. Knoxville combines the University of Tennessee, Oak Ridge National Laboratory and Great Smoky Mountains tourism. Chattanooga has built a modern advanced-manufacturing and logistics economy alongside a revitalised downtown.',
      'The state’s tax environment is a powerful draw. Tennessee levies no personal income tax on wages or investment income, and its business and regulatory posture has attracted corporate headquarters, back-office operations and manufacturing investment. That has supported a substantial multifamily and industrial construction cycle in Nashville and a growing logistics footprint around Memphis, Chattanooga and the I-40 and I-65 corridors.',
      'The cycle also demands discipline. Nashville has absorbed a large pipeline of new apartments, and concessions have appeared in parts of the metro. Healthcare is a concentration risk as well as a strength: hospital systems face reimbursement pressure, labour costs and policy change, and office demand is selective. Severe storms, tornadoes and flooding, insurance costs, and the durability of state and local incentives all belong in the underwriting.',
      'Murivest advises institutions, family offices and private principals on Tennessee acquisitions and exchanges. We source off-market and brokered opportunities, frame the metro, healthcare, logistics, tax and incentive questions before a letter of intent, and coordinate local counsel, lenders and operating partners through closing. Our engagement is mandate-only and advisory; we are not a licensed Tennessee real estate broker or a tax adviser.',
    ],
    atAGlance:
      'Tennessee’s institutional commercial real estate spans Nashville, Memphis, Knoxville and Chattanooga, with Clarksville, Murfreesboro and the Tri-Cities adding regional opportunities. Murivest focuses on multifamily, industrial and logistics, healthcare and medical office, office, hospitality and retail mandates.',
  },
  {
    id: 'metros',
    eyebrow: 'Metro Architecture',
    variant: 'cards',
    title: 'Four metros, four specialisms —',
    titleEm: 'one state.',
    intro:
      'Nashville and Memphis operate on different scales and different drivers, and Knoxville and Chattanooga each have their own anchor institutions. We frame every Tennessee mandate against the specific metro and submarket.',
    cards: [
      {
        tag: 'Nashville core',
        title: 'Healthcare headquarters, entertainment and urban living',
        desc: 'Downtown Nashville, the Gulch and Midtown combine corporate offices, hospitality and high-rise residential. Healthcare headquarters and professional services anchor office demand, while tourism supports hospitality.',
      },
      {
        tag: 'Greater Nashville suburbs',
        title: 'Williamson, Rutherford and Wilson counties',
        desc: 'Affluent suburbs and corporate relocations support multifamily, retail and office demand, while automotive and advanced manufacturing plants sit on the metro’s periphery.',
      },
      {
        tag: 'Memphis',
        title: 'FedEx, the river port and distribution',
        desc: 'The FedEx superhub, Mississippi River port, rail and interstate network make Memphis a premier logistics market. Healthcare, education and the St. Jude research community add steadier demand.',
      },
      {
        tag: 'Knoxville & Oak Ridge',
        title: 'University, national laboratory and tourism',
        desc: 'The University of Tennessee, Oak Ridge National Laboratory and the Great Smoky Mountains support education, technology, energy research and hospitality demand across East Tennessee.',
      },
      {
        tag: 'Chattanooga',
        title: 'Advanced manufacturing and a renewed downtown',
        desc: 'Volkswagen’s plant, a deep supplier base and logistics infrastructure underpin industrial demand, while downtown Chattanooga has become a regional amenity and tourism draw.',
      },
      {
        tag: 'Regional Tennessee',
        title: 'Clarksville, Murfreesboro and the Tri-Cities',
        desc: 'Fort Campbell, Middle Tennessee State University and Eastman in Kingsport anchor regional economies with lower entry pricing and specialist industrial and healthcare opportunities.',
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
      'A directional view of the Tennessee asset classes we see most frequently in mandate discussions. Characterisations are indicative and are not forecasts; every acquisition is underwritten from primary documents.',
    table: {
      caption: 'Exhibit A · Tennessee asset-class lens',
      sideNote: 'Indicative characterisation only',
      columns: ['Asset class', 'Market character', 'Diligence focus'],
      rows: [
        [
          'Multifamily',
          'Deep Nashville demand working through elevated supply; Memphis and Chattanooga at lower basis',
          'Submarket concessions, lease-up, rent-to-income and insurance',
        ],
        [
          'Industrial & logistics',
          'Memphis FedEx and river port, Chattanooga, Nashville and I-40/I-65 corridors',
          'Clear height, tenant credit, rail access, labour and power',
        ],
        [
          'Healthcare & medical office',
          'Nashville healthcare headquarters and hospital systems across the state',
          'Lease structure, physician alignment, reimbursement and system credit',
        ],
        [
          'Office',
          'Nashville urban core and suburbs outperform; older stock requires capital',
          'Lease rollover, amenities, capital expenditure and tenant demand',
        ],
        [
          'Hospitality',
          'Nashville music and tourism, Memphis heritage and Great Smoky Mountains visitation',
          'Operator quality, brand, seasonality and event-driven demand',
        ],
        [
          'Retail',
          'Grocery-anchored and necessity retail in growing suburban corridors',
          'Tenant sales, co-tenancy and redevelopment optionality',
        ],
      ],
      note: 'This exhibit is a general orientation for principals beginning a Tennessee mandate. It is not investment advice, a forecast or an offer of any security, and it should not be relied upon without independent underwriting and local professional advice.',
    },
  },
  {
    id: 'drivers',
    eyebrow: 'Capital & Drivers',
    variant: 'kv',
    title: 'What moves Tennessee pricing —',
    titleEm: 'and what we test first.',
    intro:
      'Tennessee’s advantages are clear. The underwriting task is to avoid paying for the tax story twice and to price the concentration behind healthcare, logistics and manufacturing.',
    rows: [
      {
        k: 'Healthcare systems and services',
        v: 'Nashville’s concentration of hospital operators and healthcare services companies supports office, medical and residential demand. Reimbursement pressure, labour costs and policy change make healthcare a concentration to stress-test rather than a guarantee.',
      },
      {
        k: 'Logistics and FedEx',
        v: 'Memphis is a global logistics gateway, and distribution demand extends along the state’s interstate corridors. We examine tenant concentration, lease expiries, rail and port access and the economics of the facilities that serve them.',
      },
      {
        k: 'Advanced manufacturing',
        v: 'Nissan and General Motors in Middle Tennessee and Volkswagen in Chattanooga anchor a substantial automotive and supplier base. We look through headline employment to capital investment plans, model cycles and supplier demand.',
      },
      {
        k: 'Corporate relocations and talent',
        v: 'Nashville has attracted corporate headquarters, technology and back-office operations, supported by universities and a lower cost of living than the coastal gateways. We test whether relocations are translating into sustained office and residential occupancy.',
      },
      {
        k: 'Taxes and incentives',
        v: 'Tennessee levies no personal income tax, which supports in-migration and exchange demand. The state also uses targeted incentives and grants for large employers, and business, sales and property taxes apply to operating assets. Confirm the current position with a Tennessee tax adviser.',
      },
      {
        k: 'Exchange capital and tourism',
        v: 'Nashville and the Smoky Mountains draw visitors, and Tennessee is a destination for 1031 exchange buyers from higher-tax states. Competition for core multifamily and industrial assets is strong, which is why off-market access and a pre-agreed brief matter.',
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
      'Tennessee is a high-quality growth market. The principal risks are concentration in healthcare and automotive, supply in Nashville and the physical exposure that comes with the state’s climate.',
    cards: [
      {
        title: 'Healthcare policy and system credit',
        desc: 'Healthcare is a major tenant and employer in Nashville. Reimbursement, labour and policy changes can affect hospital systems and medical tenants. We examine lease structures, system credit and physician alignment before underwriting.',
      },
      {
        title: 'Logistics tenant concentration',
        desc: 'Memphis industrial assets can be tied to a small number of large tenants or networks. Test lease expiries, tenant credit, alternative-use value and the depth of the buyer pool for very large facilities.',
      },
      {
        title: 'Multifamily supply and concessions',
        desc: 'Nashville has absorbed a large pipeline of new apartments. Underwrite lease-up pace and concession levels against a stabilised rent roll, and test exit cap rates against transaction evidence.',
      },
      {
        title: 'Severe storms and insurance',
        desc: 'Tornadoes, severe storms and flooding have caused significant losses in parts of Tennessee, and insurance costs have risen. Obtain current bindable quotes, roof and envelope condition reports, and realistic deductibles before removing contingencies.',
      },
      {
        title: 'Incentive durability',
        desc: 'Large employers often receive state and local incentives that support surrounding demand. Those arrangements carry performance, clawback and political risk and should be reviewed with counsel rather than capitalised as permanent.',
      },
      {
        title: 'Execution under a hard clock',
        desc: 'A 1031 buyer cannot extend the 45-day identification or the 180-day closing. Tennessee diligence — tax, incentives, insurance and environmental — takes time, so we begin it before an asset is identified.',
      },
    ],
    quote:
      'Tennessee sells a low-tax address. We underwrite the tenants, the storms and the supply that come with it.',
  },
  {
    id: 'mandate',
    eyebrow: 'The Mandate',
    variant: 'steps',
    title: 'How Murivest works',
    titleEm: 'in Tennessee.',
    intro:
      'Every engagement begins with a written scope and ends with an accountable file. We are advisers and sourcers, not a broker of record, a fund or a tax practice.',
    steps: [
      {
        step: '01',
        title: 'Confidential briefing',
        desc: 'We establish the target asset class, Nashville, Memphis, Knoxville or Chattanooga focus, cheque size, leverage, hold period and any exchange deadline, alongside the client’s tax and legal advisers.',
      },
      {
        step: '02',
        title: 'Written mandate',
        desc: 'Scope, fees, reporting, confidentiality and KYC/AML verification are documented before work begins. Mandates are accepted selectively and only where we believe the brief is achievable.',
      },
      {
        step: '03',
        title: 'Sourcing and screening',
        desc: 'Off-market relationships, operator networks and brokered processes are screened against the brief and presented with underwriting summaries covering tax, concentration and capital needs.',
      },
      {
        step: '04',
        title: 'Execution coordination',
        desc: 'We coordinate local counsel, lenders, insurers, engineers and, where relevant, the qualified intermediary and licensed Tennessee brokers through closing.',
      },
    ],
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'Which Tennessee markets does Murivest cover?',
    answer:
      'We work across Nashville, Memphis, Knoxville and Chattanooga, with selective coverage of Clarksville, Murfreesboro and the Tri-Cities where a mandate supports it. Coverage follows the client’s brief and our ability to diligence the opportunity properly.',
  },
  {
    question: 'Why is Tennessee attractive to institutional real estate capital?',
    answer:
      'Tennessee combines no personal income tax, a central location, a strong healthcare and logistics base, advanced manufacturing and a lower cost of doing business than many coastal states. Nashville and Memphis in particular offer deep, institutionally traded multifamily and industrial markets.',
  },
  {
    question: 'Does Tennessee have a state income tax?',
    answer:
      'Tennessee levies no personal income tax, and its former tax on most investment income was repealed in 2021. The state does levy business, sales and property taxes that affect operating assets and corporate structures. Confirm the current position and your own treatment with a Tennessee tax adviser. Nothing here is tax advice.',
  },
  {
    question: 'How concentrated is Nashville in healthcare?',
    answer:
      'Very concentrated relative to most US metros. Major hospital operators and healthcare services companies are headquartered there, supporting office, medical and residential demand. That concentration is a strength, but reimbursement pressure, labour costs and policy change can affect the sector, so we stress-test healthcare-linked demand.',
  },
  {
    question: 'Why is Memphis important for logistics real estate?',
    answer:
      'Memphis combines FedEx’s world hub, a Mississippi River port, extensive rail and interstate connections and a large healthcare and distribution workforce. It is one of the most important logistics markets in the United States, though large facilities can carry significant tenant concentration risk that needs careful diligence.',
  },
  {
    question: 'What manufacturing employers drive Tennessee industrial demand?',
    answer:
      'Nissan and General Motors in Middle Tennessee and Volkswagen in Chattanooga anchor a substantial automotive and supplier base, alongside other advanced manufacturing. Automotive cycles and electrification are reshaping supply chains, so we look through headline employment to capital investment plans and supplier demand.',
  },
  {
    question: 'Is the Nashville multifamily market oversupplied?',
    answer:
      'Nashville has absorbed a large pipeline of new apartments, and concessions have been evident in some submarkets. Older, well-located assets and supply-constrained pockets look different. We underwrite submarket supply, lease-up pace and rent-to-income rather than relying on metro-wide averages.',
  },
  {
    question: 'How do state and local incentives affect Tennessee real estate?',
    answer:
      'Tennessee has used targeted incentives and grants to attract large employers, which can support surrounding demand for housing, logistics and services. Those arrangements carry performance, clawback and political risk and should be reviewed with counsel. We do not capitalise incentive benefits as permanent in the underwriting.',
  },
  {
    question: 'Is Murivest a licensed Tennessee real estate broker?',
    answer:
      'No. Murivest provides mandate-based commercial real estate advisory and sourcing. Where a transaction requires a licensed Tennessee broker or agent, we work alongside one — just as we work alongside your tax counsel, qualified intermediary and lender. Murivest does not provide tax, legal or investment advice.',
  },
  {
    question: 'How does a Tennessee mandate begin?',
    answer:
      'With a confidential briefing. We discuss your objectives, constraints and timeline, then document a written scope covering mandate parameters, fees, reporting and confidentiality, subject to KYC/AML verification. No engagement proceeds without a signed scope.',
  },
];

const RELATED = [
  { label: 'All US Markets', href: '/usa/markets' },
  { label: 'Healthcare', href: '/usa/properties/healthcare' },
  { label: 'US Multifamily Advisory', href: '/usa/properties/multifamily' },
  { label: 'Industrial & Logistics', href: '/usa/properties/industrial' },
  { label: '1031 Exchange Advisory', href: '/usa/1031-exchange' },
  { label: 'Georgia Market Practice', href: '/usa/markets/georgia' },
  { label: 'North Carolina Market Practice', href: '/usa/markets/north-carolina' },
];

const SOURCES = [
  { label: 'Tennessee Department of Economic and Community Development', href: 'https://www.tn.gov/ecd.html' },
  { label: 'Tennessee Comptroller of the Treasury', href: 'https://comptroller.tn.gov/' },
  { label: 'US Census Bureau — QuickFacts', href: 'https://www.census.gov/quickfacts/' },
];

const NOTICE =
  'This page is general information about the Tennessee commercial real estate market and is not tax, legal or investment advice, nor an offer of any security. Murivest provides mandate-based commercial real estate advisory and sourcing, working alongside the investor’s own advisers and licensed US professionals. All engagements are subject to written scope, KYC/AML verification and confidentiality. Market characterisations are indicative and subject to change.';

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
        name: 'Tennessee',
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
export default function TennesseeMarketPage() {
  return (
    <EditorialPage
      eyebrow="Tennessee · Market Practice"
      title="Healthcare, logistics"
      titleEm="and a manufacturing belt."
      description="Murivest advises institutions, family offices and private principals on Tennessee commercial real estate — multifamily, healthcare, industrial and office across Nashville, Memphis, Knoxville and Chattanooga. Engagements are mandate-only and adviser-coordinated."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="The questions principals and their advisers raise first when they look at Tennessee — and the answers we would give at the briefing table."
      related={RELATED}
      sources={SOURCES}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="Tennessee rewards the prepared buyer."
      closingEm="Begin with a confidential briefing."
      closingDescription="We will map the metros, asset classes and concentration risks that fit your brief — and tell you plainly where supply, healthcare exposure or basis makes an opportunity unworkable."
      primaryLabel="Discuss a Tennessee Mandate"
      primaryHref="/usa/contact"
      secondaryLabel="All US Markets"
      secondaryHref="/usa/markets"
      midCtaTitle="In Nashville and Memphis, the right asset is found before it is broadly marketed."
      midCtaEm="Start the conversation early."
      midCtaLabel="Request a Confidential Briefing"
      midCtaHref="/usa/contact"
      jsonLd={jsonLd}
    />
  );
}
