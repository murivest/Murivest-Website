import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
} from '../../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/developers/development-sites';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Development Site Sourcing & Entitlement Support | Murivest USA';
const DESCRIPTION =
  'Development site sourcing for US developers: off-market and on-market land screened against your programme, density and return threshold, with entitlement risk assessed before the land basis is committed.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'development site sourcing USA',
    'entitled land for sale',
    'pre-development sites',
    'entitlement support real estate',
    'commercial development sites',
    'zoning risk development',
    'land for multifamily development',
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
  { name: 'Development Sites', path: PATH },
];

const STATS = [
  { value: 'By-Right to Rezone', label: 'Entitlement spectrum assessed' },
  { value: 'Yield on Land', label: 'Tested before any offer' },
  { value: 'Off-Market First', label: 'Sourced through owner relationships' },
  { value: 'NDA-Gated', label: 'Site identity protected' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'criteria',
    eyebrow: 'Site Criteria',
    title: 'The right site is defined',
    titleEm: 'before it is found.',
    variant: 'editorial',
    paragraphs: [
      'Most developers search for sites by geography and price per acre. We start with the programme: what the developer builds, for whom, at what density and with what target return. That brief becomes the screen against which every opportunity is measured — and the reason we can say no to most of them quickly.',
      'A site that looks inexpensive on a per-acre basis can be expensive once density, utilities, access, environmental conditions and entitlement timing are priced in. Our first job is to expose those costs before the developer spends money on the land or on consultants.',
      'We source both marketed opportunities and off-market sites through direct owner relationships, brokers and development networks. Each site is presented with a clear summary of the opportunity, the key risks and the diligence items that would need to be resolved before a binding offer.',
    ],
    atAGlance:
      'Development-site mandates are typically for multifamily, build-to-rent, industrial, retail, mixed-use or land-development projects in growth US metros. We work on a written sourcing brief with target markets, asset type, size range, entitlement preference and return threshold agreed with the developer at the outset.',
  },
  {
    id: 'entitlement',
    eyebrow: 'Entitlement Pathways',
    title: 'Four paths to approval —',
    titleEm: 'four different risk profiles.',
    intro:
      'The entitlement route drives both timing and certainty. A developer should know which path a site requires before making an offer.',
    variant: 'table',
    table: {
      caption: 'Exhibit A · Entitlement Pathways Compared',
      sideNote: 'Indicative · local rules vary widely',
      columns: ['Pathway', 'What it involves', 'Timing & certainty', 'Developer consideration'],
      rows: [
        ['By-right', 'Proposed use complies with existing zoning and development standards', 'Fastest; limited discretion', 'Confirm setbacks, height, density and parking rules'],
        ['Site plan / special use', 'Administrative or discretionary approval within an existing zoning district', 'Moderate; conditions may apply', 'Review conditions, design changes and appeal rights'],
        ['Rezoning', 'Public legislative process to change the zoning district or future land use', 'Longer; political and discretionary', 'Plan for neighbourhood engagement, exactions and delay risk'],
        ['Variance / exception', 'Relief from a specific dimensional or use standard', 'Uncertain; standards-based', 'Confirm the hardship basis and precedent before relying on it'],
        ['Comprehensive plan amendment', 'Change to the municipality’s long-range land use designation', 'Longest; broad policy review', 'Treat as speculative; do not price as entitled'],
      ],
      note: 'Illustrative only. Entitlement processes are governed by state and local law and are discretionary. Murivest does not provide legal or land-use advice; developers should engage licensed land-use counsel and local consultants to confirm any pathway before committing capital.',
    },
  },
  {
    id: 'screen',
    eyebrow: 'The Site Screen',
    title: 'What we test before a site',
    titleEm: 'reaches the offer stage.',
    intro:
      'A short, disciplined screen saves months of wasted diligence. Each item below is a go / no-go question on the sourcing brief.',
    variant: 'kv',
    rows: [
      {
        k: 'Zoning and future land use',
        v: 'Current zoning, permitted density, height and use, and whether the comprehensive plan supports the intended programme.',
      },
      {
        k: 'Utilities and infrastructure',
        v: 'Water, sewer, electric, gas and fibre capacity at the site, plus transport access, turn lanes and any required offsite improvements.',
      },
      {
        k: 'Environmental and topographical',
        v: 'Wetlands, floodplain, species habitat, historic resources, contamination history and grade or drainage constraints that change site yield.',
      },
      {
        k: 'Title, access and ownership',
        v: 'Ownership and control, access easements, mineral severances, deed restrictions and any adjoining land needed for the programme.',
      },
      {
        k: 'Market and absorption',
        v: 'Submarket rents, competing pipeline, absorption depth and exit liquidity — tested against a realistic delivery date.',
      },
      {
        k: 'Yield and basis',
        v: 'Buildable density, unit or square-foot economics, construction cost range and residual land value — to confirm the site can carry a defensible basis.',
      },
      {
        k: 'Entitlement timeline',
        v: 'Approval pathway, required studies, public-hearing calendar and political risk, mapped against hold costs and financing.',
      },
    ],
  },
  {
    id: 'process',
    eyebrow: 'Sourcing Process',
    title: 'From brief to site control.',
    intro:
      'We run the sourcing process on agreed cadence and report every site considered — including the ones we reject and why.',
    variant: 'steps',
    steps: [
      {
        step: '01',
        title: 'Sourcing Brief',
        desc: 'We document the programme, target submarkets, site parameters, entitlement preference and return threshold, and confirm fee and scope.',
      },
      {
        step: '02',
        title: 'Market & Owner Mapping',
        desc: 'We map likely sites, ownership patterns and emerging opportunities, and approach owners and intermediaries discreetly under NDA.',
      },
      {
        step: '03',
        title: 'Screen & Shortlist',
        desc: 'Opportunities are screened against the brief and presented with a concise summary, risk notes and an indicative residual land value.',
      },
      {
        step: '04',
        title: 'Offer & Diligence Coordination',
        desc: 'We coordinate owner conversations, support the developer’s offer, and align zoning, environmental, survey and engineering consultants on a diligence timetable.',
      },
      {
        step: '05',
        title: 'Site Control',
        desc: 'We support negotiation of the purchase or option agreement alongside counsel, including conditions, feasibility periods and closing mechanics.',
      },
    ],
  },
  {
    id: 'deliverables',
    eyebrow: 'What Developers Receive',
    title: 'Preparation that travels',
    titleEm: 'to the capital partners.',
    intro:
      'Everything we produce for a site is designed to serve the next step — a board paper, a capital partner conversation, a JV term sheet.',
    variant: 'cards',
    cards: [
      {
        tag: 'Opportunity',
        title: 'Site Summary',
        desc: 'A one-page factsheet covering location, size, zoning, access, utilities, programme fit and key risks — clean enough to share internally.',
      },
      {
        tag: 'Economics',
        title: 'Residual Land Analysis',
        desc: 'A transparent buildable-density and value model showing how the asking price reconciles with rents, construction cost and target return.',
      },
      {
        tag: 'Risk',
        title: 'Risk & Diligence Register',
        desc: 'A prioritised list of entitlement, environmental, infrastructure and title matters, with owners, next steps and timing.',
      },
      {
        tag: 'Capital',
        title: 'Capital-Ready Narrative',
        desc: 'A concise site and programme summary formatted for equity partners or construction lenders when the developer is ready to raise.',
      },
    ],
  },
  {
    id: 'boundaries',
    eyebrow: 'Boundaries',
    title: 'What site sourcing',
    titleEm: 'can and cannot promise.',
    variant: 'dark',
    paragraphs: [
      'No adviser can guarantee that an acceptable site will be available at a particular price in a particular submarket, or that an entitlement will be approved on the terms the developer hopes for. Markets are competitive, owners have choices and planning decisions are discretionary and political.',
      'What we can do is run a disciplined, evidence-led search, surface the risks early and make sure the developer’s time and consultant spend are directed at the few sites that genuinely fit the programme.',
    ],
    cards: [
      {
        title: 'No Site Availability Guarantee',
        desc: 'We commit to a rigorous search and clear reporting, not to finding a site on demand or at a specified price.',
      },
      {
        title: 'No Approval Guarantee',
        desc: 'Entitlements, permits and incentive approvals are decisions for public authorities and are never guaranteed.',
      },
      {
        title: 'No Valuation or Legal Advice',
        desc: 'Residual land analysis is illustrative. Developers should obtain independent valuation, legal and technical advice before committing.',
      },
    ],
    quote:
      'The cheapest site is rarely the one that makes the most money. The disciplined site is.',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What is development site sourcing?',
    answer:
      'It is the process of finding, screening and securing land or property for a development programme. Murivest builds a written sourcing brief with the developer, maps likely sites and ownership, screens opportunities for zoning, utilities, environmental and market fit, and supports the developer through offer and site control.',
  },
  {
    question: 'Which markets and property types do you cover?',
    answer:
      'We source across growth US metros and a range of asset classes — multifamily, build-to-rent, industrial, retail, mixed-use and land development. The specific markets are agreed in the sourcing brief, based on where the developer has operational capability and a credible return thesis.',
  },
  {
    question: 'Do you only find sites that are already entitled?',
    answer:
      'No. We source by-right, partially entitled and pre-entitled sites, provided the entitlement path is clearly disclosed and priced into the land basis. If a site requires a speculative rezoning or comprehensive plan amendment, we will flag that risk explicitly.',
  },
  {
    question: 'How do you assess entitlement risk?',
    answer:
      'We identify the pathway the intended use requires, review the local framework and precedent, and coordinate licensed land-use counsel and consultants to confirm the position. We then set out timing, conditions, political considerations and fallback options in a risk register. We do not provide legal or land-use advice.',
  },
  {
    question: 'Will you contact site owners on my behalf?',
    answer:
      'We make discreet approaches to owners and intermediaries under NDA, with the developer’s identity disclosed only when appropriate and agreed. Off-market owners often value confidentiality, and we manage those relationships directly.',
  },
  {
    question: 'Can you help with the offer and purchase agreement?',
    answer:
      'We support the developer in framing the offer, setting conditions and coordinating diligence, and we work alongside the developer’s counsel who negotiates and documents the purchase or option agreement. Murivest does not provide legal advice.',
  },
  {
    question: 'How does Murivest get paid on a site mandate?',
    answer:
      'Typically a retainer for the sourcing brief and search, plus a success fee payable when a site is acquired or placed under contract. All fees, expenses and any co-brokerage arrangements are disclosed in the mandate letter before work begins.',
  },
  {
    question: 'How long does a site search take?',
    answer:
      'A focused search in an active submarket may produce shortlisted opportunities within one to three months; disciplined searches for larger or off-market sites can take longer. We report on cadence so the developer can see progress and adjust the brief as the market responds.',
  },
];

