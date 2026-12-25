import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
  type EditorialStat,
} from '../../components/EditorialPage';

const BASE = 'https://murivest.com';
const PATH = '/usa/properties/self-storage';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'US Self-Storage Real Estate Advisory | Murivest';
const DESCRIPTION =
  'Mandate-only advisory on US self-storage real estate — climate-controlled and drive-up facilities. Underwritten on recurring month-to-month income, operator performance, submarket supply and expense control.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'self storage real estate advisory',
    'self storage investment USA',
    'climate controlled storage investment',
    'self storage investment sales',
    'self storage underwriting',
    'storage facility operator selection',
    'self storage 1031 exchange',
    'US self storage CRE',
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
  { name: 'Self-Storage', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: 'Month-to-Month', label: 'Short lease terms reprice quickly' },
  { value: 'Operator-Led', label: 'Management and third-party platforms drive income' },
  { value: 'Need-Based', label: 'Life-event demand is relatively resilient' },
  { value: 'Adviser-Led', label: 'Operating, environmental and tax diligence coordinated' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'market-context',
    eyebrow: 'Market Context',
    title: 'Self-storage is an operating business with',
    titleEm: 'real-estate economics.',
    intro:
      'Short lease terms allow rapid repricing, but they also make income sensitive to competition, marketing and operator execution.',
    variant: 'editorial',
    paragraphs: [
      'US self-storage is a mature, institutionalised sector with a long record of resilient demand through economic cycles. Household moves, downsizing, life transitions, small-business inventory and temporary storage needs create recurring demand for space. Climate-controlled and drive-up formats serve different customer segments, and urban infill sites with limited land compete with suburban surface facilities.',
      'Income is priced month-to-month, so operators can adjust rents quickly when demand is strong and supply is constrained. The same flexibility works in reverse when new supply opens nearby: occupancy and street rates can fall, marketing spend rises, and performance depends heavily on operator capability. Third-party management platforms, brand systems and revenue management tools can materially affect results.',
      'Murivest advises on acquisitions and dispositions of climate-controlled and drive-up storage facilities, with attention to submarket supply, operator performance, expense control and the physical condition of the asset. We coordinate operating, environmental and tax diligence alongside your advisers.',
    ],
    atAGlance:
      'Self-storage underwriting combines real-estate location analysis with operating performance. We review occupancy, street rates, unit mix, operating expenses, marketing, capital needs and competitive supply, then stress rents and occupancy through a realistic cycle.',
  },
  {
    id: 'drivers',
    eyebrow: 'Demand Drivers',
    title: 'What sustains self-storage demand and',
    titleEm: 'investor interest.',
    intro:
      'Demand is need-based and local. These are the forces that shape performance and capital appetite.',
    variant: 'cards',
    cards: [
      {
        title: 'Life-Event Demand',
        desc: 'Moves, downsizing, divorce, bereavement and temporary transitions generate recurring, need-based storage demand.',
      },
      {
        title: 'Small-Business Use',
        desc: 'Small businesses use storage for inventory, equipment and records, adding a commercial demand vector alongside households.',
      },
      {
        title: 'Short Lease Flexibility',
        desc: 'Month-to-month leases allow operators to reprice quickly in strong markets, supporting revenue growth and inflation response.',
      },
      {
        title: 'Climate-Controlled Premium',
        desc: 'Climate-controlled units serve higher-value goods and command rent premiums, though they carry higher build and operating costs.',
      },
      {
        title: 'Limited New Supply',
        desc: 'Higher construction and financing costs have slowed development in many submarkets, supporting occupancy and rate growth.',
      },
      {
        title: 'Institutional & Private Capital',
        desc: 'REITs, private operators, family offices and exchange buyers compete for well-located, well-operated facilities.',
      },
    ],
  },
  {
    id: 'advisory-scope',
    eyebrow: 'Advisory Scope',
    title: 'Where Murivest is engaged on self-storage',
    titleEm: 'mandates.',
    intro:
      'We advise on storage real estate across formats and operating structures, always as adviser and coordinator rather than operator.',
    variant: 'cards',
    cards: [
      {
        title: 'Climate-Controlled Facilities',
        desc: 'Acquisition and disposition advisory for climate-controlled assets, with attention to mechanical systems, unit mix and operating costs.',
      },
      {
        title: 'Drive-Up & Surface Facilities',
        desc: 'Advisory on traditional drive-up and surface storage properties, evaluating access, visibility, site layout and expansion potential.',
      },
      {
        title: 'Operator & Platform Review',
        desc: 'Assessment of third-party management agreements, brand platforms, fee structures and operator track record.',
      },
      {
        title: 'Rent Roll & Expense Review',
        desc: 'Detailed review of occupancy, street rates, unit mix, discounts, payroll, marketing, maintenance and insurance costs.',
      },
      {
        title: 'Expansion & Conversion',
        desc: 'Evaluation of expansion, conversion and adaptive-reuse opportunities, including cost, entitlement and competitive supply.',
      },
      {
        title: '1031 Replacement Sourcing',
        desc: 'Like-kind self-storage replacement sourcing for exchange buyers, coordinated with qualified intermediaries and tax counsel.',
      },
    ],
  },
  {
    id: 'underwriting',
    eyebrow: 'Underwriting & Process',
    title: 'Underwriting occupancy, rate and the',
    titleEm: 'operator.',
    intro:
      'Self-storage models depend on operating data and local competition. We organise diligence around four decision gates.',
    variant: 'steps',
    steps: [
      {
        step: '01',
        title: 'Mandate & Market Brief',
        desc: 'Define target markets, format, unit mix, operator model, leverage and hold period in a written mandate.',
      },
      {
        step: '02',
        title: 'Supply & Location Review',
        desc: 'Assess population, household density, competing supply, visibility, access, zoning and expansion potential.',
      },
      {
        step: '03',
        title: 'Operating & Capex Model',
        desc: 'Underwrite occupancy, street rates, unit mix, discounts, operating expenses, marketing, capital reserves and exit value.',
      },
      {
        step: '04',
        title: 'Execution & Closing',
        desc: 'Coordinate environmental, property condition, title and lender diligence, and licensed brokers through to closing.',
      },
    ],
  },
  {
    id: 'risks',
    eyebrow: 'Risks & Considerations',
    title: 'What can erode self-storage cash flow — and how',
    titleEm: 'we test it.',
    intro:
      'Short lease terms make storage income nimble but competitive. These are the considerations we focus on before a principal commits.',
    variant: 'kv',
    rows: [
      {
        k: 'Competitive Supply',
        v: 'New facilities can pressure occupancy and street rates quickly. Review existing and planned supply, including competing climate-controlled projects.',
      },
      {
        k: 'Operator Execution',
        v: 'Marketing, pricing, staffing and expense control are operator-driven. Review platform, incentive structure and track record in similar markets.',
      },
      {
        k: 'Rate & Occupancy Volatility',
        v: 'Month-to-month leases can reset rapidly. Stress rate and occupancy assumptions and model marketing costs needed to sustain volume.',
      },
      {
        k: 'Operating Cost Inflation',
        v: 'Insurance, payroll, utilities, property taxes and marketing costs have risen. Verify trailing expenses and model realistic growth.',
      },
      {
        k: 'Physical Condition & Environmental',
        v: 'Climate-controlled facilities carry mechanical capital needs, and older sites may have environmental history. Complete technical and environmental diligence.',
      },
      {
        k: 'Security & Liability',
        v: 'Access control, lighting, insurance and liability management affect operating risk. Review security systems and claims history.',
      },
    ],
  },
  {
    id: 'mandate',
    eyebrow: 'Engage Murivest',
    title: 'Self-storage rewards operating and submarket',
    titleEm: 'precision.',
    variant: 'cta',
    ctaTitle: 'Evaluating a self-storage acquisition, disposition or expansion?',
    ctaEm: 'Begin with a confidential briefing.',
    ctaLabel: 'Discuss a Self-Storage Mandate',
    ctaHref: '/usa/contact',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What self-storage assets does Murivest advise on?',
    answer:
      'We advise on climate-controlled and drive-up storage facilities, and on selective expansion and conversion opportunities. Each mandate is scoped to the format, market and operating structure.',
  },
  {
    question: 'Why is self-storage considered resilient?',
    answer:
      'Storage demand is tied to life events and small-business needs rather than discretionary spending, and month-to-month leases allow operators to adjust rents. That said, local supply and operator execution still drive performance.',
  },
  {
    question: 'How does Murivest assess operator quality?',
    answer:
      'We review the management platform, brand and revenue management systems, fee structures, staff and marketing approach, and track record in comparable markets. Operating capability is central to storage performance.',
  },
  {
    question: 'What is the difference between climate-controlled and drive-up storage?',
    answer:
      'Climate-controlled units offer temperature and humidity control for higher-value goods and a rent premium, but require specialized mechanical systems and higher operating costs. Drive-up units are simpler and cheaper to operate but face more direct competition.',
  },
  {
    question: 'How does new supply affect self-storage underwriting?',
    answer:
      'New facilities can quickly pressure occupancy and street rates because tenants can move easily. We review existing and planned competitive supply and stress occupancy, rates and marketing costs accordingly.',
  },
  {
    question: 'Can self-storage be acquired through a 1031 exchange?',
    answer:
      'Self-storage real property held for investment may qualify as like-kind replacement property. We coordinate with your qualified intermediary and tax counsel and do not provide tax advice.',
  },
  {
    question: 'Which self-storage markets do you follow?',
    answer:
      'We follow growth and gateway markets across Texas, Florida, California, Georgia, Nevada, the Carolinas and select Mountain West metros, with attention to population, supply and operating fundamentals.',
  },
  {
    question: 'Does Murivest guarantee self-storage returns or occupancy?',
    answer:
      'No. Self-storage carries operating, supply and capital risks. We do not guarantee returns, occupancy or rate outcomes.',
  },
];

