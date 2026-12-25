import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
} from '../../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/owners/recapitalization';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Recapitalization for Commercial Property Owners | Murivest USA';
const DESCRIPTION =
  'Owner-side recapitalization advisory for US commercial real estate: preferred equity, mezzanine, joint-venture capital and refinancing to fund a business plan, resolve maturities or return capital while retaining ownership.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'recapitalization advisory commercial real estate',
    'preferred equity real estate',
    'mezzanine debt commercial property',
    'owner recapitalization USA',
    'joint venture equity real estate',
    'capital stack restructuring',
    'commercial real estate refinancing advisory',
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
  { name: 'Owners', path: '/usa/owners' },
  { name: 'Recapitalization', path: PATH },
];

const STATS = [
  { value: 'Retain Control', label: 'Where the objective allows' },
  { value: '4 Instruments', label: 'Debt, mezz, preferred, JV equity' },
  { value: 'Maturity-Aware', label: 'Designed around the loan clock' },
  { value: 'Written Scope', label: 'Roles and fees documented' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'why',
    eyebrow: 'Why Recapitalize',
    title: 'Liquidity or capital —',
    titleEm: 'without surrendering the asset.',
    variant: 'editorial',
    paragraphs: [
      'A sale is the cleanest route to liquidity, but it is not always the right one. An owner with conviction in an asset’s next phase may need capital to execute it, to replace a maturing loan, to buy out a partner or to return some capital to investors — without giving up the asset itself. That is the territory of recapitalisation.',
      'Recapitalisation is the deliberate redesign of an asset’s capital stack and, sometimes, its ownership. It can mean adding senior or mezzanine debt, bringing in preferred equity, introducing a joint-venture partner at the asset or entity level, or any combination. Each instrument carries different cost, control, covenant and exit implications.',
      'Murivest advises owners on which instrument fits the objective, prepares the business plan and information package a capital provider will require, and runs a confidential process to source and negotiate terms. Where a sale would serve the owner better, we will say so — and show the comparison.',
    ],
    atAGlance:
      'An owner recapitalisation is appropriate when the asset or portfolio is fundamentally sound but the current capital structure cannot support the next phase: a loan maturity, a renovation or lease-up programme, a partner liquidity event, or a desire to return capital while retaining upside. It is not a rescue for a broken business plan — capital providers will price or decline that accordingly.',
  },
  {
    id: 'instruments',
    eyebrow: 'The Capital Stack',
    title: 'Four instruments,',
    titleEm: 'four different bargains.',
    intro:
      'Each layer of capital buys something different. The owner’s task is to choose the cheapest layer that achieves the objective without surrendering more control than necessary.',
    variant: 'table',
    table: {
      caption: 'Exhibit A · Comparing Capital Instruments',
      sideNote: 'Indicative · terms vary by asset and provider',
      columns: ['Instrument', 'Owner gives', 'Owner keeps', 'Typical use'],
      rows: [
        ['Senior debt', 'Interest and loan covenants; a mortgage on the asset', 'All equity upside and control', 'Refinancing, maturity extension, modest capex'],
        ['Mezzanine / stretch debt', 'Higher coupon, intercreditor terms and tighter reporting', 'Equity upside, subject to covenants', 'Bridging a loan gap, funding a business plan'],
        ['Preferred equity', 'A preferred return, priority over common distributions', 'Common equity upside after the preference', 'Returning capital, funding capex, partner liquidity'],
        ['JV common equity', 'A share of ownership, governance and future profits', 'Shared upside and shared control', 'Ground-up development, large repositioning, buyouts'],
      ],
      note: 'Illustrative and simplified. Actual terms depend on asset quality, leverage, sponsorship, market conditions and negotiation, and may include fees, prepayment provisions and control rights not shown here. Nothing here is an offer, recommendation or guarantee; owners should take legal, tax and accounting advice before signing any instrument.',
    },
  },
  {
    id: 'situations',
    eyebrow: 'When We Are Engaged',
    title: 'Situations an owner recapitalisation solves.',
    intro:
      'Most assignments begin with a specific pressure or opportunity. The solution is designed around the facts.',
    variant: 'cards',
    cards: [
      {
        tag: 'Maturity',
        title: 'Loan Maturities & Paydowns',
        desc: 'The existing lender will not extend on workable terms, or a paydown would drain operating liquidity. A recap can right-size leverage or introduce replacement capital ahead of the deadline.',
      },
      {
        tag: 'Business plan',
        title: 'Funding Renovation or Lease-Up',
        desc: 'The asset needs capital to reach stabilisation — unit interiors, common areas, re-tenanting — and the current stack has no room for it. The recap funds the plan and aligns the new capital with the milestones.',
      },
      {
        tag: 'Liquidity',
        title: 'Returning Capital to Partners',
        desc: 'A partner or investor needs liquidity, or the sponsor wants to harvest some gains while retaining the asset. A preferred-equity recap can deliver cash without a sale.',
      },
      {
        tag: 'Ownership',
        title: 'Partner Buyouts & Succession',
        desc: 'One owner wants out, another wants to continue. A recapitalisation can fund the buyout or restructure ownership so the continuing owners are not forced to sell the asset.',
      },
      {
        tag: 'Transitional',
        title: 'Bridge to Stabilisation',
        desc: 'A lease-up, entitlement or repositioning is underway and the asset needs patient capital until income catches up. Bridge lenders and preferred equity providers price for that risk.',
      },
      {
        tag: 'Growth',
        title: 'Recapitalizing a Portfolio',
        desc: 'Cross-collateralised or mismatched loans across several assets are restructured into a coherent financing, releasing capital for acquisitions or distributions.',
      },
    ],
  },
  {
    id: 'testing',
    eyebrow: 'Testing the Need',
    title: 'What a capital provider will ask.',
    intro:
      'Recapitalisation is a financing process, and the diligence is that of a lender and an equity investor combined. Owners who answer these questions early run a faster process.',
    variant: 'kv',
    rows: [
      {
        k: 'Is the business plan credible?',
        v: 'Capital providers underwrite the go-forward plan, not the owner’s past. We help stress-test the assumptions and present a base case with clearly disclosed risks and sensitivities.',
      },
      {
        k: 'What is the true capital need?',
        v: 'A precise sources-and-uses statement — including closing costs, reserves, completion guarantees and contingency. Overstating the ask raises cost; understating it creates a second funding problem.',
      },
      {
        k: 'Can the cash flow carry the structure?',
        v: 'Debt-service coverage, preferred-return coverage and cash-flow sweeps are tested against conservative cases, not just the base case.',
      },
      {
        k: 'What control is the owner prepared to give?',
        v: 'Major decisions, budgets, refinancing, sale and removal rights may be negotiated with preferred or JV capital. We surface those points before a term sheet is signed.',
      },
      {
        k: 'How does the capital exit?',
        v: 'Preferred equity and JV capital need a path to repayment or liquidity. The hold period, expected sale or refinance and prepayment economics must be realistic from day one.',
      },
      {
        k: 'Who is the sponsor?',
        v: 'Track record, net worth, liquidity and integrity diligence matter. KYC/AML checks apply in both directions.',
      },
    ],
  },
  {
    id: 'process',
    eyebrow: 'The Process',
    title: 'From pressure point to signed term sheet.',
    intro:
      'We run a controlled, adviser-led process. Capital sources are approached individually under NDA and only as the package permits.',
    variant: 'steps',
    steps: [
      {
        step: '01',
        title: 'Confidential Review',
        desc: 'We review ownership, existing loan documents, operating history, basis and the objective — and compare recapitalisation with a sale so the owner can choose with evidence.',
      },
      {
        step: '02',
        title: 'Structure & Materials',
        desc: 'We model the capital need, select the likely instrument, and prepare a concise financing memorandum, sources-and-uses statement and underlying financials.',
      },
      {
        step: '03',
        title: 'Targeted Capital Outreach',
        desc: 'We approach a curated group of senior lenders, debt funds, preferred-equity providers and JV partners under NDA, with KYC/AML verified before detailed materials are released.',
      },
      {
        step: '04',
        title: 'Term Sheets & Negotiation',
        desc: 'Offers are compared on all-in cost, covenants, control rights, prepayment and certainty. We advise the owner through negotiation and coordinate counsel on documentation.',
      },
      {
        step: '05',
        title: 'Diligence & Closing',
        desc: 'We manage the diligence timetable, lender and investor requirements, third-party reports and closing conditions through to funding.',
      },
    ],
  },
  {
    id: 'terms',
    eyebrow: 'Terms & Boundaries',
    title: 'An honest view of',
    titleEm: 'what a recap can and cannot do.',
    variant: 'dark',
    paragraphs: [
      'A recapitalisation is not a way to avoid a difficult truth. If the asset’s income cannot support the existing debt at any realistic level, or the business plan requires capital the market will not provide on acceptable terms, a sale, a discounted paydown or a lender negotiation may be the only credible routes. We will tell you that early.',
      'We also do not arrange or sell securities. Where a recapitalisation involves a securities offering — for example, syndicated preferred equity or a pooled JV — it must be conducted by appropriately licensed and registered parties, and any investor solicitation is their responsibility.',
    ],
    cards: [
      {
        title: 'Sale Comparison Included',
        desc: 'Every recapitalisation advice paper shows a realistic sale alternative, net of tax and costs, so the owner can judge whether keeping the asset is worth the cost of capital.',
      },
      {
        title: 'Adviser-Coordinated',
        desc: 'We work with your counsel, tax adviser, lender and property manager. Murivest does not provide legal, tax or accounting advice.',
      },
      {
        title: 'No Financing Guarantees',
        desc: 'We do not guarantee that capital will be available or on any particular terms. Market conditions and lender appetite determine outcomes.',
      },
    ],
    quote:
      'Recapitalisation is the art of giving up a little of the future to keep control of the present.',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What is a recapitalisation in commercial real estate?',
    answer:
      'A recapitalisation is a restructuring of an asset’s or entity’s capital stack — replacing or adding debt, preferred equity or common equity — usually to fund a business plan, address a loan maturity, return capital to owners or restructure ownership. Unlike a sale, the owner typically retains at least part of the asset and its upside.',
  },
  {
    question: 'When should I consider a recapitalisation instead of selling?',
    answer:
      'When the asset’s fundamentals support a credible go-forward plan but the current capital structure cannot fund it or meet its maturities, and when the owner wants to retain upside. If the asset is stabilised, the owner has no further ambition for it and the market is paying full prices, a sale is usually cleaner and cheaper.',
  },
  {
    question: 'What types of capital can a recapitalisation bring in?',
    answer:
      'Senior or stretch debt, mezzanine debt, preferred equity and common joint-venture equity, individually or in combination. Each has different pricing, control, covenant and exit implications. The right mix depends on the asset, the plan and how much control the owner is prepared to share.',
  },
  {
    question: 'How much control will I have to give up?',
    answer:
      'Senior and mezzanine lenders typically take covenants and security but not ownership. Preferred equity may carry major-decision rights, budgets and redemption features. A JV equity partner shares ownership and governance. We advise on the specific control terms before a term sheet is accepted, and your counsel negotiates the documents.',
  },
  {
    question: 'Is a recapitalisation a good way to avoid a loan maturity default?',
    answer:
      'It can be, but time is the critical factor. Lenders and capital providers take weeks to months to underwrite and close. An owner facing a near-term maturity should begin discussions with the existing lender and a recapitalisation process in parallel, well before the deadline. Murivest coordinates with counsel and the lender; it does not negotiate forbearance as principal.',
  },
  {
    question: 'Does Murivest lend or provide capital directly?',
    answer:
      'No. Murivest is an advisory and sourcing firm. We prepare the package, source and introduce capital providers, and advise on process and terms. Any capital is provided by third parties subject to their own underwriting, documentation and regulatory requirements.',
  },
  {
    question: 'How long does a recapitalisation take?',
    answer:
      'A straightforward refinancing can close in four to eight weeks; preferred-equity or JV processes typically take two to four months depending on diligence, legal documentation and the complexity of the structure. Timelines are indicative and depend on third-party underwriting and market conditions.',
  },
  {
    question: 'How is Murivest compensated on a recapitalisation mandate?',
    answer:
      'Usually a retainer for review and preparation plus a success fee payable on closing, set out in the mandate letter. We disclose any fees paid by capital providers or other parties and will not accept undisclosed compensation. Fees are agreed before the capital process begins.',
  },
];

