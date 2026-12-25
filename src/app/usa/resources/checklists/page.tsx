import type { Metadata } from 'next';
import EditorialPage from '../../components/EditorialPage';
import type {
  EditorialFaq,
  EditorialSection,
  EditorialStat,
} from '../../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/resources/checklists';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'US Commercial Real Estate Due Diligence Checklists | Murivest';
const DESCRIPTION =
  'Three structured checklists for US commercial real estate: acquisition due diligence gates, disposition readiness and mandate onboarding with KYC/AML and source-of-funds controls — for institutions, family offices and principals.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'commercial real estate due diligence checklist',
    'real estate acquisition checklist',
    'disposition readiness checklist',
    'property due diligence USA',
    'KYC AML real estate',
    'source of funds real estate',
    'institutional real estate diligence',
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
const CRUMBS = [
  { name: 'Home', path: '/' },
  { name: 'United States', path: '/usa' },
  { name: 'Resources', path: '/usa/resources' },
  { name: 'Checklists', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: '03', label: 'Structured checklists' },
  { value: '08', label: 'Acquisition gates' },
  { value: '06', label: 'Disposition checks' },
  { value: '04', label: 'KYC/AML onboarding steps' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'principle',
    eyebrow: 'Checklists Are Governance',
    title: 'A gate without evidence',
    titleEm: 'is only an opinion.',
    variant: 'editorial',
    paragraphs: [
      'A checklist earns its keep when it records what must be true before capital moves, who is responsible for proving it, and what happens when the evidence is missing. Used that way, it is a governance instrument; used casually, it is a list of things everyone assumes someone else has checked.',
      'Murivest uses three working checklists across a mandate: acquisition due diligence, disposition readiness and mandate onboarding. Each is versioned for the specific transaction, with an owner and a due date against every open item.',
      'Nothing here replaces legal, tax, engineering, environmental or insurance advice. The checklists tell you which specialist evidence to commission and when; the specialists produce it and your committee decides.',
    ],
    atAGlance:
      'Three checklists structure a US real estate engagement: acquisition diligence gates, disposition readiness and mandate onboarding with KYC/AML and source-of-funds verification. Illustrative process tools, not legal or tax advice.',
    cards: [
      {
        title: 'Owner and date',
        desc: 'Every open item carries a named owner and a date. An item without both is not a plan.',
      },
      {
        title: 'Evidence, not assurance',
        desc: 'Record the document or report that proves the point, not a verbal confirmation from a counterparty.',
      },
      {
        title: 'Stop conditions',
        desc: 'Agree in advance which findings pause or terminate the transaction, and who can waive them.',
      },
    ],
  },
  {
    id: 'acquisition',
    eyebrow: 'Checklist 01',
    title: 'Acquisition due-diligence',
    titleEm: 'gates.',
    variant: 'table',
    intro:
      'Eight gates for an income-producing US asset, from initial screen to closing. Scope expands with asset type, leverage and tenancy; use this as the spine.',
    table: {
      caption: 'Exhibit A · Acquisition due-diligence gates',
      sideNote: 'Illustrative process · not advice',
      columns: ['Gate', 'Evidence required', 'Owner'],
      rows: [
        ['01 · Title & survey', 'Title commitment, survey, easements and encumbrances', 'Counsel / surveyor'],
        ['02 · Leases & rent roll', 'Certified rent roll, lease abstracts, estoppels', 'Asset manager / counsel'],
        ['03 · Operating history', 'Three years of statements, tax returns, capex ledger', 'Finance / accountant'],
        ['04 · Physical condition', 'Property condition assessment, capex schedule', 'Engineer'],
        ['05 · Environmental', 'Phase I (and Phase II where indicated)', 'Environmental consultant'],
        ['06 · Zoning & entitlements', 'Zoning report, permits, certificate of occupancy', 'Counsel / planner'],
        ['07 · Financing', 'Term sheet, appraisal, loan covenants, insurance', 'Lender / broker'],
        ['08 · Closing & funds', 'Settlement statement, KYC/AML pack, source of funds', 'Counsel / compliance'],
      ],
      note: 'Scope and sequencing vary by asset type, jurisdiction and lender. Specialist reports must be commissioned by the principal’s own advisers; Murivest coordinates but does not certify.',
    },
  },
  {
    id: 'disposition',
    eyebrow: 'Checklist 02',
    title: 'Disposition readiness:',
    titleEm: 'six checks before launch.',
    variant: 'kv',
    intro:
      'Buyers price uncertainty. A seller who arrives at diligence with a complete record typically protects value better than one who negotiates on price alone.',
    rows: [
      {
        k: 'Data room completeness',
        v: 'Upload the rent roll, leases, operating statements, capital expenditure history, contracts, permits and insurance certificates in a dated, indexed data room.',
      },
      {
        k: 'Normalised financials',
        v: 'Present trailing and budgeted NOI with clear adjustments for non-recurring items, reserves and management fees. Reconcile to the general ledger.',
      },
      {
        k: 'Lease and tenant health',
        v: 'Confirm lease terms, options, concessions and tenant covenant strength. Delinquencies and below-market rents should be disclosed, not discovered.',
      },
      {
        k: 'Capital and physical record',
        v: 'Document completed capex, deferred maintenance and any outstanding code or inspection items, with warranties and service contracts.',
      },
      {
        k: 'Title and entitlement',
        v: 'Obtain a current title commitment and confirm zoning, permitted use and any easements or encumbrances that could affect value.',
      },
      {
        k: 'Tax coordination',
        v: 'Where a 1031 exchange, foreign ownership or entity rollover is contemplated, engage counsel and any qualified intermediary before the sale is marketed.',
      },
    ],
  },
  {
    id: 'onboarding',
    eyebrow: 'Checklist 03',
    title: 'Mandate onboarding',
    titleEm: 'and KYC/AML.',
    variant: 'cards',
    intro:
      'No diligence material is released until onboarding is complete. The order is intentional: identity, authority, funds and scope before market access.',
    cards: [
      {
        tag: 'Step 01',
        title: 'Identity & ownership',
        desc: 'Verify the principal’s legal identity, registration documents, ownership chain and beneficial owners under applicable KYC/AML rules.',
      },
      {
        tag: 'Step 02',
        title: 'Source of funds',
        desc: 'Trace the origin of committed capital with bank statements, sale records or audited accounts as appropriate. Complex structures require counsel review.',
      },
      {
        tag: 'Step 03',
        title: 'Sanctions & reputational checks',
        desc: 'Screen principals, beneficial owners and key counterparties against applicable sanctions and watchlist requirements.',
      },
      {
        tag: 'Step 04',
        title: 'Authority & signatories',
        desc: 'Confirm who can bind the principal and obtain board, trustee or investment-committee authorisations where required.',
      },
      {
        tag: 'Step 05',
        title: 'Written scope & fees',
        desc: 'Record the brief, deliverables, exclusions, fee basis, confidentiality terms and responsibilities of each party in a signed mandate.',
      },
      {
        tag: 'Step 06',
        title: 'Data-access protocol',
        desc: 'Agree NDA-gated release of diligence material, reporting cadence and the named contacts on each side of the engagement.',
      },
    ],
  },
  {
    id: 'redflags',
    eyebrow: 'Red Flags',
    title: 'When the checklist',
    titleEm: 'should stop the clock.',
    variant: 'dark',
    intro:
      'Most transactions can absorb a difficult finding if it is priced. A few cannot be priced at all. We treat these as escalation triggers, not negotiation points.',
    paragraphs: [
      'A checklist is also a permission structure for advisers to escalate. Agreeing these triggers at the outset makes a pause or a withdrawal a governance decision rather than a surprise.',
    ],
    cards: [
      {
        title: 'Unexplained funds',
        desc: 'Capital that cannot be traced, or a structure designed to obscure beneficial ownership, ends the discussion. There is no commercial rationale that cures it.',
      },
      {
        title: 'Rent roll that will not reconcile',
        desc: 'Where leases, rent roll and bank receipts disagree and the broker cannot explain why, the income is not yet bankable.',
      },
      {
        title: 'Retrofit or title surprises',
        desc: 'Unpermitted work, unresolved encroachments or restrictions that block the business plan are diligence outcomes, not closing items to waive.',
      },
    ],
    quote:
      'The purpose of diligence is not to find a reason to say yes. It is to know exactly what we are saying yes to.',
  },
  {
    id: 'closing',
    eyebrow: 'Closing Sequence',
    title: 'From sign-off to',
    titleEm: 'funds flow.',
    variant: 'steps',
    intro:
      'The final four gates in a Murivest engagement. Each must close before the next proceeds, with the committee seeing the same evidence as the deal team.',
    steps: [
      {
        step: '01',
        title: 'Diligence sign-off',
        desc: 'Owners confirm every gate is closed or formally waived. Open items are priced, bonded or escrowed in the purchase agreement.',
      },
      {
        step: '02',
        title: 'Committee approval',
        desc: 'The principal or investment committee approves the final bid and business plan against the written brief and downside case.',
      },
      {
        step: '03',
        title: 'Closing mechanics',
        desc: 'Counsel confirms settlement statements, transfer documents, loan funding conditions and insurance binding ahead of funds flow.',
      },
      {
        step: '04',
        title: 'Post-closing file',
        desc: 'Executed documents, final sources and uses and reporting obligations are indexed and archived for the principal and its auditors.',
      },
    ],
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What is included in commercial real estate due diligence?',
    answer:
      'Typically title and survey, leases and rent roll, operating history, physical condition, environmental matters, zoning and entitlements, financing conditions, and closing or compliance requirements. Scope varies with asset type, tenancy and lender.',
  },
  {
    question: 'Who commissions the specialist reports?',
    answer:
      'The principal’s own advisers commission and rely on the reports — engineer, environmental consultant, counsel, appraiser and insurance adviser. Murivest coordinates the process and tracks findings but does not certify specialist work.',
  },
  {
    question: 'Why does KYC/AML come before any diligence?',
    answer:
      'We release confidential asset information only after identity, authority, beneficial ownership and source of funds are verified. This protects principals, sellers and counterparties, and is a condition of every mandate.',
  },
  {
    question: 'Is a checklist enough to satisfy a lender?',
    answer:
      'No. A lender will issue its own diligence and closing requirements, which frequently exceed our working checklist. The checklist is a governance spine; loan documents and counsel set the binding conditions.',
  },
  {
    question: 'How do you handle a red flag found during diligence?',
    answer:
      'The finding is escalated to the principal and its advisers with the supporting evidence. The transaction pauses while the issue is priced, cured, insured or accepted as a documented waiver. Some findings cannot be cured and end the process.',
  },
  {
    question: 'When should a seller begin disposition preparation?',
    answer:
      'Ideally six to twelve months before marketing, and before any 1031 or entity restructuring is triggered. A clean data room and normalised financials reduce buyer conditionality and protect pricing.',
  },
  {
    question: 'Does Murivest act as my lawyer or accountant in diligence?',
    answer:
      'No. Murivest provides mandate-based advisory and sourcing and coordinates the transaction. Legal, tax, accounting, engineering and environmental conclusions come from the principal’s licensed advisers.',
  },
  {
    question: 'Can these checklists be adapted for our mandate?',
    answer:
      'Yes. Under written scope we tailor the checklist, tracker and reporting cadence to the asset type, jurisdiction and committee requirements of the specific engagement.',
  },
];

