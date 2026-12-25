import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
} from '../../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/sell/investment-sales';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Single-Asset Investment Sales — Sell a Commercial Property | Murivest USA';
const DESCRIPTION =
  'Single-asset investment sales for US commercial property owners: underwriting review, confidential buyer outreach, diligence management and negotiation to closing — mandate-based and coordinated with licensed US brokers.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'single asset investment sales',
    'sell commercial property USA',
    'commercial real estate investment sales',
    'single asset disposition',
    'confidential property marketing',
    'off-market building sale',
    'sell office industrial retail property',
    'Murivest investment sales',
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
  { name: 'Investment Sales', path: PATH },
];

const STATS = [
  { value: 'Single Asset', label: 'Focused execution' },
  { value: '6 Buyer Tiers', label: 'Targeted, not mass-marketed' },
  { value: 'NDA-Gated', label: 'Asset detail after qualification' },
  { value: 'Written Scope', label: 'Roles and fees documented' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'single-asset',
    eyebrow: 'Single-Asset Sales',
    title: 'One building.',
    titleEm: 'Every detail matters.',
    variant: 'editorial',
    paragraphs: [
      'A single-asset sale has nowhere to hide. There is no portfolio to average out a weak asset, no sister property to distract a buyer and no second chance at a first impression. Every lease, expense line, capital item and title exception will be read by someone whose job is to find the discount.',
      'Murivest’s single-asset investment sales mandate is built for that reality. We prepare the asset to survive buyer-side underwriting, position it around the thesis that actually drives value, and run a confidential process that reaches the small group of buyers most likely to pay for it.',
      'The mandate covers the full execution: underwriting review, value positioning, preparation of the teaser, executive summary and data room, buyer outreach under NDA, management of tours and Q&A, offer comparison, negotiation support and coordination through diligence and closing. Where state law requires a licensed US real estate broker, we coordinate with one and keep roles and compensation transparent.',
    ],
    atAGlance:
      'A single-asset investment sales mandate is right when the decision to sell has been made and the asset is ready, or nearly ready, for market. If the owner is still weighing timing or alternatives, Disposition Advisory is the better starting point. Both mandates are fee-based, subject to written scope, KYC/AML verification and confidentiality.',
  },
  {
    id: 'buyer-universe',
    eyebrow: 'The Buyer Universe',
    title: 'Who pays for what —',
    titleEm: 'and how they behave.',
    intro:
      'Different buyers underwrite different things. A credible process targets the tiers whose economics actually fit the asset.',
    variant: 'cards',
    cards: [
      {
        tag: 'Speed & flexibility',
        title: 'Private Capital & Family Offices',
        desc: 'Often the most decisive buyers for mid-market assets. Price off yield and story, can structure flexibly and move quickly when the file is clean.',
      },
      {
        tag: 'Scale & certainty',
        title: 'Institutional Funds & REITs',
        desc: 'Deep capital and disciplined underwriting. Require institutional reporting, clean title and third-party reports, and can pay a premium for durable income.',
      },
      {
        tag: 'Tax deferral',
        title: '1031 & Exchange Buyers',
        desc: 'Deadline-driven buyers with proceeds to deploy. Particularly active in multifamily, net lease and small industrial assets — and often willing to move fast.',
      },
      {
        tag: 'Operations',
        title: 'Regional Operators & Value-Add Sponsors',
        desc: 'Price operational upside — lease-up, renovation, re-tenanting — and can outbid core buyers where the business plan is credible and the basis is right.',
      },
      {
        tag: 'Possession',
        title: 'Owner-Occupiers & Users',
        desc: 'For special-use or partly vacant assets, a user may pay above investment value for fit and control, usually requiring speed and certainty of possession.',
      },
      {
        tag: 'Global',
        title: 'Cross-Border Investors',
        desc: 'Useful for assets with international appeal, subject to FIRPTA coordination, entity structure and banking readiness before closing.',
      },
    ],
  },
  {
    id: 'marketing-architecture',
    eyebrow: 'Marketing Architecture',
    title: 'A confidential campaign,',
    titleEm: 'stage by stage.',
    intro:
      'Each phase has a deliverable and a decision gate. Owners know exactly where the process stands and what happens next.',
    variant: 'table',
    table: {
      caption: 'Exhibit A · Single-Asset Process Architecture',
      sideNote: 'Indicative timeline · asset-dependent',
      columns: ['Phase', 'Activity', 'Deliverable', 'Gate'],
      rows: [
        ['1 · Mandate & data gathering', 'Scope, KYC, document collection, adviser coordination', 'Signed mandate and information request list', 'Owner sign-off'],
        ['2 · Underwriting review', 'Financial reconciliation, lease review, capex and debt analysis', 'Buyer-grade underwriting summary and risk register', 'Pricing range agreed'],
        ['3 · Positioning & materials', 'Narrative, teaser, executive summary, data room build', 'Approved marketing package and buyer list', 'Owner approves materials and list'],
        ['4 · Confidential outreach', 'Individual NDA-gated approaches to targeted tiers', 'Buyer interest log, tours and Q&A tracking', 'Indicative offers received'],
        ['5 · Offer comparison', 'Price, certainty, diligence posture, financing and closeability', 'Offer comparison memo with recommendation', 'Buyer selected / counter'],
        ['6 · Diligence & closing', 'Diligence coordination, purchase agreement negotiation, closing checklist', 'Executed agreement and closing statement', 'Closing'],
      ],
      note: 'Illustrative only. Timelines and deliverables are tailored to the asset, documentation readiness and market conditions. Murivest does not guarantee that a buyer, offer or closing will be achieved.',
    },
  },
  {
    id: 'pricing',
    eyebrow: 'Pricing Discipline',
    title: 'What a small cap-rate move',
    titleEm: 'does to proceeds.',
    intro:
      'The exhibit shows why pricing conversations should be about evidence and ranges, not a single anchoring number. Illustrative arithmetic only.',
    variant: 'table',
    table: {
      caption: 'Exhibit B · Illustrative NOI Capitalisation Sensitivity',
      sideNote: 'Illustrative arithmetic · not a valuation',
      columns: ['Scenario', 'NOI', 'Cap rate', 'Indicative value'],
      rows: [
        ['Buyer A · core pricing', '$1,200,000', '5.75%', '$20.87m'],
        ['Buyer B · core-plus', '$1,200,000', '6.25%', '$19.20m'],
        ['Buyer C · value-add basis', '$1,200,000', '6.75%', '$17.78m'],
        ['NOI downside · 5% leakage', '$1,140,000', '6.25%', '$18.24m'],
        ['Value loss · 25 bps cap expansion', '$1,200,000', '6.50%', '$18.46m'],
      ],
      note: 'Illustrative arithmetic only; not an appraisal, valuation or forecast. Values are NOI divided by the stated capitalisation rate and ignore transaction costs, capex, debt and taxes. Buyer pricing will differ. Owners should obtain independent valuation and tax advice before deciding a price.',
    },
  },
  {
    id: 'process-compliance',
    eyebrow: 'Process & Compliance',
    title: 'How the mandate is run.',
    variant: 'kv',
    rows: [
      {
        k: 'Buyer confidentiality',
        v: 'No buyer receives the asset identity or financials until an NDA is signed and basic KYC/AML is cleared. The owner approves the approach list and the materials before launch.',
      },
      {
        k: 'Owner updates',
        v: 'Written status updates at an agreed cadence cover buyer activity, tours, questions, risks and decisions required. A senior principal is available for calls throughout.',
      },
      {
        k: 'Data room discipline',
        v: 'Diligence documents are hosted in a permissioned data room with access logs. Sensitive material is released in stages and watermarked where appropriate.',
      },
      {
        k: 'Licensed brokerage coordination',
        v: 'Where a licensed US real estate broker is required by state law, we coordinate with one and disclose the commission and role split to the owner in advance.',
      },
      {
        k: 'Negotiation with counsel',
        v: 'We advise on commercial terms and negotiate alongside the owner’s counsel, who drafts and reviews the purchase agreement. We do not provide legal or tax advice.',
      },
      {
        k: 'Fees in writing',
        v: 'Retainer, success fee, expense policy and any co-brokerage are set out in the mandate letter. No fee is earned unless the mandate says so.',
      },
    ],
  },
  {
    id: 'boundaries',
    eyebrow: 'Boundaries',
    title: 'What we commit to —',
    titleEm: 'and what we cannot.',
    variant: 'dark',
    paragraphs: [
      'We commit to a rigorous, confidential process, honest pricing advice and a senior principal who stays accountable from mandate to closing. We do not commit to a particular price, a closing date or a specific buyer. Those outcomes depend on the market, the asset and third-party decisions we do not control.',
      'We also do not provide legal, tax, accounting, environmental or valuation advice, and we do not offer or sell securities. Your own advisers should review any transaction before you sign.',
    ],
    cards: [
      {
        title: 'No Price Guarantee',
        desc: 'Pricing ranges are evidence-based advisory views, not appraisals or promises of proceeds.',
      },
      {
        title: 'No Buyer Guarantee',
        desc: 'We cannot guarantee that a qualified buyer will emerge or that an offer will close on the terms offered.',
      },
      {
        title: 'No Securities Activity',
        desc: 'Murivest does not offer or sell securities. Any securities offering is made only by appropriately licensed and registered parties.',
      },
    ],
    quote:
      'A clean file does not guarantee a higher price. It guarantees that price, not diligence, is what the negotiation is about.',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What is a single-asset investment sales mandate?',
    answer:
      'It is a mandate to prepare and execute the sale of one commercial property — underwriting review, positioning, confidential buyer outreach, diligence coordination and negotiation through closing. It is appropriate once the owner has decided to sell and the asset is ready or nearly ready for market.',
  },
  {
    question: 'Should I start with disposition advisory or investment sales?',
    answer:
      'If you are still deciding whether, when or how to sell, begin with Disposition Advisory. If the decision to sell is made and you want execution, an Investment Sales mandate is the direct route. We are happy to advise which fits at the first briefing.',
  },
  {
    question: 'How do you find buyers for my building?',
    answer:
      'We build a targeted list across six buyer tiers — private capital, institutions, 1031 buyers, regional operators, owner-occupiers and cross-border investors — screened for mandate fit, capital availability and track record. Each is approached individually under NDA, not through a mass mailing.',
  },
  {
    question: 'Will my sale be public?',
    answer:
      'Only if you agree. Most single-asset mandates run as confidential, targeted processes under NDA. If a broader competitive campaign is warranted, we agree the scope, materials, timing and permitted channels with you in advance.',
  },
  {
    question: 'How long does the process take?',
    answer:
      'Typically eight to sixteen weeks from mandate to closing for a prepared asset, depending on documentation readiness, buyer financing, diligence and negotiation. Illiquid or special-use assets can take longer. Timelines are indicative only.',
  },
  {
    question: 'What if my asset needs work before it goes to market?',
    answer:
      'We will tell you. Sometimes a lease, a capital repair or a reconciled financial statement adds more value than the delay costs; sometimes the market rewards selling as-is. We test the options with you and, if a sale is not yet advisable, we will say so.',
  },
  {
    question: 'Does Murivest act as the licensed broker on the deal?',
    answer:
      'Murivest provides advisory and sourcing services and does not hold itself out as a licensed US real estate broker. Where brokerage services are required by state law, we coordinate with an appropriately licensed broker and disclose the role and compensation to the owner before launch.',
  },
  {
    question: 'How is an investment sales mandate priced?',
    answer:
      'Fees are agreed in writing in the mandate letter and typically comprise a retainer for preparation plus a success fee payable on closing. Any co-brokerage, third-party or licensed-broker compensation is disclosed in advance.',
  },
];

