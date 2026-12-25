import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
  type EditorialStat,
} from '../../components/EditorialPage';

const BASE = 'https://murivest.com';
const PATH = '/usa/properties/industrial';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'US Industrial Real Estate Advisory | Murivest';
const DESCRIPTION =
  'Mandate-only advisory on US industrial real estate — manufacturing, warehouse-distribution and flex-industrial assets. Underwritten on specification, location, tenant credit and supply-chain fundamentals.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'industrial real estate advisory',
    'warehouse distribution investment USA',
    'manufacturing facility real estate',
    'flex industrial property',
    'industrial investment sales',
    'supply chain real estate USA',
    'infill industrial real estate',
    'industrial 1031 exchange',
    'Murivest USA',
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

const CRUMBS = [
  { name: 'Home', path: '/' },
  { name: 'United States', path: '/usa' },
  { name: 'Properties', path: '/usa/properties' },
  { name: 'Industrial', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: 'Specification', label: 'Clear height, power, loading and age set rent' },
  { value: 'Infill Focus', label: 'Location scarcity supports long-term value' },
  { value: 'Tenant Credit', label: 'Lease term and covenant drive pricing' },
  { value: 'Adviser-Led', label: 'Technical, environmental and tax diligence coordinated' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'market-context',
    eyebrow: 'Market Context',
    title: 'Industrial is a supply-chain asset with a',
    titleEm: 'real-estate wrapper.',
    intro:
      'Post-pandemic leasing has normalised, but the structural case for modern industrial remains intact. The difference between winning and lagging assets is specification and location.',
    variant: 'editorial',
    paragraphs: [
      'US industrial real estate absorbed a historic wave of demand during the e-commerce and inventory-restocking cycle, followed by a surge of new construction that moderated rent growth in some markets. Vacancy has risen from record lows but remains modest in supply-constrained infill submarkets, and the development pipeline has slowed as construction costs and debt pricing rose.',
      'Performance increasingly separates by building quality. Modern warehouses with 32-to-40-foot clear heights, ample trailer parking, heavy power and efficient loading command premium rents and strong lender appetite. Older, lower-clear buildings in secondary locations face functional obsolescence, tenant rollover and capital requirements to remain competitive.',
      'Murivest advises on manufacturing facilities, warehouse-distribution buildings and flex-industrial assets in established corridors, with focus on infill locations, supply-constrained submarkets and assets where the tenant’s operational needs align with the building’s specification. We coordinate environmental, technical and tax diligence alongside your advisers.',
    ],
    atAGlance:
      'Industrial underwriting starts with the building’s physical specification and its position in the regional logistics network. We test tenant credit, remaining lease term, re-leasing cost and residual value against comparable modern stock.',
  },
  {
    id: 'drivers',
    eyebrow: 'Demand Drivers',
    title: 'What sustains industrial demand through the',
    titleEm: 'cycle.',
    intro:
      'E-commerce is no longer the only story. Reshoring, inventory strategy and infrastructure investment are reshaping where industrial capital wants to be.',
    variant: 'cards',
    cards: [
      {
        title: 'Supply-Chain Reconfiguration',
        desc: 'Nearshoring, friend-shoring and inventory buffers are leading tenants to seek redundant, well-located distribution capacity.',
      },
      {
        title: 'Manufacturing Reshoring',
        desc: 'Policy incentives and supply resilience are supporting US manufacturing investment in selected sectors and regions.',
      },
      {
        title: 'E-Commerce Fulfilment',
        desc: 'Online retail penetration continues to require modern fulfilment and last-mile capacity near population centres.',
      },
      {
        title: 'Infill Scarcity',
        desc: 'Land constraints and community opposition limit new supply in core infill locations, supporting rents and residual values.',
      },
      {
        title: 'Energy & Infrastructure',
        desc: 'Reliable power, fibre and transport access are becoming differentiators for advanced manufacturing and data-adjacent users.',
      },
      {
        title: 'Institutional Buyer Depth',
        desc: 'Core funds, REITs, private capital and 1031 buyers compete for modern, well-leased industrial assets across cheque sizes.',
      },
    ],
  },
  {
    id: 'advisory-scope',
    eyebrow: 'Advisory Scope',
    title: 'Where Murivest is engaged on industrial',
    titleEm: 'mandates.',
    intro:
      'We cover single assets, portfolios and development-stage opportunities, with scope tailored to the strategy and the asset’s place in the supply chain.',
    variant: 'cards',
    cards: [
      {
        title: 'Warehouse & Distribution',
        desc: 'Acquisition and disposition advisory for bulk and mid-box distribution buildings, single-tenant and multi-tenant.',
      },
      {
        title: 'Manufacturing Facilities',
        desc: 'Advisory on light manufacturing, assembly and processing plants, with attention to power, environmental history and specialised improvements.',
      },
      {
        title: 'Flex-Industrial Assets',
        desc: 'Sourcing and review of flex properties serving local service, contractor and small-bay tenant demand.',
      },
      {
        title: 'Sale-Leaseback Advisory',
        desc: 'Coordination of owner-occupier sale-leasebacks for manufacturers and distributors seeking capital while retaining operations.',
      },
      {
        title: 'Portfolio & Programmatic Mandates',
        desc: 'Multi-asset industrial dispositions and acquisition programmes, sequenced around lease rollover and capital deployment.',
      },
      {
        title: '1031 Replacement Sourcing',
        desc: 'Like-kind industrial replacement sourcing for principals under exchange deadlines, coordinated with qualified intermediaries and counsel.',
      },
    ],
  },
  {
    id: 'underwriting',
    eyebrow: 'Underwriting & Process',
    title: 'Underwriting the building, the tenant and the',
    titleEm: 'supply chain.',
    intro:
      'Industrial diligence combines real-estate fundamentals with operational and environmental review. We organise it around four decision gates.',
    variant: 'steps',
    steps: [
      {
        step: '01',
        title: 'Mandate & Criteria',
        desc: 'Define target markets, building specification, tenant profile, lease duration, leverage and hold period in a written mandate.',
      },
      {
        step: '02',
        title: 'Physical & Location Review',
        desc: 'Assess clear height, loading, parking, power, age, condition, transport access and functional obsolescence against competing stock.',
      },
      {
        step: '03',
        title: 'Tenant & Cash Flow Model',
        desc: 'Underwrite rent, escalations, tenant credit, rollover, re-leasing capex, taxes, insurance and residual value under realistic exit assumptions.',
      },
      {
        step: '04',
        title: 'Execution & Closing',
        desc: 'Coordinate environmental, building condition, zoning and title diligence, lenders and licensed brokers through to closing.',
      },
    ],
  },
  {
    id: 'risks',
    eyebrow: 'Risks & Considerations',
    title: 'What can undermine industrial cash flow — and how',
    titleEm: 'we test it.',
    intro:
      'Industrial appears straightforward until obsolescence, environmental history or tenant concentration surfaces. These are the risks we examine closely.',
    variant: 'kv',
    rows: [
      {
        k: 'Functional Obsolescence',
        v: 'Low clear height, inadequate loading or limited parking can render a building uncompetitive as tenants modernise. Compare specification to the competitive set.',
      },
      {
        k: 'Environmental History',
        v: 'Manufacturing and older industrial sites can carry soil, groundwater or vapour intrusion risk. Phase I and, where needed, Phase II review are essential.',
      },
      {
        k: 'Tenant & Lease Concentration',
        v: 'Long leases to strong credits are valuable but concentrated. Review guarantee strength, renewal options, termination rights and rent escalations.',
      },
      {
        k: 'Re-Leasing Capex',
        v: 'Turnover requires tenant improvements, leasing commissions and downtime. Model re-leasing costs and market rent at each rollover.',
      },
      {
        k: 'Supply-Chain & Trade Policy',
        v: 'Tariffs, trade policy and logistics shifts can change tenant demand by region. Stress-test tenant-specific and macro exposures.',
      },
      {
        k: 'Operating Cost Inflation',
        v: 'Real estate taxes, insurance and utility costs have risen sharply. Verify reassessments and insurance adequacy rather than relying on historical bills.',
      },
    ],
  },
  {
    id: 'mandate',
    eyebrow: 'Engage Murivest',
    title: 'Industrial value is built on specification and',
    titleEm: 'location.',
    variant: 'cta',
    ctaTitle: 'Evaluating an industrial acquisition, disposition or sale-leaseback?',
    ctaEm: 'Begin with a confidential briefing.',
    ctaLabel: 'Discuss an Industrial Mandate',
    ctaHref: '/usa/contact',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What industrial asset types does Murivest advise on?',
    answer:
      'We advise on warehouse and distribution buildings, manufacturing and assembly facilities, flex-industrial assets and owner-occupier sale-leasebacks. Each mandate is scoped to the building specification, tenant profile and investment strategy.',
  },
  {
    question: 'What building features matter most in industrial underwriting?',
    answer:
      'Clear height, loading dock capacity, trailer parking, power availability, column spacing, floor slab capacity and location within the transport network are primary drivers of rent and functionality. Age and condition determine the capital needed to remain competitive.',
  },
  {
    question: 'How does Murivest assess environmental risk in industrial assets?',
    answer:
      'Manufacturing and older industrial sites can have historical contamination or operational environmental risk. We coordinate Phase I and, where warranted, Phase II environmental reviews with specialist consultants before a principal commits.',
  },
  {
    question: 'Why do sale-leasebacks matter to manufacturers and distributors?',
    answer:
      'A sale-leaseback can release capital tied up in owned real estate while allowing the business to continue operating from the property. We help evaluate the pricing, lease terms and long-term flexibility trade-offs alongside the investor’s advisers.',
  },
  {
    question: 'What is the difference between industrial and logistics real estate?',
    answer:
      'Industrial is the broader category covering manufacturing, flex and warehouse property. Logistics is a supply-chain-focused subset — last-mile, big-box distribution, cross-dock and cold storage — with its own lease and operational characteristics. We maintain separate sector briefs for both.',
  },
  {
    question: 'Can industrial property be acquired through a 1031 exchange?',
    answer:
      'Industrial real property held for investment may qualify as like-kind replacement property. We coordinate with your qualified intermediary and tax counsel and do not provide tax advice.',
  },
  {
    question: 'Which industrial markets do you follow?',
    answer:
      'We follow established industrial corridors across Texas, California, Georgia, Nevada, Arizona, the Carolinas and the Midwest, with attention to infill supply constraints, infrastructure and tenant demand.',
  },
  {
    question: 'Does Murivest guarantee industrial returns or leasing outcomes?',
    answer:
      'No. We do not guarantee returns, occupancy or leasing outcomes. Our role is to test assumptions, surface physical and market risks and coordinate execution so your decision is evidence-based.',
  },
];

