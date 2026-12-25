import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
  type EditorialStat,
} from '../../components/EditorialPage';

const BASE = 'https://murivest.com';
const PATH = '/usa/investors/institutional';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Institutional Investors | US Real Estate Advisory | Murivest';
const DESCRIPTION =
  'Mandate-based US commercial real estate advisory for pension funds, endowments, foundations, insurers and registered investment advisers: portfolio alignment, acquisition and disposition execution and institutional-grade reporting.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'institutional real estate advisory',
    'pension fund real estate investment',
    'endowment real estate advisory',
    'insurance company real estate',
    'registered investment advisor commercial real estate',
    'institutional commercial real estate acquisition',
    'portfolio rebalancing real estate',
    'institutional underwriting real estate',
    'commercial real estate advisory USA',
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
  { name: 'Institutional', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: '4 Segments', label: 'Pension, endowment, insurance, RIA' },
  { value: '40+ Markets', label: 'Metro coverage for portfolio alignment' },
  { value: '6 Sectors', label: 'Sector underwriting across the US' },
  { value: 'Mandate-only', label: 'Written scope and documented reporting' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'overview',
    eyebrow: 'Institutional Capital, Independently Advised',
    title: 'Rigour a committee can follow,',
    titleEm: 'from screen to closing.',
    paragraphs: [
      'Institutional investors are the largest source of capital in US commercial real estate, and the most demanding. Their requirements are not simply a lower fee or a faster process: they need underwriting that stands up to investment committee scrutiny, a documented decision trail, transparent conflicts and reporting that matches the cadence of their governance. Murivest’s institutional practice is built around those requirements.',
      'We advise pension plans, endowments and foundations, insurance companies, registered investment advisers and their investment teams on portfolio alignment, acquisition and disposition execution, and the sequencing of capital across sectors and markets. Engagements are mandate-based and written in scope. We hold no proprietary inventory, manage no captive fund and accept no undisclosed compensation from counterparties, so a recommendation can be judged against the written brief rather than against our incentives.',
      'We are an advisory and sourcing firm, not a fund manager, broker-dealer or fiduciary substitute. We do not provide legal, tax, accounting or securities advice, and we do not execute binding transactions on an investor’s behalf. Our role is to provide the commercial analysis, market access, coordination and reporting that an institutional team needs, alongside its existing consultants, counsel and advisers.',
    ],
    atAGlance:
      'Mandate-based US commercial real estate advisory for institutional investors: sector and market analysis against the investment policy, off-market and brokered sourcing against written criteria, institutional underwriting and downside analysis, execution coordination and written reporting through each decision gate.',
  },
  {
    id: 'segments',
    variant: 'cards',
    eyebrow: 'Who We Serve',
    title: 'Four institutional segments,',
    titleEm: 'four different mandates.',
    intro:
      'Each segment brings a distinct liability profile, return requirement and governance rhythm. We calibrate the brief, the reporting and the decision gates accordingly.',
    cards: [
      {
        tag: 'Defined benefit and contribution',
        title: 'Pension funds',
        desc: 'Diversification, stable income and inflation sensitivity through core and core-plus acquisitions and dispositions, with portfolio-level analysis against allocation targets and funding needs.',
      },
      {
        tag: 'Long-horizon capital',
        title: 'Endowments and foundations',
        desc: 'Long-term capital appreciation through core-plus, value-add and selective opportunistic strategies, with attention to liquidity, spending needs and governance reporting to trustees.',
      },
      {
        tag: 'Liability-aware',
        title: 'Insurance companies',
        desc: 'Long-duration, stabilised income-producing assets matched to liability duration — typically core office, multifamily and industrial — with rigorous credit, lease and duration analysis.',
      },
      {
        tag: 'Advised private capital',
        title: 'Registered investment advisers',
        desc: 'Direct commercial real estate exposure for advised clients and private funds, with independent sourcing, transparent fees and coordination with the RIA’s own compliance and advisers.',
      },
      {
        tag: 'Long-duration',
        title: 'Sovereign and public capital',
        desc: 'Programmatic US real estate allocations for sovereign funds and public institutions, built around written mandates, stable reporting and, where relevant, FIRPTA-aware coordination.',
      },
      {
        tag: 'Mission-driven',
        title: 'Healthcare, education and unions',
        desc: 'Asset-owning institutions such as health systems, universities and Taft-Hartley plans seeking income and strategic property, with governance tailored to trustees and beneficiaries.',
      },
    ],
  },
  {
    id: 'policy',
    variant: 'kv',
    eyebrow: 'Alignment With the Investment Policy',
    title: 'The mandate starts',
    titleEm: 'with the policy statement.',
    intro:
      'An institutional mandate that ignores the investment policy statement will fail at committee. We begin with the policy, the allocation targets and the constraints that govern the portfolio.',
    rows: [
      {
        k: 'Allocation context',
        v: 'We map the real estate allocation against targets, existing holdings and liquidity needs, so a recommendation is assessed for its effect on the whole portfolio, not in isolation.',
      },
      {
        k: 'Risk and return objectives',
        v: 'Target income, total return and volatility parameters are documented in the brief, along with the leverage and concentration limits the policy permits.',
      },
      {
        k: 'Sector and market limits',
        v: 'Sectors, geographies and asset types that are in or out of scope are recorded, including any policy restrictions on retail, office, development or cross-border structure.',
      },
      {
        k: 'ESG and responsible investment',
        v: 'Where the investor has ESG or responsible investment requirements, they form part of the screening criteria. We report what is known and flag what is not, rather than claiming compliance on incomplete evidence.',
      },
      {
        k: 'Liquidity and exit',
        v: 'The hold period and liquidity profile of each asset are assessed against the investor’s spending, benefit or redemption requirements, with an exit case and downside sensitivity documented.',
      },
      {
        k: 'Decision rights',
        v: 'Named approvers, committee dates and delegated authority are recorded in the mandate so that work is paced to the governance calendar and no offer is made without approval.',
      },
    ],
  },
  {
    id: 'reporting',
    variant: 'table',
    eyebrow: 'Reporting and Decision Gates',
    title: 'A record that survives',
    titleEm: 'the committee cycle.',
    intro:
      'Institutional governance depends on documentation. Every opportunity reviewed is recorded against the brief, whether it proceeds or not, and every gate has a named decision.',
    table: {
      caption: 'Exhibit A · Typical decision gates and deliverables',
      sideNote: 'Confirmed in the mandate letter',
      columns: ['Gate', 'Deliverable', 'Decision', 'Recorded'],
      rows: [
        ['Briefing', 'Written criteria and mandate scope', 'Approve scope and fee basis', 'Signed mandate and KYC file'],
        ['Screening', 'Opportunity summary and fit assessment', 'Proceed to underwriting or reject', 'Pipeline log with reasons'],
        ['Underwriting', 'Full analysis with downside case', 'Approve LOI or offer', 'Committee paper and approval'],
        ['Diligence', 'Diligence findings and risk register', 'Approve contract or renegotiate', 'Diligence log and approvals'],
        ['Closing', 'Closing statement and open items', 'Authorise closing', 'Closing report and final fees'],
        ['Post-closing', 'Asset handover and reporting schedule', 'Note and monitor', 'Mandate completion review'],
      ],
      note:
        'The table describes typical institutional mandate gates and deliverables. Exact requirements, timelines and reporting formats are agreed in the written mandate and adapted to the investor’s governance and committee calendar.',
    },
  },
  {
    id: 'market-access',
    variant: 'editorial',
    eyebrow: 'Market Access and Sourcing',
    title: 'Access to situations',
    titleEm: 'that do not come to auction.',
    intro:
      'Institutional investors compete for the same core assets. Our value is in seeing situations earlier, assessing them honestly and moving when the evidence supports a bid.',
    paragraphs: [
      'Our origination combines direct principal and owner relationships, licensed US investment sales and broker networks, and sponsors and developers seeking capital or recapitalisation. For each opportunity we disclose the source, the counterparties involved and our role, so the investor can assess any fee or relationship before proceeding.',
      'We test opportunities against the written brief before they reach the committee. That means a high rejection rate and a short list, but it also means the committee’s time is spent on transactions that have a credible reason to proceed. Opportunities that fail the brief are logged and not recycled under a different name.',
      'Across sectors, our underwriting emphasises the same fundamentals: employment depth and supply discipline at the market level, basis and rent evidence at the asset level, capex credibility, tenant or rent-roll durability, financeability and a realistic exit. We do not rely on national headlines or a single macroeconomic view; we underwrite the specific asset in its specific submarket.',
    ],
    cards: [
      {
        title: 'Off-market origination',
        desc: 'Direct outreach to owners, sponsors and developers against the brief, with confidentiality preserved until the investor expresses interest.',
      },
      {
        title: 'Brokered and marketed processes',
        desc: 'Coordination with licensed US investment sales teams where a competitive process is the right route, including bid analysis and process management.',
      },
      {
        title: 'Portfolio and recapitalisation',
        desc: 'Multi-asset portfolios, entity-level recapitalisations and rescue capital situations where an institutional investor can take a structured position.',
      },
    ],
  },
  {
    id: 'governance',
    variant: 'dark',
    eyebrow: 'Conflicts and Conduct',
    title: 'Independent by design,',
    titleEm: 'accountable by mandate.',
    intro:
      'Institutional investors are entitled to an adviser whose incentives are legible. Our model is deliberately narrow so that the recommendation can be judged against the policy and the brief alone.',
    cards: [
      {
        title: 'No proprietary inventory',
        desc: 'We do not sell our own assets, manage a captive fund or earn a spread on the other side of a trade. Every recommendation is tested against the written brief.',
      },
      {
        title: 'Conflict disclosure',
        desc: 'Any existing relationship touching a transaction is disclosed before work begins, and we decline where the conflict cannot be managed cleanly under the investor’s policy.',
      },
      {
        title: 'No undisclosed compensation',
        desc: 'We do not accept undisclosed fees from sellers, sponsors or lenders. Any third-party fee payable in a transaction is disclosed to the investor in writing.',
      },
      {
        title: 'Documented decisions',
        desc: 'Opportunities reviewed, approvals given and reasons for rejection are recorded against the mandate, preserving an audit trail through changes of personnel.',
      },
      {
        title: 'Advisory boundary',
        desc: 'We do not provide legal, tax, accounting, securities or licensed brokerage services. Those remain with the investor’s appointed US professionals and its consultants.',
      },
      {
        title: 'KYC/AML and confidentiality',
        desc: 'Verification and confidentiality terms precede asset-level disclosure. The investor’s identity, portfolio and objectives are shared only with approved parties.',
      },
    ],
    quote:
      'An institutional mandate is not judged by the returns it promises in a pitch. It is judged by the quality of the decisions it documents and the risks it refuses to hide.',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What does Murivest do for institutional investors?',
    answer:
      'We advise pension funds, endowments, foundations, insurers, RIAs and other institutional investors on US commercial real estate by written mandate. That typically includes portfolio and investment-policy alignment, off-market and brokered sourcing against written criteria, institutional underwriting with downside sensitivity, execution coordination and reporting through each decision gate.',
  },
  {
    question: 'Is Murivest a fiduciary or a fund manager?',
    answer:
      'Murivest is a mandate-based commercial real estate advisory and sourcing firm. We do not manage a fund, hold proprietary inventory or act as a broker-dealer, and we do not replace the investor’s fiduciary, consultant or legal and tax advisers. Our role is defined in the written mandate and sits alongside those advisers.',
  },
  {
    question: 'How do you align with our investment policy statement?',
    answer:
      'We begin with the investment policy statement and the current portfolio. Allocation targets, permitted sectors and geographies, risk and return objectives, leverage and concentration limits, ESG requirements and liquidity needs are recorded in the written brief, and every recommendation is tested against them.',
  },
  {
    question: 'What reporting do you provide?',
    answer:
      'Reporting cadence and format are agreed in the mandate letter. Typically we provide a written pipeline log showing every opportunity reviewed and the reason for rejection, a full underwriting paper with a downside case for shortlisted opportunities, diligence and closing updates, and a completion report at the end of the mandate.',
  },
  {
    question: 'Which sectors and markets do you cover?',
    answer:
      'We focus on six sectors — multifamily, industrial, logistics, office, retail and data centres — across more than 40 US metropolitan areas, spanning primary markets and selected secondary and Sun Belt growth cities. Market selection is driven by employment depth, supply discipline, liquidity and financeability.',
  },
  {
    question: 'How do you handle conflicts of interest?',
    answer:
      'We hold no proprietary inventory, manage no competing capital and do not represent both buyer and seller on the same transaction. Any existing relationship that touches a transaction is disclosed before work begins, and we step back where the conflict cannot be managed cleanly. We do not accept undisclosed compensation from counterparties.',
  },
  {
    question: 'Can you work with our existing consultant and advisers?',
    answer:
      'Yes. We work alongside the investor’s consultant, tax counsel, lawyers, lenders and asset managers as directed. Our analysis is prepared so that it can be shared with them, and we do not go around an appointed adviser or committee to reach a decision-maker.',
  },
  {
    question: 'How do we begin an institutional mandate?',
    answer:
      'Submit a confidential enquiry through our contact page with the investment policy context, sectors and markets under consideration, and the likely mandate size and timeline. We will arrange a briefing to test the fit and, if it makes sense, propose a short written scope covering workstreams, fees, reporting and decision gates.',
  },
];

