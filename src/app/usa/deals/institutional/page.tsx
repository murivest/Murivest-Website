import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
} from '../../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/deals/institutional';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Institutional Commercial Real Estate Deals | Murivest USA';
const DESCRIPTION =
  'Institutional-grade US commercial real estate mandates — larger single assets, portfolios and recapitalisations prepared for committee-level underwriting and shared with qualified institutional and family-office investors.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'institutional commercial real estate deals',
    'institutional property opportunities USA',
    'large commercial real estate transactions',
    'portfolio investment opportunities',
    'committee-ready underwriting',
    'family office institutional real estate',
    'core plus value add deals',
    'Murivest institutional deals',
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
  { name: 'Deals', path: '/usa/deals' },
  { name: 'Institutional', path: PATH },
];

const STATS = [
  { value: 'Institutional Scale', label: 'Assets and portfolios' },
  { value: 'Committee-Ready', label: 'Prepared for IC review' },
  { value: 'NDA-Gated', label: 'Materials on qualification' },
  { value: 'KYC/AML', label: 'Verified counterparties' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'scale',
    eyebrow: 'Scale & Governance',
    title: 'Institutional is a standard,',
    titleEm: 'not just a size.',
    variant: 'editorial',
    paragraphs: [
      'A deal becomes institutional when its documentation, governance and reporting can survive an investment committee. Size matters — institutional mandates typically start at meaningful equity commitments — but readiness matters more. A large asset with messy ownership, incomplete leases or unresolved environmental issues is not institutional; it is a large problem.',
      'Murivest prepares institutional mandates to a consistent standard: reconciled financials, a clear tenancy and rollover profile, third-party reports available or commissioned, a documented capital plan and a candid risk register. Where an owner is not ready, we say so and help them get there before approaching institutional capital.',
      'On the buy side, we work with institutional investors, family offices, fund managers and private capital groups whose criteria are written and whose decision process is disciplined. We match mandates to those criteria and run a process that respects their committee timetable.',
    ],
    atAGlance:
      'Institutional deals on the Murivest desk include larger single assets, multi-property portfolios, programmatic joint ventures and recapitalisations. All are subject to NDA, KYC/AML verification and written scope. Murivest is an advisory and sourcing firm and does not offer or sell securities or provide investment advice.',
  },
  {
    id: 'profiles',
    eyebrow: 'Institutional Profiles',
    title: 'Four profiles,',
    titleEm: 'four underwriting lenses.',
    intro:
      'Each institutional strategy underwrites a different source of return. A mandate is only institutional in the eyes of the investor whose criteria it meets.',
    variant: 'cards',
    cards: [
      {
        tag: 'Core',
        title: 'Stabilised Core & Core-Plus',
        desc: 'High-quality, well-located assets with durable income, strong tenancy and limited capital need. Buyers price for spread, duration and liquidity, often with long-dated agency or fixed-rate debt.',
      },
      {
        tag: 'Value-Add',
        title: 'Value-Add & Transitional',
        desc: 'Assets with a clear operational or capital plan — lease-up, renovation, re-tenanting or management turnaround. Underwritten for entry yield plus execution upside, with explicit downside cases.',
      },
      {
        tag: 'Portfolio',
        title: 'Portfolios & Programmatic JVs',
        desc: 'Multi-asset packages or repeatable joint ventures with a sponsor. Require portfolio-level diligence, a coherent capital plan and governance that works across several properties.',
      },
      {
        tag: 'Capital',
        title: 'Recapitalisations & Structured Capital',
        desc: 'Preferred equity, mezzanine and JV capital for owners who need liquidity or funding without a full sale. Priced for risk, structure, coverage and exit visibility.',
      },
    ],
  },
  {
    id: 'underwriting',
    eyebrow: 'Underwriting Standards',
    title: 'What an investment committee',
    titleEm: 'will require.',
    intro:
      'The gap between a private buyer and an institutional committee is mainly evidence. We prepare mandates so that the evidence is available before questions are asked.',
    variant: 'table',
    table: {
      caption: 'Exhibit A · Institutional Underwriting Checklist',
      sideNote: 'Indicative · tailored to strategy and asset',
      columns: ['Workstream', 'Committee question', 'Evidence prepared'],
      rows: [
        ['Financial audit', 'Are the trailing financials reliable?', 'Reconciled statements, rent roll tie-out and audit or review trail'],
        ['Tenancy & rollover', 'What expires, when, and at what rent?', 'Tenancy schedule with options, mark-to-market analysis and pipeline'],
        ['Capital plan', 'How much capex is needed and when?', 'Physical condition assessment, five-year capex budget and contingency'],
        ['Environmental & title', 'Are there contingent liabilities?', 'Phase I, remediation status, title policy, survey and zoning report'],
        ['Financing', 'Can the capital structure be executed?', 'Lender indications, debt terms and sensitivity to rates and proceeds'],
        ['Market', 'Does the submarket support the thesis?', 'Independent market study, comparable transactions and supply pipeline'],
        ['Sponsor & governance', 'Who is accountable and how?', 'Ownership chart, authority, reporting, compliance and decision rights'],
        ['Downside', 'What happens if the plan slips?', 'Stress case, liquidity reserve and a documented fallback plan'],
      ],
      note: 'Illustrative only. Institutional diligence requirements vary by investor, strategy, lender and jurisdiction. Murivest coordinates preparation with the owner and its licensed consultants and does not provide audit, legal, tax or valuation advice.',
    },
  },
  {
    id: 'access',
    eyebrow: 'Access Requirements',
    title: 'How institutional investors',
    titleEm: 'engage the desk.',
    variant: 'kv',
    rows: [
      {
        k: 'Written acquisition mandate',
        v: 'We ask for the investor’s documented criteria: target strategies, geographies, asset types, ticket sizes, leverage, hold period and return thresholds. This allows us to present only relevant opportunities.',
      },
      {
        k: 'Confidentiality agreement',
        v: 'A mutual NDA is executed before any asset-level information is shared. For larger processes we may use a platform-level NDA and a separate access agreement for the data room.',
      },
      {
        k: 'KYC/AML and authority',
        v: 'We verify the entity, beneficial owners, authorised signatories and source of funds, and confirm investment authority before introductions are made.',
      },
      {
        k: 'Proof of capacity',
        v: 'For targeted processes, owners may ask for evidence of available equity or financing capacity — a fund commitment letter, a bank or family-office reference, or a letter from counsel.',
      },
      {
        k: 'Process discipline',
        v: 'Institutional investors are expected to follow the process timetable, submit offers in the required form and provide the diligence information their own committees require without shifting the burden to the seller.',
      },
    ],
  },
  {
    id: 'process',
    eyebrow: 'The Process',
    title: 'Built for committee calendars.',
    intro:
      'Institutional processes fail when committee dates and seller timetables do not align. We plan backwards from the committee to avoid surprises.',
    variant: 'steps',
    steps: [
      {
        step: '01',
        title: 'Mandate Briefing',
        desc: 'We review the investor’s criteria and current allocation priorities, and agree the types of mandates worth presenting.',
      },
      {
        step: '02',
        title: 'Qualification & NDA',
        desc: 'NDA, KYC/AML verification and confirmation of authority and capacity. We agree a channel and cadence for sharing institutional opportunities.',
      },
      {
        step: '03',
        title: 'Curated Introduction',
        desc: 'Relevant mandates are presented with an executive summary and a clear process timetable. We arrange a meeting with the deal lead and, where appropriate, the sponsor.',
      },
      {
        step: '04',
        title: 'Data Room & Committee Papers',
        desc: 'We coordinate access to the data room, management meetings, third-party reports and Q&A so the investor can prepare its investment committee submission.',
      },
      {
        step: '05',
        title: 'Offer, Diligence & Closing',
        desc: 'We manage the offer process with the owner, coordinate confirmatory diligence and support the path to purchase agreement and closing alongside counsel.',
      },
    ],
  },
  {
    id: 'conduct',
    eyebrow: 'Conduct',
    title: 'Institutional processes',
    titleEm: 'run on discipline.',
    variant: 'dark',
    paragraphs: [
      'Institutional capital expects candour, consistency and timely answers. It also expects an adviser to say when a deal is not committee-ready rather than push it into a process that will fail at the final gate. We hold both sides of the table to that standard.',
      'We do not provide investment advice, fairness opinions or valuation opinions. Our role is to prepare mandates honestly, present them accurately and run a process that gives owners and investors the information and time to make their own decisions.',
    ],
    cards: [
      {
        title: 'No Securities Activity',
        desc: 'Murivest does not offer or sell securities. Any fund interest or securities offering is made only by licensed and registered parties.',
      },
      {
        title: 'No Guaranteed Allocation',
        desc: 'Qualification does not guarantee access to any mandate or allocation in any transaction. Owner approval applies to every introduction.',
      },
      {
        title: 'No Return Guarantee',
        desc: 'Any financial projections in mandate materials are estimates based on stated assumptions. Capital is at risk and no return is promised.',
      },
    ],
    quote:
      'An investment committee does not reward optimism. It rewards evidence.',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What counts as an institutional commercial real estate deal?',
    answer:
      'Institutional deals are larger or more complex mandates — single assets, portfolios, programmatic JVs and recapitalisations — that meet institutional underwriting, documentation and governance standards. Size alone does not make a deal institutional; readiness and clean structure matter equally.',
  },
  {
    question: 'How do I access institutional deal flow from Murivest?',
    answer:
      'Provide a written acquisition mandate and complete a confidential briefing, mutual NDA and KYC/AML verification. We then present only mandates that match your criteria, with an executive summary and process timetable, subject to owner approval.',
  },
  {
    question: 'What size of equity commitment do institutional mandates typically require?',
    answer:
      'It varies by asset and structure, but institutional mandates generally involve equity commitments from several million dollars upward, with larger portfolios requiring significantly more. The exact minimum depends on the individual opportunity and any co-investment arrangements.',
  },
  {
    question: 'Do you work with family offices as well as funds?',
    answer:
      'Yes. Family offices with clear criteria and disciplined decision processes are active participants in institutional mandates. We tailor the process and reporting cadence to fit the investor’s governance and committee structure.',
  },
  {
    question: 'What due diligence materials are typically available?',
    answer:
      'Prepared mandates usually include reconciled operating statements, rent rolls, leases, title, survey, environmental and zoning reports, a capital plan and a risk register. Additional or confirmatory reports may be commissioned during diligence at the buyer’s cost.',
  },
  {
    question: 'Can Murivest introduce a capital partner for a recapitalisation?',
    answer:
      'Yes. We work with owners seeking preferred equity, mezzanine or JV capital and can introduce them to institutional and private capital providers whose criteria fit. Any securities offering must be conducted by appropriately licensed and registered parties.',
  },
  {
    question: 'Does Murivest provide investment advice to institutional investors?',
    answer:
      'No. Murivest is a commercial real estate advisory and sourcing firm. We do not provide investment, legal, tax or accounting advice and do not make recommendations to buy or sell any asset or security. Investors make their own decisions with their own advisers.',
  },
  {
    question: 'How are institutional mandates priced and compensated?',
    answer:
      'Fees are agreed in writing with the party that retains us — the owner on a sell-side mandate, or the investor on a buy-side sourcing mandate. Any third-party or issuer compensation is disclosed. We do not accept undisclosed fees.',
  },
];

