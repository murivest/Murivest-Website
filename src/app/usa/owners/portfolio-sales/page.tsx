import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
} from '../../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/owners/portfolio-sales';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Portfolio Sales Advisory for Commercial Real Estate Owners | Murivest USA';
const DESCRIPTION =
  'Multi-asset portfolio disposition advisory for US commercial real estate owners: whole-portfolio, split-portfolio and tax-sequenced exits coordinated across assets, markets and buyers on a confidential mandate basis.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'portfolio sale commercial real estate',
    'multi-asset disposition advisory',
    'sell property portfolio USA',
    '1031 portfolio exchange',
    'portfolio exit strategy',
    'commercial real estate portfolio sale',
    'off-market portfolio disposition',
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
  { name: 'Owners', path: '/usa/owners' },
  { name: 'Portfolio Sales', path: PATH },
];

const STATS = [
  { value: 'Whole or Split', label: 'Structure chosen by evidence' },
  { value: 'Sequenced', label: 'Closings aligned to tax plans' },
  { value: 'One Team', label: 'Across every asset and market' },
  { value: 'NDA-Gated', label: 'Buyers qualified before detail' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'portfolio-as-a-whole',
    eyebrow: 'The Portfolio Mandate',
    title: 'A portfolio is not',
    titleEm: 'a lot of single assets.',
    variant: 'editorial',
    paragraphs: [
      'Selling ten assets one at a time multiplies cost, management distraction and market exposure. Selling them as a single block can hand the buyer a discount for size, concentration or perceived complexity. The right answer is rarely at either extreme, which is why we treat a portfolio as its own strategic problem.',
      'Our first task is to understand what the portfolio is for: a legacy estate being simplified, a fund reaching the end of its term, a sponsor preparing for succession, or an owner seeking a tax-deferred transition into a different asset class. Each objective implies a different structure and timetable.',
      'We then segment the assets by liquidity, buyer depth and tax characteristics. Some belong in a competitive single-asset process; some are stronger aggregated with neighbours or sister assets; some should be retained or recapitalised rather than sold. The portfolio plan sets out which is which before anything comes to market.',
    ],
    atAGlance:
      'A portfolio-sales mandate typically applies to portfolios of two to twenty-plus commercial properties across one or more states — multifamily, industrial, retail, office, self-storage or mixed portfolios. We evaluate whole-portfolio, split-portfolio, asset-by-asset and partial-sale structures, and we coordinate tax-deferred sequencing with your tax counsel and qualified intermediary where a 1031 exchange is intended.',
  },
  {
    id: 'structures',
    eyebrow: 'Exit Structures',
    title: 'Four ways to take a portfolio to market.',
    intro:
      'The structure determines the buyer universe, the documentation burden and the tax outcome. We compare all four before recommending one.',
    variant: 'cards',
    cards: [
      {
        tag: 'Single transaction',
        title: 'Whole-Portfolio Sale',
        desc: 'One buyer, one purchase agreement, one closing. Suits portfolios with scale, a common management platform and a clear institutional buyer universe.',
      },
      {
        tag: 'Tranched',
        title: 'Split-Portfolio Sale',
        desc: 'Assets grouped into two or three packages by geography, asset type or buyer profile, attracting specialist buyers and reducing single-buyer concentration risk.',
      },
      {
        tag: 'Competitive',
        title: 'Asset-by-Asset Programme',
        desc: 'Sequential single-asset sales run under one governance umbrella. Maximises competition per asset and allows tax timing to be managed, at the cost of duration.',
      },
      {
        tag: 'Retain interest',
        title: 'Partial Sale or Recapitalisation',
        desc: 'Sell selected assets or a non-controlling interest, or bring in a partner to fund the next phase. Preserves upside where the owner wishes to stay invested.',
      },
    ],
  },
  {
    id: 'sequencing',
    eyebrow: 'Sequencing & Tax',
    title: 'Order matters as much',
    titleEm: 'as price.',
    intro:
      'Tax attributes differ asset by asset. The sequence in which closings occur can change the net result more than a small difference in headline pricing.',
    variant: 'editorial',
    paragraphs: [
      'Different assets carry different basis, depreciation recapture, suspended losses and state tax exposure. For owners intending to reinvest through a 1031 exchange, each closing starts its own 45-day identification and 180-day closing clock. Running several sales in parallel can collapse the identification window into a scramble; sequencing them deliberately can create room to redeploy proceeds calmly.',
      'We map a portfolio-level calendar with your tax counsel and qualified intermediary: which asset closes first, which exchanges are intended, how much debt must be replaced and which state or cross-border withholding issues need to be cleared before closing. The plan is revisited at every decision gate.',
      'For non-US owners, FIRPTA withholding and entity structure need to be resolved before the first closing, not during diligence. Murivest coordinates with specialist counsel on those questions; we do not provide tax or legal advice ourselves.',
    ],
  },
  {
    id: 'diligence',
    eyebrow: 'Portfolio Diligence',
    title: 'Where portfolio deals gain or lose leverage.',
    intro:
      'A single weak asset can reprice an entire portfolio. The sell-side diligence matrix identifies problems before a buyer does.',
    variant: 'table',
    table: {
      caption: 'Exhibit A · Portfolio Diligence Matrix',
      sideNote: 'Indicative · tailor to each portfolio',
      columns: ['Workstream', 'Portfolio-level risk', 'Sell-side preparation'],
      rows: [
        ['Financial consolidation', 'Inconsistent reporting across assets and entities', 'Normalised portfolio schedule reconciled to each asset'],
        ['Asset-level quality', 'One or two underperformers dragging value', 'Segmented pricing with a credible plan for weaker assets'],
        ['Lease rollover', 'Clustered expirations across the portfolio', 'Tenancy schedule and leasing pipeline by asset'],
        ['Debt & defeasance', 'Loan prepayment or defeasance eroding proceeds', 'Payoff and assumption analysis for each facility'],
        ['Title & surveys', 'Entity boundaries, easements and shared access', 'Title and survey gap review across all parcels'],
        ['Environmental', 'Historic industrial use or recognised conditions', 'Phase I register and remediation status by property'],
        ['State tax & withholding', 'Multi-state sale and non-US owner exposure', 'Counsel-led review before launch and at closing'],
        ['Property management', 'Transition risk from in-house or affiliated manager', 'Management handover plan and service contracts'],
      ],
      note: 'Illustrative only. Scope varies with portfolio composition, ownership structure and jurisdiction. Murivest coordinates workstreams with the owner, counsel and technical consultants and does not provide legal, tax, engineering or environmental advice.',
    },
  },
  {
    id: 'buyers',
    eyebrow: 'Buyer Universe',
    title: 'Who buys portfolios — and why.',
    variant: 'kv',
    rows: [
      {
        k: 'Institutional funds',
        v: 'Seek scale, diversification and a common operating platform. Sensitive to aggregate price per unit or square foot, rollover profile and financing capacity. Usually require a full data room and a firm financing plan.',
      },
      {
        k: 'REITs and core vehicles',
        v: 'Price for durability of income and asset quality. Strongest for stabilised, net-leased or core-plus portfolios in major metros; may be less competitive for fragmented secondary-market assets.',
      },
      {
        k: 'Value-add sponsors',
        v: 'Underwrite operational upside across a group of assets. Often the deepest buyers for portfolios needing capital and management attention, provided the business plan is credible at portfolio level.',
      },
      {
        k: 'Family offices and private groups',
        v: 'May buy a whole portfolio or a carve-out for long-term income and succession planning. Can be flexible on structure and timing but require direct access to decision-makers.',
      },
      {
        k: '1031 and fractional buyers',
        v: 'For individual assets within a split portfolio, exchange buyers and DST or TIC structures can provide a useful marginal bid — with securities and tax complexity that must be managed by licensed professionals.',
      },
    ],
  },
  {
    id: 'governance',
    eyebrow: 'Governance & Process',
    title: 'One mandate. Many closings.',
    titleEm: 'No gaps.',
    variant: 'dark',
    paragraphs: [
      'Portfolio processes fail when accountability fragments. Murivest keeps a single mandate, a single senior principal and a single reporting cadence across every asset, buyer and workstream. Owners and their advisers see one consolidated status report rather than a patchwork of broker updates.',
      'We also plan for the likely friction: a failed closing, a buyer requesting a retrade, a lender slowing consent, or a tax deadline moving. Each decision gate identifies the fallback — whether that is substituting an asset in the transaction, resequencing closings or pausing the programme.',
    ],
    cards: [
      {
        title: 'Consolidated Reporting',
        desc: 'One status view across offers, diligence, financing and closing by asset and by buyer.',
      },
      {
        title: 'Fallback Planning',
        desc: 'Backup buyers, re-sequencing options and tax-deadline protection identified before they are needed.',
      },
      {
        title: 'Compliance Discipline',
        desc: 'KYC/AML on every counterparty, written mandates, disclosed roles and NDA-gated data rooms.',
      },
    ],
    quote:
      'A portfolio is sold twice: once to the buyer, and once to the tax calendar. Both must close.',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'Should I sell my portfolio as a whole or asset by asset?',
    answer:
      'There is no universal answer. A whole-portfolio sale shines when the assets share a market, asset type and management platform, and when institutional buyers can underwrite the package without a size discount. A split or asset-by-asset route often delivers stronger pricing when assets differ widely, when buyer universes are specialist, or when tax sequencing matters. We model both and show the trade-offs.',
  },
  {
    question: 'Can a portfolio sale be structured as a 1031 exchange?',
    answer:
      'Yes, but it is more complex than a single-asset exchange. Each closing may start its own 45-day identification and 180-day closing clock, and the identification rules must be managed across multiple relinquished properties. Sequencing closings with your tax counsel and qualified intermediary can make the exchange workable. Murivest coordinates the real estate process; it does not provide tax advice.',
  },
  {
    question: 'How long does a portfolio sale take?',
    answer:
      'A whole-portfolio sale can close in three to six months from mandate; an asset-by-asset programme can run a year or more depending on the number of properties. Timelines depend on documentation readiness, financing, purchase agreement negotiation and market conditions. We publish a milestone schedule in the mandate letter.',
  },
  {
    question: 'Will a buyer pay less for a portfolio than for individual assets?',
    answer:
      'Sometimes. Aggregated packages can attract a size or complexity discount, especially where assets are heterogeneous or require significant capital. Other times a portfolio commands a premium because it offers immediate scale and diversification. Testing the market confidentially through a targeted group of buyers is the only reliable way to know.',
  },
  {
    question: 'Can I retain some assets and sell others?',
    answer:
      'Yes. A partial sale or split portfolio is common where the owner wants to keep core holdings or assets with long-term tax or estate value. We can run the retained assets through a recapitalisation or hold them while the saleable assets go to market.',
  },
  {
    question: 'What information will buyers expect at the first stage?',
    answer:
      'At first stage, a summary of the portfolio by asset: location, type, unit or square-foot count, occupancy, headline income and a high-level capital plan. Detailed rent rolls, operating statements, leases, title and environmental reports follow under NDA in a controlled data room. We prepare the summary only after it has been reconciled to source records.',
  },
  {
    question: 'How do you handle offshore or non-US owners in a portfolio sale?',
    answer:
      'Non-US owners need FIRPTA withholding, entity and treaty positioning addressed before closing, and potentially state-level withholding as well. We coordinate with specialist tax counsel and the escrow agent so withholding certificates or exceptions are obtained without derailing the closing timetable.',
  },
  {
    question: 'How are portfolio mandate fees structured?',
    answer:
      'Fees depend on the structure and number of assets. We typically agree a retainer for preparation and programme management, plus a success fee per asset or on aggregate proceeds. All fees, expense allocations and any licensed-broker commissions are set out in the mandate letter before launch and disclosed to buyers where relevant.',
  },
];

