import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
  type EditorialStat,
} from '../../components/EditorialPage';

const BASE = 'https://murivest.com';
const PATH = '/usa/properties/life-sciences';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'US Life Sciences Real Estate Advisory | Murivest';
const DESCRIPTION =
  'Mandate-only advisory on US life sciences real estate — lab, biomanufacturing and R&D space in established clusters. Underwritten on tenant funding, fit-out cost, building infrastructure and conversion optionality.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'life sciences real estate advisory',
    'lab space investment USA',
    'biomanufacturing real estate',
    'R&D real estate advisory',
    'life science cluster real estate',
    'lab conversion underwriting',
    'US life sciences CRE',
    'life sciences 1031 exchange',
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
  { name: 'Life Sciences', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: 'Cluster-Driven', label: 'Talent, research institutions and capital concentrate demand' },
  { value: 'Lab-Ready', label: 'Infrastructure and floor plates decide usability' },
  { value: 'Capital Intensive', label: 'Fit-out and conversion costs shape basis' },
  { value: 'Adviser-Led', label: 'Technical, regulatory and tax diligence coordinated' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'market-context',
    eyebrow: 'Market Context',
    title: 'Life sciences real estate is a talent and',
    titleEm: 'infrastructure market.',
    intro:
      'The sector expanded rapidly during the biotech funding boom and has since normalised. Quality, location and tenant funding now separate resilient assets from speculative lab conversions.',
    variant: 'editorial',
    paragraphs: [
      'US life sciences real estate spans laboratory and R&D space, biomanufacturing, medical technology and support facilities, concentrated in established clusters such as Boston–Cambridge, the San Francisco Bay Area, San Diego, Research Triangle Park, Philadelphia and select Texas and New York markets. Demand is driven by research funding, venture and public-market capital for biotech, and the long-term outsourcing of manufacturing and trials.',
      'The post-2021 period brought a surge of lab conversion and new development, followed by slower biotech leasing as funding tightened. Well-located, purpose-built lab space with strong infrastructure and creditworthy tenants has held up, while commodity conversions and buildings in secondary locations face longer lease-up and higher re-leasing risk. Biomanufacturing requires even more specialised plant, power, water and regulatory compliance.',
      'Murivest advises on acquisitions and dispositions across lab, biomanufacturing and R&D assets, with attention to building infrastructure, tenant funding, fit-out ownership and the optionality to convert or re-lease space. We coordinate with technical, environmental and regulatory advisers as part of the mandate.',
    ],
    atAGlance:
      'Life sciences underwriting must bridge real estate and tenant science. We test the building’s lab infrastructure, the tenant’s funding runway, fit-out obligations and the residual alternative if the tenant vacates.',
  },
  {
    id: 'drivers',
    eyebrow: 'Demand Drivers',
    title: 'What sustains life sciences demand through the',
    titleEm: 'funding cycle.',
    intro:
      'Long-term innovation trends remain intact, but capital allocation now favours proven clusters and adaptable buildings.',
    variant: 'cards',
    cards: [
      {
        title: 'Research & Development Spend',
        desc: 'Public and private investment in drug discovery, diagnostics and medical technology supports demand for laboratory and R&D space.',
      },
      {
        title: 'Cluster Concentration',
        desc: 'Talent, academic medical centres and specialist capital concentrate in a small number of clusters, reinforcing demand in core locations.',
      },
      {
        title: 'Biomanufacturing & Reshoring',
        desc: 'Supply-chain resilience and policy incentives support domestic biomanufacturing and advanced therapy production capacity.',
      },
      {
        title: 'Lab Infrastructure Scarcity',
        desc: 'Buildings with high ceilings, robust mechanical systems, backup power and appropriate floor loading are costly to create and remain scarce.',
      },
      {
        title: 'Academic & Health-System Links',
        desc: 'Proximity to research institutions and clinical networks supports tenant recruitment, collaboration and retention.',
      },
      {
        title: 'Adaptive Reuse & Conversion',
        desc: 'Older office and industrial stock can be converted to lab or biomanufacturing, but only where cost, floor plate and infrastructure support it.',
      },
    ],
  },
  {
    id: 'advisory-scope',
    eyebrow: 'Advisory Scope',
    title: 'Where Murivest is engaged on life sciences',
    titleEm: 'mandates.',
    intro:
      'We advise on real estate with specialised infrastructure and a clear tenant use, always coordinating specialist technical diligence.',
    variant: 'cards',
    cards: [
      {
        title: 'Laboratory & R&D Assets',
        desc: 'Acquisition and disposition advisory for purpose-built and converted lab space, single-tenant and multi-tenant.',
      },
      {
        title: 'Biomanufacturing Facilities',
        desc: 'Advisory on cGMP and advanced manufacturing sites, with attention to cleanroom, utility, regulatory and environmental requirements.',
      },
      {
        title: 'MedTech & Device Facilities',
        desc: 'Sourcing and review of medical device, diagnostics and precision manufacturing properties with specialised build-out.',
      },
      {
        title: 'Lab Conversion Feasibility',
        desc: 'Evaluation of office or industrial conversions, including infrastructure cost, floor-plate efficiency, timing and leasing risk.',
      },
      {
        title: 'Sale-Leaseback Advisory',
        desc: 'Coordination of life sciences sale-leasebacks for companies seeking capital while retaining specialised facilities.',
      },
      {
        title: 'Portfolio & 1031 Mandates',
        desc: 'Cluster-focused portfolio dispositions and like-kind replacement sourcing, coordinated with qualified intermediaries and tax counsel.',
      },
    ],
  },
  {
    id: 'underwriting',
    eyebrow: 'Underwriting & Process',
    title: 'Underwriting the science, the building and the',
    titleEm: 'runway.',
    intro:
      'Life sciences diligence requires technical and financial expertise beyond conventional real estate. We organise it around four decision gates.',
    variant: 'steps',
    steps: [
      {
        step: '01',
        title: 'Mandate & Cluster Brief',
        desc: 'Define target clusters, asset type, tenant profile, lease structure, leverage and hold period in a written mandate.',
      },
      {
        step: '02',
        title: 'Technical Infrastructure Review',
        desc: 'Assess mechanical, electrical, plumbing, cleanroom, vibration, ceiling height, backup power and floor loading with technical advisers.',
      },
      {
        step: '03',
        title: 'Tenant Funding & Cash Flow',
        desc: 'Review tenant funding runway, credit support, fit-out ownership, renewal options, specialized equipment and residual conversion alternatives.',
      },
      {
        step: '04',
        title: 'Execution & Closing',
        desc: 'Coordinate environmental, regulatory, technical, tax and lender diligence with licensed US brokers through to closing.',
      },
    ],
  },
  {
    id: 'risks',
    eyebrow: 'Risks & Considerations',
    title: 'What can erode life sciences cash flow — and how',
    titleEm: 'we test it.',
    intro:
      'Life sciences assets can become stranded if tenant funding, infrastructure or location assumptions fail. These are the risks we examine closely.',
    variant: 'kv',
    rows: [
      {
        k: 'Tenant Funding & Credit',
        v: 'Early-stage biotech tenants may depend on venture financing. Assess cash runway, guarantees, public funding and the probability of renewal or default.',
      },
      {
        k: 'Specialised Fit-Out Cost',
        v: 'Lab and manufacturing build-outs are expensive and may not transfer to the next tenant. Confirm ownership, remaining useful life and re-tenanting cost.',
      },
      {
        k: 'Infrastructure Adequacy',
        v: 'HVAC, cleanroom, power, water and vibration standards determine whether a building can support modern research or production. Technical review is essential.',
      },
      {
        k: 'Lab Supply & Conversion Risk',
        v: 'Oversupply of converted space in some clusters has lengthened lease-up. Test rents and absorption against competing purpose-built and converted stock.',
      },
      {
        k: 'Regulatory & Environmental',
        v: 'Biomanufacturing and research can involve hazardous materials, waste and regulatory oversight. Environmental and compliance diligence should precede commitment.',
      },
      {
        k: 'Residual & Alternative Use',
        v: 'If a tenant vacates, the building may need significant capital to re-lease or convert. Underwrite the most likely alternative use and its cost.',
      },
    ],
  },
  {
    id: 'mandate',
    eyebrow: 'Engage Murivest',
    title: 'Life sciences real estate is a specialist',
    titleEm: 'discipline.',
    variant: 'cta',
    ctaTitle: 'Evaluating a life sciences acquisition, disposition or conversion?',
    ctaEm: 'Begin with a confidential briefing.',
    ctaLabel: 'Discuss a Life Sciences Mandate',
    ctaHref: '/usa/contact',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What life sciences property types does Murivest advise on?',
    answer:
      'We advise on laboratory and R&D buildings, biomanufacturing and cGMP facilities, medical device and diagnostics properties, and selective office or industrial conversions. Each mandate is scoped to the cluster and tenant profile.',
  },
  {
    question: 'What makes lab real estate different from conventional office?',
    answer:
      'Lab buildings require specialised mechanical, electrical and plumbing systems, high ceilings, robust floor loading, backup power and often vibration or cleanroom standards. Fit-out is expensive and tenant-specific, and the tenant’s scientific funding affects credit quality.',
  },
  {
    question: 'How does Murivest assess lab conversion opportunities?',
    answer:
      'We test floor-plate efficiency, building infrastructure, ceiling height, power, water and waste capacity, structural loading, timeline and cost against purpose-built competition, together with achievable rents and lease-up assumptions.',
  },
  {
    question: 'Why does tenant funding matter in life sciences underwriting?',
    answer:
      'Many life sciences tenants are research-stage companies whose ability to pay rent depends on venture, public or grant funding. We review cash runway, credit support and the likelihood of renewal or default before underwriting the real estate.',
  },
  {
    question: 'Does Murivest provide scientific or regulatory advice?',
    answer:
      'No. Murivest is an advisory and sourcing firm. We coordinate technical, environmental and regulatory specialists as part of a mandate but do not provide scientific, medical, cGMP or legal advice.',
  },
  {
    question: 'Can life sciences real estate be acquired through a 1031 exchange?',
    answer:
      'Life sciences real property held for investment may qualify as like-kind replacement property, subject to facts and structure. We coordinate with your qualified intermediary and tax counsel and do not provide tax advice.',
  },
  {
    question: 'Which life sciences clusters do you follow?',
    answer:
      'We follow established clusters including Boston–Cambridge, the San Francisco Bay Area, San Diego, Research Triangle Park, Philadelphia, New York and select Texas markets, with attention to talent, funding and supply.',
  },
  {
    question: 'Does Murivest guarantee life sciences returns or leasing outcomes?',
    answer:
      'No. Life sciences real estate carries tenant, funding, technical and conversion risks. We do not guarantee returns, occupancy or leasing outcomes.',
  },
];

