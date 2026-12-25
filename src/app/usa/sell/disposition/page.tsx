import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
} from '../../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/sell/disposition';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Disposition Advisory — Strategy, Timing & Process | Murivest USA';
const DESCRIPTION =
  'Disposition advisory for US commercial real estate owners: hold-versus-sell analysis, pricing and timing advice, buyer targeting and process design before a property is taken to market — mandate-based and confidential.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'disposition advisory commercial real estate',
    'hold vs sell commercial property',
    'when to sell commercial real estate',
    'real estate disposition strategy',
    'commercial property exit timing',
    'sell-side advisory USA',
    'property disposition process',
    'Murivest disposition advisory',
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
};

/* ─── DATA ────────────────────────────────────────────────────── */
const CRUMBS = [
  { name: 'Home', path: '/' },
  { name: 'United States', path: '/usa' },
  { name: 'Sell', path: '/usa/sell' },
  { name: 'Disposition Advisory', path: PATH },
];

const STATS = [
  { value: 'Hold vs Sell', label: 'Decision support before market' },
  { value: 'Timing', label: 'Debt, lease and market clocks aligned' },
  { value: 'Process Design', label: 'Buyer list and controlled process' },
  { value: 'NDA-Gated', label: 'No disclosure without consent' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'before-listing',
    eyebrow: 'Before the Listing',
    title: 'The most valuable sell-side',
    titleEm: 'advice is often “not yet”.',
    variant: 'editorial',
    paragraphs: [
      'Disposition advisory is the work that happens before a property is marketed. It answers the questions an owner should settle first: is this the right moment to sell, what is the asset realistically worth, what needs fixing before buyers see it, and which route — quiet sale, competitive process, recapitalisation or hold — actually serves the owner’s objectives?',
      'Most owners come to us with a price in mind. Our job is to test that price against evidence: comparable transactions, current debt costs, the lease rollover profile, capex requirements and the depth of the buyer pool. Sometimes the evidence supports the number. Sometimes it says the asset is worth more if a lease is signed or a loan is addressed first. Both answers are valuable.',
      'This mandate is for owners who want a structured, candid assessment before committing to a sale process. It can conclude in a sale mandate, a recapitalisation, a hold plan or a decision to wait. There is no obligation to proceed to market and no fee beyond the agreed scope.',
    ],
    atAGlance:
      'A disposition advisory mandate typically delivers a written position paper covering value range, hold-versus-sell analysis, readiness gaps, recommended route and indicative timetable, followed by a decision session with the owner and advisers. It is fee-based, subject to a written scope, KYC/AML verification and confidentiality.',
  },
  {
    id: 'hold-vs-sell',
    eyebrow: 'Hold vs Sell',
    title: 'Six tests that decide',
    titleEm: 'whether now is the moment.',
    intro:
      'These are the questions we work through with every owner. The answers rarely point unanimously one way — the job is to weigh them.',
    variant: 'table',
    table: {
      caption: 'Exhibit A · Hold vs Sell Decision Matrix',
      sideNote: 'Indicative framework · not advice',
      columns: ['Test', 'Signal to hold', 'Signal to sell', 'Evidence to gather'],
      rows: [
        ['Price vs basis', 'Market value below replacement cost or below a credible future stabilised value', 'Market is paying full or premium prices for comparable assets', 'Comparable sales, cap-rate trend, buyer indications'],
        ['Debt maturity', 'Loan term extends beyond the hold horizon with manageable coverage', 'Maturity near and refinancing is costly or uncertain', 'Loan documents, payoff, defeasance or yield-maintenance estimate'],
        ['Lease rollover', 'Near-term rollover with mark-to-market upside', 'Concentrated expirations or credit risk buyers will discount', 'Tenancy schedule, options, tenant credit, leasing pipeline'],
        ['Capex & condition', 'Capital plan is funded and returns exceed cost of capital', 'Deferred capex is growing and buyers will price a discount', 'Property condition report, five-year capex plan, bids'],
        ['Ownership & estate', 'Ownership structure and estate plan favour a long hold', 'Partnership, estate or succession events require liquidity', 'Entity documents, partner objectives, estate plan'],
        ['Capital alternatives', 'A recapitalisation can fund the plan at lower cost than selling', 'Cost of retained capital exceeds the value retained', 'Recap term sheets vs net sale proceeds after tax'],
      ],
      note: 'Illustrative framework only and not tax, legal or investment advice. The decision should be modelled on an after-tax, risk-adjusted basis with your own tax and legal advisers. Past market conditions do not guarantee future pricing.',
    },
  },
  {
    id: 'disposition-plan',
    eyebrow: 'The Disposition Plan',
    title: 'From open question',
    titleEm: 'to executable plan.',
    intro:
      'A good disposition plan is specific, evidenced and timed. It tells the owner what happens, who does it, by when and at what cost.',
    variant: 'steps',
    steps: [
      {
        step: '01',
        title: 'Diagnose',
        desc: 'We review ownership, debt, leases, operating history, capex, environmental and title items, and establish the owner’s objectives, constraints and timing.',
      },
      {
        step: '02',
        title: 'Assess & Compare',
        desc: 'We test value against market evidence and compare hold, sell, recapitalise and exchange routes on a risk-adjusted basis, with your tax adviser where relevant.',
      },
      {
        step: '03',
        title: 'Position',
        desc: 'We define the investment narrative, the proof a buyer will need and the preparation required — financial reconciliation, third-party reports, capital plan and clean data room.',
      },
      {
        step: '04',
        title: 'Design the Process',
        desc: 'We recommend the route and timetable: confidential targeted approach, limited competitive process or broader campaign, with buyer tiers and decision gates agreed.',
      },
      {
        step: '05',
        title: 'Decide & Mobilise',
        desc: 'We present the plan in a decision session with the owner and advisers. If the owner proceeds, a separate execution mandate and fee agreement are signed before launch.',
      },
    ],
  },
  {
    id: 'buyer-targeting',
    eyebrow: 'Buyer Targeting',
    title: 'Who should see',
    titleEm: 'the opportunity — and why.',
    intro:
      'Process design is buyer design. The right list is built from evidence about who is active, what they are paying for and how they behave in diligence.',
    variant: 'cards',
    cards: [
      {
        tag: 'Certainty',
        title: 'Private Capital & Family Offices',
        desc: 'Often decisive, flexible on structure and willing to move quickly when the asset fits. Price sensitivity varies with the buyer’s tax and financing position.',
      },
      {
        tag: 'Scale',
        title: 'Institutional Funds & REITs',
        desc: 'Deep capital and rigorous underwriting. Best for stabilised or well-documented assets that meet their strategy and return thresholds.',
      },
      {
        tag: 'Tax-motivated',
        title: '1031 & Exchange Buyers',
        desc: 'Buyers with deadlines and capital to deploy. Timing can work in the seller’s favour where the asset fits a replacement need and the price is fair.',
      },
      {
        tag: 'Operating',
        title: 'Regional Operators',
        desc: 'Value-add sponsors with local scale who price operational upside and can move quickly when the business plan is clear and the basis is right.',
      },
      {
        tag: 'User',
        title: 'Owner-Occupiers',
        desc: 'For special-use, partially vacant or small assets, a user can pay above investment value — usually in exchange for certainty and possession.',
      },
      {
        tag: 'Cross-border',
        title: 'International Investors',
        desc: 'Require FIRPTA, entity and banking coordination before closing. Useful where the asset appeals to offshore capital and the withholding path is clear.',
      },
    ],
  },
  {
    id: 'execution-governance',
    eyebrow: 'Execution Governance',
    title: 'How the plan is',
    titleEm: 'kept honest.',
    variant: 'kv',
    rows: [
      {
        k: 'Written position paper',
        v: 'Every recommendation is documented with its evidence, assumptions and alternatives. The owner can test it with counsel, tax advisers and lenders before acting.',
      },
      {
        k: 'Decision gates',
        v: 'The process has defined gates — readiness sign-off, launch, shortlist, offer selection — at which the owner can pause, change course or stop without penalty beyond agreed fees.',
      },
      {
        k: 'Confidentiality controls',
        v: 'Buyers are qualified and signed NDA before asset-level detail is released. The owner’s identity, financials and motivation are protected throughout.',
      },
      {
        k: 'Independent advice',
        v: 'We disclose any relationship with potential buyers or capital sources that could affect our recommendation. We decline mandates where a conflict cannot be managed.',
      },
      {
        k: 'Role clarity',
        v: 'Murivest’s advisory role, any licensed broker’s role and the owner’s counsel and tax advisers are documented so there is no ambiguity about who is responsible for what.',
      },
      {
        k: 'No outcome guarantees',
        v: 'We do not guarantee a price, a buyer or a timetable. We commit to evidence-based advice and disciplined execution of the chosen plan.',
      },
    ],
  },
  {
    id: 'boundaries',
    eyebrow: 'Boundaries',
    title: 'What disposition advice',
    titleEm: 'cannot tell you.',
    variant: 'dark',
    paragraphs: [
      'No adviser can tell you with certainty where cap rates, interest rates or buyer appetite will be in six or twelve months. Anyone who claims to is guessing with confidence. What a disciplined adviser can do is show you the range of outcomes the current evidence supports, the risks that could move it, and the preparation that gives you the most optionality whichever way the market goes.',
      'We also cannot make a decision for you. We will give you a clear recommendation, and we will explain it. But the decision to sell, hold or recapitalise belongs to the owner, made with the owner’s own legal, tax and financial advisers.',
    ],
    cards: [
      {
        title: 'No Market Forecasts',
        desc: 'Value ranges are based on current evidence, not predictions. Market conditions can change quickly and without warning.',
      },
      {
        title: 'No Tax Advice',
        desc: 'We do not advise on gain recognition, exchange qualification, withholding or estate treatment. Model the after-tax outcome with your tax adviser.',
      },
      {
        title: 'No Brokerage in Our Own Name',
        desc: 'Where a licensed US broker is required, we coordinate with one. Murivest does not hold itself out as a licensed real estate broker.',
      },
    ],
    quote:
      'A good disposition decision is the one you would still make if the market moved against you the next day.',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What is disposition advisory?',
    answer:
      'Disposition advisory is the strategic work that precedes a property sale: assessing value, timing, readiness, buyer universe and alternatives such as holding or recapitalising. It results in a documented disposition plan that an owner can act on — or decide not to.',
  },
  {
    question: 'How do I know if now is the right time to sell?',
    answer:
      'There is no universal answer. It depends on pricing versus your basis, loan maturities, lease rollover, capital needs, ownership and estate events, and the alternatives available. A disposition advisory mandate works through these tests with evidence and gives you a clear recommendation.',
  },
  {
    question: 'Is disposition advisory different from investment sales?',
    answer:
      'Yes. Disposition advisory focuses on whether, when and how to sell — the decision and the plan. Investment sales is the execution of a single-asset sale once the decision is made. Many owners start with disposition advisory and then move to an investment sales mandate if the conclusion is to sell.',
  },
  {
    question: 'Do I have to sell if I engage Murivest for disposition advisory?',
    answer:
      'No. The mandate is designed to inform a decision, whatever it turns out to be — sell, hold, recapitalise, exchange or wait. There is no obligation to proceed to market, and the fees for the advisory work are agreed in advance.',
  },
  {
    question: 'What deliverables will I receive?',
    answer:
      'Typically a written position paper covering a defensible value range, hold-versus-sell analysis, readiness gaps, recommended route, indicative timetable and key risks, followed by a decision session with your advisers. The exact scope is agreed in writing.',
  },
  {
    question: 'Can Murivest help if I decide to hold and reposition instead?',
    answer:
      'Yes. If the plan points to holding, we can scope a readiness programme — lease-up, capex, refinancing or recapitalisation — and coordinate the relevant advisers. If a sale later makes sense, we can pick up the execution mandate then.',
  },
  {
    question: 'How do you value my property?',
    answer:
      'We form a value range from market evidence: comparable transactions, capitalisation rates, replacement cost, discounted cash flow where appropriate and, for development or transitional assets, residual analysis. It is an advisory opinion for decision-making, not a formal appraisal or valuation opinion.',
  },
  {
    question: 'How is a disposition advisory mandate priced?',
    answer:
      'Typically a fixed fee or retainer based on the complexity of the asset or portfolio and the scope agreed. If the owner later appoints Murivest to execute a sale, the execution mandate and success fee are documented separately with any credit for fees already paid set out in the mandate letter.',
  },
];

