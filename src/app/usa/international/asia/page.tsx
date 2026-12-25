import type { Metadata } from 'next';
import EditorialPage from '../../components/EditorialPage';
import type {
  EditorialFaq,
  EditorialSection,
  EditorialStat,
} from '../../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/international/asia';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Asia to USA: US Commercial Real Estate for Asian Capital | Murivest';
const DESCRIPTION =
  'Murivest advises Asian institutions, sovereign and family capital on US commercial real estate — market selection, JPY/HKD/SGD/KRW currency awareness, FIRPTA-coordinated structuring, stabilised multifamily and industrial sourcing and mandate-based execution.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'Asian investors US commercial real estate',
    'Asia to USA real estate investment',
    'Asian family office US property',
    'FIRPTA Asian investors',
    'JPY USD real estate',
    'US multifamily for Asian capital',
    'cross border real estate advisory',
    'Murivest Asia',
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
  { name: 'Asia', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: 'JPY · HKD · SGD · KRW', label: 'Principal reporting currencies' },
  { value: '15%', label: 'FIRPTA withholding baseline' },
  { value: '45/180', label: '1031 identification / closing days' },
  { value: '05', label: 'Priority US markets' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'corridor',
    eyebrow: 'The Asia–US Corridor',
    title: 'Asian capital,',
    titleEm: 'long horizons and clear structure.',
    variant: 'editorial',
    paragraphs: [
      'Asian sovereign investors, institutions, family offices and multi-generational groups have long treated US commercial real estate as a core allocation — a large, liquid market with transparent title and a breadth of sectors that few home markets can match. The corridor is two-way: US managers and principals increasingly seek Asian partners for co-investment and platform capital.',
      'For inbound Asian capital, the live questions are increasingly about execution and governance: currency exposure, financing availability, US and home-country tax coordination, entity and ownership structures, and the quality of the operating partner who will manage the asset day to day.',
      'Murivest supports Asian principals on inbound US mandates and US principals exploring outbound Asian partnerships, working alongside local licensed advisers. We provide sourcing, underwriting, coordination and governance; tax, legal and regulatory conclusions remain with your own advisers.',
    ],
    atAGlance:
      'A two-way advisory corridor between Asia and the United States. Inbound Asian capital is supported through mandate-based US sourcing and coordination; outbound US capital is supported through local adviser coordination in Asia. General information only.',
    cards: [
      {
        title: 'Inbound: Asia → US',
        desc: 'Market selection, asset sourcing, underwriting, financing coordination and closing governance for Asian principals acquiring or holding US real estate.',
      },
      {
        title: 'Outbound: US → Asia',
        desc: 'Coordination with licensed Asian advisers for US principals evaluating partnerships, platforms or co-investments in Asian markets.',
      },
      {
        title: 'One governing standard',
        desc: 'Written scope, KYC/AML verification, NDA-gated diligence and adviser coordination apply in both directions.',
      },
    ],
  },
  {
    id: 'sectors',
    eyebrow: 'Sector Fit',
    title: 'Where Asian capital',
    titleEm: 'typically finds US value.',
    variant: 'cards',
    intro:
      'Six areas that recur in Asian briefs. Each carries a different balance of income stability, growth, operational intensity and liquidity.',
    cards: [
      {
        tag: 'Core income',
        title: 'Stabilised Multifamily',
        desc: 'Institutional apartment communities in supply-disciplined submarkets with durable income and a deep exit pool including 1031 and private capital.',
      },
      {
        tag: 'Logistics',
        title: 'Industrial & Logistics',
        desc: 'Distribution and last-mile assets linked to supply-chain investment, with long leases and established lender appetite.',
      },
      {
        tag: 'Growth',
        title: 'Value-Add Residential',
        desc: 'Renovation and repositioning strategies in Sun Belt and secondary metros, dependent on a credible US operator and disciplined capex governance.',
      },
      {
        tag: 'Specialty',
        title: 'Data Centres & Digital Infrastructure',
        desc: 'Power-constrained, long-lease assets for principals with infrastructure experience. Requires specialist technical and offtake diligence.',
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
      'A starting framework for Asian principals. Market choice should follow the brief — income versus growth, currency and operating capability — not the headline.',
    table: {
      caption: 'Exhibit A · Market selection framework',
      sideNote: 'General information · not a recommendation',
      columns: ['Market', 'Sector focus', 'Capital fit'],
      rows: [
        ['California', 'Multifamily, industrial, life science', 'Scale, liquidity and long-hold income mandates'],
        ['New York', 'Office, multifamily, mixed-use', 'Depth and institutional familiarity'],
        ['Texas', 'Multifamily, industrial, logistics', 'Employment growth and yield premium'],
        ['Florida', 'Multifamily, retail, hospitality', 'Migration-led demand and no state income tax'],
        ['Georgia', 'Multifamily, industrial', 'Logistics employment and steady renter formation'],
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
      'Murivest does not give tax or legal advice. We ensure these questions are put to your US and Asian advisers before capital is committed or a sale is marketed.',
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
        k: 'Treaty & residence',
        v: 'US treaty access and limitation-on-benefits analysis depend on the principal’s residence, ownership and substance. Counsel should document the position.',
      },
      {
        k: 'US estate tax exposure',
        v: 'Non-US individuals holding US situs assets can face US estate tax exposure at low thresholds. Structure and insurance planning should be considered early.',
      },
      {
        k: 'Home-country reporting',
        v: 'Asian regulatory, audit and tax reporting — including outbound investment and exchange-control requirements where relevant — should be designed into the structure before closing.',
      },
      {
        k: '1031 exchange coordination',
        v: 'Asian principals disposing of US property and reinvesting in US replacement property can use 1031 mechanics, but FIRPTA, entity and home-country treatment require specialist confirmation.',
      },
    ],
  },
  {
    id: 'currency',
    eyebrow: 'Currency, Financing & Reporting',
    title: 'The JPY, HKD, SGD',
    titleEm: 'and KRW lens on a USD asset.',
    variant: 'dark',
    intro:
      'For an Asian principal, a US asset is a USD asset first and a real estate asset second. Currency, financing and reporting should be explicit in the brief.',
    paragraphs: [
      'We do not advise on hedging instruments or speculate on currencies. We do make sure the principal’s treasury advisers see the contribution, income and exit timing in the reporting currency.',
    ],
    cards: [
      {
        title: 'Reporting-currency exposure',
        desc: 'Income and exit proceeds should be modelled in USD and the reporting currency. Hedging cost, tenor and liquidity sit with your treasury advisers.',
      },
      {
        title: 'USD debt as a natural hedge',
        desc: 'US dollar financing can offset currency exposure but introduces covenants, interest withholding questions and refinancing risk. Model both with and without leverage.',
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
    eyebrow: 'How an Asian Mandate Runs',
    title: 'Four steps to',
    titleEm: 'a governed US position.',
    variant: 'steps',
    intro:
      'The sequence is designed to fit Asian committee and reporting cycles while satisfying US verification and closing requirements.',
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
        desc: 'US and Asian counsel, tax advisers, lenders and treasury are convened to settle structure questions and record the acquisition brief.',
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
    question: 'Why do Asian investors allocate to US commercial real estate?',
    answer:
      'Common reasons include market depth and liquidity, transparent title and legal process, sector and metro breadth, and portfolio diversification. Currency and relative pricing also influence allocations. None of these is a guarantee of return.',
  },
  {
    question: 'How does Murivest work with an Asian principal’s existing advisers?',
    answer:
      'We coordinate with your US and home-country counsel, tax advisers, treasury and lenders. Responsibilities are recorded in the mandate; we do not replace your advisers and do not provide tax or legal advice.',
  },
  {
    question: 'What FIRPTA issues should Asian sellers consider?',
    answer:
      'A buyer may be required to withhold tax from proceeds paid to a foreign seller of US real property, generally 15% of gross proceeds, subject to exceptions and withholding certificates. The final US tax position depends on the seller’s circumstances and should be confirmed by counsel before marketing.',
  },
  {
    question: 'Can Asian family offices use 1031 exchanges in the US?',
    answer:
      'Non-US persons may use 1031 mechanics when selling US real property and acquiring US replacement property, but FIRPTA, entity and home-country tax questions require specialist advice. US and Asian real property are not like-kind to each other.',
  },
  {
    question: 'Does Murivest advise on JPY or SGD currency hedging?',
    answer:
      'No. Currency hedging is a treasury decision made with your own advisers. We ensure currency exposure and contribution and exit timing are explicit in the brief and the model.',
  },
  {
    question: 'Which US markets are most relevant for Asian capital?',
    answer:
      'California and New York offer scale and liquidity, while Texas, Florida and Georgia offer growth and yield. The right mix depends on the principal’s income, growth and currency objectives.',
  },
  {
    question: 'Can Murivest help US investors access Asian real estate?',
    answer:
      'For outbound US capital we provide coordination with licensed Asian advisers and partners. Execution, local tax and regulatory advice remain with those local specialists.',
  },
  {
    question: 'How does KYC/AML verification work for Asian entities and trusts?',
    answer:
      'We verify the entity’s or trust’s registration, ownership chain, beneficial owners, authorised signatories and source of funds, with sanctions screening. Complex trust or fund structures may require additional evidence of authority and regulatory status.',
  },
];

const RELATED = [
  { label: 'International Capital Hub', href: '/usa/international' },
  { label: 'Europe → USA', href: '/usa/international/europe' },
  { label: 'Middle East → USA', href: '/usa/international/middle-east' },
  { label: 'Africa → USA', href: '/usa/international/africa' },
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
  'This page is general information and is not tax, legal, accounting or investment advice. FIRPTA, treaty, entity and estate-tax outcomes depend on the principal’s specific position and require licensed US and Asian advisers. Murivest provides mandate-based commercial real estate advisory and sourcing under written scope, subject to KYC/AML verification and confidentiality. No return is guaranteed.';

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
export default function AsiaPage() {
  return (
    <EditorialPage
      eyebrow="International · Asia"
      title="Asian capital,"
      titleEm="patient and precisely placed."
      description="Mandate-based advisory for Asian institutions, sovereign and family capital allocating to US commercial real estate — and coordination for US capital exploring Asian partnerships — with FIRPTA awareness and currency clarity."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="What Asian principals and their advisers ask first about US real estate allocation."
      related={RELATED}
      sources={SOURCES}
      notice={NOTICE}
      reviewed="2026-11-21"
      closingTitle="Long-horizon capital deserves"
      closingEm="long-horizon governance."
      closingDescription="Bring us the objective, the reporting currency and the advisers already in place. We will set out the market view, the structure questions and a written scope before any commitment."
      primaryLabel="Request a Confidential Briefing"
      primaryHref="/usa/contact"
      secondaryLabel="Compare Middle East Corridor"
      secondaryHref="/usa/international/middle-east"
      jsonLd={jsonLd}
      midCtaTitle="A US allocation is a"
      midCtaEm="committee decision on both sides."
      midCtaLabel="Arrange an Introductory Call"
      midCtaHref="/usa/contact"
    />
  );
}
