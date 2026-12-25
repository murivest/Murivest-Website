import type { Metadata } from 'next';
import EditorialPage from '../../components/EditorialPage';
import type {
  EditorialFaq,
  EditorialSection,
  EditorialStat,
} from '../../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/insights/analysis';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'US Commercial Real Estate Market Analysis: Pricing, Supply & Debt | Murivest';
const DESCRIPTION =
  'Murivest market analysis of US commercial real estate — cap-rate and pricing trends, supply and absorption, debt markets, sector rotation and regional divergence, presented through a transparent analytical framework.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'US commercial real estate market analysis',
    'CRE cap rate analysis',
    'apartment supply pipeline',
    'commercial real estate debt markets',
    'sector rotation real estate',
    'regional divergence CRE',
    'institutional real estate research',
    'Murivest analysis',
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
const CRUMBS = [
  { name: 'Home', path: '/' },
  { name: 'United States', path: '/usa' },
  { name: 'Insights', path: '/usa/insights' },
  { name: 'Analysis', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: '06', label: 'Analysis programmes' },
  { value: '06', label: 'Framework layers' },
  { value: '04', label: 'Data disciplines' },
  { value: 'Quarterly', label: 'Review cycle' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'discipline',
    eyebrow: 'Analysis, Not Anecdote',
    title: 'What the data says,',
    titleEm: 'and what it cannot.',
    variant: 'editorial',
    paragraphs: [
      'US commercial real estate generates more data than most principals can use. The analytical task is not to collect more series but to decide which indicators actually bear on a decision — and at what level of geography and time horizon.',
      'Murivest Analysis examines six programmes: pricing and cap rates, supply and absorption, debt and capital markets, sector rotation, regional divergence and cross-border capital flows. Each piece states its data sources, the period covered and the limitations of the evidence.',
      'We do not publish forecasts as promises. Where we offer a view, it is framed as a scenario with the conditions that would confirm or undermine it. Readers should form their own conclusions with their advisers.',
    ],
    atAGlance:
      'Quarterly and event-driven analysis of US commercial real estate pricing, supply, debt markets, sector rotation and regional divergence. General information only, not investment advice or a forecast of returns.',
    cards: [
      {
        title: 'Granularity matters',
        desc: 'National averages hide the submarket differences that decide returns. We prefer metro, submarket and asset-level evidence.',
      },
      {
        title: 'Show the method',
        desc: 'Every exhibit states its source, period and definition so that a reader can reproduce or challenge the analysis.',
      },
      {
        title: 'State the uncertainty',
        desc: 'Where data is thin, lagging or revised, we say so rather than presenting a false precision.',
      },
    ],
  },
  {
    id: 'programmes',
    eyebrow: 'Analysis Programmes',
    title: 'Six programmes,',
    titleEm: 'one evidentiary standard.',
    variant: 'cards',
    intro:
      'Each programme tracks a distinct set of indicators. Together they form the market view we bring to a mandate briefing.',
    cards: [
      {
        tag: 'Programme 01',
        title: 'Pricing & Cap Rates',
        desc: 'Movement in going-in and exit cap rates by sector and metro, transaction evidence and the gap between buyer and seller expectations.',
      },
      {
        tag: 'Programme 02',
        title: 'Supply & Absorption',
        desc: 'Deliveries, permits, starts and net absorption for apartments and industrial assets, with attention to submarket concentration.',
      },
      {
        tag: 'Programme 03',
        title: 'Debt & Capital Markets',
        desc: 'Treasury yields, credit spreads, agency and bank lending conditions, loan maturities and the cost and availability of refinancing.',
      },
      {
        tag: 'Programme 04',
        title: 'Sector Rotation',
        desc: 'How relative pricing and fundamentals are shifting between multifamily, industrial, office, retail and specialty real estate.',
      },
      {
        tag: 'Programme 05',
        title: 'Regional Divergence',
        desc: 'Employment, migration and income trends across Sun Belt, gateway and secondary metros, and what they mean for rent and exit depth.',
      },
      {
        tag: 'Programme 06',
        title: 'Cross-Border Flows',
        desc: 'Currency movements, withholding and treaty factors and the allocation patterns of non-US institutional and family-office capital.',
      },
    ],
  },
  {
    id: 'framework',
    eyebrow: 'Analytical Framework',
    title: 'From macro to',
    titleEm: 'the asset’s cash flow.',
    variant: 'table',
    intro:
      'We read the market in layers. A conclusion at any layer must be consistent with the evidence in the layers above and below it.',
    table: {
      caption: 'Exhibit A · The six-layer framework',
      sideNote: 'Illustrative framework · general information',
      columns: ['Layer', 'Indicators', 'What it tells us'],
      rows: [
        ['Macro', 'Policy rates, inflation, employment', 'Cost of capital and demand backdrop'],
        ['Capital markets', 'Treasury yields, spreads, lending terms', 'Financing availability and pricing'],
        ['Metro', 'Population, jobs, permits, income', 'Structural demand and supply pressure'],
        ['Submarket', 'Rents, vacancy, absorption, concessions', 'Real pricing power at asset level'],
        ['Asset', 'NOI, capex, lease profile, condition', 'Cash-flow durability and risk'],
        ['Structure', 'Leverage, covenants, entity, tax', 'Who bears the downside and how'],
      ],
      note: 'The framework is an analytical aid, not a valuation model. Conclusions require asset-specific diligence and advice from licensed professionals.',
    },
  },
  {
    id: 'data',
    eyebrow: 'Data Discipline',
    title: 'Four rules we apply',
    titleEm: 'before publishing a number.',
    variant: 'kv',
    intro:
      'Analytical credibility rests on how carefully the underlying data is handled. These rules govern every exhibit we publish.',
    rows: [
      {
        k: 'Source before series',
        v: 'We prefer primary sources — public agencies, official releases and transaction records — and attribute secondary data clearly.',
      },
      {
        k: 'Compare like with like',
        v: 'Definitions of NOI, vacancy, absorption and cap rate differ between providers. We state the definition used and avoid mixing series.',
      },
      {
        k: 'Mind the lag',
        v: 'Transaction and appraisal data lag the market. We date every exhibit and flag where revision risk is material.',
      },
      {
        k: 'Separate signal from noise',
        v: 'One quarter is rarely a trend. We look for persistence across periods and corroboration across independent indicators.',
      },
    ],
  },
  {
    id: 'questions',
    eyebrow: 'Open Questions',
    title: 'What we are',
    titleEm: 'testing now.',
    variant: 'dark',
    intro:
      'A short list of the analytical questions on the desk. They are working hypotheses, not conclusions or recommendations.',
    paragraphs: [
      'Each question has an indicator we are watching and a condition that would change our view. We publish findings as the evidence develops.',
    ],
    cards: [
      {
        title: 'Has price discovery returned?',
        desc: 'Watch: closed transaction volume and cap-rate dispersion between bid and ask. A sustained rise in completed deals would suggest the gap is closing.',
      },
      {
        title: 'Can supply be absorbed?',
        desc: 'Watch: submarket-level deliveries against net absorption and rent concessions. Persistent concession growth would signal oversupply in specific metros.',
      },
      {
        title: 'Is debt available at scale?',
        desc: 'Watch: agency and bank lending volumes, spreads and maturity extensions. Tighter terms would defer refinancing and pressure sellers.',
      },
    ],
    quote:
      'Analysis is the discipline of holding two ideas at once: the evidence we have, and the confidence we should place in it.',
  },
  {
    id: 'mandate',
    eyebrow: 'Analysis in a Mandate',
    title: 'How market analysis',
    titleEm: 'sharpens a brief.',
    variant: 'steps',
    intro:
      'Analysis is not a separate product. Inside a mandate it informs the markets we screen, the assumptions we test and the timing of a bid.',
    steps: [
      {
        step: '01',
        title: 'Set the question',
        desc: 'The brief defines the markets, sectors, hold period and return profile the principal is targeting.',
      },
      {
        step: '02',
        title: 'Map the evidence',
        desc: 'We assemble metro and submarket indicators relevant to the brief and identify where data is strong or thin.',
      },
      {
        step: '03',
        title: 'Test the assumptions',
        desc: 'Rent growth, exit yields and financing costs are stress-tested against the analytical view before an offer is shaped.',
      },
      {
        step: '04',
        title: 'Monitor through hold',
        desc: 'Where a mandate continues post-acquisition, the same indicators inform reporting and exit timing discussions.',
      },
    ],
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What does Murivest Analysis cover?',
    answer:
      'Six programmes: pricing and cap rates, supply and absorption, debt and capital markets, sector rotation, regional divergence and cross-border capital flows — all focused on US commercial real estate.',
  },
  {
    question: 'How often is market analysis published?',
    answer:
      'The core review cycle is quarterly, with event-driven updates when financing conditions, policy or market data warrant. Cadence follows substance rather than a fixed quota.',
  },
  {
    question: 'What data sources do you use?',
    answer:
      'Primarily public sources such as Federal Reserve releases, Census construction data and Bureau of Labor Statistics employment series, supplemented by market transaction evidence and our own mandate experience. Sources are attributed in each piece.',
  },
  {
    question: 'Do you publish price forecasts?',
    answer:
      'No. We publish scenario analysis and the conditions that would confirm or undermine a view. We do not forecast returns or guarantee outcomes.',
  },
  {
    question: 'Can I use your exhibits in an investment committee paper?',
    answer:
      'You may reference published exhibits with attribution to Murivest and their source. You remain responsible for confirming definitions, currency of data and suitability for your own purposes.',
  },
  {
    question: 'How does analysis differ from Murivest Research?',
    answer:
      'Analysis tracks market indicators and pricing on a recurring cycle. Research papers are longer studies of a sector or theme with fuller data exhibits, published on the research desk.',
  },
  {
    question: 'Does Murivest Analysis recommend markets or assets?',
    answer:
      'No. It is general market analysis, not a recommendation to acquire or dispose of any asset or security, and not tax or legal advice.',
  },
  {
    question: 'Can I request analysis on a specific metro?',
    answer:
      'Where a metro is relevant to a live mandate or briefing, we can discuss our view and the underlying evidence. Broader coverage requests can be raised through the contact page.',
  },
];

