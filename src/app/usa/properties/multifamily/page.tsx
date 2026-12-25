import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
  type EditorialStat,
} from '../../components/EditorialPage';

const BASE = 'https://murivest.com';
const PATH = '/usa/properties/multifamily';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'US Multifamily Real Estate Advisory | Murivest';
const DESCRIPTION =
  'Mandate-only advisory on US multifamily real estate — garden-style, mid-rise and high-rise rental communities. Underwritten on submarket supply, rent rolls, operating costs and agency debt depth.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'multifamily real estate advisory',
    'US apartment investment',
    'multifamily investment sales USA',
    'garden style apartment investment',
    'mid rise multifamily advisory',
    'agency debt multifamily',
    'rent roll underwriting',
    'multifamily 1031 exchange',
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
  { name: 'Multifamily', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: 'Core Sector', label: 'Housing is a non-discretionary expense' },
  { value: 'Submarket-Led', label: 'Supply, wages and expenses decide returns' },
  { value: 'Agency Debt', label: 'Deep lender market for stabilised communities' },
  { value: '1031 Destination', label: 'Common replacement for capital leaving other assets' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'market-context',
    eyebrow: 'Market Context',
    title: 'Multifamily is a core allocation — decided at',
    titleEm: 'submarket level.',
    intro:
      'Housing demand is durable, but rent growth has normalised from peak levels. The spread between winning and average communities now lives in supply, expenses and debt.',
    variant: 'editorial',
    paragraphs: [
      'US multifamily remains the deepest institutional real estate sector, supported by household formation, housing affordability constraints and a broad renter base. Rent growth has moderated from the elevated levels of 2021–2022 as new supply arrived in several Sun Belt and gateway markets, yet occupancy and collections have generally remained resilient relative to other commercial property types.',
      'Performance varies sharply by submarket and vintage. Markets with heavy delivery pipelines face concession pressure and slower lease-up, while supply-constrained metros and well-located older communities can still support steady cash-flow growth. Operating expenses — particularly insurance, property taxes and payroll — have risen materially, and expense growth can erode apparent rent gains.',
      'Murivest advises on acquisitions and dispositions of garden-style, mid-rise and high-rise rental communities, with focus on supply-constrained and growth markets. We underwrite the rent roll, expense structure, capex needs and debt options, and we coordinate with your tax counsel and qualified intermediary where a 1031 exchange is involved.',
    ],
    atAGlance:
      'Multifamily underwriting starts with the rent roll and the immediate competitive set. We test sustainable occupancy, loss-to-lease, expense normalisation, insurance and tax reassessment risk, and exit liquidity by community.',
  },
  {
    id: 'drivers',
    eyebrow: 'Demand Drivers',
    title: 'What sustains multifamily demand and',
    titleEm: 'investor appetite.',
    intro:
      'Structural demand is supportive, but capital allocation is increasingly selective about market, vintage and operating strategy.',
    variant: 'cards',
    cards: [
      {
        title: 'Household Formation',
        desc: 'Population growth and new household formation provide the primary demand engine, particularly in migration-heavy metros.',
      },
      {
        title: 'Ownership Affordability',
        desc: 'Elevated home prices and mortgage rates keep prospective buyers in the rental market for longer, supporting renter demand.',
      },
      {
        title: 'Supply Pipeline & Absorption',
        desc: 'New deliveries vary sharply by submarket. Markets where construction has slowed can tighten quickly; heavy pipelines face lease-up pressure.',
      },
      {
        title: 'Agency & Bank Debt Depth',
        desc: 'Fannie Mae and Freddie Mac and banks provide competitive debt for stabilised communities, supporting liquidity and refinancing.',
      },
      {
        title: 'Operating Scalability',
        desc: 'Professional management, revenue management and value-add renovations create levers beyond market rent growth.',
      },
      {
        title: '1031 & Private Capital Demand',
        desc: 'Apartments remain a preferred destination for exchange buyers and private capital seeking passive, professionally managed income.',
      },
    ],
  },
  {
    id: 'advisory-scope',
    eyebrow: 'Advisory Scope',
    title: 'Where Murivest is engaged on multifamily',
    titleEm: 'mandates.',
    intro:
      'We cover the principal multifamily formats and strategies, from stabilised core communities to selective value-add and development-stage assets.',
    variant: 'cards',
    cards: [
      {
        title: 'Garden-Style Communities',
        desc: 'Acquisition and disposition advisory for low-density, suburban rental communities with broad buyer appeal.',
      },
      {
        title: 'Mid-Rise & High-Rise',
        desc: 'Advisory on denser urban and infill communities, with attention to construction quality, amenities, parking and operating costs.',
      },
      {
        title: 'Rent Roll & Expense Underwriting',
        desc: 'Detailed review of rents, occupancy, concessions, taxes, insurance, payroll and capex under a normalised operating model.',
      },
      {
        title: 'Value-Add & Renovation',
        desc: 'Evaluation of interior and amenity renovation programmes, unit turn costs, rent premiums and execution risk with operators.',
      },
      {
        title: 'Portfolio & Bulk Transactions',
        desc: 'Multi-property dispositions and acquisitions for institutional owners, sequenced around supply, debt and capital deployment.',
      },
      {
        title: '1031 Replacement Sourcing',
        desc: 'Like-kind apartment sourcing under the 45-day and 180-day deadlines, coordinated with qualified intermediaries and tax counsel.',
      },
    ],
  },
  {
    id: 'underwriting',
    eyebrow: 'Underwriting & Process',
    title: 'Underwriting the rent roll through the expense',
    titleEm: 'line.',
    intro:
      'A multifamily model is only as reliable as its operating assumptions. We organise diligence around four decision gates.',
    variant: 'steps',
    steps: [
      {
        step: '01',
        title: 'Mandate & Market Brief',
        desc: 'Define target metros, asset size, vintage, strategy, leverage and hold period in a written mandate.',
      },
      {
        step: '02',
        title: 'Submarket & Supply Review',
        desc: 'Assess household formation, employment, delivery pipeline, absorption, concessions and competing communities.',
      },
      {
        step: '03',
        title: 'Rent Roll & Expense Model',
        desc: 'Underwrite in-place and market rents, occupancy, taxes, insurance, payroll, management, reserves and capex under realistic growth.',
      },
      {
        step: '04',
        title: 'Execution & Closing',
        desc: 'Coordinate inspections, environmental review, insurance and tax diligence, lenders and licensed brokers through to closing.',
      },
    ],
  },
  {
    id: 'risks',
    eyebrow: 'Risks & Considerations',
    title: 'What can erode multifamily cash flow — and how',
    titleEm: 'we test it.',
    intro:
      'Multifamily is defensive, not risk-free. These are the considerations we focus on before a principal commits.',
    variant: 'kv',
    rows: [
      {
        k: 'Supply & Concessions',
        v: 'New deliveries can force concessions and slow lease-up. Review the submarket delivery schedule and absorption, not metro headlines.',
      },
      {
        k: 'Insurance & Taxes',
        v: 'Insurance premiums and reassessments have risen sharply in many markets. Verify current costs and model future increases conservatively.',
      },
      {
        k: 'Expense Normalisation',
        v: 'Seller pro formas often understate payroll, repairs and administrative costs. Compare trailing actuals with the buyer’s operating plan.',
      },
      {
        k: 'Rent Regulation & Housing Policy',
        v: 'State and local rent control, eviction rules and affordability mandates can affect cash flow. Confirm the regulatory regime in each jurisdiction.',
      },
      {
        k: 'Debt & Refinance Risk',
        v: 'Rates, prepayment penalties and loan maturity can affect returns. Model refinancing and coverage ratios under plausible rate paths.',
      },
      {
        k: 'Physical Condition & Capex',
        v: 'Deferred maintenance, roofs, HVAC and plumbing can require substantial capital. Complete property condition review and budget reserves.',
      },
    ],
  },
  {
    id: 'mandate',
    eyebrow: 'Engage Murivest',
    title: 'Multifamily rewards disciplined submarket and',
    titleEm: 'expense work.',
    variant: 'cta',
    ctaTitle: 'Evaluating a multifamily acquisition, disposition or 1031 replacement?',
    ctaEm: 'Begin with a confidential briefing.',
    ctaLabel: 'Discuss a Multifamily Mandate',
    ctaHref: '/usa/contact',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What multifamily assets does Murivest advise on?',
    answer:
      'We advise on garden-style, mid-rise and high-rise rental communities, from stabilised core assets to selective value-add and development-stage opportunities. Each mandate is scoped to market, vintage and strategy.',
  },
  {
    question: 'Why is submarket selection so important in multifamily?',
    answer:
      'Supply pipelines, employment growth, wages and renter demand vary by submarket within a metro. A community’s occupancy, rent growth and exit liquidity depend on its immediate competitive set, so we underwrite at submarket level rather than relying on metro averages.',
  },
  {
    question: 'How do rising insurance and property taxes affect underwriting?',
    answer:
      'Insurance and tax increases can consume a significant share of rent growth. We verify current bills, review reassessment risk and insurance adequacy, and model conservative expense growth rather than relying on seller historicals.',
  },
  {
    question: 'How does Murivest approach value-add multifamily?',
    answer:
      'We test the renovation scope, unit turn costs, achievable rent premiums, lease-up timing and operator capability. We also model the plan with the upside discounted so the basis must work even if execution is slower than expected.',
  },
  {
    question: 'Why are apartments common 1031 replacement property?',
    answer:
      'Multifamily offers deep buyer and lender markets, professional management and broad investor familiarity. That makes it a common destination for exchange capital, provided the replacement meets the investor’s value, debt and deadline requirements.',
  },
  {
    question: 'Which multifamily markets do you follow?',
    answer:
      'We follow growth and gateway markets across Texas, Florida, Georgia, the Carolinas, Arizona, Tennessee and select Mountain West metros, with attention to supply pipelines, employment and operating costs.',
  },
  {
    question: 'Does Murivest act as a property manager or operator?',
    answer:
      'No. Murivest is an advisory and sourcing firm. We do not manage properties or act as an operator; we coordinate with professional operators and your advisers as part of a mandate.',
  },
  {
    question: 'Does Murivest guarantee multifamily returns?',
    answer:
      'No. We do not guarantee returns, occupancy or rent growth. Our role is to test assumptions, surface risks and coordinate execution so your investment decision rests on evidence.',
  },
];

