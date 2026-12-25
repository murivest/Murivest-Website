import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
} from '../../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/sell/portfolio-sales';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Programmatic Portfolio Sales for Commercial Property Owners | Murivest USA';
const DESCRIPTION =
  'Programmatic portfolio exits for US commercial real estate owners: whole-portfolio, tranched or sequenced sales run under one governance umbrella, with consolidated reporting and coordination across buyers, lenders and tax advisers.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'portfolio sales commercial real estate',
    'programmatic portfolio exit',
    'multi-asset property sale USA',
    'sequenced portfolio disposition',
    'sell real estate portfolio',
    'tranche portfolio sale',
    'fund wind down real estate',
    'Murivest portfolio sales',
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
  { name: 'Sell', path: '/usa/sell' },
  { name: 'Portfolio Sales', path: PATH },
];

const STATS = [
  { value: 'Programmatic', label: 'One plan across every asset' },
  { value: 'Whole or Tranched', label: 'Structure chosen from evidence' },
  { value: 'Sequenced', label: 'Closings aligned to tax and debt' },
  { value: 'Consolidated', label: 'One reporting view for the owner' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'programmatic',
    eyebrow: 'Programmatic Exits',
    title: 'A portfolio should be sold',
    titleEm: 'like a portfolio.',
    variant: 'editorial',
    paragraphs: [
      'When an owner holds several commercial properties, the individual sale is the wrong unit of planning. Assets compete for the same management attention, the same buyer relationships and, in a fund or family portfolio, the same tax calendar. Sold ad hoc, the portfolio leaks value through duplicated preparation, inconsistent pricing and poorly timed closings.',
      'Murivest’s portfolio-sales practice treats the exit as a programme: diagnose every asset, segment by liquidity and tax profile, choose the right structure for each tranche and run the whole thing under one governance and reporting umbrella. The owner sees a single plan, a single status report and a single accountable principal.',
      'This is not a one-size-fits-all block sale. Some assets belong in a competitive whole-portfolio process, some in a tranche with similar properties, some sold individually over time and some retained or recapitalised. The programme decides which is which, and in what order.',
    ],
    atAGlance:
      'A portfolio-sales mandate suits owners of two to twenty-plus commercial assets — funds nearing term, family offices simplifying legacy holdings, institutions pruning non-core assets or sponsors preparing for succession. Every mandate is fee-based under written scope, subject to KYC/AML verification and confidentiality, and coordinated with the owner’s tax counsel, lenders and licensed brokers.',
  },
  {
    id: 'structuring-options',
    eyebrow: 'Structuring Options',
    title: 'Five ways to run',
    titleEm: 'a portfolio exit.',
    intro:
      'The right structure depends on asset commonality, buyer depth, tax attributes and how quickly the owner needs liquidity.',
    variant: 'cards',
    cards: [
      {
        tag: 'One buyer',
        title: 'Whole-Portfolio Sale',
        desc: 'A single transaction with one buyer. Efficient and clean, suited to portfolios with a shared market, asset type and operating platform — though buyers may price size or complexity risk.',
      },
      {
        tag: 'Packages',
        title: 'Tranched Sale',
        desc: 'Assets grouped into two or three packages by geography, asset class or buyer profile. Widens the buyer universe and reduces single-buyer concentration risk while keeping the process manageable.',
      },
      {
        tag: 'One programme',
        title: 'Asset-by-Asset Programme',
        desc: 'Sequential single-asset sales under one programme manager. Maximises competition per asset and allows tax and debt timing to be managed, at the cost of a longer duration.',
      },
      {
        tag: 'Sequenced',
        title: '1031-Sequenced Exit',
        desc: 'Closings ordered so each exchange has its own realistic 45-day identification and 180-day closing window, with a replacement acquisition plan agreed with the qualified intermediary.',
      },
      {
        tag: 'Retain & recap',
        title: 'Partial Sale or Recapitalisation',
        desc: 'Sell selected assets or a non-controlling interest, or bring in a partner to fund the next phase. Preserves exposure to the assets the owner believes in most.',
      },
      {
        tag: 'Staged',
        title: 'Staged JV or Fund Wind-Down',
        desc: 'For funds or partnerships nearing term, a staged disposal plan aligned with investor obligations, distribution waterfalls and any asset-level refinancing needs.',
      },
    ],
  },
  {
    id: 'sequencing-matrix',
    eyebrow: 'Sequencing Matrix',
    title: 'The order of closings is',
    titleEm: 'a financial decision.',
    intro:
      'The table compares the common sequencing models. It is illustrative and should be tailored with tax counsel and lenders for each portfolio.',
    variant: 'table',
    table: {
      caption: 'Exhibit A · Portfolio Sequencing Models',
      sideNote: 'Indicative · tax and debt dependent',
      columns: ['Model', 'How it works', 'Best suited to', 'Key risk'],
      rows: [
        ['Parallel whole-portfolio', 'All assets marketed and sold to one buyer in a single closing', 'Common-market, common-asset-type portfolios', 'Buyer concentration and portfolio discount'],
        ['Parallel tranches', 'Two or three packages marketed simultaneously to different buyer groups', 'Mixed portfolios with distinct asset clusters', 'Management bandwidth and diligence overlap'],
        ['Waterfall sequence', 'Assets sold one after another in a planned order', 'Tax-sensitive owners and 1031 exchanges', 'Market drift over a long programme'],
        ['Largest-first', 'Anchor asset sold first to set price and buyer interest', 'Portfolios with one dominant asset', 'A failed anchor delays the rest'],
        ['Smallest-first', 'Smaller assets sold first to generate early liquidity and proof', 'Owners needing early cash and market validation', 'Time spent on low-value assets'],
      ],
      note: 'Illustrative only. Sequencing affects 1031 identification deadlines, debt payoff and defeasance, state withholding and investor distributions. Murivest does not provide tax or legal advice; the sequence should be approved with your tax counsel and lenders before launch.',
    },
  },
  {
    id: 'programme-calendar',
    eyebrow: 'The Programme Calendar',
    title: 'From diagnosis to',
    titleEm: 'final closing.',
    intro:
      'A programme runs on a shared calendar with clear milestones. Each asset is tracked from diagnosis through closing in the same reporting framework.',
    variant: 'steps',
    steps: [
      {
        step: '01',
        title: 'Diagnose & Segment',
        desc: 'Review every asset’s financials, debt, leases, capex and title position, and segment by liquidity, buyer depth, readiness and tax attributes.',
      },
      {
        step: '02',
        title: 'Design the Programme',
        desc: 'Choose structures for each tranche, agree the sequence and timetable, set pricing bands, and align with lenders, tax counsel and any qualified intermediary.',
      },
      {
        step: '03',
        title: 'Prepare & Launch Tranche One',
        desc: 'Build materials and data rooms, agree buyer lists and launch the first tranche under NDA. No buyer sees asset detail before qualification.',
      },
      {
        step: '04',
        title: 'Run, Learn & Adjust',
        desc: 'Use buyer feedback and pricing evidence from early tranches to refine later launches. The sequence can move if the evidence warrants it.',
      },
      {
        step: '05',
        title: 'Close, Report & Recycle',
        desc: 'Coordinate closings, lender payoffs, escrow and any 1031 replacement timing. Provide a consolidated closing report and lessons for the next tranche.',
      },
    ],
  },
  {
    id: 'governance-reporting',
    eyebrow: 'Governance & Reporting',
    title: 'How a programme is kept',
    titleEm: 'under control.',
    variant: 'kv',
    rows: [
      {
        k: 'One accountable principal',
        v: 'A single senior principal owns the programme and the owner relationship across every asset, buyer and workstream. There is one point of escalation for the owner and its advisers.',
      },
      {
        k: 'Consolidated status reporting',
        v: 'One report covers each asset’s stage, buyer activity, diligence items, offers, exceptions and next decisions — by exception, not a sea of updates.',
      },
      {
        k: 'Conflict and conduct management',
        v: 'If a buyer or capital source approaches multiple assets, we disclose it and manage the information flow. We decline mandates where conflicts cannot be managed cleanly.',
      },
      {
        k: 'Confidentiality across assets',
        v: 'Buyers receive only the information relevant to the asset or tranche they are considering. Owner identity and portfolio-level detail are shared only with consent.',
      },
      {
        k: 'Tax, lender and counsel coordination',
        v: 'We align closings with 1031 deadlines, loan assumptions or payoffs, defeasance and state or FIRPTA withholding requirements alongside your counsel and lenders.',
      },
      {
        k: 'Fees and licences documented',
        v: 'Programme fees, per-asset success fees, expenses and any licensed-broker or co-brokerage compensation are set out in the mandate letter before launch.',
      },
    ],
  },
  {
    id: 'boundaries',
    eyebrow: 'Boundaries',
    title: 'What a portfolio programme',
    titleEm: 'cannot promise.',
    variant: 'dark',
    paragraphs: [
      'No structure guarantees that a portfolio will sell at a particular aggregate price or on a particular timetable. A programme can improve preparation, buyer reach and sequencing discipline, but it cannot control interest rates, buyer financing, lease events or the market’s appetite for aggregation.',
      'We also cannot make tax consequences disappear. Sequencing can make an exchange more manageable; it cannot make a taxable sale tax-free. Your tax counsel must model the programme’s after-tax outcomes before any asset is launched.',
    ],
    cards: [
      {
        title: 'No Aggregate Price Guarantee',
        desc: 'Pricing bands are advisory views based on evidence. Buyers and markets determine realised proceeds.',
      },
      {
        title: 'No Tax Outcome Guarantee',
        desc: 'We do not provide tax advice. 1031 qualification, withholding and recapture depend on facts and rules your tax counsel must confirm.',
      },
      {
        title: 'No Securities Activity',
        desc: 'Murivest does not offer or sell securities. Any fund interest or securities offering is made only by appropriately licensed and registered parties.',
      },
    ],
    quote:
      'A portfolio is sold once to the buyer and once to the calendar. The programme has to win both.',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What is a programmatic portfolio sale?',
    answer:
      'It is a coordinated exit of multiple commercial properties under one plan and one accountable adviser — deciding which assets to sell together, which to sell separately and in what order, then running every tranche to a common standard with consolidated reporting.',
  },
  {
    question: 'Should I sell my portfolio as a whole or in tranches?',
    answer:
      'It depends on how similar the assets are, how the buyer universe is structured and how tax and debt deadlines interact. Similar assets in one market often suit a whole-portfolio or single-tranche sale; mixed portfolios usually benefit from splitting into two or three packages or a sequenced programme. We model the options.',
  },
  {
    question: 'Can a portfolio sale be structured as a 1031 exchange?',
    answer:
      'Yes, but each closing can start its own 45-day identification and 180-day closing clock, and the identification rules must be managed across multiple relinquished properties. Sequencing closings with your tax counsel and qualified intermediary makes it workable. Murivest coordinates the real estate process and does not provide tax advice.',
  },
  {
    question: 'How long does a portfolio programme take?',
    answer:
      'A whole-portfolio sale can close in three to six months from mandate. A tranched or asset-by-asset programme often runs nine to eighteen months depending on the number of assets, documentation readiness and market conditions. Timelines are indicative and not guaranteed.',
  },
  {
    question: 'What information will buyers expect at the first stage?',
    answer:
      'A portfolio summary by asset — location, type, size, occupancy and headline income — followed under NDA by asset-level rent rolls, operating statements, leases, title, environmental and capex information in a controlled data room. We reconcile the summary to source records before release.',
  },
  {
    question: 'How do you handle assets in the portfolio that are not ready to sell?',
    answer:
      'We separate them from the launch tranche. Some are held back for preparation, some are recapitalised and some may be retained. A programme is designed to avoid letting one weak asset hold back the sale of the stronger ones.',
  },
  {
    question: 'Do you coordinate with our fund investors or partners?',
    answer:
      'We coordinate with the owner, its counsel and advisers. Where a fund or partnership has investor reporting or consent obligations, we provide the transaction information the manager needs to meet them, subject to confidentiality and appropriate disclosure.',
  },
  {
    question: 'How are portfolio programme fees structured?',
    answer:
      'Typically a programme retainer for diagnosis, design and management, plus a success fee per asset sold or on aggregate proceeds. All fees, expenses, co-brokerage and any third-party compensation are set out in the mandate letter before launch.',
  },
];

