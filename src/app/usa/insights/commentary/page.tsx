import type { Metadata } from 'next';
import EditorialPage from '../../components/EditorialPage';
import type {
  EditorialFaq,
  EditorialSection,
  EditorialStat,
} from '../../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/insights/commentary';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'US CRE Market Commentary: Rates, Capital & Policy | Murivest';
const DESCRIPTION =
  'Event-driven Murivest commentary on US commercial real estate — interest rates, financing conditions, policy developments, capital flows and sector signals, with the implications for institutional and family-office allocators.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'commercial real estate commentary',
    'US CRE market commentary',
    'real estate rates commentary',
    'CRE capital markets outlook',
    'real estate policy watch',
    'institutional real estate opinion',
    'Murivest commentary',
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
  { name: 'Commentary', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: 'Event', label: 'Driven cadence' },
  { value: '06', label: 'Commentary formats' },
  { value: '05', label: 'House views' },
  { value: '0%', label: 'Return promises' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'purpose',
    eyebrow: 'Short-Form Judgement',
    title: 'Commentary is a view,',
    titleEm: 'clearly labelled as one.',
    variant: 'editorial',
    paragraphs: [
      'Markets move faster than quarterly research cycles. Murivest Commentary is our short-form response to developments that change how a principal should think about US commercial real estate — a move in rates, a shift in lending terms, a policy proposal or a notable transaction.',
      'Commentary is deliberately brief and deliberately opinionated. It states a view, the evidence behind it and what would change our mind. It is not a recommendation, a forecast or a substitute for asset-level diligence.',
      'Because it is event-driven rather than scheduled, frequency varies. Readers should treat each note as a dated snapshot of our thinking, not a standing policy position.',
    ],
    atAGlance:
      'Event-driven commentary on rates, financing, policy, capital flows and sector signals in US commercial real estate. Short-form general information, not investment, tax or legal advice; views may change without notice.',
    cards: [
      {
        title: 'Brief by design',
        desc: 'Most notes take under five minutes to read. The aim is a clear judgement, not a survey of everything that happened.',
      },
      {
        title: 'Dated and revisable',
        desc: 'Each note is stamped with its date and the conditions that would alter the view. We do not quietly rewrite the past.',
      },
      {
        title: 'No sales pitch',
        desc: 'Commentary does not promote a service, fund or transaction. It is written to inform, and it can be wrong.',
      },
    ],
  },
  {
    id: 'formats',
    eyebrow: 'Commentary Formats',
    title: 'Six lenses on',
    titleEm: 'live developments.',
    variant: 'cards',
    intro:
      'Commentary is organised into six recurring formats. Each looks at a different source of change for US real estate capital.',
    cards: [
      {
        tag: 'Rates',
        title: 'Rate & Financing Note',
        desc: 'What a move in Treasury yields or credit spreads means for cap rates, debt service and refinancing decisions.',
      },
      {
        tag: 'Policy',
        title: 'Policy & Tax Watch',
        desc: 'Developments in US tax, regulation and disclosure that affect ownership, 1031 exchanges or inbound capital. General awareness only.',
      },
      {
        tag: 'Flows',
        title: 'Capital Flows',
        desc: 'Where institutional, private and cross-border capital is moving, and what that signals about pricing and exit depth.',
      },
      {
        tag: 'Sector',
        title: 'Sector Pulse',
        desc: 'Short observations on rental, occupancy, supply or transaction trends in a single property sector.',
      },
      {
        tag: 'Metro',
        title: 'Metro Note',
        desc: 'One market, one development — employment, supply or policy — and its likely effect on local real estate fundamentals.',
      },
      {
        tag: 'Structure',
        title: 'Structure Watch',
        desc: 'Why a financing, joint-venture or exchange structure is gaining or losing favour, and the trade-offs that follow.',
      },
    ],
  },
  {
    id: 'compare',
    eyebrow: 'Commentary vs Analysis',
    title: 'Two registers,',
    titleEm: 'one evidence standard.',
    variant: 'table',
    intro:
      'Commentary and Analysis serve different purposes. Readers should know which they are reading and what weight to place on it.',
    table: {
      caption: 'Exhibit A · How commentary differs from analysis',
      sideNote: 'Editorial comparison · general information',
      columns: ['Dimension', 'Commentary', 'Analysis'],
      rows: [
        ['Length', 'Short note', 'Full exhibit-led piece'],
        ['Cadence', 'Event-driven', 'Quarterly and event-driven'],
        ['Evidence', 'One or two key indicators', 'Multi-layer framework and data'],
        ['Purpose', 'Immediate judgement', 'Structured market view'],
        ['Use', 'Sense-check a decision', 'Inform brief and strategy'],
      ],
      note: 'Both formats are general information only and do not constitute investment, tax or legal advice. Commentary carries more provisional judgement than Analysis.',
    },
  },
  {
    id: 'views',
    eyebrow: 'House Views',
    title: 'Where we stand,',
    titleEm: 'at the review date.',
    variant: 'kv',
    intro:
      'A summary of current Murivest views as at the last review date. They are provisional, subject to change and not recommendations.',
    rows: [
      {
        k: 'Cost of capital',
        v: 'Financing costs remain the dominant constraint on pricing. We expect equity and structure to matter more than leverage in clearing transactions.',
      },
      {
        k: 'Price discovery',
        v: 'Bid–ask gaps are closing selectively where sellers accept reset pricing, not uniformly across sectors or metros.',
      },
      {
        k: 'Supply pressure',
        v: 'Apartment deliveries are a submarket story. Headline pipeline figures overstate risk in supply-constrained locations and understate it in a few.',
      },
      {
        k: 'Debt availability',
        v: 'Agency lending for stabilised multifamily remains the most reliable execution path; banks and debt funds are more selective on transitional assets.',
      },
      {
        k: 'Cross-border capital',
        v: 'Currency and withholding economics are deciding more inbound mandates. Early adviser coordination protects more value than late negotiation.',
      },
    ],
  },
  {
    id: 'watching',
    eyebrow: 'What We Are Watching',
    title: 'Three signals on',
    titleEm: 'the desk right now.',
    variant: 'dark',
    intro:
      'Signals we are monitoring for the next commentary note. Their presence here is not a prediction.',
    paragraphs: [
      'A signal becomes a view only when it persists and is corroborated. Until then it is simply something to watch.',
    ],
    cards: [
      {
        title: 'Term premium and spreads',
        desc: 'A sustained widening in credit spreads would raise refinancing costs and pressure transitional business plans first.',
      },
      {
        title: 'Transaction volume',
        desc: 'Rising closed volume at revised prices would be the clearest evidence that price discovery is genuinely returning.',
      },
      {
        title: 'Cross-border flows',
        desc: 'Changes in inbound allocation from Europe, Asia and the Gulf would show how currency and policy are reshaping demand.',
      },
    ],
    quote:
      'A commentary note should be judged not by whether it was right, but by whether it gave the reader a clearer basis for their own decision.',
  },
  {
    id: 'use',
    eyebrow: 'How Principals Use It',
    title: 'A five-minute check',
    titleEm: 'before the meeting.',
    variant: 'editorial',
    paragraphs: [
      'Principals and committees use Commentary as a sense-check. It is useful when a financing term sheet arrives, when a sale timetable is set or when a committee needs a plain-language view of a development before a longer discussion.',
      'It is not a basis for action on its own. A commentary view must be tested against the specific asset, the principal’s position and advice from licensed tax, legal and investment professionals.',
      'If a note raises a question that bears on a live mandate, request a confidential briefing. We will tell you candidly whether the view adds anything to your own analysis.',
    ],
    atAGlance:
      'Use commentary to frame a question, not to settle one. Any action should follow asset-level diligence, a written brief and advice from your own licensed advisers.',
    cards: [
      {
        title: 'Sense-check the brief',
        desc: 'Does a live assumption — rent growth, exit yield, financing cost — still hold in light of the development?',
      },
      {
        title: 'Ask what would change the view',
        desc: 'If the evidence behind a note is not relevant to your position, set it aside. Not every development matters to every mandate.',
      },
      {
        title: 'Escalate specialist questions',
        desc: 'Tax, legal and regulatory points in policy notes require your own advisers’ analysis before any decision.',
      },
    ],
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What is Murivest Commentary?',
    answer:
      'Short-form, event-driven commentary on US commercial real estate developments — rates, financing, policy, capital flows, sectors and metros — written by the Murivest advisory team.',
  },
  {
    question: 'How often is commentary published?',
    answer:
      'As events warrant. There is no fixed schedule; we publish when a development is material enough to change how a principal should think about a decision.',
  },
  {
    question: 'Is commentary investment advice?',
    answer:
      'No. Commentary states a general view for information only. It is not a recommendation to acquire or dispose of any asset or security and is not tax, legal or accounting advice.',
  },
  {
    question: 'Do house views represent Murivest’s official position?',
    answer:
      'House views summarise the advisory team’s working judgement at the review date. They are provisional, may change without notice and are not binding on any mandate or transaction.',
  },
  {
    question: 'How does commentary differ from your analysis?',
    answer:
      'Commentary is shorter, more immediate and based on one or two indicators. Analysis is a longer, exhibit-led piece built on a six-layer framework. Both are general information only.',
  },
  {
    question: 'Can commentary be wrong?',
    answer:
      'Yes. Commentary is judgement under uncertainty. We state what would change our view and correct material errors; readers should weigh it accordingly and not rely on it as a forecast.',
  },
  {
    question: 'Can I receive commentary by email?',
    answer:
      'You can request inclusion on the distribution list through the contact page. Distribution is intended for institutional and professional readers and is subject to basic business verification.',
  },
  {
    question: 'Can Murivest brief our team on a commentary theme?',
    answer:
      'Where a theme is relevant to a live mandate, the advisory team can discuss it in confidence. Broader presentations are arranged by agreement through the contact page.',
  },
];

