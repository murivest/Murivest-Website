import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
  type EditorialStat,
} from '../../components/EditorialPage';

const BASE = 'https://murivest.com';
const PATH = '/usa/invest/strategies';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Investment Strategies | US Commercial Real Estate | Murivest';
const DESCRIPTION =
  'Core-plus, value-add, opportunistic and development strategies for US commercial real estate — mandate-driven parameters covering risk profile, income, hold period, sector fit and underwriting discipline.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'core-plus real estate strategy',
    'value-add commercial real estate',
    'opportunistic real estate investing',
    'real estate development mandates',
    'US commercial real estate strategies',
    'institutional real estate strategy',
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
  { name: 'Invest', path: '/usa/invest' },
  { name: 'Strategies', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: '4 Strategies', label: 'Core-plus, value-add, opportunistic, development' },
  { value: '3–10 Years', label: 'Typical hold-period ranges by strategy' },
  { value: '6 Sectors', label: 'Sector fit assessed for every brief' },
  { value: 'Mandate-only', label: 'Strategy agreed in writing before sourcing' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'overview',
    eyebrow: 'Strategy Before Asset',
    title: 'The strategy is settled',
    titleEm: 'before the first building is seen.',
    paragraphs: [
      'A strategy is not a label attached to a fund deck. It is the set of choices that determines which assets an investor will accept, how much income the portfolio must produce, how much execution risk is tolerable and how long capital can remain committed. Get those choices right and underwriting becomes consistent; leave them vague and every opportunity becomes an argument.',
      'Murivest works with four strategy families — core-plus, value-add, opportunistic and development — and calibrates each to the investor’s written brief. Within a mandate the strategy sets the return objective, the leverage profile, the hold period and the sectors that are in or out of scope. It does not promise a return; it defines what the investor is trying to achieve and the risk that sits behind it.',
      'The right strategy is also a function of the investor. A pension plan seeking duration and income will not underwrite the same business plan as a private equity fund with a fixed-life vehicle, and a family office may hold through a cycle in a way a closed-end fund cannot. We start with the investor’s constraints, then choose the strategy, never the reverse.',
    ],
    atAGlance:
      'Four strategy families, each defined by its income profile, risk tolerance, value-creation lever and hold horizon. Murivest helps investors select the strategy that fits their mandate, then sources and underwrites assets against it — with the trade-offs and downside cases documented in writing.',
  },
  {
    id: 'strategies',
    variant: 'cards',
    eyebrow: 'The Four Strategies',
    title: 'Four risk profiles,',
    titleEm: 'clearly distinguished.',
    intro:
      'Each strategy has a distinct source of return. If a transaction cannot be described in those terms, it is not ready for a recommendation.',
    cards: [
      {
        tag: 'Income-led',
        title: 'Core-Plus',
        desc: 'Stabilised, income-producing assets with modest value-creation potential through operational improvement, lease-up or moderate capital expenditure. Lower relative risk, defensive income focus and longer holds.',
      },
      {
        tag: 'Operational',
        title: 'Value-Add',
        desc: 'Assets with identified near-term upside through renovation, lease-up or repositioning. Requires active asset management and disciplined capital budgeting, with equity creation as the primary return driver.',
      },
      {
        tag: 'Transformation',
        title: 'Opportunistic',
        desc: 'Distressed, repositioned or ground-up assets with meaningful execution risk. Return depends on asset transformation, market timing or development feasibility, and requires patient, committed capital.',
      },
      {
        tag: 'Creation',
        title: 'Development',
        desc: 'Ground-up construction and adaptive reuse delivering new institutional product into supply-constrained markets. Requires land sourcing, entitlement execution, construction oversight and pre-leasing discipline.',
      },
      {
        tag: 'Across strategies',
        title: 'Sector Selection',
        desc: 'Sector fit is tested within each strategy: logistics and multifamily anchor core-plus, retail and office suit selective value-add, and data centres sit firmly in opportunistic and development briefs.',
      },
      {
        tag: 'Across strategies',
        title: 'Debt and Structuring',
        desc: 'Leverage is set for the strategy, not borrowed from a template. We model senior debt, mezzanine and preferred equity against the business plan and the hold period before a bid is recommended.',
      },
    ],
  },
  {
    id: 'comparison',
    variant: 'table',
    eyebrow: 'Comparing Strategies',
    title: 'Where income ends',
    titleEm: 'and execution risk begins.',
    intro:
      'The table is a starting point for a mandate conversation, not a set of published return targets. Every parameter is calibrated to the specific brief and market.',
    table: {
      caption: 'Exhibit A · Strategy comparison',
      sideNote: 'Indicative parameters · not a return promise',
      columns: ['Strategy', 'Return driver', 'Risk profile', 'Typical hold'],
      rows: [
        ['Core-Plus', 'Income with modest upside', 'Lower relative', '5–10 years'],
        ['Value-Add', 'Operations and repositioning', 'Moderate', '3–7 years'],
        ['Opportunistic', 'Transformation and timing', 'Higher', '4–10 years'],
        ['Development', 'New supply and lease-up', 'Higher', '3–7 years'],
      ],
      note:
        'Hold periods are illustrative ranges only. Strategy selection depends on the investor’s liquidity needs, income requirements, tax position and tolerance for execution risk. Murivest does not promise a return, an IRR or a distribution; all capital is at risk.',
    },
  },
  {
    id: 'sector-fit',
    variant: 'kv',
    eyebrow: 'Sector Alignment',
    title: 'Where each strategy',
    titleEm: 'tends to fit.',
    intro:
      'Sector and strategy must be read together. The same building can be a core-plus asset for one investor and an opportunistic bet for another depending on basis, lease profile and business plan.',
    rows: [
      {
        k: 'Multifamily',
        v: 'Core-plus for stabilised communities with agency debt; value-add for unit renovations and operational turnaround; development for infill sites in supply-constrained metros.',
      },
      {
        k: 'Industrial and Logistics',
        v: 'Core-plus for long-lease distribution assets; value-add for lease-up and functional upgrades; development for big-box and last-mile sites with credible pre-leasing.',
      },
      {
        k: 'Office',
        v: 'Selective value-add and opportunistic repositioning only, with a clear view on occupancy, capital expenditure and refinancing risk. We do not treat office as a passive income allocation.',
      },
      {
        k: 'Retail',
        v: 'Core-plus and value-add for grocery-anchored and necessity retail with defensible trade areas; opportunistic where a lease-plan or entitlement story needs capital and patience.',
      },
      {
        k: 'Data Centres',
        v: 'Opportunistic and development mandates with contracted power, long lease structures and creditworthy operators. Underwriting is dominated by power, cooling and obsolescence risk.',
      },
      {
        k: 'Mixed-Use and Land',
        v: 'Considered only within development or opportunistic briefs where entitlement, phasing and exit optionality can be tested. Raw land is not held as a speculative core position.',
      },
    ],
  },
  {
    id: 'underwriting',
    variant: 'dark',
    eyebrow: 'Underwriting Standards',
    title: 'A strategy is only as good',
    titleEm: 'as its downside case.',
    intro:
      'We underwrite to the business plan the investor can actually execute, then test what happens if the plan takes longer or costs more than expected.',
    cards: [
      {
        title: 'Rent and vacancy stress',
        desc: 'In-place rents are compared with submarket comparables, and vacancy is stress-tested against supply in the pipeline rather than the trailing average.',
      },
      {
        title: 'Debt service and coverage',
        desc: 'Every plan is tested at the proposed leverage and at a higher rate, with coverage and refinancing risk shown explicitly before a recommendation is made.',
      },
      {
        title: 'Capital expenditure realism',
        desc: 'Renovation, deferred maintenance and leasing costs are budgeted with contingency. Value-add returns that depend on under-costed capital expenditure are rejected.',
      },
      {
        title: 'Exit assumptions',
        desc: 'Exit yields, transaction costs and hold periods are stated and sensitivity-tested. We do not rely on cap-rate compression to make a business plan work.',
      },
      {
        title: 'Sponsor and operator alignment',
        desc: 'Where a local operator or sponsor is involved, we examine track record, co-investment, governance rights and incentive alignment as part of the underwriting.',
      },
      {
        title: 'Downside and liquidity',
        desc: 'Each opportunity is presented with a downside case and an exit-optionality view, so the investor can see what a delayed lease-up or softer market would mean.',
      },
    ],
    quote:
      'The purpose of underwriting is not to justify a purchase. It is to decide whether the investor can live with the downside.',
  },
  {
    id: 'engage',
    variant: 'cta',
    eyebrow: 'Define Your Mandate',
    title: 'Choose the strategy in writing.',
    ctaTitle: 'Put your strategy in writing.',
    ctaEm: 'Then let the market be tested against it.',
    ctaLabel: 'Discuss a Strategy Mandate',
    ctaHref: '/usa/contact',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'How do you choose between core-plus, value-add and opportunistic?',
    answer:
      'The choice follows the investor’s objectives, not a house preference. We look at income requirements, liquidity and hold period, tolerance for execution risk, leverage capacity and tax position, then set the strategy that fits. Once agreed, the strategy is recorded in the written mandate and every opportunity is tested against it.',
  },
  {
    question: 'Do you publish target returns for each strategy?',
    answer:
      'No. Return objectives are set for each mandate in light of the investor’s requirements and the market at the time of underwriting. Publishing generic ranges would be misleading and would not survive contact with a specific asset. Nothing we write promises a return, and all capital is at risk.',
  },
  {
    question: 'What is the difference between value-add and opportunistic?',
    answer:
      'Value-add starts with a functioning income asset and a defined operational or physical improvement plan — renovations, lease-up or repositioning — where the main risk is execution of that plan. Opportunistic typically involves a more fundamental change: a distressed basis, a major repositioning, an entitlement or a ground-up development where outcomes depend more heavily on timing and capital markets.',
  },
  {
    question: 'Which sectors suit which strategies?',
    answer:
      'Multifamily and logistics are the core of most core-plus and value-add mandates. Office is treated selectively, usually within value-add or opportunistic briefs where occupancy and capital expenditure can be analysed honestly. Data centres and ground-up development sit in opportunistic and development mandates because of power, construction and lease-up risk.',
  },
  {
    question: 'Can a single mandate combine several strategies?',
    answer:
      'Yes, where the brief allows it. A family office might hold a core-plus income allocation alongside a ring-fenced value-add sleeve, or a fund might sequence value-add assets into a longer hold. We document each sleeve separately so that capital, risk and reporting do not blur together.',
  },
  {
    question: 'How do you underwrite when an asset is pre-stabilisation?',
    answer:
      'We build the business plan from leases, capital budget, absorption assumptions and financing terms, then stress-test rent, timing and cost. For development, we review entitlement status, construction budget, contingencies, pre-leasing and the capital stack before recommending any commitment. If the downside cannot be described clearly, the opportunity is not ready for a decision.',
  },
  {
    question: 'Does Murivest provide the equity or debt for a strategy?',
    answer:
      'No. Murivest is an advisory and sourcing firm. We help define the strategy, source opportunities and coordinate the process, and we can introduce capital providers through our network where appropriate. We do not lend, guarantee financing or act as a principal in the transaction.',
  },
  {
    question: 'How quickly can a strategy mandate begin?',
    answer:
      'A confidential briefing can usually be arranged within a few business days. Once objectives are clear, a written scope and KYC/AML verification can be completed promptly, after which sourcing begins. Timing for actual acquisitions depends on market supply and the specificity of the brief.',
  },
];

