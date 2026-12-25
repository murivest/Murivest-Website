import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
} from '../../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/developers/joint-ventures';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Real Estate Joint Venture Structuring & Capital Partners | Murivest USA';
const DESCRIPTION =
  'Joint-venture structuring and capital introductions for US developers: sponsor preparation, JV term-sheet advisory, equity and preferred-equity partner sourcing and governance alignment — mandate-based and conflicts-disclosed.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'real estate joint venture structuring',
    'developer capital partner introduction',
    'JV equity real estate USA',
    'preferred equity development',
    'real estate promote waterfall',
    'development capital advisory',
    'sponsor equity partner sourcing',
    'Murivest USA',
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
};

/* ─── DATA ────────────────────────────────────────────────────── */
const CRUMBS = [
  { name: 'Home', path: '/' },
  { name: 'United States', path: '/usa' },
  { name: 'Developers', path: '/usa/developers' },
  { name: 'Joint Ventures', path: PATH },
];

const STATS = [
  { value: 'LP / Co-GP', label: 'Equity roles aligned' },
  { value: 'Pref Equity', label: 'Structured alternative to common JV' },
  { value: '0 Conflicts', label: 'Disclosed and managed' },
  { value: 'Written Scope', label: 'Fees and process agreed' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'jv-brief',
    eyebrow: 'The JV Brief',
    title: 'A joint venture is a marriage',
    titleEm: 'with an exit clause.',
    variant: 'editorial',
    paragraphs: [
      'Developers rarely need a partner merely for money. They need a partner whose return expectation, risk tolerance, decision pace and exit horizon match the project — and whose capital can be called reliably when the schedule moves. The same is true in reverse: capital partners need a sponsor whose track record, reporting and governance can be relied on.',
      'Murivest helps developers define what they actually need, prepare the package that capital partners will underwrite, and run a targeted process to introduce suitable equity and preferred-equity sources. We also advise on JV economics and governance, working alongside the developer’s counsel who drafts and negotiates the agreement.',
      'We are retained by the developer. We do not solicit investments or offer securities; any offering must be conducted by appropriately licensed and registered parties. Where we introduce a capital source, the relationship and any compensation are disclosed.',
    ],
    atAGlance:
      'A JV advisory mandate typically covers: capital strategy and structure, preparation of the sponsor and project package, sourcing and screening equity or preferred-equity partners, coordinating the term-sheet process and supporting negotiation through closing. It applies to ground-up development, value-add repositioning, land assemblies and programme or portfolio JVs.',
  },
  {
    id: 'capital-roles',
    eyebrow: 'Capital Roles',
    title: 'Who sits where in the structure.',
    intro:
      'The capital stack of a development is a set of bargains about risk, return and control. Naming the roles clearly is the first step to a clean term sheet.',
    variant: 'table',
    table: {
      caption: 'Exhibit A · Development Capital Roles',
      sideNote: 'Indicative · terms vary by project',
      columns: ['Role', 'Typical contribution', 'Return & priority', 'Control notes'],
      rows: [
        ['Senior construction debt', 'First mortgage facility funding most hard costs', 'Interest at an agreed spread; first lien', 'Covenants, draw process, completion tests'],
        ['Mezzanine / stretch debt', 'Subordinate facility filling the senior gap', 'Higher coupon; second priority', 'Intercreditor terms, tighter reporting'],
        ['Preferred equity', 'Equity-like capital with a priority return', 'Stated preferred return; priority over common', 'May hold major-decision or redemption rights'],
        ['JV common equity (LP)', 'Common equity alongside sponsor', 'Pro-rata distributions plus agreed splits', 'Governance, budget and major-decision approval'],
        ['Sponsor / co-GP', 'Co-investment, development and management', 'Fees, promoted interest after hurdles', 'Day-to-day control within budget and business plan'],
      ],
      note: 'Illustrative and simplified only. Actual structures, returns, fees and control rights are negotiated case by case and documented by counsel. Nothing here is an offer, tax advice or a recommendation; any securities offering must be made through appropriately licensed and registered parties.',
    },
  },
  {
    id: 'alignment',
    eyebrow: 'Alignment Terms',
    title: 'The clauses that decide',
    titleEm: 'whether the partnership lasts.',
    intro:
      'Most JV disputes are not about the headline split. They are about capital calls, budgets, reporting and how the exit is calculated.',
    variant: 'kv',
    rows: [
      {
        k: 'Equity split and promote',
        v: 'How contributions are shared, the order of distributions, the preferred return and the sponsor’s promoted interest after each hurdle — including whether the promote is calculated on a deal-by-deal or aggregate basis.',
      },
      {
        k: 'Waterfall and clawback',
        v: 'The sequence in which cash flow is returned — return of capital, preferred return, then split — and whether prior promotes are clawed back if later results disappoint.',
      },
      {
        k: 'Capital calls and defaults',
        v: 'How additional capital is called, who funds it, and the consequences of a partner failing to contribute, including dilution or buyout mechanics.',
      },
      {
        k: 'Governance and budgets',
        v: 'Which decisions require partner approval, how the annual budget is adopted and what happens when the project departs from the approved plan or budget.',
      },
      {
        k: 'Fees and reimbursements',
        v: 'Development fees, asset-management fees, construction-management fees, overhead and reimbursements — and whether they are subordinated to investor returns.',
      },
      {
        k: 'Exit and liquidity',
        v: 'The hold period, sale or refinance triggers, buy-sell provisions, rights of first offer, transfer restrictions and how disputed valuations are resolved.',
      },
      {
        k: 'Reporting and information',
        v: 'Monthly or quarterly reporting, distribution statements, audit rights, site access and the information a partner needs for its own investors or lenders.',
      },
    ],
  },
  {
    id: 'process',
    eyebrow: 'The Process',
    title: 'From capital need to funded closing.',
    intro:
      'A disciplined process creates competition among capital providers and gives the developer credible alternatives at the negotiating table.',
    variant: 'steps',
    steps: [
      {
        step: '01',
        title: 'Capital Strategy',
        desc: 'We review the project, the sponsor’s balance sheet and track record, and define the capital need, preferred structure and target partner profile.',
      },
      {
        step: '02',
        title: 'Package Preparation',
        desc: 'We prepare the sponsor profile, programme summary, sources-and-uses, financial model, risk register and draft term sheet — the documents a partner will underwrite.',
      },
      {
        step: '03',
        title: 'Targeted Outreach',
        desc: 'We approach a curated group of family offices, private equity real estate funds, preferred-equity providers and strategic partners under NDA, with KYC/AML verified.',
      },
      {
        step: '04',
        title: 'Term Sheets & Selection',
        desc: 'We compare proposals on economics, certainty of capital, governance and reporting burden, and advise the developer on negotiating the chosen term sheet.',
      },
      {
        step: '05',
        title: 'Documentation & Closing',
        desc: 'We support the developer and its counsel through JV agreement negotiation, partner diligence and closing, and coordinate the handover to project delivery.',
      },
    ],
  },
  {
    id: 'package',
    eyebrow: 'The Sponsor Package',
    title: 'What capital partners',
    titleEm: 'expect to see.',
    variant: 'cards',
    cards: [
      {
        tag: 'Track record',
        title: 'Sponsor Profile',
        desc: 'Completed projects, realised returns where available, current pipeline, team capabilities and key-person dependencies — presented factually.',
      },
      {
        tag: 'Project',
        title: 'Programme & Site Pack',
        desc: 'Site control, zoning status, design concept, market study, comparables and the development schedule with its critical assumptions.',
      },
      {
        tag: 'Numbers',
        title: 'Financial Model',
        desc: 'A transparent model with sources and uses, draw schedule, revenue and cost assumptions, returns at base and downside cases, and a sensitivity table.',
      },
      {
        tag: 'Risk',
        title: 'Risk Register',
        desc: 'The five to eight risks most likely to affect the outcome, with mitigants, owners and contingency plans — not a generic list.',
      },
      {
        tag: 'Terms',
        title: 'Proposed Term Sheet',
        desc: 'A clear starting position on equity split, preferred return, promote, fees, governance and exit, open to negotiation.',
      },
      {
        tag: 'Compliance',
        title: 'KYC/AML & Entity Pack',
        desc: 'Sponsor and principal identification, entity structure, authority and compliance documents, ready for the partner’s own onboarding.',
      },
    ],
  },
  {
    id: 'terms',
    eyebrow: 'Engagement Terms',
    title: 'What we do — and',
    titleEm: 'what we leave to others.',
    variant: 'dark',
    paragraphs: [
      'Murivest is an adviser and sourcing firm, not a principal, placement agent for securities or law firm. We do not guarantee that capital will be raised, or on any particular terms. Capital partners apply their own underwriting, investment committee and legal process, and can decline for reasons outside our control.',
      'We also do not provide legal, tax or accounting advice on the JV agreement. The developer’s counsel drafts and negotiates the documents; our role is to make sure the commercial terms, governance and process serve the developer’s interests.',
    ],
    cards: [
      {
        title: 'One-Sided Loyalty',
        desc: 'We are retained by the developer. Any prior relationship with a potential capital source is disclosed before outreach.',
      },
      {
        title: 'No Securities Activity',
        desc: 'We do not offer or sell securities. Any offering is conducted by appropriately licensed and registered parties.',
      },
      {
        title: 'No Capital Guarantee',
        desc: 'We commit to preparation and process, not to a fundraise, a valuation or a return outcome.',
      },
    ],
    quote:
      'The best joint venture is one where neither partner needs the exit clause — but both are glad it is there.',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What is a real estate joint venture?',
    answer:
      'A real estate joint venture is a partnership between a developer or sponsor and a capital partner — or between two sponsors — to acquire, develop, reposition or operate a property. The JV agreement sets out each party’s capital contribution, ownership, governance, fees, profit sharing, promote, capital calls and exit mechanics.',
  },
  {
    question: 'Why would a developer take a JV partner instead of a loan?',
    answer:
      'Debt is cheaper but limited by loan-to-cost, requires servicing and does not share development risk. Equity reduces leverage and shares risk, but dilutes ownership and upside and brings governance rights. Most projects use both — senior construction debt with a JV equity or preferred-equity layer. The right mix depends on the project and the sponsor’s balance sheet.',
  },
  {
    question: 'What is a preferred return and promote?',
    answer:
      'A preferred return is a priority return paid to investors before the sponsor shares in profits above it. A promote (or carried interest) is the sponsor’s enhanced share of profits after investors receive their preferred return, often structured in tiers or hurdles. It aligns the sponsor’s reward with investor outcomes but should be tested in downside cases.',
  },
  {
    question: 'How much equity does a sponsor need to contribute?',
    answer:
      'Capital partners typically expect the sponsor to co-invest a meaningful share of the equity — commonly 5% to 10% or more depending on the project and the sponsor’s track record — and to demonstrate liquidity to support capital calls. The exact requirement is negotiated as part of the term sheet.',
  },
  {
    question: 'What kind of capital partners does Murivest introduce?',
    answer:
      'Family offices, private equity real estate funds, preferred-equity providers, high-net-worth syndicates through licensed sponsors, and strategic or operating partners. We match the source to the project’s risk profile, hold period and return expectation, and disclose any relationship that could affect independence.',
  },
  {
    question: 'Does Murivest place securities or act as a broker-dealer?',
    answer:
      'No. Murivest does not offer or sell securities and is not a broker-dealer or placement agent for investment funds. Any securities offering must be made by appropriately licensed and registered parties. Murivest’s role is advisory and sourcing on behalf of the developer.',
  },
  {
    question: 'How long does a JV capital raise take?',
    answer:
      'For a prepared sponsor with a credible project, a targeted process can produce term sheets within two to three months and close within three to five months. Timelines depend on the partner’s investment committee, diligence, legal negotiation and the quality of the package. There is no guarantee any raise will complete.',
  },
  {
    question: 'How is a joint-venture mandate fee structured?',
    answer:
      'Typically a retainer for capital strategy and package preparation plus a success fee payable on the closing of the JV or capital raising, agreed in the mandate letter. Any fees paid by a capital source or third party are disclosed to the developer in advance.',
  },
];

