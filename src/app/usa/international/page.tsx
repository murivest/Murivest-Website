import type { Metadata } from 'next';
import EditorialPage from '../components/EditorialPage';
import type {
  EditorialFaq,
  EditorialSection,
  EditorialStat,
} from '../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/international';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'International Investors: US Commercial Real Estate | Murivest';
const DESCRIPTION =
  'Murivest advises international institutions, family offices and private principals on US commercial real estate — inbound and outbound capital, FIRPTA-aware coordination, currency, market selection and mandate-based execution from Europe, Asia, the Middle East and Africa.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'international investors US commercial real estate',
    'foreign investment US real estate',
    'FIRPTA aware advisory',
    'cross border real estate investment',
    'inbound US real estate capital',
    'US real estate for family offices',
    'Europe Asia Middle East Africa US property',
    'Murivest international',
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
  { name: 'International', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: '04', label: 'Regional corridors' },
  { value: '15%', label: 'FIRPTA withholding baseline' },
  { value: '03', label: 'Core entry routes' },
  { value: '06', label: 'Cross-border workstreams' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'corridor',
    eyebrow: 'Inbound & Outbound Capital',
    title: 'Cross-border capital,',
    titleEm: 'governed on both sides.',
    variant: 'editorial',
    paragraphs: [
      'International capital has long been a defining feature of US commercial real estate. What has changed is the complexity of the corridor: currency volatility, withholding and treaty questions, source-of-funds controls and multi-jurisdiction closing mechanics now shape a transaction as much as the asset itself.',
      'Murivest works with institutions, family offices and private principals from Europe, Asia, the Middle East and Africa on inbound US allocations. We also support US principals evaluating outbound partnerships and co-investments in those regions, coordinating with local advisers who own the on-the-ground execution.',
      'Our role is advisory and mandate-based. We bring market selection, underwriting discipline, sourcing and transaction coordination. Tax, legal and regulatory conclusions — including FIRPTA, entity form, treaty position and reporting — remain with your licensed US and home-country advisers, whom we coordinate throughout.',
    ],
    atAGlance:
      'Murivest supports two-way capital flows between the United States and Europe, Asia, the Middle East and Africa. Engagements are mandate-only, subject to KYC/AML verification and written scope, and never constitute tax or legal advice.',
    cards: [
      {
        title: 'Inbound to the US',
        desc: 'Market selection, asset sourcing, underwriting and closing coordination for non-US principals acquiring or holding US real estate.',
      },
      {
        title: 'Outbound from the US',
        desc: 'Coordination support for US principals exploring partnerships or co-investments in our regional corridors, working alongside local licensed advisers.',
      },
      {
        title: 'Adviser-coordinated',
        desc: 'We work with your tax counsel, entity advisers, lenders, qualified intermediaries and licensed US brokers — roles recorded in writing.',
      },
    ],
  },
  {
    id: 'corridors',
    eyebrow: 'Four Regional Corridors',
    title: 'One US platform,',
    titleEm: 'four regional lenses.',
    variant: 'cards',
    intro:
      'Each corridor has distinct capital characteristics, currency considerations and home-country reporting expectations. Regional desks tailor the same US advisory process.',
    cards: [
      {
        tag: 'Europe',
        title: 'Europe → USA',
        desc: 'Institutional and family-office capital from the UK, Germany, Switzerland, the Nordics, France and the Benelux, with EUR, GBP and CHF exposure and AIFMD-aware home-country governance.',
      },
      {
        tag: 'Asia',
        title: 'Asia → USA',
        desc: 'Sovereign, institutional and multi-generational family capital from Japan, Hong Kong, Singapore, Korea, India and Southeast Asia, with USD-pegged and floating currency considerations.',
      },
      {
        tag: 'Middle East',
        title: 'Middle East → USA',
        desc: 'Sovereign wealth, family offices and institutional allocators across the GCC, with USD-pegged currencies, Sharia-compliant structuring questions and long-horizon mandates.',
      },
      {
        tag: 'Africa',
        title: 'Africa → USA',
        desc: 'Institutional investors, pension funds, family offices and diaspora capital from Nigeria, South Africa, Kenya, Ghana, Egypt and beyond, with source-of-funds and currency planning central.',
      },
    ],
  },
  {
    id: 'routes',
    eyebrow: 'Entry Routes',
    title: 'Six ways to hold',
    titleEm: 'US real estate.',
    variant: 'table',
    intro:
      'The route determines control, tax treatment, liquidity and reporting. We help principals frame the trade-offs, with counsel confirming the consequences.',
    table: {
      caption: 'Exhibit A · Entry routes for international capital',
      sideNote: 'General comparison · specialist advice required',
      columns: ['Route', 'Control', 'Principal considerations'],
      rows: [
        ['Direct asset acquisition', 'Full', 'Entity, withholding, financing and estate exposure'],
        ['Joint venture with US operator', 'Shared', 'Alignment, governance, promote and exit rights'],
        ['Club or separate account', 'Shared', 'Discretion, fees, reporting and liquidity terms'],
        ['Fund interest', 'None', 'Blind-pool risk, fee load, illiquidity and track record'],
        ['DST or fractional interest', 'None', 'Securities offering, illiquidity and 1031 use'],
        ['US debt position', 'None', 'Credit risk, withholding on interest and enforcement'],
      ],
      note: 'This comparison is general information only. Tax and regulatory treatment varies by principal, jurisdiction and structure; your licensed US and home-country advisers must confirm it.',
    },
  },
  {
    id: 'tax',
    eyebrow: 'Tax & FIRPTA Awareness',
    title: 'Questions to settle',
    titleEm: 'before the bid.',
    variant: 'kv',
    intro:
      'We do not give tax or legal advice. We do insist that these six questions are answered by your advisers before capital is committed or a sale is marketed.',
    rows: [
      {
        k: 'FIRPTA withholding',
        v: 'Dispositions of US real property interests by foreign persons can trigger buyer withholding, generally 15% of gross proceeds, subject to exceptions and withholding certificates. Counsel should model this before a sale is listed.',
      },
      {
        k: 'Entity & ownership form',
        v: 'Direct ownership, a US corporation, a partnership, a blocker or a trust each produce different US tax, reporting and estate outcomes. The choice should follow your full position, not a template.',
      },
      {
        k: 'Treaty position',
        v: 'Residence and limitation-on-benefits analysis may affect withholding and taxation of income and gains. It must be determined with counsel and supported by documentation.',
      },
      {
        k: 'US trade or business & branch profits',
        v: 'Rental activity and dispositions can create US trade-or-business and branch-profits consequences for certain structures. Specialist analysis is required.',
      },
      {
        k: 'US estate tax exposure',
        v: 'Non-US individuals holding US situs assets can face US estate tax exposure at low thresholds. Ownership structure and life-insurance or blocker planning should be considered early.',
      },
      {
        k: 'State & local taxes',
        v: 'State income, franchise, transfer and withholding rules differ materially across US jurisdictions and can apply on sale or on replacement property located elsewhere.',
      },
    ],
  },
  {
    id: 'currency',
    eyebrow: 'Currency, Financing & Market Selection',
    title: 'Where the corridor',
    titleEm: 'meets the asset.',
    variant: 'dark',
    intro:
      'Three practical lenses determine whether a US allocation works for an international principal: how the currency behaves, how the asset is financed and which US markets fit the brief.',
    paragraphs: [
      'We do not speculate on currencies or advise on hedging instruments. We do ensure that currency exposure, financing currency and the timing of contributions and distributions are explicit in the brief and understood by the principal’s advisers.',
    ],
    cards: [
      {
        title: 'Currency exposure',
        desc: 'Income, exit proceeds and any US debt should be modelled in both USD and the principal’s reporting currency. Hedging costs and liquidity should be assessed with your treasury advisers.',
      },
      {
        title: 'Financing approach',
        desc: 'US dollar debt can create natural currency offsets but brings covenants, withholding questions on interest and refinancing risk. We coordinate with US lenders and your advisers.',
      },
      {
        title: 'Market selection',
        desc: 'Gateway markets offer liquidity and familiarity; Sun Belt and secondary metros offer growth and yield. Selection should follow the brief, not the headline.',
      },
      {
        title: 'Sector fit',
        desc: 'Stabilised multifamily and industrial assets tend to suit long-horizon income mandates; transitional assets demand stronger local operating capability.',
      },
      {
        title: 'Operating partners',
        desc: 'For principals without a US platform, the choice of operator and property manager is often the single largest determinant of net outcome.',
      },
      {
        title: 'Reporting & governance',
        desc: 'Home-country audit, regulatory and committee reporting should be designed into the structure before closing, not retrofitted afterwards.',
      },
    ],
    quote:
      'Cross-border capital does not fail because the asset was wrong. It fails because the structure, the currency or the governance was decided too late.',
  },
  {
    id: 'process',
    eyebrow: 'How an International Mandate Runs',
    title: 'Six workstreams,',
    titleEm: 'one documented brief.',
    variant: 'steps',
    intro:
      'A cross-border engagement follows the same sequence as a domestic mandate, with additional adviser coordination and verification steps.',
    steps: [
      {
        step: '01',
        title: 'Confidential briefing',
        desc: 'Objectives, capital profile, reporting currency, time zone and decision-makers are established before any market discussion.',
      },
      {
        step: '02',
        title: 'KYC/AML & source of funds',
        desc: 'Identity, beneficial ownership, authority and source of funds are verified, with sanctions screening, before diligence material is released.',
      },
      {
        step: '03',
        title: 'Adviser alignment',
        desc: 'US counsel, tax advisers, home-country advisers, lenders and any qualified intermediary are convened to agree the structure questions.',
      },
      {
        step: '04',
        title: 'Written brief & sourcing',
        desc: 'Markets, sectors, leverage, hold period and reporting are recorded. Sourcing and screening proceed against the brief and decision gates.',
      },
      {
        step: '05',
        title: 'Execution coordination',
        desc: 'We coordinate diligence, offers, financing, currency timing and closing mechanics across jurisdictions and time zones.',
      },
      {
        step: '06',
        title: 'Post-closing reporting',
        desc: 'Reporting cadence, document custody and committee updates are aligned with the principal’s home-country requirements.',
      },
    ],
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'Which international investors does Murivest advise?',
    answer:
      'Institutional investors, sovereign and pension funds, family offices and private principals from Europe, Asia, the Middle East and Africa. We also support US principals exploring outbound partnerships in those regions alongside local advisers.',
  },
  {
    question: 'Does Murivest give tax or legal advice on FIRPTA?',
    answer:
      'No. We are not tax or legal counsel. We identify FIRPTA and related structuring questions early and coordinate with your licensed US and home-country advisers, who provide the advice and prepare any certificates or filings.',
  },
  {
    question: 'What is FIRPTA withholding?',
    answer:
      'FIRPTA is the US law under which a buyer may be required to withhold tax from proceeds paid to a foreign seller of US real property, generally at 15% of gross proceeds. Exceptions and withholding certificates may reduce or defer the withholding; counsel should confirm the position before a sale.',
  },
  {
    question: 'Can non-US investors use a 1031 exchange?',
    answer:
      'Non-US persons can generally use a 1031 exchange when selling US real property and acquiring US replacement property, but FIRPTA, entity and home-country tax questions require specialist advice. US and foreign real property are not like-kind to each other.',
  },
  {
    question: 'Which US markets do international principals typically consider?',
    answer:
      'Gateway markets such as New York and California offer depth and liquidity, while Sun Belt and secondary metros such as Texas, Florida, Georgia, Arizona, Tennessee and the Carolinas offer growth and yield. Selection should follow the principal’s brief, currency and risk profile.',
  },
  {
    question: 'How is currency risk handled in a mandate?',
    answer:
      'Currency exposure is made explicit in the brief and modelled in USD and the principal’s reporting currency. We do not advise on hedging instruments; that sits with your treasury advisers, whom we coordinate with on timing.',
  },
  {
    question: 'What does KYC/AML verification involve for international principals?',
    answer:
      'Identity and registration documents, beneficial ownership, authority and signatories, sanctions screening and evidence tracing the source of funds. Verification is completed before any confidential diligence material is released.',
  },
  {
    question: 'How do I begin a cross-border mandate?',
    answer:
      'Request a confidential briefing through the contact page. We will discuss the objective, the corridor and the advisers involved, and confirm whether a written mandate is the right next step.',
  },
];

