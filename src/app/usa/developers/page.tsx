import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
} from '../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/developers';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Developer Advisory — Sites, Land & Joint Ventures | Murivest USA';
const DESCRIPTION =
  'Mandate-based advisory for US real estate developers: development site sourcing, entitled land acquisition, joint-venture structuring and capital introductions — prepared to institutional diligence standards.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'real estate developer advisory USA',
    'development site sourcing',
    'land acquisition developer',
    'joint venture structuring real estate',
    'developer capital introduction',
    'entitled land USA',
    'commercial development advisory',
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
  { name: 'Developers', path: PATH },
];

const STATS = [
  { value: '3', label: 'Core developer workstreams' },
  { value: 'Pre-Development', label: 'Site screening to entitlements' },
  { value: 'JV & Equity', label: 'Structures aligned to risk' },
  { value: 'KYC/AML', label: 'Every sponsor and source' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'mandate',
    eyebrow: 'The Developer Mandate',
    title: 'A development starts',
    titleEm: 'with the right three decisions.',
    variant: 'editorial',
    paragraphs: [
      'The site, the capital and the partnership. Most development projects are won or lost on those three decisions long before a shovel moves. Yet they are often made separately — a broker finds a site, a lender is introduced at the last minute, and a JV term sheet is negotiated under pressure. Murivest exists to make those decisions together and on time.',
      'We advise developers on site sourcing and land acquisition, coordinate the entitlement and feasibility work that supports a land basis, and structure or introduce joint-venture capital and project debt. Engagements are mandate-only and scoped in writing, with defined deliverables and decision gates.',
      'We do not act as an architect, engineer, attorney, tax adviser or licensed real estate broker. We work alongside the developer’s existing team and licensed US professionals, bringing the discipline of institutional capital markets to the sponsor’s side of the table.',
    ],
    atAGlance:
      'A Murivest developer mandate covers some or all of: site sourcing against an agreed development programme, land acquisition advisory, preparation of the capital package, joint-venture structuring support and introductions to equity and debt capital. Every engagement is subject to KYC/AML verification, a signed confidentiality agreement and a written scope of services.',
  },
  {
    id: 'workstreams',
    eyebrow: 'Three Workstreams',
    title: 'Where we add leverage',
    titleEm: 'to a development team.',
    intro:
      'Each workstream can be mandated on its own or combined into a single development mandate with one senior point of accountability.',
    variant: 'cards',
    cards: [
      {
        tag: 'Sites',
        title: 'Development Sites',
        desc: 'Sourcing entitled and pre-entitled commercial, residential and mixed-use sites that match the developer’s programme, market selection and return threshold — with a candid view of entitlement risk.',
      },
      {
        tag: 'Land',
        title: 'Land Acquisition & Banking',
        desc: 'Advising on entitled land, entitled-to-be parcels and strategic land positions — valuation, hold-versus-sell analysis, option structures and acquisition execution.',
      },
      {
        tag: 'Capital',
        title: 'Joint Ventures',
        desc: 'Structuring JV and preferred-equity partnerships, preparing the sponsor’s capital package and introducing equity partners whose return expectations match the project’s risk.',
      },
      {
        tag: 'Feasibility',
        title: 'Feasibility & Programme Review',
        desc: 'Testing a site’s yield, unit economics, density and phasing against current rents, construction costs and financing — before the developer commits to the land basis.',
      },
      {
        tag: 'Entitlements',
        title: 'Entitlement Coordination',
        desc: 'Coordinating planning consultants, land-use counsel, traffic, environmental and utility advisers through the approval process, and keeping capital partners informed at each gate.',
      },
      {
        tag: 'Exit',
        title: "Exit & Capital Events",
        desc: 'Planning the stabilisation, refinance or sale that repays project capital — and aligning the JV agreement’s exit mechanics with a realistic market path.',
      },
    ],
  },
  {
    id: 'underwriting',
    eyebrow: 'What Capital Partners Underwrite',
    title: 'The questions that decide',
    titleEm: 'whether the capital shows up.',
    intro:
      'Equity partners and construction lenders apply a common lens to a development. Preparing the answers is the difference between a competitive process and an explanation.',
    variant: 'table',
    table: {
      caption: 'Exhibit A · Development Capital Diligence',
      sideNote: 'Indicative · varies by project type',
      columns: ['Diligence area', 'What capital tests', 'Sponsor evidence'],
      rows: [
        ['Site control', 'Title, boundaries, access, easements and option terms', 'Survey, title commitment, purchase or option agreement'],
        ['Entitlement', 'Zoning, density, uses, height and approval path', 'Zoning report, approved or contemplated plan, counsel memo'],
        ['Market & rents', 'Absorption, achievable rents and competitive supply', 'Independent market study and rent comparables'],
        ['Construction cost', 'Hard and soft costs, contingency and escalation', 'Conceptual estimate with contractor input and contingency'],
        ['Programme & timing', 'Schedule, phasing, permits and completion risk', 'Milestone schedule with critical-path assumptions'],
        ['Waterfall & returns', 'Hurdles, promote, clawback and fees', 'Draft JV term sheet and financial model'],
        ['Sponsor capacity', 'Track record, net worth, liquidity and team', 'Track record schedule, financial statement, organisation chart'],
        ['Exit', 'Refinance, sale or hold assumptions and fallback', 'Sensitivity analysis across timing and pricing scenarios'],
      ],
      note: 'Illustrative only. Requirements vary by asset class, jurisdiction, capital source and project stage. Murivest coordinates preparation with the developer and its licensed consultants; it does not provide engineering, legal, tax or valuation advice.',
    },
  },
  {
    id: 'engagement',
    eyebrow: 'Engagement Model',
    title: 'How a developer mandate runs.',
    intro:
      'We are retained by the developer, not by a site owner or a capital source. Our duty of loyalty runs in one direction.',
    variant: 'steps',
    steps: [
      {
        step: '01',
        title: 'Strategy Session',
        desc: 'We define the development programme, target markets, return thresholds and capital needs, and agree which workstreams Murivest should lead.',
      },
      {
        step: '02',
        title: 'Written Scope & KYC',
        desc: 'Scope, fees, exclusions and confidentiality are documented, and KYC/AML verification is completed for the sponsor and relevant principals.',
      },
      {
        step: '03',
        title: 'Sourcing & Preparation',
        desc: 'For site or land mandates, we source and screen opportunities against the brief. For capital mandates, we prepare the financing package and model.',
      },
      {
        step: '04',
        title: 'Process & Negotiation Support',
        desc: 'We run the approach process, manage enquiries, compare proposals on economics and certainty, and support the developer through term-sheet negotiation.',
      },
      {
        step: '05',
        title: 'Closing & Transition',
        desc: 'We coordinate diligence, third-party reports and closing mechanics with counsel and advisers, then hand over to the project team for delivery.',
      },
    ],
  },
  {
    id: 'governance',
    eyebrow: 'Governance & Conflicts',
    title: 'One duty of loyalty.',
    titleEm: 'No surprises.',
    variant: 'kv',
    rows: [
      {
        k: 'We are the developer’s adviser',
        v: 'We do not simultaneously represent the land seller, the capital source or the contractor unless all parties consent in writing after full disclosure.',
      },
      {
        k: 'Introductions, not securities',
        v: 'Murivest does not offer or sell securities or arrange investments as a principal. Any equity raise or fund offering must be conducted by appropriately licensed and registered parties.',
      },
      {
        k: 'Licensed brokerage coordination',
        v: 'Where a site acquisition, disposition or leasing transaction requires a licensed US real estate broker, we coordinate with one in the relevant state and disclose any commission sharing.',
      },
      {
        k: 'Information discipline',
        v: 'Site owners, capital sources and the developer’s confidential information are kept separate, shared only with consent and under NDA, with access controlled by role.',
      },
      {
        k: 'Fees in writing',
        v: 'Retainers, success fees, expense treatment and any third-party compensation are set out in the mandate letter before any approach is made.',
      },
    ],
  },
  {
    id: 'boundaries',
    eyebrow: 'Boundaries',
    title: 'What we do not promise.',
    variant: 'dark',
    paragraphs: [
      'Development is among the riskiest forms of real estate activity. Entitlements are political and uncertain, construction costs move, capital markets tighten without notice and absorption takes longer than models assume. No adviser can remove those risks, and any firm that claims to is selling something else.',
      'What we promise is a rigorous process: honest screening, credible preparation, clear disclosure of conflicts and a willingness to tell a developer when a site, a programme or a capital structure does not work.',
    ],
    cards: [
      {
        title: 'No Entitlement Guarantees',
        desc: 'We do not promise approvals, zoning outcomes, permits or incentive awards. Those are decisions for public authorities.',
      },
      {
        title: 'No Capital Guarantees',
        desc: 'We do not guarantee that equity or debt will be raised, or on any particular terms. Capital providers apply their own underwriting.',
      },
      {
        title: 'No Return Projections Sold as Promises',
        desc: 'Any financial analysis is illustrative and depends on assumptions that may not materialise. Developers should rely on their own advisers and feasibility work.',
      },
    ],
    quote:
      'Good development is a sequence of disciplined decisions. The adviser’s job is to make sure the sequence is not rushed.',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What does Murivest do for real estate developers?',
    answer:
      'We advise developers on site sourcing, land acquisition, feasibility review, entitlement coordination, joint-venture structuring and capital introductions. We are retained by the developer under a written mandate and work alongside the developer’s existing consultants, counsel and financing team.',
  },
  {
    question: 'Can you help me find a development site in a specific market?',
    answer:
      'Yes. We build a sourcing brief around your programme: asset type, unit or square-foot target, density, yield on land, entitlement status and return threshold. We then source on-market and off-market opportunities and present them with a candid risk view rather than a sales pitch.',
  },
  {
    question: 'Do you provide entitlement services directly?',
    answer:
      'No. Entitlement work requires licensed land-use counsel, planners, engineers, traffic consultants and environmental specialists. Murivest coordinates those advisers, keeps the process and capital partners aligned, and ensures the diligence record is complete at each approval gate.',
  },
  {
    question: 'How do you introduce capital partners to a developer?',
    answer:
      'We prepare a concise, institutional-quality capital package — sponsor profile, site information, programme, budget, financial model and risk disclosures — and approach a targeted group of equity and preferred-equity sources under NDA. We then help compare term sheets and support negotiation.',
  },
  {
    question: 'What is a joint venture in real estate development?',
    answer:
      'A JV is a partnership between a developer or sponsor and a capital partner — or between two sponsors — to acquire, develop and operate a project. The JV agreement allocates equity, governance, fees, profit splits, promote, capital calls, decision rights and exit mechanics. It needs careful legal and tax structuring.',
  },
  {
    question: 'Does Murivest act as a broker or sell securities?',
    answer:
      'No. Murivest is an advisory and sourcing firm. Where a transaction requires a licensed US real estate broker, we coordinate with one. Any securities offering must be made by appropriately licensed and registered parties, and Murivest does not offer or sell investments directly.',
  },
  {
    question: 'What size of developer do you work with?',
    answer:
      'We work with established private and regional developers, family-office development arms and sponsor teams with a credible track record and the balance-sheet capacity to support a project. We do not impose a minimum project size, but the mandate must support meaningful senior involvement.',
  },
  {
    question: 'How are developer mandate fees structured?',
    answer:
      'Fees depend on the workstreams. Sourcing and capital mandates typically combine a retainer for preparation and process with a success fee payable on completion of the site acquisition or capital closing. All fees, expenses and any third-party compensation are disclosed in the mandate letter before work begins.',
  },
];

