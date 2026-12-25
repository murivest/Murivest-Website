import type { Metadata } from 'next';
import EditorialPage from '../../components/EditorialPage';
import type {
  EditorialFaq,
  EditorialSection,
  EditorialStat,
} from '../../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/international/africa';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Africa to USA: US Commercial Real Estate for African Capital | Murivest';
const DESCRIPTION =
  'Murivest advises African institutions, pension funds, family offices and diaspora principals on US commercial real estate — market selection, NGN/ZAR/KES/GHS currency awareness, source-of-funds verification, FIRPTA-coordinated structuring and mandate-based execution.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'African investors US commercial real estate',
    'Africa to USA real estate investment',
    'African family office US property',
    'diaspora real estate investment USA',
    'FIRPTA African investors',
    'source of funds real estate investment',
    'US multifamily for African capital',
    'Murivest Africa',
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

/* ─── DATA ────────────────────────────────────────────────────── */
const CRUMBS = [
  { name: 'Home', path: '/' },
  { name: 'United States', path: '/usa' },
  { name: 'International', path: '/usa/international' },
  { name: 'Africa', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: 'NGN · ZAR · KES · GHS', label: 'Principal reporting currencies' },
  { value: '15%', label: 'FIRPTA withholding baseline' },
  { value: '45/180', label: '1031 identification / closing days' },
  { value: '05', label: 'Priority US markets' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'corridor',
    eyebrow: 'The Africa–US Corridor',
    title: 'African capital,',
    titleEm: 'diversified with discipline.',
    variant: 'editorial',
    paragraphs: [
      'African institutional investors, pension funds, family offices and diaspora principals are increasingly allocating to US commercial real estate as a source of hard-currency income and portfolio diversification. For many, the United States offers market depth, transparent title and a legal framework that is well understood by international advisers.',
      'The corridor runs both ways. US principals and managers are also exploring African partnerships and platforms, particularly in logistics, industrial and housing-adjacent sectors, where local partners and advisers are essential to execution.',
      'Murivest supports African principals on inbound US mandates and US principals exploring African partnerships, working alongside local licensed advisers. We provide sourcing, underwriting, coordination and governance; tax, legal and regulatory conclusions remain with your own advisers.',
    ],
    atAGlance:
      'A two-way advisory corridor between Africa and the United States. Inbound African capital is supported through mandate-based US sourcing, verification and coordination; outbound US capital is supported through local adviser coordination in Africa. General information only.',
    cards: [
      {
        title: 'Inbound: Africa → US',
        desc: 'Market selection, asset sourcing, underwriting, financing coordination and closing governance for African principals acquiring or holding US real estate.',
      },
      {
        title: 'Outbound: US → Africa',
        desc: 'Coordination with licensed African advisers for US principals evaluating partnerships, platforms or co-investments in African markets.',
      },
      {
        title: 'One governing standard',
        desc: 'Written scope, KYC/AML verification, source-of-funds diligence, NDA-gated information and adviser coordination apply in both directions.',
      },
    ],
  },
  {
    id: 'sectors',
    eyebrow: 'Sector Fit',
    title: 'Where African capital',
    titleEm: 'typically finds US value.',
    variant: 'cards',
    intro:
      'Six areas that recur in African briefs. Each carries a different balance of income stability, growth, operational intensity and liquidity.',
    cards: [
      {
        tag: 'Core income',
        title: 'Stabilised Multifamily',
        desc: 'Institutional apartment communities in supply-disciplined submarkets with durable income and a deep exit buyer pool, including 1031 and private capital.',
      },
      {
        tag: 'Logistics',
        title: 'Industrial & Logistics',
        desc: 'Distribution and last-mile assets linked to supply-chain investment, with long leases and established institutional lender appetite.',
      },
      {
        tag: 'Growth',
        title: 'Value-Add Residential',
        desc: 'Renovation and repositioning strategies in Sun Belt and secondary metros, dependent on a credible US operator and disciplined capex governance.',
      },
      {
        tag: 'Income',
        title: 'Net Lease & Essential Retail',
        desc: 'Single-tenant and necessity retail assets with long leases, suited to income-focused mandates; tenant credit and lease terms are the core analysis.',
      },
      {
        tag: 'Passive',
        title: 'DST & Fractional Interests',
        desc: 'Delaware Statutory Trust interests for passive US exposure or 1031 replacement. Offered as securities through licensed professionals; illiquid with no control over hold period.',
      },
      {
        tag: 'Debt',
        title: 'Senior & Preferred Positions',
        desc: 'US real estate debt and preferred equity for income mandates. Credit, withholding on interest and enforcement need specialist review.',
      },
    ],
  },
  {
    id: 'markets',
    eyebrow: 'Market Selection',
    title: 'Five US markets,',
    titleEm: 'five rationales.',
    variant: 'table',
    intro:
      'A starting framework for African principals. Market choice should follow the brief — income versus growth, currency and operating capability — not the headline.',
    table: {
      caption: 'Exhibit A · Market selection framework',
      sideNote: 'General information · not a recommendation',
      columns: ['Market', 'Sector focus', 'Capital fit'],
      rows: [
        ['Georgia', 'Multifamily, industrial', 'Logistics employment and steady renter formation'],
        ['Texas', 'Multifamily, industrial, logistics', 'Employment growth and yield premium'],
        ['Florida', 'Multifamily, retail, hospitality', 'Migration-led demand and no state income tax'],
        ['New York', 'Office, multifamily, mixed-use', 'Depth and institutional familiarity'],
        ['California', 'Multifamily, industrial, life science', 'Scale and long-hold income mandates'],
      ],
      note: 'Market mentions are illustrative and not recommendations. Submarket selection, supply and pricing require asset-level diligence and local advice.',
    },
  },
  {
    id: 'tax',
    eyebrow: 'Tax, FIRPTA & Structuring',
    title: 'Coordination questions',
    titleEm: 'for your advisers.',
    variant: 'kv',
    intro:
      'Murivest does not give tax or legal advice. We ensure these questions are put to your US and home-country advisers before capital is committed or a sale is marketed.',
    rows: [
      {
        k: 'FIRPTA on disposal',
        v: 'A foreign seller of US real property can face buyer withholding, generally 15% of gross proceeds, subject to exceptions and withholding certificates. Model the position before marketing.',
      },
      {
        k: 'Entity & ownership form',
        v: 'Direct ownership, a US corporation, partnership, trust or blocker produces different US tax, state and estate outcomes. The choice should follow the principal’s full position.',
      },
      {
        k: 'Treaty position',
        v: 'US income tax treaty coverage varies across Africa and is not available in every case. Residence and limitation-on-benefits analysis must be confirmed by counsel and documented.',
      },
      {
        k: 'US estate tax exposure',
        v: 'Non-US individuals holding US situs assets can face US estate tax exposure at low thresholds. Structure and insurance planning should be considered early.',
      },
      {
        k: 'Home-country & exchange control',
        v: 'Where home-country approval, exchange-control or repatriation rules apply to outbound investment, they must be cleared with local counsel before funds are committed.',
      },
      {
        k: '1031 exchange coordination',
        v: 'African principals disposing of US property and reinvesting in US replacement property can use 1031 mechanics, but FIRPTA, entity and home-country treatment require specialist confirmation.',
      },
    ],
  },
  {
    id: 'currency',
    eyebrow: 'Currency, Financing & Reporting',
    title: 'The NGN, ZAR, KES',
    titleEm: 'and GHS lens on a USD asset.',
    variant: 'dark',
    intro:
      'For an African principal, a US asset is a USD asset first and a real estate asset second. Currency, convertibility, financing and reporting should be explicit in the brief.',
    paragraphs: [
      'We do not advise on hedging instruments or speculate on currencies. We do make sure the principal’s treasury advisers see the contribution, income and exit timing in the reporting currency, and that funds are committed through a traceable, compliant route.',
    ],
    cards: [
      {
        title: 'Reporting-currency exposure',
        desc: 'Income and exit proceeds should be modelled in USD and the reporting currency. Hedging cost, tenor and convertibility sit with your treasury advisers.',
      },
      {
        title: 'Source of funds & transfer',
        desc: 'Evidence tracing the origin and routing of capital is required before diligence. Home-country approval and repatriation questions belong with local counsel.',
      },
      {
        title: 'Financing availability',
        desc: 'Agency multifamily lending is deep for stabilised assets; transitional capital is more selective. Lender terms should be tested before bidding.',
      },
    ],
    quote:
      'A currency is not a rounding difference. It belongs in the brief, the model and the committee paper from day one.',
  },
  {
    id: 'process',
    eyebrow: 'How an African Mandate Runs',
    title: 'Four steps to',
    titleEm: 'a governed US position.',
    variant: 'steps',
    intro:
      'The sequence is designed to fit African committee and reporting cycles while satisfying US verification and closing requirements.',
    steps: [
      {
        step: '01',
        title: 'Confidential briefing',
        desc: 'Objective, capital profile, reporting currency, committee calendar and existing advisers are established before any market discussion.',
      },
      {
        step: '02',
        title: 'Verification & scope',
        desc: 'KYC/AML, beneficial ownership and source-of-funds verification are completed; scope, fees and responsibilities are recorded in writing.',
      },
      {
        step: '03',
        title: 'Adviser alignment & brief',
        desc: 'US and home-country counsel, tax advisers, lenders and treasury are convened to settle structure and transfer questions and record the acquisition brief.',
      },
      {
        step: '04',
        title: 'Sourcing & execution',
        desc: 'We screen opportunities against the brief, coordinate diligence and financing, and manage closing and reporting across time zones.',
      },
    ],
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'Why do African investors allocate to US commercial real estate?',
    answer:
      'Common reasons include hard-currency income, portfolio diversification, market depth and liquidity, and transparent title and legal process. Currency and relative pricing also influence allocations. None of these is a guarantee of return.',
  },
  {
    question: 'How does Murivest work with an African principal’s existing advisers?',
    answer:
      'We coordinate with your US and home-country counsel, tax advisers, treasury and lenders. Responsibilities are recorded in the mandate; we do not replace your advisers and do not provide tax or legal advice.',
  },
  {
    question: 'What source-of-funds evidence is required before diligence?',
    answer:
      'Evidence tracing the origin and routing of committed capital — bank statements, sale records, audited accounts or equivalent — together with identity, beneficial ownership, authority and sanctions screening. Complex structures may require additional counsel review.',
  },
  {
    question: 'What FIRPTA issues should African sellers consider?',
    answer:
      'A buyer may be required to withhold tax from proceeds paid to a foreign seller of US real property, generally 15% of gross proceeds, subject to exceptions and withholding certificates. The final US tax position depends on the seller’s circumstances and should be confirmed by counsel before marketing.',
  },
  {
    question: 'Does a US tax treaty apply to African investors?',
    answer:
      'Treaty coverage varies across the continent and is not available in every case. Your counsel should confirm residence, limitation-on-benefits and any withholding implications before the structure is chosen.',
  },
  {
    question: 'Can African family offices use 1031 exchanges in the US?',
    answer:
      'Non-US persons may use 1031 mechanics when selling US real property and acquiring US replacement property, but FIRPTA, entity and home-country tax questions require specialist advice. US and non-US real property are not like-kind to each other.',
  },
  {
    question: 'Which US markets are most relevant for African capital?',
    answer:
      'Georgia, Texas and Florida offer growth, yield and established diaspora links, while New York and California offer depth and institutional liquidity. The right mix depends on the principal’s income, growth and currency objectives.',
  },
  {
    question: 'Can Murivest help US investors access African real estate?',
    answer:
      'For outbound US capital we provide coordination with licensed African advisers and partners. Execution, local tax, exchange-control and regulatory advice remain with those local specialists.',
  },
];

