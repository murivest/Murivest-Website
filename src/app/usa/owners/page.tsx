import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
} from '../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/owners';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Owner Representation & Disposition Advisory | Murivest USA';
const DESCRIPTION =
  'Mandate-based advisory for US commercial real estate owners weighing asset sales, portfolio dispositions or recapitalization — confidential, adviser-coordinated and governed by written scope.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'commercial real estate owner representation USA',
    'asset disposition advisory',
    'portfolio sale advisory',
    'recapitalization advisory',
    'sell commercial property United States',
    'off-market disposition',
    'owner exit strategy commercial real estate',
    'Murivest USA',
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
  { name: 'Owners', path: PATH },
];

const STATS = [
  { value: '3', label: 'Core exit pathways' },
  { value: 'Day 1', label: 'Confidential briefing begins' },
  { value: 'NDA', label: 'Before diligence access' },
  { value: 'KYC/AML', label: 'Every counterparty verified' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'mandate',
    eyebrow: 'The Owner Mandate',
    title: 'Advice built around your balance sheet,',
    titleEm: 'not a listing window.',
    variant: 'editorial',
    paragraphs: [
      'For most owners, a commercial asset is not a line on a trading book. It is the product of years of capital, conviction and patience — often embedded in an estate plan, a partnership or an operating business. Deciding how and when to realise that value deserves more than a broker opinion and a launch date.',
      'Murivest is engaged by owners, family offices, sponsors and operating companies to design and run the sell-side of a transaction. We begin with the objective: partial liquidity, a full exit, a tax-deferred transition, or a recapitalisation that keeps control intact. Only then do we choose the route.',
      'Engagements are mandate-only and fee-based, documented in a written scope before work begins. Where a transaction requires a licensed US real estate broker, we coordinate with one; where legal, tax or estate advice is needed, we work alongside your counsel rather than in place of them.',
    ],
    atAGlance:
      'A Murivest owner mandate covers strategic positioning, buyer targeting, confidential marketing, underwriting coordination and negotiation support — from the first briefing through closing. Every engagement is subject to KYC/AML verification, a signed confidentiality agreement and a written scope of services.',
  },
  {
    id: 'pathways',
    eyebrow: 'Three Pathways',
    title: 'Three ways to realise value.',
    intro:
      'The right route depends on the asset, the entity that holds it and what the owner wants to keep. We map the alternatives before recommending one.',
    variant: 'cards',
    cards: [
      {
        tag: 'Single asset',
        title: 'Asset Sales',
        desc: 'Positioning and executing the sale of one commercial property — from pricing discipline and buyer selection to negotiation and closing coordination.',
      },
      {
        tag: 'Multi-asset',
        title: 'Portfolio Sales',
        desc: 'Whole-portfolio or split-portfolio exits that weigh aggregation value against buyer depth, timing certainty and tax sequencing.',
      },
      {
        tag: 'Retain ownership',
        title: 'Recapitalization',
        desc: 'New capital at the asset or entity level — preferred equity, mezzanine, a joint-venture partner or a refinancing — to fund a plan without a full sale.',
      },
      {
        tag: 'Occupier stays',
        title: 'Sale-Leaseback',
        desc: 'Monetise owner-occupied real estate while remaining in place under a long-term lease, for corporate and operating owners.',
      },
      {
        tag: 'Tax transition',
        title: '1031 Exchange',
        desc: 'Coordinate a deferred transition into replacement US multifamily apartments, governed against the 45-day and 180-day deadlines.',
      },
      {
        tag: 'Capital structure',
        title: 'Capital Advisory',
        desc: 'Debt, equity and structured capital introductions through the Murivest capital practice where the objective is funding rather than exit.',
      },
    ],
  },
  {
    id: 'timing',
    eyebrow: 'When to Begin',
    title: 'The conversation starts before',
    titleEm: 'the decision is made.',
    intro:
      'Owners who engage early keep the most options. Preparation is not a commitment to sell; it is what makes a decision — whichever way it goes — an informed one.',
    variant: 'steps',
    steps: [
      {
        step: '01',
        title: 'Confidential Briefing',
        desc: 'We establish ownership structure, basis, debt position, partner objectives and timing. No marketing materials, no obligation and no name disclosed without consent.',
      },
      {
        step: '02',
        title: 'Pre-Market Preparation',
        desc: 'A candid valuation range, a strengths-and-risks review and a readiness checklist: rent roll, leases, capital expenditure history, environmental and title items.',
      },
      {
        step: '03',
        title: 'Mandate & Scope',
        desc: 'Scope, fees, exclusions and confidentiality are put in writing, with KYC/AML verified. We confirm whether a licensed broker is required and how the team is assembled.',
      },
      {
        step: '04',
        title: 'Execution & Closing',
        desc: 'Buyers are approached under NDA, diligence is run to a timetable and we remain with the owner through negotiation, documentation and closing.',
      },
    ],
  },
  {
    id: 'buyer-diligence',
    eyebrow: 'What Buyers Underwrite',
    title: 'The questions your buyer will ask.',
    intro:
      'Institutional and private buyers underwrite the same fundamentals. Owners who prepare the answers early protect value and shorten diligence.',
    variant: 'table',
    table: {
      caption: 'Exhibit A · Sell-Side Readiness Matrix',
      sideNote: 'Indicative · adapt to asset class',
      columns: ['Diligence area', 'What buyers test', 'Owner preparation'],
      rows: [
        ['Income quality', 'Rent roll credibility, arrears, concessions and other income', 'Clean rent roll and rolling twelve-month collection history'],
        ['Tenancy', 'Lease expirations, credit, rollover and renewal probability', 'Tenancy schedule with options and current negotiations'],
        ['Operating costs', 'Trailing expenses, recoveries, insurance and tax trends', 'Three-year operating statements with reconciliations'],
        ['Physical condition', 'Capital needs, roof, envelope, MEP and deferred maintenance', 'Recent inspections, capital plan and completed works'],
        ['Debt & assumability', 'Loan terms, prepayment, defeasance and yield maintenance', 'Current loan documents and payoff estimate'],
        ['Title & entitlement', 'Easements, zoning compliance, surveys and encumbrances', 'Title policy, survey, zoning report and permits'],
        ['Environmental', 'Phase I findings, recognised conditions and remediation', 'Current Phase I and any Phase II or closure letters'],
        ['Entity & authority', 'Ownership chain, consents and signatory authority', 'Organisational chart, resolutions and partner consents'],
      ],
      note: 'Illustrative only. Required diligence varies by asset class, jurisdiction, lender and buyer. Murivest coordinates the preparation of these materials with the owner and its advisers; it does not provide legal, tax or engineering advice.',
    },
  },
  {
    id: 'governance',
    eyebrow: 'Governance',
    title: 'How an owner mandate is run.',
    intro:
      'A sell-side process exposes the owner to scrutiny, negotiation and speculation. Clear governance is the owner’s protection.',
    variant: 'kv',
    rows: [
      {
        k: 'Single point of accountability',
        v: 'One senior principal owns the mandate end to end — from the briefing paper to the closing statement — and is the owner’s sole point of contact.',
      },
      {
        k: 'Conflicts and disclosure',
        v: 'We disclose every relationship that could bear on the transaction, including whether any buyer or capital source has a prior or current relationship with Murivest.',
      },
      {
        k: 'Confidentiality by default',
        v: 'The owner’s identity, financials and motivation are not shared until a prospective counterparty signs an NDA and passes basic KYC/AML screening.',
      },
      {
        k: 'Licensed brokerage coordination',
        v: 'Murivest does not act as a licensed US real estate broker. Where downstream brokerage services are required, we coordinate with appropriately licensed professionals in the relevant state.',
      },
      {
        k: 'Fees in writing',
        v: 'Retainers, success fees and expense treatment are documented in the mandate letter before any marketing begins. No verbal side arrangements and no undisclosed fees.',
      },
    ],
  },
  {
    id: 'engagement',
    eyebrow: 'Engagement Terms',
    title: 'What we ask of an owner —',
    titleEm: 'and what we do not.',
    variant: 'dark',
    paragraphs: [
      'We work best with owners who are candid about their objectives and prepared to make decisions on a defined timetable. We ask for complete information at the start, access to advisers where relevant and a genuine willingness to entertain the route the evidence supports.',
      'We do not ask for exclusivity before a scope is agreed, for a decision before the facts are on the table, or for a sale where a recapitalisation or hold serves the owner better. The recommendation is ours to make honestly; the decision is always the owner’s.',
    ],
    cards: [
      {
        title: 'Written Scope',
        desc: 'Deliverables, decision gates, fees and exclusions are agreed in advance and reviewed if the mandate changes.',
      },
      {
        title: 'Adviser-Coordinated',
        desc: 'We work with your tax counsel, estate advisers, lenders and counsel so the transaction fits the plan it is meant to serve.',
      },
      {
        title: 'No Outcome Guarantees',
        desc: 'We commit to process and preparation, not price. Market conditions, competition and timing determine outcomes.',
      },
    ],
    quote:
      'An owner’s best protection in a sale is not a higher asking price. It is a prepared file, a credible process and an adviser who will tell them the truth about both.',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What does Murivest do for a commercial real estate owner?',
    answer:
      'We design and coordinate the sell-side or recapitalisation of owned commercial property: objective-setting, valuation positioning, buyer or capital targeting, confidential marketing, underwriting coordination and negotiation support. We act as a mandate-based adviser, working alongside your licensed broker, counsel and tax advisers where required.',
  },
  {
    question: 'Do I need to be ready to sell before engaging?',
    answer:
      'No. Many owners approach us a year or more before a decision to understand value, compare a sale with a recapitalisation, or prepare an asset while a lease or loan runs its course. An early briefing does not commit you to a transaction and remains confidential.',
  },
  {
    question: 'Which exit route is right for my asset?',
    answer:
      'That depends on the asset, your basis, the ownership entity and what you want to retain. A stabilised asset with a motivated owner may suit a single-asset sale; a scattered legacy portfolio may benefit from a sequenced 1031 transition; an owner seeking liquidity while keeping control may prefer a recapitalisation. We compare the routes in writing before recommending one.',
  },
  {
    question: 'Is Murivest a licensed real estate broker?',
    answer:
      'Murivest provides mandate-based advisory and sourcing and does not itself hold a US real estate brokerage licence. Where a transaction requires brokerage services, we coordinate with licensed brokers in the relevant state, and we are transparent about roles and compensation in the mandate letter.',
  },
  {
    question: 'How is a portfolio sale different from selling assets one by one?',
    answer:
      'A portfolio sale aggregates the assets into one process for a smaller group of larger buyers, which can widen the buyer pool but concentrates execution risk if one diligence issue delays everything. Selling individually may attract more competition per asset and allow tax sequencing, but takes longer and incurs cumulative execution cost. Our portfolio-sales page sets out the trade-offs.',
  },
  {
    question: 'When does a recapitalisation make more sense than a sale?',
    answer:
      'When you believe in the asset’s next phase but need capital to fund it, when a loan maturity needs resolving without a forced sale, or when a partial return of capital would satisfy partners while preserving upside. Recapitalisation is generally more complex to document than a sale and requires careful alignment of governance and economics with the new capital partner.',
  },
  {
    question: 'How do you keep a sale confidential?',
    answer:
      'We do not disclose the asset, the owner or any financial information without consent. Prospective buyers are approached individually under NDA after KYC/AML screening, and detailed materials are released only into a controlled data room once a buyer is qualified.',
  },
  {
    question: 'How are fees structured?',
    answer:
      'Fees are agreed in writing in the mandate letter and are typically a combination of a retainer for preparatory work and a success fee payable on completion. Expense reimbursements, if any, are specified in advance. Any brokerage commission payable to a licensed broker is disclosed separately and never back-charged without consent.',
  },
];

