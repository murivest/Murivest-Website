import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
} from '../../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/capital/debt';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Debt Financing & Structured Debt Sourcing | Murivest USA';
const DESCRIPTION =
  'Debt advisory and sourcing for US commercial real estate: senior, mezzanine, bridge, construction and agency debt placed through licensed lenders and mortgage professionals under written mandate — advisory-only, KYC/AML verified.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'commercial real estate debt financing',
    'senior debt sourcing',
    'mezzanine debt advisory',
    'bridge financing commercial real estate',
    'construction loan advisory',
    'agency debt Fannie Freddie multifamily',
    'debt placement advisory USA',
    'Murivest debt financing',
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
  { name: 'Debt Financing', path: PATH },
];

const STATS = [
  { value: 'Five Facilities', label: 'Senior · Mezz · Bridge · Construction · Agency' },
  { value: 'Advisory-Only', label: 'No balance sheet · no product to favour' },
  { value: 'Written Mandate', label: 'Scope, fees and reporting agreed first' },
  { value: 'KYC/AML Verified', label: 'Every principal and source qualified' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'mandate',
    eyebrow: 'The Debt Mandate',
    title: 'Debt is a tool with many forms.',
    titleEm: 'The asset decides which.',
    variant: 'editorial',
    paragraphs: [
      'Debt is not a single product. A stabilised apartment community, a transitional value-add asset and a ground-up development each require a different instrument, a different lender and a different covenant package. Murivest advises sponsors and owners on which facility fits the business plan, then coordinates a competitive, confidential process across licensed lenders and mortgage professionals.',
      'Our role is advisory and sourcing. We do not lend, carry a balance sheet or hold a proprietary book, so no recommendation is steered toward a product we must place. Every mandate begins with the underwriting: cash flow, downside case, hold period and exit assumptions are tested before leverage is sized.',
      'Regulated debt placement and mortgage origination are performed by appropriately licensed lenders, mortgage professionals or broker-dealers alongside Murivest. We define the scope, prepare the institutional materials and manage the process from first indication to closing coordination.',
    ],
    atAGlance:
      'A debt mandate typically delivers a financing memorandum, a lender universe matched to the asset, a managed competitive process, term-sheet comparison across pricing and covenants, and negotiation support through closing. All engagements are fee-based, subject to written scope, KYC/AML verification and confidentiality.',
  },
  {
    id: 'facilities',
    eyebrow: 'Debt Facilities',
    title: 'Five facilities across',
    titleEm: 'the capital life cycle.',
    intro:
      'We source and advise across the principal debt instruments used in US commercial real estate, matching each to the phase of the asset and the objectives of the sponsor.',
    variant: 'cards',
    cards: [
      {
        tag: 'First Lien',
        title: 'Senior Debt',
        desc: 'First-mortgage financing from banks, life companies, debt funds and agency lenders, sized to stabilised cash flow, coverage tests and the sponsor’s hold period.',
      },
      {
        tag: 'Agency',
        title: 'Agency Debt',
        desc: 'Fannie Mae, Freddie Mac and HUD executions for stabilised multifamily — long-term, non-recourse and competitive where the asset and sponsorship qualify.',
      },
      {
        tag: 'Subordinate',
        title: 'Mezzanine Debt',
        desc: 'Subordinate financing secured by the ownership interest, raising leverage behind senior debt without diluting common equity control, subject to intercreditor terms.',
      },
      {
        tag: 'Transitional',
        title: 'Bridge Financing',
        desc: 'Short-term facilities for acquisitions, lease-up and repositioning where the business plan, not current income, drives the underwriting and the exit.',
      },
      {
        tag: 'Ground-Up',
        title: 'Construction Debt',
        desc: 'Construction and construction-to-permanent facilities with draw schedules, completion guaranties and budget controls calibrated to the development timeline.',
      },
      {
        tag: 'Structured',
        title: 'Structured Capital',
        desc: 'Stretch senior, unitranche and hybrid structures where a conventional lender’s appetite does not fit the leverage target or the asset’s income profile.',
      },
    ],
  },
  {
    id: 'instrument-fit',
    eyebrow: 'Instrument Fit',
    title: 'Match the facility',
    titleEm: 'to the phase.',
    intro:
      'The right question is not which lender will lend the most, but which instrument leaves the business plan intact through the hold period.',
    variant: 'table',
    table: {
      caption: 'Exhibit A · Indicative Facility Comparison',
      sideNote: 'Illustrative framework · not advice',
      columns: ['Facility', 'Typical use', 'Tenor', 'Underwriting focus', 'Relative cost'],
      rows: [
        ['Senior debt', 'Stabilised assets with predictable income', '5–10 years', 'DSCR, LTV, debt yield', 'Lowest'],
        ['Agency debt', 'Stabilised multifamily, non-recourse', '7–30 years', 'Coverage, occupancy, sponsorship', 'Low'],
        ['Bridge financing', 'Value-add, lease-up, repositioning', '1–3 years', 'Business plan, exit, interest reserve', 'Moderate'],
        ['Construction debt', 'Ground-up development', '2–4 years', 'Budget, guaranties, presales or preleasing', 'Moderate to high'],
        ['Mezzanine debt', 'Leverage above senior, gap capital', '2–5 years', 'LTV, intercreditor, cash management', 'Highest'],
      ],
      note: 'Indicative ranges and ordering only. Actual terms depend on the asset, sponsorship, market conditions and lender credit approval. This is not an offer, commitment or investment advice.',
    },
  },
  {
    id: 'placement-discipline',
    eyebrow: 'Placement Discipline',
    title: 'A competitive process',
    titleEm: 'protects the terms.',
    variant: 'kv',
    rows: [
      {
        k: 'Underwriting package',
        v: 'A financing memorandum, cash-flow model and asset narrative prepared to institutional standards so lenders can credit-assess efficiently.',
      },
      {
        k: 'Lender universe',
        v: 'A shortlist matched to the asset profile, loan size, geography and risk appetite — not a generic distribution list.',
      },
      {
        k: 'Term-sheet comparison',
        v: 'Offers compared on rate, fees, proceeds, covenants, prepayment, recourse, reserves and flexibility, not headline pricing alone.',
      },
      {
        k: 'Negotiation & closing',
        v: 'Support through lender Q&A, diligence, documentation and closing coordination, with the sponsor’s counsel and advisers.',
      },
      {
        k: 'Role clarity',
        v: 'Murivest’s advisory role and any licensed lender’s, mortgage professional’s or broker-dealer’s role are documented in writing.',
      },
      {
        k: 'No outcome guarantees',
        v: 'We do not guarantee a loan, a rate, a proceeds level or a closing date. We commit to a disciplined process and candid advice.',
      },
    ],
  },
  {
    id: 'boundaries',
    eyebrow: 'Boundaries & Compliance',
    title: 'What a debt mandate',
    titleEm: 'does and does not do.',
    variant: 'dark',
    paragraphs: [
      'We advise on structure and coordinate the process; we do not lend, fund or approve credit. Credit decisions rest entirely with licensed lenders and their committees, and terms can change with rates, asset performance and market conditions.',
      'Nor do we advise on the tax treatment of debt, entity structuring, recourse or forgiveness. Those questions belong with the sponsor’s own tax and legal advisers, working alongside the lender’s documentation.',
    ],
    cards: [
      {
        title: 'Advisory-Only',
        desc: 'No balance sheet, no lending, no proprietary product. The recommendation follows the asset and the business plan.',
      },
      {
        title: 'Licensed Execution',
        desc: 'Origination, placement and any securities activity are performed by appropriately licensed US professionals.',
      },
      {
        title: 'No Return Guarantees',
        desc: 'No loan commitment, rate, leverage or outcome is promised. Credit approval and closing are the lender’s decision.',
      },
    ],
    quote:
      'The cheapest loan is rarely the one that survives the downside case. Structure for the plan, not the headline.',
  },
  {
    id: '',
    eyebrow: 'Engage Murivest',
    title: 'Place your debt on the right terms.',
    variant: 'cta',
    ctaTitle: 'Structure the debt before',
    ctaEm: 'the lender prices it.',
    ctaLabel: 'Discuss Debt Financing',
    ctaHref: '/usa/contact',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What debt facilities does Murivest advise on?',
    answer:
      'Senior debt, agency debt, mezzanine debt, bridge financing, construction debt and structured capital such as stretch senior or unitranche. The facility is matched to the asset’s phase, cash flow, business plan and the sponsor’s leverage target.',
  },
  {
    question: 'Does Murivest lend its own capital?',
    answer:
      'No. Murivest does not lend, invest or carry proprietary positions. It advises on structure and coordinates with licensed lenders, mortgage professionals or broker-dealers, which keeps the advice independent of any product.',
  },
  {
    question: 'Is Murivest a mortgage broker or lender?',
    answer:
      'No. Murivest is not a lender, mortgage broker or licensed US real estate broker. Where placement or origination is required, appropriately licensed professionals perform the regulated function alongside Murivest and are identified in the written scope.',
  },
  {
    question: 'Which lenders do you approach for agency debt?',
    answer:
      'For stabilised multifamily, agency executions are typically arranged through licensed lender correspondents or mortgage professionals working with Fannie Mae, Freddie Mac or HUD programmes. Eligibility depends on the asset, occupancy, sponsorship and loan size.',
  },
  {
    question: 'What is the difference between bridge and construction debt?',
    answer:
      'Bridge financing is usually short-term debt for an existing asset undergoing lease-up, renovation or repositioning, repaid from stabilisation or sale. Construction debt funds ground-up development through controlled draws and is underwritten on budget, timeline, guaranties and completion risk.',
  },
  {
    question: 'How does the debt placement process work?',
    answer:
      'We prepare the financing memorandum and model, shortlist matched lenders, run a confidential competitive process, compare term sheets across pricing and covenants, and support negotiation and closing coordination with the sponsor’s counsel.',
  },
  {
    question: 'How is a debt mandate priced?',
    answer:
      'Fees are agreed in writing before work begins, typically a fixed fee, retainer or success-based basis depending on scope and complexity. Any placement fee payable to licensed professionals is disclosed and documented separately.',
  },
  {
    question: 'What information is needed to begin?',
    answer:
      'Typically the asset summary, rent roll, operating statements, capital plan, loan or entity documents, financing requirement and exit assumptions. KYC/AML verification is completed on all principals before engagement, and confidentiality is governed by written agreement.',
  },
];

