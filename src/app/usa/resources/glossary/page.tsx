import type { Metadata } from 'next';
import EditorialPage from '../../components/EditorialPage';
import type {
  EditorialFaq,
  EditorialSection,
  EditorialStat,
} from '../../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/resources/glossary';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'US Commercial Real Estate Glossary: 24 Working Terms | Murivest';
const DESCRIPTION =
  'A working glossary of US commercial real estate terms for institutional investors and principals — income metrics, capital structure, 1031 exchange vocabulary and cross-border concepts, defined plainly.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'commercial real estate glossary',
    'CRE terms definitions',
    'cap rate definition',
    'NOI definition',
    'DSCR definition',
    'debt yield definition',
    '1031 exchange glossary',
    'FIRPTA definition',
    'real estate underwriting terms',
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
  { name: 'Glossary', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: '24', label: 'Defined terms' },
  { value: '04', label: 'Term families' },
  { value: '08', label: 'Cross-border terms' },
  { value: '03', label: 'Primary-source anchors' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'why',
    eyebrow: 'Why Definitions Matter',
    title: 'Precision in language',
    titleEm: 'protects the principal.',
    variant: 'editorial',
    paragraphs: [
      'Most disputes in commercial real estate do not begin with a bad asset. They begin with two parties believing they agreed on what a number meant. “NOI” can include or exclude reserves; “occupancy” can be physical or economic; “DSCR” can be calculated at the loan level or the property level with different assumptions.',
      'This glossary sets out twenty-four working definitions used in Murivest mandates, grouped into four families: income and return metrics, transaction and capital structure, 1031 vocabulary, and the cross-border concepts that shape inbound US ownership.',
      'Definitions reflect institutional US market convention at the date of review. They are not statutory definitions unless stated, and tax terms are described at a general level only — your tax counsel owns the application to your position.',
    ],
    atAGlance:
      'A working glossary of twenty-four US real estate terms, written for principals and their advisers. Where a term has a statutory meaning — 1031, FIRPTA, DST — the entry says so and points to primary sources.',
    cards: [
      {
        title: 'One term, one meaning',
        desc: 'Each entry gives a single working definition and flags where market practice commonly diverges.',
      },
      {
        title: 'Convention is not law',
        desc: 'Market metrics are conventions that can be negotiated. Statutory terms are identified separately.',
      },
      {
        title: 'Reviewed on a cycle',
        desc: 'The glossary is revisited when market convention or the underlying framework changes.',
      },
    ],
  },
  {
    id: 'metrics',
    eyebrow: 'Income & Return Metrics',
    title: 'The eight numbers',
    titleEm: 'every committee asks for.',
    variant: 'kv',
    intro:
      'These are the core screening metrics for an income-producing US property. Each is only as good as the normalisation behind it — test the inputs before comparing the outputs.',
    rows: [
      {
        k: 'Net Operating Income (NOI)',
        v: 'Effective rental and other property income less operating expenses, excluding debt service, income tax, depreciation and capital expenditure. State whether a replacement reserve is deducted.',
      },
      {
        k: 'Capitalisation Rate (Cap Rate)',
        v: 'NOI divided by purchase price or market value, expressed as a percentage. A pricing metric, not a measure of total return; it ignores leverage, capex and future growth.',
      },
      {
        k: 'Cash-on-Cash Return',
        v: 'Annual pre-tax cash flow after debt service divided by the equity invested. Sensitive to leverage and to how reserves and upfront capital are treated.',
      },
      {
        k: 'Debt Service Coverage Ratio (DSCR)',
        v: 'NOI divided by annual principal and interest. A lender covenant as much as an underwriting metric; confirm whether the lender uses in-place or stabilised NOI.',
      },
      {
        k: 'Debt Yield',
        v: 'NOI divided by the loan amount. A lender’s protection metric that is independent of the interest rate and amortisation schedule.',
      },
      {
        k: 'Internal Rate of Return (IRR)',
        v: 'The discount rate at which the present value of all cash flows — contributions, distributions and exit proceeds — equals zero. Highly sensitive to timing assumptions and exit pricing.',
      },
      {
        k: 'Equity Multiple',
        v: 'Total distributions plus residual equity divided by total equity invested. A simple measure of capital returned that ignores the time value of money.',
      },
      {
        k: 'Occupancy (Physical & Economic)',
        v: 'Physical occupancy counts leased or occupied units; economic occupancy reflects rent actually collected as a share of gross potential rent. Distinguish the two when reviewing a rent roll.',
      },
    ],
  },
  {
    id: 'capital',
    eyebrow: 'Transaction & Capital Terms',
    title: 'The vocabulary of',
    titleEm: 'a US closing.',
    variant: 'table',
    intro:
      'A concise reference for the terms that recur in term sheets, joint-venture agreements and diligence requests.',
    table: {
      caption: 'Exhibit A · Transaction and capital structure',
      sideNote: 'Working definitions · market convention',
      columns: ['Term', 'Family', 'Working definition'],
      rows: [
        ['LTV', 'Leverage', 'Loan amount as a percentage of property value or purchase price'],
        ['Mezzanine debt', 'Leverage', 'Subordinated loan secured against the borrower’s equity interest'],
        ['Preferred equity', 'Equity', 'Capital ranking ahead of common equity with an agreed return and priority'],
        ['Going-in cap rate', 'Pricing', 'Year-one NOI divided by purchase price'],
        ['Exit cap rate', 'Pricing', 'Assumed NOI at sale divided by expected sale price'],
        ['Estoppel certificate', 'Leasing', 'Tenant confirmation of lease terms, rent and default status'],
        ['TI allowance', 'Leasing', 'Landlord contribution to tenant fit-out, often per square foot'],
        ['Basis point (bp)', 'Convention', 'One hundredth of one percentage point (0.01%)'],
      ],
      note: 'Definitions are general and not exhaustive. Loan documents, leases and joint-venture agreements govern the actual meaning in any transaction.',
    },
  },
  {
    id: 'exchange',
    eyebrow: '1031 & Cross-Border Terms',
    title: 'Exchange vocabulary',
    titleEm: 'and inbound concepts.',
    variant: 'cards',
    intro:
      'Eight terms that decide the structure of a US acquisition or disposal by a tax-sensitive or non-US principal. Tax descriptions are general; specialist advice is required.',
    cards: [
      {
        tag: '1031',
        title: 'Qualified Intermediary (QI)',
        desc: 'An independent party that holds exchange proceeds and prepares documentation. Must be engaged before the relinquished property closes.',
      },
      {
        tag: '1031',
        title: 'Relinquished & Replacement Property',
        desc: 'The property sold and the like-kind property identified within 45 days and acquired within 180 days (or the return due date if earlier).',
      },
      {
        tag: '1031',
        title: 'Boot',
        desc: 'Non-like-kind value received in an exchange — cash or net debt relief — taxable to the extent of gain realised.',
      },
      {
        tag: '1031',
        title: 'Debt Replacement',
        desc: 'Replacing relinquished-property debt with equal or greater new debt or added equity to avoid taxable boot.',
      },
      {
        tag: 'Structure',
        title: 'Delaware Statutory Trust (DST)',
        desc: 'Fractional beneficial interests in a trust holding real estate, treated as like-kind real property under Rev. Rul. 2004-86. Sold as a security.',
      },
      {
        tag: 'Cross-border',
        title: 'FIRPTA',
        desc: 'The Foreign Investment in Real Property Tax Act: dispositions of US real property interests by foreign persons carry statutory withholding, subject to exceptions and certificates.',
      },
      {
        tag: 'Cross-border',
        title: 'Treaty Position',
        desc: 'The residence and limitation-on-benefits analysis that may affect withholding and taxation. Determined with counsel, not assumed from domicile.',
      },
      {
        tag: 'Cross-border',
        title: 'Source-of-Funds',
        desc: 'Evidence tracing the origin of capital, required by banks, counsel and counterparties under KYC/AML and sanctions controls.',
      },
    ],
  },
  {
    id: 'consequences',
    eyebrow: 'Definitions with Consequences',
    title: 'Three terms that',
    titleEm: 'are routinely misused.',
    variant: 'dark',
    intro:
      'Precision is not pedantry. Each of these terms can change a bid, a covenant or a tax position if used loosely.',
    paragraphs: [
      'We see the same three errors in papers and committee decks. Flagging them early saves time and, occasionally, a material amount of capital.',
    ],
    cards: [
      {
        title: 'Cap rate is not a return',
        desc: 'It is a price-to-income ratio. Forgetting capital expenditure, leverage and growth leads to comparing assets that are not comparable.',
      },
      {
        title: 'Occupancy is not collection',
        desc: 'Leased units at above-market rents or with concessions can flatter physical occupancy. Economic occupancy and collection history tell the fuller story.',
      },
      {
        title: 'Withholding is not final tax',
        desc: 'FIRPTA withholding is a collection mechanism. The final US tax liability depends on the seller’s position and may be settled with a return or withholding certificate. Seek counsel.',
      },
    ],
    quote:
      'A definition is a governance tool. Agree it before the money moves, and the closing is simply administration.',
  },
  {
    id: 'use',
    eyebrow: 'Using Terms with Discipline',
    title: 'From acronyms to',
    titleEm: 'a shared mandate language.',
    variant: 'editorial',
    paragraphs: [
      'In a mandate we agree a short definitions schedule before diligence begins. It records how NOI, reserves, occupancy and leverage are to be calculated for that brief, so that the principal, their advisers and our team are comparing the same figures.',
      'For cross-border principals we extend the schedule to cover entity, ownership, withholding and reporting conventions. That document is not a tax opinion; it is the shared vocabulary that lets tax counsel, the lender and the investment committee work from the same facts.',
      'If a term in a paper is not defined, ask for the calculation. A definition that cannot be written in a line is usually a definition that has not been agreed.',
    ],
    atAGlance:
      'A definitions schedule is one of the cheapest protections in a transaction. Agree your key terms in writing at the start of a mandate, and revisit it whenever the capital structure or the jurisdiction changes.',
    cards: [
      {
        title: 'Request the calculation',
        desc: 'Any metric in a teaser or loan term sheet should come with the formula and the inputs behind it.',
      },
      {
        title: 'Write definitions down',
        desc: 'A short schedule attached to the mandate avoids drift between the bid, the model and the loan documentation.',
      },
      {
        title: 'Escalate specialist terms',
        desc: 'Tax, securities and treaty language belongs with your licensed advisers. We surface the questions and coordinate the answers.',
      },
    ],
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'Are these definitions legally binding?',
    answer:
      'No. They are working definitions reflecting institutional US market convention at the review date. Contracts, leases, loan documents and statutes govern any actual transaction, and your counsel should confirm the meaning that applies.',
  },
  {
    question: 'What is the difference between cap rate and cash-on-cash return?',
    answer:
      'Cap rate is unlevered NOI divided by price. Cash-on-cash return is the cash flow remaining after debt service divided by the equity invested. The first measures pricing relative to income; the second measures the return on equity, which leverage and financing terms affect.',
  },
  {
    question: 'Why do you distinguish physical and economic occupancy?',
    answer:
      'Physical occupancy measures leased or occupied space. Economic occupancy compares rent actually collected with gross potential rent, catching concessions, vacancy loss and below-market leases. A property can be physically full and economically underperforming.',
  },
  {
    question: 'What is debt yield and why do lenders use it?',
    answer:
      'Debt yield is NOI divided by the loan amount. Because it ignores the interest rate and amortisation schedule, it gives a lender a simple measure of how much income supports each dollar of debt. It is commonly used alongside DSCR and LTV.',
  },
  {
    question: 'What is boot in a 1031 exchange?',
    answer:
      'Boot is value received in an exchange that is not like-kind property — typically cash or net debt relief. It is generally taxable to the extent of gain realised. To defer all gain, replacement value, equity and debt should match or exceed the relinquished position.',
  },
  {
    question: 'What is a qualified intermediary?',
    answer:
      'A qualified intermediary is an independent party that holds exchange proceeds and prepares documentation for a delayed exchange. The seller must not receive or control the funds; the intermediary should be engaged before the relinquished property closes.',
  },
  {
    question: 'What does FIRPTA mean in practice?',
    answer:
      'FIRPTA is the US law under which a buyer may be required to withhold tax from the proceeds paid to a foreign seller of US real property. Withholding is a collection mechanism, not necessarily the final liability; exceptions and withholding certificates may apply. Specialist counsel should be engaged early.',
  },
  {
    question: 'Is a DST interest real property for 1031 purposes?',
    answer:
      'Under IRS Revenue Ruling 2004-86, a properly structured Delaware Statutory Trust interest is treated as an interest in real property for 1031 purposes. DST interests are securities sold through licensed professionals, are illiquid and give investors no control over the hold period.',
  },
];