const RELATED = [
  { label: 'Resources Library', href: '/usa/resources' },
  { label: 'Guides', href: '/usa/resources/guides' },
  { label: 'Glossary', href: '/usa/resources/glossary' },
  { label: 'Calculators', href: '/usa/resources/calculators' },
  { label: 'Acquisition Advisory', href: '/usa/advisory/acquisition' },
  { label: 'Disposition Advisory', href: '/usa/advisory/disposition' },
];

const SOURCES = [
  {
    label: 'FinCEN: Beneficial Ownership Information Reporting',
    href: 'https://www.fincen.gov/boi',
  },
  {
    label: 'IRS: Like-Kind Exchanges Under IRC Section 1031',
    href: 'https://www.irs.gov/businesses/small-businesses-self-employed/like-kind-exchanges-under-irc-section-1031',
  },
  {
    label: 'IRS: FIRPTA Withholding',
    href: 'https://www.irs.gov/individuals/international-taxpayers/firpta-withholding',
  },
];

const NOTICE =
  'These checklists are general process tools and are not legal, tax, accounting or investment advice, nor a substitute for your own advisers’ scope of work. Murivest provides mandate-based real estate advisory and sourcing under written scope, subject to KYC/AML verification and confidentiality. Requirements vary by asset, jurisdiction and lender; confirm all items with your licensed advisers.';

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
      publisher: { '@id': `${BASE}/#organization` },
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
  ],
};

/* ─── PAGE ────────────────────────────────────────────────────── */
export default function ChecklistsPage() {
  return (
    <EditorialPage
      eyebrow="Resources · Checklists"
      title="Diligence that earns"
      titleEm="its name."
      description="Three working checklists for US commercial real estate — acquisition due-diligence gates, disposition readiness and mandate onboarding with KYC/AML and source-of-funds controls — built from live mandate practice."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="Straight answers on scope, sequencing and the responsibilities of principal, adviser and Murivest."
      related={RELATED}
      sources={SOURCES}
      notice={NOTICE}
      reviewed="2026-11-21"
      closingTitle="A clean checklist"
      closingEm="is a cheaper transaction."
      closingDescription="Bring us the asset or the brief. We will set the diligence gates in writing, name the owners and coordinate your advisers through closing."
      primaryLabel="Request a Confidential Briefing"
      primaryHref="/usa/contact"
      secondaryLabel="Review the Calculators"
      secondaryHref="/usa/resources/calculators"
      jsonLd={jsonLd}
      midCtaTitle="Every open item should have"
      midCtaEm="an owner and a date."
      midCtaLabel="Scope a Mandate"
      midCtaHref="/usa/contact"
    />
  );
}