const RELATED = [
  { label: 'All Property Sectors', href: '/usa/properties' },
  { label: 'Commercial Real Estate Services', href: '/usa/commercial-real-estate' },
  { label: 'Multifamily For Sale', href: '/usa/commercial-real-estate/multifamily/for-sale' },
  { label: '1031 Exchange into Multifamily', href: '/usa/1031-exchange' },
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
      name: 'US Multifamily Real Estate Advisory',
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

export default function MultifamilyPage() {
  return (
    <EditorialPage
      eyebrow="Multifamily · US Commercial Real Estate"
      title="Multifamily is a housing business, underwritten"
      titleEm="community by community."
      description="Murivest advises institutions, family offices and private principals on US multifamily real estate — garden-style, mid-rise and high-rise rental communities. We test submarket supply, rent rolls, operating costs and debt depth before you commit."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="Multifamily mandates start with the submarket question."
      closingEm="Let us frame yours."
      closingDescription="Share your target markets, community profile and capital programme. We will outline the opportunity set and the diligence path before any commitment is made."
      primaryLabel="Discuss a Multifamily Mandate"
      primaryHref="/usa/contact"
      secondaryLabel="Explore 1031 Exchange Advisory"
      secondaryHref="/usa/1031-exchange"
      midCtaAfter={-1}
      jsonLd={jsonLd}
    />
  );
}
