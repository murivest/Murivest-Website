import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialCrumb,
  type EditorialFaq,
  type EditorialSection,
  type EditorialStat,
} from '../../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/markets/new-york';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'New York Commercial Real Estate Advisory | Murivest';
const DESCRIPTION =
  'Mandate-only commercial real estate advisory across New York — Manhattan, Brooklyn, Long Island and Westchester. Multifamily, office, life sciences and retail mandates for institutions, family offices and private principals.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'New York commercial real estate',
    'Manhattan office investment',
    'New York City multifamily investment',
    'Brooklyn commercial real estate',
    'Westchester life sciences real estate',
    'Long Island commercial property',
    'New York 1031 exchange',
    'Local Law 97',
    'institutional real estate advisory New York',
    'family office real estate New York',
    'commercial real estate advisory USA',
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

/* ─── DATA ────────────────────────────────────────────────────── */
const CRUMBS: EditorialCrumb[] = [
  { name: 'Home', path: '/' },
  { name: 'United States', path: '/usa' },
  { name: 'Markets', path: '/usa/markets' },
  { name: 'New York', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: '3 Markets', label: 'New York City, Long Island and Westchester' },
  { value: 'Gateway Capital', label: 'Deepest institutional capital pool in the United States' },
  { value: 'Life Sciences', label: 'Expanding Manhattan and Westchester research clusters' },
  { value: 'Local Law 97', label: 'Emissions caps reshape building capital plans' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'overview',
    eyebrow: 'Market Overview',
    variant: 'editorial',
    title: 'The gateway market —',
    titleEm: 'where policy is a line item.',
    paragraphs: [
      'New York City remains the United States’ premier gateway commercial real estate market. It combines the deepest institutional capital pool in the country, a global tenant base in finance, media, technology, law, healthcare and education, and a supply-constrained island geography. Manhattan office, multifamily, retail, life sciences and hospitality assets are priced against global capital, and Long Island and Westchester add established suburban office, healthcare and residential markets.',
      'The market is also in a genuine transition. Hybrid work has split office demand between the best-located, best-amenitised buildings and older stock that requires capital or conversion. Life sciences continues to expand in Manhattan and Westchester. Multifamily remains institutionally sought-after, but a layered rent-regulation regime and the state’s good-cause eviction framework shape what owners can charge and how they operate. Building emissions regulation under Local Law 97, façade and safety rules, and the city’s property-tax system are now central to the capital plan of almost every large building.',
      'For institutional investors, New York is rarely a yield play at the point of acquisition. It is a long-duration hold, a currency of global capital and a market where operating excellence and regulatory fluency create value. That makes local expertise indispensable: a building’s tax class, regulatory history, lease structure and emissions profile can change the outcome more than the headline entry cap rate.',
      'Murivest advises institutions, family offices and private principals on New York acquisitions, dispositions and exchanges. We source off-market and brokered opportunities, frame the regulatory, tax and physical questions before a letter of intent, and coordinate local counsel, lenders, engineers and operating partners through closing. Our engagement is mandate-only and advisory; we are not a licensed New York real estate broker or a tax adviser.',
    ],
    atAGlance:
      'New York’s institutional commercial real estate spans New York City’s five boroughs — led by Manhattan — together with Long Island and Westchester, and selective upstate markets. Murivest focuses on multifamily, office, life sciences, retail, industrial and hospitality mandates, with explicit attention to rent regulation, Local Law 97, property tax and transfer costs.',
  },
  {
    id: 'metros',
    eyebrow: 'Metro Architecture',
    variant: 'cards',
    title: 'A city of markets —',
    titleEm: 'and a suburban ring that behaves differently.',
    intro:
      'Manhattan alone contains a dozen distinct office and residential submarkets. Long Island and Westchester operate on separate employment, tax and regulatory logic. We frame every New York mandate against the specific borough, submarket and building type.',
    cards: [
      {
        tag: 'Manhattan core',
        title: 'Midtown, Plaza District and Hudson Yards',
        desc: 'The deepest office market in the United States, where flight to quality concentrates demand in new and renovated towers. Older stock faces capital and conversion questions that need honest underwriting.',
      },
      {
        tag: 'Downtown & Midtown South',
        title: 'Technology, creative and transit-rich office',
        desc: 'Silicon Alley, the Flatiron district and the World Trade Center area attract technology, media and professional tenants, with a growing residential and hospitality base.',
      },
      {
        tag: 'Brooklyn & Queens',
        title: 'Outer-borough growth and last-mile',
        desc: 'Downtown Brooklyn, Long Island City and the industrial waterfront combine multifamily, office, retail and last-mile logistics. Supply and entitlement vary sharply by neighbourhood.',
      },
      {
        tag: 'Upper Manhattan & the Bronx',
        title: 'Workforce housing and value-add',
        desc: 'Rent-regulated and affordable housing dominate, with public programmes and tenant-protection rules shaping operations. These assets suit long-hold, mission-aligned capital with disciplined management.',
      },
      {
        tag: 'Long Island',
        title: 'Nassau and Suffolk counties',
        desc: 'Suburban office, retail, industrial and multifamily markets with distinct taxes and municipal approval processes. Healthcare and research institutions add specialised demand.',
      },
      {
        tag: 'Westchester & upstate',
        title: 'Corporate, life sciences and university markets',
        desc: 'Westchester combines corporate headquarters, life sciences and affluent residential demand. Buffalo, Rochester, Albany and Syracuse offer lower-basis industrial, healthcare and university-linked opportunities.',
      },
    ],
  },
  {
    id: 'assets',
    eyebrow: 'Asset Classes',
    variant: 'table',
    title: 'Where institutional capital',
    titleEm: 'is leaning.',
    intro:
      'A directional view of the New York asset classes we see most frequently in mandate discussions. Characterisations are indicative and are not forecasts; every acquisition is underwritten from primary documents.',
    table: {
      caption: 'Exhibit A · New York asset-class lens',
      sideNote: 'Indicative characterisation only',
      columns: ['Asset class', 'Market character', 'Diligence focus'],
      rows: [
        [
          'Multifamily',
          'Deep institutional demand shaped by rent regulation and strong long-term demand',
          'Rent regulation, good-cause eviction, property tax, Local Law 97 and capex',
        ],
        [
          'Office',
          'Flight to quality in Manhattan; older stock faces capital or conversion',
          'Lease rollover, emissions, amenity, conversion feasibility and capital cost',
        ],
        [
          'Life sciences',
          'Manhattan and Westchester research clusters with constrained lab supply',
          'Tenant funding, laboratory infrastructure, affiliation and lease structure',
        ],
        [
          'Retail',
          'Street retail and prime corridors recovering selectively by location',
          'Tenant sales, co-tenancy, rent structure and footfall',
        ],
        [
          'Industrial & last-mile',
          'Outer-borough waterfront and Long Island logistics serving a dense population',
          'Zoning, flood exposure, clear height and tenant credit',
        ],
        [
          'Hospitality',
          'Global tourism and business travel with high operating intensity',
          'Operator quality, brand, seasonality, labour cost and capital reserves',
        ],
      ],
      note: 'This exhibit is a general orientation for principals beginning a New York mandate. It is not investment advice, a forecast or an offer of any security, and it should not be relied upon without independent underwriting and local professional advice.',
    },
  },
  {
    id: 'drivers',
    eyebrow: 'Capital & Drivers',
    variant: 'kv',
    title: 'What moves New York pricing —',
    titleEm: 'and what we test first.',
    intro:
      'New York is a market where regulation, tax and building physics can outweigh the macro cycle. Our work is to make those inputs explicit before an offer is made.',
    rows: [
      {
        k: 'Global capital and gateway status',
        v: 'New York attracts sovereign wealth, pensions, family offices and international investors. That capital depth supports liquidity for the best assets but is selective, and we examine the exit buyer universe for each specific building rather than relying on the Manhattan label.',
      },
      {
        k: 'Technology, finance and talent',
        v: 'Finance, technology, media, law and healthcare employment underpin office and residential demand. We examine tenant concentration, lease expiries and the location preferences of the sectors that are actually growing.',
      },
      {
        k: 'Life sciences and healthcare',
        v: 'Academic medical centres and research institutions support laboratory and medical demand in Manhattan and Westchester. We test whether a building can genuinely serve lab users, including floor-to-floor height, vibration, ventilation and power.',
      },
      {
        k: 'Building emissions and Local Law 97',
        v: 'Emissions caps for larger buildings require capital planning and can affect operating costs, compliance and lender appetite. We review a building’s emissions profile and retrofit requirements before underwriting, and we treat compliance cost as a core capital item.',
      },
      {
        k: 'Rent regulation and tenant protections',
        v: 'Rent stabilisation, rent control and good-cause eviction rules constrain revenue and operations for much of the city’s housing stock. We confirm the regulatory status of every unit and stress-test rent growth within the applicable regime.',
      },
      {
        k: 'Taxes and outbound exchange capital',
        v: 'New York’s combined state and local taxes, property-tax classes and transfer taxes are material to basis and net proceeds. Many New York owners exchange into Florida, Texas and the Carolinas, while others acquire New York assets from lower-tax jurisdictions; both directions need early tax advice.',
      },
    ],
  },
  {
    id: 'risk',
    eyebrow: 'Risk & Governance',
    variant: 'dark',
    title: 'The risks we underwrite',
    titleEm: 'before the upside.',
    intro:
      'New York can be an exceptional long-duration holding. It can also absorb capital quickly through regulation, tax and retrofit obligations that were not priced at acquisition.',
    cards: [
      {
        title: 'Rent regulation and good cause',
        desc: 'A large share of New York City housing is subject to rent regulation and eviction protections. Confirm the status of each unit, the applicable rent guidelines and the operational constraints before underwriting revenue.',
      },
      {
        title: 'Local Law 97 and retrofit capital',
        desc: 'Emissions limits require building owners to invest in efficiency and electrification. Model compliance cost, timeline and financing, and confirm how the obligation interacts with leases, lenders and any planned capital works.',
      },
      {
        title: 'Office demand and conversion',
        desc: 'Older Manhattan and suburban office faces structural demand questions. Conversions to residential, life sciences or mixed use are expensive and heavily regulated; test floor plates, zoning, incentives and construction cost before committing.',
      },
      {
        title: 'Property tax and certifications',
        desc: 'New York City’s tax class system, assessed values and tax certiorari process can materially affect cash flow. Buyers should model taxes on the appropriate basis and obtain current tax bills and any outstanding certiorari positions.',
      },
      {
        title: 'Flood, coastal and building safety',
        desc: 'Coastal storm-surge and flood exposure, façade inspection requirements and building safety rules create ongoing capital obligations. Current insurance quotes, engineering reports and compliance records are required before contingencies are removed.',
      },
      {
        title: 'Execution under a hard clock',
        desc: 'A 1031 buyer cannot extend the 45-day identification or the 180-day closing. New York diligence — regulatory, tax, engineering, co-op or condo board where relevant — takes time, so we begin it before an asset is identified.',
      },
    ],
    quote:
      'In New York, the entry price is only the first number. Regulation and capital works write the rest of the story.',
  },
  {
    id: 'mandate',
    eyebrow: 'The Mandate',
    variant: 'steps',
    title: 'How Murivest works',
    titleEm: 'in New York.',
    intro:
      'Every engagement begins with a written scope and ends with an accountable file. We are advisers and sourcers, not a broker of record, a fund or a tax practice.',
    steps: [
      {
        step: '01',
        title: 'Confidential briefing',
        desc: 'We establish the target asset class, borough or suburban focus, cheque size, leverage, hold period and any exchange deadline, alongside the client’s tax and legal advisers.',
      },
      {
        step: '02',
        title: 'Written mandate',
        desc: 'Scope, fees, reporting, confidentiality and KYC/AML verification are documented before work begins. Mandates are accepted selectively and only where we believe the brief is achievable.',
      },
      {
        step: '03',
        title: 'Sourcing and screening',
        desc: 'Off-market relationships, operator networks and brokered processes are screened against the brief and presented with underwriting summaries covering regulation, tax and capital needs.',
      },
      {
        step: '04',
        title: 'Execution coordination',
        desc: 'We coordinate local counsel, lenders, engineers, emissions consultants and, where relevant, the qualified intermediary and licensed New York brokers through closing.',
      },
    ],
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'Which New York markets does Murivest cover?',
    answer:
      'We work across New York City’s five boroughs — especially Manhattan, Brooklyn and Queens — together with Long Island and Westchester, and selectively upstate markets such as Buffalo, Rochester, Albany and Syracuse. Coverage follows the client’s brief and our ability to diligence the opportunity properly.',
  },
  {
    question: 'Why should an institution still invest in New York City real estate?',
    answer:
      'New York remains the deepest gateway market in the United States, with a global tenant base, the country’s largest institutional capital pool, constrained island geography and long-duration demand across office, residential, life sciences and retail. It is rarely a high-yield entry market; the case rests on asset quality, basis and operating and regulatory execution.',
  },
  {
    question: 'How does rent regulation affect New York multifamily investment?',
    answer:
      'A significant share of New York City rental housing is subject to rent stabilisation or rent control, and state law provides good-cause eviction protections. These rules constrain rent increases, renewals and operations, and the regulatory status of each unit must be confirmed. We underwrite revenue within the applicable regime and involve specialist counsel before commitment.',
  },
  {
    question: 'What is Local Law 97 and why does it matter to buyers?',
    answer:
      'Local Law 97 sets greenhouse-gas emissions limits for larger New York City buildings, with compliance obligations and potential penalties. Owners may need to invest in efficiency, electrification or operational changes. Buyers should obtain a building’s emissions profile, model retrofit cost and timeline, and consider how the obligation interacts with leases and lender requirements.',
  },
  {
    question: 'Are New York office conversions a viable investment strategy?',
    answer:
      'Selectively. Converting older office buildings to residential, life sciences or mixed use can create value, but it is expensive and heavily regulated. Floor plates, window line, plumbing, zoning, incentives and construction cost determine feasibility. We test these with specialist consultants before presenting a conversion case.',
  },
  {
    question: 'How do New York property taxes and transfer taxes affect a purchase?',
    answer:
      'New York City’s property-tax classes and assessed values, and state and city transfer taxes, are material to basis and net proceeds. The tax burden can differ substantially between buildings that look similar. Buyers should obtain current tax bills, understand the applicable class and any certiorari history, and model transfer costs with counsel.',
  },
  {
    question: 'What is the investment case for Westchester and Long Island?',
    answer:
      'Westchester combines corporate headquarters, life sciences, healthcare and affluent residential demand, while Long Island offers established suburban office, retail, industrial and multifamily markets. Both have their own tax and municipal approval processes and can provide lower-basis alternatives to Manhattan for suitable mandates.',
  },
  {
    question: 'Do New York owners use 1031 exchanges to leave the state?',
    answer:
      'Yes. New York’s combined state and local tax burden makes Florida, Texas and the Carolinas attractive destinations for New York exchange buyers. New York tax treatment of in-state and out-of-state replacement property should be confirmed with a New York tax adviser before a sale closes.',
  },
  {
    question: 'Is Murivest a licensed New York real estate broker?',
    answer:
      'No. Murivest provides mandate-based commercial real estate advisory and sourcing. Where a transaction requires a licensed New York broker or agent, we work alongside one — just as we work alongside your tax counsel, qualified intermediary and lender. Murivest does not provide tax, legal or investment advice.',
  },
  {
    question: 'How does a New York mandate begin?',
    answer:
      'With a confidential briefing. We discuss your objectives, constraints and timeline, then document a written scope covering mandate parameters, fees, reporting and confidentiality, subject to KYC/AML verification. No engagement proceeds without a signed scope.',
  },
];

