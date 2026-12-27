import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
  type EditorialStat,
} from '../../components/EditorialPage';

const BASE = 'https://murivest.com';
const PATH = '/usa/properties/logistics';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'US Logistics Real Estate Advisory | Murivest';
const DESCRIPTION =
  'Mandate-only advisory on US logistics real estate — last-mile, big-box distribution, cross-dock and cold storage. Underwritten on e-commerce demand, supply-chain geography, lease structure and tenant credit.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'logistics real estate advisory',
    'last mile delivery real estate',
    'big box distribution investment',
    'cold storage real estate',
    'e-commerce fulfillment real estate',
    'supply chain real estate USA',
    'logistics investment sales',
    'logistics 1031 exchange',
    'warehouse investment USA',
    'warehouse for sale USA',
    'US industrial warehouse real estate',
    'distribution center investment USA',
    'fulfillment center real estate',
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
  { name: 'Logistics', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: 'Supply-Chain Led', label: 'Geography follows fulfilment and inventory strategy' },
  { value: 'Cold Storage', label: 'Temperature-controlled assets command specialised underwriting' },
  { value: 'Big-Box & Last-Mile', label: 'Two ends of the same fulfilment network' },
  { value: 'Adviser-Led', label: 'Technical, environmental and tax diligence coordinated' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'market-context',
    eyebrow: 'Market Context',
    title: 'Logistics is where e-commerce and supply-chain',
    titleEm: 'strategy meet the ground.',
    intro:
      'Demand for well-located logistics space remains structurally strong, even as new supply has moderated rent growth in some markets.',
    variant: 'editorial',
    paragraphs: [
      'US logistics real estate — big-box distribution, fulfilment centres, last-mile delivery, cross-dock and cold storage — sits at the intersection of retail, manufacturing and transportation. E-commerce penetration, faster delivery expectations and inventory strategies that favour resilience over pure leanness continue to shape where operators want to be. Inland hubs, port-adjacent markets and infill urban locations each serve a distinct function in the network.',
      'The sector’s recent construction wave raised vacancy in several big-box submarkets, particularly where speculative development outran absorption. At the same time, last-mile infill sites remain scarce and expensive, and cold storage stays constrained by capital intensity, specialised construction and a limited operator universe. Selection between these sub-segments matters as much as market selection.',
      'Murivest advises on acquisitions and dispositions across the logistics spectrum, with attention to building specification, transport access, tenant credit, lease structure and the operational intensity of cold storage. We coordinate environmental, technical and tax diligence alongside your advisers.',
    ],
    atAGlance:
      'Logistics underwriting combines industrial real-estate fundamentals with network economics. We test the asset’s role in the tenant’s supply chain, remaining lease term, re-leasing alternatives and the cost of specialised plant.',
  },
  {
    id: 'drivers',
    eyebrow: 'Demand Drivers',
    title: 'What drives logistics demand and',
    titleEm: 'pricing.',
    intro:
      'The structural tailwinds are durable, but capital is rewarded for precision about sub-segment, location and tenant.',
    variant: 'cards',
    cards: [
      {
        title: 'E-Commerce Fulfilment',
        desc: 'Online retail growth continues to require modern fulfilment and last-mile capacity close to dense population centres.',
      },
      {
        title: 'Delivery Speed Expectations',
        desc: 'Same-day and next-day delivery compress the geography of fulfilment, pushing operators toward urban infill locations.',
      },
      {
        title: 'Cold Storage & Food Logistics',
        desc: 'Temperature-controlled supply chains, grocery e-commerce and food safety requirements support specialised cold-storage demand.',
      },
      {
        title: 'Inland Hub Strategy',
        desc: 'Rail, highway and port connectivity make select inland markets attractive for large-format distribution serving broad regions.',
      },
      {
        title: 'Inventory Resilience',
        desc: 'Companies are holding more inventory in multiple locations to reduce disruption risk, supporting demand for redundant distribution space.',
      },
      {
        title: 'Institutional Capital',
        desc: 'Core funds, logistics specialists and private capital continue to pursue modern, well-leased assets and development partnerships.',
      },
    ],
  },
  {
    id: 'advisory-scope',
    eyebrow: 'Advisory Scope',
    title: 'Where Murivest is engaged on logistics',
    titleEm: 'mandates.',
    intro:
      'We cover the principal logistics formats, from urban last-mile to specialised cold storage, with scope shaped to the asset and the strategy.',
    variant: 'cards',
    cards: [
      {
        title: 'Last-Mile & Urban Logistics',
        desc: 'Acquisition and disposition advisory for infill delivery facilities serving dense population centres and time-sensitive routes.',
      },
      {
        title: 'Big-Box Distribution',
        desc: 'Advisory on large-format distribution and fulfilment centres in inland hubs and port-adjacent markets.',
      },
      {
        title: 'Cold Storage & Food Logistics',
        desc: 'Specialised advisory on refrigerated and frozen facilities, evaluating plant condition, operating costs and tenant requirements.',
      },
      {
        title: 'Cross-Dock & Transload',
        desc: 'Sourcing and review of cross-dock and transload assets where throughput, yard capacity and transport access drive value.',
      },
      {
        title: 'Sale-Leaseback Advisory',
        desc: 'Coordination of logistics sale-leasebacks for operators seeking to release capital while retaining network locations.',
      },
      {
        title: '1031 Replacement Sourcing',
        desc: 'Like-kind logistics replacement sourcing for principals under exchange deadlines, coordinated with qualified intermediaries and counsel.',
      },
    ],
  },
  {
    id: 'underwriting',
    eyebrow: 'Underwriting & Process',
    title: 'Underwriting the network, the building and the',
    titleEm: 'tenant.',
    intro:
      'Logistics assets live or die on their role in a supply chain. We combine that view with conventional real-estate diligence, in four stages.',
    variant: 'steps',
    steps: [
      {
        step: '01',
        title: 'Mandate & Network Brief',
        desc: 'Define target formats, markets, tenant profile, lease duration, leverage and hold period in a written mandate.',
      },
      {
        step: '02',
        title: 'Location & Specification',
        desc: 'Assess transport access, population catchments, labour availability, clear height, loading, yard capacity and power.',
      },
      {
        step: '03',
        title: 'Tenant & Cash Flow Model',
        desc: 'Underwrite rent, escalations, tenant credit, specialised plant, operating costs, re-leasing capex and residual value.',
      },
      {
        step: '04',
        title: 'Execution & Closing',
        desc: 'Coordinate environmental, building condition, zoning, food-safety or specialised diligence, lenders and licensed brokers through closing.',
      },
    ],
  },
  {
    id: 'risks',
    eyebrow: 'Risks & Considerations',
    title: 'What can erode logistics cash flow — and how',
    titleEm: 'we test it.',
    intro:
      'Logistics assets can carry hidden operational, environmental or supply-chain risks. These are the considerations we focus on.',
    variant: 'kv',
    rows: [
      {
        k: 'Supply Pipeline & Vacancy',
        v: 'Speculative big-box development can outpace absorption. Review competing deliveries, submarket vacancy and rent concessions before pricing.',
      },
      {
        k: 'Specialised Plant Risk',
        v: 'Cold storage, racking and automation are expensive and operator-specific. Model remaining useful life, maintenance capital and conversion alternatives.',
      },
      {
        k: 'Tenant & Network Concentration',
        v: 'A tenant’s decision to reconfigure its network can leave a purpose-built asset without alternative users. Review lease term, renewals and re-leasing options.',
      },
      {
        k: 'Environmental & Refrigerant',
        v: 'Older industrial sites may carry contamination history, and cold storage involves refrigerant and food-safety compliance. Specialist diligence is required.',
      },
      {
        k: 'Labour & Transport Costs',
        v: 'Wage inflation, fuel prices and transport disruptions affect tenant margins and location preferences. Underwrite the labour and access fundamentals.',
      },
      {
        k: 'Trade & Inventory Policy',
        v: 'Tariffs, trade policy and inventory strategy can shift demand between markets. Stress-test tenant and regional exposure.',
      },
    ],
  },
  {
    id: 'mandate',
    eyebrow: 'Engage Murivest',
    title: 'Logistics value follows the network.',
    variant: 'cta',
    ctaTitle: 'Evaluating a logistics acquisition, disposition or sale-leaseback?',
    ctaEm: 'Begin with a confidential briefing.',
    ctaLabel: 'Discuss a Logistics Mandate',
    ctaHref: '/usa/contact',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What logistics property types does Murivest advise on?',
    answer:
      'We advise on last-mile and urban logistics, big-box distribution and fulfilment centres, cross-dock and transload facilities, and cold storage and food logistics assets. Each mandate is scoped to the format and the supply-chain role.',
  },
  {
    question: 'How is logistics different from general industrial real estate?',
    answer:
      'Logistics focuses on the movement and storage of goods through a supply chain — fulfilment, distribution, cross-dock and cold storage — with location and network economics driving value. General industrial also includes manufacturing and flex property. We maintain separate briefs for both.',
  },
  {
    question: 'Why is cold storage underwritten differently?',
    answer:
      'Cold storage requires specialised construction, refrigeration plant, high power and food-safety compliance, and the operator universe is small. Remaining plant life, maintenance capital, refrigerant rules and tenant requirements must be examined closely.',
  },
  {
    question: 'How do you assess last-mile logistics locations?',
    answer:
      'We examine population density, income and delivery demand, transport access, congestion, competing infill supply, labour availability and the cost of urban land. The tenant’s route network and delivery-time requirements are central.',
  },
  {
    question: 'Does Murivest advise on sale-leasebacks for logistics operators?',
    answer:
      'Yes. We can coordinate logistics sale-leasebacks, evaluating pricing, lease terms, renewal flexibility and the long-term cost of the locations being sold.',
  },
  {
    question: 'Can logistics real estate be used as 1031 replacement property?',
    answer:
      'Logistics real property held for investment may qualify as like-kind property. We coordinate with your qualified intermediary and tax counsel and do not provide tax advice.',
  },
  {
    question: 'Which markets do you follow for logistics real estate?',
    answer:
      'We follow major logistics hubs and infill markets across Texas, California, Georgia, Nevada, Arizona, Florida, the Carolinas and the Midwest, with attention to transport infrastructure and supply pipeline.',
  },
  {
    question: 'Does Murivest guarantee logistics returns or leasing outcomes?',
    answer:
      'No. We do not guarantee returns, occupancy or leasing outcomes. Our role is to test assumptions, surface physical and market risks and coordinate execution so your decision is evidence-based.',
  },
];

