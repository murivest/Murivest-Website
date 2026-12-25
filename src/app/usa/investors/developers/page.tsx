import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
  type EditorialStat,
} from '../../components/EditorialPage';

const BASE = 'https://murivest.com';
const PATH = '/usa/investors/developers';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Developers | Capital Partners & US Real Estate Advisory | Murivest';
const DESCRIPTION =
  'Mandate-based advisory for US real estate developers and operating partners: capital partner introductions, joint-venture coordination, development site and land sourcing, recapitalisations, disposition advisory and exit strategy.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'developer capital advisory',
    'real estate joint venture partner',
    'capital partner introductions real estate',
    'development site sourcing',
    'real estate developer advisory USA',
    'construction and bridge financing coordination',
    'preferred equity real estate',
    'developer disposition advisory',
    'commercial real estate capital advisory',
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
  { name: 'Investors', path: '/usa/investors' },
  { name: 'Developers', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: 'Capital', label: 'Equity, preferred and debt partner introductions' },
  { value: 'Sites & Land', label: 'Off-market development and land sourcing' },
  { value: 'JV Coordination', label: 'Commercial terms aligned, counsel documents' },
  { value: 'Mandate-only', label: 'Written scope, KYC/AML and confidentiality' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'overview',
    eyebrow: 'For Developers and Operating Partners',
    title: 'The project is strong.',
    titleEm: 'The capital and exit must match it.',
    paragraphs: [
      'Developers are not short of ideas or capability. They are short of the right capital at the right point in the capital stack, a credible route to exit, and an adviser who understands the difference between a sponsor who wants a partner and one who wants a lender. Murivest advises developers and operating partners on the commercial side of that equation: capital partner introductions, joint-venture coordination, site and land sourcing, recapitalisations and disposition strategy.',
      'We work with established developers and emerging sponsors across multifamily, industrial, logistics, mixed-use and selective office and retail projects. Engagements are mandate-based and written in scope. We do not lend, invest our own capital, act as a placement agent or sell securities. Where a project needs equity, preferred equity, mezzanine or construction debt, we introduce and coordinate with capital providers, and the investor’s or developer’s counsel documents the transaction.',
      'We are equally candid about the other side. A developer’s biggest risk is often a capital structure that forces a sale at the wrong time, or a partner whose objectives diverge at the first cost overrun. We help developers think through the commercial terms that align interests — governance, budget authority, promote, exit rights — before counsel turns them into binding documents, and we coordinate the process through closing.',
    ],
    atAGlance:
      'Mandate-based advisory for US developers and operating partners: capital partner introductions and coordination, joint-venture commercial terms, development site and land sourcing, recapitalisation and rescue capital, disposition and exit strategy — under written scope and alongside the developer’s legal, tax and finance advisers.',
  },
  {
    id: 'services',
    variant: 'cards',
    eyebrow: 'How We Help Developers',
    title: 'Six ways a developer',
    titleEm: 'uses a mandate.',
    intro:
      'Most developer mandates combine two or three of the following. The scope is set around the project stage and the gap that actually needs closing.',
    cards: [
      {
        tag: 'Equity',
        title: 'Capital partner introductions',
        desc: 'Targeted introductions to family offices, private equity funds, institutional investors and high-net-worth principals whose mandate fits the project and hold period, with the developer’s brief presented credibly.',
      },
      {
        tag: 'Structuring',
        title: 'Joint-venture coordination',
        desc: 'Commercial alignment of governance, budget authority, promote, preferred return, capital calls and exit rights — negotiated between the parties and documented by their respective counsel.',
      },
      {
        tag: 'Land & sites',
        title: 'Development site and land sourcing',
        desc: 'Off-market and brokered site identification matched to the developer’s product type, entitlement appetite, unit economics and market thesis, including land assembly and off-market owner outreach.',
      },
      {
        tag: 'Recapitalisation',
        title: 'Recapitalisation and rescue capital',
        desc: 'Rescue equity, preferred equity, mezzanine and bridge capital for projects facing cost overruns, refinancing gaps or partner liquidity needs, with capital providers who understand development risk.',
      },
      {
        tag: 'Disposition',
        title: 'Disposition and exit strategy',
        desc: 'Hold-or-sell analysis, pricing evidence, buyer targeting and process coordination for completed or stabilised projects, including partner buy-outs and entity-level sales.',
      },
      {
        tag: 'Debt',
        title: 'Construction and bridge debt coordination',
        desc: 'Introductions to construction lenders, debt funds and bridge providers, and coordination of the financing timetable with equity closing, entitlement milestones and draw schedules.',
      },
    ],
  },
  {
    id: 'capital',
    variant: 'table',
    eyebrow: 'The Capital Spectrum',
    title: 'The right capital',
    titleEm: 'for the right risk.',
    intro:
      'The table is an orientation to the capital sources we introduce, the stage they suit and what each typically expects. It is not a commitment to arrange financing or an offer of securities.',
    table: {
      caption: 'Exhibit A · Capital sources by project stage',
      sideNote: 'General orientation only; terms are negotiated between the parties',
      columns: ['Capital type', 'Typical stage', 'What providers look for', 'Murivest role'],
      rows: [
        ['Joint-venture equity', 'Land / pre-development to construction', 'Track record, site control, feasibility, promote alignment', 'Introductions and commercial coordination'],
        ['Preferred equity', 'Pre-development to stabilisation', 'Defined return, controls, exit protection, sponsor capacity', 'Sourcing and terms coordination'],
        ['Mezzanine', 'Construction or recapitalisation', 'Subordination position, coverage, sponsor equity', 'Introductions and process management'],
        ['Construction debt', 'Shovel-ready to completion', 'Entitlement, permits, GMP or budget, presales or absorption', 'Lender introductions and timetable coordination'],
        ['Bridge / rescue', 'Transitional or stressed projects', 'Viable business plan, cost completion, sponsor commitment', 'Sourcing and workout coordination'],
        ['Family office equity', 'Stabilised or near-stabilised assets', 'Income, downside protection, discretion, hold horizon', 'Direct principal introductions'],
      ],
      note:
        'The table is a general orientation and not an offer, placement or commitment to raise capital. Murivest does not lend, invest its own capital, act as a broker-dealer or placement agent, or sell securities. Any capital introduction is subject to KYC/AML verification, confidentiality and the provider’s own underwriting. Legal, tax and securities matters remain with the parties’ counsel.',
    },
  },
  {
    id: 'process',
    variant: 'steps',
    eyebrow: 'How a Developer Mandate Runs',
    title: 'From project brief',
    titleEm: 'to signed term sheet.',
    intro:
      'Developers move quickly, so the process is built around the project timetable. The written brief and KYC/AML verification happen up front to prevent delays later.',
    steps: [
      {
        step: '01',
        title: 'Project and capital brief',
        desc: 'We document the site or project, product type, budget, entitlement status, sponsor contribution, capital requirement, target return and exit plan.',
      },
      {
        step: '02',
        title: 'Scope, KYC/AML and confidentiality',
        desc: 'Mandate scope, fee basis and authority are agreed in writing. KYC/AML verification of the sponsor and its beneficial owners and confidentiality terms are completed before any capital provider is approached.',
      },
      {
        step: '03',
        title: 'Targeted introductions',
        desc: 'We approach capital providers whose mandate fits the project — not a mass circulation — and prepare a concise, credible project summary for each.',
      },
      {
        step: '04',
        title: 'Term sheet and closing coordination',
        desc: 'We coordinate the Q&A, site visits and due diligence, help compare term sheets commercially, and manage the timetable through documentation and closing alongside the parties’ counsel.',
      },
    ],
  },
  {
    id: 'execution',
    variant: 'kv',
    eyebrow: 'Commercial Terms and Conduct',
    title: 'Alignment is cheaper',
    titleEm: 'than a dispute.',
    intro:
      'Most developer-capital disputes trace back to commercial terms that were never properly discussed. We help surface and align them before they are documented.',
    rows: [
      {
        k: 'Governance and budget',
        v: 'Who controls the budget, what requires approval, and how cost overruns are funded — discussed openly before term sheets are signed and left to counsel to document.',
      },
      {
        k: 'Promote and waterfall',
        v: 'We help the developer explain the promote structure clearly to capital partners and test whether it is commensurate with the risk and capital contributed. We do not provide tax or securities advice on the arrangement.',
      },
      {
        k: 'Capital calls and dilution',
        v: 'The mechanics for capital calls, default, dilution and partner buy-out are often the first point of stress when a project slips. We ensure they are on the agenda early.',
      },
      {
        k: 'Exit and buy-out rights',
        v: 'Hold period, extension, sale process, partner buy-out and drag or tag rights are discussed against the developer’s long-term intention for the asset.',
      },
      {
        k: 'Disclosure to capital providers',
        v: 'We present the project honestly — including risks, entitlement uncertainty and cost sensitivity — because a misrepresented brief damages the developer’s standing with capital providers for years.',
      },
      {
        k: 'No undisclosed compensation',
        v: 'Our fees are agreed in writing with the developer and disclosed. We do not accept undisclosed compensation from lenders, capital providers or counterparties.',
      },
    ],
  },
  {
    id: 'governance',
    variant: 'dark',
    eyebrow: 'Boundaries and Standards',
    title: 'A coordinator,',
    titleEm: 'not a principal.',
    intro:
      'Developers need to know exactly what their adviser is doing and what they are not. Our model is deliberately clear.',
    cards: [
      {
        title: 'Written mandate and fees',
        desc: 'Scope, fee basis, authority, reporting and confidentiality are agreed in writing before work begins. No engagement starts on a handshake.',
      },
      {
        title: 'No capital of our own',
        desc: 'We do not lend, invest our own capital or take a principal position in the projects we are mandated on. We introduce and coordinate capital providers.',
      },
      {
        title: 'Not a placement agent or broker-dealer',
        desc: 'We do not raise capital by way of securities offerings or sell securities. Any securities-related activity remains with licensed professionals appointed by the parties.',
      },
      {
        title: 'Counsel documents the deal',
        desc: 'Term sheets, joint-venture agreements, loan documents and security arrangements are negotiated by the parties and documented by their own legal counsel.',
      },
      {
        title: 'KYC/AML and sanctions',
        desc: 'Verification of the developer, its beneficial owners and capital sources precedes introductions, in line with applicable anti-money-laundering and sanctions requirements.',
      },
      {
        title: 'No guaranteed financing',
        desc: 'We commit to a disciplined process and targeted introductions — not to a commitment of capital, a term sheet or a closing. Capital providers make their own decisions.',
      },
    ],
    quote:
      'The best capital partner is not the one who offers the lowest cost of money. It is the one still standing beside the project when the first cost overrun arrives.',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What does Murivest do for developers?',
    answer:
      'We advise developers and operating partners by written mandate on the commercial side of their projects: capital partner introductions, joint-venture commercial coordination, development site and land sourcing, recapitalisations and rescue capital, construction and bridge debt introductions, and disposition or exit strategy. We coordinate the process alongside the developer’s legal, tax and finance advisers.',
  },
  {
    question: 'Does Murivest lend or invest its own capital?',
    answer:
      'No. Murivest does not lend, invest its own capital, act as a principal or take a position in the projects we are mandated on. We introduce and coordinate with capital providers — family offices, funds, institutional investors, lenders and debt funds — who make their own credit and investment decisions.',
  },
  {
    question: 'Are you a placement agent or broker-dealer?',
    answer:
      'No. Murivest is a mandate-based commercial real estate advisory and sourcing firm. We do not raise capital through securities offerings, sell securities or act as a broker-dealer. Where a transaction involves securities, licensed professionals appointed by the parties handle that activity, and legal documentation is prepared by their counsel.',
  },
  {
    question: 'How do you find development sites and land?',
    answer:
      'Through direct outreach to owners, developers, brokers and landholders against a written site brief covering product type, location, size, entitlement appetite, unit economics and timing. We can also coordinate land assembly and off-market owner approaches. As with any acquisition, all sites are tested for title, entitlement, environmental and feasibility issues by the developer’s own consultants.',
  },
  {
    question: 'What capital sources do you introduce?',
    answer:
      'Depending on the project stage and risk profile, we introduce joint-venture equity partners, preferred equity providers, mezzanine lenders, construction lenders, bridge and rescue capital providers, debt funds and family office equity. The right mix depends on the project, and we will say plainly when a project is not yet ready for institutional capital.',
  },
  {
    question: 'How are joint-venture terms handled?',
    answer:
      'We help the developer and capital partner discuss and align commercial terms — governance, budget authority, capital calls, promote, preferred return, exit and buy-out rights — before their respective counsel document the agreement. We do not provide legal or tax advice on the joint venture; our role is commercial coordination and ensuring nothing material is left undiscussed.',
  },
  {
    question: 'How are your fees structured?',
    answer:
      'Fees are agreed in writing before work begins, typically a retainer plus a success fee tied to a capital introduction or transaction, or a fixed-scope fee for site sourcing or disposition work. We do not accept undisclosed compensation from lenders, capital providers or counterparties, and any fee payable in a transaction is disclosed to the developer.',
  },
  {
    question: 'How do we begin?',
    answer:
      'Submit a project summary through our contact page or our deal submission route, covering the site or project, product type, budget, capital requirement, target return and timeline. We will arrange a briefing to test the fit and, if appropriate, propose a written scope covering workstreams, fees, reporting and decision gates.',
  },
];

