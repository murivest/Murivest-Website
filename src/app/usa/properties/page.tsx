import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
  type EditorialStat,
} from '../components/EditorialPage';

const BASE = 'https://murivest.com';
const PATH = '/usa/properties';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'US Commercial Property Sectors & Advisory | Murivest';
const DESCRIPTION =
  'Mandate-only sector advisory across US commercial real estate: multifamily, industrial, logistics, office, retail, data centers, healthcare, hospitality, life sciences, net lease and self-storage.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'US commercial real estate sectors',
    'commercial property advisory USA',
    'institutional real estate sectors',
    'multifamily investment USA',
    'industrial real estate advisory',
    'logistics real estate USA',
    'data center real estate advisory',
    'net lease properties USA',
    'healthcare real estate advisory',
    'self-storage investment USA',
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
  { name: 'Properties', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: '11 Sectors', label: 'Covered by dedicated sector briefs' },
  { value: 'Mandate-Only', label: 'Written scope before any sourcing begins' },
  { value: 'KYC/AML', label: 'Verified counterparties and principal diligence' },
  { value: 'Adviser-Led', label: 'Coordinated with counsel, tax and licensed brokers' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'market-context',
    eyebrow: 'Market Context',
    title: 'US commercial real estate is a',
    titleEm: 'market of sectors, not a single cycle.',
    intro:
      'National averages obscure more than they reveal. Supply pipelines, lease structures, lender appetite and exit liquidity diverge sharply between sectors and, within each, between submarkets.',
    variant: 'editorial',
    paragraphs: [
      'US commercial real estate has entered a period of deliberate capital allocation. Cost of debt, insurance and operating expenses have reset underwriting across every sector, while tenant demand has concentrated in buildings that meet modern specification, location and credit standards. The result is a market where sector selection and asset quality matter more than broad exposure.',
      'Each sector carries its own underwriting grammar. Multifamily is governed by household formation, wage growth and agency debt depth. Industrial and logistics turn on supply-chain geography and building clear height. Office is a quality and capex question. Data centers are a power and interconnection question. Healthcare, life sciences, hospitality, net lease and self-storage each have bespoke lease structures, operator dependencies and regulatory overlays.',
      'Murivest advises principals on both sides of that divergence — defining the sector brief, sourcing opportunities through principal relationships, pressure-testing the underwriting and coordinating the transaction through to closing. We do not maintain a public listing platform or act as a licensed US broker; we work alongside your existing advisers under a written mandate.',
    ],
    atAGlance:
      'Murivest is a mandate-based commercial real estate advisory and sourcing firm covering eleven US property sectors. Engagements are advisory-only, subject to KYC/AML verification and confidentiality, and coordinated with the investor’s tax counsel, lenders and licensed US professionals.',
  },
  {
    id: 'sectors',
    eyebrow: 'Sector Coverage',
    title: 'Eleven sectors. One standard of',
    titleEm: 'underwriting discipline.',
    intro:
      'Select a sector brief for market context, demand drivers, advisory scope, underwriting process and the considerations that decide outcomes.',
    variant: 'cards',
    cards: [
      {
        tag: 'Core Residential',
        title: 'Multifamily',
        desc: 'Garden-style, mid-rise and high-rise rental communities in supply-constrained and growth metros, with focus on agency debt depth and exit liquidity.',
      },
      {
        tag: 'Warehousing',
        title: 'Industrial',
        desc: 'Manufacturing, warehouse-distribution and flex-industrial assets in established corridors, underwritten on specification, location and tenant credit.',
      },
      {
        tag: 'Supply Chain',
        title: 'Logistics',
        desc: 'Last-mile, big-box distribution, cross-dock and cold-storage facilities serving e-commerce and supply-chain operators near population centres.',
      },
      {
        tag: 'Quality-Led',
        title: 'Office',
        desc: 'Well-located, well-amenitised buildings, medical office and selective repositioning or adaptive-reuse opportunities where basis supports the plan.',
      },
      {
        tag: 'Consumer-Facing',
        title: 'Retail',
        desc: 'Neighbourhood and power centres, street retail and grocery-anchored assets where necessity-based tenancy and covenant strength drive durability.',
      },
      {
        tag: 'Digital Infrastructure',
        title: 'Data Centers',
        desc: 'Hyperscale, colocation and edge facilities in primary markets, where power availability, interconnection density and utility timelines are binding.',
      },
      {
        tag: 'Essential Services',
        title: 'Healthcare',
        desc: 'Medical office, ambulatory surgery, diagnostic and specialty facilities tied to health-system credit, reimbursement and demographic demand.',
      },
      {
        tag: 'Operating Real Estate',
        title: 'Hospitality',
        desc: 'Select-service, full-service and boutique hotels underwritten on market segmentation, operator capability and cash-flow seasonality.',
      },
      {
        tag: 'Research & Innovation',
        title: 'Life Sciences',
        desc: 'Lab, biomanufacturing and R&D space in established clusters, with attention to fit-out cost, tenant funding and conversion optionality.',
      },
      {
        tag: 'Income Durability',
        title: 'Net Lease',
        desc: 'Single-tenant retail, industrial, office and medical assets priced on lease term, tenant credit and real estate residual value.',
      },
      {
        tag: 'Need-Based',
        title: 'Self-Storage',
        desc: 'Climate-controlled and drive-up storage assets with recurring month-to-month income, operator dependence and submarket supply sensitivity.',
      },
    ],
  },
  {
    id: 'advisory-scope',
    eyebrow: 'Advisory Scope',
    title: 'What Murivest is engaged',
    titleEm: 'to do — and not do.',
    intro:
      'Every engagement is scoped in writing. The mandate defines the sector, the market set, the acquisition or disposition objective and the decision gates.',
    variant: 'cards',
    cards: [
      {
        title: 'Sector Brief Definition',
        desc: 'Translate your return, risk, leverage and hold-period objectives into a sector-specific acquisition or disposition brief with explicit exclusions.',
      },
      {
        title: 'Off-Market Sourcing',
        desc: 'Originate opportunities through principal, operator and sponsor relationships rather than broadcast listing platforms, with discretion on both sides.',
      },
      {
        title: 'Underwriting Review',
        desc: 'Pressure-test rent rolls, expense assumptions, capital plans, debt terms and exit basis against sector and submarket evidence.',
      },
      {
        title: 'Disposition Advisory',
        desc: 'Prepare assets for a credible marketing process, define buyer universes and coordinate the data room, diligence and closing timeline.',
      },
      {
        title: '1031 Replacement Sourcing',
        desc: 'Source like-kind replacement property inside the 45-day identification and 180-day closing windows, coordinated with your qualified intermediary.',
      },
      {
        title: 'Capital & Debt Coordination',
        desc: 'Align lenders, capital partners and advisors with the acquisition timeline and the asset’s business plan — advisory only, no pooled capital.',
      },
    ],
  },
  {
    id: 'process',
    eyebrow: 'Underwriting & Process',
    title: 'A four-stage mandate, from briefing to',
    titleEm: 'closing.',
    intro:
      'The process is designed so that decisions are made with evidence, not under deadline pressure. Each stage has a documented output.',
    variant: 'steps',
    steps: [
      {
        step: '01',
        title: 'Confidential Briefing',
        desc: 'Establish objectives, sector interest, capital available, leverage parameters and timing, including any 1031 or FIRPTA constraints.',
      },
      {
        step: '02',
        title: 'Mandate & Criteria',
        desc: 'Document scope, KYC/AML verification, target markets, asset quality, pricing parameters and reporting cadence in a written mandate.',
      },
      {
        step: '03',
        title: 'Sourcing & Underwriting',
        desc: 'Screen opportunities against the brief and present underwriting summaries, risks and diligence questions in a consistent format.',
      },
      {
        step: '04',
        title: 'Execution Coordination',
        desc: 'Coordinate counsel, lenders, inspectors, qualified intermediaries and licensed brokers through diligence, documents and closing.',
      },
    ],
  },
  {
    id: 'risks',
    eyebrow: 'Risks & Considerations',
    title: 'The questions we ask before any',
    titleEm: 'commitment.',
    intro:
      'Sector expertise is mostly the discipline of knowing what can go wrong. These are the recurring considerations across US commercial real estate mandates.',
    variant: 'kv',
    rows: [
      {
        k: 'Basis & Pricing',
        v: 'A favourable headline yield can conceal aggressive rent growth, understated capex or a residual value that depends on cap-rate compression. Underwrite to in-place cash flow first.',
      },
      {
        k: 'Debt & Rate Exposure',
        v: 'Floating-rate debt and near-term maturities can overwhelm asset-level performance. Model refinance risk, coverage ratios and hedging costs before commitment.',
      },
      {
        k: 'Operating Costs',
        v: 'Insurance, property taxes and labour have risen materially in several markets. Verify trailing expenses and reassessments rather than relying on seller pro formas.',
      },
      {
        k: 'Supply Pipeline',
        v: 'Submarket-level new supply can cap rent growth for years. Review permits, deliveries and absorption by competing property, not metro-wide averages.',
      },
      {
        k: 'Regulatory & Tax',
        v: 'Zoning, rent regulation, healthcare reimbursement, FIRPTA withholding and state tax rules require specialist advice. Murivest does not provide tax or legal advice.',
      },
      {
        k: 'Liquidity & Exit',
        v: 'The buyer pool differs by sector, cheque size and credit profile. Identify the likely exit buyer before entry and test assumptions against recent trades.',
      },
    ],
  },
  {
    id: 'mandate',
    eyebrow: 'Engage Murivest',
    title: 'Sector selection is a mandate decision.',
    variant: 'cta',
    ctaTitle: 'Bring us a sector question, a capital programme or a deadline.',
    ctaEm: 'We will map the route before you commit.',
    ctaLabel: 'Request a Confidential Briefing',
    ctaHref: '/usa/contact',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'Which US property sectors does Murivest cover?',
    answer:
      'We maintain dedicated sector briefs for multifamily, industrial, logistics, office, retail, data centers, healthcare, hospitality, life sciences, net lease and self-storage. Coverage is selective: we advise where we can apply sector-specific underwriting rather than offering generic exposure.',
  },
  {
    question: 'Is Murivest a licensed US real estate broker?',
    answer:
      'No. Murivest provides mandate-based commercial real estate advisory and sourcing. Where a transaction requires a licensed broker, we coordinate with licensed US professionals alongside your counsel and other advisers.',
  },
  {
    question: 'How are engagements structured?',
    answer:
      'Every engagement begins with a confidential briefing and is governed by a written mandate that defines scope, sector, markets, decision gates, fees and confidentiality. Engagements are subject to KYC/AML verification before sourcing begins.',
  },
  {
    question: 'Do you maintain public property listings?',
    answer:
      'No. We are not a listing platform. Opportunities are brought to qualified principals on a confidential basis through principal and operator relationships, with information shared under NDA where appropriate.',
  },
  {
    question: 'Can Murivest help with 1031 exchange replacement property?',
    answer:
      'Yes. We source like-kind replacement property inside the 45-day identification and 180-day closing windows and coordinate with your qualified intermediary and tax counsel. We do not act as a qualified intermediary or provide tax advice.',
  },
  {
    question: 'How does sector selection affect underwriting?',
    answer:
      'Each sector has its own lease structure, operating cost profile, capital intensity, lender appetite and buyer pool. We adjust the underwriting model, diligence checklist and exit assumptions to the sector rather than applying a single template.',
  },
  {
    question: 'What is the minimum mandate size?',
    answer:
      'Mandate parameters depend on sector, market and strategy. Please contact us to discuss the size and structure of your requirement; we will tell you candidly whether we can add value.',
  },
  {
    question: 'Does Murivest guarantee returns?',
    answer:
      'No. We do not provide investment guarantees or return promises. Our role is advisory and sourcing: to test assumptions, surface risks and coordinate execution so that your investment decision rests on evidence.',
  },
];

