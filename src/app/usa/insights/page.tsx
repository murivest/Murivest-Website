import type { Metadata } from 'next';
import EditorialPage from '../components/EditorialPage';
import type {
  EditorialFaq,
  EditorialSection,
  EditorialStat,
} from '../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/insights';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'US Commercial Real Estate Market Insights & Analysis | Murivest';
const DESCRIPTION =
  'Murivest Insights publishes institutional commentary on US commercial real estate: market articles, pricing and capital-markets analysis, house commentary and sector research for allocators and their advisers.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'US commercial real estate insights',
    'CRE market analysis',
    'real estate market commentary',
    'cap rate trends',
    'US multifamily market outlook',
    'institutional real estate research',
    'commercial real estate thought leadership',
    'Murivest Insights',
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
  { name: 'Insights', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: '04', label: 'Editorial channels' },
  { value: '06', label: 'Themes under review' },
  { value: '05', label: 'Editorial standards' },
  { value: '0%', label: 'Return promises' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'what',
    eyebrow: 'What We Publish',
    title: 'Market intelligence for',
    titleEm: 'principals, not spectators.',
    variant: 'editorial',
    paragraphs: [
      'Murivest Insights is the publishing arm of our US advisory practice. It exists to share how we read US commercial real estate — pricing, capital markets, supply, demand and cross-border flows — in a form that is useful to an investment committee or a family-office principal.',
      'We publish four channels: articles on frameworks and deal structures, analysis of market data, short-form commentary on live developments, and longer research papers. Each is written by the advisory team from mandate work and public data, and each is dated and reviewed.',
      'Our aim is to be useful rather than loud. We do not publish price targets for individual assets, promotional material for sponsors, or return forecasts dressed as research. Where we hold a view, we say what would change it.',
    ],
    atAGlance:
      'Murivest Insights covers US commercial real estate through four channels — Articles, Analysis, Commentary and Research. All material is general information, not investment, tax or legal advice, and is written for institutional investors, family offices and their advisers.',
    cards: [
      {
        title: 'Mandate-derived',
        desc: 'Themes come from questions principals actually ask us, not from an editorial calendar designed to generate clicks.',
      },
      {
        title: 'Evidence-led',
        desc: 'Public data, transaction evidence and our own underwriting experience are cited or described so readers can test the argument.',
      },
      {
        title: 'Falsifiable views',
        desc: 'Where we take a position, we state the conditions that would prove it wrong. Conviction without a trigger is just opinion.',
      },
    ],
  },
  {
    id: 'channels',
    eyebrow: 'The Four Channels',
    title: 'One voice,',
    titleEm: 'four depths of reading.',
    variant: 'cards',
    intro:
      'Readers can follow a single channel or the full set. Each has a distinct purpose and length, and all share the same editorial standards.',
    cards: [
      {
        tag: 'Articles',
        title: 'Market Articles',
        desc: 'Framework pieces, anonymised deal-structure walkthroughs and investor-behaviour observations for principals building their own judgement.',
      },
      {
        tag: 'Analysis',
        title: 'Market Analysis',
        desc: 'Data-led examinations of cap rates, supply pipelines, debt markets, sector rotation and regional divergence across US metros.',
      },
      {
        tag: 'Commentary',
        title: 'House Commentary',
        desc: 'Short-form judgement on live developments — rate moves, financing conditions, policy shifts — with the implications for capital allocation.',
      },
      {
        tag: 'Research',
        title: 'Murivest Research',
        desc: 'Longer sector and market studies, published separately on the research desk, for allocators forming a strategic view.',
      },
    ],
  },
  {
    id: 'calendar',
    eyebrow: 'Editorial Calendar',
    title: 'What appears,',
    titleEm: 'and how often.',
    variant: 'table',
    intro:
      'A guide to cadence and focus. Publication is driven by substance and market events rather than a fixed quota.',
    table: {
      caption: 'Exhibit A · Channels and cadence',
      sideNote: 'Indicative cadence · subject to market events',
      columns: ['Channel', 'Cadence', 'Focus', 'Primary reader'],
      rows: [
        ['Articles', 'Monthly', 'Frameworks and deal walkthroughs', 'Principals and advisers'],
        ['Analysis', 'Quarterly', 'Pricing, supply and capital data', 'Investment committees'],
        ['Commentary', 'Event-driven', 'Live market and policy developments', 'Family offices and CIOs'],
        ['Research', 'Periodic', 'Sector and metro studies', 'Institutional allocators'],
        ['Annual look-ahead', 'Year-end', 'Themes for the coming year', 'All readers'],
      ],
      note: 'Cadence is indicative. Murivest does not publish promotional material or sponsored content in any channel.',
    },
  },
  {
    id: 'standards',
    eyebrow: 'Editorial Standards',
    title: 'How we earn',
    titleEm: 'the reader’s attention.',
    variant: 'kv',
    intro:
      'Institutional readers should be able to see how a publication is produced. These are the standards that apply across Insight channels.',
    rows: [
      {
        k: 'Authorship',
        v: 'Every piece is written or reviewed by a named member of the Murivest advisory team. Anonymous contributions are not published.',
      },
      {
        k: 'Sources',
        v: 'Data is attributed to public agencies, market sources or our own mandate experience. Estimates are labelled as estimates.',
      },
      {
        k: 'Independence',
        v: 'No channel accepts payment for coverage. We do not publish sponsored content or material promoting a specific offering.',
      },
      {
        k: 'Corrections',
        v: 'Material errors are corrected promptly and noted on the page. Readers can raise concerns through the contact page.',
      },
      {
        k: 'Limits',
        v: 'Insights are general information, not advice on any specific asset, security, tax position or jurisdiction.',
      },
    ],
  },
  {
    id: 'themes',
    eyebrow: 'Themes Under Review',
    title: 'Six questions shaping',
    titleEm: 'US allocation.',
    variant: 'dark',
    intro:
      'Themes we are actively examining across channels. They frame our research agenda; they are not recommendations to buy or sell any asset.',
    paragraphs: [
      'A theme earns its place when it changes how a principal should think about price, risk or timing. We revisit this list as evidence develops and retire questions that have been settled.',
    ],
    cards: [
      {
        title: 'The cost of capital',
        desc: 'How persistently higher financing costs reset bid prices, refinancing risk and the relative appeal of equity versus debt positions.',
      },
      {
        title: 'Supply and absorption',
        desc: 'Where new apartment and industrial supply is meeting genuine demand, and where headline pipelines overstate deliverable competition.',
      },
      {
        title: 'Sun Belt versus gateway',
        desc: 'Whether growth-market fundamentals still justify their pricing premium, and which gateway submarkets are repricing first.',
      },
      {
        title: 'Liquidity and exit depth',
        desc: 'Which assets can still transact at scale, and how buyer pools are shifting between private capital, institutions and 1031 buyers.',
      },
      {
        title: 'Cross-border capital',
        desc: 'How currency, withholding and treaty positions are influencing inbound allocations from Europe, Asia, the Middle East and Africa.',
      },
      {
        title: 'Operating platform value',
        desc: 'Why the quality of property management and reporting now separates top-quartile outcomes more than leverage does.',
      },
    ],
    quote:
      'The most valuable research question is not “what will the market do?” but “what would make our current position wrong?”',
  },
  {
    id: 'use',
    eyebrow: 'Using Insights',
    title: 'From reading to',
    titleEm: 'a better brief.',
    variant: 'steps',
    intro:
      'Insights are most useful when they sharpen a live decision. A short discipline for principals and committees.',
    steps: [
      {
        step: '01',
        title: 'Test the thesis',
        desc: 'Compare our view with your own assumptions. Identify the one data point that would most change your conclusion.',
      },
      {
        step: '02',
        title: 'Challenge the brief',
        desc: 'Ask whether your acquisition or disposition brief still reflects current financing costs, supply and exit depth.',
      },
      {
        step: '03',
        title: 'Bring in advisers',
        desc: 'Where a theme touches tax, law or regulation, route the question to your licensed advisers before acting.',
      },
      {
        step: '04',
        title: 'Request a briefing',
        desc: 'If the theme is live for your portfolio, request a confidential discussion with the advisory team.',
      },
    ],
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What is Murivest Insights?',
    answer:
      'Murivest Insights is the publishing channel of our US advisory practice. It covers US commercial real estate through articles, market analysis, commentary and research written by the advisory team.',
  },
  {
    question: 'Is Murivest Insights investment advice?',
    answer:
      'No. All material is general information and commentary, not advice on any specific asset, security, tax position or jurisdiction. Principals should rely on their own licensed advisers and committees before acting.',
  },
  {
    question: 'How often is new content published?',
    answer:
      'Cadence is indicative rather than fixed: articles monthly, analysis quarterly, commentary when market events warrant, and research periodically. Publication is driven by substance rather than a quota.',
  },
  {
    question: 'Does Murivest publish sponsored content?',
    answer:
      'No. We do not accept payment for coverage and do not publish sponsored articles, advertorials or promotional material for specific offerings.',
  },
  {
    question: 'Where can I find longer sector studies?',
    answer:
      'Longer papers are published on the Murivest Research desk. Insights links to them where relevant, and research can be accessed directly from the research page.',
  },
  {
    question: 'Can I subscribe to Insights?',
    answer:
      'You can request inclusion on our distribution list through the contact page. Distribution is subject to basic business verification and is intended for institutional and professional readers.',
  },
  {
    question: 'Do you correct published material?',
    answer:
      'Yes. Material errors are corrected promptly and noted on the page. Readers can raise concerns or corrections through the contact page.',
  },
  {
    question: 'Can Murivest present Insights to our investment committee?',
    answer:
      'Where relevant to a live mandate, the advisory team can brief a principal or committee on a theme. Broader presentations are arranged by agreement through the contact page.',
  },
];

