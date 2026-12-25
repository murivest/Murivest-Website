import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
  type EditorialStat,
} from '../../components/EditorialPage';

const BASE = 'https://murivest.com';
const PATH = '/usa/invest/criteria';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Investment Criteria | US Commercial Real Estate | Murivest';
const DESCRIPTION =
  'Institutional investment criteria for US commercial real estate: sector-specific underwriting parameters, market selection, financial gates and written acquisition briefs for mandate-led investors.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'US commercial real estate investment criteria',
    'institutional real estate underwriting',
    'commercial real estate acquisition brief',
    'real estate investment parameters',
    'sector underwriting criteria',
    'family office real estate criteria',
    'private equity real estate criteria',
    'mandate-based real estate advisory',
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
  { name: 'Criteria', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: '6 Sectors', label: 'Sector-specific criteria frameworks' },
  { value: '8 Gates', label: 'Underwriting tests in every brief' },
  { value: '40+ Markets', label: 'Metro coverage across the US' },
  { value: 'Written Brief', label: 'Criteria agreed before sourcing begins' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'overview',
    eyebrow: 'Criteria Before Sourcing',
    title: 'A criterion is a decision made',
    titleEm: 'before the deal arrives.',
    paragraphs: [
      'Most mispriced acquisitions are not the product of a bad building. They are the product of an undefined brief: a buyer who never quite settled what yield was acceptable, which markets were in scope, how much capital expenditure was tolerable or how debt would be replaced. When the opportunity arrives, every one of those questions becomes an argument, and the argument is usually settled by momentum.',
      'Murivest writes investment criteria into a formal acquisition brief before sourcing begins. The brief is deliberately specific: sectors in and out of scope, target and secondary markets, lot and unit size, going-in yield bands, leverage parameters, hold period, capital expenditure tolerance and exit assumptions. It is calibrated to the investor’s strategy — core-plus, value-add, opportunistic or development — and to the constraints of the capital behind it.',
      'Criteria do not exist to narrow the search for its own sake. They exist so that a recommendation can be tested, a rejection can be defended, and an investment committee can see exactly which standard an opportunity was measured against. Where an exception is worth making, it is made in writing and priced accordingly.',
    ],
    atAGlance:
      'An acquisition brief is the written translation of an investor’s strategy into measurable tests: sector, market, asset quality, income, leverage, capital expenditure, counterparty and exit. Murivest prepares the brief with the principal, then screens and underwrites every opportunity against it.',
  },
  {
    id: 'sectors',
    variant: 'table',
    eyebrow: 'Sector Parameters',
    title: 'Six sectors,',
    titleEm: 'six different tests.',
    intro:
      'The same headline yield means different things in an apartment community and a data centre. Criteria are therefore written sector by sector, with the metrics that actually drive risk in each.',
    table: {
      caption: 'Exhibit A · Sector criteria at a glance',
      sideNote: 'Typical parameters only; calibrated per brief',
      columns: ['Sector', 'Typical profile', 'Primary tests', 'Commonly out of scope'],
      rows: [
        ['Multifamily', 'Core-plus, value-add, development', 'Occupancy, rent roll quality, capex per unit, agency debt fit', 'Heavy student, fragmented condo regimes'],
        ['Industrial', 'Core-plus, value-add', 'Clear height, loading, tenant credit, reversion to market', 'Obsolete single-load stock, weak power'],
        ['Logistics', 'Core-plus, development', 'Rent benchmark, supply pipeline, tenant concentration, site access', 'Speculative sites without utility capacity'],
        ['Office', 'Value-add, opportunistic', 'WALT, rollover schedule, capex to reposition, submarket vacancy', 'Assets with no credible capex path'],
        ['Retail', 'Core-plus, value-add', 'Grocery anchor, necessity sales, lease structure, trade-area depth', 'Enclosed malls without redevelopment case'],
        ['Data Centres', 'Opportunistic, development', 'Contracted power, interconnection, lease term, obsolescence risk', 'Sites without power or offtake path'],
      ],
      note:
        'Sector summaries describe typical mandate parameters only. They are not a promise of income, capital outcome or exit proceeds. Every brief is calibrated to the individual investor, strategy and market at the time of engagement.',
    },
  },
  {
    id: 'gates',
    variant: 'cards',
    eyebrow: 'The Eight Gates',
    title: 'Every opportunity passes',
    titleEm: 'the same eight gates.',
    intro:
      'Gates are applied in sequence. A failure at any gate ends the review, and the reason is recorded against the brief so that the investor can see what was rejected and why.',
    cards: [
      {
        tag: '01 · Market',
        title: 'Location and market depth',
        desc: 'Employment breadth, population and household formation, supply pipeline, transaction liquidity and the depth of the buyer and lender universe for the asset type.',
      },
      {
        tag: '02 · Basis',
        title: 'Basis and going-in yield',
        desc: 'Price per unit or per square foot against comparable trades, replacement cost and stabilised rents, together with the going-in yield relative to the brief.',
      },
      {
        tag: '03 · Income',
        title: 'Rent and mark-to-market',
        desc: 'Current rents against submarket comparables, loss-to-lease, concessions, renewal probability and the credibility of the growth assumptions in the business plan.',
      },
      {
        tag: '04 · Tenancy',
        title: 'Tenant and lease profile',
        desc: 'Credit quality, weighted average lease term, rollover concentration, lease structure and the cost of retaining or replacing income at each expiry.',
      },
      {
        tag: '05 · Physical',
        title: 'Capital expenditure and condition',
        desc: 'Roof, envelope, plant, systems and deferred maintenance, tested against an independent capex estimate rather than the seller’s narrative.',
      },
      {
        tag: '06 · Capital',
        title: 'Debt and capital structure',
        desc: 'Loan-to-value, coverage, debt yield, rate risk, refinancing window and lender appetite — including whether agency, bank or debt-fund execution is realistic.',
      },
      {
        tag: '07 · Counterparty',
        title: 'Sponsor and governance',
        desc: 'Track record, alignment, reporting, decision rights and conflicts. Where we act for the investor, the seller or sponsor is assessed with the same scepticism as the asset.',
      },
      {
        tag: '08 · Exit',
        title: 'Exit and liquidity',
        desc: 'The likely buyer pool at the planned hold horizon, terminal yield and capex assumptions, and whether the exit works in a flat or adverse market.',
      },
    ],
  },
  {
    id: 'markets',
    variant: 'editorial',
    eyebrow: 'Market Selection',
    title: 'Markets are chosen',
    titleEm: 'for liquidity and depth.',
    intro:
      'We do not chase national headlines. A market earns a place in a brief when its employment base, supply discipline and capital markets can support the strategy through a full cycle.',
    paragraphs: [
      'Market selection starts with employment. A diversified base — across healthcare, education, technology, logistics, government and professional services — is more durable than a single-industry boom, and it supports rent growth through downturns as well as expansions. We test the top employers, the concentration risk and the pipeline of relocations and expansions.',
      'Supply discipline matters as much as demand. A fast-growing metro with a permissive pipeline can underperform a slower one where new construction is constrained by land, entitlements, cost or geography. We map the competitive set — every delivered and proposed project that could draw from the same renter or tenant pool — before a brief is agreed.',
      'Finally, a market must be financeable and exitable. Depth of debt capital, transparency of transaction evidence and a broad buyer universe are not afterthoughts. They determine whether a good asset can be refinanced at the right moment and sold to more than one bidder.',
    ],
    cards: [
      {
        title: 'Primary metros',
        desc: 'Deep, liquid markets with broad debt and buyer universes. Many are accepted as core-plus and value-add geographies, provided the submarket and basis tests are met.',
      },
      {
        title: 'Secondary and Sun Belt growth cities',
        desc: 'Selected for employment and household formation where supply discipline can be evidenced and lender appetite is present. Submarket, rather than city, drives the decision.',
      },
      {
        title: 'Opportunistic and tertiary',
        desc: 'Considered where a specific thesis — mispriced basis, recapitalisation need, entitlement or redevelopment — supports the additional risk. Never accepted on yield alone.',
      },
    ],
  },
  {
    id: 'benchmarks',
    variant: 'kv',
    eyebrow: 'Financial Benchmarks',
    title: 'Numbers are set',
    titleEm: 'for each brief, not published.',
    intro:
      'We do not publish generic cap-rate or return ranges. Rates, leverage and return thresholds move with the strategy, sector, market and cost of debt, and a headline range would be misleading in most transactions. Instead we document the parameters that apply to the individual brief.',
    rows: [
      {
        k: 'Going-in yield',
        v: 'A target band set by strategy and sector, tested against the trailing and forward net operating income and against comparable transactions. The band is a screen, not a guarantee.',
      },
      {
        k: 'Leverage and debt',
        v: 'Loan-to-value, debt yield and coverage parameters agreed in advance, with a clear view on whether agency, bank, life company or debt-fund execution is appropriate for the asset and hold period.',
      },
      {
        k: 'Hold period and exit',
        v: 'A target horizon and a documented exit case, including terminal yield and capital expenditure assumptions. Where the business plan depends on a single exit scenario, that dependency is stated.',
      },
      {
        k: 'Downside case',
        v: 'Every recommendation includes a sensitivity analysis on rent, occupancy, capital expenditure and exit yield, so the investor can see the downside before committing capital.',
      },
      {
        k: 'Fees and costs',
        v: 'Acquisition costs, financing costs, asset management or operating fees, and our own mandate fees are modelled in full. Nothing material is left outside the underwriting.',
      },
      {
        k: 'What is not promised',
        v: 'No IRR, cash yield or capital multiple is guaranteed. Any projection is an estimate based on stated assumptions, and actual outcomes will differ.',
      },
    ],
  },
  {
    id: 'governance',
    variant: 'dark',
    eyebrow: 'Discipline and Exceptions',
    title: 'A brief can be flexed —',
    titleEm: 'but only in writing.',
    intro:
      'Markets change and exceptional opportunities appear. Our standard is not rigidity; it is that any departure from the brief is explicit, reasoned and accepted by the investor before capital is committed.',
    cards: [
      {
        title: 'Criteria set with the principal',
        desc: 'The brief is agreed with the investor and, where relevant, their advisers and investment committee. It is not written by us in isolation.',
      },
      {
        title: 'Exceptions documented',
        desc: 'If a material test is not met, the exception is identified in the recommendation along with the compensating strength and the additional risk.',
      },
      {
        title: 'No moving goalposts',
        desc: 'Criteria are not quietly revised to fit a favoured asset. Changes to the brief are versioned and dated.',
      },
      {
        title: 'Recommendation or rejection',
        desc: 'Every opportunity presented receives a clear recommendation with reasoning. Opportunities that fail the brief are recorded and not recycled.',
      },
      {
        title: 'Adviser coordination',
        desc: 'Tax, legal, accounting and insurance advice remains with the investor’s own advisers. We provide the commercial criteria and underwriting input they need.',
      },
      {
        title: 'Mandate-only work',
        desc: 'KYC/AML verification, confidentiality terms and written scope precede any asset-level information exchange or engagement.',
      },
    ],
    quote:
      'Good criteria do not stop you buying. They stop you paying for something you did not mean to own.',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What are investment criteria in commercial real estate?',
    answer:
      'Investment criteria are the written parameters an investor sets for the assets they will consider: sector, market, size, asset quality, going-in yield, leverage, capital expenditure tolerance, hold period and exit assumptions. At Murivest they are documented in an acquisition brief before sourcing begins and applied consistently to every opportunity.',
  },
  {
    question: 'Do you publish target cap rates or return thresholds?',
    answer:
      'No. Cap rates, leverage and return thresholds move with strategy, sector, market and cost of debt, so a published range would be misleading. The relevant parameters are set for each investor’s brief and tested against market evidence at the time of each opportunity.',
  },
  {
    question: 'Who sets the criteria — Murivest or the investor?',
    answer:
      'The investor sets the objectives and constraints; we help translate them into measurable tests and advise on what is realistic in current markets. The brief is agreed jointly, and where an investment committee, family adviser or consultant is involved, they are party to it.',
  },
  {
    question: 'Which sectors do you underwrite?',
    answer:
      'We focus on six sectors: multifamily, industrial, logistics, office, retail and data centres. We can consider other asset classes where the investor’s brief calls for them and the transaction can be underwritten properly, but we will decline where we lack the sector capability to advise.',
  },
  {
    question: 'What markets do you cover?',
    answer:
      'We maintain coverage across more than 40 US metropolitan areas, spanning primary markets and selected secondary and Sun Belt growth cities. Market selection within a brief is driven by employment depth, supply discipline, liquidity and financeability rather than by a national headline.',
  },
  {
    question: 'How does debt fit into the criteria?',
    answer:
      'Debt is treated as part of the asset thesis, not a separate negotiation. The brief sets loan-to-value, coverage and debt yield parameters and identifies whether agency, bank, life company or debt-fund execution is realistic for the asset, hold period and exit. We coordinate with the investor’s lender and financing advisers.',
  },
  {
    question: 'What happens if an opportunity fails one of the gates?',
    answer:
      'It is rejected, and the reason is recorded. If a material test is not met but the opportunity is otherwise compelling, we may present it as an exception with the compensating strength and added risk stated explicitly. The investor decides whether to flex the brief; we do not flex it silently.',
  },
  {
    question: 'Are criteria the same as underwriting?',
    answer:
      'No. Criteria are the tests an opportunity must pass to enter detailed review. Underwriting is the fuller analysis of rent, occupancy, capex, debt, tax and exit that follows. Criteria make underwriting efficient; they do not replace it.',
  },
];

