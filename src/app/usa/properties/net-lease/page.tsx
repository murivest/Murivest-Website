import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
  type EditorialStat,
} from '../../components/EditorialPage';

const BASE = 'https://murivest.com';
const PATH = '/usa/properties/net-lease';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'US Net Lease Real Estate Advisory | Murivest';
const DESCRIPTION =
  'Mandate-only advisory on US net lease real estate — single-tenant retail, industrial, office and medical assets. Underwritten on lease term, tenant credit, rent escalations and residual real estate value.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'net lease real estate advisory',
    'single tenant net lease investment',
    'NNN property investment USA',
    'net lease investment sales',
    'sale leaseback net lease',
    'net lease underwriting',
    'net lease 1031 exchange',
    'US net lease properties',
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
  { name: 'Net Lease', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: 'Lease-Led', label: 'Term, escalations and covenant drive value' },
  { value: 'Residual Matters', label: 'Real estate value underpins the exit' },
  { value: 'Passive Income', label: 'Common 1031 and private-capital format' },
  { value: 'Adviser-Led', label: 'Credit, lease and tax diligence coordinated' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'market-context',
    eyebrow: 'Market Context',
    title: 'Net lease is a credit and lease asset with a',
    titleEm: 'real estate floor.',
    intro:
      'Single-tenant net lease offers contractual income and low management intensity. Pricing is sensitive to interest rates, credit spreads and the durability of the residual.',
    variant: 'editorial',
    paragraphs: [
      'US net lease real estate spans single-tenant retail, industrial, office, medical and other properties where the tenant typically pays taxes, insurance and maintenance under long-term leases. The format appeals to private capital, family offices and 1031 exchange buyers seeking predictable income and minimal day-to-day management, as well as to institutions and sale-leaseback sellers seeking capital.',
      'The sector is highly sensitive to interest rates and credit markets. When rates rise, cap rates tend to adjust and pricing softens, particularly for long-dated leases with minimal rent growth. Tenant credit, lease structure and the underlying real estate matter enormously: a lease to a strong covenant with escalations and a well-located property is a different asset from a shorter lease to a weak operator in a specialised building.',
      'Murivest advises on acquisitions and dispositions across net lease sectors, with attention to lease term, escalations, tenant financials, landlord obligations and residual value. We coordinate credit, lease, environmental and tax diligence alongside your advisers, and we are candid when a lease looks stronger than the real estate behind it.',
    ],
    atAGlance:
      'Net lease underwriting is a joint test of the lease and the property. We model rent through expiry, tenant credit and default scenarios, landlord obligations, and the property’s value and re-leasing prospects at lease end.',
  },
  {
    id: 'drivers',
    eyebrow: 'Demand Drivers',
    title: 'What drives net lease pricing and',
    titleEm: 'demand.',
    intro:
      'The buyer pool is broad, but capital is increasingly selective about credit, term and residual value.',
    variant: 'cards',
    cards: [
      {
        title: 'Contractual Income',
        desc: 'Long-term leases with creditworthy tenants offer predictable cash flow and low management intensity for private and institutional capital.',
      },
      {
        title: 'Interest Rate Sensitivity',
        desc: 'Net lease pricing is closely tied to borrowing costs and credit spreads. Rate expectations shape cap rates and buyer appetite.',
      },
      {
        title: 'Sale-Leaseback Supply',
        desc: 'Companies seeking capital continue to monetise owned real estate through sale-leasebacks, creating a pipeline of single-tenant assets.',
      },
      {
        title: '1031 & Private Capital',
        desc: 'Exchange buyers and family offices value the passive income and estate-planning characteristics of well-structured net lease assets.',
      },
      {
        title: 'Escalations & Inflation Protection',
        desc: 'Fixed, CPI-linked and fair-market rent adjustments affect how a lease performs through inflation and over its term.',
      },
      {
        title: 'Residual Real Estate Quality',
        desc: 'At lease expiry, the property must stand on its own. Location, building flexibility and alternative-use demand determine value.',
      },
    ],
  },
  {
    id: 'advisory-scope',
    eyebrow: 'Advisory Scope',
    title: 'Where Murivest is engaged on net lease',
    titleEm: 'mandates.',
    intro:
      'We advise across single-tenant sectors and structures, with a consistent focus on lease quality and underlying real estate.',
    variant: 'cards',
    cards: [
      {
        title: 'Retail Net Lease',
        desc: 'Advisory on single-tenant retail including grocery, pharmacy, convenience, restaurant and discount formats, with credit and format durability review.',
      },
      {
        title: 'Industrial Net Lease',
        desc: 'Acquisition and disposition of single-tenant distribution and manufacturing assets leased to national and regional operators.',
      },
      {
        title: 'Office & Medical Net Lease',
        desc: 'Advisory on single-tenant office, medical and specialty assets where tenant credit and mission-critical use drive value.',
      },
      {
        title: 'Sale-Leaseback Advisory',
        desc: 'Coordination of corporate sale-leasebacks, balancing capital release, lease terms, renewal flexibility and long-term occupancy cost.',
      },
      {
        title: 'Credit & Lease Review',
        desc: 'Assessment of tenant financials, guarantors, lease structure, escalations, landlord obligations and default remedies.',
      },
      {
        title: '1031 Replacement Sourcing',
        desc: 'Net lease replacement sourcing for exchange buyers, coordinating with qualified intermediaries and tax counsel on structure and timing.',
      },
    ],
  },
  {
    id: 'underwriting',
    eyebrow: 'Underwriting & Process',
    title: 'Underwriting the covenant, the lease and the',
    titleEm: 'residual.',
    intro:
      'Net lease diligence combines credit analysis with real estate review. We organise it around four decision gates.',
    variant: 'steps',
    steps: [
      {
        step: '01',
        title: 'Mandate & Criteria',
        desc: 'Define target sectors, credit profile, lease term, escalations, geography, leverage and hold period in a written mandate.',
      },
      {
        step: '02',
        title: 'Tenant Credit Review',
        desc: 'Assess tenant financials, parent guarantees, industry risk, unit-level performance where relevant and default probability.',
      },
      {
        step: '03',
        title: 'Lease & Residual Model',
        desc: 'Review rent, escalations, landlord obligations, options, co-tenancy or termination rights, and model residual value and re-leasing at expiry.',
      },
      {
        step: '04',
        title: 'Execution & Closing',
        desc: 'Coordinate lease estoppels, title, environmental and property condition diligence, lenders and licensed brokers through to closing.',
      },
    ],
  },
  {
    id: 'risks',
    eyebrow: 'Risks & Considerations',
    title: 'What can erode net lease value — and how we',
    titleEm: 'test it.',
    intro:
      'Long leases can mask credit, property or structural risk. These are the considerations we focus on.',
    variant: 'kv',
    rows: [
      {
        k: 'Tenant Credit & Industry Risk',
        v: 'A corporate guarantee is only as strong as the business behind it. Review financials, industry disruption, store or site-level performance and guarantor scope.',
      },
      {
        k: 'Lease Term & Rollover',
        v: 'Short leases or renewal options that sit below market can leave value dependent on a single tenant decision. Model expiry scenarios and re-leasing costs.',
      },
      {
        k: 'Escalations vs Inflation',
        v: 'Flat leases erode in real terms over long terms. Compare fixed, CPI-linked and fair-market structures against inflation and financing costs.',
      },
      {
        k: 'Landlord Obligations',
        v: 'Roof, structure, parking and environmental responsibilities can fall back on the landlord under some leases. Confirm obligations and reserves.',
      },
      {
        k: 'Specialised Real Estate',
        v: 'Purpose-built buildings may have limited alternative users. Underwrite the residual value and conversion cost if the tenant vacates.',
      },
      {
        k: 'Interest Rate & Pricing Risk',
        v: 'Net lease cap rates move with credit spreads and rates. Stress pricing and exit cap rates rather than relying on compressed benchmark spreads.',
      },
    ],
  },
  {
    id: 'mandate',
    eyebrow: 'Engage Murivest',
    title: 'Net lease is simple to describe and nuanced to',
    titleEm: 'underwrite.',
    variant: 'cta',
    ctaTitle: 'Evaluating a net lease acquisition, disposition or sale-leaseback?',
    ctaEm: 'Begin with a confidential briefing.',
    ctaLabel: 'Discuss a Net Lease Mandate',
    ctaHref: '/usa/contact',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What is a net lease property?',
    answer:
      'A net lease property is a single-tenant building where the tenant typically pays a base rent and is responsible for some or all of property taxes, insurance and maintenance. Structures vary between net, double-net and triple-net leases, so the specific lease terms must be reviewed.',
  },
  {
    question: 'What net lease sectors does Murivest cover?',
    answer:
      'We advise on single-tenant retail, industrial, office and medical net lease assets, and on corporate sale-leasebacks. Each mandate is scoped to the sector, credit profile and lease structure.',
  },
  {
    question: 'Why does tenant credit matter so much in net lease?',
    answer:
      'The income stream depends on a single tenant’s ability to pay. We review financial statements, parent guarantees, industry risk and site-level performance, and we stress-test default and renewal scenarios rather than relying on the brand name.',
  },
  {
    question: 'How do rent escalations affect net lease value?',
    answer:
      'Flat rents lose value in real terms over long terms, while CPI-linked or fair-market adjustments can protect purchasing power. The right structure depends on the tenant credit, lease term and inflation outlook, and should be modelled alongside financing costs.',
  },
  {
    question: 'What happens at lease expiry in a net lease asset?',
    answer:
      'At expiry, the property must be re-leased or sold on its real estate merits. Location, building flexibility, alternative-use demand and the cost to re-tenant determine residual value, so we underwrite the property as well as the lease.',
  },
  {
    question: 'Why are net lease properties popular with 1031 exchange buyers?',
    answer:
      'They offer passive, contractual income with minimal management, which suits exchange buyers seeking to defer tax while simplifying ownership. Investors still need to consider debt replacement, value, lease risk and the 45/180-day deadlines.',
  },
  {
    question: 'Does Murivest advise on sale-leasebacks?',
    answer:
      'Yes. We can coordinate corporate sale-leasebacks, evaluating pricing, lease terms, renewal options and the long-term cost of the real estate to the seller.',
  },
  {
    question: 'Does Murivest guarantee net lease returns or tenant performance?',
    answer:
      'No. We do not guarantee returns, tenant performance or residual value. Our role is to test credit, lease and property assumptions and coordinate execution so your decision is evidence-based.',
  },
];

