import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
} from '../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/portfolio';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Mandate Portfolio — Selected Transactions & Mandates | Murivest USA';
const DESCRIPTION =
  'An overview of the kinds of commercial real estate mandates Murivest runs across the United States — dispositions, acquisitions, recapitalisations and developer mandates — and the governance standards applied to every one.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'Murivest mandate portfolio',
    'commercial real estate advisory mandates USA',
    'selected transactions commercial real estate',
    'disposition mandate examples',
    'acquisition mandates real estate',
    'real estate advisory governance',
    'commercial real estate case studies',
    'Murivest USA portfolio',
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
  { name: 'Portfolio', path: PATH },
];

const STATS = [
  { value: '4 Mandate Types', label: 'Disposition, acquisition, capital, development' },
  { value: 'Confidential', label: 'Client names and terms never published' },
  { value: 'Composite Only', label: 'Illustrative archetypes, not disclosures' },
  { value: 'Written Scope', label: 'Every engagement documented' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'mandates',
    eyebrow: 'A Portfolio of Mandates',
    title: 'We publish the discipline,',
    titleEm: 'not the client list.',
    variant: 'editorial',
    paragraphs: [
      'Most advisory firms publish transactions only when a client agrees, and many clients never do. Commercial real estate owners are private by nature, and an adviser who trades on a client’s name to win the next mandate will not keep the first. Murivest does not publish client identities, specific transaction values or returns.',
      'What we can publish is the shape of the work: the kinds of mandates we accept, the geographies and asset classes they cover, and the standards of preparation and governance applied to each. This portfolio page sets out those mandate archetypes and the operating model behind them.',
      'Every profile on this page is an illustrative composite drawn from the kinds of briefs Murivest is built to handle. None is a client disclosure, a completed transaction or a promise of future results. Actual mandates, where disclosed with consent, are described in the relevant confidential materials only.',
    ],
    atAGlance:
      'Murivest accepts mandates in four broad categories: sell-side disposition, buy-side acquisition, capital and recapitalisation, and developer advisory. Engagements are fee-based, governed by a written scope, subject to KYC/AML verification and confidentiality, and coordinated with appropriately licensed US professionals.',
  },
  {
    id: 'archetypes',
    eyebrow: 'Mandate Archetypes',
    title: 'The work we are',
    titleEm: 'built to do.',
    intro:
      'Each archetype below describes a recurring brief. The specifics differ, but the method — diagnose, prepare, target, execute — does not.',
    variant: 'cards',
    cards: [
      {
        tag: 'Disposition',
        title: 'Single-Asset Exit',
        desc: 'Positioning and selling one stabilised or transitional asset through a confidential process — reconciling financials, targeting a short list of qualified buyers and managing diligence to closing.',
      },
      {
        tag: 'Disposition',
        title: 'Portfolio Transition',
        desc: 'A multi-asset sale or sequenced 1031 transition where the order of closings, tax attributes and buyer depth must be coordinated as one programme.',
      },
      {
        tag: 'Acquisition',
        title: 'Buy-Side Sourcing',
        desc: 'A written acquisition brief translated into a targeted search for off-market and pre-market assets, with screening, underwriting summaries and owner introductions.',
      },
      {
        tag: 'Capital',
        title: 'Recapitalisation',
        desc: 'Preferred equity, mezzanine or JV capital sourced and structured to fund a business plan, resolve a maturity or return capital without a full sale.',
      },
      {
        tag: 'Development',
        title: 'Developer Mandate',
        desc: 'Site sourcing, land advisory and joint-venture capital preparation for developers, running from sourcing brief through term sheet and closing.',
      },
      {
        tag: '1031',
        title: 'Exchange Coordination',
        desc: 'Replacement property sourcing and deadline governance for owners undertaking a 1031 exchange into US multifamily apartments, alongside their QI and tax counsel.',
      },
    ],
  },
  {
    id: 'allocation',
    eyebrow: 'Mandate Mix',
    title: 'Where our mandates sit.',
    intro:
      'The table is an illustrative representation of the mandate types and parameters we work across. It is not a record of historical transaction volume.',
    variant: 'table',
    table: {
      caption: 'Exhibit A · Illustrative Mandate Parameters',
      sideNote: 'Illustrative only · not transaction data',
      columns: ['Mandate type', 'Typical asset profile', 'Typical ticket or value', 'Primary counterparty'],
      rows: [
        ['Single-asset disposition', 'Multifamily, industrial, retail, office, net lease', '$5m – $60m asset value', 'Owner or sponsor'],
        ['Portfolio disposition', '2–20 assets across one or more states', '$25m – $250m+ aggregate', 'Institutional or family owner'],
        ['Buy-side sourcing', 'Stabilised, value-add or opportunistic', '$2m – $50m equity', 'Investor or family office'],
        ['Recapitalisation', 'Transitional or maturing asset requiring capital', '$3m – $40m capital', 'Owner or sponsor'],
        ['Development site or land', 'Multifamily, BTR, industrial, mixed-use', 'Site-specific', 'Developer'],
        ['JV / preferred equity', 'Ground-up or heavy repositioning', '$5m – $50m equity', 'Developer or sponsor'],
      ],
      note: 'Illustrative only. Figures describe indicative mandate parameters, not actual transactions, performance or available opportunities. Murivest does not publish client names, deal terms or returns without consent.',
    },
  },
  {
    id: 'governance',
    eyebrow: 'How Every Mandate Runs',
    title: 'The operating standard',
    titleEm: 'behind the portfolio.',
    variant: 'kv',
    rows: [
      {
        k: 'Written mandate',
        v: 'Every engagement begins with a written scope: objectives, deliverables, decision gates, fees, exclusions and confidentiality terms. No work starts before it is signed.',
      },
      {
        k: 'KYC/AML first',
        v: 'We verify the identity and beneficial ownership of clients and counterparties before sharing confidential information or opening a process.',
      },
      {
        k: 'One senior principal',
        v: 'Each mandate is led by a senior principal who is accountable for the work, the process and the relationship — not handed to a junior team after signing.',
      },
      {
        k: 'Conflicts disclosed',
        v: 'Any relationship that could affect our independence is disclosed in writing before acceptance. Where a conflict cannot be managed, we decline the mandate.',
      },
      {
        k: 'Adviser-coordinated',
        v: 'We work alongside the client’s counsel, tax adviser, lender, qualified intermediary and licensed broker as the transaction requires. We do not replace them or give their advice.',
      },
      {
        k: 'No outcome guarantees',
        v: 'We commit to preparation, process and candour. We do not promise price, timing, financing, approvals or returns, because those depend on markets and third parties.',
      },
    ],
  },
  {
    id: 'reporting',
    eyebrow: 'Reporting & Review',
    title: 'How progress is',
    titleEm: 'made visible.',
    intro:
      'A mandate without clear reporting becomes a black box. Clients should always know what has been done, what is outstanding and what decisions are needed.',
    variant: 'steps',
    steps: [
      {
        step: '01',
        title: 'Engagement Letter & Plan',
        desc: 'At the start, a written work plan sets milestones, owners and dates for each phase of the mandate.',
      },
      {
        step: '02',
        title: 'Weekly or Biweekly Updates',
        desc: 'Written status updates cover buyer or capital activity, diligence items, issues and decisions required, with a simple red/amber/green view.',
      },
      {
        step: '03',
        title: 'Decision Gate Memos',
        desc: 'At each key decision — launch, shortlist, offer selection, term sheet — a concise memo sets out the options, evidence and recommendation.',
      },
      {
        step: '04',
        title: 'Post-Closing Review',
        desc: 'After closing, a short review captures what worked, what did not and any lessons for future mandates or the client’s next transaction.',
      },
    ],
  },
  {
    id: 'disclosure',
    eyebrow: 'Confidentiality',
    title: 'Why the portfolio',
    titleEm: 'is described, not listed.',
    variant: 'dark',
    paragraphs: [
      'Our clients do not hire us so their name can appear on a website. They hire us to run a confidential, disciplined process that protects their interests. Publishing specific transactions without consent would breach that trust and, in many cases, the confidentiality agreements we have signed.',
      'So this page describes the practice rather than claiming a track record. If you would like to understand our experience in a specific asset class, market or transaction type, we will discuss relevant, anonymised mandate experience in a confidential briefing.',
    ],
    cards: [
      {
        title: 'No Client Names',
        desc: 'We do not publish client identities or identifying details of their assets without written consent.',
      },
      {
        title: 'No Performance Claims',
        desc: 'We do not publish or imply returns, multiples or success rates. Past outcomes are not indicative of future results.',
      },
      {
        title: 'No Invented Case Studies',
        desc: 'The archetypes on this page are clearly labelled as illustrative composites. We do not dress them up as completed deals.',
      },
    ],
    quote:
      'Confidentiality is not what we do instead of marketing. It is part of the service our clients are paying for.',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What is the Murivest mandate portfolio?',
    answer:
      'This page describes the types of commercial real estate mandates Murivest accepts and the governance standards applied to them. It does not list client names or specific transactions, because we do not publish confidential client information without consent.',
  },
  {
    question: 'Can I see Murivest’s past transactions or track record?',
    answer:
      'We do not publish specific transactions or performance claims on the website. In a confidential briefing we can discuss relevant, anonymised experience in a particular asset class, market or mandate type, subject to confidentiality obligations.',
  },
  {
    question: 'Are the mandates described on this page real?',
    answer:
      'The archetypes on this page are illustrative composites drawn from the kinds of briefs Murivest is built to handle. They are not client disclosures, completed transactions or live opportunities, and should not be relied on as such.',
  },
  {
    question: 'What types of clients does Murivest work with?',
    answer:
      'Owners and sponsors of US commercial real estate, institutional investors and fund managers, family offices, private principals, developers and certain cross-border investors. All clients are subject to KYC/AML verification and a written mandate.',
  },
  {
    question: 'What is the minimum size of mandate Murivest accepts?',
    answer:
      'There is no fixed minimum, but the mandate must justify senior principal involvement and a rigorous process. As an indication, buy-side or recapitalisation mandates typically involve equity of several million dollars and sell-side mandates typically involve assets of $5 million or more, though smaller situations are considered case by case.',
  },
  {
    question: 'How are mandates governed?',
    answer:
      'Each mandate is led by a senior principal, documented in a written scope, subject to KYC/AML verification, reported on a regular written cadence and evaluated at defined decision gates. Conflicts are disclosed in writing and managed or declined.',
  },
  {
    question: 'Does Murivest guarantee outcomes?',
    answer:
      'No. We commit to preparation, process and candour. Prices, timing, financing, approvals and returns depend on market conditions and third parties and are never guaranteed.',
  },
  {
    question: 'How do I discuss a possible mandate?',
    answer:
      'Contact us for a confidential briefing. We will discuss your objectives, the asset or requirement, and whether Murivest is well placed to help. If we are not, we will say so and, where appropriate, point you toward the right type of adviser.',
  },
];