const RELATED = [
  { label: 'Developers Hub', href: '/usa/developers' },
  { label: 'Land Acquisition', href: '/usa/developers/land' },
  { label: 'Joint Ventures', href: '/usa/developers/joint-ventures' },
  { label: 'Capital Practice', href: '/usa/capital' },
  { label: 'Submit a Site', href: '/usa/submit-a-deal' },
];

const NOTICE =
  'This page is general information and is not legal, tax, engineering, valuation or investment advice. Murivest provides mandate-based commercial real estate advisory and sourcing, working alongside the developer’s licensed consultants, counsel and US professionals. Entitlement processes are discretionary and no site availability, approval, price or outcome is guaranteed. All engagements are subject to written scope, KYC/AML verification and confidentiality.';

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

export default function DevelopmentSitesPage() {
  return (
    <EditorialPage
      eyebrow="Developers · Development Sites"
      title="The right site starts"
      titleEm="with the right brief."
      description="Murivest sources and screens development sites for US developers — on-market and off-market land tested against your programme, density, entitlement pathway and return threshold before you commit to a land basis."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="Every site tells a story."
      closingEm="We make sure you can underwrite it."
      closingDescription="Send us your development programme and target markets. We will respond with a sourcing brief outline, the likely site universe and a candid view of what the market can offer."
      primaryLabel="Request a Sourcing Brief"
      primaryHref="/usa/contact"
      secondaryLabel="Submit a Site"
      secondaryHref="/usa/submit-a-deal"
      jsonLd={jsonLd}
      midCtaAfter={2}
      midCtaTitle="Yield on land is a fact,"
      midCtaEm="not an assumption."
      midCtaLabel="Discuss a Site Search"
      midCtaHref="/usa/contact"
    />
  );
}
