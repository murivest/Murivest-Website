import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
} from '../../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/developers/land';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Land Acquisition & Land Banking Advisory | Murivest USA';
const DESCRIPTION =
  'Land acquisition and land banking advisory for US developers and landowners: entitled and entitled-to-be land, strategic holds, option structures and honest hold-versus-sell analysis on a mandate basis.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'land acquisition advisory USA',
    'land banking real estate',
    'entitled land acquisition',
    'land development sites',
    'strategic land holdings',
    'land option agreements',
    'sell development land',
    'Murivest USA',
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
  { name: 'Developers', path: '/usa/developers' },
  { name: 'Land', path: PATH },
];

const STATS = [
  { value: 'Entitled', label: 'Entitlement path documented' },
  { value: 'Option / Purchase', label: 'Control structures tailored' },
  { value: 'Hold vs Sell', label: 'Modelled before commitment' },
  { value: 'NDA-Gated', label: 'Owners and terms protected' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'land-asset',
    eyebrow: 'Land as an Asset',
    title: 'Land doesn’t earn.',
    titleEm: 'It waits — and the wait has a price.',
    variant: 'editorial',
    paragraphs: [
      'Land is the only real estate asset with no income to offset its carrying cost. That makes land ownership a deliberate bet on timing: on entitlement, on market absorption, on a future buyer or on a development the owner intends to build. There is nothing wrong with that bet — but it should be sized, funded and timed like any other position.',
      'Murivest advises developers and landowners on land acquisition, land banking and land divestment. For developers, we source entitled and entitled-to-be parcels that fit a defined programme. For landowners, we evaluate whether to hold, entitle, option or sell, and run the process to realise the best risk-adjusted outcome.',
      'We do not provide engineering, legal, environmental or tax advice. We coordinate those disciplines and ensure the land decision is made on evidence rather than optimism.',
    ],
    atAGlance:
      'A land mandate may cover acquisition for a development programme, a strategic land bank held for future use, an option or land-banking agreement, or the sale of an entitled or transitional parcel. Every mandate is scoped in writing, subject to KYC/AML verification and governed by confidentiality.',
  },
  {
    id: 'categories',
    eyebrow: 'Land Categories',
    title: 'Four kinds of land,',
    titleEm: 'four different risks.',
    intro:
      'The label matters less than the evidence behind it. Each category carries a different diligence burden and buyer universe.',
    variant: 'cards',
    cards: [
      {
        tag: 'Certainty',
        title: 'Entitled Land',
        desc: 'Zoned and approved for the intended use, with utilities and access in place. Highest price, lowest entitlement risk, shortest path to vertical construction.',
      },
      {
        tag: 'Transitional',
        title: 'Entitled-to-Be Land',
        desc: 'Zoning or comprehensive plan supports the use or a near-term application is underway. Priced for the remaining entitlement risk and time.',
      },
      {
        tag: 'Optionality',
        title: 'Strategic Land Bank',
        desc: 'Undeveloped or interim-use land held for future appreciation, adjacency to growth or a long-term development plan. Carrying cost and tax are the key variables.',
      },
      {
        tag: 'Income / Use',
        title: 'Working Land',
        desc: 'Agricultural, ranch, timber or outdoor-recreation land with modest income. Value driven by productivity, acreage, water rights and lifestyle or conservation demand.',
      },
    ],
  },
  {
    id: 'hold-vs-sell',
    eyebrow: 'Hold vs Sell',
    title: 'The question landowners',
    titleEm: 'actually need answered.',
    intro:
      'Before going to market, a landowner should understand what holding is really costing — and what the alternatives are worth.',
    variant: 'table',
    table: {
      caption: 'Exhibit A · Hold, Entitle, Option or Sell',
      sideNote: 'Indicative decision framework',
      columns: ['Route', 'What it requires', 'Upside', 'Key risk'],
      rows: [
        ['Hold as-is', 'Carrying cost, taxes, insurance and management', 'Future appreciation or interim use income', 'Cost drag and market timing'],
        ['Entitle then sell', 'Time, consultant spend, political engagement and fees', 'Higher price for de-risked land', 'Approval uncertainty and cost overruns'],
        ['Option to a developer', 'Option agreement, consideration and conditions', 'Upside participation with deferred tax event', 'Counterparty performance and term length'],
        ['Acquire & bank', 'Capital for acquisition, carry and reserves', 'Control of a future development pipeline', 'Illiquidity and carrying cost'],
        ['Sell now', 'Preparation, pricing and a competitive process', 'Certainty and release of capital', 'Giving up future appreciation'],
      ],
      note: 'Illustrative only and not tax or investment advice. The right route depends on basis, entity, holding period, financing, local entitlement environment and the owner’s objectives. Model the after-tax outcome with your tax adviser before deciding.',
    },
  },
  {
    id: 'acquisition-checklist',
    eyebrow: 'Acquisition Checklist',
    title: 'What we verify before',
    titleEm: 'any land commitment.',
    variant: 'kv',
    rows: [
      {
        k: 'Title and ownership',
        v: 'Fee title, mineral rights, easements, rights of way, reverter clauses, deed restrictions and any liens, with a current title commitment and survey.',
      },
      {
        k: 'Zoning and land use',
        v: 'Current zoning, future land use designation, permitted uses, density, setbacks, height limits and the likely approval pathway for the intended programme.',
      },
      {
        k: 'Utilities and access',
        v: 'Availability and capacity of water, sewer, power, gas and broadband; road frontage, access permits and any required offsite improvements or impact fees.',
      },
      {
        k: 'Environmental and natural features',
        v: 'Wetlands, floodplain, endangered species, cultural resources, contamination history and topography or soils that affect site yield and cost.',
      },
      {
        k: 'Water and mineral rights',
        v: 'In the arid West and resource states, water rights are often the asset. We confirm what is conveyed, its priority and transferability, alongside mineral severances.',
      },
      {
        k: 'Tax and entity structure',
        v: 'Property tax treatment, agricultural exemption implications, entity ownership and the consequences of acquisition or disposition — reviewed with counsel and tax advisers.',
      },
      {
        k: 'Carrying cost',
        v: 'A realistic annual budget for taxes, insurance, management, maintenance and any interim use, plus the financing cost of capital tied up in the land.',
      },
    ],
  },
  {
    id: 'process',
    eyebrow: 'The Process',
    title: 'From land thesis to signed control.',
    variant: 'steps',
    steps: [
      {
        step: '01',
        title: 'Objective & Valuation Review',
        desc: 'We establish the owner’s goal — develop, bank, option or sell — and a realistic value range based on comparable land sales and the programme the site can support.',
      },
      {
        step: '02',
        title: 'Diligence Coordination',
        desc: 'We assemble the title, survey, zoning, environmental, utility and market workstreams, and summarise the findings and open risks in a land diligence register.',
      },
      {
        step: '03',
        title: 'Route Selection',
        desc: 'We compare hold, entitlement, option, acquisition or sale on a risk-adjusted and, with your tax adviser, after-tax basis.',
      },
      {
        step: '04',
        title: 'Execution',
        desc: 'We run the sourcing process for acquirers or the marketing process for sellers, coordinate owner and buyer conversations and support counsel on the purchase or option agreement.',
      },
      {
        step: '05',
        title: 'Close & Handover',
        desc: 'We coordinate closing conditions, escrow and handover, and remain available for post-closing questions or future entitlements.',
      },
    ],
  },
  {
    id: 'boundaries',
    eyebrow: 'Boundaries',
    title: 'An honest view of land risk.',
    variant: 'dark',
    paragraphs: [
      'Land is illiquid, carries negative cash flow while held and depends on future events — zoning, infrastructure, population growth or a buyer — that no one can guarantee. The gap between an asking price and a realisable price can be wide and slow to close.',
      'We will tell a landowner when the market is not paying what they hope, and tell a developer when a parcel’s risks are not worth the basis. That candour is the core of the mandate.',
    ],
    cards: [
      {
        title: 'No Price Guarantee',
        desc: 'We do not promise an asking price, a buyer or a timetable. Land values are set by buyers, entitlements and capital markets.',
      },
      {
        title: 'No Entitlement Promise',
        desc: 'We do not guarantee zoning, permits, utility allocations or conservation approvals.',
      },
      {
        title: 'Tax & Legal Advice',
        desc: 'We do not provide tax or legal advice. Structure and timing should be confirmed with your own counsel and tax adviser.',
      },
    ],
    quote:
      'Land is patience priced in acres. Make sure you know what the patience costs.',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What is land banking in real estate?',
    answer:
      'Land banking is the acquisition and holding of land for future development or resale rather than immediate use. Investors bank land to capture appreciation from growth, entitlement or adjacency to infrastructure. It is illiquid and typically carries costs while held, so it suits patient capital with a clear hold horizon.',
  },
  {
    question: 'Should I sell my land raw or entitle it first?',
    answer:
      'Entitling land can materially increase its value, but takes time, consultant spend and carries approval risk. Whether it is worth it depends on the entitlement pathway, the local market, your basis and how much risk you can absorb. We model both routes and coordinate the advisers needed to pursue entitlement if that is the chosen path.',
  },
  {
    question: 'What is an option agreement on land?',
    answer:
      'An option gives a developer or buyer the right, but not the obligation, to purchase land within a defined period and on agreed terms — often in exchange for an option fee and conditions such as obtaining entitlements. It can give a seller upside participation while giving the developer control without full acquisition.',
  },
  {
    question: 'What land does Murivest source for developers?',
    answer:
      'We source entitled, entitled-to-be and strategic parcels that match a developer’s programme, market and return thresholds — multifamily, build-to-rent, industrial, retail, mixed-use and master-planned land. Each site is screened for zoning, utilities, environmental, access and yield on land before it is presented.',
  },
  {
    question: 'How is land valued?',
    answer:
      'Land is typically valued by residual analysis — the development value of the permitted or likely use, less construction costs, fees, financing and a developer profit — or by comparable sales for the same use and entitlement status. We use both in a transparent way and recommend independent appraisal where required.',
  },
  {
    question: 'What due diligence is needed before buying land?',
    answer:
      'At minimum: title and survey, zoning and land-use review, environmental and natural-feature assessment, utility capacity, access and traffic, geotechnical and topographical review, and a market and feasibility study. The scope varies with the intended use and jurisdiction.',
  },
  {
    question: 'Can Murivest help me sell my land?',
    answer:
      'Yes. We advise landowners on positioning, pricing and route to market — whether to a developer, an investor, a land banker or an owner-occupier — and coordinate diligence and negotiation alongside counsel. Where a licensed broker is required, we coordinate with one.',
  },
  {
    question: 'How are land mandate fees structured?',
    answer:
      'Typically a retainer for review and preparation plus a success fee on acquisition or sale completion, set out in the mandate letter. Where Murivest coordinates with a licensed broker or other advisers, those fees are disclosed separately.',
  },
];

