import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
  type EditorialStat,
} from '../../components/EditorialPage';

const BASE = 'https://murivest.com';
const PATH = '/usa/properties/office';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'US Office Real Estate Advisory | Murivest';
const DESCRIPTION =
  'Mandate-only advisory on US office real estate — quality-led CBD and suburban assets, medical office and selective repositioning or adaptive reuse. Underwritten on tenant flight to quality, capex and conversion economics.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'office real estate advisory',
    'CBD office investment USA',
    'suburban office campus',
    'medical office building advisory',
    'office repositioning real estate',
    'adaptive reuse office',
    'office investment sales USA',
    'office 1031 exchange',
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
  { name: 'Office', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: 'Two Markets', label: 'Quality assets and challenged stock price differently' },
  { value: 'Flight to Quality', label: 'Amenity, location and specification win tenants' },
  { value: 'Capex Heavy', label: 'Repositioning and conversion costs dominate basis' },
  { value: 'Selective Mandates', label: 'We advise where evidence supports the thesis' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'market-context',
    eyebrow: 'Market Context',
    title: 'Office is no longer one asset class.',
    intro:
      'Well-located, well-amenitised buildings and older, underused stock are priced as separate markets. The spread is widening, not closing.',
    variant: 'editorial',
    paragraphs: [
      'US office has undergone a structural reset. Hybrid and remote work reduced demand per employee, while tenants have consolidated into higher-quality buildings offering amenities, transit access, modern systems and flexible space. Trophy and near-trophy assets in strong locations continue to attract tenants and capital, while commodity and older buildings face elevated vacancy, rollover risk and capital needs.',
      'The result is a barbell market. Quality-led core and core-plus office can still produce durable income when the basis and lease roll are sound. At the other end, older stock may be viable only through substantial repositioning, conversion to residential or other uses, or a much lower basis that reflects the cost and time of change. Conversion economics depend on floor plates, structural grid, window line, plumbing and zoning — not every building can become housing.',
      'Murivest advises selectively on office mandates: quality-led acquisitions and dispositions, medical office as a distinct sub-sector, and repositioning or adaptive-reuse opportunities where the cost and timeline are realistic. We are candid when the evidence does not support a thesis.',
    ],
    atAGlance:
      'Office underwriting focuses on tenant demand for the specific building, lease rollover and expiration schedule, capital requirements for modernisation or conversion, and the realistic exit buyer pool.',
  },
  {
    id: 'drivers',
    eyebrow: 'Demand Drivers',
    title: 'What still draws tenants and capital into',
    titleEm: 'office.',
    intro:
      'Demand has not disappeared; it has concentrated. These are the forces shaping which buildings win.',
    variant: 'cards',
    cards: [
      {
        title: 'Tenant Flight to Quality',
        desc: 'Tenants are trading up to better-located, better-amenitised, well-managed buildings, leaving older stock behind.',
      },
      {
        title: 'Amenities & Experience',
        desc: 'Fitness, food, meeting space, transit access and building services influence occupancy and rent premiums.',
      },
      {
        title: 'Lease Flexibility',
        desc: 'Tenants want scalable, flexible space and shorter commitments. Landlords need to underwrite rollover and downtime accordingly.',
      },
      {
        title: 'Medical & Specialised Office',
        desc: 'Medical office and mission-critical office uses have distinct demand drivers tied to healthcare, education and public services.',
      },
      {
        title: 'Adaptive Reuse',
        desc: 'Housing and mixed-use demand can create conversion opportunities for older buildings where physical and regulatory feasibility align.',
      },
      {
        title: 'Basis & Capital Structure',
        desc: 'With lower valuations and higher capex, the entry basis and financing structure matter as much as the asset itself.',
      },
    ],
  },
  {
    id: 'advisory-scope',
    eyebrow: 'Advisory Scope',
    title: 'Where Murivest is engaged on office',
    titleEm: 'mandates.',
    intro:
      'We focus on situations where quality, basis or a credible repositioning plan can be underwritten with evidence.',
    variant: 'cards',
    cards: [
      {
        title: 'Quality CBD & Suburban Assets',
        desc: 'Acquisition and disposition advisory for well-located, modernised buildings in strong submarkets with credible tenant demand.',
      },
      {
        title: 'Medical Office',
        desc: 'Advisory on on-campus and off-campus medical office, coordinated with healthcare specialists where clinical tenancy is involved.',
      },
      {
        title: 'Repositioning & Capex',
        desc: 'Evaluation of renovation, re-tenanting and amenitisation plans, including cost, downtime, lease-up and basis recovery.',
      },
      {
        title: 'Adaptive Reuse Assessment',
        desc: 'Screening of conversion opportunities against floor plate, structure, utilities, zoning and achievable residual value.',
      },
      {
        title: 'Sale-Leaseback Advisory',
        desc: 'Coordination of owner-occupier sale-leasebacks for companies seeking capital while remaining in their premises.',
      },
      {
        title: '1031 Replacement Sourcing',
        desc: 'Like-kind office or alternative-sector replacement sourcing for exchange buyers, coordinated with qualified intermediaries and counsel.',
      },
    ],
  },
  {
    id: 'underwriting',
    eyebrow: 'Underwriting & Process',
    title: 'Underwriting the tenant demand and the capital',
    titleEm: 'plan.',
    intro:
      'Office diligence must be honest about demand and capex. We organise it around four decision gates.',
    variant: 'steps',
    steps: [
      {
        step: '01',
        title: 'Mandate & Strategy Brief',
        desc: 'Define market, building quality, tenant profile, strategy, leverage and hold period in a written mandate.',
      },
      {
        step: '02',
        title: 'Location & Building Review',
        desc: 'Assess transit, amenities, competing supply, building systems, floor plates, condition and sustainability or compliance requirements.',
      },
      {
        step: '03',
        title: 'Lease Roll & Capex Model',
        desc: 'Underwrite in-place rents, expiration schedule, concessions, tenant improvements, leasing commissions, operating expenses and exit value.',
      },
      {
        step: '04',
        title: 'Execution & Closing',
        desc: 'Coordinate property condition, environmental, zoning, title and lender diligence with licensed brokers through to closing.',
      },
    ],
  },
  {
    id: 'risks',
    eyebrow: 'Risks & Considerations',
    title: 'What can erode office value — and how we test',
    titleEm: 'it.',
    intro:
      'Office risk is concentrated in demand, rollover and capex. These are the considerations we focus on before a principal commits.',
    variant: 'kv',
    rows: [
      {
        k: 'Tenant Demand & Hybrid Work',
        v: 'Space utilisation per employee may remain below pre-2020 levels. Underwrite realistic absorption, concessions and renewal probability by building.',
      },
      {
        k: 'Lease Rollover Concentration',
        v: 'Large near-term expirations can create sharp vacancy and leasing cost. Review the expiration schedule, tenant size and renewal options.',
      },
      {
        k: 'Capital Requirements',
        v: 'HVAC, elevators, lobbies, facades and tenant improvements are costly. Complete property condition review and budget capital reserves and leasing costs.',
      },
      {
        k: 'Conversion Feasibility',
        v: 'Adaptive reuse is not automatic. Floor plate depth, structural grid, plumbing, windows and zoning determine cost and feasibility.',
      },
      {
        k: 'Operating Cost & Tax',
        v: 'Higher vacancy reduces cost recovery, while insurance and operating costs rise. Model net operating income under stressed occupancy.',
      },
      {
        k: 'Exit Liquidity',
        v: 'The buyer pool for office is selective and narrower than in other sectors. Identify realistic exit buyers and pricing at the expected hold date.',
      },
    ],
  },
  {
    id: 'mandate',
    eyebrow: 'Engage Murivest',
    title: 'Office rewards candour about demand, capex and',
    titleEm: 'basis.',
    variant: 'cta',
    ctaTitle: 'Evaluating an office acquisition, disposition or repositioning?',
    ctaEm: 'Begin with a confidential briefing.',
    ctaLabel: 'Discuss an Office Mandate',
    ctaHref: '/usa/contact',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'Does Murivest advise on all types of office property?',
    answer:
      'We advise selectively on quality-led CBD and suburban office, medical office and credible repositioning or adaptive-reuse opportunities. We are candid when demand, capex or basis assumptions do not support a mandate.',
  },
  {
    question: 'Why is office described as two markets?',
    answer:
      'Tenant demand has concentrated in well-located, well-amenitised buildings with modern systems, while older or poorly located stock faces higher vacancy and capital needs. Those two groups now price and trade differently.',
  },
  {
    question: 'How does Murivest assess adaptive reuse conversions?',
    answer:
      'We screen floor-plate depth, structural grid, window line, plumbing and utility capacity, zoning and entitlement path, conversion cost and achievable end values. Conversion is only viable where the physical and regulatory facts support it.',
  },
  {
    question: 'Is medical office part of your office practice?',
    answer:
      'Yes, as a distinct sub-sector. Medical office has different tenant credit, fit-out and reimbursement dynamics, so we coordinate with healthcare specialists where clinical tenancy is involved.',
  },
  {
    question: 'How do higher interest rates affect office underwriting?',
    answer:
      'Higher debt costs reduce leverage capacity and pressure valuations, especially for assets needing capital. We stress coverage ratios and refinancing risk and underwrite exit value conservatively.',
  },
  {
    question: 'Can office property be acquired through a 1031 exchange?',
    answer:
      'Office real property held for investment may qualify as like-kind replacement property. We coordinate with your qualified intermediary and tax counsel and do not provide tax advice.',
  },
  {
    question: 'Which office markets do you follow?',
    answer:
      'We follow gateway and growth markets including New York, California, Texas, Georgia, Colorado and select Sun Belt metros, with attention to tenant demand, supply and transit.',
  },
  {
    question: 'Does Murivest guarantee office returns or leasing outcomes?',
    answer:
      'No. Office carries tenant demand, rollover and capital risks. We do not guarantee returns, occupancy or leasing outcomes.',
  },
];

