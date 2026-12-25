import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialCrumb,
  type EditorialFaq,
  type EditorialSection,
  type EditorialStat,
} from '../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/markets';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'US Commercial Real Estate Markets | Murivest';
const DESCRIPTION =
  'Mandate-only commercial real estate advisory across eleven US state markets — Texas, Florida, California, New York, Georgia, Arizona, the Carolinas, Tennessee, Nevada and Colorado. Institutional sourcing, underwriting and exchange coordination.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'US commercial real estate markets',
    'commercial real estate advisory USA',
    'institutional real estate sourcing',
    'Texas commercial real estate',
    'Florida commercial real estate',
    'California commercial real estate',
    'New York commercial real estate',
    'Sun Belt multifamily investment',
    'US industrial real estate',
    '1031 exchange replacement property',
    'family office real estate USA',
    'Mandate-based real estate advisory',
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
  { name: 'Markets', path: PATH },
];

const STATES = [
  {
    name: 'Texas',
    slug: 'texas',
    tag: 'Sun Belt · 4 metros',
    desc: 'Dallas–Fort Worth, Houston, Austin and San Antonio — energy, technology, advanced manufacturing and one of the deepest industrial and multifamily markets in the country.',
  },
  {
    name: 'Florida',
    slug: 'florida',
    tag: 'Gateway · 4 metros',
    desc: 'Miami, Tampa Bay, Orlando and Jacksonville — population growth, global trade, tourism and a demanding insurance, flood and condominium-reform risk stack.',
  },
  {
    name: 'California',
    slug: 'california',
    tag: 'Gateway · 4 markets',
    desc: 'Los Angeles, the Bay Area, San Diego and the Inland Empire — industrial, life sciences and supply-constrained multifamily inside the country’s most regulated market.',
  },
  {
    name: 'New York',
    slug: 'new-york',
    tag: 'Gateway · 3 markets',
    desc: 'New York City, Long Island and Westchester — the deepest capital pool in the United States, where rent regulation, Local Law 97 and office reset define the underwriting.',
  },
  {
    name: 'Georgia',
    slug: 'georgia',
    tag: 'Southeast · 3 markets',
    desc: 'Atlanta, Savannah and Augusta — the world’s busiest airport, the Port of Savannah, a film-production ecosystem and a diversified corporate economy.',
  },
  {
    name: 'Arizona',
    slug: 'arizona',
    tag: 'Sun Belt · 2 metros',
    desc: 'Phoenix and Tucson — semiconductor-led manufacturing, data centres and sustained in-migration, underwritten against water, power and supply constraints.',
  },
  {
    name: 'North Carolina',
    slug: 'north-carolina',
    tag: 'Southeast · 3 markets',
    desc: 'Charlotte, Raleigh–Durham and the Piedmont Triad — banking and corporate headquarters in the west, life sciences and research in the east.',
  },
  {
    name: 'South Carolina',
    slug: 'south-carolina',
    tag: 'Southeast · 3 markets',
    desc: 'Charleston, Greenville–Spartanburg and Columbia — BMW, Boeing, the Port of Charleston and a manufacturing economy with coastal exposure.',
  },
  {
    name: 'Tennessee',
    slug: 'tennessee',
    tag: 'Southeast · 4 metros',
    desc: 'Nashville, Memphis, Knoxville and Chattanooga — healthcare headquarters, FedEx logistics and advanced manufacturing, with no personal income tax.',
  },
  {
    name: 'Nevada',
    slug: 'nevada',
    tag: 'Mountain West · 2 metros',
    desc: 'Las Vegas and Reno–Sparks — hospitality and gaming, logistics, data centres and no personal income tax, shaped by water, power and land constraints.',
  },
  {
    name: 'Colorado',
    slug: 'colorado',
    tag: 'Mountain West · 3 metros',
    desc: 'Denver, Boulder and Colorado Springs — aerospace, technology, life sciences and a Front Range economy underwritten for hail, water and supply.',
  },
];