const RELATED = [
  { label: 'Owners Hub', href: '/usa/owners' },
  { label: 'Capital Recapitalization', href: '/usa/capital/recapitalization' },
  { label: 'Asset Sales', href: '/usa/owners/asset-sales' },
  { label: 'Portfolio Sales', href: '/usa/owners/portfolio-sales' },
  { label: 'Capital Practice', href: '/usa/capital' },
];

const NOTICE =
  'This page is general information and is not tax, legal, accounting or investment advice, nor an offer or solicitation to buy or sell any security. Murivest provides mandate-based commercial real estate advisory and sourcing, working alongside the owner’s own counsel and licensed US professionals. Capital is provided by third parties subject to their own underwriting and regulation. Transactions are subject to written scope, KYC/AML verification, confidentiality and market conditions, and no financing, terms or outcome is guaranteed.';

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

export default function OwnersRecapitalizationPage() {
  return (
    <EditorialPage
      eyebrow="Owners · Recapitalization"
      title="Hold the asset."
      titleEm="Refresh the capital."
      description="Murivest advises owners on recapitalising US commercial real estate — preferred equity, mezzanine, joint-venture capital and refinancing structured to fund the next phase, resolve a maturity or return capital while keeping ownership intact."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="Before you sell,"
      closingEm="test whether the capital stack can do the job."
      closingDescription="Start with a confidential review of your loan documents, business plan and objectives. We will compare a sale with a recapitalisation so you can see which creates more value for you."
      primaryLabel="Request a Confidential Review"
      primaryHref="/usa/contact"
      secondaryLabel="Explore Capital Advisory"
      secondaryHref="/usa/capital/recapitalization"
      jsonLd={jsonLd}
      midCtaAfter={2}
      midCtaTitle="A maturity is a deadline,"
      midCtaEm="not a decision. Start early."
      midCtaLabel="Review Your Capital Stack"
      midCtaHref="/usa/contact"
    />
  );
}
