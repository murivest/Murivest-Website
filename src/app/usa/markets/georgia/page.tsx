import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialCrumb,
  type EditorialFaq,
  type EditorialSection,
  type EditorialStat,
} from '../../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/markets/georgia';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Georgia Commercial Real Estate Advisory | Murivest';
const DESCRIPTION =
  'Mandate-only commercial real estate advisory across Georgia — Atlanta, Savannah, Augusta and the secondary markets. Industrial, multifamily, office, life sciences and film-production real estate mandates for institutions, family offices and private principals.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'Georgia commercial real estate',
    'Atlanta multifamily investment',
    'Atlanta industrial real estate',
    'Savannah port logistics real estate',
    'Midtown Atlanta office',
    'Georgia life sciences real estate',
    'Georgia 1031 exchange',
    'institutional real estate advisory Georgia',
    'family office real estate Atlanta',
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
  { name: 'Georgia', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: 'Busiest Airport', label: 'Hartsfield–Jackson Atlanta International Airport' },
  { value: '3 Markets', label: 'Atlanta, Savannah and Augusta — plus secondary cities' },
  { value: 'Film & TV', label: 'A production hub built on Georgia’s film tax credit' },
  { value: 'Port of Savannah', label: 'Major East Coast container gateway' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'overview',
    eyebrow: 'Market Overview',
    variant: 'editorial',
    title: 'The Southeast’s capital —',
    titleEm: 'and its most diversified economy.',
    paragraphs: [
      'Atlanta is the commercial capital of the Southeast and one of the most institutionally traded real estate markets in the United States. Its economy rests on an unusually broad base: corporate headquarters, the world’s busiest passenger airport, logistics, financial technology, healthcare, higher education, life sciences and a film and television industry that has earned the state the nickname “Hollywood of the South”.',
      'Beyond Atlanta, Georgia has a second growth story along the coast. Savannah hosts one of the fastest-growing container ports in the United States and has attracted substantial advanced-manufacturing investment, including Hyundai’s electric-vehicle metaplant in Bryan County and Gulfstream’s aerospace operations. Augusta adds a cyber, medical and manufacturing economy anchored by Fort Eisenhower and the Savannah River region. Athens, Macon, Columbus and Valdosta contribute university, defence and manufacturing demand.',
      'The current cycle requires nuance. Atlanta has absorbed a significant pipeline of new apartments, and rent concessions have appeared in parts of the metro. Office demand has diverged sharply: Midtown and select amenity-rich nodes continue to attract technology, life-sciences and professional tenants, while older suburban and downtown product faces a longer road. Industrial land along the I-75, I-85 and I-20 corridors remains scarce where infrastructure is in place. Property taxes, regional water and transport capacity, and the durability of state incentives all deserve explicit underwriting.',
      'Murivest advises institutions, family offices and private principals on Georgia acquisitions and exchanges. We source off-market and brokered opportunities, frame the metro, tax, incentive and physical questions before a letter of intent, and coordinate local counsel, lenders and operating partners through closing. Our engagement is mandate-only and advisory; we are not a licensed Georgia real estate broker or a tax adviser.',
    ],
    atAGlance:
      'Georgia’s institutional commercial real estate is concentrated in metropolitan Atlanta, with Savannah and coastal Georgia, Augusta and the secondary cities of Athens, Macon, Columbus and Valdosta adding distinct opportunities. Murivest focuses on industrial and logistics, multifamily, office, life sciences, retail and film-production real estate mandates.',
  },
  {
    id: 'metros',
    eyebrow: 'Metro Architecture',
    variant: 'cards',
    title: 'Atlanta is a constellation —',
    titleEm: 'and Georgia is more than Atlanta.',
    intro:
      'From Midtown to the port of Savannah, Georgia’s submarkets have distinct employment drivers and buyer pools. We frame every mandate against the specific node before a property is introduced.',
    cards: [
      {
        tag: 'Midtown Atlanta',
        title: 'Technology, life sciences and urban office',
        desc: 'Midtown has become the centre of Atlanta’s technology, life-sciences and creative economy, supported by Georgia Tech, Emory and a deep amenity base. It leads the metro’s office and laboratory demand.',
      },
      {
        tag: 'Buckhead & Perimeter',
        title: 'Corporate office and affluent retail',
        desc: 'Established corporate and financial office nodes surrounded by affluent residential catchments. Asset quality and amenity matter more than ever as tenants consolidate into the best buildings.',
      },
      {
        tag: 'Industrial corridors',
        title: 'I-75, I-85, I-20 and the airport',
        desc: 'Atlanta’s logistics spine stretches from Hartsfield–Jackson north along I-75 and I-85 toward Gainesville and I-20 east toward Madison. Infill sites with power and labour access are increasingly scarce.',
      },
      {
        tag: 'Savannah & Coastal Georgia',
        title: 'Port, aerospace and EV manufacturing',
        desc: 'The Port of Savannah, Gulfstream and the Hyundai metaplant in Bryan County are reshaping the coastal economy. Industrial land, workforce housing and logistics assets follow the port’s growth.',
      },
      {
        tag: 'Augusta',
        title: 'Cyber, medical and manufacturing',
        desc: 'Fort Eisenhower, Augusta University’s health system and advanced manufacturing give Augusta a specialised economy that trades at a lower basis than Atlanta.',
      },
      {
        tag: 'Secondary cities',
        title: 'Athens, Macon, Columbus, Valdosta',
        desc: 'University, defence and manufacturing employment across Robins Air Force Base, Fort Moore and regional universities support niche industrial and multifamily opportunities.',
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
      'A directional view of the Georgia asset classes we see most frequently in mandate discussions. Characterisations are indicative and are not forecasts; every acquisition is underwritten from primary documents.',
    table: {
      caption: 'Exhibit A · Georgia asset-class lens',
      sideNote: 'Indicative characterisation only',
      columns: ['Asset class', 'Market character', 'Diligence focus'],
      rows: [
        [
          'Industrial & logistics',
          'Atlanta and Savannah port-linked distribution remain institutionally favoured',
          'Clear height, tenant credit, power, labour and land basis',
        ],
        [
          'Multifamily',
          'Deep Atlanta demand working through a substantial supply pipeline',
          'Submarket concessions, lease-up, rent-to-income and insurance',
        ],
        [
          'Office',
          'Midtown outperforms; suburban and older downtown stock requires capital',
          'Lease rollover, amenities, capital expenditure and tenant demand',
        ],
        [
          'Life sciences',
          'Midtown, Emory and Georgia Tech research clusters are expanding',
          'Laboratory fit-out, tenant funding, affiliation and lease structure',
        ],
        [
          'Retail',
          'Grocery-anchored and necessity retail in affluent suburban corridors',
          'Tenant sales, co-tenancy and infill redevelopment optionality',
        ],
        [
          'Film & production real estate',
          'Soundstages and production campuses supported by the state film incentive',
          'Operator credit, incentive durability, lease terms and alternative use',
        ],
      ],
      note: 'This exhibit is a general orientation for principals beginning a Georgia mandate. It is not investment advice, a forecast or an offer of any security, and it should not be relied upon without independent underwriting and local professional advice.',
    },
  },
  {
    id: 'drivers',
    eyebrow: 'Capital & Drivers',
    variant: 'kv',
    title: 'What moves Georgia pricing —',
    titleEm: 'and what we test first.',
    intro:
      'Georgia’s advantages are durable, but several are policy-dependent. Our work is to separate structural demand from incentives that can change.',
    rows: [
      {
        k: 'Corporate headquarters and the airport',
        v: 'Atlanta’s corporate base and Hartsfield–Jackson’s connectivity support office, hotel and logistics demand across the metro. We examine tenant concentration and lease rollover rather than assuming that headquarters presence protects older buildings.',
      },
      {
        k: 'Port of Savannah and advanced manufacturing',
        v: 'Savannah’s container growth and the Hyundai metaplant and supplier network have created a new industrial and housing corridor along the coast. We test whether demand is durable beyond the initial construction phase and whether infrastructure can keep pace.',
      },
      {
        k: 'Film, entertainment and creative economy',
        v: 'Georgia’s film tax credit has built a substantial production ecosystem of soundstages, post-production and support businesses. Because the incentive is a policy instrument, we underwrite operator credit and alternative-use value rather than capitalising the credit in perpetuity.',
      },
      {
        k: 'Universities, research and talent',
        v: 'Georgia Tech, Emory, the University of Georgia and the state’s research alliances supply talent and anchor life-sciences and technology clusters. We examine funding and lease structures for laboratory and innovation-space mandates.',
      },
      {
        k: 'Property tax and local incentives',
        v: 'Georgia’s income tax has been on a downward path in recent years, while local property taxes and reassessments in fast-appreciating Atlanta districts are material. Abatements and development incentives can change the arithmetic; confirm their terms and durability with local counsel.',
      },
      {
        k: 'Exchange capital and in-migration',
        v: 'Atlanta is a major destination for 1031 exchange buyers from higher-tax states, drawn by diversified employment and relative affordability. Competition for core multifamily and industrial assets is strong, which is why off-market access and a pre-agreed brief matter.',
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
      'Georgia is a high-quality growth market where the principal risks are supply, policy and the cost of bringing older assets up to current tenant expectations.',
    cards: [
      {
        title: 'Multifamily supply and concessions',
        desc: 'Atlanta has absorbed a large pipeline of new apartments. Underwrite lease-up pace and concession levels against a stabilised rent roll, and test exit cap rates against real transaction evidence.',
      },
      {
        title: 'Office divergence',
        desc: 'Midtown and select nodes continue to attract tenants, while older suburban and downtown buildings face structural demand questions. Conversion or repositioning cases need honest capital and timeline assumptions.',
      },
      {
        title: 'Film incentive policy',
        desc: 'Film-production real estate depends on a state tax credit that legislatures can amend. Underwrite operator credit, lease terms and the asset’s value as a general industrial or studio space without the incentive.',
      },
      {
        title: 'Property tax reassessment',
        desc: 'Fast-appreciating Atlanta districts can see material reassessments, and rates vary by county and municipality. Model taxes on the post-closing value and confirm any abatement or special assessment with local counsel.',
      },
      {
        title: 'Infrastructure and water',
        desc: 'Metro Atlanta’s transport congestion and water supply affect development capacity and tenant location decisions. For land and large-scale mandates, confirm utility, sewer and water capacity with the relevant authority.',
      },
      {
        title: 'Execution under a hard clock',
        desc: 'A 1031 buyer cannot extend the 45-day identification or the 180-day closing. Georgia diligence — zoning, tax, environmental and incentive documents — takes time, so we begin it before an asset is identified.',
      },
    ],
    quote:
      'Atlanta offers scale. Savannah offers momentum. Neither offers a discount for optimism.',
  },
  {
    id: 'mandate',
    eyebrow: 'The Mandate',
    variant: 'steps',
    title: 'How Murivest works',
    titleEm: 'in Georgia.',
    intro:
      'Every engagement begins with a written scope and ends with an accountable file. We are advisers and sourcers, not a broker of record, a fund or a tax practice.',
    steps: [
      {
        step: '01',
        title: 'Confidential briefing',
        desc: 'We establish the target asset class, Atlanta or coastal focus, cheque size, leverage, hold period and any exchange deadline, alongside the client’s tax and legal advisers.',
      },
      {
        step: '02',
        title: 'Written mandate',
        desc: 'Scope, fees, reporting, confidentiality and KYC/AML verification are documented before work begins. Mandates are accepted selectively and only where we believe the brief is achievable.',
      },
      {
        step: '03',
        title: 'Sourcing and screening',
        desc: 'Off-market relationships, operator networks and brokered processes are screened against the brief and presented with underwriting summaries covering tax, incentives and capital needs.',
      },
      {
        step: '04',
        title: 'Execution coordination',
        desc: 'We coordinate local counsel, lenders, insurers, engineers and, where relevant, the qualified intermediary and licensed Georgia brokers through closing.',
      },
    ],
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'Which Georgia markets does Murivest cover?',
    answer:
      'We work across metropolitan Atlanta, Savannah and coastal Georgia, Augusta and the secondary cities of Athens, Macon, Columbus and Valdosta where a mandate supports it. Coverage follows the client’s brief and our ability to diligence the opportunity properly, not a fixed map.',
  },
  {
    question: 'Why is Atlanta attractive to institutional real estate capital?',
    answer:
      'Atlanta combines a broad corporate base, the world’s busiest passenger airport, deep logistics infrastructure, leading universities, a growing technology and life-sciences sector and a comparatively affordable cost of doing business. It is one of the most liquid markets in the Southeast, which supports both entry and exit.',
  },
  {
    question: 'How important is Hartsfield–Jackson to Atlanta real estate?',
    answer:
      'It is central. The airport supports corporate headquarters, convention and hospitality demand, and one of the country’s largest logistics clusters. For industrial and office mandates, we examine connectivity to the airport and the surrounding freight network as part of the location analysis.',
  },
  {
    question: 'What is the investment case for Savannah and coastal Georgia?',
    answer:
      'The Port of Savannah, Gulfstream’s aerospace operations and Hyundai’s Bryan County metaplant and supplier network have created a growing industrial and residential corridor. The opportunity is real, but it depends on port volumes, manufacturing ramp schedules and infrastructure capacity, which we underwrite explicitly.',
  },
  {
    question: 'How should investors view Georgia’s film tax credit?',
    answer:
      'The film incentive has built a substantial production ecosystem, but tax credits are policy instruments that legislatures can amend. Film-production real estate should be underwritten on operator credit, lease terms and alternative-use value, not on the assumption that the incentive will remain unchanged for the hold period.',
  },
  {
    question: 'Is the Atlanta multifamily market oversupplied?',
    answer:
      'Atlanta has worked through a substantial pipeline of new apartments, and concessions have been evident in some submarkets. Older, well-located assets and supply-constrained pockets look different. We underwrite submarket supply, lease-up pace and rent-to-income rather than relying on metro-wide averages.',
  },
  {
    question: 'What is happening in Atlanta’s office market?',
    answer:
      'Demand has diverged sharply. Midtown and select amenity-rich nodes continue to attract technology, life-sciences and professional tenants, while older suburban and downtown product faces structural demand questions and requires capital. We underwrite lease rollover, amenity and repositioning cost before presenting an office opportunity.',
  },
  {
    question: 'How does Georgia tax property and income?',
    answer:
      'Georgia’s individual income tax has been reduced in stages in recent years, while property taxes are levied locally and reassessment in fast-appreciating districts can be material. Local incentives and abatements vary by jurisdiction. Confirm the current position and your own treatment with a Georgia tax adviser. Nothing here is tax advice.',
  },
  {
    question: 'Is Murivest a licensed Georgia real estate broker?',
    answer:
      'No. Murivest provides mandate-based commercial real estate advisory and sourcing. Where a transaction requires a licensed Georgia broker or agent, we work alongside one — just as we work alongside your tax counsel, qualified intermediary and lender. Murivest does not provide tax, legal or investment advice.',
  },
  {
    question: 'How does a Georgia mandate begin?',
    answer:
      'With a confidential briefing. We discuss your objectives, constraints and timeline, then document a written scope covering mandate parameters, fees, reporting and confidentiality, subject to KYC/AML verification. No engagement proceeds without a signed scope.',
  },
];

const RELATED = [
  { label: 'All US Markets', href: '/usa/markets' },
  { label: 'Industrial & Logistics', href: '/usa/properties/industrial' },
  { label: 'US Multifamily Advisory', href: '/usa/properties/multifamily' },
  { label: 'Office Advisory', href: '/usa/properties/office' },
  { label: '1031 Exchange Advisory', href: '/usa/1031-exchange' },
  { label: 'Florida Market Practice', href: '/usa/markets/florida' },
  { label: 'North Carolina Market Practice', href: '/usa/markets/north-carolina' },
];

const SOURCES = [
  { label: 'Georgia Department of Economic Development', href: 'https://georgia.org/' },
  { label: 'Georgia Ports Authority', href: 'https://gaports.com/' },
  { label: 'US Census Bureau — QuickFacts', href: 'https://www.census.gov/quickfacts/' },
];

const NOTICE =
  'This page is general information about the Georgia commercial real estate market and is not tax, legal or investment advice, nor an offer of any security. Murivest provides mandate-based commercial real estate advisory and sourcing, working alongside the investor’s own advisers and licensed US professionals. All engagements are subject to written scope, KYC/AML verification and confidentiality. Market characterisations are indicative and subject to change.';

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
        name: 'Georgia',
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
export default function GeorgiaMarketPage() {
  return (
    <EditorialPage
      eyebrow="Georgia · Market Practice"
      title="The Southeast’s capital,"
      titleEm="and its most diversified economy."
      description="Murivest advises institutions, family offices and private principals on Georgia commercial real estate — industrial, multifamily, office, life sciences and film-production assets across Atlanta, Savannah, Augusta and the secondary markets. Engagements are mandate-only and adviser-coordinated."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="The questions principals and their advisers raise first when they look at Georgia — and the answers we would give at the briefing table."
      related={RELATED}
      sources={SOURCES}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="Georgia rewards the prepared buyer."
      closingEm="Begin with a confidential briefing."
      closingDescription="We will map the metros, asset classes and policy exposures that fit your brief — and tell you plainly where supply, incentives or basis makes an opportunity unworkable."
      primaryLabel="Discuss a Georgia Mandate"
      primaryHref="/usa/contact"
      secondaryLabel="All US Markets"
      secondaryHref="/usa/markets"
      midCtaTitle="In Georgia, the right asset is found before the process begins."
      midCtaEm="Start the conversation early."
      midCtaLabel="Request a Confidential Briefing"
      midCtaHref="/usa/contact"
      jsonLd={jsonLd}
    />
  );
}
