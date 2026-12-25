import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialCrumb,
  type EditorialFaq,
  type EditorialSection,
  type EditorialStat,
} from '../../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/markets/colorado';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Colorado Commercial Real Estate Advisory | Murivest';
const DESCRIPTION =
  'Mandate-only commercial real estate advisory across Colorado — Denver, Boulder, Aurora and Colorado Springs. Multifamily, life sciences, industrial and selective office mandates for institutions, family offices and private principals.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'Colorado commercial real estate',
    'Denver multifamily investment',
    'Boulder life sciences real estate',
    'Denver Tech Center office',
    'Colorado Springs commercial property',
    'Aurora industrial real estate',
    'Colorado 1031 exchange',
    'institutional real estate advisory Colorado',
    'family office real estate Colorado',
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
  { name: 'Colorado', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: '3 Metros', label: 'Denver, Boulder Valley and Colorado Springs' },
  { value: '4.4% Flat', label: 'Colorado statutory individual income tax rate' },
  { value: 'Aerospace', label: 'Aerospace and defence cluster along the Front Range' },
  { value: 'Anschutz', label: 'Medical campus anchors Aurora’s life sciences cluster' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'overview',
    eyebrow: 'Market Overview',
    variant: 'editorial',
    title: 'A Front Range economy —',
    titleEm: 'narrow in geography, broad in talent.',
    paragraphs: [
      'Colorado’s commercial real estate is concentrated along the Front Range, where most of the state’s population and almost all of its institutional-quality stock sit. Denver is the anchor: a diversified metropolitan economy spanning financial services, technology, aerospace, defence, energy, healthcare and logistics. Boulder adds a dense innovation economy in technology and life sciences. Aurora hosts one of the country’s largest medical campuses. Colorado Springs contributes a substantial defence, aerospace and technology base of its own.',
      'The state’s appeal to capital is easy to state and hard to replicate. Colorado offers a highly educated workforce, a business environment that has attracted corporate relocations and venture investment, and a quality of life that continues to draw domestic migration. Those same attributes keep entry pricing competitive and make asset selection — submarket, vintage, tenant and basis — the difference between a good Colorado investment and an average one.',
      'The current cycle has sharpened the distinctions. Denver has worked through a significant multifamily supply pipeline, and concessions have appeared in parts of the metro. Older downtown office faces structural demand questions and is increasingly viewed through a conversion lens. Life sciences and medical office around the Anschutz campus, industrial corridors serving Denver International Airport and the northern Front Range, and well-located Boulder and Denver Tech Center assets continue to attract institutional interest. Insurance — particularly Front Range hail — and water are recurring diligence topics.',
      'Murivest advises institutions, family offices and private principals on Colorado acquisitions and exchanges. We source off-market and brokered opportunities, frame the metro, insurance, water and tax questions early, and coordinate local counsel, lenders and operating partners through closing. Our engagement is mandate-only and advisory; we are not a licensed Colorado real estate broker or a tax adviser.',
    ],
    atAGlance:
      'Colorado’s institutional markets run along the Front Range: the Denver metropolitan area, the Boulder Valley, the Aurora and Anschutz life-sciences corridor, and Colorado Springs, with Fort Collins and northern Colorado as a growing extension. Murivest focuses on multifamily, life sciences and medical, industrial, and selective office and hospitality mandates.',
  },
  {
    id: 'metros',
    eyebrow: 'Metro Architecture',
    variant: 'cards',
    title: 'The Front Range, submarket',
    titleEm: 'by submarket.',
    intro:
      'Denver is a ring of distinct employment and residential nodes rather than a single downtown. Boulder, Aurora and Colorado Springs each operate as their own markets with their own demand drivers.',
    cards: [
      {
        tag: 'Downtown Denver & RiNo',
        title: 'Urban core and the opportunity to convert',
        desc: 'Older office, new residential and a dense amenity base. The core is a value-add and conversion market where capital expenditure and entitlement feasibility drive the case.',
      },
      {
        tag: 'Denver Tech Center & Southeast',
        title: 'Corporate office and established suburbs',
        desc: 'A long-standing corporate office corridor surrounded by affluent residential areas. It appeals to mandates seeking established tenant bases and resilient multifamily fundamentals.',
      },
      {
        tag: 'Boulder & Broomfield',
        title: 'Innovation economy and constrained supply',
        desc: 'Technology and life sciences in a tightly controlled growth environment. High barriers to entry support incumbent values but limit development opportunities.',
      },
      {
        tag: 'Aurora & Anschutz',
        title: 'Healthcare, research and industrial land',
        desc: 'The Anschutz medical campus anchors a life-sciences and medical cluster, while Aurora’s eastern corridors serve industrial and logistics users tied to the airport.',
      },
      {
        tag: 'Colorado Springs',
        title: 'Defence, aerospace and value',
        desc: 'A substantial military, aerospace and technology employment base with a lower entry basis than Denver. The market is smaller and more reliant on federal spending cycles, which we underwrite explicitly.',
      },
      {
        tag: 'Northern Colorado',
        title: 'Fort Collins, Loveland and Greeley',
        desc: 'University, agriculture, manufacturing and energy services create a growing regional economy. Industrial and multifamily opportunities here often appeal to yield-focused mandates.',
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
      'A directional view of the Colorado asset classes we see most frequently in mandate discussions. Characterisations are indicative and are not forecasts; every acquisition is underwritten from primary documents.',
    table: {
      caption: 'Exhibit A · Colorado asset-class lens',
      sideNote: 'Indicative characterisation only',
      columns: ['Asset class', 'Market character', 'Diligence focus'],
      rows: [
        [
          'Multifamily',
          'Deep Denver market working through a substantial supply cycle',
          'Submarket concessions, lease-up, rent-to-income and insurance',
        ],
        [
          'Life sciences & medical office',
          'Anschutz, Boulder and the Denver Tech Center attract research and physician demand',
          'Tenant funding, laboratory infrastructure, lease rollover and affiliation',
        ],
        [
          'Industrial & logistics',
          'Aurora, Commerce City and the airport corridor serve regional distribution',
          'Clear height, tenant credit, power and land basis',
        ],
        [
          'Office',
          'Downtown reset and flight to quality; conversion candidates are emerging',
          'Lease rollover, capital expenditure, amenities, zoning and conversion cost',
        ],
        [
          'Retail',
          'Affluent suburban corridors and neighbourhood centres in Denver and Boulder',
          'Tenant sales, co-tenancy and infill redevelopment optionality',
        ],
        [
          'Hospitality & mountain resorts',
          'Ski and resort markets with high barriers to entry and seasonality',
          'Operator quality, seasonality, capital reserves and insurance',
        ],
      ],
      note: 'This exhibit is a general orientation for principals beginning a Colorado mandate. It is not investment advice, a forecast or an offer of any security, and it should not be relied upon without independent underwriting and local professional advice.',
    },
  },
  {
    id: 'drivers',
    eyebrow: 'Capital & Drivers',
    variant: 'kv',
    title: 'What moves Colorado pricing —',
    titleEm: 'and what we test first.',
    intro:
      'Colorado benefits from genuine structural advantages. The underwriting challenge is to avoid paying for them twice, and to price the physical and policy risks that come with the Front Range.',
    rows: [
      {
        k: 'Talent, migration and affordability',
        v: 'The state’s educated workforce and quality of life continue to attract residents and employers, though housing costs have pushed some growth toward Colorado Springs, northern Colorado and out of state. We test whether demand is broad-based or concentrated in a single industry.',
      },
      {
        k: 'Aerospace, defence and federal spending',
        v: 'Lockheed Martin, BAE Systems legacy Ball operations, United Launch Alliance and a deep supplier network underpin Colorado Springs, Aurora and the broader Front Range. Federal budgets and programme timing are real risks that we stress-case.',
      },
      {
        k: 'Technology and life sciences',
        v: 'Boulder and Denver’s technology base and the Anschutz medical campus give life sciences real depth. We examine tenant funding, lease expiries and whether laboratory or medical space is genuinely fitted for the users being targeted.',
      },
      {
        k: 'Water and land use',
        v: 'Front Range water supply is governed by a complex system of decrees, compacts and municipal allocations, and new development must demonstrate supply. We treat water as a primary diligence item for land, multifamily and industrial mandates and involve specialist counsel early.',
      },
      {
        k: 'Hail and insurance',
        v: 'The Front Range is one of the most hail-exposed regions in the United States, and property insurance costs have risen accordingly. Current bindable quotes and realistic deductibles belong in the underwriting from day one.',
      },
      {
        k: 'Property tax and exchange capital',
        v: 'Colorado’s property tax system has been subject to recent legislative reform, and assessment rates and exemptions should be confirmed with counsel. Low state income tax relative to the coasts makes Colorado a natural destination for 1031 exchange buyers, though competition for core assets is strong.',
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
      'Colorado is a high-quality market that can still surprise a buyer who treats lifestyle appeal as a substitute for physical and policy diligence.',
    cards: [
      {
        title: 'Hail, wind and insurance',
        desc: 'Front Range hail events have driven significant insurance losses. Confirm current bindable coverage, roof condition, deductibles and lender requirements before removing contingencies.',
      },
      {
        title: 'Water and entitlement',
        desc: 'New development needs a demonstrated water supply and municipal approvals in a state where water rights are actively adjudicated. We require documentary evidence and specialist counsel before commitment.',
      },
      {
        title: 'Multifamily supply and concessions',
        desc: 'Denver has absorbed a large pipeline of new apartments. Underwrite lease-up pace and concession levels against a stabilised rent roll, not pro forma rent growth.',
      },
      {
        title: 'Construction defects and condominiums',
        desc: 'Colorado’s construction-defects framework has historically constrained for-sale condominium development and affects conversion feasibility. Any condo or conversion strategy requires specialist legal analysis.',
      },
      {
        title: 'Office demand and conversion cost',
        desc: 'Downtown office conversions to residential or other uses are attractive in principle and expensive in practice. We test floor plates, plumbing, zoning, incentive availability and construction cost before presenting a conversion case.',
      },
      {
        title: 'Execution under a hard clock',
        desc: 'A 1031 buyer cannot extend the 45-day identification or the 180-day closing. Colorado diligence — water, insurance, entitlements, survey — takes time, so we begin it before an asset is identified.',
      },
    ],
    quote:
      'Colorado sells a way of life. We underwrite a cash flow. The two are not the same document.',
  },
  {
    id: 'mandate',
    eyebrow: 'The Mandate',
    variant: 'steps',
    title: 'How Murivest works',
    titleEm: 'in Colorado.',
    intro:
      'Every engagement begins with a written scope and ends with an accountable file. We are advisers and sourcers, not a broker of record, a fund or a tax practice.',
    steps: [
      {
        step: '01',
        title: 'Confidential briefing',
        desc: 'We establish the target asset class, Front Range focus, cheque size, leverage, hold period and any exchange deadline, alongside the client’s tax and legal advisers.',
      },
      {
        step: '02',
        title: 'Written mandate',
        desc: 'Scope, fees, reporting, confidentiality and KYC/AML verification are documented before work begins. Mandates are accepted selectively and only where we believe the brief is achievable.',
      },
      {
        step: '03',
        title: 'Sourcing and screening',
        desc: 'Off-market relationships, operator networks and brokered processes are screened against the brief and presented with underwriting summaries covering insurance, water and capital needs.',
      },
      {
        step: '04',
        title: 'Execution coordination',
        desc: 'We coordinate local counsel, lenders, insurers, engineers and, where relevant, the qualified intermediary and licensed Colorado brokers through closing.',
      },
    ],
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'Which Colorado markets does Murivest cover?',
    answer:
      'We focus on the Denver metropolitan area — including the urban core, the Denver Tech Center, Aurora and the airport corridors — together with the Boulder Valley, Colorado Springs and northern Colorado. Coverage follows the client’s brief and our ability to diligence the opportunity, not a fixed map.',
  },
  {
    question: 'Why do institutional investors look at Denver?',
    answer:
      'Denver offers a diversified employment base across financial services, technology, aerospace, defence, energy and healthcare, a highly educated workforce and a business environment that has attracted corporate relocations. It is a smaller market than the coastal gateways, with fewer core assets competing for capital, and it has deep multifamily and industrial fundamentals.',
  },
  {
    question: 'How significant is hail risk to Colorado property insurance?',
    answer:
      'Very significant. The Front Range is one of the most hail-exposed regions in the United States, and insurers have raised premiums and deductibles after repeated loss events. Buyers should obtain current, bindable quotes, inspect roof condition and underwrite a realistic insurance load rather than relying on the seller’s historical expense ratio.',
  },
  {
    question: 'Is water a problem for Colorado real estate development?',
    answer:
      'Water is a material diligence item. Colorado water rights are governed by a complex system of decrees, compacts and municipal allocations, and new development must demonstrate a secure supply. The requirements vary by municipality and basin, so we involve specialist water counsel before committing to a development or land mandate.',
  },
  {
    question: 'What is happening in the Denver multifamily market?',
    answer:
      'Denver has worked through a substantial pipeline of new apartments, and concessions have been evident in some submarkets. Older, well-located assets and supply-constrained pockets look different. We underwrite submarket supply, lease-up pace and rent-to-income rather than relying on metro-wide averages.',
  },
  {
    question: 'What is the investment case for Colorado Springs?',
    answer:
      'Colorado Springs has a substantial defence, aerospace and technology employment base and a lower entry basis than Denver. The trade-off is a smaller, less liquid market that is more sensitive to federal spending cycles. It can suit yield-focused and long-hold mandates with a credible local operating partner.',
  },
  {
    question: 'Does Colorado’s construction-defects law affect investors?',
    answer:
      'Colorado’s construction-defects framework has historically made for-sale condominium development difficult and expensive, which affects conversion and development strategies. The law has been reformed in recent years and continues to evolve. Any condominium or conversion thesis requires specialist legal advice before an offer.',
  },
  {
    question: 'How does Colorado tax property and income?',
    answer:
      'Colorado levies a flat individual income tax — a statutory 4.4% in recent years, subject to TABOR-related adjustments — and its property tax system has been the subject of recent legislative change affecting assessment rates and exemptions. Confirm the current position and your own treatment with a Colorado tax adviser. Nothing here is tax advice.',
  },
  {
    question: 'Is Murivest a licensed Colorado real estate broker?',
    answer:
      'No. Murivest provides mandate-based commercial real estate advisory and sourcing. Where a transaction requires a licensed Colorado broker or agent, we work alongside one — just as we work alongside your tax counsel, qualified intermediary and lender. Murivest does not provide tax, legal or investment advice.',
  },
  {
    question: 'How does a Colorado mandate begin?',
    answer:
      'With a confidential briefing. We discuss your objectives, constraints and timeline, then document a written scope covering mandate parameters, fees, reporting and confidentiality, subject to KYC/AML verification. No engagement proceeds without a signed scope.',
  },
];

const RELATED = [
  { label: 'All US Markets', href: '/usa/markets' },
  { label: 'US Multifamily Advisory', href: '/usa/properties/multifamily' },
  { label: 'Life Sciences', href: '/usa/properties/life-sciences' },
  { label: '1031 Exchange Advisory', href: '/usa/1031-exchange' },
  { label: 'Arizona Market Practice', href: '/usa/markets/arizona' },
  { label: 'Texas Market Practice', href: '/usa/markets/texas' },
];

const SOURCES = [
  { label: 'Colorado Office of Economic Development and International Trade', href: 'https://oedit.colorado.gov/' },
  { label: 'Colorado General Assembly', href: 'https://leg.colorado.gov/' },
  { label: 'US Census Bureau — QuickFacts', href: 'https://www.census.gov/quickfacts/' },
];

const NOTICE =
  'This page is general information about the Colorado commercial real estate market and is not tax, legal or investment advice, nor an offer of any security. Murivest provides mandate-based commercial real estate advisory and sourcing, working alongside the investor’s own advisers and licensed US professionals. All engagements are subject to written scope, KYC/AML verification and confidentiality. Market characterisations are indicative and subject to change.';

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
        name: 'Colorado',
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
export default function ColoradoMarketPage() {
  return (
    <EditorialPage
      eyebrow="Colorado · Market Practice"
      title="A narrow geography"
      titleEm="with a broad economic base."
      description="Murivest advises institutions, family offices and private principals on Colorado commercial real estate — multifamily, life sciences, industrial and selective office and hospitality mandates across Denver, Boulder, Aurora and Colorado Springs. Engagements are mandate-only and adviser-coordinated."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="The questions principals and their advisers raise first when they look at Colorado — and the answers we would give at the briefing table."
      related={RELATED}
      sources={SOURCES}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="Colorado rewards the disciplined buyer."
      closingEm="Begin with a confidential briefing."
      closingDescription="We will map the metros, asset classes and physical risks that fit your brief — and tell you plainly where insurance, water or basis makes an opportunity unworkable."
      primaryLabel="Discuss a Colorado Mandate"
      primaryHref="/usa/contact"
      secondaryLabel="All US Markets"
      secondaryHref="/usa/markets"
      midCtaTitle="In Colorado, the physical diligence is as important as the financial model."
      midCtaEm="Start it early."
      midCtaLabel="Request a Confidential Briefing"
      midCtaHref="/usa/contact"
      jsonLd={jsonLd}
    />
  );
}
