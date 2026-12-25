import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
  type EditorialStat,
} from '../components/EditorialPage';

const BASE = 'https://murivest.com';
const PATH = '/usa/invest';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Invest | US Commercial Real Estate Investment Advisory | Murivest';
const DESCRIPTION =
  'Murivest’s US invest platform: mandate-led strategies, investment criteria, written mandates and confidential opportunities in commercial real estate for institutions, family offices and private capital.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'US commercial real estate investment advisory',
    'institutional real estate mandates',
    'commercial real estate investment criteria',
    'off-market commercial real estate opportunities',
    'family office real estate advisory USA',
    'private equity real estate sourcing',
    'mandate-based real estate advisory',
    'commercial real estate underwriting',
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
  { name: 'Invest', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: '4 Pillars', label: 'Strategy, criteria, mandate, opportunity' },
  { value: '6 Sectors', label: 'Multifamily, industrial, logistics, office, retail, data centres' },
  { value: 'Mandate-only', label: 'Written scope before any work begins' },
  { value: 'KYC/AML', label: 'Verification before confidential disclosure' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'platform',
    eyebrow: 'The Invest Platform',
    title: 'Capital meets discipline',
    titleEm: 'before it meets a deal.',
    paragraphs: [
      'Murivest’s US invest platform is built for investors who treat commercial real estate as a long-term institutional allocation rather than a transaction. We do not carry inventory, manage a proprietary fund or earn a spread on the other side of a trade. We work by written mandate, representing one principal at a time.',
      'The platform has four connected parts: the strategy that sets the income and risk profile, the criteria that translate it into an acquisition brief, the mandate that governs how we act, and the opportunity set that reaches qualified investors confidentially. Each part is documented, and each decision is recorded against the brief.',
      'Every engagement is advisory and mandate-based. We work alongside your investment committee, family advisers, tax counsel and lenders; we do not replace them. KYC/AML verification and confidentiality precede any asset-level disclosure, and no engagement begins until scope, fees and reporting are agreed in writing.',
    ],
    atAGlance:
      'A mandate-led investment advisory for US commercial real estate. Four pillars — strategies, criteria, mandates and opportunities — give institutional investors, family offices, private equity and private principals a single, disciplined route from allocation decision to executed transaction.',
  },
  {
    id: 'pillars',
    variant: 'cards',
    eyebrow: 'Four Pillars',
    title: 'One platform,',
    titleEm: 'four connected disciplines.',
    intro:
      'Each pillar answers a different question a principal must settle before capital is committed: what profile, by what standard, under what authority, and through which opportunities.',
    cards: [
      {
        tag: 'Allocation',
        title: 'Strategies',
        desc: 'Core-plus, value-add, opportunistic and development mandates matched to your income, risk and hold-period objectives — with the trade-offs stated plainly.',
      },
      {
        tag: 'Underwriting',
        title: 'Criteria',
        desc: 'Sector-specific and market-specific parameters written into a brief, so every opportunity is tested against the same institutional standard.',
      },
      {
        tag: 'Governance',
        title: 'Mandates',
        desc: 'Acquisition, disposition, financing and development engagements documented under written scope, with defined decision gates and reporting.',
      },
      {
        tag: 'Access',
        title: 'Opportunities',
        desc: 'Off-market and brokered opportunities presented confidentially to qualified investors whose criteria, strategy and timing fit.',
      },
    ],
  },
  {
    id: 'sectors',
    variant: 'table',
    eyebrow: 'Sector Coverage',
    title: 'Six sectors, one underwriting discipline.',
    intro:
      'Coverage is deliberately concentrated where we can test a transaction properly: rent, vacancy, capital expenditure, exit liquidity and the debt market that supports it.',
    table: {
      caption: 'Exhibit A · Sector coverage at a glance',
      sideNote: 'Typical mandate focus only',
      columns: ['Sector', 'Typical mandate', 'Capital profile', 'Principal risks'],
      rows: [
        ['Office', 'Value-add, opportunistic', 'Selective, repositioning-led', 'Occupancy, refinancing, capex'],
        ['Industrial', 'Core-plus, value-add', 'Manufacturing and flex', 'Tenant concentration, reversion'],
        ['Logistics', 'Core-plus, development', 'Big-box and last-mile', 'Rent benchmarks, supply pipeline'],
        ['Multifamily', 'Core-plus, value-add, development', 'Agency debt, long holds', 'Supply pipeline, rent regulation'],
        ['Retail', 'Core-plus, value-add', 'Grocery-anchored, necessity', 'Lease rollover, e-commerce'],
        ['Data Centres', 'Opportunistic, development', 'Contracted power, long leases', 'Power costs, obsolescence'],
      ],
      note:
        'Sector summaries describe typical mandate parameters only. Income, capital outcomes and exit proceeds depend on asset selection, execution and market conditions, and are not promised. Each mandate is calibrated to the individual investor’s written brief.',
    },
  },
  {
    id: 'process',
    variant: 'steps',
    eyebrow: 'How a Mandate Works',
    title: 'From first briefing to closing,',
    titleEm: 'a documented path.',
    intro:
      'The sequence below is the same whether the mandate is a single acquisition or a multi-asset programme. What changes is the scope, not the standard.',
    steps: [
      {
        step: '01',
        title: 'Confidential briefing',
        desc: 'We establish objectives, constraints, time horizon, tax position (in coordination with your advisers) and reporting expectations in one structured conversation.',
      },
      {
        step: '02',
        title: 'Written scope and KYC/AML',
        desc: 'Scope, fee basis, exclusivity (if any), decision gates and reporting cadence are documented. KYC/AML verification is completed before asset-level information is exchanged.',
      },
      {
        step: '03',
        title: 'Sourcing and underwriting',
        desc: 'Opportunities are sourced through our off-market and brokered network, tested against your written criteria, and presented with a clear recommendation or a clear rejection.',
      },
      {
        step: '04',
        title: 'Execution and reporting',
        desc: 'We coordinate diligence, financing, legal counsel and counterparties through closing, and report against the mandate at the agreed cadence until the engagement is complete.',
      },
    ],
  },
  {
    id: 'governance',
    variant: 'dark',
    eyebrow: 'Governance and Conflicts',
    title: 'Advice without',
    titleEm: 'a captive product.',
    intro:
      'Institutional capital should not have to decode its adviser’s incentives. Our model is deliberately narrow so that the recommendation can be tested against the brief alone.',
    cards: [
      {
        title: 'No proprietary inventory',
        desc: 'We do not sell our own assets or prioritise a captive fund. Every recommendation is tested against your written brief and nothing else.',
      },
      {
        title: 'Mandate-only engagements',
        desc: 'We act only under written scope, with defined fees and reporting. No engagement begins on a handshake or an implied exclusivity.',
      },
      {
        title: 'Conflicts disclosed in writing',
        desc: 'Where an existing relationship touches a transaction, we disclose it before work begins and step back where that is the cleaner course.',
      },
      {
        title: 'Advisory, not exemption',
        desc: 'We provide commercial real estate advice and sourcing. Tax, legal, accounting and securities advice remain with your appointed professional advisers.',
      },
      {
        title: 'Confidentiality by default',
        desc: 'Your objectives, portfolio and identity are shared only with parties you approve, under NDA where required and always on a need-to-know basis.',
      },
      {
        title: 'Independent of capital',
        desc: 'We do not depend on a single lender, fund or sponsor to complete a mandate, which keeps our recommendation honest and our sequencing independent.',
      },
    ],
    quote:
      'A mandate is not a sales instruction. It is a written record of how capital should be advised, and by whom.',
  },
  {
    id: 'engage',
    variant: 'cta',
    eyebrow: 'Engage Murivest',
    title: 'Begin a confidential briefing.',
    ctaTitle: 'Start with a confidential briefing.',
    ctaEm: 'Then commit only to a written scope.',
    ctaLabel: 'Request a Confidential Briefing',
    ctaHref: '/usa/contact',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What is the Murivest US invest platform?',
    answer:
      'It is our mandate-led advisory platform for US commercial real estate. It brings together four connected disciplines — investment strategies, investment criteria, written mandates and confidential opportunities — so that institutional investors, family offices, private equity and private principals can move from an allocation decision to an executed transaction under one documented standard.',
  },
  {
    question: 'Is Murivest a fund, a broker or an adviser?',
    answer:
      'Murivest is a mandate-based commercial real estate advisory and sourcing firm. We do not manage a proprietary fund, hold inventory or act as a licensed US real estate broker or dealer. Where a transaction requires licensed brokerage, securities or tax advice, we coordinate with appropriately licensed US professionals appointed by the investor.',
  },
  {
    question: 'What size of mandate do you accept?',
    answer:
      'We do not publish a minimum ticket. We consider mandates where the investment programme is large enough to support institutional-quality underwriting, diligence and reporting, and where the brief fits our sector and market coverage. Each engagement is assessed individually, and we will say plainly when we are not the right adviser for a requirement.',
  },
  {
    question: 'How are your fees structured?',
    answer:
      'Fees are agreed in writing before work begins, typically combining a retainer with success-based elements or a fixed-scope fee. Every component is set out in the mandate letter. We do not accept undisclosed compensation from counterparties, and any third-party fee payable in a transaction is disclosed to the principal.',
  },
  {
    question: 'Which sectors and markets do you cover?',
    answer:
      'We focus on six sectors — office, industrial, logistics, multifamily, retail and data centres — across primary and secondary US metropolitan areas. Market selection within a mandate is driven by employment depth, supply discipline, transaction liquidity and the availability of debt on sensible terms, not by a national headline.',
  },
  {
    question: 'Do you provide tax, legal or securities advice?',
    answer:
      'No. Murivest provides commercial real estate advisory and sourcing only. Nothing on this page or in our reports is tax, legal, accounting or investment advice, and nothing constitutes an offer of securities. We work with your tax counsel, lawyers and licensed professionals and can coordinate with them throughout a mandate.',
  },
  {
    question: 'How is confidentiality protected?',
    answer:
      'KYC/AML verification is completed and confidentiality terms are agreed before any asset-level disclosure. Your objectives, portfolio composition and identity are shared only with counterparties you approve, on a need-to-know basis, under NDA where required. Data-room access is logged and controlled.',
  },
  {
    question: 'How do I begin a conversation?',
    answer:
      'Submit a confidential enquiry through our contact page setting out the broad objective, the sectors and markets under consideration, and the timeline. We will arrange a briefing to test the fit and, if it makes sense, follow with a short written scope proposal before any engagement letter is signed.',
  },
];

