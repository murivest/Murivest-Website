import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
} from '../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/investment-sales';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Investment Sales Advisory — US Commercial Real Estate | Murivest';
const DESCRIPTION =
  'Murivest’s US investment sales advisory practice: mandate-based sell-side and buy-side execution for commercial real estate across multifamily, industrial, retail, office, self-storage, net lease and land.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'investment sales advisory USA',
    'commercial real estate investment sales',
    'sell-side advisory real estate',
    'buy-side commercial real estate',
    'commercial property disposition',
    'institutional investment sales',
    'CRE capital markets advisory',
    'Murivest investment sales',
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
  { name: 'Investment Sales', path: PATH },
];

const STATS = [
  { value: 'Sell & Buy Side', label: 'One standard of execution' },
  { value: '7 Asset Classes', label: 'Equity and debt-led transactions' },
  { value: 'Written Scope', label: 'Roles, fees and process agreed' },
  { value: 'KYC/AML', label: 'Every counterparty verified' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'practice',
    eyebrow: 'The Practice',
    title: 'Investment sales is',
    titleEm: 'capital markets in motion.',
    variant: 'editorial',
    paragraphs: [
      'Investment sales sits where real estate meets capital markets. The asset is fixed; the price is not. It moves with interest rates, lender appetite, tenant demand, supply pipelines and the mood of the buyers who happen to be active that quarter. Successful execution is not a matter of finding the highest bidder in any market — it is the discipline of positioning an asset credibly and running a process that attracts the right buyers on the right terms.',
      'Murivest’s US investment sales practice provides mandate-based sell-side and buy-side execution for owners, sponsors, investors and family offices. We work on single assets, portfolios, recapitalisations and joint-venture equity, and we coordinate the transaction with the client’s counsel, lenders, tax advisers and qualified intermediary where relevant.',
      'We are an advisory and sourcing firm. We do not act as a licensed US real estate broker in our own right; where brokerage services are required by state law, we coordinate with appropriately licensed professionals and keep our role and compensation transparent.',
    ],
    atAGlance:
      'The practice covers disposition advisory, single-asset investment sales, portfolio sales, buy-side acquisition mandates, recapitalisation and joint-venture capital. Engagements are fee-based under a written mandate, subject to KYC/AML verification and confidentiality, and coordinated with licensed US professionals. No price, timing or outcome is guaranteed.',
  },
  {
    id: 'mandates',
    eyebrow: 'Mandate Types',
    title: 'Four mandates,',
    titleEm: 'one sell-side discipline.',
    intro:
      'Whether buying, selling, recapitalising or raising partner capital, the work begins with the evidence and the objective.',
    variant: 'cards',
    cards: [
      {
        tag: 'Sell-side',
        title: 'Single-Asset Sales',
        desc: 'Positioning and executing the sale of one asset — pricing, buyer targeting, confidential marketing, diligence coordination and negotiation through closing.',
      },
      {
        tag: 'Sell-side',
        title: 'Portfolio Sales',
        desc: 'Whole, split or sequenced portfolio exits for owners with multiple assets, balancing aggregation value, buyer depth, timing certainty and tax sequencing.',
      },
      {
        tag: 'Buy-side',
        title: 'Acquisition Mandates',
        desc: 'A written acquisition brief turned into a targeted search across on-market and off-market opportunities, with screening, underwriting summaries and owner introductions.',
      },
      {
        tag: 'Capital',
        title: 'Recapitalisation & JV',
        desc: 'Preferred equity, mezzanine and joint-venture capital advisory for owners and developers seeking to fund a plan, resolve a maturity or retain an asset.',
      },
      {
        tag: 'Advisory',
        title: 'Disposition Strategy',
        desc: 'Hold-versus-sell analysis, pricing and timing advice, and process design before an owner commits to a sale — including readiness reviews.',
      },
      {
        tag: 'Tax',
        title: '1031 Coordination',
        desc: 'Replacement property sourcing and deadline governance for exchangers acquiring US multifamily apartments, alongside their qualified intermediary and tax counsel.',
      },
    ],
  },
  {
    id: 'coverage',
    eyebrow: 'Asset Class Coverage',
    title: 'Where we underwrite',
    titleEm: 'and where we do not.',
    intro:
      'We focus on asset classes where we can offer credible underwriting and buyer relationships. Everything else we refer out honestly.',
    variant: 'table',
    table: {
      caption: 'Exhibit A · Asset Class Coverage',
      sideNote: 'Indicative · depth varies by market cycle',
      columns: ['Asset class', 'Typical buyer universe', 'Key value drivers', 'What we underwrite'],
      rows: [
        ['Multifamily', 'Private capital, funds, REITs, 1031 buyers', 'Unit rents, occupancy, expense ratio, supply pipeline', 'Trailing and pro forma NOI, value-add scope, debt options'],
        ['Industrial', 'Institutional funds, REITs, private operators', 'Clear height, lease term, rent mark-to-market, location', 'Tenancy, rent roll, capex, rent comparables'],
        ['Retail', 'Private income investors, funds, family offices', 'Anchor tenancy, WALT, sales, co-tenancy risk', 'Lease structure, sales reporting, rollover, redevelopment upside'],
        ['Office', 'Regional operators, funds, owner-users', 'Lease quality, occupancy cost, capex, WALT', 'Rollover, TI/LC cost, building condition, submarket absorption'],
        ['Self-storage', 'Specialist operators, private capital, funds', 'Occupancy, street rates, expense efficiency, unit mix', 'Revenue management, stabilisation, expansion potential'],
        ['Net lease', '1031 buyers, income funds, insurers, family offices', 'Tenant credit, lease term, rent bumps, real estate quality', 'Lease covenant, escalation, tenant financials, residual value'],
        ['Land & development', 'Developers, land bankers, long-term holders', 'Entitlement status, yield on land, access, utilities', 'Zoning pathway, residual value, carrying cost, title'],
      ],
      note: 'Illustrative only. Coverage varies by market and transaction size, and we may decline mandates outside our competence or capacity. Murivest does not provide valuation, engineering, environmental, legal or tax advice.',
    },
  },
  {
    id: 'process',
    eyebrow: 'The Process',
    title: 'How an investment sales',
    titleEm: 'mandate runs.',
    intro:
      'Every mandate follows a stage-gated process with a written decision point before the next commitment of time or money.',
    variant: 'steps',
    steps: [
      {
        step: '01',
        title: 'Confidential Briefing',
        desc: 'We establish the asset or requirement, the owner or investor objective, timing, debt, basis and any constraints, and consider whether the mandate is a good fit.',
      },
      {
        step: '02',
        title: 'Scope & Verification',
        desc: 'A written mandate sets deliverables, fees, exclusions and confidentiality. KYC/AML verification is completed and any licensed-broker or adviser roles are confirmed.',
      },
      {
        step: '03',
        title: 'Preparation & Positioning',
        desc: 'We review underwriting, establish a defensible value range, prepare the teaser, executive summary and data room, and agree the buyer or seller approach list.',
      },
      {
        step: '04',
        title: 'Confidential Outreach',
        desc: 'Counterparties are approached individually under NDA after KYC/AML screening. We manage enquiries, tours, Q&A and indications of interest.',
      },
      {
        step: '05',
        title: 'Offer Selection & Negotiation',
        desc: 'Offers are compared on price, certainty, diligence posture and closeability. We advise the client on negotiation and support counsel on the purchase agreement.',
      },
      {
        step: '06',
        title: 'Diligence & Closing',
        desc: 'We coordinate diligence to timetable, track conditions and lender requirements, and remain with the client through closing and handover.',
      },
    ],
  },
  {
    id: 'governance',
    eyebrow: 'Governance & Compliance',
    title: 'The standards behind',
    titleEm: 'every mandate.',
    variant: 'kv',
    rows: [
      {
        k: 'Written mandate and fees',
        v: 'Retainers, success fees, expense treatment and any co-brokerage are documented in the mandate letter before any outreach. No verbal side arrangements and no undisclosed compensation.',
      },
      {
        k: 'Role clarity',
        v: 'Murivest’s advisory role, any licensed broker’s role and the client’s counsel, tax adviser and lender responsibilities are recorded so every party knows who does what.',
      },
      {
        k: 'KYC/AML in both directions',
        v: 'We verify clients, counterparties and beneficial owners before sharing confidential information, and we expect the same standard from those we engage with.',
      },
      {
        k: 'Conflicts disclosed',
        v: 'Any relationship with a buyer, seller, lender or capital source that could affect independence is disclosed in writing. We decline mandates where a conflict cannot be managed.',
      },
      {
        k: 'No securities activity',
        v: 'Murivest does not offer or sell securities, operate a pooled vehicle or act as a broker-dealer. Any securities offering is made only by appropriately licensed and registered parties.',
      },
      {
        k: 'No return or price guarantees',
        v: 'We commit to process and preparation, not outcomes. Prices, timing, financing and returns depend on market conditions and third-party decisions.',
      },
    ],
  },
  {
    id: 'boundaries',
    eyebrow: 'Boundaries',
    title: 'What an adviser',
    titleEm: 'should not pretend to be.',
    variant: 'dark',
    paragraphs: [
      'Investment sales attracts a great deal of confident forecasting. We prefer to be precise about what we know and what we do not. We do not know where interest rates will be in eighteen months, how a particular lender will credit a particular rent roll, or what a buyer will pay at an auction we have not yet run.',
      'What we do know is how to prepare an asset, how to reach the right buyers, how to run a process that maintains tension without burning goodwill, and how to tell a client when the market is not supporting the number they have in mind.',
    ],
    cards: [
      {
        title: 'Not a Brokerage',
        desc: 'We coordinate with licensed US brokers where required. We do not hold ourselves out as a licensed broker.',
      },
      {
        title: 'Not a Valuation',
        desc: 'Any pricing view is an advisory opinion based on market evidence, not an appraisal or formal valuation.',
      },
      {
        title: 'Not Investment Advice',
        desc: 'We do not recommend that any investor buy or sell any asset or security. Clients decide with their own advisers.',
      },
    ],
    quote:
      'A credible price is not the one everyone wants. It is the one the evidence will defend.',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What is investment sales in commercial real estate?',
    answer:
      'Investment sales is the discipline of selling and acquiring income-producing or development commercial real estate, and of raising capital secured by or invested in it. It combines brokerage, underwriting, capital-markets knowledge and process management to move assets between owners and investors.',
  },
  {
    question: 'Does Murivest act as a licensed real estate broker?',
    answer:
      'Murivest provides mandate-based advisory and sourcing and does not hold itself out as a licensed US real estate broker. Where state law requires a licensed broker to market or negotiate a transaction, we coordinate with one and disclose roles and compensation. We can also work alongside the client’s existing broker where appropriate.',
  },
  {
    question: 'What asset classes does Murivest cover?',
    answer:
      'Multifamily, industrial, retail, office, self-storage, net lease and land or development sites, with a particular depth in US multifamily. We decline mandates outside our competence or where we lack credible buyer or capital relationships.',
  },
  {
    question: 'What is the difference between sell-side and buy-side advisory?',
    answer:
      'On a sell-side mandate, we represent the owner in preparing and marketing an asset or portfolio, targeting buyers and negotiating a sale. On a buy-side mandate, we represent the investor, translating acquisition criteria into a targeted search and helping screen, underwrite and approach opportunities. Each side involves different conflicts and diligence.',
  },
  {
    question: 'How is a transaction priced?',
    answer:
      'Through a combination of comparable transactions, replacement cost, discounted cash flow, capitalisation rates and, where relevant, a development residual analysis. Buyer pricing depends on financing costs, return targets, lease quality and perceived risk. Murivest does not provide formal appraisals or valuation opinions.',
  },
  {
    question: 'How long does an investment sales process take?',
    answer:
      'A prepared single asset might run from mandate to closing in three to five months; portfolios and complex recapitalisations can take longer. Timelines depend on documentation, buyer financing, market conditions and negotiation, and are never guaranteed.',
  },
  {
    question: 'How is Murivest compensated?',
    answer:
      'Through a written fee agreement with the party that retains us — typically a retainer plus a success fee. Any licensed-broker commission, co-brokerage or third-party compensation is disclosed to the client and, where relevant, to counterparties, before launch.',
  },
  {
    question: 'Does Murivest offer securities or manage money?',
    answer:
      'No. Murivest does not offer or sell securities, manage discretionary capital or provide investment advice. Where a transaction involves securities, such as a fund interest or fractional structure, it is offered only by appropriately licensed and registered parties.',
  },
];