const RELATED = [
  { label: 'All Property Sectors', href: '/usa/properties' },
  { label: 'Commercial Real Estate Services', href: '/usa/commercial-real-estate' },
  { label: 'Multifamily Sector Brief', href: '/usa/properties/multifamily' },
  { label: 'Net Lease Sector Brief', href: '/usa/properties/net-lease' },
  { label: '1031 Exchange Advisory', href: '/usa/1031-exchange' },
  { label: 'Request a Confidential Briefing', href: '/usa/contact' },
];

const NOTICE =
  'This page is general information and is not tax, legal, operational, environmental, investment or appraisal advice. Murivest provides mandate-based commercial real estate advisory and sourcing, working alongside the investor’s own advisers and licensed US professionals. All engagements are subject to written scope, KYC/AML verification and confidentiality. No return is guaranteed.';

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
      name: 'US Self-Storage Real Estate Advisory',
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

export default function SelfStoragePage() {
  return (
    <EditorialPage
      eyebrow="Self-Storage · US Commercial Real Estate"
      title="Self-storage is an operating business in"
      titleEm="real estate clothing."
      description="Murivest advises institutions, family offices and private principals on US self-storage real estate — climate-controlled and drive-up facilities. We test demand, competitive supply, operator capability and expense control before you commit."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="Self-storage mandates begin with the operator and submarket."
      closingEm="Let us frame yours."
      closingDescription="Share the market, facility profile and capital programme you are considering. We will outline the opportunity set and the diligence path before any commitment is made."
      primaryLabel="Discuss a Self-Storage Mandate"
      primaryHref="/usa/contact"
      secondaryLabel="All Property Sectors"
      secondaryHref="/usa/properties"
      midCtaAfter={-1}
      jsonLd={jsonLd}
    />
  );
}