const RELATED = [
  { label: 'All Property Sectors', href: '/usa/properties' },
  { label: 'Commercial Real Estate Services', href: '/usa/commercial-real-estate' },
  { label: 'Retail Sector Brief', href: '/usa/properties/retail' },
  { label: 'Industrial Sector Brief', href: '/usa/properties/industrial' },
  { label: 'Healthcare Sector Brief', href: '/usa/properties/healthcare' },
  { label: '1031 Exchange Advisory', href: '/usa/1031-exchange' },
  { label: 'Request a Confidential Briefing', href: '/usa/contact' },
];

const NOTICE =
  'This page is general information and is not tax, legal, credit, investment or appraisal advice. Murivest provides mandate-based commercial real estate advisory and sourcing, working alongside the investor’s own advisers and licensed US professionals. All engagements are subject to written scope, KYC/AML verification and confidentiality. No return is guaranteed.';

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
      name: 'US Net Lease Real Estate Advisory',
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

export default function NetLeasePage() {
  return (
    <EditorialPage
      eyebrow="Net Lease · US Commercial Real Estate"
      title="Net lease is a credit asset with a"
      titleEm="real estate floor."
      description="Murivest advises institutions, family offices and private principals on US net lease real estate — single-tenant retail, industrial, office and medical assets. We test tenant credit, lease structure, escalations and residual value before you commit."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="Net lease mandates begin with the credit and lease questions."
      closingEm="Let us frame yours."
      closingDescription="Share the sector, credit profile and capital programme you are considering. We will outline the opportunity set and the diligence path before any commitment is made."
      primaryLabel="Discuss a Net Lease Mandate"
      primaryHref="/usa/contact"
      secondaryLabel="All Property Sectors"
      secondaryHref="/usa/properties"
      midCtaAfter={-1}
      jsonLd={jsonLd}
    />
  );
}
