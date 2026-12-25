import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
  type EditorialStat,
} from '../../components/EditorialPage';

const BASE = 'https://murivest.com';
const PATH = '/usa/properties/retail';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'US Retail Real Estate Advisory | Murivest';
const DESCRIPTION =
  'Mandate-only advisory on US retail real estate — neighbourhood centres, power centres, street retail and single-tenant assets. Underwritten on necessity-based tenancy, covenant strength, rent roll and real estate quality.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'retail real estate advisory',
    'neighbourhood shopping centre investment',
    'power centre real estate',
    'grocery anchored retail investment',
    'street retail USA',
    'retail investment sales advisory',
    'retail 1031 exchange',
    'US retail CRE',
    'Murivest USA',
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

const CRUMBS = [
  { name: 'Home', path: '/' },
  { name: 'United States', path: '/usa' },
  { name: 'Properties', path: '/usa/properties' },
  { name: 'Retail', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: 'Necessity-Led', label: 'Grocery and daily-needs tenancy anchors demand' },
  { value: 'Covenant Strength', label: 'Tenant credit and sales productivity matter' },
  { value: 'Real Estate Quality', label: 'Location, traffic and format durability underpin value' },
  { value: 'Adviser-Led', label: 'Lease, sales and environmental diligence coordinated' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'market-context',
    eyebrow: 'Market Context',
    title: 'Retail has bifurcated into necessity and',
    titleEm: 'experience.',
    intro:
      'Retail is no longer a single declining sector. Grocery-anchored and well-located assets trade strongly, while weaker formats and locations continue to rationalise.',
    variant: 'editorial',
    paragraphs: [
      'US retail real estate has been reshaped by e-commerce, retailer consolidation and changing consumer behaviour. The strongest performance has concentrated in necessity-based and grocery-anchored centres, well-positioned power centres and high-traffic street retail, where daily needs, services and experience concepts remain resilient. Weaker malls, poorly located strips and obsolete formats continue to face vacancy and capital needs.',
      'Retail underwriting is driven by the rent roll and the tenant mix. Anchor and shadow-anchor strength, lease terms, co-tenancy provisions, sales productivity, percentage rent and occupancy costs matter as much as the building itself. Recent construction has been limited, which supports rents in strong locations and gives landlords leverage where space is scarce. At the same time, tenant failures and restructuring can create unexpected vacancy.',
      'Murivest advises on acquisitions and dispositions across neighbourhood centres, power centres, street retail and single-tenant assets, with attention to necessity-based tenancy, covenant strength and the quality of the underlying real estate. We coordinate lease, sales, environmental and tax diligence alongside your advisers.',
    ],
    atAGlance:
      'Retail value rests on the rent roll, the anchor and the location. We review tenant sales where available, occupancy cost ratios, co-tenancy and kick-out clauses, and the cost to re-tenant space if a tenant vacates.',
  },
  {
    id: 'drivers',
    eyebrow: 'Demand Drivers',
    title: 'What draws capital to selective retail',
    titleEm: 'real estate.',
    intro:
      'Retail demand is selective. These are the forces shaping which formats and locations attract tenants and investors.',
    variant: 'cards',
    cards: [
      {
        title: 'Necessity-Based Demand',
        desc: 'Grocery, pharmacy, medical, personal services and daily-needs retail remain resilient through economic cycles.',
      },
      {
        title: 'Limited New Supply',
        desc: 'Constrained development has reduced competing new space in many markets, supporting occupancy and rents in strong centres.',
      },
      {
        title: 'Grocery & Shadow Anchors',
        desc: 'Strong anchors and shadow anchors drive foot traffic and support the wider tenant mix and rental sustainability.',
      },
      {
        title: 'Experience & Services',
        desc: 'Restaurants, fitness, wellness and services are filling space as traditional soft-goods retail evolves.',
      },
      {
        title: 'Omnichannel Integration',
        desc: 'Retailers use stores for fulfilment, returns and pickup alongside sales, reinforcing the value of well-located physical space.',
      },
      {
        title: 'Private & 1031 Capital',
        desc: 'Neighbourhood centres and single-tenant assets attract private capital and exchange buyers seeking income and lower management intensity.',
      },
    ],
  },
  {
    id: 'advisory-scope',
    eyebrow: 'Advisory Scope',
    title: 'Where Murivest is engaged on retail',
    titleEm: 'mandates.',
    intro:
      'We advise across the main retail formats, with emphasis on assets where income durability and real estate quality are clear.',
    variant: 'cards',
    cards: [
      {
        title: 'Neighbourhood & Community Centres',
        desc: 'Acquisition and disposition advisory for grocery-anchored and daily-needs centres with diversified local tenancy.',
      },
      {
        title: 'Power Centres',
        desc: 'Advisory on multi-anchor and big-box power centres, evaluating tenant credit, format durability and re-tenanting options.',
      },
      {
        title: 'Street Retail',
        desc: 'Sourcing and review of urban street retail in high-traffic districts, with attention to frontage, footfall and lease structures.',
      },
      {
        title: 'Single-Tenant Retail',
        desc: 'Advisory on single-tenant convenience, pharmacy, restaurant and discount assets, coordinated with net lease credit review.',
      },
      {
        title: 'Repositioning & Re-Tenanting',
        desc: 'Evaluation of anchor replacement, format repositioning and capital programmes, including downtime and leasing cost.',
      },
      {
        title: '1031 Replacement Sourcing',
        desc: 'Like-kind retail replacement sourcing for exchange buyers, coordinated with qualified intermediaries and tax counsel.',
      },
    ],
  },
  {
    id: 'underwriting',
    eyebrow: 'Underwriting & Process',
    title: 'Underwriting the rent roll, the anchor and the',
    titleEm: 'location.',
    intro:
      'Retail diligence is tenant-by-tenant and lease-by-lease. We organise it around four decision gates.',
    variant: 'steps',
    steps: [
      {
        step: '01',
        title: 'Mandate & Format Brief',
        desc: 'Define target formats, markets, tenant profile, leverage and hold period in a written mandate.',
      },
      {
        step: '02',
        title: 'Location & Catchment Review',
        desc: 'Assess traffic, demographics, competing centres, anchor strength, access and the centre’s competitive position.',
      },
      {
        step: '03',
        title: 'Tenant & Lease Model',
        desc: 'Underwrite rents, sales productivity, occupancy cost, co-tenancy and kick-out clauses, rollover, re-tenanting cost, expenses and taxes.',
      },
      {
        step: '04',
        title: 'Execution & Closing',
        desc: 'Coordinate estoppels, lease and title review, environmental and property condition diligence, lenders and licensed brokers through closing.',
      },
    ],
  },
  {
    id: 'risks',
    eyebrow: 'Risks & Considerations',
    title: 'What can erode retail cash flow — and how we',
    titleEm: 'test it.',
    intro:
      'Retail risk shows up at the tenant and lease level. These are the considerations we focus on before a principal commits.',
    variant: 'kv',
    rows: [
      {
        k: 'Tenant Credit & Failures',
        v: 'Retailer distress can arrive quickly. Review tenant financials, parent guarantees, national vs. local exposure and the re-leasing market for vacated space.',
      },
      {
        k: 'Anchor & Co-Tenancy Risk',
        v: 'Anchor closure or co-tenancy triggers can affect other tenants. Review anchor lease terms, co-tenancy provisions and kick-out rights.',
      },
      {
        k: 'E-Commerce & Format Shift',
        v: 'Some categories remain vulnerable to online competition. Underwrite tenant mix and the centre’s ability to adapt formats and re-tenant.',
      },
      {
        k: 'Occupancy Cost & Sales',
        v: 'Occupancy cost as a percentage of tenant sales determines rent sustainability. Where sales data is available, test it against lease terms.',
      },
      {
        k: 'Capital & Environmental',
        v: 'Parking lots, roofs, facades and stormwater systems require capital. Older retail sites may carry environmental history requiring diligence.',
      },
      {
        k: 'Rent Roll Rollover',
        v: 'Clustered expirations and options can concentrate risk. Model rollover, downtime, leasing commissions and tenant improvement costs.',
      },
    ],
  },
  {
    id: 'mandate',
    eyebrow: 'Engage Murivest',
    title: 'Retail rewards tenant-level and location-level',
    titleEm: 'diligence.',
    variant: 'cta',
    ctaTitle: 'Evaluating a retail acquisition, disposition or repositioning?',
    ctaEm: 'Begin with a confidential briefing.',
    ctaLabel: 'Discuss a Retail Mandate',
    ctaHref: '/usa/contact',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What retail property types does Murivest advise on?',
    answer:
      'We advise on neighbourhood and community centres, power centres, street retail and single-tenant retail assets. Each mandate is scoped to format, tenant profile and strategy.',
  },
  {
    question: 'Why is grocery-anchored retail considered defensive?',
    answer:
      'Grocery and daily-needs spending is less discretionary than many retail categories. A strong anchor drives foot traffic and supports the wider tenant mix, though anchor terms, co-tenancy clauses and sales productivity still need review.',
  },
  {
    question: 'How does Murivest underwrite tenant credit in retail?',
    answer:
      'We review tenant financials, parent guarantees, national versus local exposure, sales productivity where available, occupancy cost and lease terms. We also model re-leasing risk if a tenant vacates or restructures.',
  },
  {
    question: 'What is occupancy cost and why does it matter?',
    answer:
      'Occupancy cost is the tenant’s total rent and recoveries as a percentage of sales. When it rises too high, tenants may struggle to renew or may seek concessions, so it is an important indicator of rent sustainability.',
  },
  {
    question: 'How does e-commerce affect retail real estate underwriting?',
    answer:
      'Some categories are more exposed to online competition than others. We review tenant mix, omnichannel role, location and format adaptability, and we stress-test re-tenanting assumptions rather than assuming the retail sector behaves uniformly.',
  },
  {
    question: 'Can retail property be acquired through a 1031 exchange?',
    answer:
      'Retail real property held for investment may qualify as like-kind replacement property. We coordinate with your qualified intermediary and tax counsel and do not provide tax advice.',
  },
  {
    question: 'Which retail markets do you follow?',
    answer:
      'We follow growth and gateway markets across Florida, Texas, California, Georgia, Nevada, the Carolinas and select Midwest and Mountain West metros, with attention to demographics, traffic and supply.',
  },
  {
    question: 'Does Murivest guarantee retail returns or leasing outcomes?',
    answer:
      'No. Retail carries tenant, format and capital risks. We do not guarantee returns, occupancy or leasing outcomes.',
  },
];