const RELATED = [
  { label: 'Insights Hub', href: '/usa/insights' },
  { label: 'Insights · Articles', href: '/usa/insights/articles' },
  { label: 'Insights · Commentary', href: '/usa/insights/commentary' },
  { label: 'Murivest Research', href: '/usa/research' },
  { label: 'US Markets', href: '/usa/markets' },
  { label: 'Resources · Calculators', href: '/usa/resources/calculators' },
];

const SOURCES = [
  {
    label: 'Federal Reserve: Selected Interest Rates (H.15)',
    href: 'https://www.federalreserve.gov/releases/h15/',
  },
  {
    label: 'U.S. Census Bureau: Building Permits Survey',
    href: 'https://www.census.gov/construction/bps/',
  },
  {
    label: 'U.S. Bureau of Labor Statistics',
    href: 'https://www.bls.gov/',
  },
];

const NOTICE =
  'Murivest Analysis is general market information and commentary, not tax, legal, accounting or investment advice, and not an offer or solicitation for any security or asset. Exhibits are illustrative and based on sources believed reliable but not warranted. Murivest provides mandate-based advisory and sourcing under written scope, subject to KYC/AML verification. No return is guaranteed.';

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
      isPartOf: { '@id': `${BASE}/#website` },
      publisher: { '@id': `${BASE}/#organization` },
      breadcrumb: { '@id': `${URL}#breadcrumb` },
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
  ],
};

/* ─── PAGE ────────────────────────────────────────────────────── */
export default function AnalysisPage() {
  return (
    <EditorialPage
      eyebrow="Insights · Analysis"
      title="Evidence first,"
      titleEm="conviction second."
      description="A transparent analytical framework for US commercial real estate — pricing, supply, debt markets, sector rotation, regional divergence and cross-border flows, read in six layers from macro to structure."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="How our market analysis is built, what it covers and how to use it."
      related={RELATED}
      sources={SOURCES}
      notice={NOTICE}
      reviewed="2026-11-21"
      closingTitle="Market analysis frames the market."
      closingEm="Diligence frames the asset."
      closingDescription="If a market view is informing a live acquisition, refinancing or disposal, bring us the brief and we will test it against asset-level evidence."
      primaryLabel="Request a Confidential Briefing"
      primaryHref="/usa/contact"
      secondaryLabel="Explore US Markets"
      secondaryHref="/usa/markets"
      jsonLd={jsonLd}
      midCtaTitle="Every forecast is a scenario."
      midCtaEm="Every scenario needs a brief."
      midCtaLabel="Discuss Market Exposure"
      midCtaHref="/usa/contact"
    />
  );
}
