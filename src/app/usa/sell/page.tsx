import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
} from '../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/sell';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Sell Commercial Real Estate in the USA | Murivest';
const DESCRIPTION =
  'Murivest’s US sell-side practice for commercial real estate owners: disposition advisory, single-asset investment sales and portfolio sales — mandate-based, confidential and coordinated with licensed US brokers and your advisers.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'sell commercial real estate USA',
    'sell commercial property United States',
    'disposition advisory commercial real estate',
    'investment sales single asset',
    'portfolio sales real estate',
    'off-market property sale',
    'commercial real estate exit',
    'Murivest sell USA',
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
  { name: 'Sell', path: PATH },
];

const STATS = [
  { value: '3 Mandates', label: 'Disposition, investment sales, portfolios' },
  { value: 'NDA-Gated', label: 'Buyers qualified before detail' },
  { value: 'Adviser-Coordinated', label: 'Counsel, tax, QI and lenders aligned' },
  { value: 'Written Scope', label: 'Roles and fees agreed up front' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'sell-standard',
    eyebrow: 'The Sell-Side Standard',
    title: 'Selling is not listing.',
    titleEm: 'It is a controlled process.',
    variant: 'editorial',
    paragraphs: [
      'The difference between an average outcome and a strong one is usually visible before an asset ever reaches a buyer. It is in the reconciliation of the rent roll, the honesty of the capex plan, the credibility of the price guidance and the precision of the buyer list. By the time a teaser is sent, most of the value has already been created or lost.',
      'Murivest’s US sell-side practice exists to do that work properly. We represent owners of single assets, portfolios and owner-occupied property, and we help them decide not just how to sell, but whether to sell at all. Sometimes the honest answer is to hold, recapitalise or wait while a lease is signed.',
      'We accept sell-side mandates under a written scope, with KYC/AML verification and confidentiality from the first conversation. Where state law requires a licensed US real estate broker to market or negotiate the sale, we coordinate with one and keep our advisory role and compensation transparent.',
    ],
    atAGlance:
      'A Murivest sell-side engagement can cover strategic disposition advice, single-asset investment sales execution or a multi-asset portfolio sale. Live process, buyer lists and fees are agreed in writing for each mandate. Murivest does not guarantee price, timing or a closing, and does not provide tax or legal advice.',
  },
  {
    id: 'three-mandates',
    eyebrow: 'Three Sell Mandates',
    title: 'Choose the route the',
    titleEm: 'evidence supports.',
    intro:
      'Most owners approach us thinking about a sale. We help them decide which type of sale — or whether a different route entirely — serves their objectives.',
    variant: 'cards',
    cards: [
      {
        tag: 'Strategy first',
        title: 'Disposition Advisory',
        desc: 'Hold-versus-sell analysis, timing, pricing positioning and process design before an owner commits to market. The right starting point when the decision is still open.',
      },
      {
        tag: 'Single asset',
        title: 'Investment Sales',
        desc: 'Full execution of a single-asset sale — preparation, underwriting review, targeted buyer outreach, diligence management and negotiation through closing.',
      },
      {
        tag: 'Multi-asset',
        title: 'Portfolio Sales',
        desc: 'Programmatic exits for owners with several assets — whole-portfolio, split or sequenced — coordinated across markets, buyers, lenders and tax advisers.',
      },
      {
        tag: 'Retain the asset',
        title: 'Recapitalization',
        desc: 'Not ready to sell? A recapitalisation can release capital, fund a business plan or resolve a maturity while keeping ownership intact.',
      },
      {
        tag: 'Occupier stays',
        title: 'Sale-Leaseback',
        desc: 'Owner-occupiers can monetise mission-critical property while remaining in place under a long-term lease built around the business.',
      },
      {
        tag: 'Deferred transition',
        title: '1031 Exchange',
        desc: 'Selling to reinvest? We source replacement US multifamily apartments and govern the 45-day and 180-day deadlines alongside your QI and tax counsel.',
      },
    ],
  },
  {
    id: 'which-route',
    eyebrow: 'Choosing the Route',
    title: 'A simple comparison.',
    intro:
      'The table is a starting guide, not a recommendation. The right route depends on the asset, the basis, the ownership entity and the owner’s objectives.',
    variant: 'table',
    table: {
      caption: 'Exhibit A · Sell-Side Mandates Compared',
      sideNote: 'Indicative · each mandate tailored',
      columns: ['Route', 'Best suited to', 'Scope', 'Typical emphasis'],
      rows: [
        ['Disposition Advisory', 'Owners still weighing whether, when or how to sell', 'Analysis, pricing, timing and process design', 'Decision support and option analysis'],
        ['Investment Sales', 'A single stabilised or transitional asset ready for market', 'Preparation, buyer targeting, marketing and execution', 'Competitive confidential process'],
        ['Portfolio Sales', 'Owners of multiple assets or a fund nearing term', 'Programme design, sequencing and multi-asset execution', 'Coordination and tax sequencing'],
        ['Recapitalization', 'Owners wanting liquidity or funding without a full sale', 'Capital structuring, sourcing and negotiation', 'Retaining ownership and upside'],
        ['Sale-Leaseback', 'Owner-occupiers tied to a mission-critical property', 'Feasibility, buyer sourcing, lease and sale negotiation', 'Tenant credit and lease economics'],
        ['1031 Exchange', 'Sellers intending to reinvest in like-kind US property', 'Replacement sourcing and deadline governance', '45/180-day discipline'],
      ],
      note: 'Illustrative only and not tax or investment advice. Route selection should consider after-tax outcomes, financing, estate planning and risk tolerance with your own advisers.',
    },
  },
  {
    id: 'timing',
    eyebrow: 'Timing the Exit',
    title: 'When to start —',
    titleEm: 'and what to do first.',
    intro:
      'The best time to begin is usually earlier than owners expect. Preparation does not commit you to a sale; it makes any decision better informed.',
    variant: 'steps',
    steps: [
      {
        step: '01',
        title: 'Confidential Briefing',
        desc: 'Share the asset, ownership, debt, basis and objectives. We outline the realistic options and what preparation each requires — with no obligation.',
      },
      {
        step: '02',
        title: 'Readiness Review',
        desc: 'We identify gaps in financial, legal, physical and environmental documentation, and set out a plan to close them before any buyer sees the asset.',
      },
      {
        step: '03',
        title: 'Positioning & Pricing',
        desc: 'We build a defensible value range from market evidence and agree the buyer tiers and process design with you and your advisers.',
      },
      {
        step: '04',
        title: 'Written Mandate',
        desc: 'Scope, fees, exclusions, confidentiality and any licensed-broker role are documented. KYC/AML verification is completed before outreach begins.',
      },
      {
        step: '05',
        title: 'Execution',
        desc: 'We run the confidential process from buyer outreach through diligence, negotiation and closing, keeping you informed at every decision gate.',
      },
    ],
  },
  {
    id: 'standard',
    eyebrow: 'Our Sell-Side Standard',
    title: 'What you should expect',
    titleEm: 'from a sell-side adviser.',
    variant: 'kv',
    rows: [
      {
        k: 'Candour before marketing',
        v: 'We tell you what the market is likely to pay and what needs fixing before it will pay it. A comfortable number that stalls the process is not a service.',
      },
      {
        k: 'Confidentiality by default',
        v: 'Your identity, the asset and your motivation are shared only under NDA with counterparties who have been KYC/AML screened and approved by you.',
      },
      {
        k: 'One senior point of accountability',
        v: 'A senior principal owns the mandate and the relationship from first briefing to closing statement. You will not be handed to a junior team.',
      },
      {
        k: 'Transparent economics',
        v: 'Fees, expenses, co-brokerage and any third-party compensation are documented in the mandate letter before launch and disclosed where relevant.',
      },
      {
        k: 'Adviser-coordinated execution',
        v: 'We work with your counsel, tax adviser, lender and, where relevant, qualified intermediary so the sale fits the plan it is meant to serve.',
      },
      {
        k: 'No outcome guarantees',
        v: 'We commit to preparation and process. Price, timing and close certainly depend on markets and buyers and are never promised.',
      },
    ],
  },
  {
    id: 'boundaries',
    eyebrow: 'Boundaries',
    title: 'What we will not do',
    titleEm: 'to win or keep a mandate.',
    variant: 'dark',
    paragraphs: [
      'We will not quote a valuation we cannot defend, promise a closing date we do not control, or recommend a sale where a recapitalisation or hold is clearly better for the owner. We will not take a mandate we are not qualified to run, and we will not accept undisclosed compensation from any party.',
      'We do not provide legal, tax, accounting or valuation advice, and we do not offer or sell securities. Those functions belong with your own licensed advisers, and we coordinate with them throughout.',
    ],
    cards: [
      {
        title: 'No Price Guarantees',
        desc: 'Any pricing view is an advisory opinion based on evidence at the time. It is not an appraisal or a promise of proceeds.',
      },
      {
        title: 'No Securities Activity',
        desc: 'Murivest does not offer or sell securities or operate a pooled vehicle. Any securities offering is made by licensed and registered parties.',
      },
      {
        title: 'No Hidden Fees',
        desc: 'Every fee and any co-brokerage or referral arrangement is disclosed in writing before work begins.',
      },
    ],
    quote:
      'The right adviser is the one who tells you not to sell when the numbers say hold.',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'How do I start selling my commercial property with Murivest?',
    answer:
      'Begin with a confidential briefing. Share the asset, ownership, debt and objectives, and we will outline the realistic routes — sale, recapitalisation, hold or exchange — and what preparation each requires. There is no obligation and no fee for the initial conversation.',
  },
  {
    question: 'Which page should I use for my situation?',
    answer:
      'If you are still deciding whether or how to sell, start with Disposition Advisory. If you are ready to sell a single asset, see Investment Sales. If you own several assets or a portfolio, see Portfolio Sales. Owners of owner-occupied property may also want to review Sale-Leaseback.',
  },
  {
    question: 'Does Murivest act as a licensed real estate broker?',
    answer:
      'Murivest provides mandate-based advisory and sourcing and does not hold itself out as a licensed US real estate broker. Where state law requires a licensed broker to market or negotiate the sale, we coordinate with an appropriately licensed professional and disclose roles and compensation.',
  },
  {
    question: 'Will my property be marketed publicly?',
    answer:
      'Only if that is what you and the evidence support. Many of our mandates begin as confidential, targeted processes under NDA. Where a broader campaign is appropriate, we agree the scope, materials and timing with you in advance.',
  },
  {
    question: 'How long does it take to sell a commercial property?',
    answer:
      'Preparation typically takes two to four weeks, outreach four to eight weeks and diligence to closing a further four to ten weeks depending on financing and complexity. Timelines vary widely with asset type, market and buyer, and are never guaranteed.',
  },
  {
    question: 'Can I sell part of my portfolio or keep an interest?',
    answer:
      'Yes. Partial sales, split portfolios, seller financing, leasebacks and recapitalisations can all be structured where they serve a genuine objective. These routes require careful legal and tax advice from your own advisers.',
  },
  {
    question: 'What happens with tax when I sell?',
    answer:
      'A sale of appreciated US real property generally has tax consequences, including potential depreciation recapture and, for certain owners, withholding. A 1031 exchange may defer federal gain where the conditions are met. Murivest does not provide tax advice; your tax counsel should model the position before you commit to a process.',
  },
  {
    question: 'How is Murivest compensated on a sell-side mandate?',
    answer:
      'Fees are agreed in writing and are typically a retainer for preparation plus a success fee on closing. Any licensed-broker commission, co-brokerage or third-party compensation is disclosed in the mandate letter before launch.',
  },
];