const RELATED = [
  { label: 'All Property Sectors', href: '/usa/properties' },
  { label: 'Commercial Real Estate Services', href: '/usa/commercial-real-estate' },
  { label: 'Logistics Sector Brief', href: '/usa/properties/logistics' },
  { label: 'Industrial For Sale', href: '/usa/commercial-real-estate/industrial/for-sale' },
  { label: '1031 Exchange Advisory', href: '/usa/1031-exchange' },
  { label: 'Request a Confidential Briefing', href: '/usa/contact' },
];

const NOTICE =
  'This page is general information and is not tax, legal, environmental, engineering, investment or appraisal advice. Murivest provides mandate-based commercial real estate advisory and sourcing, working alongside the investor’s own advisers and licensed US professionals. All engagements are subject to written scope, KYC/AML verification and confidentiality. No return is guaranteed.';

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
      '@type': 'Service',
      '@id': `${URL}#service`,
      name: 'US Industrial Real Estate Advisory',
      serviceType: 'Commercial real estate advisory',
      description: DESCRIPTION,
      provider: { '@type': 'Organization', name: 'Murivest Group Ltd', url: BASE },
      areaServed: { '@type': 'Country', name: 'United States' },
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

export default function IndustrialPage() {
  return (
    <EditorialPage
      eyebrow="Industrial · US Commercial Real Estate"
      title="Industrial real estate is a specification and"
      titleEm="location business."
      description="Murivest advises institutions, family offices and private principals on US industrial real estate — warehouse-distribution, manufacturing and flex-industrial assets. We test building specification, tenant credit, environmental history and supply-chain position before you commit."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="Industrial mandates reward physical and credit diligence."
      closingEm="Let us frame yours."
      closingDescription="Share the markets, building profile and capital programme you are considering. We will outline the opportunity set and the diligence path before any commitment is made."
      primaryLabel="Discuss an Industrial Mandate"
      primaryHref="/usa/contact"
      secondaryLabel="All Property Sectors"
      secondaryHref="/usa/properties"
      midCtaAfter={-1}
      jsonLd={jsonLd}
    />
  );
}