const RELATED = [
  { label: 'Owners Hub', href: '/usa/owners' },
  { label: 'Asset Sales', href: '/usa/owners/asset-sales' },
  { label: 'Recapitalization', href: '/usa/owners/recapitalization' },
  { label: '1031 Exchange', href: '/usa/1031-exchange' },
  { label: 'Portfolio Sales (Sell)', href: '/usa/sell/portfolio-sales' },
];

const NOTICE =
  'This page is general information and is not tax, legal, accounting or investment advice. Murivest provides mandate-based commercial real estate advisory and sourcing, working alongside the owner’s own tax counsel, qualified intermediary, lenders and licensed US professionals. Transactions are subject to written scope, KYC/AML verification, confidentiality and market conditions, and no price, timing or outcome is guaranteed.';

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

export default function OwnersPortfolioSalesPage() {
  return (
    <EditorialPage
      eyebrow="Owners · Portfolio Sales"
      title="A portfolio exit is"
      titleEm="an orchestration."
      description="Murivest advises owners on the sale of multi-asset commercial real estate portfolios — deciding whether to sell whole, split or sequentially, preparing every asset to a common standard and coordinating buyers, lenders and tax advisers across each closing."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="Your portfolio is not a listing."
      closingEm="It is a plan with a sequence."
      closingDescription="Bring us the asset schedule and your objectives in confidence. We will map the exit structures, the likely buyer universe and the sequencing implications before you commit."
      primaryLabel="Request a Confidential Briefing"
      primaryHref="/usa/contact"
      secondaryLabel="Submit a Portfolio"
      secondaryHref="/usa/submit-a-deal"
      jsonLd={jsonLd}
      midCtaAfter={3}
      midCtaTitle="Price is negotiated once."
      midCtaEm="Sequencing is decided before launch."
      midCtaLabel="Discuss Your Portfolio"
      midCtaHref="/usa/contact"
    />
  );
}