const RELATED = [
  { label: 'Developer Advisory', href: '/usa/developers' },
  { label: 'Joint Ventures', href: '/usa/developers/joint-ventures' },
  { label: 'Development Sites', href: '/usa/developers/development-sites' },
  { label: 'Land Advisory', href: '/usa/developers/land' },
  { label: 'Capital Advisory', href: '/usa/capital' },
  { label: 'Submit a Deal', href: '/usa/submit-a-deal' },
];

const NOTICE =
  'This page is general information about Murivest’s advisory work with developers and operating partners. It is not tax, legal, accounting, investment or securities advice, is not an offer to sell or a solicitation to buy any security, and nothing here promises a return, a financing commitment or an investment outcome. Murivest does not lend, invest its own capital, act as a placement agent or broker-dealer, or sell securities. Introductions and engagements are subject to written scope, KYC/AML verification, confidentiality and the capital provider’s own underwriting.';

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
      about: { '@id': `${BASE}/#organization` },
      breadcrumb: { '@id': `${URL}#breadcrumb` },
      mainEntity: { '@id': `${URL}#faq` },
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

export default function DevelopersPage() {
  return (
    <EditorialPage
      eyebrow="Developers"
      title="The right capital"
      titleEm="for the right stage of the project."
      description="Mandate-based advisory for US developers and operating partners — capital partner introductions, joint-venture commercial coordination, development site and land sourcing, recapitalisations and disposition strategy."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="Direct answers to the questions developers and sponsors ask before appointing Murivest."
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      jsonLd={jsonLd}
      midCtaAfter={3}
      midCtaTitle="Bring us the project and the gap."
      midCtaEm="We will tell you what capital fits."
      midCtaLabel="Request a Confidential Briefing"
      midCtaHref="/usa/contact"
      primaryLabel="Request a Mandate"
      primaryHref="/usa/contact"
      secondaryLabel="Explore Developer Advisory"
      secondaryHref="/usa/developers"
      closingTitle="Strong projects deserve"
      closingEm="well-matched capital."
      closingDescription="Begin with a confidential briefing. We will review the project, the capital requirement and the timetable, then propose a written scope covering introductions, coordination and reporting."
    />
  );
}
