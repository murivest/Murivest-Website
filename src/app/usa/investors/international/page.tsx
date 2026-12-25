import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
  type EditorialStat,
} from '../../components/EditorialPage';

const BASE = 'https://murivest.com';
const PATH = '/usa/investors/international';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'International Investors | US Commercial Real Estate | Murivest';
const DESCRIPTION =
  'Mandate-based US commercial real estate advisory for non-US family offices, institutions, funds and private principals: market entry, acquisition and disposition sourcing, FIRPTA-aware coordination with specialist counsel and cross-border structuring support.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'international real estate investors USA',
    'foreign investors US commercial real estate',
    'non-US family office real estate',
    'FIRPTA aware advisory',
    'cross-border real estate investment',
    'US real estate for overseas investors',
    'sovereign wealth real estate USA',
    'international commercial real estate advisory',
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
  { name: 'International', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: 'Cross-border', label: 'Non-US capital entering or expanding in the US' },
  { value: 'FIRPTA-aware', label: 'Withholding and entity coordination via counsel' },
  { value: '40+ Markets', label: 'US metro coverage for market entry' },
  { value: 'Mandate-only', label: 'Written scope, KYC/AML and confidentiality' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'overview',
    eyebrow: 'US Real Estate for Global Capital',
    title: 'Enter the market',
    titleEm: 'with the structure settled first.',
    paragraphs: [
      'The United States remains the deepest, most transparent commercial real estate market in the world, and international capital continues to treat it as a core allocation. But the gap between a good asset and a good net outcome for a non-US investor is wider than for a domestic one. Entity choice, withholding, treaty position, financing, reporting and the interaction with home-country tax can each change the result — and the order in which they are addressed matters.',
      'Murivest advises non-US family offices, institutions, funds, sovereign and private principals on entering, expanding within, or repositioning their US commercial real estate exposure. We focus on the commercial side — market selection, sourcing, underwriting, negotiation and execution coordination — and insist that the cross-border tax and legal architecture is settled by specialist advisers before a transaction is committed. Our role is to give those advisers the transaction facts and commercial analysis they need.',
      'Engagements are mandate-based, written in scope and conducted in English with clear reporting. KYC/AML verification is completed on the investor, its beneficial owners and the source of funds before any confidential or asset-level information is exchanged. We do not provide tax, legal, accounting or securities advice, and we do not act as a licensed US broker or dealer; where those services are needed we coordinate with the investor’s specialist US and home-country advisers.',
    ],
    atAGlance:
      'Mandate-based US commercial real estate advisory for non-US investors: market-entry strategy, written acquisition criteria, off-market and brokered sourcing, underwriting and execution coordination, with FIRPTA, entity and withholding matters addressed by specialist counsel before commitment.',
  },
  {
    id: 'investors',
    variant: 'cards',
    eyebrow: 'Who We Advise',
    title: 'Five sources of',
    titleEm: 'cross-border capital.',
    intro:
      'The profile of the investor determines the brief: a sovereign fund and a single-family office need very different pacing, governance and reporting.',
    cards: [
      {
        tag: 'Family capital',
        title: 'Non-US family offices',
        desc: 'Single- and multi-family offices entering the US or consolidating existing holdings, typically seeking direct ownership, durable income and governance their successors can inherit.',
      },
      {
        tag: 'Institutional',
        title: 'Institutions and sovereign funds',
        desc: 'Pension funds, endowments, insurance capital and sovereign investors building programmatic US allocations with written mandates, institutional reporting and committee-level governance.',
      },
      {
        tag: 'Funds',
        title: 'Regional fund managers and sponsors',
        desc: 'Non-US managers seeking US co-investment, joint-venture partners or direct asset exposure, and sponsors seeking US capital or operating partners for their own projects.',
      },
      {
        tag: 'Private clients',
        title: 'Private principals and trusts',
        desc: 'Qualified private investors and trusts making a first or significant direct US acquisition, 1031 exchange (where eligible) or structured investment, with a preference for discretion.',
      },
      {
        tag: 'Diaspora',
        title: 'US-connected international families',
        desc: 'Families with US residency, citizenship or existing US property seeking to expand, reorganise or exit holdings across borders without losing sight of the US and home-country consequences.',
      },
    ],
  },
  {
    id: 'structures',
    variant: 'table',
    eyebrow: 'Cross-Border Considerations',
    title: 'The commercial case is',
    titleEm: 'only part of the decision.',
    intro:
      'The table outlines the questions that must be answered before a non-US investor commits. None of it is tax or legal advice: the answers belong to the investor’s specialist counsel.',
    table: {
      caption: 'Exhibit A · Issues to settle before committing',
      sideNote: 'General orientation only — not tax or legal advice',
      columns: ['Issue', 'Why it matters', 'Who advises', 'Murivest role'],
      rows: [
        ['Entity structure', 'Determines liability, tax and reporting position', 'US and home-country tax counsel', 'Provide transaction facts and timeline'],
        ['FIRPTA', 'Withholding applies on disposition unless an exception or certificate applies', 'US tax counsel', 'Coordinate closing and certificate timing'],
        ['Financing', 'US lenders apply their own withholding, KYC and structure rules', 'Lender and finance counsel', 'Lender introductions and coordination'],
        ['Treaty position', 'Home-country treatment and treaty benefits affect net return', 'Home-country tax adviser', 'Share transaction and income data'],
        ['Reporting and filings', 'US and home-country filings arise from ownership and disposals', 'Accountants and tax counsel', 'Supply closing and income information'],
        ['Banking and funds flow', 'Source-of-funds and sanctions checks are required before closing', 'Banks and compliance advisers', 'KYC/AML coordination and escrow logistics'],
      ],
      note:
        'The table is a general orientation for discussion only. It is not tax, legal or financial advice. Tax treatment, withholding, treaty benefits, reporting and entity consequences depend on the investor’s facts and jurisdiction and must be addressed by the investor’s specialist US and home-country advisers before any commitment.',
    },
  },
  {
    id: 'firpta',
    variant: 'kv',
    eyebrow: 'FIRPTA and Withholding',
    title: 'The withholding question',
    titleEm: 'is answered before the sale.',
    intro:
      'FIRPTA is the single most common source of avoidable leakage for non-US owners. It is manageable, but only if it is planned before the disposition — not discovered at closing.',
    rows: [
      {
        k: 'What FIRPTA is',
        v: 'The Foreign Investment in Real Property Tax Act: dispositions of US real property interests by foreign persons are generally subject to statutory withholding unless an exception or a withholding certificate applies. The investor’s US tax counsel determines how the rules apply.',
      },
      {
        k: 'Why timing matters',
        v: 'Withholding is collected at closing by the buyer or escrow. Planning an exception, a withholding certificate, instalment treatment or a like-kind exchange before closing is far easier than recovering funds afterwards.',
      },
      {
        k: 'Entity and ownership planning',
        v: 'The choice between direct ownership, a US entity, a blocker or a treaty-favoured structure is made with tax counsel before acquisition, because unwinding a structure later can be costly.',
      },
      {
        k: 'Financing interaction',
        v: 'US lenders have their own KYC, sanctions, source-of-funds and structure requirements. Loan sizing and documentation should be tested against the ownership structure before the investor bids.',
      },
      {
        k: 'Reporting and compliance',
        v: 'US tax filings, information returns and home-country reporting flow from ownership and disposals. We provide closing statements and transaction data to the investor’s accountants and counsel to support them.',
      },
      {
        k: 'Our boundary',
        v: 'Murivest does not give tax or legal advice and does not act as a qualified intermediary, escrow agent or broker-dealer. We coordinate the commercial transaction so that the investor’s specialist advisers can address these questions on time.',
      },
    ],
  },
  {
    id: 'markets',
    variant: 'editorial',
    eyebrow: 'Market Entry and Selection',
    title: 'Start with liquidity,',
    titleEm: 'then narrow to the thesis.',
    intro:
      'Most international investors are best served by entering through markets where the lender, buyer and tenant pools are deep, then narrowing to the sectors and submarkets that fit their objectives.',
    paragraphs: [
      'A first US acquisition should prioritise transparency and liquidity: an asset where rents can be evidenced from comparable transactions, where debt is available from more than one lender, and where a broad buyer pool exists at exit. That usually means primary or established Sun Belt metropolitan areas — not because they are fashionable, but because the evidence base is deeper and the downside more legible.',
      'Once the market is chosen, sector selection follows the investor’s horizon and income requirement. Multifamily and industrial logistics are the most accessible entry points for cross-border capital because of consistent agency and bank financing, institutional operators and deep exit liquidity. Office, retail and data centres are more selective and demand a specific thesis, careful capex analysis and local operating capability.',
      'We also advise on the practicalities that derail cross-border transactions: the timetable for entity formation, bank account opening, source-of-funds verification and lender KYC; the difference between US and home-country due diligence expectations; and the need for a local operator or property manager who can report in a format the investor and its advisers can use.',
    ],
    cards: [
      {
        title: 'Multifamily and residential rental',
        desc: 'The deepest institutional debt market and buyer pool in the US, with professional operators and a clear income profile — often the first US allocation for offshore family capital.',
      },
      {
        title: 'Industrial and logistics',
        desc: 'Long-lease industrial assets with credit tenants appeal to investors seeking durable income, though site access, power, reversion and tenant concentration require careful underwriting.',
      },
      {
        title: 'Selective office, retail and specialised',
        desc: 'Considered where the investor has a specific thesis and local operating capability. Capex, rollover and financing windows are usually the binding constraints.',
      },
    ],
  },
  {
    id: 'governance',
    variant: 'dark',
    eyebrow: 'Cross-Border Conduct',
    title: 'One standard,',
    titleEm: 'wherever the capital comes from.',
    intro:
      'International investors are often offered a lower standard because of distance and language. We apply the same mandate, verification and disclosure discipline to every investor.',
    cards: [
      {
        title: 'Written mandate and fees',
        desc: 'Scope, fee basis, authority, reporting and confidentiality are agreed in writing before work begins. No undisclosed compensation is accepted from any counterparty.',
      },
      {
        title: 'KYC/AML and sanctions',
        desc: 'Verification of the investor, beneficial owners and source of funds is completed before confidential disclosure, alongside sanctions and politically exposed person checks.',
      },
      {
        title: 'Specialist counsel coordination',
        desc: 'We work with the investor’s US and home-country tax and legal advisers and will not substitute our commercial view for their advice on structure, withholding or reporting.',
      },
      {
        title: 'No proprietary inventory',
        desc: 'We do not sell our own assets or prioritise a captive fund. Every recommendation is tested against the investor’s written brief and nothing else.',
      },
      {
        title: 'One principal at a time',
        desc: 'We do not represent both buyer and seller on the same transaction, and we do not act for a competing bidder on an asset we are sourcing for a principal.',
      },
      {
        title: 'Clear reporting',
        desc: 'Reporting is in English, to an agreed format and cadence, with market evidence and downside analysis so that an investor abroad can follow the decision with confidence.',
      },
    ],
    quote:
      'Cross-border capital does not need a different kind of adviser. It needs one that explains the market clearly and knows where its own remit ends.',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'Does Murivest advise non-US investors on US real estate?',
    answer:
      'Yes. We advise non-US family offices, institutions, funds, sovereign and private principals on entering, expanding within or repositioning their US commercial real estate exposure. Our work covers the commercial side — market selection, sourcing, underwriting, negotiation and execution coordination — while tax, legal and withholding matters are addressed by the investor’s specialist US and home-country advisers.',
  },
  {
    question: 'What is FIRPTA and how does it affect me?',
    answer:
      'FIRPTA is the Foreign Investment in Real Property Tax Act. Under it, dispositions of US real property interests by foreign persons are generally subject to statutory withholding unless an exception or a withholding certificate applies. The rules are fact-specific. Your US tax counsel should determine your position before you acquire or sell, and we will coordinate the transaction facts and closing timetable they need.',
  },
  {
    question: 'Can you advise on the best entity structure for a non-US investor?',
    answer:
      'No. Entity and structuring advice is tax and legal advice, which Murivest does not provide. We work with your US and home-country counsel to understand the structure they recommend, and we flag commercial or financing issues that may affect it — for example, lender KYC requirements or the timetable for forming an entity and opening US bank accounts.',
  },
  {
    question: 'Can non-US investors use a 1031 exchange?',
    answer:
      'Non-US persons may be able to use a 1031 exchange when selling US real property and buying US replacement property, but FIRPTA withholding, entity structure and home-country tax treatment require specialist advice. Foreign real property and US real property are not like-kind to each other. We can source replacement properties and govern deadlines alongside your qualified intermediary and tax counsel.',
  },
  {
    question: 'Which US markets do you recommend for first-time international investors?',
    answer:
      'First acquisitions are usually best placed in markets with transparent rent evidence, multiple debt sources and a deep exit buyer pool — typically primary and established Sun Belt metropolitan areas. Multifamily and industrial logistics are common entry points. We still test the specific asset and submarket; the recommendation is never based on a city headline alone.',
  },
  {
    question: 'How do you handle KYC/AML and source-of-funds checks?',
    answer:
      'We verify the identity of the investor and its beneficial owners, sanctions and politically exposed person status, and source of funds at a high level before any confidential or asset-level information is exchanged. Lenders, banks and counsel will carry out their own checks, and we coordinate the documentation and timetable so that verification does not hold up closing.',
  },
  {
    question: 'Do you provide reporting in languages other than English?',
    answer:
      'Our written reporting and mandate documentation are in English. Where an investor’s advisers or family members work in another language, we will work with the investor’s appointed advisers to ensure the analysis and recommendations are understood, and we are happy to explain materials on calls in plain terms.',
  },
  {
    question: 'How do we begin?',
    answer:
      'Submit a confidential enquiry through our contact page describing your jurisdiction, the type of capital, the sectors and markets of interest and the likely timeline. We will arrange a briefing to test the fit and, if appropriate, propose a written scope covering workstreams, fees, reporting and coordination with your advisers.',
  },
];