const RELATED = [
  { label: 'Sell Hub', href: '/usa/sell' },
  { label: 'Investment Sales', href: '/usa/sell/investment-sales' },
  { label: 'Portfolio Sales', href: '/usa/sell/portfolio-sales' },
  { label: 'Owners Hub', href: '/usa/owners' },
  { label: 'Recapitalization', href: '/usa/owners/recapitalization' },
];

const NOTICE =
  'This page is general information and is not tax, legal, accounting, valuation or investment advice. Murivest provides mandate-based commercial real estate advisory and sourcing, working alongside the owner’s own advisers and licensed US professionals. Value ranges and decision frameworks are illustrative and depend on assumptions that may not materialise. All engagements are subject to written scope, KYC/AML verification and confidentiality, and no price, timing or outcome is guaranteed.';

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

export default function SellDispositionPage() {
  return (
    <EditorialPage
      eyebrow="Sell · Disposition Advisory"
      title="Decide first."
      titleEm="Then go to market."
      description="Murivest’s disposition advisory helps US commercial real estate owners answer whether, when and how to sell — testing value, timing, debt, lease and capital alternatives against evidence, and designing the process before any buyer sees the asset."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="The sale begins"
      closingEm="long before the teaser."
      closingDescription="Start with a confidential review of your asset or portfolio. We will set out the realistic options, the evidence behind them and what a disciplined process would look like."
      primaryLabel="Request a Disposition Review"
      primaryHref="/usa/contact"
      secondaryLabel="Submit an Asset"
      secondaryHref="/usa/submit-a-deal"
      jsonLd={jsonLd}
      midCtaAfter={2}
      midCtaTitle="The wrong process costs more"
      midCtaEm="than the right adviser."
      midCtaLabel="Discuss Your Options"
      midCtaHref="/usa/contact"
    />
  );
}