const RELATED = [
  { label: 'All Property Sectors', href: '/usa/properties' },
  { label: 'Commercial Real Estate Services', href: '/usa/commercial-real-estate' },
  { label: 'Retail For Sale', href: '/usa/commercial-real-estate/retail/for-sale' },
  { label: 'Net Lease Sector Brief', href: '/usa/properties/net-lease' },
  { label: '1031 Exchange Advisory', href: '/usa/1031-exchange' },
  { label: 'Request a Confidential Briefing', href: '/usa/contact' },
];

const NOTICE =
  'This page is general information and is not tax, legal, investment or appraisal advice. Murivest provides mandate-based commercial real estate advisory and sourcing, working alongside the investor’s own advisers and licensed US professionals. All engagements are subject to written scope, KYC/AML verification and confidentiality. No return is guaranteed.';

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
      '@type': 'Service',
      '@id': `${URL}#service`,
      name: 'US Retail Real Estate Advisory',
      serviceType: 'Commercial real estate advisory',
      description: DESCRIPTION,
      provider: { '@type': 'Organization', name: 'Murivest Group Ltd', url: BASE },
      areaServed: { '@type': 'Country', name: 'United States' },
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

export default function RetailPage() {
  return (
    <EditorialPage
      eyebrow="Retail · US Commercial Real Estate"
      title="Retail is a tenant-by-tenant business."
      titleEm="We underwrite it that way."
      description="Murivest advises institutions, family offices and private principals on US retail real estate — neighbourhood centres, power centres, street retail and single-tenant assets. We test necessity-based tenancy, covenant strength, occupancy cost and real estate quality before you commit."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="Retail mandates begin with the rent roll and the anchor."
      closingEm="Let us frame yours."
      closingDescription="Share the format, market and capital programme you are considering. We will outline the opportunity set and the diligence path before any commitment is made."
      primaryLabel="Discuss a Retail Mandate"
      primaryHref="/usa/contact"
      secondaryLabel="All Property Sectors"
      secondaryHref="/usa/properties"
      midCtaAfter={-1}
      jsonLd={jsonLd}
    />
  );
}
