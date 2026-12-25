import type { Metadata } from 'next';
import EditorialPage from '../components/EditorialPage';
import type {
  EditorialFaq,
  EditorialSection,
  EditorialStat,
} from '../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/resources';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'US Commercial Real Estate Resources: Guides, Glossary, Calculators & Checklists | Murivest';
const DESCRIPTION =
  'Murivest principal intelligence for US commercial real estate: underwriting guides, a working glossary, core transaction formulas and due-diligence checklists for institutional investors, family offices and private principals.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'US commercial real estate resources',
    'CRE guides',
    'commercial real estate glossary',
    'CRE calculators',
    'due diligence checklist commercial real estate',
    'institutional real estate advisory',
    'family office real estate USA',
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
  { name: 'Resources', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: '04', label: 'Reference collections' },
  { value: '24', label: 'Defined terms' },
  { value: '12', label: 'Core formulas' },
  { value: '03', label: 'Diligence checklists' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'purpose',
    eyebrow: 'What This Library Is',
    title: 'Principal intelligence,',
    titleEm: 'written for decision-makers.',
    variant: 'editorial',
    paragraphs: [
      'Murivest advises institutions, family offices and private principals on US commercial real estate under written mandate. This library distils the working material behind that practice — the definitions, formulas, diligence gates and reading we use when a principal asks a serious question.',
      'It is deliberately practical. Each collection is built to be taken into a committee meeting, an investment memo or a diligence call, not merely read once. The language is institutional British English; the frame is the underwriting discipline we apply to every mandate.',
      'Nothing here is a recommendation, an offer or a substitute for advice from your own licensed US counsel, tax adviser and compliance team. It is general information, published to raise the quality of the conversation before a mandate begins.',
    ],
    atAGlance:
      'Four collections — guides, glossary, calculators and checklists — cover the arc of a US real estate engagement from first thesis to closing conditions. Every page is reviewed on a fixed cycle and reads as guidance, not as tax, legal or investment advice.',
    cards: [
      {
        title: 'Evidence over assertion',
        desc: 'Every formula, definition and checklist is anchored to market convention or primary source material, with assumptions made visible.',
      },
      {
        title: 'Advisory-only posture',
        desc: 'We publish education and process. We do not publish return promises, tax opinions or legal conclusions.',
      },
      {
        title: 'Written scope',
        desc: 'Our engagements begin with a documented brief, KYC/AML verification and defined deliverables.',
      },
    ],
  },
  {
    id: 'collections',
    eyebrow: 'The Four Collections',
    title: 'One reference shelf,',
    titleEm: 'four working disciplines.',
    variant: 'cards',
    intro:
      'Each collection answers a different question a principal or adviser asks before committing capital. Most mandates use at least three of the four.',
    cards: [
      {
        tag: 'Guides',
        title: 'US Commercial Real Estate Guides',
        desc: 'Structured primers on acquisition underwriting, disposition readiness, 1031 replacement, capital stacks, cross-border entry and value-add execution.',
      },
      {
        tag: 'Glossary',
        title: 'Working Glossary',
        desc: 'Twenty-four defined terms spanning income metrics, transaction mechanics, 1031 vocabulary and the cross-border concepts that shape inbound structuring.',
      },
      {
        tag: 'Calculators',
        title: 'Formulas & Worked Exhibits',
        desc: 'Twelve core formulas — NOI, cap rate, cash-on-cash, DSCR, debt yield, IRR, NPV, equity multiple and more — with conventions and an illustrative exhibit.',
      },
      {
        tag: 'Checklists',
        title: 'Due-Diligence Checklists',
        desc: 'Three structured checklists covering acquisition diligence, disposition readiness and mandate onboarding, including KYC/AML and source-of-funds gates.',
      },
      {
        tag: 'Insights',
        title: 'Murivest Insights',
        desc: 'Articles, analysis and commentary applying the same frameworks to live market conditions, pricing and capital flows.',
      },
      {
        tag: 'Research',
        title: 'Murivest Research',
        desc: 'Sector and market studies for allocators forming a view on US multifamily, industrial, office and specialty real estate.',
      },
    ],
  },
  {
    id: 'fit',
    eyebrow: 'Where Each Resource Fits',
    title: 'A resource for every',
    titleEm: 'stage of the mandate.',
    variant: 'table',
    intro:
      'The table maps each collection to the point in an engagement where it does the most work. It is a reading order, not a process requirement.',
    table: {
      caption: 'Exhibit A · Resource-to-mandate map',
      sideNote: 'Illustrative navigation aid',
      columns: ['Resource', 'Stage', 'Primary use'],
      rows: [
        ['Guides', 'Thesis formation', 'Frame the strategy and the questions to settle'],
        ['Glossary', 'Underwriting', 'Align terms across principals and advisers'],
        ['Calculators', 'Screening', 'Test pricing, leverage and coverage'],
        ['Checklists', 'Diligence', 'Govern the evidence and approval gates'],
        ['Insights', 'Market timing', 'Challenge assumptions against current conditions'],
      ],
      note: 'Resource titles are general information only. None constitutes advice on a specific asset, tax position or jurisdiction.',
    },
  },
  {
    id: 'standards',
    eyebrow: 'Reading Standards',
    title: 'How we write,',
    titleEm: 'and what we leave out.',
    variant: 'kv',
    intro:
      'Institutional readers should know the limits of a page before they rely on it. These are the conventions that govern every collection.',
    rows: [
      {
        k: 'Evidence',
        v: 'Figures are illustrative unless a primary source is cited. Assumptions are stated so that a reader can replace them with their own.',
      },
      {
        k: 'Language',
        v: 'We write in British English and define technical terms on first use. Ambiguity is treated as a risk, not a style.',
      },
      {
        k: 'Independence',
        v: 'No resource is sponsored by a product issuer, lender or broker. Where a structure is sold by licensed professionals, we say so.',
      },
      {
        k: 'Review cycle',
        v: 'Every page carries a last-reviewed date. Material is revisited when law, market convention or our own practice changes.',
      },
      {
        k: 'Limits',
        v: 'We are not tax counsel, legal counsel, a qualified intermediary or a licensed US broker-dealer. We coordinate with those who are.',
      },
    ],
  },
  {
    id: 'posture',
    eyebrow: 'Advisory Posture',
    title: 'Knowledge does not replace',
    titleEm: 'a mandate.',
    variant: 'dark',
    intro:
      'A well-read principal is easier to advise, but reading is not the engagement. Murivest works only under written mandate, with scope, fees and responsibilities agreed in advance.',
    paragraphs: [
      'Our role is to bring sourcing discipline, underwriting judgement and execution coordination to a defined brief. The principal retains decision rights at every gate, and their own advisers remain responsible for tax, legal and regulatory conclusions.',
    ],
    cards: [
      {
        title: 'Mandate-based',
        desc: 'Engagements are scoped in writing. We do not operate as a listing portal or a generic introduction service.',
      },
      {
        title: 'KYC/AML verified',
        desc: 'Every counterparty and principal completes identity, ownership and source-of-funds verification before diligence proceeds.',
      },
      {
        title: 'Adviser-coordinated',
        desc: 'We work alongside counsel, tax advisers, lenders and licensed brokers, with responsibilities recorded in the mandate.',
      },
    ],
    quote:
      'The purpose of a reference library is not to make the decision for the principal. It is to make the decision defensible.',
  },
  {
    id: 'next',
    eyebrow: 'From Reading to Mandate',
    title: 'Four steps to a',
    titleEm: 'governed engagement.',
    variant: 'steps',
    intro:
      'When a principal is ready to move from general reading to a specific requirement, the path is deliberately short and documented.',
    steps: [
      {
        step: '01',
        title: 'Confidential briefing',
        desc: 'We establish the objective, the capital profile and the constraints — before any market or asset discussion.',
      },
      {
        step: '02',
        title: 'Scope & verification',
        desc: 'A written scope, fee basis and KYC/AML pack are agreed. Diligence material remains NDA-gated.',
      },
      {
        step: '03',
        title: 'Defined brief',
        desc: 'Markets, sectors, leverage, hold period and reporting expectations are recorded in an acquisition or disposition brief.',
      },
      {
        step: '04',
        title: 'Execution & reporting',
        desc: 'Sourcing, screening, offer governance and closing coordination proceed against the brief and its decision gates.',
      },
    ],
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'Who is the Murivest resources library written for?',
    answer:
      'Institutional investors, family offices, private principals and their advisers evaluating US commercial real estate. The material assumes some familiarity with real estate finance but defines terms on first use.',
  },
  {
    question: 'Is the material free to use?',
    answer:
      'Yes. The collections are published as general information for principals and their advisers. You are welcome to reference them internally with attribution to Murivest. They may not be resold or presented as your own advice.',
  },
  {
    question: 'Does using the library create an advisory relationship?',
    answer:
      'No. An advisory relationship exists only where Murivest and the principal have signed a written mandate following KYC/AML verification. Reading or circulating these pages does not create a mandate or a duty of advice.',
  },
  {
    question: 'Is any of this tax, legal or investment advice?',
    answer:
      'No. The library is general information. Tax, legal, accounting and regulatory conclusions must come from the principal’s own licensed US and home-country advisers. We coordinate with those advisers but do not replace them.',
  },
  {
    question: 'How often are the pages reviewed?',
    answer:
      'Every page carries a last-reviewed date and is revisited when law, market convention or our practice changes. The date is shown in the footer block and in the page metadata.',
  },
  {
    question: 'Can Murivest provide a template or calculator for our committee?',
    answer:
      'Under a written mandate we can share underwriting formats and diligence trackers tailored to a specific brief. Generic material on this site stays at the level of education and process.',
  },
  {
    question: 'Do you publish return forecasts or performance promises?',
    answer:
      'No. Murivest does not guarantee returns or publish projections as promises. Any modelling we do for a mandate is scenario-based, assumption-led and clearly labelled as illustrative.',
  },
  {
    question: 'How do I move from research to a conversation?',
    answer:
      'Request a confidential briefing through the contact page. We will discuss your objective, the capital profile and whether a mandate is an appropriate next step.',
  },
];

