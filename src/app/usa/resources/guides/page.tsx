import type { Metadata } from 'next';
import EditorialPage from '../../components/EditorialPage';
import type {
  EditorialFaq,
  EditorialSection,
  EditorialStat,
} from '../../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/resources/guides';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'US Commercial Real Estate Guides: Acquisition, Disposition & 1031 | Murivest';
const DESCRIPTION =
  'In-depth Murivest guides for US commercial real estate investors — acquisition underwriting, disposition readiness, 1031 replacement, capital stacks, cross-border entry and value-add execution.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'commercial real estate guides',
    'US CRE acquisition guide',
    'real estate underwriting guide',
    'disposition readiness',
    '1031 exchange guide',
    'capital stack guide',
    'cross-border real estate guide',
    'institutional real estate resources',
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

/* ─── DATA ────────────────────────────────────────────────────── */
const CRUMBS = [
  { name: 'Home', path: '/' },
  { name: 'United States', path: '/usa' },
  { name: 'Resources', path: '/usa/resources' },
  { name: 'Guides', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: '06', label: 'Guide series' },
  { value: '04', label: 'Reading disciplines' },
  { value: '03', label: 'Audience tracks' },
  { value: '45/180', label: '1031 identification / closing days' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'purpose',
    eyebrow: 'Why We Publish Guides',
    title: 'A good guide narrows',
    titleEm: 'the questions that matter.',
    variant: 'editorial',
    paragraphs: [
      'Most real estate education explains what a term means. A Murivest guide is written to do something harder: show a principal and their advisers which questions decide the outcome of a transaction, in what order they should be settled, and where the evidence usually runs out.',
      'Each guide draws on live mandate work — the acquisition briefs, underwriting packs, lender term sheets and diligence trackers we use with institutional and family-office clients. Client identities and specific pricing are never disclosed; the frameworks and the discipline are.',
      'The series is written in institutional British English for an international readership. US transaction mechanics are explained from first principles, because many of our readers are entering the market from Europe, Asia, the Middle East or Africa and want the conventions made explicit.',
    ],
    atAGlance:
      'Six guide series cover the lifecycle of a US real estate position: thesis formation, acquisition, capital structure, execution, exit and cross-border entry. They are general information, not tax or legal advice, and are designed to be read alongside your own counsel.',
    cards: [
      {
        title: 'Framework first',
        desc: 'Every guide opens with the decision it supports and the gates that follow, before it discusses mechanics.',
      },
      {
        title: 'Assumptions visible',
        desc: 'Illustrative numbers are clearly labelled and the assumptions behind them are stated so they can be replaced.',
      },
      {
        title: 'Adviser-aware',
        desc: 'Where tax, securities or legal conclusions are needed, the guide identifies the specialist who owns them.',
      },
    ],
  },
  {
    id: 'series',
    eyebrow: 'The Guide Series',
    title: 'Six series,',
    titleEm: 'one operating standard.',
    variant: 'cards',
    intro:
      'Each series is built around a recurring brief. Read consecutively they form a full underwriting curriculum; in isolation each stands on its own.',
    cards: [
      {
        tag: 'Series 01',
        title: 'Acquisition Underwriting',
        desc: 'Screening a US asset from broker teaser to investment committee: rent rolls, normalised NOI, capital reserves, market rent and sensitivity testing.',
      },
      {
        tag: 'Series 02',
        title: 'Disposition Readiness',
        desc: 'Preparing an asset for a credible sale: data-room completeness, tenant and lease abstraction, capex history, entitlement record and buyer pool design.',
      },
      {
        tag: 'Series 03',
        title: '1031 Replacement Strategy',
        desc: 'The 45/180-day calendar, identification rules, debt replacement, boot, qualified intermediaries and passive replacement structures.',
      },
      {
        tag: 'Series 04',
        title: 'Capital Structure & Debt',
        desc: 'Senior, mezzanine and preferred equity; agency versus bank and debt-fund execution; DSCR, debt yield, LTV and covenant governance.',
      },
      {
        tag: 'Series 05',
        title: 'Cross-Border Entry',
        desc: 'FIRPTA-aware coordination, entity selection, treaty positions, currency exposure, source-of-funds verification and multi-jurisdiction closing mechanics.',
      },
      {
        tag: 'Series 06',
        title: 'Value-Add & Stabilisation',
        desc: 'Business plans, renovation staging, lease-up risk, operating partner selection, budget governance and the evidence needed to refinance or exit.',
      },
    ],
  },
  {
    id: 'curriculum',
    eyebrow: 'Guide Curriculum',
    title: 'Which guide answers',
    titleEm: 'which question.',
    variant: 'table',
    intro:
      'A short map of the series against the question each is designed to settle. Most principals begin with the series nearest their next decision.',
    table: {
      caption: 'Exhibit A · The guide curriculum',
      sideNote: 'General information · not advice',
      columns: ['Series', 'Core question', 'Use it when'],
      rows: [
        ['Acquisition Underwriting', 'Is the pricing defensible?', 'A teaser or OM is on the table'],
        ['Disposition Readiness', 'Can the asset survive diligence?', 'A sale is 6–12 months away'],
        ['1031 Replacement', 'Can proceeds be redeployed in time?', 'A relinquished asset is under contract'],
        ['Capital Structure', 'Does the stack survive a downside?', 'Leverage or a refinancing is being sized'],
        ['Cross-Border Entry', 'How should inbound capital hold US title?', 'A non-US principal is entering the market'],
        ['Value-Add', 'Is the business plan credible?', 'A renovation or repositioning is contemplated'],
      ],
      note: 'Series titles describe educational programmes. They do not constitute an offer of advisory services or a recommendation for any specific transaction.',
    },
  },
  {
    id: 'reading',
    eyebrow: 'Reading Discipline',
    title: 'How to read a',
    titleEm: 'Murivest guide.',
    variant: 'kv',
    intro:
      'A guide is only useful if the reader knows how to test it. These conventions apply across the series.',
    rows: [
      {
        k: 'Start with the decision',
        v: 'Identify the gate the guide supports — screen, bid, diligence, financing or exit — and read for the evidence that gate requires.',
      },
      {
        k: 'Separate fact from convention',
        v: 'Statutory rules, market conventions and Murivest preferences are labelled differently. Only the first is law; the second can be negotiated.',
      },
      {
        k: 'Replace our assumptions',
        v: 'Illustrative exhibits use round numbers for clarity. Re-run them with your own pricing, leverage and hold assumptions before relying on a conclusion.',
      },
      {
        k: 'Note the specialist',
        v: 'Where a question belongs to tax counsel, a qualified intermediary, a lender or a licensed broker, the guide says so explicitly.',
      },
      {
        k: 'Check the review date',
        v: 'Tax law and market convention move. Each page records when it was last reviewed; treat older material as a starting point only.',
      },
    ],
  },
  {
    id: 'application',
    eyebrow: 'From Guide to Underwriting',
    title: 'Reading becomes valuable',
    titleEm: 'when it changes a number.',
    variant: 'dark',
    intro:
      'A guide earns its place when it sharpens a bid, exposes a risk or saves a committee from a weak assumption. Three habits make that happen.',
    paragraphs: [
      'We use the same frameworks in live mandates. The point is not to follow a template but to make sure that every material claim in a paper has been tested against a stated assumption and a downside case.',
    ],
    cards: [
      {
        title: 'Build the downside first',
        desc: 'Model the case where rents soften and exit yields widen before you model the base case. If the stack fails there, the guide has done its job early.',
      },
      {
        title: 'Write the memo, not the summary',
        desc: 'A one-page investment memo forces clarity on price, plan, people and principal risk in a way a long narrative rarely does.',
      },
      {
        title: 'Assign every open item',
        desc: 'Diligence gaps are only closed when an owner and a date are attached. Guides flag the usual gaps; the mandate tracker closes them.',
      },
    ],
    quote:
      'The value of a framework is not that it gives the answer. It is that it shows you where your answer is weakest.',
  },
  {
    id: 'path',
    eyebrow: 'Reading Path',
    title: 'A four-step',
    titleEm: 'reading discipline.',
    variant: 'steps',
    intro:
      'For a principal or investment committee new to the series, we suggest a short sequence before engaging on a specific requirement.',
    steps: [
      {
        step: '01',
        title: 'Frame the question',
        desc: 'Write down the decision in front of you and the date by which it must be made. Read only the series that speaks to it.',
      },
      {
        step: '02',
        title: 'Test the arithmetic',
        desc: 'Take the formulas and exhibits into your own model. Replace round numbers with the actual asset’s data and note where the answer changes.',
      },
      {
        step: '03',
        title: 'List the specialists',
        desc: 'Record which conclusions require US tax counsel, a qualified intermediary, a lender, an appraiser or a licensed broker before committing.',
      },
      {
        step: '04',
        title: 'Define the mandate',
        desc: 'If the requirement is live, convert the open questions into a written brief and request a confidential briefing with Murivest.',
      },
    ],
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'Who writes the Murivest guides?',
    answer:
      'The guides are written by the Murivest advisory team from live mandate experience — acquisition briefs, underwriting packs, lender processes and diligence trackers. They are reviewed before publication and dated on each page.',
  },
  {
    question: 'Are the guides a substitute for legal or tax advice?',
    answer:
      'No. The guides explain US market mechanics and statutory frameworks in general terms. Tax, legal, accounting and regulatory conclusions require your own licensed advisers, who should review any transaction before you commit.',
  },
  {
    question: 'Which guide should I read first?',
    answer:
      'Start with the series closest to your next decision: Acquisition Underwriting before a bid, Disposition Readiness before a sale, 1031 Replacement when a relinquished asset is under contract, and Cross-Border Entry before a first US acquisition from outside the United States.',
  },
  {
    question: 'Are the guides relevant to family offices as well as institutions?',
    answer:
      'Yes. The frameworks scale by governance requirement rather than by cheque size. Family offices often find the disposition-readiness and 1031 guides most immediately useful, while institutions tend to focus on capital structure and portfolio sequencing.',
  },
  {
    question: 'Do the guides cover markets outside the United States?',
    answer:
      'They are US-focused. Cross-border material is written for non-US principals acquiring or holding US real estate, with coordination points flagged for home-country advisers. Other jurisdictions are addressed only where they affect a US transaction.',
  },
  {
    question: 'How often are guides updated?',
    answer:
      'Every guide carries a last-reviewed date and is revisited when law, market convention or our practice changes. Material affected by tax legislation or regulatory change is prioritised for review.',
  },
  {
    question: 'Can Murivest tailor a guide to our investment committee?',
    answer:
      'Under a written mandate, we can present frameworks and underwriting formats tailored to a specific brief or committee process. Generic guides remain educational and are not customised advice.',
  },
  {
    question: 'How do I request a guide on a topic not yet covered?',
    answer:
      'Contact the team through the contact page with the subject and the decision it supports. We consider suggestions for future editions, though publication dates are not guaranteed.',
  },
];

