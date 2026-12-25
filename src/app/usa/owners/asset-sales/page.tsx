import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
} from '../../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/owners/asset-sales';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Strategic Asset Sales for Commercial Property Owners | Murivest USA';
const DESCRIPTION =
  'Single-asset disposition advisory for US commercial property owners: positioning, buyer targeting, confidential marketing and negotiation — mandate-based and coordinated with licensed brokers and your advisers.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'asset sale advisory commercial real estate',
    'sell commercial building USA',
    'single asset disposition',
    'owner representation sale',
    'confidential property sale',
    'off-market asset sale',
    'commercial real estate exit',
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
  { name: 'Asset Sales', path: PATH },
];

const STATS = [
  { value: '1 Asset', label: 'Focused execution' },
  { value: '3 Tiers', label: 'Buyer universe screened' },
  { value: 'NDA First', label: 'No identity before consent' },
  { value: 'Written Scope', label: 'Fees and process agreed' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'brief',
    eyebrow: 'The Disposition Brief',
    title: 'One asset. One process.',
    titleEm: 'No distractions.',
    variant: 'editorial',
    paragraphs: [
      'A single commercial asset is a concentrated bet, and its sale is a concentrated process. Every week of avoidable marketing delay, every poorly qualified buyer and every unanswered diligence request costs the owner leverage. The asset-sales mandate exists to remove those leaks.',
      'We start by understanding why the asset exists in the portfolio and what the owner needs from its sale: a clean exit, a fixed closing date, a tax-deferred rollover or a partial interest retention. That objective shapes the buyer list, the pricing strategy and the pace of the campaign.',
      'Murivest runs the sell-side as an adviser. Where state licensing rules require a broker to market or negotiate the sale, we coordinate with a licensed professional and keep the owner’s interests at the centre of the process.',
    ],
    atAGlance:
      'An asset-sales mandate is appropriate for a single stabilised, value-add or transitional commercial property — office, industrial, retail, multifamily, self-storage, hospitality or a net-leased asset — where the owner wants a disciplined, confidential route to market. We do not guarantee price or timing; we commit to preparation, process and transparency.',
  },
  {
    id: 'positioning',
    eyebrow: 'Position Before Price',
    title: 'The work that happens',
    titleEm: 'before the teaser.',
    intro:
      'Buyers price what they can verify. Positioning is the discipline of making the asset legible to the buyer most likely to pay for it.',
    variant: 'editorial',
    paragraphs: [
      'Before any buyer sees the asset, we build the evidence base: a reconciled operating history, a clear capital plan, a defensible rent roll and a view on where the asset sits against comparable transactions. Where the story depends on a lease-up, a renovation or a re-tenanting plan, we stress-test it with the assumptions a buyer’s investment committee will apply.',
      'Positioning also means deciding who the asset is for. A core buyer will pay for duration and credit; a value-add buyer will pay for upside; an owner-occupier will pay for fit. Each requires a different narrative, a different data room emphasis and a different approach.',
    ],
    cards: [
      {
        title: 'Underwriting Review',
        desc: 'A buyer-side quality review of income, expenses, capex and lease rollover, with the sensitivities an investment committee will run.',
      },
      {
        title: 'Valuation Positioning',
        desc: 'A defensible pricing range grounded in comparable sales and capital-markets conditions — not an aspirational number that stalls the process.',
      },
      {
        title: 'Preparation Checklist',
        desc: 'Title, survey, environmental, zoning, leases, service contracts and entity documents assembled and gap-checked before launch.',
      },
    ],
  },
  {
    id: 'buyers',
    eyebrow: 'Buyers & Their Math',
    title: 'Every buyer pays for a different thing.',
    intro:
      'A credible sale process reaches the right three or four buyer types — not every name on a mailing list.',
    variant: 'cards',
    cards: [
      {
        tag: 'Private capital',
        title: 'High-Net-Worth & Family Offices',
        desc: 'Often fastest and most flexible on structure. Sensitive to price per unit or per square foot, condition and management intensity.',
      },
      {
        tag: 'Institutional',
        title: 'Funds, REITs & Syndicators',
        desc: 'Underwrite to a target return and a defined hold. Require institutional reporting, clean title and credible third-party reports.',
      },
      {
        tag: 'User',
        title: 'Owner-Occupiers',
        desc: 'For special-use or partial-vacancy assets, a user may pay above investment value — but needs speed and certainty of possession.',
      },
      {
        tag: 'Exchange & Income',
        title: '1031 & Net-Lease Buyers',
        desc: 'Motivated by tax deferral or durable income. Deadlines can work in the seller’s favour when replacement needs are known.',
      },
      {
        tag: 'Operator',
        title: 'Regional Operators',
        desc: 'Value-add sponsors with local scale who can price operational upside and move quickly when the business plan is clear.',
      },
      {
        tag: 'Cross-border',
        title: 'International Investors',
        desc: 'Require coordinated FIRPTA, entity and banking preparation. A disciplined process protects timing where withholding applies.',
      },
    ],
  },
  {
    id: 'timeline',
    eyebrow: 'The Campaign Timeline',
    title: 'A process measured in weeks,',
    titleEm: 'not months of drift.',
    intro:
      'Timelines are indicative and depend on asset class, documentation readiness and market conditions. What matters is that each gate is agreed before the next begins.',
    variant: 'steps',
    steps: [
      {
        step: 'Wk 1–2',
        title: 'Brief & Scope',
        desc: 'Confidential briefing, fee agreement, KYC/AML verification and assembly of the preliminary information pack.',
      },
      {
        step: 'Wk 2–4',
        title: 'Prepare & Position',
        desc: 'Underwriting review, valuation range, buyer tiering and preparation of the teaser, executive summary and data room index.',
      },
      {
        step: 'Wk 4–7',
        title: 'Confidential Outreach',
        desc: 'Buyers contacted individually under NDA. Qualified parties receive the summary and are invited to inspect and indicate interest.',
      },
      {
        step: 'Wk 7–10',
        title: 'Indicative Offers & Selection',
        desc: 'Offers compared on price, certainty, diligence posture and closeability — not headline number alone.',
      },
      {
        step: 'Wk 10–16',
        title: 'Diligence & Closing',
        desc: 'Buyer diligence managed to timetable, purchase agreement negotiated with counsel and closing coordinated with the lender and escrow agent.',
      },
    ],
  },
  {
    id: 'sensitivity',
    eyebrow: 'Pricing Sensitivity',
    title: 'Small assumptions,',
    titleEm: 'large consequences.',
    intro:
      'A simple exhibit showing why an extra two weeks of preparation can matter more than a 2% asking-price premium.',
    variant: 'table',
    table: {
      caption: 'Exhibit A · Illustrative Value Sensitivity',
      sideNote: 'Illustrative arithmetic only',
      columns: ['Variable', 'Base case', 'Adverse case', 'Value effect'],
      rows: [
        ['Stabilised NOI', '$1,200,000', '$1,100,000', '−$1.6m at 6.25% cap'],
        ['Cap rate', '6.25%', '6.75%', '−$1.6m on same NOI'],
        ['Rent roll leakage', '2% vacancy', '5% vacancy', '−$576k of annual income'],
        ['Deferred capex', 'None known', '$450,000 identified', '−$450k to price'],
        ['Diligence period', '30 days', '75 days', 'Financing and market risk'],
      ],
      note: 'Illustrative only; not a valuation or forecast. Figures are simple arithmetic at a 6.25% capitalisation rate on $1.2m NOI and are not a promise of value. A buyer will apply its own underwriting, financing costs and risk premium. Owners should obtain independent valuation advice where required.',
    },
  },
  {
    id: 'confidentiality',
    eyebrow: 'Confidentiality & Compliance',
    title: 'A controlled process protects value.',
    variant: 'kv',
    rows: [
      {
        k: 'No disclosure without consent',
        v: 'The asset is not named in any external communication until the owner approves the approach list and the messaging.',
      },
      {
        k: 'NDA-gated materials',
        v: 'Teasers and financial summaries are released only after a prospective buyer signs a confidentiality agreement and returns basic entity and KYC information.',
      },
      {
        k: 'Controlled data room',
        v: 'Diligence materials are shared through a permissioned data room with access logs, watermarking where appropriate and staged release of sensitive documents.',
      },
      {
        k: 'Clear role delineation',
        v: 'Murivest’s advisory role, any licensed broker’s role and the owner’s counsel and tax advisers are documented so responsibilities and compensation are unambiguous.',
      },
      {
        k: 'Written mandate and fees',
        v: 'Scope, retainer, success fee and expense policy are agreed before launch; no fee is earned unless the mandate letter says so.',
      },
    ],
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'Should I sell my commercial property off-market or through a public listing?',
    answer:
      'It depends on the asset and the owner’s objectives. A controlled off-market approach suits assets where confidentiality matters, where the buyer universe is narrow and identifiable, or where a public campaign would weaken negotiating leverage. A broader marketed process may be appropriate for assets with wide appeal and competitive tension. We often run a confidential phase first and widen only if the evidence supports it.',
  },
  {
    question: 'How long does it take to sell a commercial property?',
    answer:
      'Preparation typically takes two to four weeks, buyer outreach four to eight weeks, and diligence and closing a further four to ten weeks depending on financing and complexity. Illiquid or special-use assets take longer. Timelines are indicative only; market conditions and buyer financing are outside anyone’s control.',
  },
  {
    question: 'How do you find buyers for my asset?',
    answer:
      'We build a targeted list by buyer type — private capital, institutional funds, owner-occupiers, 1031 and net-lease buyers, regional operators and cross-border investors — screened for dry powder, mandate fit and track record. Each approach is made individually under NDA rather than through a mass mailing.',
  },
  {
    question: 'Can I sell only part of my interest?',
    answer:
      'Yes. Partial-interest sales, preferred-equity structures or a recapitalisation alongside a partial sell-down can achieve liquidity without a full exit. These structures require careful legal documentation and partner consents, and are usually best evaluated together with your counsel and tax adviser.',
  },
  {
    question: 'Will the sale trigger tax?',
    answer:
      'A sale of appreciated US real property will generally have tax consequences, including potential depreciation recapture and, for certain owners, withholding. A 1031 exchange may defer federal gain where the conditions are met and the proceeds are reinvested in like-kind US real property. Murivest does not provide tax advice; your tax counsel should model the position before you commit to a process.',
  },
  {
    question: 'What happens if my loan has a prepayment penalty or defeasance?',
    answer:
      'Many CMBS and some portfolio loans carry defeasance or yield-maintenance obligations that can materially affect net proceeds. We obtain a payoff estimate and loan-document review early, and factor the cost into pricing and buyer selection — including whether the buyer can assume the loan.',
  },
  {
    question: 'Do you require exclusivity?',
    answer:
      'A written mandate typically grants exclusivity for the defined scope and period in exchange for Murivest committing senior resource to the process. We do not ask for exclusivity before scope and fees are agreed, and any existing broker relationships are disclosed and addressed in the mandate letter.',
  },
  {
    question: 'What if my asset is not ready for market?',
    answer:
      'We frequently advise owners to wait while a lease is signed, a capital project is completed or a loan is addressed. If the asset is not ready, we will say so and set out what would need to change. A delayed sale is often more valuable than a discounted one.',
  },
];