const RELATED = [
  { label: 'Insights Hub', href: '/usa/insights' },
  { label: 'Insights · Articles', href: '/usa/insights/articles' },
  { label: 'Insights · Analysis', href: '/usa/insights/analysis' },
  { label: 'Murivest Research', href: '/usa/research' },
  { label: 'Capital Advisory', href: '/usa/capital' },
  { label: 'International Capital', href: '/usa/international' },
];

const SOURCES = [
  {
    label: 'Federal Reserve: Selected Interest Rates (H.15)',
    href: 'https://www.federalreserve.gov/releases/h15/',
  },
  {
    label: 'Federal Reserve: Beige Book',
    href: 'https://www.federalreserve.gov/monetarypolicy/beigebook/default.htm',
  },
  {
    label: 'SEC: Investor Bulletin on Real Estate Investment Trusts',
    href: 'https://www.sec.gov/oiea/investor-alerts-and-bulletins/ib_reits',
  },
];

const NOTICE =
  'Murivest Commentary is short-form general information and opinion, not tax, legal, accounting or investment advice, and not an offer or solicitation for any security or asset. Views are provisional, may change without notice and may prove wrong. Murivest provides mandate-based real estate advisory and sourcing under written scope, subject to KYC/AML verification. No return is guaranteed.';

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
export default function CommentaryPage() {
  return (
    <EditorialPage
      eyebrow="Insights · Commentary"
      title="A clear view,"
      titleEm="quickly stated."
      description="Event-driven commentary on the developments that move US commercial real estate — rates, financing, policy, capital flows and sector signals — written for principals who need a judgement before the meeting, not after it."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="How our commentary works, what it is for and where its limits lie."
      related={RELATED}
      sources={SOURCES}
      notice={NOTICE}
      reviewed="2026-11-21"
      closingTitle="A view is a starting point."
      closingEm="A brief is where it becomes actionable."
      closingDescription="If commentary has surfaced a question for your portfolio, request a confidential briefing. We will test the view against your position, without obligation."
      primaryLabel="Request a Confidential Briefing"
      primaryHref="/usa/contact"
      secondaryLabel="Read Market Analysis"
      secondaryHref="/usa/insights/analysis"
      jsonLd={jsonLd}
      midCtaTitle="Commentary flags the change."
      midCtaEm="A mandate responds to it."
      midCtaLabel="Discuss the Implications"
      midCtaHref="/usa/contact"
    />
  );
}