const RELATED = [
  { label: 'Sell Hub', href: '/usa/sell' },
  { label: 'Investment Sales', href: '/usa/sell/investment-sales' },
  { label: 'Disposition Advisory', href: '/usa/sell/disposition' },
  { label: 'Portfolio Sales (Owners)', href: '/usa/owners/portfolio-sales' },
  { label: '1031 Exchange', href: '/usa/1031-exchange' },
];

const NOTICE =
  'This page is general information and is not tax, legal, accounting, valuation or investment advice. Murivest provides mandate-based commercial real estate advisory and sourcing, working alongside the owner’s own tax counsel, lenders and licensed US professionals. Sequencing models and tables are illustrative only. Transactions are subject to written scope, KYC/AML verification, confidentiality and market conditions, and no aggregate price, tax outcome, timing or closing is guaranteed.';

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

export default function SellPortfolioSalesPage() {
  return (
    <EditorialPage
      eyebrow="Sell · Portfolio Sales"
      title="A portfolio should be sold"
      titleEm="like a portfolio."
      description="Murivest runs programmatic portfolio exits for US commercial real estate owners — diagnosing every asset, choosing whole, tranched or sequenced structures and managing buyers, lenders and tax calendars under one accountable programme and one consolidated report."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="Your portfolio is not"
      closingEm="a stack of listings."
      closingDescription="Bring us the asset schedule and your objectives in confidence. We will map the exit structures, the likely buyer universe and the sequencing implications before you commit."
      primaryLabel="Request a Portfolio Briefing"
      primaryHref="/usa/contact"
      secondaryLabel="Submit a Portfolio"
      secondaryHref="/usa/submit-a-deal"
      jsonLd={jsonLd}
      midCtaAfter={3}
      midCtaTitle="One plan, one principal,"
      midCtaEm="one report across every asset."
      midCtaLabel="Discuss Your Portfolio"
      midCtaHref="/usa/contact"
    />
  );
}
