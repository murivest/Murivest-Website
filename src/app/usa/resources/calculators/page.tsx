import type { Metadata } from 'next';
import EditorialPage from '../../components/EditorialPage';
import type {
  EditorialFaq,
  EditorialSection,
  EditorialStat,
} from '../../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/resources/calculators';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Commercial Real Estate Calculators & Formulas: NOI, Cap Rate, DSCR, IRR | Murivest';
const DESCRIPTION =
  'Twelve core US commercial real estate formulas with conventions and worked exhibits — NOI, cap rate, cash-on-cash, DSCR, debt yield, LTV, IRR, NPV and equity multiple — for institutional investors and principals.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'commercial real estate calculator',
    'cap rate formula',
    'NOI formula',
    'DSCR calculator',
    'debt yield formula',
    'cash on cash return formula',
    'real estate IRR',
    'equity multiple formula',
    'CRE underwriting formulas',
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
  { name: 'Calculators', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: '12', label: 'Core formulas' },
  { value: '06', label: 'Worked exhibits' },
  { value: '04', label: 'Convention notes' },
  { value: '0%', label: 'Return guaranteed' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'principle',
    eyebrow: 'Arithmetic Before Advocacy',
    title: 'The model supports the judgement,',
    titleEm: 'not the other way round.',
    variant: 'editorial',
    paragraphs: [
      'A US real estate model is a way of making assumptions explicit. The formulas themselves are simple; the discipline lies in normalising the inputs, choosing a credible downside case and knowing which number a lender or investment committee will test first.',
      'This collection sets out the twelve formulas Murivest uses at the screening and underwriting stages of a mandate, together with the conventions that decide whether two figures are genuinely comparable. Every exhibit is illustrative and uses round numbers.',
      'The outputs are not forecasts and do not promise returns. They are tools for interrogating a business plan. Where a formula touches tax — depreciation, after-tax cash flow, exchange arithmetic — it is shown at a general level only and should be reworked with your tax adviser.',
    ],
    atAGlance:
      'Twelve formulas cover income, pricing, leverage, coverage and total return. Each entry pairs the calculation with its conventions and the way a lender or committee is likely to interpret it.',
    cards: [
      {
        title: 'Normalise first',
        desc: 'Before applying a formula, restate the rent roll and expense history to a stabilised, market-supported basis.',
      },
      {
        title: 'Show the downside',
        desc: 'Run every metric on a downside case as well as the base case. A bid that only survives the base case is not underwritten.',
      },
      {
        title: 'Label the assumptions',
        desc: 'Growth, exit yield, reserves and leverage should be visible in the paper, not buried in a model tab.',
      },
    ],
  },
  {
    id: 'formulas',
    eyebrow: 'The Formula Table',
    title: 'Twelve formulas,',
    titleEm: 'plainly stated.',
    variant: 'table',
    intro:
      'The working definitions. Inputs should be normalised and consistently applied across the assets being compared.',
    table: {
      caption: 'Exhibit A · Core US CRE formulas',
      sideNote: 'General convention · illustrative only',
      columns: ['Metric', 'Formula', 'What it tests'],
      rows: [
        ['Net operating income', 'Effective income − operating expenses', 'Property-level earning power before debt and tax'],
        ['Cap rate', 'NOI ÷ purchase price', 'Pricing relative to current income'],
        ['Value from cap rate', 'NOI ÷ target cap rate', 'Implied value at a required yield'],
        ['Cash-on-cash', 'Pre-tax cash flow ÷ equity', 'Cash return on invested equity'],
        ['DSCR', 'NOI ÷ annual debt service', 'Ability to cover loan payments'],
        ['Debt yield', 'NOI ÷ loan amount', 'Lender protection independent of rate'],
        ['LTV', 'Loan amount ÷ property value', 'Leverage against collateral value'],
        ['IRR', 'Rate where NPV of cash flows equals zero', 'Time-weighted total return'],
        ['NPV', 'Present value of cash flows − investment', 'Value created at a required discount rate'],
        ['Equity multiple', 'Total distributions ÷ equity invested', 'Capital returned, ignoring timing'],
        ['Break-even occupancy', '(Operating expenses + debt service) ÷ potential rent', 'Occupancy needed to cover costs'],
        ['Operating expense ratio', 'Operating expenses ÷ effective income', 'Cost efficiency and comparability'],
      ],
      note: 'Illustrative conventions only. Confirm definitions with your lender, accountant and counsel; loan documents may define DSCR, LTV and reserves differently.',
    },
  },
  {
    id: 'exhibits',
    eyebrow: 'Worked Exhibits',
    title: 'Six illustrations',
    titleEm: 'of the arithmetic in use.',
    variant: 'cards',
    intro:
      'Round-number exhibits for orientation. Replace every input with asset-specific evidence before drawing any conclusion.',
    cards: [
      {
        tag: 'Exhibit 01',
        title: 'Pricing a stabilised apartment',
        desc: 'A $20,000,000 purchase with $1,200,000 of stabilised NOI prices at a 6.00% going-in cap rate. At a 5.50% target cap the same income implies $21,818,000 of value.',
      },
      {
        tag: 'Exhibit 02',
        title: 'Leverage and cash-on-cash',
        desc: 'A $15,000,000 asset with $900,000 NOI and a $9,750,000 loan at 6.5% interest-only carries $633,750 of annual debt service. Pre-tax cash flow of $266,250 on $5,250,000 equity is a 5.07% cash-on-cash return.',
      },
      {
        tag: 'Exhibit 03',
        title: 'Coverage and debt yield',
        desc: 'The same $900,000 NOI against $633,750 of debt service produces a 1.42x DSCR and a 9.23% debt yield — the two figures a lender will weigh alongside LTV.',
      },
      {
        tag: 'Exhibit 04',
        title: 'A five-year IRR',
        desc: 'Equity of $5,000,000 with annual distributions of $250,000 and a $7,000,000 net sale in year five produces an IRR of roughly 9.6%, before tax and assuming all distributions are taken in cash.',
      },
      {
        tag: 'Exhibit 05',
        title: 'Break-even occupancy',
        desc: 'Operating expenses of $420,000 plus debt service of $633,750 require $1,053,750 of income. Against $1,500,000 of gross potential rent, break-even occupancy is 70.3%.',
      },
      {
        tag: 'Exhibit 06',
        title: 'Equity multiple',
        desc: 'The same five-year hold returns $1,250,000 of distributions plus $7,000,000 of net sale proceeds on $5,000,000 of equity — a 1.65x equity multiple, before tax.',
      },
    ],
  },
  {
    id: 'conventions',
    eyebrow: 'Conventions & Assumptions',
    title: 'The small print that',
    titleEm: 'changes the answer.',
    variant: 'kv',
    intro:
      'Two analysts can both be “right” and produce different numbers. These are the conventions to fix before comparing outputs.',
    rows: [
      {
        k: 'Replacement reserves',
        v: 'State whether a reserve per unit or per square foot is deducted in NOI. Lenders and buyers often differ, which moves value without changing the asset.',
      },
      {
        k: 'Management fees',
        v: 'Include a market management fee in operating expenses even where the sponsor self-manages, so that the asset is priced on a stand-alone basis.',
      },
      {
        k: 'Growth and exit yield',
        v: 'Rent growth and exit cap rate assumptions drive most of an IRR. Test a flat-rent and widened-exit case alongside the base case.',
      },
      {
        k: 'Residual and capex',
        v: 'Any unspent renovation budget or deferred capital should be reflected in the equity requirement and the exit proceeds, not omitted.',
      },
      {
        k: 'Timing',
        v: 'IRR is sensitive to the timing of contributions and distributions. Use explicit dates or period-end conventions consistently.',
      },
    ],
  },
  {
    id: 'limits',
    eyebrow: 'Limits of the Model',
    title: 'What the numbers',
    titleEm: 'cannot tell you.',
    variant: 'dark',
    intro:
      'Arithmetic narrows a decision; it does not make it. Three qualitative judgements sit alongside every calculation.',
    paragraphs: [
      'A spreadsheet cannot underwrite a sponsor, a submarket or a tenant. Nor can it substitute for the legal and tax advice that determines how a structure actually behaves.',
    ],
    cards: [
      {
        title: 'Operator quality',
        desc: 'The same business plan can produce very different outcomes in different hands. Track record, reporting and alignment are diligence items, not model inputs.',
      },
      {
        title: 'Market depth',
        desc: 'Exit assumptions are only credible if the buyer pool is deep enough at the assumed price. Local transaction evidence matters more than national averages.',
      },
      {
        title: 'Structure and tax',
        desc: 'Entity, financing and tax treatment can change net outcomes materially. The model shows the pre-tax case; your advisers own the rest.',
      },
    ],
    quote:
      'Every number in a model is an assumption wearing a suit. Underwriting is the discipline of asking each one to justify itself.',
  },
  {
    id: 'mandate',
    eyebrow: 'Inside a Mandate',
    title: 'How the arithmetic',
    titleEm: 'enters a Murivest engagement.',
    variant: 'steps',
    intro:
      'Calculations are a means of aligning the principal, the lender and the investment committee on the same set of facts.',
    steps: [
      {
        step: '01',
        title: 'Agree definitions',
        desc: 'The mandate records how NOI, reserves, occupancy and coverage are to be calculated before any screening begins.',
      },
      {
        step: '02',
        title: 'Screen the market',
        desc: 'Opportunities are tested against the brief using the formulas above, with assumptions sourced from the asset and its submarket.',
      },
      {
        step: '03',
        title: 'Stress the stack',
        desc: 'The shortlisted case is run through downside scenarios and lender covenants before an offer or term sheet is recommended.',
      },
      {
        step: '04',
        title: 'Govern the close',
        desc: 'Final numbers are reconciled to diligence findings, loan documents and closing statements, with variances documented for the committee.',
      },
    ],
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'Are these calculators available as spreadsheet tools?',
    answer:
      'The page sets out the formulas and conventions. Under a written mandate we share underwriting formats tailored to a specific brief, with definitions agreed in advance.',
  },
  {
    question: 'How is NOI calculated?',
    answer:
      'NOI is effective rental and other property income less operating expenses. It excludes debt service, income tax, depreciation and capital expenditure. State whether replacement reserves are deducted, because practice varies.',
  },
  {
    question: 'What is a good DSCR for a US commercial property?',
    answer:
      'Lenders commonly seek coverage in a range depending on asset type, leverage and sponsor strength. There is no universal threshold. The relevant question is how DSCR behaves under a downside income case and over the loan term.',
  },
  {
    question: 'Why do lenders look at debt yield as well as DSCR?',
    answer:
      'Debt yield is NOI divided by the loan amount, so it does not vary with the interest rate or amortisation schedule. It gives the lender a simple view of income protection that complements DSCR and LTV.',
  },
  {
    question: 'What is the difference between IRR and equity multiple?',
    answer:
      'Equity multiple measures total cash returned relative to equity invested and ignores timing. IRR accounts for when cash flows occur and is therefore sensitive to the speed of distributions and exit. A committee should look at both.',
  },
  {
    question: 'Do the worked exhibits include tax?',
    answer:
      'No. They are pre-tax illustrations using round numbers. Depreciation, cost segregation, entity structure and exchange treatment can change after-tax outcomes materially. Your tax adviser should model those.',
  },
  {
    question: 'Are the exhibits return projections?',
    answer:
      'No. They are illustrative arithmetic using assumed inputs. Murivest does not guarantee returns, and actual outcomes depend on market conditions, execution and factors outside any model.',
  },
  {
    question: 'Can I use these formulas in my own investment committee paper?',
    answer:
      'Yes, as general conventions, provided the assumptions and definitions are stated and the material is attributed. They are education, not advice on a specific asset or security.',
  },
];

