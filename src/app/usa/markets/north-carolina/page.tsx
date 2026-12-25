import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialCrumb,
  type EditorialFaq,
  type EditorialSection,
  type EditorialStat,
} from '../../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/markets/north-carolina';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'North Carolina Commercial Real Estate Advisory | Murivest';
const DESCRIPTION =
  'Mandate-only commercial real estate advisory across North Carolina — Charlotte, Raleigh–Durham and the Piedmont Triad. Life sciences, industrial, multifamily and office mandates for institutions, family offices and private principals.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'North Carolina commercial real estate',
    'Charlotte multifamily investment',
    'Raleigh Durham life sciences real estate',
    'Research Triangle industrial',
    'Charlotte office investment',
    'Piedmont Triad commercial property',
    'North Carolina 1031 exchange',
    'institutional real estate advisory North Carolina',
    'family office real estate North Carolina',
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
  { name: 'North Carolina', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: '3 Markets', label: 'Charlotte, Raleigh–Durham and the Piedmont Triad' },
  { value: 'Research Triangle', label: 'Life sciences and technology cluster anchored by three universities' },
  { value: 'Charlotte', label: 'One of the largest banking centres in the United States' },
  { value: 'I-85 Corridor', label: 'Advanced manufacturing and logistics spine' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'overview',
    eyebrow: 'Market Overview',
    variant: 'editorial',
    title: 'A two-engine state —',
    titleEm: 'banking in the west, science in the east.',
    paragraphs: [
      'North Carolina’s commercial real estate is anchored by two metropolitan economies that are unusually complementary. Charlotte is a banking and financial-services centre of national significance, with a substantial corporate headquarters base, a growing technology presence and one of the most active multifamily markets in the Southeast. Raleigh–Durham is the Research Triangle: three major universities, one of the country’s first and largest research parks, a deep life-sciences manufacturing cluster and a technology sector that has attracted global employers.',
      'Around those two engines sits a ring of advanced manufacturing and logistics. The Piedmont Triad — Greensboro, Winston-Salem and High Point — has become a destination for automotive, battery, aviation and distribution investment along the I-85 corridor. Wilmington adds a port and coastal economy. Fayetteville, Greenville, Asheville and the eastern counties add defence, healthcare, tourism and agricultural bases.',
      'The state’s growth has been accompanied by a significant industrial and life-sciences investment cycle, with large manufacturing plants and laboratory campuses announced across the Triangle, the Triad and Charlotte’s western suburbs. That investment supports demand for housing, logistics and services, but it also creates execution risk around incentives, labour, utilities and infrastructure. Charlotte and Raleigh have both worked through substantial multifamily supply, and office demand has favoured the best-located, amenitised buildings.',
      'Murivest advises institutions, family offices and private principals on North Carolina acquisitions and exchanges. We source off-market and brokered opportunities, frame the metro, tax, incentive and infrastructure questions before a letter of intent, and coordinate local counsel, lenders and operating partners through closing. Our engagement is mandate-only and advisory; we are not a licensed North Carolina real estate broker or a tax adviser.',
    ],
    atAGlance:
      'North Carolina’s institutional commercial real estate is concentrated in Charlotte and the Raleigh–Durham Research Triangle, with the Piedmont Triad, Wilmington, Asheville and other regional cities adding distinct opportunities. Murivest focuses on life sciences, industrial and logistics, multifamily, office and select retail mandates.',
  },
  {
    id: 'metros',
    eyebrow: 'Metro Architecture',
    variant: 'cards',
    title: 'Two engines, one corridor —',
    titleEm: 'and a coastline with its own logic.',
    intro:
      'Charlotte and the Research Triangle operate on different employment bases and different investor pools. The Triad and the coastal markets add niche demand that rewards local operating expertise.',
    cards: [
      {
        tag: 'Charlotte',
        title: 'Banking, corporate headquarters and South End',
        desc: 'Uptown Charlotte is a dense financial core, while South End and surrounding districts have absorbed technology, creative and residential growth. Multifamily and office demand rests on a deep professional employment base.',
      },
      {
        tag: 'Raleigh–Durham',
        title: 'Research Triangle Park and the universities',
        desc: 'NC State, Duke and UNC anchor one of the nation’s leading life-sciences and technology clusters. Laboratory, office and residential demand extends from RTP into Durham, Raleigh, Cary and Chapel Hill.',
      },
      {
        tag: 'Triangle manufacturing belt',
        title: 'Holly Springs, Clayton and Sanford',
        desc: 'Large biomanufacturing and pharmaceutical campuses have transformed the southern and eastern Triangle. Supplier and workforce housing demand follows, alongside infrastructure strain.',
      },
      {
        tag: 'Piedmont Triad',
        title: 'Greensboro, Winston-Salem, High Point',
        desc: 'Aviation, advanced manufacturing, furniture and distribution along the I-85 corridor. Large battery and automotive plants nearby have reinforced the Triad’s industrial base.',
      },
      {
        tag: 'Wilmington & the coast',
        title: 'Port, film and coastal tourism',
        desc: 'The Port of Wilmington, film production, university and tourism demand support a growing coastal market with hurricane and flood exposure that must be underwritten explicitly.',
      },
      {
        tag: 'Regional cities',
        title: 'Asheville, Fayetteville, Greenville',
        desc: 'Tourism and hospitality in Asheville, defence and healthcare around Fort Bragg, and university-linked healthcare in Greenville create specialist opportunities outside the major metros.',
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
      'A directional view of the North Carolina asset classes we see most frequently in mandate discussions. Characterisations are indicative and are not forecasts; every acquisition is underwritten from primary documents.',
    table: {
      caption: 'Exhibit A · North Carolina asset-class lens',
      sideNote: 'Indicative characterisation only',
      columns: ['Asset class', 'Market character', 'Diligence focus'],
      rows: [
        [
          'Life sciences & biomanufacturing',
          'Research Triangle laboratories and large manufacturing campuses',
          'Tenant funding, facility fit, utilities, incentives and lease structure',
        ],
        [
          'Industrial & logistics',
          'Charlotte, the Triad and I-85 corridor distribution and advanced manufacturing',
          'Clear height, tenant credit, power, labour and incentive terms',
        ],
        [
          'Multifamily',
          'Deep Charlotte and Raleigh demand working through elevated supply',
          'Submarket concessions, lease-up, rent-to-income and insurance',
        ],
        [
          'Office',
          'Charlotte Uptown and South End, Research Triangle Park, Durham and Raleigh',
          'Lease rollover, amenities, capital expenditure and tenant demand',
        ],
        [
          'Retail',
          'Grocery-anchored and necessity retail in fast-growing suburban corridors',
          'Tenant sales, co-tenancy and development optionality',
        ],
        [
          'Land & development',
          'Megasites, residential land and industrial parks tied to manufacturing growth',
          'Entitlements, utilities, water, incentives and construction cost',
        ],
      ],
      note: 'This exhibit is a general orientation for principals beginning a North Carolina mandate. It is not investment advice, a forecast or an offer of any security, and it should not be relied upon without independent underwriting and local professional advice.',
    },
  },
  {
    id: 'drivers',
    eyebrow: 'Capital & Drivers',
    variant: 'kv',
    title: 'What moves North Carolina pricing —',
    titleEm: 'and what we test first.',
    intro:
      'The state’s growth story is compelling, but a growing share of it is tied to large corporate and public incentive packages. Our work is to test how durable that demand is through a hold period.',
    rows: [
      {
        k: 'Banking and financial services',
        v: 'Charlotte’s banking employment and corporate headquarters base support office, multifamily and retail demand. We examine tenant concentration and the way financial-sector consolidation reshapes office needs.',
      },
      {
        k: 'Life sciences and biomanufacturing',
        v: 'Research Triangle universities, RTP and large manufacturing campuses have created a genuine life-sciences cluster. We test tenant funding, facility fit and labour availability, and we examine the utility and infrastructure burden of large plants.',
      },
      {
        k: 'Advanced manufacturing and the I-85 corridor',
        v: 'Battery, automotive, aviation and distribution investment has widened the industrial map from the Triad to the Triangle and Charlotte’s western suburbs. We look through the announcement to the actual capital deployment, ramp schedule and supplier demand.',
      },
      {
        k: 'Incentives and the state’s fiscal posture',
        v: 'North Carolina has used targeted incentives and infrastructure grants to attract large employers. Those arrangements can benefit surrounding real estate, but they carry clawback, performance and political risk that should be reviewed with counsel and not capitalised as permanent.',
      },
      {
        k: 'Taxes and property reassessment',
        v: 'North Carolina has moved to a flat, declining individual income tax rate, while property taxes are assessed locally and revaluation cycles can shift bills materially. Confirm current rates, revaluation timing and any incentives with a North Carolina tax adviser.',
      },
      {
        k: 'Exchange capital and in-migration',
        v: 'Charlotte and the Triangle are established destinations for 1031 exchange buyers from higher-tax states, drawn by employment growth and relative affordability. Competition for core multifamily and industrial assets is strong, which is why off-market access and a pre-agreed brief matter.',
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
      'North Carolina is a high-quality growth market. The principal risks are supply, concentration and the infrastructure and incentive assumptions behind large-scale investment.',
    cards: [
      {
        title: 'Multifamily supply and concessions',
        desc: 'Charlotte and Raleigh have absorbed large pipelines of new apartments, and concessions have been evident in some submarkets. Underwrite lease-up pace and concession levels against a stabilised rent roll.',
      },
      {
        title: 'Employer and incentive concentration',
        desc: 'Large manufacturing and life-sciences campuses can transform a submarket, but they carry ramp, funding and incentive-performance risk. Test whether demand is broad-based or tied to a single employer or grant programme.',
      },
      {
        title: 'Office divergence',
        desc: 'Demand in Charlotte, Raleigh and Durham favours the best-located, amenitised buildings. Older suburban and secondary office requires honest assumptions on capital, leasing pace and alternative use.',
      },
      {
        title: 'Property tax reassessment',
        desc: 'Local revaluations can produce sharp changes in tax bills in fast-appreciating districts. Model taxes on the post-closing value and confirm revaluation timing and any abatement or incentive with local counsel.',
      },
      {
        title: 'Coastal storm and flood exposure',
        desc: 'Wilmington and eastern North Carolina face hurricane, wind and flood risk. Current insurance quotes, elevation and flood-zone diligence are required before contingencies are removed.',
      },
      {
        title: 'Execution under a hard clock',
        desc: 'A 1031 buyer cannot extend the 45-day identification or the 180-day closing. North Carolina diligence — utilities, incentives, zoning and tax — takes time, so we begin it before an asset is identified.',
      },
    ],
    quote:
      'North Carolina’s growth is real. The question is whether your basis lets you wait for it.',
  },
  {
    id: 'mandate',
    eyebrow: 'The Mandate',
    variant: 'steps',
    title: 'How Murivest works',
    titleEm: 'in North Carolina.',
    intro:
      'Every engagement begins with a written scope and ends with an accountable file. We are advisers and sourcers, not a broker of record, a fund or a tax practice.',
    steps: [
      {
        step: '01',
        title: 'Confidential briefing',
        desc: 'We establish the target asset class, Charlotte or Triangle focus, cheque size, leverage, hold period and any exchange deadline, alongside the client’s tax and legal advisers.',
      },
      {
        step: '02',
        title: 'Written mandate',
        desc: 'Scope, fees, reporting, confidentiality and KYC/AML verification are documented before work begins. Mandates are accepted selectively and only where we believe the brief is achievable.',
      },
      {
        step: '03',
        title: 'Sourcing and screening',
        desc: 'Off-market relationships, operator networks and brokered processes are screened against the brief and presented with underwriting summaries covering tax, incentives and capital needs.',
      },
      {
        step: '04',
        title: 'Execution coordination',
        desc: 'We coordinate local counsel, lenders, insurers, engineers and, where relevant, the qualified intermediary and licensed North Carolina brokers through closing.',
      },
    ],
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'Which North Carolina markets does Murivest cover?',
    answer:
      'We work across Charlotte, the Raleigh–Durham Research Triangle, the Piedmont Triad and, selectively, Wilmington, Asheville, Fayetteville and Greenville where a mandate supports it. Coverage follows the client’s brief and our ability to diligence the opportunity properly.',
  },
  {
    question: 'Why is North Carolina attractive to institutional real estate capital?',
    answer:
      'North Carolina combines a major banking centre in Charlotte, a world-class research and life-sciences cluster in the Research Triangle, a large advanced-manufacturing base along the I-85 corridor and a comparatively favourable cost of doing business. The state also has strong population and employment growth and a deep pool of multifamily and industrial assets.',
  },
  {
    question: 'What is driving life-sciences real estate in the Research Triangle?',
    answer:
      'NC State, Duke and UNC, Research Triangle Park and a concentration of biomanufacturing and pharmaceutical campuses have created one of the largest life-sciences clusters in the United States. Demand extends beyond laboratories to manufacturing, logistics and housing. Investors should still test tenant funding, facility fit and utility capacity, since large campuses carry meaningful execution risk.',
  },
  {
    question: 'How does the I-85 corridor affect industrial real estate?',
    answer:
      'The corridor linking Charlotte, Greensboro, Durham and Raleigh has become a spine for advanced manufacturing, battery, automotive and distribution investment. That has widened the industrial map beyond the major metros, but investors should look through announcements to actual capital deployment, ramp schedules and supplier demand.',
  },
  {
    question: 'Is the Charlotte or Raleigh multifamily market oversupplied?',
    answer:
      'Both markets have absorbed substantial new apartment supply, and concessions have been evident in some submarkets. Older, well-located assets and supply-constrained pockets look different. We underwrite submarket supply, lease-up pace and rent-to-income rather than relying on metro-wide averages.',
  },
  {
    question: 'How do state incentives affect North Carolina real estate?',
    answer:
      'North Carolina has used targeted incentives and infrastructure grants to attract large employers, which can support surrounding demand for housing, logistics and services. Those arrangements carry performance, clawback and political risk and should be reviewed with counsel. We do not capitalise incentive benefits as permanent in the underwriting.',
  },
  {
    question: 'How does North Carolina tax property and income?',
    answer:
      'North Carolina has moved to a flat, declining individual income tax rate, while property taxes are assessed locally and revaluation cycles can change tax bills materially. Confirm the current rates, revaluation timing and any incentives with a North Carolina tax adviser. Nothing here is tax advice.',
  },
  {
    question: 'What are the risks of investing in coastal North Carolina?',
    answer:
      'Wilmington and the eastern counties face hurricane, wind and flood exposure, and insurance conditions can change quickly. Current bindable quotes, elevation and flood-zone diligence are required before contingencies are removed, and coastal hospitality and residential assets should be stressed for weaker demand in a storm-affected season.',
  },
  {
    question: 'Is Murivest a licensed North Carolina real estate broker?',
    answer:
      'No. Murivest provides mandate-based commercial real estate advisory and sourcing. Where a transaction requires a licensed North Carolina broker or agent, we work alongside one — just as we work alongside your tax counsel, qualified intermediary and lender. Murivest does not provide tax, legal or investment advice.',
  },
  {
    question: 'How does a North Carolina mandate begin?',
    answer:
      'With a confidential briefing. We discuss your objectives, constraints and timeline, then document a written scope covering mandate parameters, fees, reporting and confidentiality, subject to KYC/AML verification. No engagement proceeds without a signed scope.',
  },
];

const RELATED = [
  { label: 'All US Markets', href: '/usa/markets' },
  { label: 'Life Sciences', href: '/usa/properties/life-sciences' },
  { label: 'Industrial & Logistics', href: '/usa/properties/industrial' },
  { label: 'US Multifamily Advisory', href: '/usa/properties/multifamily' },
  { label: '1031 Exchange Advisory', href: '/usa/1031-exchange' },
  { label: 'South Carolina Market Practice', href: '/usa/markets/south-carolina' },
  { label: 'Tennessee Market Practice', href: '/usa/markets/tennessee' },
];

const SOURCES = [
  { label: 'North Carolina Department of Commerce', href: 'https://www.nccommerce.com/' },
  { label: 'NCBiotech — Life Science Economic Development', href: 'https://www.ncbiotech.org/' },
  { label: 'US Census Bureau — QuickFacts', href: 'https://www.census.gov/quickfacts/' },
];

const NOTICE =
  'This page is general information about the North Carolina commercial real estate market and is not tax, legal or investment advice, nor an offer of any security. Murivest provides mandate-based commercial real estate advisory and sourcing, working alongside the investor’s own advisers and licensed US professionals. All engagements are subject to written scope, KYC/AML verification and confidentiality. Market characterisations are indicative and subject to change.';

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
        name: 'North Carolina',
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
export default function NorthCarolinaMarketPage() {
  return (
    <EditorialPage
      eyebrow="North Carolina · Market Practice"
      title="Banking in the west,"
      titleEm="science in the east."
      description="Murivest advises institutions, family offices and private principals on North Carolina commercial real estate — life sciences, industrial, multifamily and office across Charlotte, Raleigh–Durham and the Piedmont Triad. Engagements are mandate-only and adviser-coordinated."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="The questions principals and their advisers raise first when they look at North Carolina — and the answers we would give at the briefing table."
      related={RELATED}
      sources={SOURCES}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="North Carolina rewards the prepared buyer."
      closingEm="Begin with a confidential briefing."
      closingDescription="We will map the metros, asset classes and incentive exposures that fit your brief — and tell you plainly where supply, concentration or basis makes an opportunity unworkable."
      primaryLabel="Discuss a North Carolina Mandate"
      primaryHref="/usa/contact"
      secondaryLabel="All US Markets"
      secondaryHref="/usa/markets"
      midCtaTitle="In the Research Triangle and Charlotte, the right asset is found before it is marketed."
      midCtaEm="Start the conversation early."
      midCtaLabel="Request a Confidential Briefing"
      midCtaHref="/usa/contact"
      jsonLd={jsonLd}
    />
  );
}
