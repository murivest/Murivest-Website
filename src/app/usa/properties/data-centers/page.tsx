import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
  type EditorialStat,
} from '../../components/EditorialPage';

const BASE = 'https://murivest.com';
const PATH = '/usa/properties/data-centers';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'US Data Center Real Estate Advisory | Murivest';
const DESCRIPTION =
  'Mandate-only advisory on US data center real estate — hyperscale, colocation and edge facilities. Power availability, interconnection, underwriting and 1031 replacement sourcing coordinated with your advisers.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'data center real estate advisory',
    'hyperscale data center investment',
    'colocation facility disposition',
    'edge data center real estate',
    'power availability data centers',
    'data center underwriting',
    'US data center markets',
    'data center 1031 exchange',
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
  { name: 'Data Centers', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: 'Power First', label: 'Utility capacity and interconnection govern value' },
  { value: 'Triple Net', label: 'Long-dated leases with creditworthy hyperscalers' },
  { value: 'Primary Markets', label: 'Northern Virginia, Dallas, Phoenix, Atlanta and beyond' },
  { value: 'Adviser-Led', label: 'Technical, tax and legal diligence coordinated' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'market-context',
    eyebrow: 'Market Context',
    title: 'Data centers are infrastructure first and',
    titleEm: 'real estate second.',
    intro:
      'Digital infrastructure demand has outrun the physical inputs that make a data center possible. Power, not concrete, is now the scarce asset.',
    variant: 'editorial',
    paragraphs: [
      'US data center development has been propelled by cloud migration, enterprise outsourcing and the rapid build-out of AI training and inference capacity. Hyperscale operators continue to pre-lease capacity years ahead of delivery, while colocation providers and enterprise users compete for interconnection-rich space in primary markets. The result is a sector with unusually strong demand visibility and unusually constrained supply.',
      'The binding constraints are physical and regulatory. Utility interconnection queues stretch years in many markets, and local opposition, water use, ratepayer debates and moratoria on large loads can delay or stop projects outright. Land with power and fibre is priced accordingly. Older stock with low power density may require substantial electrical and cooling upgrades to remain competitive, and those costs fall to the buyer.',
      'Murivest advises on the acquisition and disposition of hyperscale, colocation and edge data center assets and on powered land and shell opportunities. Our role is to test the power story, the lease covenant, the capex path and the exit buyer pool before a principal commits — and to coordinate the technical, tax and legal advisers the sector requires.',
    ],
    atAGlance:
      'Data center value is a function of contracted cash flow, remaining lease term, tenant credit, power capacity and the cost to modernise. We underwrite the utility position and the physical plant as rigorously as the lease.',
  },
  {
    id: 'drivers',
    eyebrow: 'Demand Drivers',
    title: 'What is pulling capital into',
    titleEm: 'data center real estate.',
    intro:
      'Demand is broad, but the investable universe is narrow. These are the forces shaping pricing and asset selection.',
    variant: 'cards',
    cards: [
      {
        title: 'AI & Cloud Capacity',
        desc: 'Hyperscaler and AI workloads are driving multi-year pre-leasing of large blocks of power and space, often before construction begins.',
      },
      {
        title: 'Power Scarcity',
        desc: 'Interconnection queue depth, substation capacity and utility willingness to serve large loads are now the primary determinants of site viability.',
      },
      {
        title: 'Interconnection Density',
        desc: 'Fibre routes, cloud on-ramps and network ecosystem effects concentrate demand in a small number of carrier-dense submarkets.',
      },
      {
        title: 'Colocation & Enterprise Demand',
        desc: 'Enterprises continue to outsource rack space for compliance, latency and hybrid-cloud reasons, supporting retail and wholesale colocation pricing.',
      },
      {
        title: 'Edge & Secondary Markets',
        desc: 'Latency-sensitive applications and power constraints in primary hubs are pushing selective development toward secondary metros.',
      },
      {
        title: 'Capital Market Depth',
        desc: 'Infrastructure funds, REITs, sovereign investors and private credit have deepened the buyer and lender pool for stabilised, long-leased assets.',
      },
    ],
  },
  {
    id: 'advisory-scope',
    eyebrow: 'Advisory Scope',
    title: 'Where Murivest is engaged on data',
    titleEm: 'center mandates.',
    intro:
      'We advise on stabilised and development-stage opportunities, always as adviser and never as principal, operator or broker of record.',
    variant: 'cards',
    cards: [
      {
        title: 'Hyperscale Acquisitions & Dispositions',
        desc: 'Sale and acquisition advisory for large-format, long-leased campuses with credit tenants and structured expansion rights.',
      },
      {
        title: 'Colocation Investment Sales',
        desc: 'Disposition and acquisition support for retail and wholesale colocation facilities, including lease-up and stabilised profiles.',
      },
      {
        title: 'Edge & Secondary Market Advisory',
        desc: 'Screening and underwriting of smaller edge and regional facilities where latency, power and tenant diversification drive returns.',
      },
      {
        title: 'Powered Land & Shell Sites',
        desc: 'Evaluation of land and powered-shell opportunities on utility capacity, entitlements, fibre access and delivery timeline.',
      },
      {
        title: 'Power & Infrastructure Diligence',
        desc: 'Coordination of electrical, mechanical, utility and connectivity diligence alongside specialist engineering advisers.',
      },
      {
        title: 'Portfolio & 1031 Mandates',
        desc: 'Multi-asset data center programmes and like-kind replacement sourcing, coordinated with your qualified intermediary and tax counsel.',
      },
    ],
  },
  {
    id: 'underwriting',
    eyebrow: 'Underwriting & Process',
    title: 'Underwriting the lease, the plant and the',
    titleEm: 'power.',
    intro:
      'A data center model is only as good as its technical inputs. We organise diligence and underwriting around four decision gates.',
    variant: 'steps',
    steps: [
      {
        step: '01',
        title: 'Mandate & Site Criteria',
        desc: 'Define target markets, power envelope, tenant profile, lease duration, expansion rights and leverage parameters in a written mandate.',
      },
      {
        step: '02',
        title: 'Power & Technical Screen',
        desc: 'Confirm utility capacity, interconnection position, redundancy design, cooling strategy and remaining useful life of the electrical plant.',
      },
      {
        step: '03',
        title: 'Cash Flow & Capex Model',
        desc: 'Underwrite base rent, power pass-through mechanics, escalations, tenant recharges, capital reserves and modernisation capex to the exit.',
      },
      {
        step: '04',
        title: 'Execution & Closing',
        desc: 'Coordinate counsel, technical advisers, lenders and licensed brokers through diligence, lease review, regulatory consents and closing.',
      },
    ],
  },
  {
    id: 'risks',
    eyebrow: 'Risks & Considerations',
    title: 'The technical and structural risks behind',
    titleEm: 'the rent.',
    intro:
      'Data center cash flows can look bond-like until the technical, tenant or power assumptions are tested. These receive our closest attention.',
    variant: 'kv',
    rows: [
      {
        k: 'Utility & Interconnection Risk',
        v: 'Promised capacity can be delayed, curtailed or repriced. Confirm signed service agreements, queue position, deposits and the cost allocation for upgrades.',
      },
      {
        k: 'Obsolescence & Capex',
        v: 'Cooling technology, rack density and efficiency standards evolve quickly. Model the capital required to keep the asset competitive through the lease term.',
      },
      {
        k: 'Tenant & Lease Concentration',
        v: 'Long leases to strong credits are valuable, but concentration and renewal risk matter. Review termination rights, expansion options and power pass-through clauses.',
      },
      {
        k: 'Regulatory & Community Risk',
        v: 'Zoning, noise, water use, tax abatements and local opposition can affect operations and expansion. Confirm entitlements and incentive agreements.',
      },
      {
        k: 'Operating Complexity',
        v: 'Uptime obligations, service-level agreements and security requirements demand specialist operators or strong landlord oversight. Underwrite the operating model.',
      },
      {
        k: 'Exit & Buyer Pool',
        v: 'The buyer universe narrows as cheque size rises. Test residual value against realistic cap rates and the capital available at the expected exit date.',
      },
    ],
  },
  {
    id: 'mandate',
    eyebrow: 'Engage Murivest',
    title: 'Power, tenancy and basis decide the outcome.',
    variant: 'cta',
    ctaTitle: 'Have a data center requirement or a disposition to prepare?',
    ctaEm: 'Start with a confidential briefing.',
    ctaLabel: 'Discuss a Data Center Mandate',
    ctaHref: '/usa/contact',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What types of data center assets does Murivest advise on?',
    answer:
      'We advise on hyperscale campuses, retail and wholesale colocation facilities, edge and regional data centers, and powered land or shell opportunities. Each mandate is scoped to the asset profile and the principal’s objectives.',
  },
  {
    question: 'Why is power availability so important in data center underwriting?',
    answer:
      'A data center cannot generate revenue without reliable, contracted power. Utility interconnection queues and substation capacity determine whether a site can be delivered on time and at the expected cost, and therefore drive both development risk and asset value.',
  },
  {
    question: 'Does Murivest operate data centers or act as a data center operator?',
    answer:
      'No. Murivest is an advisory and sourcing firm. We do not operate facilities, provide technical engineering services or manage infrastructure. We coordinate specialist advisers and operators as part of diligence and execution.',
  },
  {
    question: 'How does Murivest approach data center due diligence?',
    answer:
      'We organise diligence around four pillars: the utility and interconnection position, the physical plant and remaining capex, the lease and tenant credit, and the regulatory and entitlement position. Technical advisers are engaged alongside counsel and lenders.',
  },
  {
    question: 'Are data centers eligible for 1031 exchange replacement?',
    answer:
      'Data center real property held for investment may qualify as like-kind replacement property, subject to the facts and structure. We coordinate with your qualified intermediary and tax counsel; we do not provide tax advice.',
  },
  {
    question: 'Which US data center markets do you cover?',
    answer:
      'We follow demand and power fundamentals in primary markets such as Northern Virginia, Dallas–Fort Worth, Phoenix, Atlanta and Silicon Valley, together with selective secondary and edge markets where power and connectivity support the thesis.',
  },
  {
    question: 'Can Murivest help source capital or joint venture partners for a data center project?',
    answer:
      'We can coordinate introductions to capital partners and lenders as part of a mandate, but we do not pool capital, manage funds or provide financing. All capital relationships remain between the principal and the counterparty.',
  },
  {
    question: 'Does Murivest guarantee data center returns or occupancy?',
    answer:
      'No. We do not guarantee returns, occupancy or leasing outcomes. Our role is to test assumptions, surface technical and market risks and coordinate execution so your decision is evidence-based.',
  },
];