const RELATED = [
  { label: 'All Property Types (Commercial Real Estate)', href: '/usa/commercial-real-estate' },
  { label: 'Multifamily Sector Brief', href: '/usa/properties/multifamily' },
  { label: 'Industrial Sector Brief', href: '/usa/properties/industrial' },
  { label: 'Logistics Sector Brief', href: '/usa/properties/logistics' },
  { label: 'Data Centers Sector Brief', href: '/usa/properties/data-centers' },
  { label: '1031 Exchange Advisory', href: '/usa/1031-exchange' },
  { label: 'Request a Confidential Briefing', href: '/usa/contact' },
];

const NOTICE =
  'This page is general information and is not tax, legal, investment or appraisal advice. Murivest provides mandate-based commercial real estate advisory and sourcing, working alongside the investor’s own advisers and licensed US professionals. All engagements are subject to written scope, KYC/AML verification and confidentiality. No return is guaranteed.';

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
      name: 'US Commercial Real Estate Sector Advisory',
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

export default function USAPropertiesPage() {
  return (
    <EditorialPage
      eyebrow="US Commercial Real Estate · Property Sectors"
      title="Eleven sectors, each underwritten on"
      titleEm="its own terms."
      description="Murivest advises family offices, institutions and private principals on US commercial real estate across eleven sectors — from market context and sector selection through sourcing, underwriting and coordinated execution. Mandate-only, adviser-coordinated."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="Start with the sector question."
      closingEm="We will help you frame the mandate."
      closingDescription="Share your objectives, capital programme and timing. We will outline the sectors and markets worth pursuing and the diligence path that follows."
      primaryLabel="Request a Mandate"
      primaryHref="/usa/contact"
      secondaryLabel="Explore 1031 Exchange Advisory"
      secondaryHref="/usa/1031-exchange"
      midCtaAfter={-1}
      jsonLd={jsonLd}
    />
  );
}