const RELATED = [
  { label: 'International Advisory', href: '/usa/international' },
  { label: 'International: Europe', href: '/usa/international/europe' },
  { label: 'International: Middle East', href: '/usa/international/middle-east' },
  { label: 'International: Asia', href: '/usa/international/asia' },
  { label: '1031 Exchange Advisory', href: '/usa/1031-exchange' },
  { label: 'All Investor Profiles', href: '/usa/investors' },
];

const NOTICE =
  'This page is general information about Murivest’s advisory work with international investors. It is not tax, legal, accounting, investment or securities advice, is not an offer to sell or a solicitation to buy any security, and nothing here promises a return or an investment outcome. FIRPTA, treaty, entity, withholding and reporting consequences depend on the investor’s facts and jurisdiction and must be addressed by the investor’s specialist US and home-country advisers before any commitment. Murivest provides commercial real estate advisory and sourcing on a mandate-only basis under written scope, subject to KYC/AML and sanctions verification and confidentiality.';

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

export default function InternationalInvestorsPage() {
  return (
    <EditorialPage
      eyebrow="International Investors"
      title="US real estate,"
      titleEm="with the structure settled first."
      description="Mandate-based US commercial real estate advisory for non-US family offices, institutions, funds and private principals — market entry, sourcing, underwriting and execution coordination, with FIRPTA and entity matters addressed by specialist counsel before commitment."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="Direct answers to the questions international investors and their advisers ask before entering or expanding in the US market."
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      jsonLd={jsonLd}
      midCtaAfter={3}
      midCtaTitle="Start with the structure and the brief."
      midCtaEm="The market will follow."
      midCtaLabel="Request a Confidential Briefing"
      midCtaHref="/usa/contact"
      primaryLabel="Request a Mandate"
      primaryHref="/usa/contact"
      secondaryLabel="Explore International Advisory"
      secondaryHref="/usa/international"
      closingTitle="A cross-border acquisition"
      closingEm="begins with a clear brief."
      closingDescription="Begin with a confidential briefing. We will map your objectives, jurisdictions and advisers, then propose a written scope covering market entry, sourcing and execution coordination."
    />
  );
}