const RELATED = [
  { label: 'Resources Library', href: '/usa/resources' },
  { label: 'Guides', href: '/usa/resources/guides' },
  { label: 'Calculators', href: '/usa/resources/calculators' },
  { label: 'Checklists', href: '/usa/resources/checklists' },
  { label: '1031 Exchange Advisory', href: '/usa/1031-exchange' },
  { label: 'International Investors', href: '/usa/investors/international' },
];

const SOURCES = [
  {
    label: '26 U.S.C. §1031: Exchange of real property held for productive use or investment',
    href: 'https://www.law.cornell.edu/uscode/text/26/1031',
  },
  {
    label: 'IRS Revenue Ruling 2004-86: DST interests as like-kind real property (PDF)',
    href: 'https://www.irs.gov/pub/irs-drop/rr-04-86.pdf',
  },
  {
    label: 'IRS: FIRPTA Withholding',
    href: 'https://www.irs.gov/individuals/international-taxpayers/firpta-withholding',
  },
];

const NOTICE =
  'This glossary is general information and is not tax, legal, accounting or investment advice. Definitions reflect market convention at the review date and may not match the meaning in a specific contract or statute. Murivest provides mandate-based advisory and sourcing under written scope, subject to KYC/AML verification. Consult your own licensed advisers on any transaction.';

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
export default function GlossaryPage() {
  return (
    <EditorialPage
      eyebrow="Resources · Glossary"
      title="The language of"
      titleEm="US real estate, defined."
      description="Twenty-four working definitions spanning income metrics, capital structure, 1031 vocabulary and cross-border concepts — written so that principals and their advisers can compare the same numbers."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="Common questions on the meaning and use of core US real estate terms."
      related={RELATED}
      sources={SOURCES}
      notice={NOTICE}
      reviewed="2026-11-21"
      closingTitle="Agree the terms before"
      closingEm="the money moves."
      closingDescription="We define key metrics and responsibilities in every mandate, in writing, before diligence begins. Bring us the brief and we will set the vocabulary together."
      primaryLabel="Request a Confidential Briefing"
      primaryHref="/usa/contact"
      secondaryLabel="Read the Guides"
      secondaryHref="/usa/resources/guides"
      jsonLd={jsonLd}
      midCtaTitle="A shared vocabulary is"
      midCtaEm="the first diligence gate."
      midCtaLabel="Discuss a Mandate"
      midCtaHref="/usa/contact"
    />
  );
}