const RELATED = [
  { label: 'Sell Hub', href: '/usa/sell' },
  { label: 'Disposition Advisory', href: '/usa/sell/disposition' },
  { label: 'Portfolio Sales', href: '/usa/sell/portfolio-sales' },
  { label: 'Asset Sales (Owners)', href: '/usa/owners/asset-sales' },
  { label: 'Brokerage & Investment Sales', href: '/usa/brokerage/investment-sales' },
];

const NOTICE =
  'This page is general information and is not tax, legal, accounting, valuation or investment advice. Murivest provides mandate-based commercial real estate advisory and sourcing, working alongside the owner’s own advisers and licensed US professionals. Tables are illustrative arithmetic only and not valuations or forecasts. Transactions are subject to written scope, KYC/AML verification, confidentiality and market conditions, and no price, timing or outcome is guaranteed.';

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

export default function SellInvestmentSalesPage() {
  return (
    <EditorialPage
      eyebrow="Sell · Investment Sales"
      title="One building."
      titleEm="Every detail matters."
      description="Murivest’s single-asset investment sales mandate prepares your US commercial property to survive buyer underwriting, targets the buyer tiers most likely to pay for it and runs a confidential process from NDA-gated outreach through offer selection to closing."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="A buyer can underwrite"
      closingEm="only what your file proves."
      closingDescription="Share the asset profile in confidence. We will give you a candid view of readiness, pricing range and the process the asset needs."
      primaryLabel="Request a Confidential Briefing"
      primaryHref="/usa/contact"
      secondaryLabel="Submit an Asset"
      secondaryHref="/usa/submit-a-deal"
      jsonLd={jsonLd}
      midCtaAfter={2}
      midCtaTitle="Your first meeting is"
      midCtaEm="with a buyer’s diligence list."
      midCtaLabel="Discuss Your Asset"
      midCtaHref="/usa/contact"
    />
  );
}