const STATS: EditorialStat[] = [
  { value: '11 States', label: 'Published state market practices across the United States' },
  { value: '4 Core Sectors', label: 'Multifamily, industrial, office and retail — plus specialist assets' },
  { value: '45 / 180 Days', label: 'Statutory exchange deadlines we plan every mandate around' },
  { value: 'Mandate-only', label: 'Written scope, KYC/AML verification and adviser coordination' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'overview',
    eyebrow: 'Market Coverage',
    variant: 'editorial',
    title: 'Market selection is the first',
    titleEm: 'mandate decision.',
    paragraphs: [
      'Commercial real estate is a local business dressed in national headlines. The same interest rate, the same capital market and the same national growth statistic produce very different outcomes in Dallas, Detroit or downtown San Francisco. For an institution, family office or private principal, deciding where to invest is not a map exercise; it is the first and most consequential underwriting judgment.',
      'Murivest publishes eleven state market practices across the United States: Texas, Florida, California, New York, Georgia, Arizona, North Carolina, South Carolina, Tennessee, Nevada and Colorado. Between them they cover the principal Sun Belt growth corridors, the two coastal gateways, the Southeast manufacturing belt and the Mountain West. Each page sets out the metros we cover, the asset classes we see most often, the drivers that move pricing and the risks we underwrite before the upside.',
      'Our coverage is deliberately selective. We do not claim a presence in every state, and we accept mandates only where we can diligence an opportunity properly through local counsel, engineers, insurers and licensed brokers. Where a client’s brief falls outside these markets, we will say so plainly and, where appropriate, help define what credible coverage would require.',
      'Every engagement is mandate-only. That means a written scope, agreed fees, KYC/AML verification, confidentiality and a defined acquisition brief before any sourcing begins. We are advisers and sourcers; we are not a licensed real estate broker, a fund, a tax adviser or a law firm. We work alongside the client’s own advisers and the local professionals a transaction requires.',
    ],
    atAGlance:
      'This hub brings together Murivest’s eleven US state market practices. Each state page provides a market overview, metro architecture, asset-class lens, capital drivers, risk framework, mandate process and frequently asked questions. Together they describe how we source, underwrite and coordinate commercial real estate mandates across the United States.',
  },
  {
    id: 'coverage',
    eyebrow: 'The Eleven Practices',
    variant: 'cards',
    title: 'Eleven states, one standard —',
    titleEm: 'written scope and local rigour.',
    intro:
      'Each state practice is a live advisory capability, not a landing page. Select a state below for the full market brief, or follow the links at the foot of this page.',
    cards: STATES.map((s) => ({
      tag: s.tag,
      title: s.name,
      desc: s.desc,
    })),
  },
  {
    id: 'state-by-state',
    eyebrow: 'State by State',
    variant: 'kv',
    title: 'What each practice covers —',
    titleEm: 'in one line.',
    intro:
      'A concise orientation to the metros and sector biases of each state practice. The full brief for each state is linked at the foot of this page.',
    rows: [
      {
        k: 'Texas',
        v: 'Dallas–Fort Worth, Houston, Austin and San Antonio. Multifamily, industrial, office, healthcare and land. The deepest institutional market in the Sun Belt, with property tax and insurance as core underwriting items.',
      },
      {
        k: 'Florida',
        v: 'Miami, Tampa Bay, Orlando, Jacksonville, with southwest Florida and the Space Coast. Multifamily, industrial, office, hospitality and land. No personal income tax, a global gateway and a demanding catastrophe risk stack.',
      },
      {
        k: 'California',
        v: 'Los Angeles, Orange County, the Bay Area, San Diego and the Inland Empire. Industrial, life sciences, multifamily, office and development. The most regulated and highest-tax market in the set, and still the deepest.',
      },
      {
        k: 'New York',
        v: 'New York City, Long Island and Westchester, with selective upstate coverage. Multifamily, office, life sciences, retail and industrial. Rent regulation, Local Law 97 and property tax drive the capital plan.',
      },
      {
        k: 'Georgia',
        v: 'Atlanta, Savannah, Augusta, Athens, Macon and Columbus. Industrial and logistics, multifamily, office, life sciences and film-production real estate. Port, airport and corporate base.',
      },
      {
        k: 'Arizona',
        v: 'Greater Phoenix and Tucson, with northern Arizona and Pinal County. Multifamily, industrial, data centres, office and land. Semiconductor-led manufacturing, in-migration and explicit water and power diligence.',
      },
      {
        k: 'North Carolina',
        v: 'Charlotte, Raleigh–Durham, the Piedmont Triad and regional cities. Life sciences, industrial, multifamily and office. Banking, research universities and an advanced-manufacturing corridor.',
      },
      {
        k: 'South Carolina',
        v: 'Charleston, Greenville–Spartanburg, Columbia, Myrtle Beach and the Lowcountry. Industrial, multifamily, hospitality, office and land. BMW, Boeing, the Port of Charleston and a coastal risk stack.',
      },
      {
        k: 'Tennessee',
        v: 'Nashville, Memphis, Knoxville and Chattanooga, with Clarksville and the Tri-Cities. Multifamily, industrial, healthcare and medical office, office and hospitality. No personal income tax; healthcare and logistics concentration.',
      },
      {
        k: 'Nevada',
        v: 'Las Vegas, Reno–Sparks and the Storey County corridor. Multifamily, industrial, data centres, hospitality and gaming, retail and land. No personal income tax; water, power and tourism cyclicality.',
      },
      {
        k: 'Colorado',
        v: 'Denver, Boulder, Aurora, Colorado Springs and northern Colorado. Multifamily, life sciences and medical, industrial, office and resort hospitality. Aerospace, research and a Front Range climate risk stack.',
      },
    ],
  },
  {
    id: 'comparison',
    eyebrow: 'Coverage Map',
    variant: 'table',
    title: 'The eleven states',
    titleEm: 'at a glance.',
    intro:
      'A side-by-side orientation to the markets we cover. Tax references are indicative, current only at the review date and subject to legislative change; verify your own position with a qualified US tax adviser.',
    table: {
      caption: 'Exhibit A · Murivest US state market coverage',
      sideNote: 'Reviewed 2026-11-21 · indicative only',
      columns: ['State', 'Metros', 'Income tax', 'Signature sector'],
      rows: [
        ['Texas', '4', 'None', 'Energy & logistics'],
        ['Florida', '4', 'None', 'Hospitality & trade'],
        ['California', '4', 'High', 'Life sciences & ports'],
        ['New York', '3', 'High', 'Office & life sciences'],
        ['Georgia', '3', 'Declining', 'Logistics & film'],
        ['Arizona', '2', 'Flat · low', 'Semiconductors'],
        ['North Carolina', '3', 'Declining', 'Life sciences & banking'],
        ['South Carolina', '3', 'Declining', 'Automotive & port'],
        ['Tennessee', '4', 'None', 'Healthcare & logistics'],
        ['Nevada', '2', 'None', 'Hospitality & data centres'],
        ['Colorado', '3', 'Flat · low', 'Aerospace & research'],
      ],
      note: 'Metro counts refer to the principal markets described in each state practice. Income tax descriptions are general and indicative only, do not reflect local taxes or special regimes, and may change. Nothing in this exhibit is tax advice.',
    },
  },
  {
    id: 'selection',
    eyebrow: 'Selection Discipline',
    variant: 'dark',
    title: 'How we decide where',
    titleEm: 'to work.',
    intro:
      'Before a single property is introduced, we apply the same six tests to every market and every mandate. They are the reasons a state appears on this list — and the reasons some opportunities do not proceed.',
    cards: [
      {
        title: 'Employment depth',
        desc: 'We look for a diversified employment base rather than a single industry or employer. Concentration can create opportunity, but it must be understood and stress-tested.',
      },
      {
        title: 'Supply and liquidity',
        desc: 'We examine the construction pipeline, concession levels and the depth of the exit buyer pool. A market that cannot be exited at a credible basis is not an institutional market for our purposes.',
      },
      {
        title: 'Infrastructure and resources',
        desc: 'Power, water, transport and utility capacity determine what can be built and operated. In Arizona, Nevada, Colorado, Texas and the Southeast, these are primary diligence items.',
      },
      {
        title: 'Tax and regulation',
        desc: 'Property tax, income tax, rent regulation, emissions rules and transfer taxes alter cash flow and exit arithmetic. We model them before an offer and involve local counsel early.',
      },
      {
        title: 'Physical risk and insurance',
        desc: 'Wind, flood, hail, wildfire and seismic exposure can reprice an asset quickly. Current bindable insurance quotes and engineering reports are required before contingencies are removed.',
      },
      {
        title: 'Access and basis',
        desc: 'Off-market relationships and a pre-agreed acquisition brief matter more than auction stamina. We would rather decline a competitive process than stretch a basis to win it.',
      },
    ],
    quote:
      'The map tells you where the growth is. The underwriting tells you whether you are paying for it twice.',
  },
  {
    id: 'mandate',
    eyebrow: 'The Mandate',
    variant: 'steps',
    title: 'How a multi-market mandate',
    titleEm: 'is run.',
    intro:
      'Whether a brief spans one state or several, the process is the same: define the target, document the scope, source against it and execute with local professionals.',
    steps: [
      {
        step: '01',
        title: 'Confidential briefing',
        desc: 'We establish the target sectors, candidate markets, cheque size, leverage, hold period and any exchange deadline, alongside the client’s tax and legal advisers.',
      },
      {
        step: '02',
        title: 'Written mandate',
        desc: 'Scope, fees, reporting, confidentiality and KYC/AML verification are documented before work begins. Mandates are accepted selectively and only where the brief is achievable.',
      },
      {
        step: '03',
        title: 'Sourcing and screening',
        desc: 'Off-market relationships, operator networks and brokered processes across the covered states are screened against the brief and presented with underwriting summaries.',
      },
      {
        step: '04',
        title: 'Execution coordination',
        desc: 'We coordinate local counsel, lenders, insurers, engineers, licensed brokers and, where relevant, the qualified intermediary through closing in each jurisdiction.',
      },
    ],
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'Which US markets does Murivest cover?',
    answer:
      'We publish eleven state market practices: Texas, Florida, California, New York, Georgia, Arizona, North Carolina, South Carolina, Tennessee, Nevada and Colorado. Each has a dedicated page setting out the metros, asset classes, drivers and risks we underwrite.',
  },
  {
    question: 'How does Murivest choose which market fits an investor?',
    answer:
      'We start with the brief: asset class, target income and growth profile, leverage, hold period and risk tolerance. We then match those parameters against employment depth, supply and liquidity, infrastructure, tax and regulation, physical risk and the availability of suitable assets at a credible basis. The answer is often a submarket rather than a state.',
  },
  {
    question: 'Does Murivest cover only multifamily?',
    answer:
      'Multifamily is a core sector, but we also work across industrial and logistics, office, retail, healthcare and medical office, life sciences, hospitality, data centres and land where a mandate and our diligence capability support it. Each state page describes the sector biases we see most often in that market.',
  },
  {
    question: 'Can Murivest advise in a state not on this list?',
    answer:
      'We accept mandates outside these eleven states only where we can establish appropriate local coverage through counsel, engineers, insurers and licensed brokers. We would rather tell a client plainly that a market is outside our current capability than pretend to a presence we do not have.',
  },
  {
    question: 'Are these state practices licensed real estate brokerages?',
    answer:
      'No. Murivest provides mandate-based commercial real estate advisory and sourcing. Each state practice is an advisory capability, not a brokerage. Where a transaction requires a licensed broker or agent in a state, we work alongside one, just as we work alongside your tax counsel, qualified intermediary and lender.',
  },
  {
    question: 'How do 1031 exchange deadlines affect market selection?',
    answer:
      'A 1031 buyer must identify replacement property within 45 days of closing and complete the acquisition within 180 days, or by the return due date if earlier. Those deadlines cannot be extended, so market selection and sourcing should begin before the relinquished property closes. We build the exchange calendar into every relevant mandate.',
  },
  {
    question: 'How does Murivest charge for a mandate?',
    answer:
      'Fees are agreed in writing before work begins, structured as a mandate fee for the defined scope. Any transaction-related compensation is disclosed in the scope. We do not accept engagements where the fee structure would compromise the independence of our advice.',
  },
  {
    question: 'Does Murivest provide tax, legal or investment advice?',
    answer:
      'No. Murivest provides commercial real estate advisory and sourcing. Nothing on this site is tax, legal or investment advice, and we do not provide valuations for financial reporting, legal opinions or tax opinions. Clients should rely on their own qualified US and local advisers.',
  },
  {
    question: 'How does a mandate begin?',
    answer:
      'With a confidential briefing. We discuss your objectives, constraints and timeline, then document a written scope covering mandate parameters, fees, reporting and confidentiality, subject to KYC/AML verification. No engagement proceeds without a signed scope.',
  },
];