const RELATED = [
  { label: 'All Property Sectors', href: '/usa/properties' },
  { label: 'Commercial Real Estate Services', href: '/usa/commercial-real-estate' },
  { label: 'Healthcare Sector Brief', href: '/usa/properties/healthcare' },
  { label: 'Office Sector Brief', href: '/usa/properties/office' },
  { label: '1031 Exchange Advisory', href: '/usa/1031-exchange' },
  { label: 'Request a Confidential Briefing', href: '/usa/contact' },
];

const NOTICE =
  'This page is general information and is not tax, legal, scientific, engineering, regulatory, investment or appraisal advice. Murivest provides mandate-based commercial real estate advisory and sourcing, working alongside the investor’s own advisers and licensed US professionals. All engagements are subject to written scope, KYC/AML verification and confidentiality. No return is guaranteed.';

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
      name: 'US Life Sciences Real Estate Advisory',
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

export default function LifeSciencesPage() {
  return (
    <EditorialPage
      eyebrow="Life Sciences · US Commercial Real Estate"
      title="Life sciences real estate demands scientific"
      titleEm="and financial diligence."
      description="Murivest advises institutions, family offices and private principals on US life sciences real estate — lab, biomanufacturing and R&D space in established clusters. We test infrastructure, tenant funding, fit-out cost and conversion optionality before you commit."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="Life sciences mandates begin with the cluster and the tenant."
      closingEm="Let us frame the work."
      closingDescription="Share the cluster, asset type and capital programme you are considering. We will outline the diligence path and the technical questions that decide the outcome."
      primaryLabel="Discuss a Life Sciences Mandate"
      primaryHref="/usa/contact"
      secondaryLabel="All Property Sectors"
      secondaryHref="/usa/properties"
      midCtaAfter={-1}
      jsonLd={jsonLd}
    />
  );
}
