import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
  type EditorialStat,
} from '../../components/EditorialPage';

const BASE = 'https://murivest.com';
const PATH = '/usa/investors/private-equity';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Private Equity Real Estate | US Sourcing & Execution | Murivest';
const DESCRIPTION =
  'Mandate-based sourcing, underwriting and execution support for US private equity real estate funds and programme vehicles: value-add, core-plus, opportunistic and distressed situations across six sectors.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'private equity real estate advisory',
    'private equity real estate sourcing',
    'value-add real estate fund',
    'opportunistic real estate investing',
    'core-plus real estate strategy',
    'off-market real estate sourcing',
    'distressed commercial real estate',
    'real estate underwriting support',
    'programmatic real estate joint venture',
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

const CRUMBS = [
  { name: 'Home', path: '/' },
  { name: 'United States', path: '/usa' },
  { name: 'Investors', path: '/usa/investors' },
  { name: 'Private Equity', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: '4 Strategies', label: 'Core-plus, value-add, opportunistic, distressed' },
  { value: '6 Sectors', label: 'Sector coverage with dedicated underwriting' },
  { value: 'Off-Market', label: 'Proprietary and relationship-led origination' },
  { value: 'Mandate-only', label: 'Scoped around the fund’s written criteria' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'overview',
    eyebrow: 'Capacity for the Investment Team',
    title: 'An extension of the deal team,',
    titleEm: 'not a competitor to it.',
    paragraphs: [
      'Private equity real estate funds are judged by the quality of what they buy, the discipline of what they decline and the speed at which they can move when an off-market situation appears. Most fund teams are strong on underwriting and asset management but stretched on origination and execution bandwidth. Murivest is built to fill that gap: a mandate-based sourcing and execution partner that works to the fund’s written criteria, under its investment committee’s authority, with no proprietary inventory to place and no competing capital.',
      'We support funds across the strategy spectrum — core-plus, value-add, opportunistic and distressed — and across six sectors: multifamily, industrial, logistics, office, retail and data centres. Engagements range from single-asset and portfolio sourcing to programme-level origination, where we work as an outsourced acquisition team against an agreed annual plan, and to disposition support when a fund is exiting an asset or winding down a vehicle.',
      'We are clear about our role. We are not a fund, a placement agent, a broker-dealer or a lender. We do not raise capital or sell securities. Where a transaction requires licensed brokerage, financing or legal and tax advice, we coordinate with the fund’s appointed US professionals and its lenders. Our work is advisory and sourcing, documented under written scope, with KYC/AML verification and confidentiality before any asset-level information is exchanged.',
    ],
    atAGlance:
      'A mandate-based origination, underwriting and execution partner for US private equity real estate funds. We source off-market and brokered situations, screen them against the fund’s written criteria, support underwriting with market and tenant evidence, and coordinate diligence, financing and closing through the investment committee’s decision gates.',
  },
  {
    id: 'strategies',
    variant: 'cards',
    eyebrow: 'Strategy Alignment',
    title: 'Whatever the strategy,',
    titleEm: 'the same rigour.',
    intro:
      'Each strategy family carries a different return requirement, hold period and risk appetite. We scope the mandate around the one the fund is actually running, not a generic market view.',
    cards: [
      {
        tag: 'Core-plus',
        title: 'Income with a modest edge',
        desc: 'Well-located, substantially stabilised assets in primary and strong secondary markets with modest value-add potential — for funds seeking durable income with limited volatility.',
      },
      {
        tag: 'Value-add',
        title: 'Operational and capital improvement',
        desc: 'Multifamily renovation, office repositioning, retail redevelopment and industrial conversion where a defined capex and leasing plan can re-rate income.',
      },
      {
        tag: 'Opportunistic',
        title: 'Development and significant repositioning',
        desc: 'Ground-up development, large-scale repositioning and recapitalisation situations requiring significant capital, deep diligence and an explicit exit path.',
      },
      {
        tag: 'Distressed',
        title: 'Special situations and debt',
        desc: 'Loan purchase, rescue capital, preferred equity and recapitalisation opportunities where the basis or the capital structure is the source of the return.',
      },
      {
        tag: 'Programmatic',
        title: 'Programme and JV origination',
        desc: 'An agreed annual acquisition plan with a fund or sponsor, including joint-venture sourcing with local operators where the fund wants partner-led execution.',
      },
      {
        tag: 'Exit',
        title: 'Disposition and wind-down support',
        desc: 'Pricing strategy, buyer identification, confidential marketing coordination and process management for assets or portfolios approaching the end of the hold period.',
      },
    ],
  },
  {
    id: 'execution',
    variant: 'steps',
    eyebrow: 'How We Work With a Fund',
    title: 'From mandate letter',
    titleEm: 'to investment committee.',
    intro:
      'The process is designed to slot into an existing investment committee cycle rather than create a parallel one. Decision gates and reporting are set out in the mandate letter.',
    steps: [
      {
        step: '01',
        title: 'Criteria and mandate',
        desc: 'We document the fund’s strategy, sectors, markets, ticket sizes, return hurdles, leverage, hold period and exclusions. Scope, fees and reporting are agreed in writing, and KYC/AML verification is completed.',
      },
      {
        step: '02',
        title: 'Origination',
        desc: 'We work our principal, broker and sponsor relationships against the brief, sourcing off-market and brokered situations and logging every opportunity reviewed with the reason it fits or fails.',
      },
      {
        step: '03',
        title: 'Screening and underwriting support',
        desc: 'Shortlisted opportunities are tested in detail — rent and occupancy evidence, tenant credit, capex, debt and exit — and presented with a recommendation or rejection and a downside case.',
      },
      {
        step: '04',
        title: 'Execution through closing',
        desc: 'We coordinate diligence, financing, counsel, counterparties and brokers through LOI, contract and closing, tracking deadlines and open items for the fund’s deal team.',
      },
    ],
  },
  {
    id: 'underwriting',
    variant: 'table',
    eyebrow: 'Underwriting Emphasis',
    title: 'What we test',
    titleEm: 'at each strategy.',
    intro:
      'The same gates apply to every opportunity, but the weight shifts with the strategy. The table shows where we spend the most analytical effort.',
    table: {
      caption: 'Exhibit A · Underwriting emphasis by strategy',
      sideNote: 'General guide only — each brief is calibrated separately',
      columns: ['Strategy', 'Primary test', 'Return engine', 'Principal risk to stress'],
      rows: [
        ['Core-plus', 'Basis versus replacement cost and comparable trades', 'Income plus modest reversion', 'Exit yield and refinancing window'],
        ['Value-add', 'Capex plan credibility and rent-to-market gap', 'Operational and capital re-rating', 'Execution cost and lease-up timing'],
        ['Opportunistic', 'Feasibility and entitlement path', 'Development margin or deep repositioning', 'Construction cost, absorption, entitlement'],
        ['Distressed', 'Capital structure and legal title', 'Basis discount or rescue economics', 'Workout timeline, litigation, governance'],
        ['Programmatic', 'Partner track record and alignment', 'Repeatable sourcing at scale', 'Concentration, adverse selection, governance'],
        ['Disposition', 'Buyer pool depth and pricing evidence', 'Competitive process and certainty', 'Timing and bid realism'],
      ],
      note:
        'The table is a general description of underwriting emphasis, not a promise of return or an investment recommendation. Projections are estimates based on stated assumptions; actual outcomes depend on asset selection, execution and market conditions.',
    },
  },
  {
    id: 'programme',
    variant: 'kv',
    eyebrow: 'Programme Mandates',
    title: 'For funds that want',
    titleEm: 'a standing acquisition function.',
    intro:
      'Where a fund has a defined annual deployment target, a programme mandate gives it a dedicated origination and execution function without adding permanent headcount.',
    rows: [
      {
        k: 'Annual acquisition plan',
        v: 'Sectors, markets, deal sizes, minimum yields and return hurdles agreed for the year, with a quarterly review against the plan rather than a drift into whatever the market offers.',
      },
      {
        k: 'Pipeline reporting',
        v: 'A live pipeline showing every opportunity reviewed, its stage, the reason for rejection where relevant and the next decision gate — so the investment committee sees the whole funnel, not only the winners.',
      },
      {
        k: 'Off-market origination',
        v: 'Direct outreach to owners, sponsors, developers and brokers against the brief, with confidentiality preserved until a fund expresses interest.',
      },
      {
        k: 'Broker and sponsor coverage',
        v: 'Structured coverage of licensed US investment sales teams and operating partners, with source and fee disclosures made at the point of introduction.',
      },
      {
        k: 'Execution support',
        v: 'Deal-team extension through diligence, financing coordination, contract negotiation support and closing. Binding legal and financial commitments remain with the fund and its counsel.',
      },
      {
        k: 'No conflicts on the buy side',
        v: 'We do not represent the seller of an asset we are sourcing for a fund. Where an existing relationship touches a transaction, it is disclosed before work begins.',
      },
    ],
  },
  {
    id: 'governance',
    variant: 'dark',
    eyebrow: 'Governance and Alignment',
    title: 'Scoped to the fund.',
    titleEm: 'Accountable to the committee.',
    intro:
      'Funds need partners whose incentives and boundaries are legible. Our model is deliberately narrow: sourcing, underwriting support and execution coordination, under the fund’s authority.',
    cards: [
      {
        title: 'Written mandate and fees',
        desc: 'Scope, fee basis, exclusivity (if any) and reporting are agreed in writing before work begins. No undisclosed compensation is accepted from counterparties.',
      },
      {
        title: 'Investment committee gates',
        desc: 'The fund’s committee decides at each gate — screening, LOI, diligence spend, contract and closing. We prepare the analysis and record the decision.',
      },
      {
        title: 'No competing capital',
        desc: 'We do not manage a proprietary fund, hold inventory or have capital of our own competing for the assets we source for a fund.',
      },
      {
        title: 'Source disclosure',
        desc: 'For every opportunity we state where it came from, the broker or sponsor involved and our role, so the fund can assess any fee or relationship.',
      },
      {
        title: 'Confidentiality and KYC',
        desc: 'KYC/AML verification and confidentiality terms precede asset-level disclosure. The fund’s identity and criteria are shared only with approved parties.',
      },
      {
        title: 'Advisory boundary',
        desc: 'We do not provide legal, tax, accounting, securities or licensed brokerage services. These remain with the fund’s appointed US professionals.',
      },
    ],
    quote:
      'The best origination function is not the one that brings the most deals. It is the one that brings the few that clear the hurdle, and kills the rest early.',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What does Murivest do for private equity real estate funds?',
    answer:
      'We provide mandate-based origination, underwriting support and execution coordination for US commercial real estate funds and programme vehicles. That includes sourcing off-market and brokered situations against the fund’s written criteria, screening and underwriting analysis, coordination through diligence, financing and closing, and disposition support where required.',
  },
  {
    question: 'Is Murivest a fund or a placement agent?',
    answer:
      'Neither. We do not manage a fund, raise capital, sell securities or act as a broker-dealer. We are a commercial real estate advisory and sourcing firm that acts for a fund under a written mandate. Where a transaction requires licensed brokerage, securities, legal or tax services, we coordinate with the fund’s appointed US professionals.',
  },
  {
    question: 'Do you work on a deal-by-deal or programme basis?',
    answer:
      'Both. Some funds appoint us for a single asset or portfolio search; others give us a programme mandate against an annual acquisition plan with pipeline reporting and quarterly reviews. Programme mandates typically make sense where the fund has a defined deployment target and wants dedicated origination without adding permanent headcount.',
  },
  {
    question: 'Which strategies and sectors do you cover?',
    answer:
      'We support core-plus, value-add, opportunistic and distressed strategies across six sectors: multifamily, industrial, logistics, office, retail and data centres. We will decline a mandate where we lack the capability to underwrite the sector or strategy properly rather than learn on the fund’s capital.',
  },
  {
    question: 'How do you avoid conflicts with a fund’s own team?',
    answer:
      'We act on the buy side only for the assets we source, we hold no proprietary inventory and we manage no competing capital. We do not represent the seller of an asset we are sourcing, and any existing relationship that touches a transaction is disclosed before work begins.',
  },
  {
    question: 'How are your fees structured for a fund?',
    answer:
      'Fees are agreed in writing before work begins, typically a retainer plus a success fee per transaction or a fixed programme fee, depending on scope and expected volume. We do not accept undisclosed fees from sellers, sponsors or lenders, and any third-party fee payable in a transaction is disclosed to the fund.',
  },
  {
    question: 'How quickly can you respond to an off-market opportunity?',
    answer:
      'Once our criteria are agreed and KYC/AML is complete, we send a short opportunity summary — typically within a day or two of receiving it — and a fuller underwriting pack for opportunities the fund wants to pursue. Speed comes from having the brief settled in advance, not from cutting analysis.',
  },
  {
    question: 'How do we begin a programme mandate?',
    answer:
      'Submit a confidential enquiry through our contact page with the fund’s strategy, sectors, markets, ticket sizes and expected deployment for the year. We will arrange a briefing to test the fit and, if it makes sense, propose a written scope with fees, reporting and decision gates before any engagement begins.',
  },
];

