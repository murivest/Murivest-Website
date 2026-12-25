import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
  type EditorialStat,
} from '../../components/EditorialPage';

const BASE = 'https://murivest.com';
const PATH = '/usa/investors/family-offices';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Family Offices | US Commercial Real Estate Advisory | Murivest';
const DESCRIPTION =
  'Mandate-based US commercial real estate advisory for single- and multi-family offices: direct acquisitions, portfolio consolidation, 1031 exchange sourcing, recapitalisations and multi-generational investment governance.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'family office commercial real estate',
    'family office real estate advisory USA',
    'single family office real estate',
    'multi family office real estate investments',
    'direct real estate family office',
    'family office 1031 exchange',
    'family office property acquisition',
    'multi-generational real estate',
    'commercial real estate advisory family office',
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
  { name: 'Family Offices', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: 'Direct', label: 'Ownership without fund layers where appropriate' },
  { value: 'Patient', label: 'Hold periods set by the family, not a fund clock' },
  { value: 'Discreet', label: 'NDA-gated, principal-level confidentiality' },
  { value: 'Multi-gen', label: 'Governance designed for the next generation' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'overview',
    eyebrow: 'Family Capital, Advised Properly',
    title: 'Patient capital deserves',
    titleEm: 'institutional execution.',
    paragraphs: [
      'Family offices are not a smaller version of an institution. They can hold through a cycle when a closed-end fund cannot, accept a lower going-in yield for a better submarket, move quickly when a relationship matters more than a fee, and take a view that spans generations rather than quarters. They also carry constraints a fund does not: concentrated ownership, family politics, liquidity needs that are personal rather than actuarial, and a duty to the people who will inherit the asset.',
      'Murivest advises single- and multi-family offices on direct US commercial real estate with the same underwriting rigour as an institutional mandate, calibrated to those realities. We begin with the family investment policy — what the real estate allocation is for, how much income it must produce, who decides, what liquidity is needed and what happens at the next generation. The written brief follows from that, not from whatever is being marketed this quarter.',
      'Most family offices we work with are consolidating or building a direct allocation rather than trading. That calls for a disciplined sequence: a portfolio review, a clear hold-or-sell view on legacy assets, a defined acquisition brief, and sourcing that finds assets matching the family’s horizon. We coordinate with the family’s tax counsel, attorney, investment committee and existing managers throughout, and we do not displace them.',
    ],
    atAGlance:
      'Mandate-based advisory for family offices building or consolidating direct US commercial real estate. Services include portfolio review, written acquisition briefs, off-market and brokered sourcing, 1031 replacement property advisory, recapitalisations and disposal coordination — under NDA and alongside the family’s own advisers.',
  },
  {
    id: 'priorities',
    variant: 'cards',
    eyebrow: 'What Family Offices Ask For',
    title: 'Six priorities',
    titleEm: 'we hear most often.',
    intro:
      'Family offices rarely arrive with a single transaction in mind. They arrive with a set of objectives that need sequencing — and a preference for an adviser who will tell them when not to buy.',
    cards: [
      {
        tag: 'Direct ownership',
        title: 'Control with transparency',
        desc: 'Direct title to income-producing property where the family wants decision rights, visibility of cash flow and the ability to hold through a cycle, without a fund’s fee layers or lock-up.',
      },
      {
        tag: 'Consolidation',
        title: 'Simplifying scattered holdings',
        desc: 'Reviewing legacy assets — small offices, strip retail, land, inherited properties — and sequencing disposals and reinvestment into a smaller number of better-governed assets.',
      },
      {
        tag: 'Tax-deferred',
        title: '1031 and basis planning',
        desc: 'Replacement property sourcing and deadline governance alongside the family’s tax counsel and qualified intermediary, including forward, reverse and DST backstop pathways.',
      },
      {
        tag: 'Income',
        title: 'Durable cash yield',
        desc: 'Core-plus and stabilised value-add assets in supply-disciplined markets where income can support distributions to the family without relying on aggressive growth assumptions.',
      },
      {
        tag: 'Next generation',
        title: 'Succession-ready assets',
        desc: 'Assets and structures that can be held, managed and eventually transferred without forcing a sale, with documentation and governance the next generation can inherit cleanly.',
      },
      {
        tag: 'Discretion',
        title: 'Privacy and control of process',
        desc: 'Confidential sourcing, NDA-gated data rooms and a process designed so that the family’s name is not used to market a transaction unless the family agrees.',
      },
    ],
  },
  {
    id: 'structures',
    variant: 'table',
    eyebrow: 'Routes to Exposure',
    title: 'Direct title is not',
    titleEm: 'the only route.',
    intro:
      'The right structure depends on the size of the allocation, the family’s appetite for management, the tax position and how many decision-makers sit around the table.',
    table: {
      caption: 'Exhibit A · Typical routes for family capital',
      sideNote: 'General comparison only; structure is set with tax and legal counsel',
      columns: ['Route', 'Best suited to', 'Control', 'Points to weigh'],
      rows: [
        ['Direct single asset', 'Families wanting title and control', 'Full ownership and decision rights', 'Concentration, management, liquidity'],
        ['Direct portfolio', 'Larger or multi-asset programmes', 'Full ownership across assets', 'Diversification within a family office team'],
        ['Joint venture with sponsor', 'Families wanting partner expertise', 'Shared control under the JV terms', 'Alignment, promote, governance rights'],
        ['Programmatic / club deal', 'Multi-family offices and clubs', 'Co-investment alongside peers', 'Consensus decisions, exit coordination'],
        ['Fund or co-investment', 'Smaller allocations or diversification', 'Passive with limited rights', 'Fees, lock-up, blind-pool risk'],
        ['DST / fractional 1031', 'Deadline backstops or passive income', 'Passive beneficial interest', 'Illiquidity, no hold-period control'],
      ],
      note:
        'The table is a general comparison and not a recommendation. Structure, tax treatment and succession consequences depend on the family’s circumstances and must be settled with the family’s own tax counsel and attorneys. Murivest does not provide tax or legal advice and does not sponsor or sell securities.',
    },
  },
  {
    id: 'governance',
    variant: 'kv',
    eyebrow: 'Working With the Family',
    title: 'The brief comes from',
    titleEm: 'the investment policy.',
    intro:
      'A family office mandate works best when the decision rights are clear from the start. We document them alongside the investment brief so that everyone knows who decides and how.',
    rows: [
      {
        k: 'Who we work with',
        v: 'The principal, the chief investment officer or the family office executive, and where relevant the family investment committee. We do not go around an appointed adviser or committee to reach a family member.',
      },
      {
        k: 'The brief',
        v: 'Sector, market, asset size, income requirement, hold horizon, leverage, capital expenditure tolerance and exit assumptions — written and agreed before sourcing begins.',
      },
      {
        k: 'Decision rights',
        v: 'Named approvers for viewings, LOIs, offers, diligence spend and closing, together with the timeline for each. Where the family needs consensus, the mandate builds in the time for it.',
      },
      {
        k: 'Reporting',
        v: 'A written pipeline and transaction update at the agreed cadence, with a recommendation or rejection recorded for every opportunity reviewed, so the record does not depend on memory.',
      },
      {
        k: 'Fees',
        v: 'Agreed in writing before work begins, with any third-party fee payable in a transaction disclosed to the family. We do not accept undisclosed compensation from counterparties.',
      },
      {
        k: 'Adviser coordination',
        v: 'We work alongside the family’s tax counsel, attorney, qualified intermediary, lender and existing asset managers, and share analysis with them as the family directs.',
      },
    ],
  },
  {
    id: 'next-generation',
    variant: 'dark',
    eyebrow: 'Multi-Generational Thinking',
    title: 'Buy for the balance sheet',
    titleEm: 'you will hand over.',
    intro:
      'A family office holds property longer than almost any other investor. That changes what a good acquisition looks like: the asset must still make sense in ten or twenty years, after the current decision-makers have gone.',
    cards: [
      {
        title: 'Durable demand, not fashion',
        desc: 'We favour assets whose demand is structural — housing, logistics, necessity retail, essential services — over sectors carried by a single cycle of enthusiasm.',
      },
      {
        title: 'Conservative leverage',
        desc: 'Debt is matched to the asset’s income and the family’s liquidity needs, with refinancing risk modelled rather than assumed away.',
      },
      {
        title: 'Documented governance',
        desc: 'Mandate records, decision logs and closing reports are written so that a successor trustee or investment officer can follow what was bought, why and on what terms.',
      },
      {
        title: 'Exit optionality',
        desc: 'Every asset is assessed for the buyer pool at the likely hold horizon, including the possibility that the family decides to sell rather than hold until step-up.',
      },
      {
        title: 'Separating family and asset',
        desc: 'We encourage structures in which the property is managed on its own terms, so that a family liquidity need does not force a poorly timed sale.',
      },
      {
        title: 'Succession with tax counsel',
        desc: 'Basis step-up, trust ownership, entity planning and transfer timing are considered with the family’s tax counsel and attorneys — never assumed by us.',
      },
    ],
    quote:
      'The question is not what this building will be worth next year. It is whether your grandchildren will be glad the family still owns it.',
  },
  {
    id: 'process',
    variant: 'steps',
    eyebrow: 'How a Family Office Mandate Runs',
    title: 'A patient process,',
    titleEm: 'properly paced.',
    intro:
      'Family offices often move deliberately, and that is an advantage rather than a delay. We pace the work around the family’s decision rhythm without letting deadlines slip.',
    steps: [
      {
        step: '01',
        title: 'Portfolio and policy review',
        desc: 'We review existing holdings, the role of real estate in the family’s balance sheet, liquidity needs and the constraints set by the investment policy.',
      },
      {
        step: '02',
        title: 'Written brief and scope',
        desc: 'Criteria, mandate scope, fees, decision rights and reporting are documented. KYC/AML verification and NDA terms are completed.',
      },
      {
        step: '03',
        title: 'Sourcing and screening',
        desc: 'Off-market and brokered opportunities are tested against the brief, with quick rejections and clear reasoning so the family’s time is protected.',
      },
      {
        step: '04',
        title: 'Underwriting and execution',
        desc: 'Shortlisted opportunities are underwritten in detail, presented with downside cases, and coordinated through diligence, financing and closing.',
      },
    ],
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What does Murivest do for family offices?',
    answer:
      'We advise single- and multi-family offices on direct US commercial real estate by written mandate. That typically includes a portfolio and investment-policy review, a written acquisition brief, off-market and brokered sourcing, detailed underwriting, 1031 replacement property advisory, recapitalisations and disposal coordination, alongside the family’s own tax, legal and investment advisers.',
  },
  {
    question: 'Is Murivest a family office or a fund?',
    answer:
      'Neither. Murivest is a mandate-based commercial real estate advisory and sourcing firm. We act for one principal at a time, hold no proprietary inventory and manage no captive fund. We do not replace a family office’s investment team or its advisers; we add transaction capability and market access when a mandate calls for it.',
  },
  {
    question: 'What size of mandate do you accept from a family office?',
    answer:
      'There is no published minimum ticket. We consider mandates where the investment programme is large enough to support institutional-quality underwriting, diligence and reporting and fits our sector and market coverage. For smaller or first-time allocations, we will say plainly if a DST, syndication or another adviser is the more appropriate route.',
  },
  {
    question: 'Can you help consolidate scattered legacy holdings?',
    answer:
      'Yes. Consolidation is one of the most common family office mandates: reviewing small offices, strip retail, land and inherited properties, forming a hold-or-sell view on each, and sequencing disposals and reinvestment into fewer, better-governed assets. Where a 1031 exchange is appropriate, we coordinate with the family’s tax counsel and qualified intermediary.',
  },
  {
    question: 'How do you handle 1031 exchanges for families?',
    answer:
      'We source replacement properties and govern the 45- and 180-day deadlines alongside the family’s qualified intermediary and tax counsel. The exchange itself, identification mechanics and tax reporting remain with those professionals. We can also help the family evaluate a DST backstop where the deadline or the family’s management appetite calls for one.',
  },
  {
    question: 'Do you work directly with the family or through its advisers?',
    answer:
      'Both, as the family directs. We are comfortable working with a chief investment officer or family office executive, presenting to an investment committee, or supporting external advisers. We do not go around an appointed adviser or committee to reach a family member.',
  },
  {
    question: 'How is confidentiality handled?',
    answer:
      'KYC/AML verification and confidentiality terms are agreed before any asset-level disclosure. The family’s identity, portfolio and objectives are shared only with counterparties the family approves, under NDA where required and on a need-to-know basis. The family’s name is never used to market a transaction without its agreement.',
  },
  {
    question: 'How do we begin a conversation?',
    answer:
      'Submit a confidential enquiry through our contact page with the broad objective, existing holdings and timeline. We will arrange a briefing to test the fit and, if it makes sense, follow with a short written scope covering workstreams, fees, decision rights and reporting before any engagement begins.',
  },
];