const RELATED = [
  { label: 'Investment Strategies', href: '/usa/invest/strategies' },
  { label: 'Investment Criteria', href: '/usa/invest/criteria' },
  { label: 'Investor Mandates', href: '/usa/invest/mandates' },
  { label: 'All Investor Profiles', href: '/usa/investors' },
  { label: 'Advisory Services', href: '/usa/advisory' },
  { label: 'Capital Advisory', href: '/usa/capital' },
];

const NOTICE =
  'This page is general information about Murivest’s advisory work with institutional investors. It is not tax, legal, accounting, investment or securities advice, is not an offer to sell or a solicitation to buy any security, and nothing here promises a return or an investment outcome. Murivest provides advisory and sourcing services on a mandate-only basis under written scope, subject to KYC/AML verification and confidentiality, alongside the investor’s own advisers and licensed US professionals.';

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

export default function InstitutionalPage() {
  return (
    <EditorialPage
      eyebrow="Institutional Investors"
      title="Underwriting that stands up"
      titleEm="to the committee."
      description="Mandate-based US commercial real estate advisory for pension funds, endowments, foundations, insurers and RIAs — portfolio alignment, off-market sourcing, institutional underwriting and documented reporting through every decision gate."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="Direct answers to the questions institutional investors, consultants and committees ask before appointing Murivest."
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      jsonLd={jsonLd}
      midCtaAfter={2}
      midCtaTitle="Begin with the policy and the brief."
      midCtaEm="The pipeline follows."
      midCtaLabel="Request a Confidential Briefing"
      midCtaHref="/usa/contact"
      primaryLabel="Request a Mandate"
      primaryHref="/usa/contact"
      secondaryLabel="View Investment Criteria"
      secondaryHref="/usa/invest/criteria"
      closingTitle="A documented mandate"
      closingEm="starts with a confidential briefing."
      closingDescription="Begin with a confidential conversation. We will map your policy constraints, criteria and decision gates, then propose a short written scope for the work."
    />
  );
}