const RELATED = [
  { label: 'Asset Sales', href: '/usa/owners/asset-sales' },
  { label: 'Portfolio Sales', href: '/usa/owners/portfolio-sales' },
  { label: 'Recapitalization', href: '/usa/owners/recapitalization' },
  { label: 'Sale-Leaseback', href: '/usa/sale-leaseback' },
  { label: 'Submit a Deal', href: '/usa/submit-a-deal' },
];

const NOTICE =
  'This page is general information and is not tax, legal, accounting or investment advice. Murivest provides mandate-based commercial real estate advisory and sourcing, working alongside the owner’s own advisers and licensed US professionals. Any transaction is subject to written scope, KYC/AML verification, confidentiality and market conditions, and no outcome or return is guaranteed.';

/* ─── STRUCTURED DATA ─────────────────────────────────────────── */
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

/* ─── PAGE ────────────────────────────────────────────────────── */
export default function OwnersPage() {
  return (
    <EditorialPage
      eyebrow="Owners & Sponsors"
      title="Your exit is a strategy,"
      titleEm="not a listing."
      description="Murivest advises owners, family offices and operating companies on the sale, recapitalisation and strategic repositioning of US commercial real estate. We weigh every route against your balance sheet, your basis and your objectives — then run the one you choose with confidentiality and discipline."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="You have built the asset."
      closingEm="Let us position the exit."
      closingDescription="Begin with a confidential briefing. We will outline the realistic range of outcomes for your asset or portfolio and the process required to reach them — before any commitment is made."
      primaryLabel="Request a Confidential Briefing"
      primaryHref="/usa/contact"
      secondaryLabel="Submit an Opportunity"
      secondaryHref="/usa/submit-a-deal"
      jsonLd={jsonLd}
      midCtaAfter={2}
      midCtaTitle="The best exits are designed"
      midCtaEm="before the market is told."
      midCtaLabel="Discuss Your Asset"
      midCtaHref="/usa/contact"
    />
  );
}
