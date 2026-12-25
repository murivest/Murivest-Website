import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
  type EditorialStat,
} from '../../components/EditorialPage';

const BASE = 'https://murivest.com';
const PATH = '/usa/properties/healthcare';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'US Healthcare Real Estate Advisory | Murivest';
const DESCRIPTION =
  'Mandate-only advisory on US healthcare real estate — medical office, ambulatory surgery, diagnostic and specialty facilities. Underwriting tied to health-system credit, reimbursement and demographic demand.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'healthcare real estate advisory',
    'medical office building investment',
    'ambulatory surgery center real estate',
    'healthcare investment sales USA',
    'MOB underwriting',
    'health system credit real estate',
    'US healthcare CRE',
    'healthcare 1031 exchange',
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
  { name: 'Healthcare', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: 'Demographic', label: 'Ageing population sustains care demand' },
  { value: 'Health-System Tied', label: 'Tenancy anchored to provider credit' },
  { value: 'Reimbursement', label: 'Payer mix and policy shape tenant economics' },
  { value: 'Adviser-Led', label: 'Clinical, regulatory and tax diligence coordinated' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'market-context',
    eyebrow: 'Market Context',
    title: 'Healthcare real estate is defensive by demand and',
    titleEm: 'complex by structure.',
    intro:
      'Care is shifting out of acute hospitals into ambulatory and outpatient settings. The buildings that house that care carry distinctive credit and reimbursement risk.',
    variant: 'editorial',
    paragraphs: [
      'US healthcare real estate spans medical office buildings, ambulatory surgery centres, diagnostic and imaging facilities, specialty clinics, behavioural health and post-acute assets. Demand is underwritten by demographics, chronic disease prevalence and the steady migration of procedures to lower-cost outpatient settings. Medical office in particular has shown resilient occupancy and rent collections relative to conventional office.',
      'Unlike conventional commercial property, the tenant is often a health system, physician group or private equity-backed provider whose ability to pay depends on reimbursement rates, payer mix and clinical volumes. Lease guarantees may come from a parent health system, an operating company or individual physicians, and those credits are not equivalent. Regulatory constraints — Stark Law, Anti-Kickback Statute, licensure and certificate-of-need regimes in some states — can shape who may own or lease the real estate and on what terms.',
      'Murivest advises on acquisitions and dispositions across the healthcare spectrum, with attention to tenant credit, lease structure, reimbursement exposure and the capital requirements of clinical fit-out. We coordinate with healthcare counsel, reimbursement specialists and technical advisers as part of the mandate.',
    ],
    atAGlance:
      'Healthcare real estate is a credit and reimbursement asset as much as a property asset. We underwrite the tenant’s payor mix, lease guarantees and regulatory position before pricing the real estate.',
  },
  {
    id: 'drivers',
    eyebrow: 'Demand Drivers',
    title: 'Why healthcare property remains a core',
    titleEm: 'institutional allocation.',
    intro:
      'Structural demand is compelling, but asset selection turns on the provider, the specialty and the market.',
    variant: 'cards',
    cards: [
      {
        title: 'Demographic Demand',
        desc: 'An ageing US population and rising chronic disease burden drive sustained utilisation of physician, diagnostic and surgical services.',
      },
      {
        title: 'Shift to Outpatient Care',
        desc: 'Payers and providers favour ambulatory settings over hospitals, supporting demand for medical office, surgery centres and specialty clinics.',
      },
      {
        title: 'Health-System Consolidation',
        desc: 'Provider consolidation and health-system real estate strategies create large, credit-backed portfolios and sale-leaseback opportunities.',
      },
      {
        title: 'Lease Duration & Stickiness',
        desc: 'Medical tenants invest heavily in fit-out and patient relationships, contributing to long tenancies and renewal probability.',
      },
      {
        title: 'Consumer Health Spend',
        desc: 'Elective procedures and private-pay services add a consumer-driven growth vector alongside traditional reimbursement.',
      },
      {
        title: 'Capital Market Depth',
        desc: 'REITs, healthcare-focused funds and private capital compete for well-located, credit-anchored assets, supporting liquidity at exit.',
      },
    ],
  },
  {
    id: 'advisory-scope',
    eyebrow: 'Advisory Scope',
    title: 'Where Murivest advises across the care',
    titleEm: 'continuum.',
    intro:
      'We focus on real estate with contracted income and clear clinical use, whatever the specialty or provider structure.',
    variant: 'cards',
    cards: [
      {
        title: 'Medical Office Buildings',
        desc: 'Acquisitions and dispositions of on-campus and off-campus MOBs, including multi-tenant and physician-owned condominium structures.',
      },
      {
        title: 'Ambulatory Surgery & Procedural',
        desc: 'Advisory on ASC, endoscopy and specialty procedural facilities, evaluating provider joint ventures, case volumes and reimbursement.',
      },
      {
        title: 'Diagnostic & Imaging',
        desc: 'Sourcing and review of imaging, laboratory and diagnostic assets where equipment intensity and reimbursement drive cash flow.',
      },
      {
        title: 'Post-Acute & Behavioral',
        desc: 'Selective advisory on skilled nursing, rehabilitation, behavioural health and memory care assets, with operator and regulatory diligence.',
      },
      {
        title: 'Sale-Leaseback Advisory',
        desc: 'Structuring and coordinating provider sale-leasebacks, balancing release of capital against long-term occupancy cost and flexibility.',
      },
      {
        title: 'Portfolio & 1031 Mandates',
        desc: 'Healthcare portfolio dispositions and like-kind replacement sourcing for principals exiting other asset classes, coordinated with advisers.',
      },
    ],
  },
  {
    id: 'underwriting',
    eyebrow: 'Underwriting & Process',
    title: 'Underwriting the provider, the lease and the',
    titleEm: 'reimbursement.',
    intro:
      'The real estate model follows the tenant’s clinical and financial model. We organise diligence around four decision gates.',
    variant: 'steps',
    steps: [
      {
        step: '01',
        title: 'Mandate & Specialty Brief',
        desc: 'Define target specialties, provider profiles, geography, lease structure and return objectives in a written mandate.',
      },
      {
        step: '02',
        title: 'Tenant & Credit Review',
        desc: 'Assess provider financials, payor mix, lease guarantees, reimbursement sensitivity, physician retention and competitive positioning.',
      },
      {
        step: '03',
        title: 'Real Estate & Capex Model',
        desc: 'Underwrite rent, escalations, renewal probability, fit-out and equipment capex, and residual value under realistic re-leasing assumptions.',
      },
      {
        step: '04',
        title: 'Execution & Closing',
        desc: 'Coordinate healthcare counsel, regulatory review, technical and environmental diligence, lenders and licensed brokers through closing.',
      },
    ],
  },
  {
    id: 'risks',
    eyebrow: 'Risks & Considerations',
    title: 'What can erode healthcare cash flow — and how',
    titleEm: 'we test it.',
    intro:
      'Healthcare assets can look stable on a rent roll while credit, policy or clinical risk is shifting underneath. These are the considerations we focus on.',
    variant: 'kv',
    rows: [
      {
        k: 'Reimbursement & Policy',
        v: 'Medicare and Medicaid rates, commercial payer negotiations and site-of-service rules can move tenant economics quickly. Model sensitivity, not a single rate case.',
      },
      {
        k: 'Tenant Credit Quality',
        v: 'Guarantees from health systems, operating companies and individual physicians carry different weight. Confirm who is liable and for how long.',
      },
      {
        k: 'Regulatory Compliance',
        v: 'Stark Law, Anti-Kickback Statute, licensure and certificate-of-need rules can constrain lease terms and ownership. Healthcare counsel should review structure.',
      },
      {
        k: 'Physician Retention & Rollover',
        v: 'Physician practices can relocate or retire, causing vacancy and re-tenanting cost. Review lease expirations, recruitment pipelines and succession.',
      },
      {
        k: 'Fit-Out & Equipment Capex',
        v: 'Clinical build-outs and medical equipment are expensive and specialized. Confirm who funds them, usable life and restoration obligations at lease end.',
      },
      {
        k: 'Demographic & Competitive Shift',
        v: 'New hospitals, ambulatory competitors and telehealth can change referral patterns. Underwrite the catchment and the provider’s market position.',
      },
    ],
  },
  {
    id: 'mandate',
    eyebrow: 'Engage Murivest',
    title: 'Healthcare real estate rewards patient capital and',
    titleEm: 'rigorous credit work.',
    variant: 'cta',
    ctaTitle: 'Evaluating a healthcare acquisition, disposition or sale-leaseback?',
    ctaEm: 'Begin with a confidential briefing.',
    ctaLabel: 'Discuss a Healthcare Mandate',
    ctaHref: '/usa/contact',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What healthcare property types does Murivest cover?',
    answer:
      'We advise on medical office buildings, ambulatory surgery and procedural facilities, diagnostic and imaging assets, specialty clinics and selective post-acute or behavioural health assets. Each mandate is scoped to the specialty and provider profile.',
  },
  {
    question: 'Why does tenant credit matter more in healthcare real estate?',
    answer:
      'Healthcare rents depend on provider revenue, which in turn depends on reimbursement, payer mix and clinical volumes. A lease from a health system, an operating company and individual physicians carries different risk, so we examine the guarantor and the reimbursement sensitivity before underwriting the real estate.',
  },
  {
    question: 'How do Stark Law and the Anti-Kickback Statute affect healthcare real estate?',
    answer:
      'Those rules can constrain lease terms, rent-setting and ownership arrangements between referral sources. We do not provide legal advice; we coordinate with healthcare counsel to ensure the structure and documentation are reviewed by specialists.',
  },
  {
    question: 'Does Murivest advise on sale-leasebacks for health systems?',
    answer:
      'Yes. We can advise on the structuring and coordination of provider sale-leasebacks, including buyer universes, lease terms and the trade-off between capital release and long-term occupancy cost.',
  },
  {
    question: 'How is medical office different from conventional office?',
    answer:
      'Medical office typically carries higher tenant fit-out, longer leases, stricter build-out standards and clinical infrastructure requirements. Occupancy is tied to provider referral patterns and demographics, which can make it more defensive than conventional office when the credit is sound.',
  },
  {
    question: 'Can healthcare property be acquired through a 1031 exchange?',
    answer:
      'Healthcare real property held for investment may qualify as like-kind replacement property, subject to the facts and structure. We coordinate with your qualified intermediary and tax counsel and do not provide tax advice.',
  },
  {
    question: 'Which markets do you follow for healthcare real estate?',
    answer:
      'We follow growth markets across Texas, Florida, the Carolinas, Georgia, Arizona and select gateway metros, with attention to health-system density, demographic growth and payer mix.',
  },
  {
    question: 'Does Murivest provide medical or clinical advice or guarantee returns?',
    answer:
      'No. Murivest is an advisory and sourcing firm, not a healthcare operator, clinical adviser or investment manager. We do not guarantee returns, occupancy or reimbursement outcomes.',
  },
];

