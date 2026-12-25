import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
} from '../../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/capital/recapitalization';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Recapitalization Advisory & Structured Capital | Murivest USA';
const DESCRIPTION =
  'Recapitalization advisory for US commercial real estate owners: refinancing, preferred equity, structured capital and partial sales to manage maturities, release equity and fund the next phase — mandate-based and conflict-free.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'real estate recapitalization',
    'commercial real estate refinancing advisory',
    'preferred equity recapitalization',
    'structured capital real estate',
    'partial sale real estate',
    'capital stack restructuring',
    'maturity management commercial real estate',
    'Murivest recapitalization',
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
const CRUMBS = [
  { name: 'Home', path: '/' },
  { name: 'United States', path: '/usa' },
  { name: 'Capital', path: '/usa/capital' },
  { name: 'Recapitalization', path: PATH },
];

const STATS = [
  { value: 'Four Routes', label: 'Refinancing · Preferred · Structured · Partial sale' },
  { value: 'Advisory-Only', label: 'No balance sheet · no product to favour' },
  { value: 'Written Mandate', label: 'Scope, fees and reporting agreed first' },
  { value: 'KYC/AML Verified', label: 'Every principal and source qualified' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'mandate',
    eyebrow: 'The Recapitalization Mandate',
    title: 'Recapitalization is a tool,',
    titleEm: 'not a last resort.',
    variant: 'editorial',
    paragraphs: [
      'A recapitalization resets the ownership and capital structure of an asset without necessarily selling it. It may be used to repay or extend a maturing loan, release equity to the owner, fund the next phase of a business plan, buy out a partner or bring in a new investor ahead of a future exit. The most effective recaps are proactive — undertaken while the asset is stable enough to command good terms.',
      'Murivest advises owners and sponsors on whether a recapitalization is the right route, which structure fits the situation and how to execute it. We map the existing capital stack and constraints, test the realistic options — refinancing, preferred equity, structured capital, a partial sale or a full disposition — and then source the capital through licensed professionals where required.',
      'Our role is advisory and sourcing. We do not lend, invest or carry proprietary positions, so the recommendation is driven by the asset and the owner’s objectives, not by a product we need to place.',
    ],
    atAGlance:
      'A recapitalization mandate typically delivers a structure and constraint diagnosis, a written options paper comparing routes on a risk-adjusted basis, a sources-and-uses and return analysis, a managed process with matched capital providers, and coordination of diligence and closing. All engagements are fee-based, subject to written scope, KYC/AML verification and confidentiality.',
  },
  {
    id: 'when',
    eyebrow: 'When It Applies',
    title: 'Four situations that call',
    titleEm: 'for a recapitalization.',
    intro:
      'A recapitalization can be defensive or opportunistic. In either case the objective is to put the capital structure back in service of the business plan.',
    variant: 'cards',
    cards: [
      {
        tag: 'Maturity',
        title: 'Refinancing & Maturity',
        desc: 'Addressing a loan maturity, covenant pressure or an expensive existing facility through a new senior loan, an extension, or a blended debt and equity solution.',
      },
      {
        tag: 'Liquidity',
        title: 'Equity Release & Partial Sale',
        desc: 'Returning capital to an owner while retaining control and upside — through a partial sale of the asset or ownership interest, or a new preferred or JV partner.',
      },
      {
        tag: 'Growth',
        title: 'Funding the Business Plan',
        desc: 'Injecting preferred equity or structured capital to fund lease-up, renovation, re-tenanting or development where existing debt cannot support the execution.',
      },
      {
        tag: 'Ownership',
        title: 'Partner & Entity Realignment',
        desc: 'Resolving a deadlock, buyout or succession event through a structured recapitalization that aligns ownership and capital with the path forward.',
      },
      {
        tag: 'Subordinate',
        title: 'Preferred Equity',
        desc: 'Preferred capital that sits behind debt and ahead of common equity, bridging a gap while preserving sponsor control and existing upside.',
      },
      {
        tag: 'Hybrid',
        title: 'Structured Capital',
        desc: 'Mezzanine, stretch senior, unitranche and hybrid structures tailored to the asset’s cash flow and the owner’s leverage and flexibility needs.',
      },
    ],
  },
  {
    id: 'compare',
    eyebrow: 'Route Comparison',
    title: 'Four routes.',
    titleEm: 'One decision framework.',
    intro:
      'Each route solves a different problem at a different cost. We compare them on proceeds, control, cost and speed before recommending a path.',
    variant: 'table',
    table: {
      caption: 'Exhibit A · Indicative Recapitalization Routes',
      sideNote: 'Illustrative framework · not advice',
      columns: ['Route', 'Primary objective', 'Effect on control', 'Cost', 'Speed to close'],
      rows: [
        ['Refinancing', 'Extend or replace existing debt', 'Retained in full', 'Lowest', 'Moderate'],
        ['Preferred equity', 'Bridge a gap, preserve upside', 'Retained, protective covenants', 'Moderate', 'Moderate'],
        ['Structured capital', 'Raise leverage or flexibility', 'Shared, intercreditor terms', 'Moderate to high', 'Moderate'],
        ['Partial sale', 'Release equity, retain upside', 'Shared with new partner', 'Equity dilution', 'Longer'],
        ['Full disposition', 'Exit the asset entirely', 'Relinquished', 'Transaction costs', 'Longer'],
      ],
      note: 'Indicative only. The right route depends on the asset, existing debt documents, partnership agreements, tax position and market conditions. Model after-tax outcomes with your own tax and legal advisers; this is not tax, legal or investment advice.',
    },
  },
  {
    id: 'process',
    eyebrow: 'How We Execute',
    title: 'Restructure before',
    titleEm: 'the clock forces terms.',
    variant: 'kv',
    rows: [
      {
        k: 'Diagnose the stack',
        v: 'Review loan documents, partnership agreements, covenants, cash flow and capital needs to identify the real constraint and the time available.',
      },
      {
        k: 'Model the options',
        v: 'Compare refinancing, preferred equity, structured capital, partial sale and disposition on proceeds, cost, dilution and control.',
      },
      {
        k: 'Prepare the materials',
        v: 'A concise financing or recapitalization memorandum, sources and uses, and return analysis prepared to institutional standards.',
      },
      {
        k: 'Run a controlled process',
        v: 'Approach matched lenders, preferred investors and equity partners under NDA, managing competing proposals on terms rather than headline price.',
      },
      {
        k: 'Negotiate & coordinate',
        v: 'Support term-sheet negotiation, diligence, documentation and closing coordination with the owner’s counsel and tax advisers.',
      },
      {
        k: 'No outcome guarantees',
        v: 'We do not guarantee approval, pricing, timing or that a recapitalization will be available on the terms sought. We commit to candid advice and disciplined process.',
      },
    ],
  },
  {
    id: 'boundaries',
    eyebrow: 'Boundaries & Compliance',
    title: 'What a recapitalization mandate',
    titleEm: 'does and does not do.',
    variant: 'dark',
    paragraphs: [
      'A recapitalization is a negotiation, often under time pressure. We advise on structure and coordinate the process, but credit approval, investment committee approval and legal enforceability rest with licensed lenders, investors and counsel. Terms can move with rates, asset performance and market conditions.',
      'We do not provide tax, legal, accounting or securities advice. Partnership buyouts, debt forgiveness, entity restructuring, 1031 exchange qualification and the tax consequences of a partial sale should be assessed with the owner’s own advisers before any commitment.',
    ],
    cards: [
      {
        title: 'Advisory-Only',
        desc: 'No balance sheet, no lending and no proprietary product. Every route is assessed on its merits for the asset.',
      },
      {
        title: 'Licensed Execution',
        desc: 'Loan origination and any securities activity are performed by appropriately licensed US professionals alongside Murivest.',
      },
      {
        title: 'No Return Guarantees',
        desc: 'No proceeds, rate, valuation, distribution or closing outcome is promised. Approvals sit with lenders and investors.',
      },
    ],
    quote:
      'The time to restructure a capital stack is while you still have the leverage to negotiate.',
  },
  {
    id: '',
    eyebrow: 'Engage Murivest',
    title: 'Reset the capital structure with counsel.',
    variant: 'cta',
    ctaTitle: 'A maturity is a deadline.',
    ctaEm: 'A recapitalization is a choice.',
    ctaLabel: 'Discuss a Recapitalization',
    ctaHref: '/usa/contact',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What is a recapitalization in commercial real estate?',
    answer:
      'A recapitalization restructures the ownership and capital stack of an asset — through refinancing, preferred equity, structured capital, a partial sale or new equity — to address a maturity, release equity, fund a business plan or realign partners, without necessarily selling the asset outright.',
  },
  {
    question: 'When should an owner consider a recapitalization?',
    answer:
      'When a loan is approaching maturity, when an owner wants liquidity without a full sale, when the business plan needs fresh capital that existing debt cannot support, or when partnership or succession events require a reset. Earlier is generally better than after a covenant breach.',
  },
  {
    question: 'What is a partial sale?',
    answer:
      'A partial sale involves selling less than the whole asset — for example a portion of the ownership interest, a joint-venture stake or a condominium or unit-level interest — to release capital while retaining some control or upside. Tax and securities consequences should be assessed with your own advisers.',
  },
  {
    question: 'How does preferred equity work in a recapitalization?',
    answer:
      'Preferred equity invests behind senior or mezzanine debt and ahead of common equity, typically for a preferred return and protective covenants. It can bridge a capital gap, reduce the need for a sale and preserve the sponsor’s common equity upside.',
  },
  {
    question: 'What is structured capital?',
    answer:
      'Structured capital covers hybrid and subordinate instruments — mezzanine debt, stretch senior, unitranche and similar facilities — that sit between conventional senior debt and common equity, tailored to the asset’s cash flow, leverage target and flexibility needs.',
  },
  {
    question: 'Does Murivest lend or invest in the recapitalization?',
    answer:
      'No. Murivest does not lend, invest or carry proprietary positions. It advises on the route and structure, then coordinates with licensed lenders, mortgage professionals, broker-dealers and capital providers as appropriate.',
  },
  {
    question: 'How quickly can a recapitalization be executed?',
    answer:
      'Timelines depend on the route, the asset and the existing documentation. A refinancing or preferred equity investment can take weeks to a few months; a partial sale or partner buyout can take longer. We set out an indicative timetable in the written scope.',
  },
  {
    question: 'What information is needed to begin?',
    answer:
      'Typically the existing loan and partnership documents, rent roll, operating statements, capital plan, ownership structure, current debt balance and maturity, and the owner’s objectives. KYC/AML verification is completed on all principals before engagement, and confidentiality is governed by written agreement.',
  },
];