const RELATED = [
  { label: 'Ultra High Net Worth', href: '/usa/investors/ultra-high-net-worth' },
  { label: 'All Investor Profiles', href: '/usa/investors' },
  { label: '1031 Exchange Advisory', href: '/usa/1031-exchange' },
  { label: 'Investment Criteria', href: '/usa/invest/criteria' },
  { label: 'Investor Mandates', href: '/usa/invest/mandates' },
  { label: 'High Net Worth', href: '/usa/investors/high-net-worth' },
];

const NOTICE =
  'This page is general information about Murivest’s advisory work with family offices. It is not tax, legal, accounting, investment or securities advice, and nothing here promises a return or an investment outcome. Structure, tax treatment and succession consequences depend on the family’s circumstances and must be settled with the family’s own tax counsel and attorneys. Murivest provides commercial real estate advisory and sourcing on a mandate-only basis under written scope, subject to KYC/AML verification and confidentiality.';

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

export default function FamilyOfficesPage() {
  return (
    <EditorialPage
      eyebrow="Family Offices"
      title="Patient capital."
      titleEm="Institutional execution."
      description="Mandate-based US commercial real estate advisory for single- and multi-family offices — direct acquisitions, portfolio consolidation, 1031 replacement sourcing and multi-generational investment governance."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="Direct answers to the questions family principals and their advisers ask before appointing Murivest."
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      jsonLd={jsonLd}
      midCtaAfter={3}
      midCtaTitle="A family office mandate should fit the family, not the market."
      midCtaEm="Start with the policy."
      midCtaLabel="Request a Confidential Briefing"
      midCtaHref="/usa/contact"
      primaryLabel="Request a Mandate"
      primaryHref="/usa/contact"
      secondaryLabel="Visit the Invest Platform"
      secondaryHref="/usa/invest"
      closingTitle="The right assets follow"
      closingEm="a clear family brief."
      closingDescription="Begin with a confidential briefing. We will review the portfolio, define the brief and decision rights, then bring only opportunities that fit the family’s horizon."
    />
  );
}
