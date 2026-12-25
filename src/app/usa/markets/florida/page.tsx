import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialCrumb,
  type EditorialFaq,
  type EditorialSection,
  type EditorialStat,
} from '../../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/markets/florida';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Florida Commercial Real Estate Advisory | Murivest';
const DESCRIPTION =
  'Mandate-only commercial real estate advisory across Florida — Miami, Tampa Bay, Orlando, Jacksonville and southwest Florida. Multifamily, industrial, office and hospitality mandates for institutions, family offices and private principals.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'Florida commercial real estate',
    'Miami multifamily investment',
    'Tampa Bay industrial real estate',
    'Orlando commercial property',
    'Jacksonville logistics real estate',
    'South Florida office',
    'Florida 1031 exchange',
    'institutional real estate advisory Florida',
    'family office real estate Florida',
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
  { name: 'Florida', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: 'No State Income Tax', label: 'Florida levies no personal income tax' },
  { value: '4 Metros', label: 'Miami, Tampa Bay, Orlando and Jacksonville' },
  { value: '3rd Most Populous', label: 'State in the United States' },
  { value: '4 Ports', label: 'PortMiami, Port Everglades, JAXPORT and Port Tampa Bay' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'overview',
    eyebrow: 'Market Overview',
    variant: 'editorial',
    title: 'Population growth is the engine —',
    titleEm: 'the risk stack is the discipline.',
    paragraphs: [
      'Florida is the third-most-populous state in the United States, levies no personal income tax and has absorbed sustained domestic and international in-migration for decades. Those facts underpin one of the deepest and most diverse commercial real estate markets in the country, spanning four major metropolitan areas and a long chain of coastal and secondary cities.',
      'The four metros are not interchangeable. Miami–Dade is a global gateway for Latin American finance, trade, wealth migration and hospitality, with an office market that has outperformed most US gateways. Tampa Bay has become a substantial financial services, healthcare, technology and logistics economy. Orlando is a tourism and convention powerhouse that has diversified into advanced manufacturing, simulation and regional distribution. Jacksonville is a banking, healthcare and port-logistics city with a lower cost base and a large industrial footprint.',
      'The risk stack has become more demanding. Wind and flood exposure, a stressed property insurance market, stricter condominium structural-integrity rules, property tax reassessment and localised supply pipelines all require explicit underwriting. Flood elevation, environmental permitting and water management district requirements can shape what can be built. A Florida investment case that stops at “no income tax” is not a case; it is a slogan.',
      'Murivest advises institutions, family offices and private principals on Florida acquisitions and exchanges. We source off-market and brokered opportunities, frame the insurance, flood, tax and regulatory questions before a letter of intent, and coordinate local counsel, lenders and operating partners through closing. Our engagement is mandate-only and advisory; we are not a licensed Florida real estate broker or a tax adviser.',
    ],
    atAGlance:
      'Florida’s institutional markets are Miami–Dade and the broader South Florida corridor, Tampa Bay, Orlando and Jacksonville, with southwest Florida (Naples, Fort Myers, Cape Coral) and the Space Coast adding specialist opportunities. Murivest focuses on multifamily, industrial and logistics, office, select retail, hospitality and land mandates.',
  },
  {
    id: 'metros',
    eyebrow: 'Metro Architecture',
    variant: 'cards',
    title: 'Four metros, four economies —',
    titleEm: 'and a long coastal tail.',
    intro:
      'Florida’s metros differ in employment base, tenant demand and risk exposure. We frame every Florida mandate against the specific metro and submarket before a single property is introduced.',
    cards: [
      {
        tag: 'Miami–Dade',
        title: 'Global gateway and financial centre',
        desc: 'Brickell, Downtown, Wynwood and the airport and port corridors serve international finance, trade, wealth and hospitality. Office and luxury residential demand is globally sourced, and pricing reflects that depth.',
      },
      {
        tag: 'Broward & Palm Beach',
        title: 'Corporate suburbs and affluent coastal',
        desc: 'Fort Lauderdale and West Palm Beach combine corporate offices, industrial corridors, marina and hospitality assets and affluent residential catchments, with a more suburban scale than Miami.',
      },
      {
        tag: 'Tampa Bay',
        title: 'Financial services, healthcare and logistics',
        desc: 'Hillsborough, Pinellas and Pasco counties form a diversified economy with a growing corporate presence, substantial healthcare systems and port-linked industrial demand.',
      },
      {
        tag: 'Orlando',
        title: 'Tourism, technology and distribution',
        desc: 'The region’s hospitality and convention economy is complemented by simulation, technology, advanced manufacturing and a growing logistics footprint along the I-4 corridor.',
      },
      {
        tag: 'Jacksonville',
        title: 'Banking, healthcare and the port',
        desc: 'JAXPORT, the region’s banking and insurance employers and a lower cost of doing business make Northeast Florida a logistics and back-office hub with deep industrial land.',
      },
      {
        tag: 'Southwest Florida & Space Coast',
        title: 'Naples, Fort Myers, Brevard',
        desc: 'Retiree and lifestyle migration, hospitality and aerospace employment support niche opportunities. These markets are smaller and more seasonal, and exit liquidity deserves careful analysis.',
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
      'A directional view of the Florida asset classes we see most frequently in mandate discussions. Characterisations are indicative and are not forecasts; every acquisition is underwritten from primary documents.',
    table: {
      caption: 'Exhibit A · Florida asset-class lens',
      sideNote: 'Indicative characterisation only',
      columns: ['Asset class', 'Market character', 'Diligence focus'],
      rows: [
        [
          'Multifamily',
          'Deep demand across all four metros, with elevated supply in some submarkets',
          'Concessions, lease-up, insurance, flood zone and rent-to-income',
        ],
        [
          'Industrial & logistics',
          'Port-linked and I-4 corridor distribution serving a growing population',
          'Clear height, tenant credit, flood elevation and power capacity',
        ],
        [
          'Office',
          'Miami and suburban Tampa outperform; older stock requires capital',
          'Lease rollover, amenities, capital expenditure and hurricane resilience',
        ],
        [
          'Retail',
          'Grocery-anchored and necessity retail in growth corridors',
          'Tenant sales, co-tenancy, flood exposure and redevelopment optionality',
        ],
        [
          'Hospitality',
          'Tourism, convention and international visitation across Orlando, Miami and Tampa',
          'Operator quality, brand and chain scales, seasonality and insurance',
        ],
        [
          'Land & development',
          'Infill and master-planned sites tied to population growth',
          'Entitlements, flood elevation, water management and construction cost',
        ],
      ],
      note: 'This exhibit is a general orientation for principals beginning a Florida mandate. It is not investment advice, a forecast or an offer of any security, and it should not be relied upon without independent underwriting and local professional advice.',
    },
  },
  {
    id: 'drivers',
    eyebrow: 'Capital & Drivers',
    variant: 'kv',
    title: 'What moves Florida pricing —',
    titleEm: 'and what we test first.',
    intro:
      'Florida’s tailwinds are powerful and widely understood. Our work is to identify which are already in the price and which risks the market is under-pricing.',
    rows: [
      {
        k: 'Domestic and international migration',
        v: 'Florida has drawn residents from the Northeast, Midwest and abroad for decades, and remote work accelerated that flow. We test whether in-migration is translating into occupancy at the rent level being underwritten, rather than relying on state-level population totals.',
      },
      {
        k: 'No state income tax and business climate',
        v: 'The absence of a personal income tax and a comparatively business-friendly posture attract both residents and corporate relocations. That advantage is real, but it is also reflected in pricing; we underwrite the after-tax cash flow rather than the headline.',
      },
      {
        k: 'Global trade and Latin American finance',
        v: 'Miami’s airports and seaports, international banking and wealth-management presence give South Florida a demand base unlike any other US metro. We examine tenant concentration and the sensitivity of that demand to conditions in Latin America.',
      },
      {
        k: 'Insurance and catastrophe',
        v: 'Wind, flood and storm-surge exposure have created a hard property insurance market in Florida. Current bindable quotes, realistic deductibles, roof age and elevation are assuming greater importance in every underwriting.',
      },
      {
        k: 'Condo safety reform and housing supply',
        v: 'Stricter structural-integrity and reserve requirements for condominiums are reshaping older coastal stock and creating opportunities and risks for conversions and redevelopment. We monitor the rules and their effect on competing supply.',
      },
      {
        k: 'Exchange and out-of-state capital',
        v: 'Florida is a classic destination for 1031 exchange buyers from the Northeast and Midwest, and for international investors seeking US exposure. Competition is intense for well-located core assets, which is why off-market sourcing and a pre-agreed brief matter.',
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
      'Florida can produce excellent outcomes for prepared capital. The failures we see are rarely about demand; they are about insurance, water, structure and tax.',
    cards: [
      {
        title: 'Wind, flood and insurance',
        desc: 'Location in a flood zone, roof condition, building envelope and elevation drive insurability. Obtain current bindable quotes and confirm lender-required coverage before contingencies are removed.',
      },
      {
        title: 'Condominium structural reform',
        desc: 'Milestone inspection and reserve requirements are changing the economics of older condominium stock. Conversion, acquisition or redevelopment strategies need specialist structural and legal diligence.',
      },
      {
        title: 'Property tax reassessment',
        desc: 'Florida’s homestead and assessment caps do not shield most commercial and investment property in the same way they shield owner-occupied homes. Underwrite taxes on the post-closing value and the applicable millage rates.',
      },
      {
        title: 'Supply and concessions',
        desc: 'Several Florida metros have absorbed significant new apartment supply. Test submarket concessions, lease-up pace and exit buyer depth against a stabilised rent roll, not pro forma growth.',
      },
      {
        title: 'Environmental and water management',
        desc: 'Wetlands, flood elevation, stormwater and water management district permitting shape what can be built. For land and development mandates, environmental diligence is a gating item.',
      },
      {
        title: 'Execution under a hard clock',
        desc: 'A 1031 buyer cannot extend the 45-day identification or the 180-day closing. Insurance and flood diligence take time in Florida, so we begin them before an asset is identified.',
      },
    ],
    quote:
      'In Florida, the sunshine is free. The insurance, the flood elevation and the reserve study are what you pay for.',
  },
  {
    id: 'mandate',
    eyebrow: 'The Mandate',
    variant: 'steps',
    title: 'How Murivest works',
    titleEm: 'in Florida.',
    intro:
      'Every engagement begins with a written scope and ends with an accountable file. We are advisers and sourcers, not a broker of record, a fund or a tax practice.',
    steps: [
      {
        step: '01',
        title: 'Confidential briefing',
        desc: 'We establish the target asset class, metro focus, cheque size, leverage, hold period and any exchange deadline, alongside the client’s tax and legal advisers.',
      },
      {
        step: '02',
        title: 'Written mandate',
        desc: 'Scope, fees, reporting, confidentiality and KYC/AML verification are documented before work begins. Mandates are accepted selectively and only where we believe the brief is achievable.',
      },
      {
        step: '03',
        title: 'Sourcing and screening',
        desc: 'Off-market relationships, operator networks and brokered processes are screened against the brief and presented with underwriting summaries covering insurance, flood and capital needs.',
      },
      {
        step: '04',
        title: 'Execution coordination',
        desc: 'We coordinate local counsel, lenders, insurers, engineers and, where relevant, the qualified intermediary and licensed Florida brokers through closing.',
      },
    ],
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'Which Florida markets does Murivest cover?',
    answer:
      'We work across Miami–Dade and South Florida, Tampa Bay, Orlando and Jacksonville, with selective coverage of southwest Florida and the Space Coast. Coverage follows the client’s brief and our ability to diligence the opportunity properly, not a fixed map.',
  },
  {
    question: 'Why is Florida attractive to institutional real estate capital?',
    answer:
      'Florida combines the third-largest state population in the United States, no personal income tax, sustained domestic and international in-migration, global trade gateways and deep multifamily, industrial, office and hospitality markets. It is also a heavily priced market with real catastrophe exposure, so the case depends on sector, submarket and basis.',
  },
  {
    question: 'How should buyers underwrite Florida property insurance?',
    answer:
      'Obtain current, bindable quotes before removing contingencies and underwrite a realistic insurance load rather than the seller’s historical expense ratio. Roof age and condition, building envelope, flood zone and elevation all affect pricing and availability. Lender-required coverage and deductibles should be confirmed early in the process.',
  },
  {
    question: 'How is Florida’s condominium safety reform affecting commercial real estate?',
    answer:
      'Stricter structural inspection and reserve requirements for condominiums are affecting older coastal stock, owner associations and the economics of condo conversions and redevelopment. For investors, this can create opportunity in well-capitalised or redevelopable properties and risk in under-reserved ones. Any condominium-related strategy needs structural and legal diligence from specialists.',
  },
  {
    question: 'How does property tax work for Florida investment property?',
    answer:
      'Florida property taxes are levied by counties, cities and special districts at varying millage rates, and a sale can reset the assessed value for non-homestead property. Buyers should model taxes on the post-closing value and the applicable millage rather than relying on the seller’s bill. Confirm the specifics with a Florida property tax adviser.',
  },
  {
    question: 'Which Florida asset classes does Murivest see most often?',
    answer:
      'Multifamily, industrial and logistics, office and hospitality, with retail and land mandates where the location and basis support them. Miami’s office and international demand, Tampa’s financial and healthcare economy, Orlando’s tourism and distribution base and Jacksonville’s port and banking employment each produce distinct opportunities.',
  },
  {
    question: 'Who buys Florida property through a 1031 exchange?',
    answer:
      'Florida is a long-standing destination for exchange capital from the Northeast, Midwest and California, as well as for international investors seeking US exposure. Competition for well-located core assets is strong, so exchange buyers benefit from a pre-built pipeline and a clear acquisition brief before the 45-day identification period begins.',
  },
  {
    question: 'Can foreign investors buy Florida commercial real estate?',
    answer:
      'Yes, subject to US tax, FIRPTA withholding and reporting rules, entity structuring and KYC/AML requirements. Foreign investors should take specialist US tax and legal advice before contracting. Murivest coordinates with the client’s advisers on closing mechanics but does not provide tax or legal advice itself.',
  },
  {
    question: 'Is Murivest a licensed Florida real estate broker?',
    answer:
      'No. Murivest provides mandate-based commercial real estate advisory and sourcing. Where a transaction requires a licensed Florida broker or agent, we work alongside one — just as we work alongside your tax counsel, qualified intermediary and lender. Murivest does not provide tax, legal or investment advice.',
  },
  {
    question: 'How does a Florida mandate begin?',
    answer:
      'With a confidential briefing. We discuss your objectives, constraints and timeline, then document a written scope covering mandate parameters, fees, reporting and confidentiality, subject to KYC/AML verification. No engagement proceeds without a signed scope.',
  },
];

const RELATED = [
  { label: 'All US Markets', href: '/usa/markets' },
  { label: 'US Multifamily Advisory', href: '/usa/properties/multifamily' },
  { label: 'Industrial & Logistics', href: '/usa/properties/industrial' },
  { label: 'Hospitality', href: '/usa/properties/hospitality' },
  { label: '1031 Exchange Advisory', href: '/usa/1031-exchange' },
  { label: 'Georgia Market Practice', href: '/usa/markets/georgia' },
  { label: 'Texas Market Practice', href: '/usa/markets/texas' },
];

const SOURCES = [
  { label: 'FloridaCommerce', href: 'https://www.floridajobs.org/' },
  { label: 'Florida Office of Insurance Regulation', href: 'https://floir.com/' },
  { label: 'US Census Bureau — QuickFacts', href: 'https://www.census.gov/quickfacts/' },
];

const NOTICE =
  'This page is general information about the Florida commercial real estate market and is not tax, legal or investment advice, nor an offer of any security. Murivest provides mandate-based commercial real estate advisory and sourcing, working alongside the investor’s own advisers and licensed US professionals. All engagements are subject to written scope, KYC/AML verification and confidentiality. Market characterisations are indicative and subject to change.';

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
        name: 'Florida',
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
export default function FloridaMarketPage() {
  return (
    <EditorialPage
      eyebrow="Florida · Market Practice"
      title="A growth market with"
      titleEm="a serious risk stack."
      description="Murivest advises institutions, family offices and private principals on Florida commercial real estate — multifamily, industrial, office and hospitality across Miami, Tampa Bay, Orlando, Jacksonville and the coastal markets. Engagements are mandate-only and adviser-coordinated."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="The questions principals and their advisers raise first when they look at Florida — and the answers we would give at the briefing table."
      related={RELATED}
      sources={SOURCES}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="Florida rewards the prepared buyer."
      closingEm="Begin with a confidential briefing."
      closingDescription="We will map the metros, asset classes and risk exposures that fit your brief — and tell you plainly where insurance, flood or basis makes an opportunity unworkable."
      primaryLabel="Discuss a Florida Mandate"
      primaryHref="/usa/contact"
      secondaryLabel="All US Markets"
      secondaryHref="/usa/markets"
      midCtaTitle="In Florida, insurance and flood diligence are not optional extras."
      midCtaEm="Start them before day 45."
      midCtaLabel="Request a Confidential Briefing"
      midCtaHref="/usa/contact"
      jsonLd={jsonLd}
    />
  );
}