const RELATED = [
  { label: 'Deal Desk', href: '/usa/deals' },
  { label: 'Featured Deals', href: '/usa/deals/featured' },
  { label: 'Off-Market Deals', href: '/usa/deals/off-market' },
  { label: 'Private Deals', href: '/usa/deals/private' },
  { label: 'Capital Practice', href: '/usa/capital' },
];

const NOTICE =
  'This page is general information and is not an offer to sell or a solicitation to buy any security or real estate interest, nor investment, legal or tax advice. Murivest does not offer or sell securities. Institutional opportunities are shared privately with qualified investors subject to NDA, KYC/AML verification, written scope and owner approval. Investment involves significant risk, including possible loss of capital, and no availability, return or outcome is guaranteed.';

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

export default function InstitutionalDealsPage() {
  return (
    <EditorialPage
      eyebrow="Deal Desk · Institutional"
      title="Institutional is a standard,"
      titleEm="not just a size."
      description="Murivest prepares and presents institutional-grade US commercial real estate mandates — larger single assets, portfolios and recapitalisations — for investors whose committees require reconciled numbers, complete diligence and governance they can rely on."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="Your committee asks for evidence."
      closingEm="We make sure it is ready."
      closingDescription="Share your institutional acquisition mandate in confidence. We will match it against current and forthcoming mandates and explain the qualification and access process."
      primaryLabel="Request an Institutional Briefing"
      primaryHref="/usa/contact"
      secondaryLabel="Submit an Institutional Asset"
      secondaryHref="/usa/submit-a-deal"
      jsonLd={jsonLd}
      midCtaAfter={2}
      midCtaTitle="Committees do not buy stories."
      midCtaEm="They buy prepared evidence."
      midCtaLabel="Arrange a Briefing"
      midCtaHref="/usa/contact"
    />
  );
}