const RELATED = [
  { label: 'Investment Strategies', href: '/usa/invest/strategies' },
  { label: 'Investment Criteria', href: '/usa/invest/criteria' },
  { label: 'Investor Mandates', href: '/usa/invest/mandates' },
  { label: 'Investment Opportunities', href: '/usa/invest/opportunities' },
  { label: 'All Investor Profiles', href: '/usa/investors' },
  { label: 'Capital Advisory', href: '/usa/capital' },
];

const NOTICE =
  'This page is general information about Murivest’s advisory work with private equity real estate funds. It is not tax, legal, accounting, investment or securities advice, is not an offer to sell or a solicitation to buy any security, and nothing here promises a return or an investment outcome. Murivest provides advisory and sourcing services on a mandate-only basis under written scope, subject to KYC/AML verification and confidentiality, alongside the fund’s own licensed US professionals.';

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
      about: { '@id': `${BASE}/#organization` },
      breadcrumb: { '@id': `${URL}#breadcrumb` },
      mainEntity: { '@id': `${URL}#faq` },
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
    {
      '@type': 'FAQPage',
      '@id': `${URL}#faq`,
      mainEntity: FAQS.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
  ],
};

export default function PrivateEquityPage() {
  return (
    <EditorialPage
      eyebrow="Private Equity"
      title="Origination capacity,"
      titleEm="without the competing book."
      description="Mandate-based sourcing, underwriting support and execution coordination for US private equity real estate funds — core-plus, value-add, opportunistic and distressed situations across six sectors."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="Direct answers to the questions fund teams and their advisers ask before appointing Murivest."
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      jsonLd={jsonLd}
      midCtaAfter={2}
      midCtaTitle="A programme mandate starts with a written brief."
      midCtaEm="Bring us the deployment target."
      midCtaLabel="Request a Confidential Briefing"
      midCtaHref="/usa/contact"
      primaryLabel="Request a Mandate"
      primaryHref="/usa/contact"
      secondaryLabel="Explore Investment Criteria"
      secondaryHref="/usa/invest/criteria"
      closingTitle="Bring the brief."
      closingEm="We will bring the pipeline."
      closingDescription="Begin with a confidential briefing. We will map your strategy, criteria and decision gates, then propose a short written scope covering origination, underwriting support and execution."
    />
  );
}