const RELATED = [
  { label: 'International Capital Hub', href: '/usa/international' },
  { label: 'Europe → USA', href: '/usa/international/europe' },
  { label: 'Asia → USA', href: '/usa/international/asia' },
  { label: 'Middle East → USA', href: '/usa/international/middle-east' },
  { label: 'International Investors', href: '/usa/investors/international' },
  { label: '1031 Exchange Advisory', href: '/usa/1031-exchange' },
];

const SOURCES = [
  {
    label: 'IRS: FIRPTA Withholding',
    href: 'https://www.irs.gov/individuals/international-taxpayers/firpta-withholding',
  },
  {
    label: '26 U.S.C. §1445: Withholding of tax on dispositions of United States real property interests',
    href: 'https://www.law.cornell.edu/uscode/text/26/1445',
  },
  {
    label: 'IRS: Like-Kind Exchanges Under IRC Section 1031',
    href: 'https://www.irs.gov/businesses/small-businesses-self-employed/like-kind-exchanges-under-irc-section-1031',
  },
];

const NOTICE =
  'This page is general information and is not tax, legal, accounting or investment advice. FIRPTA, treaty, entity, estate-tax and exchange-control outcomes depend on the principal’s specific position and require licensed US and home-country advisers. Murivest provides mandate-based commercial real estate advisory and sourcing under written scope, subject to KYC/AML verification and confidentiality. No return is guaranteed.';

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
      publisher: { '@id': `${BASE}/#organization` },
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

/* ─── PAGE ────────────────────────────────────────────────────── */
export default function AfricaPage() {
  return (
    <EditorialPage
      eyebrow="International · Africa"
      title="African capital,"
      titleEm="a compliant route to US income."
      description="Mandate-based advisory for African institutions, pension funds, family offices and diaspora principals allocating to US commercial real estate — and coordination for US capital exploring African partnerships — with rigorous source-of-funds verification and FIRPTA awareness."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="What African principals and their advisers ask first about US real estate allocation."
      related={RELATED}
      sources={SOURCES}
      notice={NOTICE}
      reviewed="2026-11-21"
      closingTitle="Diversification begins"
      closingEm="with a clean route."
      closingDescription="Bring us the objective, the reporting currency and the advisers already in place. We will set out the verification steps, the market view and a written scope before any commitment."
      primaryLabel="Request a Confidential Briefing"
      primaryHref="/usa/contact"
      secondaryLabel="Compare Europe Corridor"
      secondaryHref="/usa/international/europe"
      jsonLd={jsonLd}
      midCtaTitle="A US allocation is a"
      midCtaEm="committee decision on both sides."
      midCtaLabel="Arrange an Introductory Call"
      midCtaHref="/usa/contact"
    />
  );
}