const RELATED = [
  { label: 'All Capital Services', href: '/usa/capital' },
  { label: 'Equity Financing', href: '/usa/capital/equity' },
  { label: 'Recapitalization', href: '/usa/capital/recapitalization' },
  { label: 'Capital Advisory', href: '/usa/capital/capital-advisory' },
  { label: 'Capital Introduction', href: '/usa/capital/capital-introduction' },
];

const NOTICE =
  'This page is general information and is not tax, legal, accounting or investment advice. Murivest provides mandate-based commercial real estate advisory and sourcing, working alongside the investor’s own advisers and licensed US professionals. Murivest is not a lender, mortgage broker, securities broker-dealer or licensed US real estate broker, and does not lend or invest its own capital. Indicative terms and tables are illustrative only; no loan, rate, proceeds or outcome is guaranteed. All engagements are subject to written scope, KYC/AML verification and confidentiality.';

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

export default function DebtPage() {
  return (
    <EditorialPage
      eyebrow="Capital · Debt Financing"
      title="Debt on the terms"
      titleEm="the asset deserves."
      description="Murivest advises on and sources senior, mezzanine, bridge, construction and agency debt for US commercial real estate — a confidential, competitive process matched to the asset, the business plan and the sponsor’s return profile, coordinated with licensed lenders and mortgage professionals."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="Direct answers on facilities, process, licensing and what a debt mandate does and does not cover."
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="Place your debt"
      closingEm="on the right terms."
      closingDescription="Tell us the asset, the business plan and the financing requirement. We will set out the facility fit, the lender universe and a written scope before any work begins."
      primaryLabel="Discuss Debt Financing"
      primaryHref="/usa/contact"
      secondaryLabel="Explore Equity Financing"
      secondaryHref="/usa/capital/equity"
      jsonLd={jsonLd}
      midCtaAfter={-1}
    />
  );
}