const RELATED = [
  { label: 'All Property Sectors', href: '/usa/properties' },
  { label: 'Commercial Real Estate Services', href: '/usa/commercial-real-estate' },
  { label: 'Logistics For Sale', href: '/usa/commercial-real-estate/logistics/for-sale' },
  { label: 'Industrial Sector Brief', href: '/usa/properties/industrial' },
  { label: 'Data Centers Sector Brief', href: '/usa/properties/data-centers' },
  { label: '1031 Exchange Advisory', href: '/usa/1031-exchange' },
  { label: 'US Warehouse & Industrial Investment Guide 2027', href: '/usa/research/us-warehouse-industrial-investment-guide-2027' },
  { label: 'Request a Confidential Briefing', href: '/usa/contact' },
];

const NOTICE =
  'This page is general information and is not tax, legal, environmental, engineering, food-safety, investment or appraisal advice. Murivest provides mandate-based commercial real estate advisory and sourcing, working alongside the investor’s own advisers and licensed US professionals. All engagements are subject to written scope, KYC/AML verification and confidentiality. No return is guaranteed.';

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
      name: 'US Logistics Real Estate Advisory',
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

export default function LogisticsPage() {
  return (
    <EditorialPage
      eyebrow="Logistics · US Commercial Real Estate"
      title="Logistics real estate follows the"
      titleEm="supply chain."
      description="Murivest advises institutions, family offices and private principals on US logistics real estate — last-mile, big-box distribution, cross-dock and cold storage. We test network role, building specification, tenant credit and operating complexity before you commit."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="Logistics mandates reward network-level thinking."
      closingEm="Let us frame yours."
      closingDescription="Share the format, markets and capital programme you are considering. We will outline the opportunity set and the diligence path before any commitment is made."
      primaryLabel="Discuss a Logistics Mandate"
      primaryHref="/usa/contact"
      secondaryLabel="All Property Sectors"
      secondaryHref="/usa/properties"
      midCtaAfter={-1}
      jsonLd={jsonLd}
    />
  );
}
