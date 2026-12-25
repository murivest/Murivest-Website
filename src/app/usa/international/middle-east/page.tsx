import type { Metadata } from 'next';
import EditorialPage from '../../components/EditorialPage';
import type {
  EditorialFaq,
  EditorialSection,
  EditorialStat,
} from '../../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/international/middle-east';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Middle East to USA: US Commercial Real Estate for GCC Capital | Murivest';
const DESCRIPTION =
  'Murivest advises Middle Eastern sovereign, institutional and family investors on US commercial real estate — market selection, AED/SAR/QAR currency awareness, Sharia-compliant structuring coordination, FIRPTA-aware tax alignment and mandate-based execution.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'Middle East investors US commercial real estate',
    'GCC family office US property',
    'Sharia compliant real estate USA',
    'FIRPTA Middle East investors',
    'AED USD pegged currency real estate',
    'US multifamily for Gulf capital',
    'cross border real estate advisory',
    'Murivest Middle East',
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
  { name: 'Middle East', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: 'AED · SAR · QAR · KWD', label: 'Principal reporting currencies' },
  { value: '15%', label: 'FIRPTA withholding baseline' },
  { value: '45/180', label: '1031 identification / closing days' },
  { value: '05', label: 'Priority US markets' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'corridor',
    eyebrow: 'The Middle East–US Corridor',
    title: 'Gulf capital,',
    titleEm: 'long horizons and clear governance.',
    variant: 'editorial',
    paragraphs: [
      'Middle Eastern sovereign wealth funds, family offices and institutional allocators have been among the most durable sources of capital for US commercial real estate. GCC currencies are largely pegged to the US dollar, removing much of the currency uncertainty that other international investors carry, and many principals invest with a multi-decade horizon.',
      'The corridor runs both ways. US principals and managers increasingly seek Gulf capital for co-investment, joint ventures and platform partnerships, while Gulf family groups look for US operating partners and direct assets that meet Sharia and governance requirements.',
      'Murivest supports Middle Eastern principals on inbound US mandates and US principals exploring Gulf partnerships, working alongside local licensed advisers and Sharia advisers where required. We provide sourcing, underwriting, coordination and governance; tax, legal and religious-compliance conclusions remain with your own advisers.',
    ],
    atAGlance:
      'A two-way advisory corridor between the Middle East and the United States. Inbound Gulf capital is supported through mandate-based US sourcing and coordination; outbound US capital is supported through local adviser coordination in the region. General information only.',
    cards: [
      {
        title: 'Inbound: Middle East → US',
        desc: 'Market selection, asset sourcing, underwriting, financing coordination and closing governance for Gulf principals acquiring or holding US real estate.',
      },
      {
        title: 'Outbound: US → Middle East',
        desc: 'Coordination with licensed regional advisers for US principals evaluating partnerships, platforms or co-investments in Gulf markets.',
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
    title: 'Where Gulf capital',
    titleEm: 'typically finds US value.',
    variant: 'cards',
    intro:
      'Six areas that recur in Middle Eastern briefs. Each carries a different balance of income stability, growth, operational intensity and compliance review.',
    cards: [
      {
        tag: 'Core income',
        title: 'Stabilised Multifamily',
        desc: 'Institutional apartment communities in supply-disciplined submarkets, offering durable income and a deep exit pool including 1031 and private capital.',
      },
      {
        tag: 'Logistics',
        title: 'Industrial & Logistics',
        desc: 'Distribution and last-mile assets linked to supply-chain investment, with long leases and established institutional lender appetite.',
      },
      {
        tag: 'Trophy assets',
        title: 'Gateway Office & Mixed-Use',
        desc: 'Landmark assets in New York, California and other gateway markets for principals seeking scale, visibility and long-hold ownership.',
      },
      {
        tag: 'Specialty',
        title: 'Data Centres & Digital Infrastructure',
        desc: 'Power-constrained, long-lease assets for principals with infrastructure experience. Requires specialist technical, offtake and power diligence.',
      },
      {
        tag: 'Healthcare',
        title: 'Medical & Healthcare Real Estate',
        desc: 'Outpatient and specialist facilities with long leases and demographic tailwinds, subject to operator credit and reimbursement analysis.',
      },
      {
        tag: 'Structuring',
        title: 'Sharia-Compliant Structures',
        desc: 'Structures reviewed by the principal’s Sharia advisers — including lease-based or profit-sharing arrangements and Sharia-compliant financing questions. Murivest coordinates; it does not issue religious rulings.',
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
      'A starting framework for Middle Eastern principals. Market choice should follow the brief — income versus growth, asset scale and operating capability — not the headline.',
    table: {
      caption: 'Exhibit A · Market selection framework',
      sideNote: 'General information · not a recommendation',
      columns: ['Market', 'Sector focus', 'Capital fit'],
      rows: [
        ['New York', 'Office, multifamily, mixed-use', 'Trophy assets and deep institutional liquidity'],
        ['California', 'Multifamily, industrial, life science', 'Scale and long-hold income mandates'],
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
      'Murivest does not give tax, legal or Sharia advice. We ensure these questions are put to your US, home-country and Sharia advisers before capital is committed or a sale is marketed.',
    rows: [
      {
        k: 'FIRPTA on disposal',
        v: 'A foreign seller of US real property can face buyer withholding, generally 15% of gross proceeds, subject to exceptions and withholding certificates. Model the position before marketing.',
      },
      {
        k: 'Entity & ownership form',
        v: 'Direct ownership, a US corporation, partnership, trust or blocker produces different US tax, state and estate outcomes. The choice should follow the principal’s full position and any Sharia requirements.',
      },
      {
        k: 'Treaty position',
        v: 'US income tax treaty coverage varies across the region and is not available in every case. Limitation-on-benefits and residence analysis must be confirmed by counsel and documented.',
      },
      {
        k: 'US estate tax exposure',
        v: 'Non-US individuals holding US situs assets can face US estate tax exposure at low thresholds. Structure and insurance planning should be considered early.',
      },
      {
        k: 'Sharia compliance review',
        v: 'Lease structure, financing, insurance and prohibited-activity screens should be reviewed by the principal’s Sharia advisers before the structure is fixed. We coordinate the process.',
      },
      {
        k: '1031 exchange coordination',
        v: 'Gulf principals disposing of US property and reinvesting in US replacement property can use 1031 mechanics, but FIRPTA, entity and home-country treatment require specialist confirmation.',
      },
    ],
  },
  {
    id: 'currency',
    eyebrow: 'Currency, Financing & Reporting',
    title: 'The USD peg and',
    titleEm: 'what sits behind it.',
    variant: 'dark',
    intro:
      'Many GCC currencies are pegged to the US dollar, which simplifies currency planning — but does not remove financing, liquidity or reporting questions from the brief.',
    paragraphs: [
      'We do not advise on hedging instruments or speculate on currencies or pegs. We do make sure the principal’s treasury advisers see contribution, income and exit timing clearly, and that the brief reflects any non-USD reporting exposure.',
    ],
    cards: [
      {
        title: 'Peg awareness',
        desc: 'A USD peg reduces day-to-day currency noise but does not eliminate transfer, liquidity or policy risk. Treasury advisers should confirm the reporting-currency treatment.',
      },
      {
        title: 'Sharia-compliant financing',
        desc: 'Where leverage is required, the principal’s Sharia advisers should confirm acceptable financing and lease structures alongside US lender requirements.',
      },
      {
        title: 'Financing availability',
        desc: 'Agency multifamily lending is deep for stabilised assets; transitional capital is more selective. Lender terms should be tested before bidding.',
      },
    ],
    quote:
      'A currency peg is a convenience, not a governance substitute. The brief still has to be explicit about the reporting currency.',
  },
  {
    id: 'process',
    eyebrow: 'How a Middle East Mandate Runs',
    title: 'Four steps to',
    titleEm: 'a governed US position.',
    variant: 'steps',
    intro:
      'The sequence is designed to fit GCC committee and reporting cycles while satisfying US verification and closing requirements.',
    steps: [
      {
        step: '01',
        title: 'Confidential briefing',
        desc: 'Objective, capital profile, reporting currency, Sharia governance and existing advisers are established before any market discussion.',
      },
      {
        step: '02',
        title: 'Verification & scope',
        desc: 'KYC/AML, beneficial ownership and source-of-funds verification are completed; scope, fees and responsibilities are recorded in writing.',
      },
      {
        step: '03',
        title: 'Adviser alignment & brief',
        desc: 'US and regional counsel, tax advisers, Sharia advisers, lenders and treasury are convened to settle structure questions and record the acquisition brief.',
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
    question: 'Why do Middle Eastern investors allocate to US commercial real estate?',
    answer:
      'Common reasons include market depth and liquidity, transparent title and legal process, USD-linked cash flows for pegged-currency investors, and long-horizon income from stabilised assets. None of these is a guarantee of return.',
  },
  {
    question: 'Can Murivest arrange Sharia-compliant US real estate structures?',
    answer:
      'Murivest coordinates the transaction process, US lenders and your advisers. Sharia compliance is determined by your own Sharia advisers, who should review the lease, financing and insurance structure before it is fixed.',
  },
  {
    question: 'What FIRPTA issues should Gulf sellers consider?',
    answer:
      'A buyer may be required to withhold tax from proceeds paid to a foreign seller of US real property, generally 15% of gross proceeds, subject to exceptions and withholding certificates. The final US tax position depends on the seller’s circumstances and should be confirmed by counsel before marketing.',
  },
  {
    question: 'Does a US tax treaty apply to Gulf investors?',
    answer:
      'Treaty coverage varies across the region and is not available in every case. Your counsel should confirm residence, limitation-on-benefits and any withholding implications before the structure is chosen.',
  },
  {
    question: 'Can Gulf family offices use 1031 exchanges in the US?',
    answer:
      'Non-US persons may use 1031 mechanics when selling US real property and acquiring US replacement property, but FIRPTA, entity and home-country tax questions require specialist advice. US and non-US real property are not like-kind to each other.',
  },
  {
    question: 'How do currency pegs affect a US real estate investment?',
    answer:
      'A peg to the US dollar reduces day-to-day currency translation risk for pegged-currency investors, but does not remove liquidity, transfer or policy considerations. Treasury advisers should confirm the treatment for your reporting currency.',
  },
  {
    question: 'Which US markets are most relevant for Gulf capital?',
    answer:
      'New York and California attract trophy and large-scale mandates, while Texas, Florida and Georgia offer growth and yield. The right mix depends on the principal’s income, scale and governance objectives.',
  },
  {
    question: 'Can Murivest help US investors access Gulf real estate?',
    answer:
      'For outbound US capital we provide coordination with licensed regional advisers and partners. Execution, local tax and regulatory advice remain with those local specialists.',
  },
];

const RELATED = [
  { label: 'International Capital Hub', href: '/usa/international' },
  { label: 'Europe → USA', href: '/usa/international/europe' },
  { label: 'Asia → USA', href: '/usa/international/asia' },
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
  'This page is general information and is not tax, legal, Sharia or investment advice. FIRPTA, treaty, entity and estate-tax outcomes depend on the principal’s specific position and require licensed US and regional advisers; Sharia compliance requires your own Sharia advisers. Murivest provides mandate-based commercial real estate advisory and sourcing under written scope, subject to KYC/AML verification and confidentiality. No return is guaranteed.';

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
export default function MiddleEastPage() {
  return (
    <EditorialPage
      eyebrow="International · Middle East"
      title="Gulf capital,"
      titleEm="governed for the long term."
      description="Mandate-based advisory for Middle Eastern sovereign, institutional and family investors allocating to US commercial real estate — and coordination for US capital exploring Gulf partnerships — with FIRPTA awareness, Sharia coordination and clear reporting."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="What Gulf principals and their advisers ask first about US real estate allocation."
      related={RELATED}
      sources={SOURCES}
      notice={NOTICE}
      reviewed="2026-11-21"
      closingTitle="Patient capital deserves"
      closingEm="a disciplined entry."
      closingDescription="Bring us the objective, the governance requirements and the advisers already in place. We will set out the market view, the structure questions and a written scope before any commitment."
      primaryLabel="Request a Confidential Briefing"
      primaryHref="/usa/contact"
      secondaryLabel="Compare Africa Corridor"
      secondaryHref="/usa/international/africa"
      jsonLd={jsonLd}
      midCtaTitle="A US allocation is a"
      midCtaEm="committee decision on both sides."
      midCtaLabel="Arrange an Introductory Call"
      midCtaHref="/usa/contact"
    />
  );
}