const RELATED = [
  { label: 'Guides', href: '/usa/resources/guides' },
  { label: 'Glossary', href: '/usa/resources/glossary' },
  { label: 'Calculators', href: '/usa/resources/calculators' },
  { label: 'Checklists', href: '/usa/resources/checklists' },
  { label: 'Murivest Insights', href: '/usa/insights' },
  { label: 'Murivest Research', href: '/usa/research' },
];

const SOURCES = [
  {
    label: 'IRS: Like-Kind Exchanges Under IRC Section 1031',
    href: 'https://www.irs.gov/businesses/small-businesses-self-employed/like-kind-exchanges-under-irc-section-1031',
  },
  {
    label: 'SEC: Investor Bulletin on Real Estate Investment Trusts',
    href: 'https://www.sec.gov/oiea/investor-alerts-and-bulletins/ib_reits',
  },
  {
    label: 'Federal Reserve: Beige Book',
    href: 'https://www.federalreserve.gov/monetarypolicy/beigebook/default.htm',
  },
];

const NOTICE =
  'This library is general information and is not tax, legal, accounting or investment advice. Murivest provides mandate-based commercial real estate advisory and sourcing under written scope, subject to KYC/AML verification and confidentiality. Illustrative figures are not projections or guarantees. Consult your own licensed US and home-country advisers before acting on any material.';

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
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
export default function ResourcesPage() {
  return (
    <EditorialPage
      eyebrow="Principal Intelligence"
      title="The reference shelf for"
      titleEm="disciplined US allocation."
      description="Guides, a working glossary, core formulas and diligence checklists drawn from Murivest’s mandate practice — written for institutions, family offices and private principals who want their decisions to be defensible."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="Straight answers on what this library is, how to use it and where its limits lie."
      related={RELATED}
      sources={SOURCES}
      notice={NOTICE}
      reviewed="2026-11-21"
      closingTitle="A library informs the decision."
      closingEm="A mandate executes it."
      closingDescription="Bring us the requirement behind the question. We will tell you plainly whether Murivest can add value, and scope the work in writing if we can."
      primaryLabel="Request a Confidential Briefing"
      primaryHref="/usa/contact"
      secondaryLabel="Explore Murivest Insights"
      secondaryHref="/usa/insights"
      jsonLd={jsonLd}
      midCtaTitle="Reading is the first gate."
      midCtaEm="The second is a written brief."
      midCtaLabel="Define Your Requirement"
      midCtaHref="/usa/contact"
    />
  );
}
