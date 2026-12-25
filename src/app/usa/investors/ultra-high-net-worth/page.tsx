import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
  type EditorialStat,
} from '../../components/EditorialPage';

const BASE = 'https://murivest.com';
const PATH = '/usa/investors/ultra-high-net-worth';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Ultra High Net Worth | Bespoke US Real Estate Advisory | Murivest';
const DESCRIPTION =
  'Principal-level, highly confidential US commercial real estate advisory for ultra-high-net-worth individuals, family trusts and their advisers: bespoke acquisitions, recapitalisations, joint ventures, 1031 exchange sourcing and structuring coordination.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'ultra high net worth real estate advisory',
    'UHNW commercial real estate',
    'bespoke real estate advisory',
    'principal real estate investment',
    'family trust real estate',
    'confidential real estate acquisition',
    'UHNW 1031 exchange',
    'joint venture real estate advisory',
    'structured real estate investments',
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
  { name: 'Ultra High Net Worth', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: 'Principal-level', label: 'Engagements led directly by senior advisers' },
  { value: 'Bespoke', label: 'Scope written around one family or principal' },
  { value: 'NDA-gated', label: 'Identity disclosed only with approval' },
  { value: 'Adviser-led', label: 'Coordinated with your family office and counsel' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'overview',
    eyebrow: 'For Principals Who Value Discretion',
    title: 'Bespoke mandates for',
    titleEm: 'concentrated, patient capital.',
    paragraphs: [
      'At ultra-high-net-worth scale, real estate is rarely a product decision. It is a balance-sheet decision: how much of the family’s capital should sit in real assets, how the assets are held, who manages them, how they pass to the next generation and what liquidity exists if circumstances change. The transactions are larger and fewer, the confidentiality is tighter, and the advisers around the principal — family office, tax counsel, attorney, private bank — matter as much as the asset itself.',
      'Murivest advises ultra-high-net-worth principals, family trusts and their advisers on bespoke US commercial real estate mandates. That may be a large single acquisition, a portfolio or entity-level recapitalisation, a joint venture with an operating partner, a multi-asset 1031 exchange, or a structured position such as preferred equity alongside a sponsor. We do not run a standard product or a fund; we build the mandate around the principal’s objectives and the advice of their existing advisers.',
      'The firm is deliberately narrow. We hold no proprietary inventory, manage no captive fund and accept no undisclosed compensation from counterparties. We do not provide tax, legal, accounting or securities advice, and we do not act as a licensed US real estate broker or dealer. Our role is commercial real estate advisory, sourcing, underwriting and execution coordination, conducted with the discretion a principal expects and documented so that a family office or trustee can follow every decision.',
    ],
    atAGlance:
      'Principal-level US commercial real estate advisory for ultra-high-net-worth individuals, family trusts and their advisers. Bespoke mandates span large direct acquisitions, portfolios, recapitalisations, joint ventures, preferred equity and 1031 exchange sourcing — NDA-gated, written in scope and coordinated with the family’s own tax, legal and investment advisers.',
  },
  {
    id: 'archetypes',
    variant: 'cards',
    eyebrow: 'Mandate Archetypes',
    title: 'Six situations',
    titleEm: 'we are built for.',
    intro:
      'UHNW mandates vary widely, but they tend to fall into a small number of situations. Each is scoped individually and staffed so that the principal deals with senior advisers throughout.',
    cards: [
      {
        tag: 'Direct',
        title: 'Large single-asset acquisition',
        desc: 'A landmark multifamily, industrial, office or mixed-use asset in a primary market, sourced off-market or through a controlled process, underwritten with a full downside case and negotiated alongside the principal’s counsel.',
      },
      {
        tag: 'Portfolio',
        title: 'Portfolio or entity-level transaction',
        desc: 'Acquisition or disposal of a multi-asset portfolio or an entity holding real estate, including recapitalisations where the principal takes control, provides liquidity or buys out a partner.',
      },
      {
        tag: 'Structured',
        title: 'Preferred equity and rescue capital',
        desc: 'Structured positions alongside a sponsor or owner — preferred equity, mezzanine or rescue capital — with negotiated return, controls and exit rights analysed by the principal’s counsel.',
      },
      {
        tag: 'Partner',
        title: 'Joint ventures with operating partners',
        desc: 'Sourcing and vetting operating partners, comparing a joint venture with direct ownership, and coordinating the commercial terms that the principal’s attorney then documents.',
      },
      {
        tag: 'Tax-deferred',
        title: 'Multi-asset 1031 exchange',
        desc: 'Replacement property sourcing and deadline governance for substantial exchanges, including multi-property identification strategies and coordination with the qualified intermediary and tax counsel.',
      },
      {
        tag: 'Legacy',
        title: 'Consolidation and succession',
        desc: 'Reviewing scattered or inherited holdings and sequencing disposals, reinvestment or transfers so that the family’s real estate is simpler, better governed and ready for the next generation.',
      },
    ],
  },
  {
    id: 'discretion',
    variant: 'kv',
    eyebrow: 'Discretion and Process',
    title: 'Privacy is not an add-on.',
    titleEm: 'It is the operating model.',
    intro:
      'At this scale, a name or a mandate leaking into the market can change the price or end the opportunity. Our process is designed so that information moves only where the principal approves.',
    rows: [
      {
        k: 'Identity control',
        v: 'No property, counterparty or adviser is told the principal’s identity until the principal approves. Where appropriate, we approach the market through counsel or an approved entity.',
      },
      {
        k: 'NDA-gated from the first substantive step',
        v: 'Confidentiality terms and KYC/AML verification precede any detailed asset information. Data-room access is controlled, logged and limited to named individuals.',
      },
      {
        k: 'Senior-led engagement',
        v: 'The principal deals with senior advisers who own the relationship and the analysis, rather than being handed to a junior team after the mandate is signed.',
      },
      {
        k: 'Coordinated with existing advisers',
        v: 'The family office, tax counsel, attorney, private bank and existing investment advisers remain central. We provide the commercial analysis and market access they need to advise properly.',
      },
      {
        k: 'Decision record',
        v: 'Every opportunity reviewed is logged against the brief, including rejected situations and the reasons, so that trustees and successors can see how decisions were made.',
      },
      {
        k: 'No public marketing',
        v: 'We do not use the principal’s name, mandate or transactions in marketing or case studies without explicit written consent.',
      },
    ],
  },
  {
    id: 'structures',
    variant: 'table',
    eyebrow: 'Routes and Structures',
    title: 'The asset is only half',
    titleEm: 'the decision.',
    intro:
      'How a principal holds an asset affects control, tax, succession and liquidity. We compare routes in commercial terms, then the family’s tax counsel and attorney settle the structure.',
    table: {
      caption: 'Exhibit A · Typical routes for UHNW capital',
      sideNote: 'General comparison only; structure is set with tax and legal counsel',
      columns: ['Route', 'Control', 'Liquidity', 'Points to weigh'],
      rows: [
        ['Direct ownership', 'Full', 'Asset-dependent', 'Concentration, management, entity and trust planning'],
        ['Direct portfolio', 'Full across assets', 'Asset-by-asset', 'Diversification, operating complexity'],
        ['Joint venture', 'Shared under JV terms', 'Per exit provisions', 'Alignment, promote, governance, buy-out rights'],
        ['Preferred equity / structured', 'Contractual controls', 'Defined maturity or exit', 'Counterparty risk, subordination, enforcement'],
        ['Recapitalisation control', 'Control or blocking rights', 'Per recapitalisation terms', 'Debt, governance, sponsor legacy position'],
        ['DST / TIC / fund', 'Passive or limited', 'Illiquid; hold period fixed', 'Fees, lack of control, securities regulation'],
      ],
      note:
        'The table is a general comparison drawn for discussion and is not a recommendation or tax advice. Structure, tax treatment, succession and securities law consequences depend on the principal’s circumstances and must be settled with their own tax counsel and attorneys. Murivest does not sponsor or sell securities.',
    },
  },
  {
    id: 'advisers',
    variant: 'editorial',
    eyebrow: 'Working With the Family Office',
    title: 'We do not displace',
    titleEm: 'the advisers you already trust.',
    intro:
      'Most UHNW principals already have capable advisers. Our value is adding commercial real estate capability and market access to their work, not starting again.',
    paragraphs: [
      'For principals with a family office, we typically work as an extension of the investment team: screening sectors and markets, sourcing situations, preparing underwriting and coordinating execution, with reporting formatted for the family office and its investment committee. The family office keeps the relationship and the policy; we bring the deals, the analysis and the transaction capacity.',
      'For principals without a dedicated real estate function, we work directly with the principal and their existing tax and legal advisers, keeping the process clear and avoiding unnecessary complexity. In either case, the mandate letter sets out who decides, who is consulted and how the work is reported, so there is no ambiguity about authority.',
      'We are candid about what we do not do. We do not provide tax, legal, accounting, insurance or securities advice, and we do not act as a licensed US real estate broker or dealer. We do not sponsor or sell DSTs, funds or other securities. Where a transaction needs those services, we coordinate with the principal’s appointed US professionals, and we are comfortable saying when another route would serve the principal better.',
    ],
    cards: [
      {
        title: 'One brief, shared with your advisers',
        desc: 'The written brief is agreed with the principal and shared with the family office or advisers who need it, so everyone is testing the same standard.',
      },
      {
        title: 'Analysis your advisers can use',
        desc: 'Underwriting, rent and market evidence, capex estimates and downside cases are prepared to be handed to the principal’s tax counsel, attorney and lender without rework.',
      },
      {
        title: 'No product to place',
        desc: 'We do not own inventory or manage a fund. There is no book to clear and no incentive to recommend a transaction that fails the brief.',
      },
    ],
  },
  {
    id: 'governance',
    variant: 'dark',
    eyebrow: 'Conduct and Confidentiality',
    title: 'Trusted with the balance sheet,',
    titleEm: 'accountable to the brief.',
    intro:
      'Principal-level advisory depends on trust, and trust depends on legible boundaries. These commitments are written into every UHNW mandate.',
    cards: [
      {
        title: 'Written scope and fees',
        desc: 'Scope, fee basis, authority, reporting and confidentiality are agreed in writing before work begins. No undisclosed compensation is accepted from any counterparty.',
      },
      {
        title: 'One principal at a time',
        desc: 'We do not represent both buyer and seller on the same transaction and do not act for a competing bidder on an asset we are sourcing for a principal.',
      },
      {
        title: 'Conflicts disclosed',
        desc: 'Any existing relationship that touches a mandate is disclosed before work begins, and we step back where the conflict cannot be managed cleanly.',
      },
      {
        title: 'No guaranteed outcomes',
        desc: 'We commit to process, candour and coordination — not to a return, an IRR or a closing. Projections are estimates based on stated assumptions, not promises.',
      },
      {
        title: 'Clear advisory boundary',
        desc: 'We provide commercial real estate advisory and sourcing only. Tax, legal, accounting, insurance and securities advice remain with the principal’s appointed US professionals.',
      },
      {
        title: 'KYC/AML and sanctions',
        desc: 'Verification of the principal, entities and beneficial owners is completed before confidential disclosure, in line with applicable requirements.',
      },
    ],
    quote:
      'At this scale the question is rarely whether an asset is good. It is whether it belongs on your balance sheet, at this price, with these partners, for this generation.',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What does Murivest do for ultra-high-net-worth clients?',
    answer:
      'We advise UHNW principals, family trusts and their advisers on bespoke US commercial real estate mandates by written scope. That can include large single-asset acquisitions, portfolios, entity-level recapitalisations, joint ventures, preferred equity and structured positions, multi-asset 1031 exchange sourcing and legacy consolidation — with NDA-gated confidentiality throughout.',
  },
  {
    question: 'How is a UHNW mandate different from a standard acquisition mandate?',
    answer:
      'The work is more tailored and more confidential. Engagements are led by senior advisers, the brief is built around the principal’s balance sheet and existing advisers, identity may be withheld until the principal approves disclosure, and transactions often involve structuring, recapitalisation or joint-venture questions rather than a simple purchase.',
  },
  {
    question: 'Is Murivest a family office, fund or broker?',
    answer:
      'None of these. Murivest is a mandate-based commercial real estate advisory and sourcing firm. We do not manage a fund, sponsor securities, hold proprietary inventory or act as a licensed US real estate broker or dealer. We work alongside the principal’s family office, tax counsel, attorney and other advisers, not in place of them.',
  },
  {
    question: 'Can you keep our identity confidential?',
    answer:
      'Yes. Identity is not disclosed to counterparties, owners or brokers until the principal approves. Where appropriate we approach the market through counsel or an approved entity, and confidentiality terms and KYC/AML verification precede any detailed asset information. We do not use a principal’s name in marketing without explicit written consent.',
  },
  {
    question: 'Do you advise on preferred equity and recapitalisations?',
    answer:
      'We source and analyse structured situations — preferred equity, mezzanine, rescue capital and recapitalisations — and advise on the commercial terms, risks and alignment. Drafting of the legal documents, enforcement rights and tax treatment remain with the principal’s attorney and tax counsel, and we coordinate with them through negotiation.',
  },
  {
    question: 'Can you coordinate a large 1031 exchange?',
    answer:
      'Yes. For substantial exchanges we source replacement properties and govern the 45- and 180-day deadlines alongside the principal’s qualified intermediary and tax counsel, including multi-property identification strategies. The exchange mechanics, tax analysis and reporting remain with those professionals; Murivest does not act as a qualified intermediary or give tax advice.',
  },
  {
    question: 'How are your fees structured?',
    answer:
      'Fees are agreed in writing before work begins, tailored to the scope and typically combining a retainer with success-based elements or a fixed-scope fee. Every component is set out in the mandate letter. We do not accept undisclosed compensation from sellers, sponsors or lenders, and any third-party fee payable in a transaction is disclosed to the principal.',
  },
  {
    question: 'How do we begin a conversation?',
    answer:
      'Contact us confidentially through our contact page, or through your family office or adviser if you prefer. We will arrange a private briefing to understand the objective and constraints and, if the fit is right, propose a short written scope covering workstreams, fees, decision rights, reporting and confidentiality.',
  },
];