const RELATED = [
  { label: 'Owners Hub', href: '/usa/owners' },
  { label: 'Portfolio Sales', href: '/usa/owners/portfolio-sales' },
  { label: 'Recapitalization', href: '/usa/owners/recapitalization' },
  { label: 'Investment Sales', href: '/usa/sell/investment-sales' },
  { label: 'Disposition Advisory', href: '/usa/sell/disposition' },
];

const NOTICE =
  'This page is general information and is not tax, legal, accounting or investment advice. Murivest provides mandate-based commercial real estate advisory and sourcing, working alongside the owner’s own advisers and licensed US professionals. Valuations shown are illustrative only. Transactions are subject to written scope, KYC/AML verification, confidentiality and market conditions, and no price, timing or outcome is guaranteed.';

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

export default function AssetSalesPage() {
  return (
    <EditorialPage
      eyebrow="Owners · Asset Sales"
      title="A single asset deserves"
      titleEm="a disciplined exit."
      description="Murivest advises owners on the strategic sale of individual US commercial properties — positioning the asset before it reaches the market, targeting the buyers most likely to pay for it and running a confidential process from briefing to closing."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="Every asset has a buyer."
      closingEm="The work is reaching the right one."
      closingDescription="Share the asset profile in confidence. We will give you an honest view of readiness, pricing range and process before you commit to anything."
      primaryLabel="Request a Confidential Briefing"
      primaryHref="/usa/contact"
      secondaryLabel="Submit an Asset"
      secondaryHref="/usa/submit-a-deal"
      jsonLd={jsonLd}
      midCtaAfter={2}
      midCtaTitle="Positioning is not a brochure."
      midCtaEm="It is the evidence a buyer can underwrite."
      midCtaLabel="Discuss Your Asset"
      midCtaHref="/usa/contact"
    />
  );
}