const RELATED = [
  { label: 'Investment Strategies', href: '/usa/invest/strategies' },
  { label: 'Investment Criteria', href: '/usa/invest/criteria' },
  { label: 'Investor Mandates', href: '/usa/invest/mandates' },
  { label: 'Investment Opportunities', href: '/usa/invest/opportunities' },
  { label: 'Investor Profiles', href: '/usa/investors' },
  { label: '1031 Exchange Advisory', href: '/usa/1031-exchange' },
];

const NOTICE =
  'This page is general information about Murivest’s US investment advisory platform. It is not tax, legal, accounting, investment or securities advice, and nothing here promises a return or an investment outcome. Murivest provides advisory and sourcing services on a mandate-only basis under written scope, subject to KYC/AML verification and confidentiality. All transactions depend on asset selection, execution and market conditions, and are undertaken alongside the investor’s own licensed US professionals.';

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

export default function InvestPage() {
  return (
    <EditorialPage
      eyebrow="Invest Platform"
      title="A single standard for US real estate"
      titleEm="capital deployment."
      description="Strategies, criteria, written mandates and confidential opportunities — the four disciplines that turn an institutional allocation to US commercial real estate into an executed, accountable programme."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="Direct answers to the questions principals and their advisers ask before appointing Murivest to an investment mandate."
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      jsonLd={jsonLd}
      midCtaAfter={-1}
      primaryLabel="Request a Mandate"
      primaryHref="/usa/contact"
      secondaryLabel="Explore Strategies"
      secondaryHref="/usa/invest/strategies"
      closingTitle="Define the brief first."
      closingEm="The right assets follow."
      closingDescription="Begin with a confidential briefing. We will map the mandate parameters, the sector and market fit, and the decision gates before any commitment is made."
    />
  );
}