const RELATED = [
  { label: 'Disposition Advisory', href: '/usa/sell/disposition' },
  { label: 'Investment Sales', href: '/usa/sell/investment-sales' },
  { label: 'Portfolio Sales', href: '/usa/sell/portfolio-sales' },
  { label: 'Owners Hub', href: '/usa/owners' },
  { label: '1031 Exchange', href: '/usa/1031-exchange' },
];

const NOTICE =
  'This page is general information and is not tax, legal, accounting, valuation or investment advice. Murivest provides mandate-based commercial real estate advisory and sourcing, working alongside the owner’s own advisers and licensed US professionals. Murivest does not offer or sell securities. Transactions are subject to written scope, KYC/AML verification, confidentiality and market conditions, and no price, timing or outcome is guaranteed.';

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

export default function SellPage() {
  return (
    <EditorialPage
      eyebrow="Sell — United States"
      title="Selling is not listing."
      titleEm="It is a controlled process."
      description="Murivest’s US sell-side practice helps commercial real estate owners decide whether, when and how to sell — then runs the chosen route with confidentiality and discipline, from disposition strategy through single-asset and portfolio execution."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="Before you go to market,"
      closingEm="decide what you are actually solving for."
      closingDescription="Begin with a confidential briefing on your asset or portfolio. We will outline the realistic options, the preparation required and the process that fits."
      primaryLabel="Request a Confidential Briefing"
      primaryHref="/usa/contact"
      secondaryLabel="Submit an Asset"
      secondaryHref="/usa/submit-a-deal"
      jsonLd={jsonLd}
      midCtaAfter={2}
      midCtaTitle="A sale is a decision,"
      midCtaEm="not a default."
      midCtaLabel="Discuss Your Options"
      midCtaHref="/usa/contact"
    />
  );
}