const RELATED = [
  { label: 'All Capital Services', href: '/usa/capital' },
  { label: 'Equity Financing', href: '/usa/capital/equity' },
  { label: 'Debt Financing', href: '/usa/capital/debt' },
  { label: 'Capital Advisory', href: '/usa/capital/capital-advisory' },
  { label: 'Capital Introduction', href: '/usa/capital/capital-introduction' },
];

const NOTICE =
  'This page is general information and is not tax, legal, accounting or investment advice, and nothing on it is an offer or solicitation of any security or loan. Murivest provides mandate-based commercial real estate advisory and sourcing, working alongside the owner’s own advisers and licensed US professionals. Murivest is not a lender, mortgage broker, securities broker-dealer or licensed US real estate broker, and does not lend or invest its own capital. Indicative routes and tables are illustrative only; no proceeds, rate, valuation or outcome is guaranteed. All engagements are subject to written scope, KYC/AML verification and confidentiality.';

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
      isPartOf: { '@id': `${BASE}/#website` },
      breadcrumb: { '@id': `${URL}#breadcrumb` },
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

export default function RecapitalizationPage() {
  return (
    <EditorialPage
      eyebrow="Capital · Recapitalization"
      title="Reset the capital stack"
      titleEm="around the path forward."
      description="Murivest advises owners and sponsors on recapitalizing US commercial real estate — refinancing, preferred equity, structured capital and partial sales that manage maturities, release equity and fund the next phase of an asset, on independent advice and a written mandate."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="Direct answers on recapitalization routes, timing, structured capital and what a recapitalization mandate does and does not cover."
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="Reset your capital structure"
      closingEm="with counsel."
      closingDescription="Tell us the asset, the existing debt and the outcome you need. We will map the realistic routes and a written scope before any approach is made."
      primaryLabel="Discuss a Recapitalization"
      primaryHref="/usa/contact"
      secondaryLabel="Explore Capital Advisory"
      secondaryHref="/usa/capital/capital-advisory"
      jsonLd={jsonLd}
      midCtaAfter={-1}
    />
  );
}
