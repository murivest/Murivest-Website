import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
  type EditorialStat,
} from '../../components/EditorialPage';

const BASE = 'https://murivest.com';
const PATH = '/usa/properties/hospitality';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'US Hospitality Real Estate Advisory | Murivest';
const DESCRIPTION =
  'Mandate-only advisory on US hospitality real estate — select-service, full-service and boutique hotels. Underwritten on market segmentation, operator capability and cash-flow seasonality.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'hospitality real estate advisory',
    'hotel investment sales USA',
    'select service hotel investment',
    'hotel underwriting RevPAR',
    'hospitality operator selection',
    'US hotel real estate advisory',
    'hotel 1031 exchange',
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
  { name: 'Hospitality', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: 'Operating Asset', label: 'Cash flow depends on daily execution' },
  { value: 'RevPAR Driven', label: 'Occupancy, rate and segmentation set income' },
  { value: 'Brand & Operator', label: 'Management and franchise choices matter' },
  { value: 'Cycle-Aware', label: 'Supply, demand and capex timed to the cycle' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'market-context',
    eyebrow: 'Market Context',
    title: 'Hotels are operating businesses wrapped in',
    titleEm: 'real estate.',
    intro:
      'Hospitality has recovered strongly from the pandemic, but performance is uneven by segment, market and asset quality. Underwriting must respect the daily volatility of the income.',
    variant: 'editorial',
    paragraphs: [
      'US hospitality demand is supported by a resilient consumer, business travel recovery, group and event demand, and limited new supply in many markets after a prolonged construction lull. Select-service hotels in drive-to and secondary markets have generally shown durable margins, while upper-upscale and resort assets depend more on group, international and leisure discretionary spend.',
      'Hotel cash flows are more volatile than leased real estate. Revenue is reset nightly, labour and operating costs are largely variable but sticky on the way down, and capital expenditure for rooms, public areas and brand standards is continuous. Brand affiliation, management agreements and franchise standards can materially affect both performance and the flexibility to change strategy or sell.',
      'Murivest advises on acquisitions and dispositions across select-service, full-service and boutique hotels, with attention to market segmentation, operator track record, brand positioning and the capital plan. We coordinate with hospitality specialists, operators and lenders so that the real estate basis and the business plan are tested together.',
    ],
    atAGlance:
      'Hospitality underwriting begins with the market and the operator, not the cap rate. We model rooms revenue, departmental and undistributed expenses, fixed charges, management fees and reserve capex through a realistic cycle.',
  },
  {
    id: 'drivers',
    eyebrow: 'Demand Drivers',
    title: 'What drives hotel performance and',
    titleEm: 'investor appetite.',
    intro:
      'Travel demand is only one input. Supply discipline, operating talent and brand strength determine whether an asset captures the upside.',
    variant: 'cards',
    cards: [
      {
        title: 'Leisure & Business Travel',
        desc: 'Blended demand from leisure, corporate, group and event segments drives occupancy and rate across markets and hotel tiers.',
      },
      {
        title: 'Limited New Supply',
        desc: 'Higher construction and financing costs have slowed hotel starts, supporting pricing power in markets with strong demand growth.',
      },
      {
        title: 'Operating Efficiency',
        desc: 'Labour scheduling, revenue management and cost discipline separate high-margin operators from the rest of the field.',
      },
      {
        title: 'Brand & Loyalty Platforms',
        desc: 'Franchise affiliation brings distribution, loyalty demand and standards, but also fees and compliance obligations.',
      },
      {
        title: 'Adaptive Reuse & Conversions',
        desc: 'Older office and retail stock can present conversion opportunities, subject to cost, zoning and brand feasibility.',
      },
      {
        title: 'Domestic Drive-To Demand',
        desc: 'Drive-to and secondary markets benefit from regional travel and lower reliance on international or group demand.',
      },
    ],
  },
  {
    id: 'advisory-scope',
    eyebrow: 'Advisory Scope',
    title: 'How Murivest supports hospitality',
    titleEm: 'mandates.',
    intro:
      'We act as adviser and coordinator — not as hotel operator, brand or lender — and tailor the scope to the asset and the strategy.',
    variant: 'cards',
    cards: [
      {
        title: 'Select-Service Hotels',
        desc: 'Acquisition and disposition advisory for limited-service and select-service assets with lean operating models and broad buyer appeal.',
      },
      {
        title: 'Full-Service & Resort',
        desc: 'Advisory on upper-upscale, full-service and resort hotels, where group demand, amenities and management complexity drive value.',
      },
      {
        title: 'Boutique & Lifestyle',
        desc: 'Sourcing and review of independent and lifestyle hotels, assessing brand fit, food and beverage execution and market positioning.',
      },
      {
        title: 'Operator & Brand Review',
        desc: 'Evaluation of management agreements, franchise affiliations, incentive fees and the operator’s track record in the relevant segment.',
      },
      {
        title: 'Capex & PIP Planning',
        desc: 'Coordination of property improvement plans, renovation budgets and displacement analysis with technical and brand advisers.',
      },
      {
        title: 'Portfolio & 1031 Mandates',
        desc: 'Hotel portfolio dispositions and like-kind replacement sourcing for principals, coordinated with qualified intermediaries and tax counsel.',
      },
    ],
  },
  {
    id: 'underwriting',
    eyebrow: 'Underwriting & Process',
    title: 'Underwriting nightly revenue through a',
    titleEm: 'full cycle.',
    intro:
      'Hotel models require segment-level assumptions and a clear view of the operator. We structure diligence around four decision gates.',
    variant: 'steps',
    steps: [
      {
        step: '01',
        title: 'Mandate & Strategy Brief',
        desc: 'Define segment, geography, brand profile, operator model, leverage and hold period in a written mandate.',
      },
      {
        step: '02',
        title: 'Market & Competitive Review',
        desc: 'Assess demand generators, competitive supply, segmentation, historical occupancy and rate, and the renovation or repositioning need.',
      },
      {
        step: '03',
        title: 'Operating Model & Capex',
        desc: 'Underwrite rooms revenue, departmental margins, fixed costs, management fees, reserves and the property improvement plan over the hold.',
      },
      {
        step: '04',
        title: 'Execution & Closing',
        desc: 'Coordinate operators, brand approvals, inspections, environmental review, lenders and licensed brokers through to closing.',
      },
    ],
  },
  {
    id: 'risks',
    eyebrow: 'Risks & Considerations',
    title: 'What makes hotel cash flow fragile — and how',
    titleEm: 'we test it.',
    intro:
      'Hospitality can deliver strong returns in the right hands and erode capital quickly in the wrong ones. These are the central risks we examine.',
    variant: 'kv',
    rows: [
      {
        k: 'Operating Volatility',
        v: 'Revenue resets daily and expenses are slow to flex downward. Stress occupancy, rate and margin assumptions through a downturn, not just a base case.',
      },
      {
        k: 'Operator Alignment',
        v: 'The wrong manager or incentive structure can destroy value. Review track record, key-person dependence, fee structure and termination rights.',
      },
      {
        k: 'Brand & PIP Requirements',
        v: 'Franchise standards and property improvement plans can require large, timed capital outlays. Confirm scope, timing and the cost of leaving a brand.',
      },
      {
        k: 'Labour & Cost Inflation',
        v: 'Wages, utilities and insurance have risen materially. Underwrite staffing models and fixed cost exposure under realistic wage growth.',
      },
      {
        k: 'New Supply & Demand Shocks',
        v: 'Hotel development responds to strong performance, and demand can be hit by recessions, weather or travel disruptions. Monitor the pipeline by submarket.',
      },
      {
        k: 'Physical & Environmental',
        v: 'Deferred maintenance, life-safety systems and environmental matters can be costly. Complete technical and environmental diligence before commitment.',
      },
    ],
  },
  {
    id: 'mandate',
    eyebrow: 'Engage Murivest',
    title: 'Hospitality outcomes are decided by the operator and',
    titleEm: 'the basis.',
    variant: 'cta',
    ctaTitle: 'Considering a hotel acquisition, disposition or repositioning?',
    ctaEm: 'Start with a confidential briefing.',
    ctaLabel: 'Discuss a Hospitality Mandate',
    ctaHref: '/usa/contact',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What hospitality assets does Murivest advise on?',
    answer:
      'We advise on select-service, full-service, boutique and lifestyle hotels, and on selective resort and adaptive-reuse opportunities. Each mandate is scoped to the segment, brand profile and investment strategy.',
  },
  {
    question: 'Why is the operator so important in hotel underwriting?',
    answer:
      'Hotel income depends on daily revenue management and cost control. Management quality, brand affiliation and incentive alignment can be the difference between outperformance and capital erosion, so we review the operating model as closely as the real estate.',
  },
  {
    question: 'What is a PIP and why does it matter?',
    answer:
      'A property improvement plan is the brand-mandated renovation programme a hotel must complete to maintain or obtain affiliation. PIPs can be large and time-sensitive, and the cost must be modelled alongside the business plan and any renovation displacement.',
  },
  {
    question: 'How does Murivest underwrite hotel cash flow?',
    answer:
      'We build a segment-level model covering rooms revenue, occupancy and average rate, departmental and undistributed expenses, fixed charges, management and franchise fees, and reserve capex. Assumptions are stress-tested through a realistic cycle.',
  },
  {
    question: 'Does Murivest operate hotels or manage brands?',
    answer:
      'No. Murivest is an advisory and sourcing firm. We do not operate hotels, hold franchise agreements or provide brand management services. We coordinate operators and specialist advisers as part of a mandate.',
  },
  {
    question: 'Can a hotel be part of a 1031 exchange?',
    answer:
      'Hotel real property held for investment may qualify as like-kind property, but the business and personal property components, management arrangements and operational intensity require careful structuring. We coordinate with your qualified intermediary and tax counsel.',
  },
  {
    question: 'Which hospitality markets do you follow?',
    answer:
      'We follow drive-to and gateway markets across Florida, Texas, Arizona, Nevada, California, Georgia and the Carolinas, with attention to demand drivers, supply pipeline and operator depth.',
  },
  {
    question: 'Does Murivest guarantee hotel returns or occupancy?',
    answer:
      'No. Hospitality performance is subject to market, operating and economic risks. We do not guarantee returns, occupancy or brand approval, and we do not provide investment advice.',
  },
];

