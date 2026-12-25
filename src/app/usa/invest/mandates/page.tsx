import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
  type EditorialStat,
} from '../../components/EditorialPage';

const BASE = 'https://murivest.com';
const PATH = '/usa/invest/mandates';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Investor Mandates | Written Scope Advisory | Murivest';
const DESCRIPTION =
  'Mandate-based commercial real estate engagements for US investors: acquisition, disposition, financing and portfolio mandates documented in writing, with defined fees, decision gates, reporting and KYC/AML verification.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'investor mandates commercial real estate',
    'real estate acquisition mandate',
    'disposition mandate',
    'real estate financing mandate',
    'mandate-based real estate advisory',
    'written scope real estate advisory',
    'family office real estate mandate',
    'institutional real estate mandate',
    'commercial real estate engagement letter',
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
  { name: 'Invest', path: '/usa/invest' },
  { name: 'Mandates', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: '5 Mandates', label: 'Acquisition, disposition, financing, portfolio, 1031' },
  { value: 'Written Scope', label: 'Signed before any work begins' },
  { value: 'KYC/AML', label: 'Verified before asset-level disclosure' },
  { value: 'One Principal', label: 'Represented at a time on each mandate' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'overview',
    eyebrow: 'The Mandate Model',
    title: 'A mandate is an instruction',
    titleEm: 'in writing, with a standard attached.',
    paragraphs: [
      'A mandate is not a listing agreement, a pitch or an implied exclusivity. It is a written engagement that records what the investor wants to achieve, what Murivest is authorised to do, how the work will be sequenced, how success is measured and how the firm is paid. Everything that follows — sourcing, underwriting, negotiation, reporting — is accountable to that document.',
      'We act for one principal at a time on each mandate and avoid positions that put us on both sides of a transaction. We do not carry inventory, manage a captive fund or accept undisclosed compensation from counterparties. Where a transaction requires licensed brokerage, legal, tax or securities services, those are provided by the investor’s own appointed US professionals, and we coordinate with them.',
      'The mandate model is deliberately more demanding up front. Scope and fees are agreed before the first asset is reviewed, KYC/AML verification is completed before any confidential information is exchanged, and decision gates are set so that an investment committee can follow the logic of each recommendation. It is slower to begin and considerably cleaner to run.',
    ],
    atAGlance:
      'A Murivest mandate is a written engagement covering scope, authority, fee basis, exclusivity (if any), reporting cadence, confidentiality and the investor’s decision process. Five mandate families cover the lifecycle of a US real estate allocation.',
  },
  {
    id: 'families',
    variant: 'cards',
    eyebrow: 'Mandate Families',
    title: 'Five mandates,',
    titleEm: 'one documented standard.',
    intro:
      'The mandate family determines the work, the decision gates and the fee basis. Complex programmes can combine several families under a single scope document.',
    cards: [
      {
        tag: 'Buy-side',
        title: 'Acquisition Mandate',
        desc: 'Sourcing, screening and underwriting against a written brief, with recommendations through LOI, diligence, financing coordination and closing.',
      },
      {
        tag: 'Sell-side',
        title: 'Disposition Mandate',
        desc: 'Pricing strategy, confidential marketing, buyer qualification and negotiation for single assets or portfolios, coordinated with licensed brokerage where required.',
      },
      {
        tag: 'Capital',
        title: 'Financing and Recapitalisation Mandate',
        desc: 'Debt and equity capital sourcing for acquisitions, refinancings, development and recapitalisations, from agency and bank lenders to debt funds and institutional partners.',
      },
      {
        tag: 'Portfolio',
        title: 'Portfolio and Strategy Mandate',
        desc: 'Portfolio review, hold-or-sell analysis, sequencing of dispositions and reinvestment, and an annual allocation plan aligned to the investment policy.',
      },
      {
        tag: 'Tax-deferred',
        title: '1031 Exchange Advisory Mandate',
        desc: 'Replacement property sourcing and deadline governance alongside the investor’s qualified intermediary and tax counsel, covering forward, reverse, improvement and DST pathways.',
      },
      {
        tag: 'Advisory only',
        title: 'Development and JV Advisory',
        desc: 'Development site sourcing, joint-venture partner introduction and capital structuring coordination for developers and land owners, alongside legal and tax counsel.',
      },
    ],
  },
  {
    id: 'lifecycle',
    variant: 'steps',
    eyebrow: 'From Briefing to Close',
    title: 'The mandate lifecycle',
    titleEm: 'is fixed; the scope is not.',
    intro:
      'Every engagement follows the same six stages. What changes is the depth of work, the size of the opportunity set and the point at which the investor’s decision gate sits.',
    steps: [
      {
        step: '01',
        title: 'Confidential briefing',
        desc: 'We establish objectives, constraints, time horizon, tax position (in coordination with advisers), liquidity needs and reporting expectations in a structured conversation.',
      },
      {
        step: '02',
        title: 'Scope and KYC/AML',
        desc: 'Scope, fee basis, authority, exclusivity (if any), decision gates and confidentiality are documented. KYC/AML verification is completed before any asset-level disclosure.',
      },
      {
        step: '03',
        title: 'Criteria and sourcing',
        desc: 'The brief is translated into measurable criteria, and off-market and brokered opportunities are sourced, screened and logged against it.',
      },
      {
        step: '04',
        title: 'Underwriting and recommendation',
        desc: 'Shortlisted opportunities are underwritten in detail, with downside sensitivity, financing scenarios and a clear recommendation or rejection.',
      },
      {
        step: '05',
        title: 'Execution coordination',
        desc: 'We coordinate diligence, financing, counsel, counterparties and brokers through LOI, contract and closing, tracking deadlines and open items.',
      },
      {
        step: '06',
        title: 'Reporting and review',
        desc: 'Work is reported against the mandate at the agreed cadence, and a closing review records outcomes, lessons and recommended next steps.',
      },
    ],
  },
  {
    id: 'terms',
    variant: 'table',
    eyebrow: 'Fee and Authority Terms',
    title: 'Commercial terms',
    titleEm: 'agreed before the work.',
    intro:
      'Fee structures are matched to the mandate family and the work involved. Every component is set out in the mandate letter; nothing is earned from a counterparty without disclosure.',
    table: {
      caption: 'Exhibit A · Typical mandate structures',
      sideNote: 'Indicative only; confirmed in the mandate letter',
      columns: ['Mandate', 'Fee basis', 'Authority', 'Decision gate'],
      rows: [
        ['Acquisition', 'Retainer plus success fee, or fixed-scope fee', 'Sourcing and negotiation on the investor’s instructions', 'Investment committee approval before LOI'],
        ['Disposition', 'Retainer fee plus success fee', 'Confidential marketing and negotiation within a reserve', 'Reserve price and bid acceptance'],
        ['Financing', 'Fixed fee or success-based fee', 'Lender and capital sourcing within agreed parameters', 'Term sheet approval before commitment'],
        ['Portfolio', 'Annual retainer, reviewed each year', 'Analysis, advice and sequencing recommendations', 'Hold, sell or reinvest decision'],
        ['1031 Advisory', 'Fixed fee or retainer plus success fee', 'Replacement sourcing and deadline governance', 'Identification and closing approvals'],
      ],
      note:
        'Fees are illustrative and vary with scope, asset size, complexity and exclusivity. Murivest does not accept undisclosed compensation from any counterparty. Any third-party fee payable in a transaction is disclosed to the principal in writing.',
    },
  },
  {
    id: 'governance',
    variant: 'kv',
    eyebrow: 'Authority and Reporting',
    title: 'What the mandate does',
    titleEm: 'and does not authorise.',
    intro:
      'Clarity about authority protects both parties. The mandate letter records what we may do, what requires the investor’s prior approval, and what sits outside our remit entirely.',
    rows: [
      {
        k: 'May do',
        v: 'Source, screen and underwrite opportunities; request and review information; prepare recommendations and bid analyses; liaise with counterparties, lenders, counsel and proposed brokers within the agreed scope.',
      },
      {
        k: 'Requires approval',
        v: 'Submitting an LOI, making an offer, agreeing price or terms, appointing third-party professionals at the investor’s cost, or disclosing the investor’s identity to a counterparty.',
      },
      {
        k: 'Does not include',
        v: 'Legal, tax, accounting, insurance or securities advice; holding client funds; executing binding contracts; providing brokerage services that require a licensed US broker.',
      },
      {
        k: 'Reporting',
        v: 'A written pipeline review at an agreed cadence, transaction updates at each gate, and a closing report that records the decision, the terms achieved and the open risks.',
      },
      {
        k: 'Confidentiality',
        v: 'The investor’s identity, portfolio and objectives are shared only with parties the investor approves, under NDA where required and on a need-to-know basis. Data rooms are controlled and logged.',
      },
      {
        k: 'Termination',
        v: 'Either party may terminate on the notice period set out in the mandate letter. Accrued fees and obligations surviving termination are stated in the scope.',
      },
    ],
  },
  {
    id: 'principles',
    variant: 'dark',
    eyebrow: 'How We Hold Ourselves',
    title: 'Advice that can be',
    titleEm: 'tested against the brief.',
    intro:
      'The mandate is only as good as the conduct behind it. Our model is deliberately narrow so that the recommendation can be judged on its merits rather than on our incentives.',
    cards: [
      {
        title: 'No proprietary inventory',
        desc: 'We do not sell our own assets, prioritise a captive fund or earn a spread on the other side of a trade. Every recommendation is tested against the brief.',
      },
      {
        title: 'One principal at a time',
        desc: 'We do not represent both buyer and seller on the same transaction, and we decline engagements where a conflict cannot be managed cleanly.',
      },
      {
        title: 'Conflicts disclosed',
        desc: 'Any existing relationship that touches a mandate is disclosed before work begins, and we step back where that is the cleaner course.',
      },
      {
        title: 'No guaranteed outcomes',
        desc: 'We commit to the process, the standard and the reporting — not to a return, an IRR or a closing. Market outcomes depend on factors outside any adviser’s control.',
      },
      {
        title: 'Adviser-coordinated',
        desc: 'Tax, legal, accounting and securities advice remain with the investor’s appointed professionals. We provide the commercial analysis and coordination they need.',
      },
      {
        title: 'KYC/AML and sanctions',
        desc: 'Verification of the investor and its beneficial owners is completed before confidential disclosure, in line with applicable anti-money-laundering and sanctions requirements.',
      },
    ],
    quote:
      'A mandate is not a sales instruction. It is a written record of how capital should be advised, and by whom.',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What is an investor mandate?',
    answer:
      'An investor mandate is a written engagement in which a principal appoints Murivest to carry out a defined piece of commercial real estate work — for example, sourcing acquisitions against a brief, managing a disposal, arranging financing or sequencing a portfolio. It records scope, authority, fees, reporting, confidentiality and the investor’s decision gates.',
  },
  {
    question: 'How does a mandate differ from a listing or a brokerage agreement?',
    answer:
      'A listing or brokerage agreement is typically a licensed real estate service for a specific transaction or property. A Murivest mandate is an advisory and sourcing engagement that may cover multiple opportunities, underwriting, financing coordination and reporting. Where licensed brokerage is required in a transaction, it is provided by an appropriately licensed US broker appointed by the investor, and we coordinate with them.',
  },
  {
    question: 'How are your fees structured?',
    answer:
      'Fees are agreed in writing before work begins, typically combining a retainer with success-based elements or a fixed-scope fee depending on the mandate family. Every component is set out in the mandate letter. We do not accept undisclosed compensation from counterparties, and any third-party fee payable in a transaction is disclosed to the principal.',
  },
  {
    question: 'Do you require exclusivity?',
    answer:
      'Not always. Some mandates — particularly acquisition searches and disposition processes — work best with a defined exclusivity period so that the market is approached consistently and confidentially. Where exclusivity is agreed, its duration and scope are stated in the mandate letter and reviewed at each decision gate.',
  },
  {
    question: 'What does KYC/AML verification involve?',
    answer:
      'Before any confidential or asset-level information is shared, we verify the identity of the investor and its beneficial owners, the source of funds at a high level, and sanctions and politically exposed person status. The exact documents depend on the investor type and jurisdiction. Verification is handled confidentially and does not substitute for the checks carried out by lenders, brokers or counsel.',
  },
  {
    question: 'Can a mandate cover more than one of the five families?',
    answer:
      'Yes. Complex programmes often combine acquisition, financing and 1031 advisory work, or a portfolio review followed by a disposition and reinvestment sequence. Where several families are combined, a single scope document sets out the workstreams, fees and decision gates for each.',
  },
  {
    question: 'What authority does Murivest have to commit the investor?',
    answer:
      'None beyond what is expressly granted in the mandate letter. Submitting an LOI, making an offer, agreeing price or terms, and disclosing the investor’s identity to a counterparty each require the investor’s prior approval. We do not hold client funds or execute binding contracts.',
  },
  {
    question: 'How do I appoint Murivest under a mandate?',
    answer:
      'Begin with a confidential briefing through our contact page. If the fit is right, we will propose a short written scope covering the mandate family, workstreams, fee basis, reporting and decision gates. Work begins only once the mandate letter is signed and KYC/AML verification is complete.',
  },
];

