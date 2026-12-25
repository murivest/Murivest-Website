import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialCrumb,
  type EditorialFaq,
  type EditorialSection,
  type EditorialStat,
} from '../../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/markets/texas';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Texas Commercial Real Estate Advisory | Murivest';
const DESCRIPTION =
  'Mandate-only commercial real estate advisory across Texas — Dallas–Fort Worth, Houston, Austin and San Antonio. Institutional sourcing, underwriting and 1031 coordination for family offices, institutions and private principals.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'Texas commercial real estate',
    'Dallas Fort Worth multifamily',
    'Houston commercial property',
    'Austin real estate investment',
    'San Antonio industrial',
    'Texas 1031 exchange',
    'institutional real estate advisory Texas',
    'Texas multifamily sourcing',
    'family office real estate Texas',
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
  { name: 'Texas', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: '4 Metros', label: 'Dallas–Fort Worth, Houston, Austin, San Antonio' },
  { value: 'No State Income Tax', label: 'Texas levies no personal income tax' },
  { value: '2nd Most Populous', label: 'State in the United States' },
  { value: '3 Pillars', label: 'Energy, technology and advanced manufacturing' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'overview',
    eyebrow: 'Market Overview',
    variant: 'editorial',
    title: 'One state, four markets —',
    titleEm: 'and four different conversations.',
    paragraphs: [
      'Texas is not a single real estate market. It is four metropolitan economies that happen to share a flag, a governor and a reputation for growth. Dallas–Fort Worth is the institutionally traded core, with the deepest buyer pool and the broadest corporate base. Houston is a global energy, healthcare and port economy whose submarkets can move in opposite directions. Austin is a technology and life-sciences city working through a supply cycle. San Antonio is the steady, lower-basis market anchored by military installations, healthcare and logistics.',
      'For an institutional or family-office investor, that fragmentation is the opportunity. A mandate that specifies “Texas” has not yet specified anything. The underwriting question is which metro, which submarket, which vintage and which operating partner — and whether the entry basis leaves room for the risks that Texas genuinely carries: property tax reassessment, insurance cost and, in some submarkets, new supply.',
      'The structural case is well rehearsed. Texas is the second-most-populous state in the Union, has no personal income tax, has added residents faster than almost any other state for more than a decade, and spreads its employment across energy, technology, advanced manufacturing, defence, healthcare and logistics rather than depending on a single cycle. Corporate relocations to DFW and Austin have deepened the office and executive-housing base; semiconductor and electric-vehicle investment has widened the industrial map beyond the ports and rail corridors.',
      'Murivest advises on the part of Texas investing that is hardest to buy: access to the right assets before they are broadly marketed, underwriting that survives the state’s tax and insurance realities, and execution that holds to a written mandate. We work on a mandate-only basis, alongside the client’s own tax, legal and financing advisers, and we are not a licensed Texas real estate broker or a tax adviser.',
    ],
    atAGlance:
      'Texas covers four major metropolitan markets — Dallas–Fort Worth, Houston, Austin and San Antonio — plus a long tail of secondary cities such as El Paso, McAllen, Lubbock and Tyler. Murivest sources and advises on multifamily, industrial, office, select retail and healthcare-related property across the state, with KYC/AML verification, written scope and confidentiality as standard.',
  },
  {
    id: 'metros',
    eyebrow: 'Metro Architecture',
    variant: 'cards',
    title: 'Four metros, four distinct',
    titleEm: 'underwriting conversations.',
    intro:
      'The same economic tailwinds do not produce the same asset quality in each city. We frame every Texas mandate against metro-level employment, supply and capital depth before a single property is introduced.',
    cards: [
      {
        tag: 'Dallas–Fort Worth',
        title: 'The institutional core',
        desc: 'A polycentric metro with corporate headquarters, DFW International Airport and the Alliance logistics corridor. Multifamily and industrial assets here trade to the deepest national buyer pool in the state, and pricing reflects that liquidity.',
      },
      {
        tag: 'Houston',
        title: 'Cyclical depth, submarket spread',
        desc: 'Energy, the Texas Medical Center and the Port of Houston underpin demand. The Woodlands, Katy, the Energy Corridor and inner-loop submarkets can tell very different stories in the same quarter, which is where disciplined selection earns its fee.',
      },
      {
        tag: 'Austin',
        title: 'Innovation at a maturing point',
        desc: 'Technology and life sciences built one of the country’s fastest-growing metros. Supply has since caught up in several submarkets, so rent-growth assumptions and concession levels deserve more scrutiny than headline population figures.',
      },
      {
        tag: 'San Antonio',
        title: 'Defensive stability',
        desc: 'Military installations, healthcare and logistics give San Antonio a steadier employment profile and a lower entry basis. It suits mandates that prioritise occupancy resilience and income over aggressive growth.',
      },
      {
        tag: 'The I-35 Corridor',
        title: 'Connective industrial and residential tissue',
        desc: 'The corridor linking Austin and San Antonio is absorbing logistics, build-to-rent and workforce housing as both metros expand. Land and development mandates here depend on municipal entitlement timelines.',
      },
      {
        tag: 'Secondary markets',
        title: 'El Paso, McAllen, Lubbock, Tyler',
        desc: 'Border trade, agriculture, energy services and reshoring are creating niche opportunities outside the big four. These markets reward local operating partners and careful liquidity analysis more than national brand recognition.',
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
      'A directional view of the Texas asset classes we see most frequently in mandate discussions. Characterisations are indicative and are not forecasts; every acquisition is underwritten from primary documents.',
    table: {
      caption: 'Exhibit A · Texas asset-class lens',
      sideNote: 'Indicative characterisation only',
      columns: ['Asset class', 'Market character', 'Diligence focus'],
      rows: [
        [
          'Multifamily',
          'Deepest and most liquid sector across all four metros',
          'Submarket supply, rent-to-income, insurance and property tax reassessment',
        ],
        [
          'Industrial & logistics',
          'DFW and Houston sit among the busiest US industrial markets',
          'Clear height, tenant credit, rollover and power availability',
        ],
        [
          'Office',
          'Divergent — flight to quality alongside lower-basis repositioning',
          'Lease rollover, capital expenditure, amenity and transit context',
        ],
        [
          'Retail',
          'Grocery-anchored and necessity retail in growth corridors',
          'Tenant sales, co-tenancy, and redevelopment optionality',
        ],
        [
          'Healthcare & medical office',
          'Expanding health systems across Houston, Dallas and San Antonio',
          'Physician alignment, lease structure and reimbursement exposure',
        ],
        [
          'Build-to-rent & land',
          'Follows household formation into outer-ring growth corridors',
          'Entitlements, lot absorption, construction cost and exit depth',
        ],
      ],
      note: 'This exhibit is a general orientation for principals beginning a Texas mandate. It is not investment advice, a forecast or an offer of any security, and it should not be relied upon without independent underwriting and local professional advice.',
    },
  },
  {
    id: 'drivers',
    eyebrow: 'Capital & Drivers',
    variant: 'kv',
    title: 'What moves Texas pricing —',
    titleEm: 'and what we test first.',
    intro:
      'Texas tailwinds are real, but they are priced. Our job is to separate the drivers that persist through a hold period from the ones already reflected in the asking price.',
    rows: [
      {
        k: 'Population and household formation',
        v: 'Texas has added residents faster than almost any other state for more than a decade, and domestic migration continues to favour its metro areas. We test whether a submarket’s renter demand is broad-based or dependent on a single employer or price tier.',
      },
      {
        k: 'Corporate relocation and headquarters',
        v: 'DFW and Austin have captured financial, technology and back-office relocations for years. We examine lease expirations, sublease overhang and the actual cost differential that keeps tenants in place.',
      },
      {
        k: 'Energy and the transition',
        v: 'Houston is no longer a pure oil-price proxy, but energy capital expenditure still ripples through office, industrial and housing demand. We stress-test Houston cash flows against a lower-for-longer energy scenario.',
      },
      {
        k: 'Property tax and insurance',
        v: 'No state income tax is not the same as a low-tax transaction. Texas property tax rates are comparatively high and appraisal districts can move values toward sale price; wind, hail and flood exposure reprices insurance. Both belong in the underwriting, not the footnotes.',
      },
      {
        k: 'Debt and capital markets',
        v: 'Agency multifamily lenders, regional banks, debt funds and life companies all lend in Texas, but selectivity has risen. We map financing options early because lender timing is often the binding constraint on a closing.',
      },
      {
        k: 'The 1031 exchange buyer',
        v: 'Texas is a magnet for exchange capital from California, the Northeast and the Midwest. That competition is persistent, which is why off-market access and a pre-agreed acquisition brief matter more here than auction-process stamina.',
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
      'An institutional approach to Texas is less about believing the growth story than about pricing the specific ways a Texas asset can disappoint.',
    cards: [
      {
        title: 'Property tax reassessment',
        desc: 'Appraisal districts may reset taxable value toward the purchase price. Model the post-closing tax burden rather than the seller’s legacy basis, and stress a higher assessed value in year two.',
      },
      {
        title: 'Insurance and catastrophe',
        desc: 'Wind, hail and flood exposure can reprice coastal and central Texas assets sharply. Obtain current, bindable quotes before identification; a stale insurance assumption can erase the yield case.',
      },
      {
        title: 'Construction and supply',
        desc: 'Austin and parts of DFW have absorbed significant new supply. Test concession levels, lease-up timelines and the depth of the exit buyer pool, not only the stabilised rent roll.',
      },
      {
        title: 'Energy cyclicality',
        desc: 'Houston’s Class B office and older industrial stock remain sensitive to energy-sector employment. Underwrite tenant credit and rollover against a sustained period of lower capital spending.',
      },
      {
        title: 'Entitlement and utility capacity',
        desc: 'Municipal permitting, water and power capacity differ by city and county. For development, build-to-rent and data-centre-adjacent mandates, entitlement timelines are a principal risk, not a formality.',
      },
      {
        title: 'Execution under a hard clock',
        desc: 'A 1031 buyer cannot extend the 45-day identification or the 180-day closing. We pre-clear title, lender, insurance and property-condition items before an asset goes on the identification list.',
      },
    ],
    quote:
      'Texas rewards the prepared buyer and exposes the impatient one. The diligence is the deal.',
  },
  {
    id: 'mandate',
    eyebrow: 'The Mandate',
    variant: 'steps',
    title: 'How Murivest works',
    titleEm: 'in Texas.',
    intro:
      'Every engagement begins with a written scope and ends with an accountable file. We are advisers and sourcers, not a broker of record, a fund or a tax practice.',
    steps: [
      {
        step: '01',
        title: 'Confidential briefing',
        desc: 'We establish the target asset class, metro preferences, cheque size, leverage, hold period and any exchange deadline, alongside the client’s tax and legal advisers.',
      },
      {
        step: '02',
        title: 'Written mandate',
        desc: 'Scope, fees, reporting, confidentiality and KYC/AML verification are documented before work begins. Mandates are accepted selectively and only where we believe the brief is achievable.',
      },
      {
        step: '03',
        title: 'Sourcing and screening',
        desc: 'Off-market relationships, operator networks and brokered processes are screened against the brief and presented with underwriting summaries, not brochure figures.',
      },
      {
        step: '04',
        title: 'Execution coordination',
        desc: 'We coordinate local counsel, lenders, insurers, inspectors and, where relevant, the qualified intermediary and licensed Texas brokers through closing and post-closing stabilisation.',
      },
    ],
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'Which Texas markets does Murivest cover?',
    answer:
      'We work across Dallas–Fort Worth, Houston, Austin and San Antonio, and evaluate secondary markets such as El Paso, McAllen, Lubbock and Tyler where a mandate and a credible local operating partner support it. Coverage is driven by the client’s brief and our ability to diligence the opportunity properly, not by a national map.',
  },
  {
    question: 'Does Texas have a state income tax?',
    answer:
      'Texas levies no personal income tax, which is one reason it attracts both residents and exchange buyers. It does levy a franchise tax on many businesses, and property taxes are comparatively high. None of this is tax advice; your tax adviser should model the full position, including state of residence and any out-of-state exchange implications.',
  },
  {
    question: 'Why is Texas attractive to 1031 exchange buyers?',
    answer:
      'No personal income tax, sustained population growth, diversified employment and a deep pool of institutional-quality multifamily and industrial assets make Texas a natural destination for exchange capital, particularly from California and the Northeast. Competition from exchange buyers is persistent, so a 45-day identification window should be met with a pre-built pipeline rather than a search started on day one.',
  },
  {
    question: 'How does Murivest source Texas opportunities?',
    answer:
      'Through a combination of off-market relationships with owners, developers and operators, monitoring of brokered processes, and direct outreach that follows the acquisition brief. Every opportunity is screened for basis, physical condition, tenancy, tax and insurance exposure, and fit with the mandate before it is presented to a client.',
  },
  {
    question: 'Is Murivest a licensed Texas real estate broker?',
    answer:
      'No. Murivest provides mandate-based commercial real estate advisory and sourcing. Where a transaction requires a licensed Texas broker or agent, we work alongside one — just as we work alongside your tax counsel, qualified intermediary and lender. Murivest does not provide tax, legal or investment advice.',
  },
  {
    question: 'What property taxes should investors expect in Texas?',
    answer:
      'There is no single rate. Property taxes are levied by overlapping local jurisdictions and depend on the county, city, school district and any special districts, and appraisal districts may reassess toward the transaction price. We treat post-closing tax reassessment as a core underwriting sensitivity and encourage buyers to obtain a tax consultant’s estimate before closing.',
  },
  {
    question: 'Is the Texas multifamily market oversupplied?',
    answer:
      'It depends entirely on the submarket and vintage. Austin and parts of DFW have absorbed substantial new supply, and rent concessions have appeared in some communities; other submarkets and older, well-located assets remain supply-constrained. We test supply pipelines, concession levels and rent-to-income at the submarket level rather than relying on state-wide averages.',
  },
  {
    question: 'How should buyers think about insurance in Texas?',
    answer:
      'Wind, hail and flood exposure are material in much of the state, and premiums have risen sharply in recent years. A buyer should obtain current, bindable quotes before removing contingencies and should underwrite a higher insurance load than the seller’s historical expense ratio shows. We build insurance diligence into the timeline before an asset is identified.',
  },
  {
    question: 'Can foreign investors acquire Texas commercial real estate?',
    answer:
      'Yes, subject to US tax, FIRPTA withholding and reporting rules, entity structuring and KYC/AML requirements. Foreign investors should take specialist US tax and legal advice before contracting. Murivest coordinates with the client’s advisers on entity and closing mechanics but does not provide tax or legal advice itself.',
  },
  {
    question: 'How does a Texas mandate begin?',
    answer:
      'With a confidential briefing. We discuss your objectives, constraints and timeline, then document a written scope covering mandate parameters, fees, reporting and confidentiality, subject to KYC/AML verification. No engagement proceeds without a signed scope.',
  },
];

const RELATED = [
  { label: 'All US Markets', href: '/usa/markets' },
  { label: 'US Multifamily Advisory', href: '/usa/properties/multifamily' },
  { label: 'Industrial & Logistics', href: '/usa/properties/industrial' },
  { label: '1031 Exchange Advisory', href: '/usa/1031-exchange' },
  { label: 'Florida Market Practice', href: '/usa/markets/florida' },
  { label: 'Georgia Market Practice', href: '/usa/markets/georgia' },
];

const SOURCES = [
  { label: 'Texas Governor’s Office — Economic Development & Tourism', href: 'https://gov.texas.gov/business' },
  { label: 'Texas Comptroller of Public Accounts — Economy', href: 'https://comptroller.texas.gov/economy/' },
  { label: 'US Census Bureau — QuickFacts', href: 'https://www.census.gov/quickfacts/' },
];

const NOTICE =
  'This page is general information about the Texas commercial real estate market and is not tax, legal or investment advice, nor an offer of any security. Murivest provides mandate-based commercial real estate advisory and sourcing, working alongside the investor’s own advisers and licensed US professionals. All engagements are subject to written scope, KYC/AML verification and confidentiality. Market characterisations are indicative and subject to change.';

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
        name: 'Texas',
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
export default function TexasMarketPage() {
  return (
    <EditorialPage
      eyebrow="Texas · Market Practice"
      title="Scale, diversification and"
      titleEm="a growth engine that keeps compounding."
      description="Murivest advises institutions, family offices and private principals on commercial real estate acquisitions and exchanges across Texas — Dallas–Fort Worth, Houston, Austin and San Antonio. Engagements are mandate-only, adviser-coordinated and governed by written scope."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="The questions principals and their advisers raise first when they look at Texas — and the answers we would give at the briefing table."
      related={RELATED}
      sources={SOURCES}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="Texas rewards conviction."
      closingEm="We make it evidence-led."
      closingDescription="Begin with a confidential briefing. We will map the metros, asset classes and capital structure that fit your brief — and tell you plainly where the entry basis does not work."
      primaryLabel="Discuss a Texas Mandate"
      primaryHref="/usa/contact"
      secondaryLabel="All US Markets"
      secondaryHref="/usa/markets"
      midCtaTitle="The right Texas asset rarely waits for a 45-day clock."
      midCtaEm="Start earlier than you think."
      midCtaLabel="Request a Confidential Briefing"
      midCtaHref="/usa/contact"
      jsonLd={jsonLd}
    />
  );
}