const RELATED = [
  { label: 'Invest Platform', href: '/usa/invest' },
  { label: 'Investment Criteria', href: '/usa/invest/criteria' },
  { label: 'Investor Mandates', href: '/usa/invest/mandates' },
  { label: 'Investment Opportunities', href: '/usa/invest/opportunities' },
  { label: 'Investor Profiles', href: '/usa/investors' },
  { label: '1031 Exchange Advisory', href: '/usa/1031-exchange' },
];

const NOTICE =
  'This page is general information about investment strategy frameworks and is not tax, legal, accounting or investment advice. Strategy descriptions are illustrative and do not promise a return, an IRR, a distribution or a particular outcome. Murivest provides commercial real estate advisory and sourcing on a mandate-only basis under written scope, subject to KYC/AML verification and confidentiality, working alongside the investor’s own licensed US professionals. All real estate investment involves risk, including loss of capital.';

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

export default function StrategiesPage() {
  return (
    <EditorialPage
      eyebrow="Investment Strategies"
      title="Strategy sets the risk."
      titleEm="Discipline sets the outcome."
      description="Core-plus, value-add, opportunistic and development mandates for US commercial real estate — each calibrated to the investor’s income requirements, hold period and tolerance for execution risk."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="Direct answers to the questions investors and their advisers ask when selecting a strategy for a US real estate mandate."
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      jsonLd={jsonLd}
      midCtaAfter={-1}
      primaryLabel="Discuss a Strategy Mandate"
      primaryHref="/usa/contact"
      secondaryLabel="View Investment Criteria"
      secondaryHref="/usa/invest/criteria"
      closingTitle="Choose the strategy."
      closingEm="Then commit only to a written scope."
      closingDescription="Begin with a confidential briefing. We will test the strategy against your objectives, income needs and hold horizon, and document the mandate before sourcing begins."
    />
  );
}