const RELATED = [
  { label: 'All Property Sectors', href: '/usa/properties' },
  { label: 'Commercial Real Estate Services', href: '/usa/commercial-real-estate' },
  { label: 'Office For Sale', href: '/usa/commercial-real-estate/office/for-sale' },
  { label: 'Medical & Healthcare Brief', href: '/usa/properties/healthcare' },
  { label: 'Life Sciences Sector Brief', href: '/usa/properties/life-sciences' },
  { label: '1031 Exchange Advisory', href: '/usa/1031-exchange' },
  { label: 'Request a Confidential Briefing', href: '/usa/contact' },
];

const NOTICE =
  'This page is general information and is not tax, legal, engineering, investment or appraisal advice. Murivest provides mandate-based commercial real estate advisory and sourcing, working alongside the investor’s own advisers and licensed US professionals. All engagements are subject to written scope, KYC/AML verification and confidentiality. No return is guaranteed.';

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
      name: 'US Office Real Estate Advisory',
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

export default function OfficePage() {
  return (
    <EditorialPage
      eyebrow="Office · US Commercial Real Estate"
      title="Office is no longer one market."
      titleEm="We underwrite the difference."
      description="Murivest advises institutions, family offices and private principals on US office real estate — quality-led CBD and suburban buildings, medical office and selective repositioning or adaptive reuse. We test tenant demand, lease rollover, capex and basis before you commit."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="Office mandates begin with candour about demand and capex."
      closingEm="Let us frame yours."
      closingDescription="Share the market, building profile and strategy you are considering. We will outline the opportunity set and the diligence path before any commitment is made."
      primaryLabel="Discuss an Office Mandate"
      primaryHref="/usa/contact"
      secondaryLabel="All Property Sectors"
      secondaryHref="/usa/properties"
      midCtaAfter={-1}
      jsonLd={jsonLd}
    />
  );
}