const RELATED = [
  { label: 'Development Sites', href: '/usa/developers/development-sites' },
  { label: 'Land Acquisition', href: '/usa/developers/land' },
  { label: 'Joint Ventures', href: '/usa/developers/joint-ventures' },
  { label: 'Capital Practice', href: '/usa/capital' },
  { label: 'Submit a Deal', href: '/usa/submit-a-deal' },
];

const NOTICE =
  'This page is general information and is not tax, legal, engineering, valuation or investment advice. Murivest provides mandate-based commercial real estate advisory and sourcing, working alongside the developer’s own licensed consultants, counsel and US professionals. Development involves significant risk, and no entitlement, financing, return or outcome is guaranteed. All engagements are subject to written scope, KYC/AML verification and confidentiality.';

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

export default function DevelopersPage() {
  return (
    <EditorialPage
      eyebrow="Developers & Sponsors"
      title="The site, the capital, the partner."
      titleEm="Decided together."
      description="Murivest advises US real estate developers on development site sourcing, entitled land acquisition and joint-venture capital — bringing institutional-grade preparation and one duty of loyalty to the sponsor’s side of the table."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="Great projects begin"
      closingEm="with disciplined decisions."
      closingDescription="Bring us your development programme or capital need in confidence. We will outline which workstreams we can add leverage to and what preparation the process requires."
      primaryLabel="Request a Developer Briefing"
      primaryHref="/usa/contact"
      secondaryLabel="Submit a Site or Project"
      secondaryHref="/usa/submit-a-deal"
      jsonLd={jsonLd}
      midCtaAfter={2}
      midCtaTitle="A land basis is a decision,"
      midCtaEm="not a deposit."
      midCtaLabel="Discuss Your Programme"
      midCtaHref="/usa/contact"
    />
  );
}