const RELATED = [
  { label: 'Insights · Articles', href: '/usa/insights/articles' },
  { label: 'Insights · Analysis', href: '/usa/insights/analysis' },
  { label: 'Insights · Commentary', href: '/usa/insights/commentary' },
  { label: 'Murivest Research', href: '/usa/research' },
  { label: 'Resources Library', href: '/usa/resources' },
  { label: 'International Capital', href: '/usa/international' },
];

const SOURCES = [
  {
    label: 'Federal Reserve: Beige Book',
    href: 'https://www.federalreserve.gov/monetarypolicy/beigebook/default.htm',
  },
  {
    label: 'Federal Reserve: Selected Interest Rates (H.15)',
    href: 'https://www.federalreserve.gov/releases/h15/',
  },
  {
    label: 'U.S. Census Bureau: Business Trends and Outlook Survey',
    href: 'https://www.census.gov/data/experimental-data-products/business-trends-and-outlook-survey.html',
  },
];

const NOTICE =
  'Murivest Insights is general information and commentary, not tax, legal, accounting or investment advice, and not an offer or solicitation for any security or asset. Views may change without notice. Murivest provides mandate-based real estate advisory and sourcing under written scope, subject to KYC/AML verification. No return is guaranteed.';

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
export default function InsightsPage() {
  return (
    <EditorialPage
      eyebrow="Murivest Insights"
      title="How we read"
      titleEm="US commercial real estate."
      description="Articles, market analysis, commentary and research from the Murivest advisory team — written for principals and investment committees that want a reasoned view, not a headline."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="What Insights covers, how it is produced and how it should be used."
      related={RELATED}
      sources={SOURCES}
      notice={NOTICE}
      reviewed="2026-11-21"
      closingTitle="A view is sharper"
      closingEm="when it is tested against a brief."
      closingDescription="If a theme in our research touches a live allocation decision, bring us the question. We will discuss the evidence, the limits and whether a mandate is the right next step."
      primaryLabel="Request a Confidential Briefing"
      primaryHref="/usa/contact"
      secondaryLabel="Read Market Analysis"
      secondaryHref="/usa/insights/analysis"
      jsonLd={jsonLd}
      midCtaTitle="Research raises the question."
      midCtaEm="A briefing sharpens the answer."
      midCtaLabel="Discuss Our Research"
      midCtaHref="/usa/contact"
    />
  );
}