const RELATED = [
  { label: 'Investment Strategies', href: '/usa/invest/strategies' },
  { label: 'Investment Criteria', href: '/usa/invest/criteria' },
  { label: 'Investor Mandates', href: '/usa/invest/mandates' },
  { label: 'Investment Opportunities', href: '/usa/invest/opportunities' },
  { label: 'Investor Profiles', href: '/usa/investors' },
  { label: 'Invest Platform', href: '/usa/invest' },
];

const NOTICE =
  'This page is general information about how Murivest defines investment criteria. It is not tax, legal, accounting, investment or securities advice, and nothing here promises a return or an investment outcome. Criteria, underwriting and market views are estimates based on stated assumptions and will change with market conditions. Murivest provides advisory and sourcing services on a mandate-only basis under written scope, subject to KYC/AML verification and confidentiality, alongside the investor’s own licensed US professionals.';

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

export default function CriteriaPage() {
  return (
    <EditorialPage
      eyebrow="Investment Criteria"
      title="The brief decides"
      titleEm="what is worth a second look."
      description="Sector-specific parameters, eight underwriting gates and market tests written into a formal acquisition brief — so every US commercial real estate opportunity is measured against the same institutional standard."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="Direct answers to the questions principals and their advisers ask about how Murivest sets and applies investment criteria."
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      jsonLd={jsonLd}
      midCtaAfter={2}
      midCtaTitle="Draft the brief with us."
      midCtaEm="Then let the criteria do the work."
      midCtaLabel="Request a Criteria Workshop"
      midCtaHref="/usa/contact"
      primaryLabel="Request a Mandate"
      primaryHref="/usa/contact"
      secondaryLabel="Explore Strategies"
      secondaryHref="/usa/invest/strategies"
      closingTitle="Define the standard first."
      closingEm="The right assets follow."
      closingDescription="Begin with a confidential briefing. We will translate your objectives into a written acquisition brief and test the market against it before any commitment is made."
    />
  );
}