const RELATED = [
  { label: 'Family Offices', href: '/usa/investors/family-offices' },
  { label: 'High Net Worth', href: '/usa/investors/high-net-worth' },
  { label: '1031 Exchange Advisory', href: '/usa/1031-exchange' },
  { label: 'Advisory Services', href: '/usa/advisory' },
  { label: 'Investment Mandates', href: '/usa/invest/mandates' },
  { label: 'All Investor Profiles', href: '/usa/investors' },
];

const NOTICE =
  'This page is general information about Murivest’s advisory work with ultra-high-net-worth principals. It is not tax, legal, accounting, investment or securities advice, is not an offer to sell or a solicitation to buy any security, and nothing here promises a return or an investment outcome. Structure, tax treatment and succession consequences depend on the principal’s circumstances and must be settled with their own tax counsel and attorneys. Murivest provides commercial real estate advisory and sourcing on a mandate-only basis under written scope, subject to KYC/AML verification and confidentiality.';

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

export default function UltraHighNetWorthPage() {
  return (
    <EditorialPage
      eyebrow="Ultra High Net Worth"
      title="Bespoke mandates for"
      titleEm="concentrated, patient capital."
      description="Principal-level, highly confidential US commercial real estate advisory for ultra-high-net-worth individuals, family trusts and their advisers — direct acquisitions, recapitalisations, joint ventures, structured positions and 1031 exchange sourcing."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="Direct answers to the questions principals, family offices and their advisers ask before appointing Murivest."
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      jsonLd={jsonLd}
      midCtaAfter={3}
      midCtaTitle="A principal-level mandate begins with a private conversation."
      midCtaEm="No obligation, no exposure."
      midCtaLabel="Request a Confidential Briefing"
      midCtaHref="/usa/contact"
      primaryLabel="Request a Mandate"
      primaryHref="/usa/contact"
      secondaryLabel="Explore Advisory Services"
      secondaryHref="/usa/advisory"
      closingTitle="Bring the objective."
      closingEm="We will build the mandate around it."
      closingDescription="Begin with a confidential briefing, directly or through your family office or adviser. We will map the objective, the constraints and the decision rights, then propose a short written scope."
    />
  );
}