const RELATED = [
  { label: 'Deal Desk', href: '/usa/deals' },
  { label: 'Owners', href: '/usa/owners' },
  { label: 'Developers', href: '/usa/developers' },
  { label: 'Investment Sales', href: '/usa/investment-sales' },
  { label: 'Submit a Deal', href: '/usa/submit-a-deal' },
];

const NOTICE =
  'This page is general information and is not tax, legal, accounting or investment advice. Mandate profiles are illustrative composites, not client disclosures, completed transactions or offers. Murivest does not publish client names, terms or performance figures without consent. All engagements are subject to written scope, KYC/AML verification, confidentiality and market conditions, and no price, timing, return or outcome is guaranteed.';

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

export default function PortfolioPage() {
  return (
    <EditorialPage
      eyebrow="Mandate Portfolio"
      title="We publish the discipline,"
      titleEm="not the client list."
      description="Murivest runs commercial real estate mandates across the United States — dispositions, buy-side sourcing, recapitalisations, developer advisory and 1031 coordination. This page sets out the mandate archetypes and the governance standard applied to every one."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="Your mandate would be"
      closingEm="one of a few, not one of hundreds."
      closingDescription="Share your requirement in confidence. We will explain how Murivest would approach it and whether we are the right adviser for the work."
      primaryLabel="Request a Confidential Briefing"
      primaryHref="/usa/contact"
      secondaryLabel="Submit an Opportunity"
      secondaryHref="/usa/submit-a-deal"
      jsonLd={jsonLd}
      midCtaAfter={2}
      midCtaTitle="Confidentiality is part"
      midCtaEm="of the advice."
      midCtaLabel="Arrange a Briefing"
      midCtaHref="/usa/contact"
    />
  );
}