const RELATED = [
  { label: 'All Property Sectors', href: '/usa/properties' },
  { label: 'Commercial Real Estate Services', href: '/usa/commercial-real-estate' },
  { label: 'Retail Sector Brief', href: '/usa/properties/retail' },
  { label: 'Multifamily Sector Brief', href: '/usa/properties/multifamily' },
  { label: '1031 Exchange Advisory', href: '/usa/1031-exchange' },
  { label: 'Request a Confidential Briefing', href: '/usa/contact' },
];

const NOTICE =
  'This page is general information and is not tax, legal, operational, investment or appraisal advice. Murivest provides mandate-based commercial real estate advisory and sourcing, working alongside the investor’s own advisers and licensed US professionals. All engagements are subject to written scope, KYC/AML verification and confidentiality. No return is guaranteed.';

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
      name: 'US Hospitality Real Estate Advisory',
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

export default function HospitalityPage() {
  return (
    <EditorialPage
      eyebrow="Hospitality · US Commercial Real Estate"
      title="Hotel real estate is an operating business."
      titleEm="We underwrite both."
      description="Murivest advises institutions, family offices and private principals on US hospitality real estate — select-service, full-service and boutique hotels. We test market segmentation, operator capability, brand obligations and capex before you commit."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="The right hotel mandate begins with the operator question."
      closingEm="Let us map it with you."
      closingDescription="Share the segment, market and capital programme you are considering. We will outline the diligence path and the operating questions that decide the outcome."
      primaryLabel="Discuss a Hospitality Mandate"
      primaryHref="/usa/contact"
      secondaryLabel="All Property Sectors"
      secondaryHref="/usa/properties"
      midCtaAfter={-1}
      jsonLd={jsonLd}
    />
  );
}