const RELATED = [
  { label: 'All Property Sectors', href: '/usa/properties' },
  { label: 'Commercial Real Estate Services', href: '/usa/commercial-real-estate' },
  { label: 'Office Sector Brief', href: '/usa/properties/office' },
  { label: 'Life Sciences Sector Brief', href: '/usa/properties/life-sciences' },
  { label: '1031 Exchange Advisory', href: '/usa/1031-exchange' },
  { label: 'Request a Confidential Briefing', href: '/usa/contact' },
];

const NOTICE =
  'This page is general information and is not tax, legal, medical, reimbursement, investment or appraisal advice. Murivest provides mandate-based commercial real estate advisory and sourcing, working alongside the investor’s own advisers and licensed US professionals. All engagements are subject to written scope, KYC/AML verification and confidentiality. No return is guaranteed.';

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
      name: 'US Healthcare Real Estate Advisory',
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

export default function HealthcarePage() {
  return (
    <EditorialPage
      eyebrow="Healthcare · US Commercial Real Estate"
      title="Healthcare real estate underwritten on care,"
      titleEm="credit and reimbursement."
      description="Murivest advises institutions, family offices and private principals on US healthcare real estate — medical office, ambulatory surgery, diagnostic and specialty facilities. We test provider credit, reimbursement exposure and regulatory structure before you commit."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="Healthcare property is a credit decision before it is a real estate one."
      closingEm="Let us frame the diligence."
      closingDescription="Share the specialty, provider profile and capital programme you are considering. We will outline the diligence path and the questions that decide the outcome."
      primaryLabel="Discuss a Healthcare Mandate"
      primaryHref="/usa/contact"
      secondaryLabel="All Property Sectors"
      secondaryHref="/usa/properties"
      midCtaAfter={-1}
      jsonLd={jsonLd}
    />
  );
}