const RELATED = [
  { label: 'Europe → USA', href: '/usa/international/europe' },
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
  'This page is general information and is not tax, legal, accounting or investment advice. FIRPTA, treaty, entity and estate-tax outcomes depend on the principal’s specific position and require licensed US and home-country advisers. Murivest provides mandate-based commercial real estate advisory and sourcing under written scope, subject to KYC/AML verification and confidentiality. No return is guaranteed.';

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
export default function InternationalPage() {
  return (
    <EditorialPage
      eyebrow="International Capital"
      title="Two-way capital,"
      titleEm="one governing standard."
      description="Murivest advises international institutions, family offices and private principals on US commercial real estate — and supports US principal outbound partnerships — with FIRPTA-aware coordination, currency clarity and mandate-based execution."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="Direct answers on corridors, entry routes, FIRPTA awareness and how a cross-border mandate is scoped."
      related={RELATED}
      sources={SOURCES}
      notice={NOTICE}
      reviewed="2026-11-21"
      closingTitle="Distance is a fact."
      closingEm="Governance is a choice."
      closingDescription="Bring us the corridor, the objective and the advisers already in place. We will set out the route, the verification steps and the mandate in writing."
      primaryLabel="Request a Confidential Briefing"
      primaryHref="/usa/contact"
      secondaryLabel="Explore Regional Corridors"
      secondaryHref="/usa/international/europe"
      jsonLd={jsonLd}
      midCtaTitle="Cross-border capital deserves"
      midCtaEm="a same-time-zone conversation."
      midCtaLabel="Arrange an Introductory Call"
      midCtaHref="/usa/contact"
    />
  );
}