const RELATED = [
  { label: 'Sell Hub', href: '/usa/sell' },
  { label: 'Brokerage & Investment Sales', href: '/usa/brokerage/investment-sales' },
  { label: 'Disposition Advisory', href: '/usa/sell/disposition' },
  { label: 'Portfolio Sales', href: '/usa/sell/portfolio-sales' },
  { label: 'Deal Desk', href: '/usa/deals' },
];

const NOTICE =
  'This page is general information and is not tax, legal, accounting, valuation or investment advice. Murivest provides mandate-based commercial real estate advisory and sourcing, working alongside the client’s own advisers and licensed US professionals. Murivest does not offer or sell securities. Transactions are subject to written scope, KYC/AML verification, confidentiality and market conditions, and no price, timing, financing or outcome is guaranteed.';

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

export default function InvestmentSalesPage() {
  return (
    <EditorialPage
      eyebrow="Investment Sales"
      title="Investment sales is"
      titleEm="capital markets in motion."
      description="Murivest’s US investment sales practice advises owners and investors on the sale, acquisition and recapitalisation of commercial real estate — positioning each asset credibly, reaching the right capital and running a confidential process from mandate to closing."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="Price is what the evidence defends."
      closingEm="Process is what gets you there."
      closingDescription="Begin with a confidential briefing on your asset or acquisition requirement. We will outline the realistic range of outcomes and the process required to reach them."
      primaryLabel="Request an Investment Sales Briefing"
      primaryHref="/usa/contact"
      secondaryLabel="Submit an Opportunity"
      secondaryHref="/usa/submit-a-deal"
      jsonLd={jsonLd}
      midCtaAfter={2}
      midCtaTitle="The right buyer is rarely"
      midCtaEm="the one who sees it last."
      midCtaLabel="Discuss Your Transaction"
      midCtaHref="/usa/contact"
    />
  );
}