const RELATED = [
  { label: 'Developers Hub', href: '/usa/developers' },
  { label: 'Development Sites', href: '/usa/developers/development-sites' },
  { label: 'Joint Ventures', href: '/usa/developers/joint-ventures' },
  { label: '1031 Exchange', href: '/usa/1031-exchange' },
  { label: 'Submit a Land Opportunity', href: '/usa/submit-a-deal' },
];

const NOTICE =
  'This page is general information and is not legal, tax, engineering, valuation or investment advice. Murivest provides mandate-based commercial real estate advisory and sourcing, working alongside the owner’s or developer’s licensed advisers and US professionals. Land involves significant risk, including illiquidity and entitlement uncertainty, and no price, approval, timing or outcome is guaranteed. All engagements are subject to written scope, KYC/AML verification and confidentiality.';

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

export default function LandAcquisitionPage() {
  return (
    <EditorialPage
      eyebrow="Developers · Land"
      title="Land is patience"
      titleEm="priced in acres."
      description="Murivest advises developers and landowners on land acquisition, land banking and land divestment across the United States — verifying entitlement, utilities, access and yield on land before capital is committed, and modelling the hold-versus-sell decision honestly."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="Before you buy the land,"
      closingEm="know what it will take to build on it."
      closingDescription="Send us the parcel or your acquisition brief in confidence. We will give you a candid view of entitlement pathway, carrying cost and realistic value."
      primaryLabel="Request a Land Briefing"
      primaryHref="/usa/contact"
      secondaryLabel="Submit a Land Opportunity"
      secondaryHref="/usa/submit-a-deal"
      jsonLd={jsonLd}
      midCtaAfter={2}
      midCtaTitle="The value of land is"
      midCtaEm="what the next owner can do with it."
      midCtaLabel="Discuss a Land Position"
      midCtaHref="/usa/contact"
    />
  );
}