const RELATED = [
  { label: 'All US Markets', href: '/usa/markets' },
  { label: 'Office Advisory', href: '/usa/properties/office' },
  { label: 'US Multifamily Advisory', href: '/usa/properties/multifamily' },
  { label: 'Life Sciences', href: '/usa/properties/life-sciences' },
  { label: '1031 Exchange Advisory', href: '/usa/1031-exchange' },
  { label: 'Florida Market Practice', href: '/usa/markets/florida' },
  { label: 'Texas Market Practice', href: '/usa/markets/texas' },
];

const SOURCES = [
  { label: 'Empire State Development', href: 'https://esd.ny.gov/' },
  { label: 'New York State Homes and Community Renewal', href: 'https://hcr.ny.gov/' },
  { label: 'US Census Bureau — QuickFacts', href: 'https://www.census.gov/quickfacts/' },
];

const NOTICE =
  'This page is general information about the New York commercial real estate market and is not tax, legal or investment advice, nor an offer of any security. Murivest provides mandate-based commercial real estate advisory and sourcing, working alongside the investor’s own advisers and licensed US professionals. All engagements are subject to written scope, KYC/AML verification and confidentiality. Market characterisations are indicative and subject to change.';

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
      isPartOf: { '@type': 'WebSite', name: 'Murivest Group Ltd', url: BASE },
      breadcrumb: { '@id': `${URL}#breadcrumb` },
      about: {
        '@type': 'Place',
        name: 'New York',
        containedInPlace: { '@type': 'Country', name: 'United States' },
      },
      publisher: { '@type': 'Organization', name: 'Murivest Group Ltd', url: BASE },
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

