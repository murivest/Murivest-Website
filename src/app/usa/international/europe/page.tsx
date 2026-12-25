import type { Metadata } from 'next';
import EditorialPage from '../../components/EditorialPage';
import type {
  EditorialFaq,
  EditorialSection,
  EditorialStat,
} from '../../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/international/europe';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Europe to USA: US Commercial Real Estate for European Capital | Murivest';
const DESCRIPTION =
  'Murivest advises European institutions, family offices and private principals on US commercial real estate — market selection, EUR/GBP/CHF currency awareness, FIRPTA-coordinated structuring, multifamily and industrial sourcing and mandate-based execution.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'European investors US commercial real estate',
    'Europe to USA real estate investment',
    'European family office US property',
    'FIRPTA European investors',
    'EUR USD real estate hedging',
    'US multifamily for European capital',
    'cross border real estate advisory',
    'Murivest Europe',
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
  { name: 'Europe', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: 'EUR · GBP · CHF', label: 'Principal reporting currencies' },
  { value: '15%', label: 'FIRPTA withholding baseline' },
  { value: '45/180', label: '1031 identification / closing days' },
  { value: '06', label: 'Priority US markets' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'corridor',
    eyebrow: 'The Europe–US Corridor',
    title: 'European capital,',
    titleEm: 'reallocated with discipline.',
    variant: 'editorial',
    paragraphs: [
      'European institutions, family offices and private principals have been persistent allocators to US commercial real estate, drawn by market depth, transparent title and a currency that has often offered a yield and growth premium to home markets. The relationship runs both ways: US capital continues to seek European partners for logistics, residential and specialist platforms.',
      'For inbound European capital, the questions have shifted from “why US?” to “how, where and in what structure?”. Financing costs, currency exposure, withholding and home-country reporting now shape the answer as much as asset selection does.',
      'Murivest supports European principals on inbound US mandates and US principals exploring outbound European partnerships, working alongside local licensed advisers. We provide sourcing, underwriting, coordination and governance; tax, legal and regulatory conclusions stay with your own advisers.',
    ],
    atAGlance:
      'A two-way advisory corridor between Europe and the United States. Inbound European capital is supported through mandate-based US sourcing and coordination; outbound US capital is supported through local adviser coordination in Europe. General information only.',
    cards: [
      {
        title: 'Inbound: Europe → US',
        desc: 'Market selection, asset sourcing, underwriting, financing coordination and closing governance for European principals acquiring or holding US real estate.',
      },
      {
        title: 'Outbound: US → Europe',
        desc: 'Coordination with licensed European advisers for US principals evaluating partnerships, platforms or co-investments in European markets.',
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
    title: 'Where European capital',
    titleEm: 'typically finds US value.',
    variant: 'cards',
    intro:
      'Six areas that recur in European briefs. Each carries a different balance of income, growth, operational intensity and currency exposure.',
    cards: [
      {
        tag: 'Core income',
        title: 'Stabilised Multifamily',
        desc: 'Institutional apartment communities in supply-disciplined submarkets, offering durable income and a deep exit buyer pool including 1031 and private capital.',
      },
      {
        tag: 'Logistics',
        title: 'Industrial & Logistics',
        desc: 'Last-mile and distribution assets tied to supply-chain investment, with long leases and institutional lender appetite.',
      },
      {
        tag: 'Growth',
        title: 'Value-Add Residential',
        desc: 'Renovation and repositioning strategies in Sun Belt and secondary metros, requiring a credible US operator and disciplined capital budgeting.',
      },
      {
        tag: 'Repositioning',
        title: 'Office & Mixed-Use',
        desc: 'Selective situations where basis and capex conviction can overcome structural uncertainty. Requires rigorous submarket and lease analysis.',
      },
      {
        tag: 'Passive',
        title: 'DST & Fractional Interests',
        desc: 'Delaware Statutory Trust interests for principals seeking passive US real estate exposure or a 1031 backstop. Offered as securities through licensed professionals; illiquid.',
      },
      {
        tag: 'Debt',
        title: 'Senior & Preferred Positions',
        desc: 'US real estate debt and preferred equity for income-oriented mandates. Credit, withholding and enforcement considerations require specialist review.',
      },
    ],
  },
  {
    id: 'markets',
    eyebrow: 'Market Selection',
    title: 'Six US markets,',
    titleEm: 'six rationales.',
    variant: 'table',
    intro:
      'A starting framework for European principals. Market choice should follow the brief — income versus growth, currency and operational capability — not the headline.',
    table: {
      caption: 'Exhibit A · Market selection framework',
      sideNote: 'General information · not a recommendation',
      columns: ['Market', 'Sector focus', 'Capital fit'],
      rows: [
        ['New York', 'Office, multifamily, mixed-use', 'Deep liquidity and institutional familiarity'],
        ['California', 'Multifamily, industrial, life science', 'Scale and long-hold income mandates'],
        ['Texas', 'Multifamily, industrial, logistics', 'Employment growth and yield premium'],
        ['Florida', 'Multifamily, retail, hospitality', 'Migration-led demand and no state income tax'],
        ['Georgia', 'Multifamily, industrial', 'Logistics employment and steady renter formation'],
        ['Arizona', 'Multifamily, industrial', 'In-migration and technology-led employment'],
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
      'Murivest does not give tax or legal advice. We ensure these questions are put to your US and European advisers before capital is committed or a sale is marketed.',
    rows: [
      {
        k: 'FIRPTA on disposal',
        v: 'A foreign seller of US real property can face buyer withholding, generally 15% of gross proceeds, subject to exceptions and withholding certificates. Model the position before marketing.',
      },
      {
        k: 'Entity & blocker choice',
        v: 'Direct ownership, a US corporation, partnership or blocker produces different US tax, state and estate outcomes. The decision should follow the principal’s full position.',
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
        v: 'European regulatory, audit and tax reporting — including fund and investment-firm requirements where relevant — should be designed into the structure before closing.',
      },
      {
        k: '1031 exchange coordination',
        v: 'European principals disposing of US property and reinvesting in US replacement property can use 1031 mechanics, but FIRPTA, entity and home-country treatment require specialist confirmation.',
      },
    ],
  },
  {
    id: 'currency',
    eyebrow: 'Currency, Financing & Reporting',
    title: 'The GBP, EUR and CHF',
    titleEm: 'lens on a USD asset.',
    variant: 'dark',
    intro:
      'For a European principal, a US asset is a USD asset first and a real estate asset second. Currency, financing and reporting should be explicit in the brief.',
    paragraphs: [
      'We do not advise on hedging instruments or speculate on currencies. We do make sure the principal’s treasury advisers see the contribution, income and exit timing in the reporting currency.',
    ],
    cards: [
      {
        title: 'EUR, GBP & CHF exposure',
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
    eyebrow: 'How a European Mandate Runs',
    title: 'Four steps to',
    titleEm: 'a governed US position.',
    variant: 'steps',
    intro:
      'The sequence is designed to fit European committee and reporting cycles while satisfying US verification and closing requirements.',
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
        desc: 'US and European counsel, tax advisers, lenders and treasury are convened to settle structure questions and record the acquisition brief.',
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
    question: 'Why do European investors allocate to US commercial real estate?',
    answer:
      'Common reasons include market depth and liquidity, transparent title and legal process, a broader opportunity set across sectors and metros, and potential portfolio diversification. Currency and relative pricing also influence allocations. None of these is a guarantee of return.',
  },
  {
    question: 'How does Murivest work with a European principal’s existing advisers?',
    answer:
      'We coordinate with your US and European counsel, tax advisers, treasury and lenders. Responsibilities are recorded in the mandate; we do not replace your advisers and do not provide tax or legal advice.',
  },
  {
    question: 'What FIRPTA issues should European sellers consider?',
    answer:
      'A buyer may be required to withhold tax from proceeds paid to a foreign seller of US real property, generally 15% of gross proceeds, subject to exceptions and withholding certificates. The final US tax position depends on the seller’s circumstances and should be confirmed by counsel before marketing.',
  },
  {
    question: 'Can European family offices use 1031 exchanges in the US?',
    answer:
      'Non-US persons may use 1031 mechanics when selling US real property and acquiring US replacement property, but FIRPTA, entity and home-country tax questions require specialist advice. US and European real property are not like-kind to each other.',
  },
  {
    question: 'Does Murivest advise on EUR/USD or GBP/USD hedging?',
    answer:
      'No. Currency hedging is a treasury decision made with your own advisers. We ensure currency exposure and contribution and exit timing are explicit in the brief and the model.',
  },
  {
    question: 'Which US markets are most relevant for European capital?',
    answer:
      'Gateway markets such as New York and California offer liquidity and familiarity, while Texas, Florida, Georgia and Arizona offer growth and yield. The right mix depends on the principal’s income, growth and currency objectives.',
  },
  {
    question: 'Can Murivest help US investors access European real estate?',
    answer:
      'For outbound US capital we provide coordination with licensed European advisers and partners. Execution, local tax and regulatory advice remain with those local specialists.',
  },
  {
    question: 'How does KYC/AML verification work for European entities and funds?',
    answer:
      'We verify the entity’s registration, ownership chain, beneficial owners, authorised signatories and source of funds, with sanctions screening. Fund structures may require additional evidence of regulatory status and investment authority.',
  },
];

const RELATED = [
  { label: 'International Capital Hub', href: '/usa/international' },
  { label: 'Asia → USA', href: '/usa/international/asia' },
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
  'This page is general information and is not tax, legal, accounting or investment advice. FIRPTA, treaty, entity and estate-tax outcomes depend on the principal’s specific position and require licensed US and European advisers. Murivest provides mandate-based commercial real estate advisory and sourcing under written scope, subject to KYC/AML verification and confidentiality. No return is guaranteed.';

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
export default function EuropePage() {
  return (
    <EditorialPage
      eyebrow="International · Europe"
      title="European capital,"
      titleEm="American discipline."
      description="Mandate-based advisory for European institutions, family offices and private principals allocating to US commercial real estate — and coordination for US capital exploring European partnerships — with FIRPTA awareness and currency clarity."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="What European principals and their advisers ask first about US real estate allocation."
      related={RELATED}
      sources={SOURCES}
      notice={NOTICE}
      reviewed="2026-11-21"
      closingTitle="The corridor rewards"
      closingEm="preparation, not speed."
      closingDescription="Bring us the objective, the reporting currency and the advisers already in place. We will set out the market view, the structure questions and a written scope before any commitment."
      primaryLabel="Request a Confidential Briefing"
      primaryHref="/usa/contact"
      secondaryLabel="Compare Asia Corridor"
      secondaryHref="/usa/international/asia"
      jsonLd={jsonLd}
      midCtaTitle="A US allocation is a"
      midCtaEm="committee decision on both sides."
      midCtaLabel="Arrange an Introductory Call"
      midCtaHref="/usa/contact"
    />
  );
}