const RELATED = [
  { label: 'Investment Strategies', href: '/usa/invest/strategies' },
  { label: 'Investment Criteria', href: '/usa/invest/criteria' },
  { label: 'Investment Opportunities', href: '/usa/invest/opportunities' },
  { label: 'Investor Profiles', href: '/usa/investors' },
  { label: 'Advisory Services', href: '/usa/advisory' },
  { label: 'Capital Advisory', href: '/usa/capital' },
];

const NOTICE =
  'This page is general information about Murivest’s mandate model and is not an offer, engagement letter or contract. It is not tax, legal, accounting, investment or securities advice, and nothing here promises a return or an investment outcome. All engagements are subject to a signed written mandate, fees agreed in advance, KYC/AML verification and confidentiality. Murivest provides commercial real estate advisory and sourcing services alongside the investor’s own licensed US professionals.';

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

export default function MandatesPage() {
  return (
    <EditorialPage
      eyebrow="Investor Mandates"
      title="Scope first."
      titleEm="Then sourcing, underwriting and execution."
      description="Five mandate families covering acquisition, disposition, financing, portfolio strategy and 1031 exchange advisory — each documented under written scope, with defined fees, authority, decision gates and reporting."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="Direct answers to the questions principals and their advisers ask about how a Murivest mandate is scoped, priced and governed."
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      jsonLd={jsonLd}
      midCtaAfter={2}
      midCtaTitle="A clear mandate makes the market easier to read."
      midCtaEm="Start with scope."
      midCtaLabel="Request a Confidential Briefing"
      midCtaHref="/usa/contact"
      primaryLabel="Request a Mandate"
      primaryHref="/usa/contact"
      secondaryLabel="View Investment Criteria"
      secondaryHref="/usa/invest/criteria"
      closingTitle="Begin with a written scope."
      closingEm="Then let the work speak for itself."
      closingDescription="Bring us the objective, the constraints and the timeline. We will set out a short written scope covering workstreams, fees, decision gates and reporting before any engagement begins."
    />
  );
}
