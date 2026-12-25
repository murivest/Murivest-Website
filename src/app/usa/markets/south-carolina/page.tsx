import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialCrumb,
  type EditorialFaq,
  type EditorialSection,
  type EditorialStat,
} from '../../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/markets/south-carolina';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'South Carolina Commercial Real Estate Advisory | Murivest';
const DESCRIPTION =
  'Mandate-only commercial real estate advisory across South Carolina — Charleston, Greenville–Spartanburg, Columbia and the coast. Industrial, multifamily, hospitality and office mandates for institutions, family offices and private principals.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'South Carolina commercial real estate',
    'Charleston industrial real estate',
    'Greenville Spartanburg commercial property',
    'Columbia South Carolina real estate',
    'Port of Charleston logistics',
    'South Carolina multifamily investment',
    'South Carolina 1031 exchange',
    'institutional real estate advisory South Carolina',
    'family office real estate South Carolina',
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
  { name: 'South Carolina', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: '3 Markets', label: 'Charleston, Greenville–Spartanburg and Columbia' },
  { value: 'Port of Charleston', label: 'Deep-water container gateway on the US East Coast' },
  { value: 'Automotive', label: 'BMW’s Spartanburg plant and a deep supplier network' },
  { value: 'Aerospace', label: 'Boeing 787 final assembly in North Charleston' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'overview',
    eyebrow: 'Market Overview',
    variant: 'editorial',
    title: 'The quiet manufacturer —',
    titleEm: 'with a port and a coastline.',
    paragraphs: [
      'South Carolina has built one of the most substantial advanced-manufacturing economies in the Southeast. BMW’s Spartanburg plant — the company’s largest in the world — and its dense supplier network have made Greenville–Spartanburg an automotive and manufacturing hub. Boeing assembles the 787 in North Charleston, alongside a growing aerospace cluster. The Port of Charleston handles growing container volumes and has been deepened to serve larger vessels. Michelin, Bosch and a long list of industrial employers anchor the state’s manufacturing base.',
      'The state’s three principal commercial real estate markets are distinct. Charleston combines a historic tourism economy, a working port, aerospace and advanced manufacturing, and one of the most supply-constrained residential markets in the country. Greenville–Spartanburg offers a lower-cost manufacturing base with a revitalised urban core and a deep industrial land pipeline. Columbia is the state capital, home to the University of South Carolina, Fort Jackson and a substantial insurance and government employment base.',
      'Outside those metros, Myrtle Beach and the Grand Strand are a large hospitality and retiree market, the Hilton Head and Bluffton corridor serves Lowcountry resort and affluent residential demand, and Florence and the I-95 corridor provide logistics and manufacturing capacity between Columbia and the coast. Population growth and retirement in-migration continue across the state, although at a lower intensity than in Florida or Tennessee.',
      'Murivest advises institutions, family offices and private principals on South Carolina acquisitions and exchanges. We source off-market and brokered opportunities, frame the coastal, tax, incentive and infrastructure questions before a letter of intent, and coordinate local counsel, lenders and operating partners through closing. Our engagement is mandate-only and advisory; we are not a licensed South Carolina real estate broker or a tax adviser.',
    ],
    atAGlance:
      'South Carolina’s institutional commercial real estate is concentrated in Charleston, Greenville–Spartanburg and Columbia, with Myrtle Beach, the Hilton Head–Bluffton corridor and the I-95 logistics belt adding specialist opportunities. Murivest focuses on industrial and advanced manufacturing, multifamily, hospitality, office, retail and land mandates.',
  },
  {
    id: 'metros',
    eyebrow: 'Metro Architecture',
    variant: 'cards',
    title: 'Port city, Upstate manufacturer,',
    titleEm: 'and a capital economy.',
    intro:
      'Charleston, the Upstate and Columbia have little in common beyond a state flag. We frame every South Carolina mandate against the specific metro, its employment base and its physical risks.',
    cards: [
      {
        tag: 'Charleston',
        title: 'Port, aerospace and tourism',
        desc: 'The Port of Charleston, Boeing, Volvo and a global tourism economy support industrial, hospitality and residential demand. The historic peninsula and coastal barrier islands are supply-constrained but carry flood and storm exposure.',
      },
      {
        tag: 'Berkeley & Dorchester counties',
        title: 'The industrial and growth frontier',
        desc: 'Volvo’s plant, large distribution campuses and master-planned communities have turned the northern Charleston metro into the region’s growth engine. Infrastructure and flood-plain mapping are decisive.',
      },
      {
        tag: 'Greenville–Spartanburg',
        title: 'Automotive, advanced manufacturing and urban renewal',
        desc: 'BMW’s Spartanburg plant, Michelin and hundreds of suppliers underpin a deep manufacturing economy. Downtown Greenville has become a regional amenity and residential draw, with lower entry pricing than the coast.',
      },
      {
        tag: 'Columbia',
        title: 'Government, university and insurance',
        desc: 'State government, the University of South Carolina and Fort Jackson provide a stable employment base. The market is smaller and steadier, with industrial and multifamily opportunities at a lower basis.',
      },
      {
        tag: 'Myrtle Beach & the Grand Strand',
        title: 'Hospitality and retirement',
        desc: 'A large tourism and retiree market with significant hospitality, retail and residential resort stock. Seasonality, condominium governance and hurricane exposure are central diligence items.',
      },
      {
        tag: 'Hilton Head, Bluffton & Florence',
        title: 'Lowcountry resort and the I-95 belt',
        desc: 'Hilton Head and Bluffton serve affluent resort and retirement demand, while Florence sits at the intersection of I-95 and I-20 as a logistics and manufacturing node for the eastern Carolinas.',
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
      'A directional view of the South Carolina asset classes we see most frequently in mandate discussions. Characterisations are indicative and are not forecasts; every acquisition is underwritten from primary documents.',
    table: {
      caption: 'Exhibit A · South Carolina asset-class lens',
      sideNote: 'Indicative characterisation only',
      columns: ['Asset class', 'Market character', 'Diligence focus'],
      rows: [
        [
          'Industrial & advanced manufacturing',
          'Upstate automotive, Charleston port and I-95 corridor distribution',
          'Clear height, tenant credit, power, labour and incentive terms',
        ],
        [
          'Multifamily',
          'Growth in Charleston, Greenville and Myrtle Beach supported by in-migration',
          'Submarket supply, concessions, rent-to-income and insurance',
        ],
        [
          'Hospitality & resort',
          'Charleston, Myrtle Beach and Hilton Head tourism and retirement demand',
          'Operator quality, seasonality, brand, flood exposure and capital reserves',
        ],
        [
          'Office',
          'Greenville and Charleston urban cores; Columbia government and professional base',
          'Lease rollover, amenities, capital expenditure and tenant demand',
        ],
        [
          'Retail',
          'Neighbourhood and grocery-anchored retail in growth corridors',
          'Tenant sales, co-tenancy and development optionality',
        ],
        [
          'Land & development',
          'Master-planned communities, industrial parks and port-adjacent sites',
          'Entitlements, flood elevation, utilities, incentives and construction cost',
        ],
      ],
      note: 'This exhibit is a general orientation for principals beginning a South Carolina mandate. It is not investment advice, a forecast or an offer of any security, and it should not be relied upon without independent underwriting and local professional advice.',
    },
  },
  {
    id: 'drivers',
    eyebrow: 'Capital & Drivers',
    variant: 'kv',
    title: 'What moves South Carolina pricing —',
    titleEm: 'and what we test first.',
    intro:
      'South Carolina’s manufacturing base is its greatest strength and its largest concentration risk. Our work is to test how durable each demand driver is through a hold period.',
    rows: [
      {
        k: 'Port of Charleston and trade',
        v: 'The port’s deepening and expansion have strengthened South Carolina’s position in East Coast container trade. We examine tenant concentration, freight economics and the industrial land pipeline serving the port and rail network.',
      },
      {
        k: 'Automotive and the EV transition',
        v: 'BMW’s Spartanburg plant, Volvo’s Berkeley County facility and a deep supplier network drive Upstate demand. The shift to electric vehicles reshapes supply chains and component needs, so we look through headline employment to actual capital investment and model cycles.',
      },
      {
        k: 'Aerospace and advanced manufacturing',
        v: 'Boeing’s 787 assembly and a growing aerospace cluster support Charleston’s industrial base, while advanced manufacturing continues to spread along the I-85 and I-95 corridors. Programme timing and federal trade policy are real risks for aerospace-exposed assets.',
      },
      {
        k: 'Population growth and retirement',
        v: 'South Carolina attracts domestic in-migration, including retirees to the coast. We test whether population growth converts into occupancy at the rents being underwritten, rather than relying on state-level totals.',
      },
      {
        k: 'Property tax and incentives',
        v: 'South Carolina assesses commercial and rental property at a higher ratio than owner-occupied homes, and reassessment at sale can reset taxable value. Fee-in-lieu-of-tax agreements are common for large industrial projects; their terms and durability should be reviewed with counsel.',
      },
      {
        k: 'Exchange capital and lower-cost living',
        v: 'Charleston and Greenville are established destinations for 1031 exchange buyers from higher-tax states, drawn by relative affordability and quality of life. Competition for core assets is strong, which is why off-market access and a pre-agreed brief matter.',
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
      'South Carolina can be an excellent market for patient capital. The failures we see are usually about physical exposure, employer concentration or tax assumptions that were not tested early.',
    cards: [
      {
        title: 'Hurricane, flood and insurance',
        desc: 'Charleston, the Grand Strand and the Lowcountry face wind, storm-surge and flood exposure, and insurance conditions can tighten quickly. Current bindable quotes, elevation and flood-zone diligence are required before contingencies are removed.',
      },
      {
        title: 'Employer and sector concentration',
        desc: 'Automotive, aerospace and manufacturing dominate the industrial base. Test tenant credit and submarket demand against a downturn in vehicle production, a programme delay or a trade shock.',
      },
      {
        title: 'Property tax and reassessment',
        desc: 'Commercial and rental property is assessed differently from owner-occupied housing, and point-of-sale reassessment can change the tax burden after acquisition. Model the post-closing position and confirm any fee-in-lieu or abatement terms.',
      },
      {
        title: 'Multifamily supply and seasonality',
        desc: 'Charleston and Greenville have absorbed new apartments, and coastal markets carry seasonal demand. Underwrite lease-up, concessions and rent-to-income against a stabilised rent roll.',
      },
      {
        title: 'Infrastructure and labour',
        desc: 'Rapid growth in Berkeley and Dorchester counties and along the I-85 corridor strains roads, utilities and skilled labour. For development and industrial mandates, confirm capacity and workforce availability before commitment.',
      },
      {
        title: 'Execution under a hard clock',
        desc: 'A 1031 buyer cannot extend the 45-day identification or the 180-day closing. South Carolina diligence — flood, entitlements, incentives and tax — takes time, so we begin it before an asset is identified.',
      },
    ],
    quote:
      'South Carolina builds things the country needs. We underwrite the cycle that buys them.',
  },
  {
    id: 'mandate',
    eyebrow: 'The Mandate',
    variant: 'steps',
    title: 'How Murivest works',
    titleEm: 'in South Carolina.',
    intro:
      'Every engagement begins with a written scope and ends with an accountable file. We are advisers and sourcers, not a broker of record, a fund or a tax practice.',
    steps: [
      {
        step: '01',
        title: 'Confidential briefing',
        desc: 'We establish the target asset class, Charleston, Upstate or Columbia focus, cheque size, leverage, hold period and any exchange deadline, alongside the client’s tax and legal advisers.',
      },
      {
        step: '02',
        title: 'Written mandate',
        desc: 'Scope, fees, reporting, confidentiality and KYC/AML verification are documented before work begins. Mandates are accepted selectively and only where we believe the brief is achievable.',
      },
      {
        step: '03',
        title: 'Sourcing and screening',
        desc: 'Off-market relationships, operator networks and brokered processes are screened against the brief and presented with underwriting summaries covering flood, tax, incentives and capital needs.',
      },
      {
        step: '04',
        title: 'Execution coordination',
        desc: 'We coordinate local counsel, lenders, insurers, engineers and, where relevant, the qualified intermediary and licensed South Carolina brokers through closing.',
      },
    ],
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'Which South Carolina markets does Murivest cover?',
    answer:
      'We work across Charleston and the surrounding Lowcountry, Greenville–Spartanburg, Columbia, Myrtle Beach and the Grand Strand, Hilton Head–Bluffton and the I-95 corridor, where a mandate supports it. Coverage follows the client’s brief and our ability to diligence the opportunity properly.',
  },
  {
    question: 'Why is South Carolina attractive to institutional real estate capital?',
    answer:
      'South Carolina combines a deep advanced-manufacturing base, the Port of Charleston, a growing aerospace cluster, lower costs than the coastal gateways and sustained population and retirement in-migration. The state is smaller and more concentrated than Florida or Georgia, so asset selection and basis matter particularly.',
  },
  {
    question: 'How important is the Port of Charleston?',
    answer:
      'Very important. The port is a major East Coast container gateway and has been deepened to serve larger vessels. It supports industrial and logistics demand across the Charleston region and beyond, and its volumes and expansion plans are a key input into industrial underwriting in the Lowcountry.',
  },
  {
    question: 'What is the investment case for Greenville–Spartanburg?',
    answer:
      'BMW’s Spartanburg plant, Michelin and hundreds of suppliers have created one of the densest automotive manufacturing clusters in the United States, and downtown Greenville has become a regional amenity and residential draw. Entry pricing is generally lower than coastal markets, and the primary risk is concentration in the automotive cycle.',
  },
  {
    question: 'How does South Carolina tax commercial and rental property?',
    answer:
      'South Carolina assesses commercial and rental property at a higher ratio than owner-occupied homes, and properties can be reassessed at sale. Large industrial projects often use fee-in-lieu-of-tax agreements that replace the standard property tax calculation. Confirm the current position and your own treatment with a South Carolina tax adviser. Nothing here is tax advice.',
  },
  {
    question: 'What are the coastal risks in Charleston and Myrtle Beach?',
    answer:
      'Hurricane, wind, storm-surge and flood exposure are material, and the Lowcountry’s low elevation and tidal patterns amplify them. Insurance conditions can tighten quickly. Current bindable quotes, elevation and flood-zone diligence are required before contingencies are removed, and coastal hospitality assets should be stressed for disrupted seasons.',
  },
  {
    question: 'What is happening in South Carolina multifamily?',
    answer:
      'Charleston and Greenville have absorbed significant new apartment supply, while Myrtle Beach and the coast carry seasonal and retiree demand. We underwrite submarket supply, lease-up pace, concessions and rent-to-income rather than relying on metro-wide averages.',
  },
  {
    question: 'How do incentives affect industrial real estate in South Carolina?',
    answer:
      'Fee-in-lieu-of-tax agreements and other state and local incentives are common for large manufacturing and distribution projects. They can improve project economics, but their terms, performance conditions and durability should be reviewed with counsel and tax advisers. We do not capitalise incentive benefits as permanent in the underwriting.',
  },
  {
    question: 'Is Murivest a licensed South Carolina real estate broker?',
    answer:
      'No. Murivest provides mandate-based commercial real estate advisory and sourcing. Where a transaction requires a licensed South Carolina broker or agent, we work alongside one — just as we work alongside your tax counsel, qualified intermediary and lender. Murivest does not provide tax, legal or investment advice.',
  },
  {
    question: 'How does a South Carolina mandate begin?',
    answer:
      'With a confidential briefing. We discuss your objectives, constraints and timeline, then document a written scope covering mandate parameters, fees, reporting and confidentiality, subject to KYC/AML verification. No engagement proceeds without a signed scope.',
  },
];

const RELATED = [
  { label: 'All US Markets', href: '/usa/markets' },
  { label: 'Industrial & Logistics', href: '/usa/properties/industrial' },
  { label: 'US Multifamily Advisory', href: '/usa/properties/multifamily' },
  { label: 'Hospitality', href: '/usa/properties/hospitality' },
  { label: '1031 Exchange Advisory', href: '/usa/1031-exchange' },
  { label: 'North Carolina Market Practice', href: '/usa/markets/north-carolina' },
  { label: 'Georgia Market Practice', href: '/usa/markets/georgia' },
];

const SOURCES = [
  { label: 'South Carolina Department of Commerce', href: 'https://www.sccommerce.com/' },
  { label: 'South Carolina Ports Authority', href: 'https://scspa.com/' },
  { label: 'US Census Bureau — QuickFacts', href: 'https://www.census.gov/quickfacts/' },
];

const NOTICE =
  'This page is general information about the South Carolina commercial real estate market and is not tax, legal or investment advice, nor an offer of any security. Murivest provides mandate-based commercial real estate advisory and sourcing, working alongside the investor’s own advisers and licensed US professionals. All engagements are subject to written scope, KYC/AML verification and confidentiality. Market characterisations are indicative and subject to change.';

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
        name: 'South Carolina',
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
export default function SouthCarolinaMarketPage() {
  return (
    <EditorialPage
      eyebrow="South Carolina · Market Practice"
      title="A manufacturing state"
      titleEm="with a port and a coastline."
      description="Murivest advises institutions, family offices and private principals on South Carolina commercial real estate — industrial, multifamily, hospitality and office across Charleston, Greenville–Spartanburg, Columbia and the coast. Engagements are mandate-only and adviser-coordinated."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="The questions principals and their advisers raise first when they look at South Carolina — and the answers we would give at the briefing table."
      related={RELATED}
      sources={SOURCES}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="South Carolina rewards the prepared buyer."
      closingEm="Begin with a confidential briefing."
      closingDescription="We will map the metros, asset classes and physical exposures that fit your brief — and tell you plainly where flood, concentration or basis makes an opportunity unworkable."
      primaryLabel="Discuss a South Carolina Mandate"
      primaryHref="/usa/contact"
      secondaryLabel="All US Markets"
      secondaryHref="/usa/markets"
      midCtaTitle="In South Carolina, the right industrial or coastal asset is found before it is marketed."
      midCtaEm="Start the conversation early."
      midCtaLabel="Request a Confidential Briefing"
      midCtaHref="/usa/contact"
      jsonLd={jsonLd}
    />
  );
}