const RELATED = [
  { label: 'Resources Library', href: '/usa/resources' },
  { label: 'Glossary', href: '/usa/resources/glossary' },
  { label: 'Calculators', href: '/usa/resources/calculators' },
  { label: 'Checklists', href: '/usa/resources/checklists' },
  { label: '1031 Exchange Advisory', href: '/usa/1031-exchange' },
  { label: 'Murivest Insights', href: '/usa/insights' },
];

const SOURCES = [
  {
    label: 'IRS: Like-Kind Exchanges Under IRC Section 1031',
    href: 'https://www.irs.gov/businesses/small-businesses-self-employed/like-kind-exchanges-under-irc-section-1031',
  },
  {
    label: 'IRS: About Form 8824, Like-Kind Exchanges',
    href: 'https://www.irs.gov/forms-pubs/about-form-8824',
  },
  {
    label: 'SEC: Investor Bulletin on Real Estate Investment Trusts',
    href: 'https://www.sec.gov/oiea/investor-alerts-and-bulletins/ib_reits',
  },
];

const NOTICE =
  'These guides are general information and do not constitute tax, legal, accounting or investment advice. Murivest provides mandate-based commercial real estate advisory and sourcing under written scope, subject to KYC/AML verification and confidentiality. Illustrative figures are not projections or guarantees of return. Engage your own licensed US and home-country advisers before acting on any material.';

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
export default function GuidesPage() {
  return (
    <EditorialPage
      eyebrow="Resources · Guides"
      title="Guides that sharpen"
      titleEm="the investment question."
      description="Six series of in-depth US commercial real estate guides — underwriting, disposition, 1031 replacement, capital structure, cross-border entry and value-add — written from live mandate practice for principals and their advisers."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="What the guide series covers, how it is written and how to use it responsibly."
      related={RELATED}
      sources={SOURCES}
      notice={NOTICE}
      reviewed="2026-11-21"
      closingTitle="The guide frames the question."
      closingEm="The mandate answers it."
      closingDescription="If a live requirement sits behind your reading, bring us the brief. We will confirm fit, set scope in writing and proceed only after KYC/AML verification."
      primaryLabel="Request a Confidential Briefing"
      primaryHref="/usa/contact"
      secondaryLabel="Browse the Glossary"
      secondaryHref="/usa/resources/glossary"
      jsonLd={jsonLd}
      midCtaTitle="Ready to test a framework"
      midCtaEm="against a live asset?"
      midCtaLabel="Discuss Your Requirement"
      midCtaHref="/usa/contact"
    />
  );
}