const RELATED = [
  { label: 'Developers Hub', href: '/usa/developers' },
  { label: 'Development Sites', href: '/usa/developers/development-sites' },
  { label: 'Land Acquisition', href: '/usa/developers/land' },
  { label: 'Capital Practice', href: '/usa/capital' },
  { label: 'Capital Introduction', href: '/usa/capital/capital-introduction' },
];

const NOTICE =
  'This page is general information and is not tax, legal, accounting or investment advice, nor an offer or solicitation of securities. Murivest provides mandate-based commercial real estate advisory and sourcing and does not offer or sell securities. Joint-venture structures and any securities offering must be documented and, where required, offered by appropriately licensed and registered parties. Transactions are subject to written scope, KYC/AML verification, confidentiality and market conditions, and no capital, terms or outcome is guaranteed.';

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
  ],
};

export default function JointVenturesPage() {
  return (
    <EditorialPage
      eyebrow="Developers · Joint Ventures"
      title="The right partner"
      titleEm="is a governance decision."
      description="Murivest helps US developers define their capital need, prepare the package equity partners will underwrite, and run a targeted process to introduce JV, preferred-equity and co-investment capital — with economics and governance negotiated on the sponsor’s side."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="Capital is plentiful."
      closingEm="Aligned capital is not."
      closingDescription="Bring us your project and capital need in confidence. We will outline the partner profile that fits, the package you need and the process to get there."
      primaryLabel="Request a Capital Briefing"
      primaryHref="/usa/contact"
      secondaryLabel="Submit a Project"
      secondaryHref="/usa/submit-a-deal"
      jsonLd={jsonLd}
      midCtaAfter={3}
      midCtaTitle="Partners do not buy models."
      midCtaEm="They back prepared sponsors."
      midCtaLabel="Discuss a JV Mandate"
      midCtaHref="/usa/contact"
    />
  );
}