const RELATED = [
  ...STATES.map((s) => ({ label: `${s.name} Market Practice`, href: `${PATH}/${s.slug}` })),
  { label: '1031 Exchange Advisory', href: '/usa/1031-exchange' },
  { label: 'US Multifamily Advisory', href: '/usa/properties/multifamily' },
];

const SOURCES = [
  { label: 'US Census Bureau — QuickFacts', href: 'https://www.census.gov/quickfacts/' },
  { label: 'US Bureau of Labor Statistics', href: 'https://www.bls.gov/' },
  {
    label: 'IRS: Like-Kind Exchanges Under IRC Section 1031',
    href: 'https://www.irs.gov/businesses/small-businesses-self-employed/like-kind-exchanges-under-irc-section-1031',
  },
];

const NOTICE =
  'This page is general information about the US commercial real estate markets Murivest covers and is not tax, legal or investment advice, nor an offer of any security. Murivest provides mandate-based commercial real estate advisory and sourcing, working alongside the investor’s own advisers and licensed US professionals in each state. All engagements are subject to written scope, KYC/AML verification and confidentiality. Market characterisations and tax references are indicative, current only at the review date and subject to change.';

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
        '@type': 'Country',
        name: 'United States',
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
      '@type': 'ItemList',
      '@id': `${URL}#markets`,
      name: 'Murivest US state market practices',
      itemListElement: STATES.map((s, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: `${s.name} Market Practice`,
        url: `${BASE}${PATH}/${s.slug}`,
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
export default function MarketsHubPage() {
  return (
    <EditorialPage
      eyebrow="United States · Market Coverage"
      title="Eleven states. One standard of"
      titleEm="mandate-based advisory."
      description="Murivest publishes dedicated market practices across eleven US states — from the Sun Belt growth corridors to the coastal gateways and the Mountain West. Each combines local sourcing and diligence with a single institutional standard: written scope, KYC/AML verification and adviser-coordinated execution."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="The questions principals and their advisers raise first about our market coverage — and the answers we would give at the briefing table."
      related={RELATED}
      sources={SOURCES}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="Choose the market with evidence."
      closingEm="Begin with a confidential briefing."
      closingDescription="Tell us the sectors, markets and capital parameters you are considering. We will tell you plainly where the opportunity set is credible — and where it is not."
      primaryLabel="Request a Mandate"
      primaryHref="/usa/contact"
      secondaryLabel="1031 Exchange Advisory"
      secondaryHref="/usa/1031-exchange"
      midCtaTitle="The right market is the one where your basis survives the hold."
      midCtaEm="Let us help you choose it."
      midCtaLabel="Request a Confidential Briefing"
      midCtaHref="/usa/contact"
      jsonLd={jsonLd}
    />
  );
}