const RELATED = [
  { label: 'Resources Library', href: '/usa/resources' },
  { label: 'Guides', href: '/usa/resources/guides' },
  { label: 'Glossary', href: '/usa/resources/glossary' },
  { label: 'Checklists', href: '/usa/resources/checklists' },
  { label: 'Market Analysis', href: '/usa/insights/analysis' },
  { label: 'Acquisition Advisory', href: '/usa/advisory/acquisition' },
];

const SOURCES = [
  {
    label: 'Federal Reserve: Selected Interest Rates (H.15)',
    href: 'https://www.federalreserve.gov/releases/h15/',
  },
  {
    label: 'IRS Publication 527: Residential Rental Property',
    href: 'https://www.irs.gov/publications/p527',
  },
  {
    label: 'SEC: Investor Bulletin on Real Estate Investment Trusts',
    href: 'https://www.sec.gov/oiea/investor-alerts-and-bulletins/ib_reits',
  },
];

const NOTICE =
  'The formulas and exhibits on this page are general information and illustrative arithmetic only. They are not tax, legal, accounting or investment advice, and they are not projections or guarantees of return. Murivest provides mandate-based advisory and sourcing under written scope, subject to KYC/AML verification. Model your own position with your licensed advisers.';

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
export default function CalculatorsPage() {
  return (
    <EditorialPage
      eyebrow="Resources · Calculators"
      title="The arithmetic of"
      titleEm="a credible bid."
      description="Twelve formulas and six worked exhibits covering income, pricing, leverage, coverage and total return — with the conventions that decide whether two US real estate numbers are truly comparable."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="Practical answers on the formulas, their conventions and their limits."
      related={RELATED}
      sources={SOURCES}
      notice={NOTICE}
      reviewed="2026-11-21"
      closingTitle="A model is only as good"
      closingEm="as the brief behind it."
      closingDescription="If a live acquisition or refinancing is on the table, we will apply these formulas to the actual asset — with definitions agreed, downside tested and no promises attached."
      primaryLabel="Request a Confidential Briefing"
      primaryHref="/usa/contact"
      secondaryLabel="Read the Checklists"
      secondaryHref="/usa/resources/checklists"
      jsonLd={jsonLd}
      midCtaTitle="Want a second pair of eyes"
      midCtaEm="on the underwriting?"
      midCtaLabel="Discuss the Asset"
      midCtaHref="/usa/contact"
    />
  );
}