/* ─── PAGE ────────────────────────────────────────────────────── */
export default function NewYorkMarketPage() {
  return (
    <EditorialPage
      eyebrow="New York · Market Practice"
      title="The gateway market,"
      titleEm="where policy is a line item."
      description="Murivest advises institutions, family offices and private principals on New York commercial real estate — multifamily, office, life sciences and retail across Manhattan, the outer boroughs, Long Island and Westchester. Engagements are mandate-only and adviser-coordinated."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="The questions principals and their advisers raise first when they look at New York — and the answers we would give at the briefing table."
      related={RELATED}
      sources={SOURCES}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="New York rewards fluency."
      closingEm="Begin with a confidential briefing."
      closingDescription="We will map the submarkets, asset classes and regulatory obligations that fit your brief — and tell you plainly where tax, emissions or basis makes an opportunity unworkable."
      primaryLabel="Discuss a New York Mandate"
      primaryHref="/usa/contact"
      secondaryLabel="All US Markets"
      secondaryHref="/usa/markets"
      midCtaTitle="In New York, regulation and capital works decide the outcome."
      midCtaEm="Underwrite them before you bid."
      midCtaLabel="Request a Confidential Briefing"
      midCtaHref="/usa/contact"
      jsonLd={jsonLd}
    />
  );
}