const RELATED = [
  { label: 'All Property Sectors', href: '/usa/properties' },
  { label: 'Commercial Real Estate Services', href: '/usa/commercial-real-estate' },
  { label: 'Data Centers For Sale', href: '/usa/commercial-real-estate/data-centers/for-sale' },
  { label: 'Industrial Sector Brief', href: '/usa/properties/industrial' },
  { label: 'Logistics Sector Brief', href: '/usa/properties/logistics' },
  { label: '1031 Exchange Advisory', href: '/usa/1031-exchange' },
  { label: 'Request a Confidential Briefing', href: '/usa/contact' },
];

const NOTICE =
  'This page is general information and is not tax, legal, engineering, investment or appraisal advice. Murivest provides mandate-based commercial real estate advisory and sourcing, working alongside the investor’s own advisers and licensed US professionals. All engagements are subject to written scope, KYC/AML verification and confidentiality. No return is guaranteed.';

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
      name: 'US Data Center Real Estate Advisory',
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

export default function DataCentersPage() {
  return (
    <EditorialPage
      eyebrow="Data Centers · US Commercial Real Estate"
      title="Data center advisory where power is the"
      titleEm="binding constraint."
      description="Murivest advises institutional investors, family offices and private principals on US data center real estate — hyperscale, colocation and edge facilities. We test the utility position, the lease covenant and the capex path before you commit, and coordinate specialist diligence through closing."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="A data center mandate starts with the power question."
      closingEm="Let us map it together."
      closingDescription="Share your target markets, power parameters and capital programme. We will outline the opportunity set and the diligence path before any commitment is made."
      primaryLabel="Discuss a Data Center Mandate"
      primaryHref="/usa/contact"
      secondaryLabel="All Property Sectors"
      secondaryHref="/usa/properties"
      midCtaAfter={-1}
      jsonLd={jsonLd}
    />
  );
}
