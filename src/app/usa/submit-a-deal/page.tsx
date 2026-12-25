import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
} from '../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/submit-a-deal';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Submit a Commercial Real Estate Opportunity | Murivest USA';
const DESCRIPTION =
  'Submit a US commercial real estate asset, portfolio, development site or capital requirement to Murivest on a confidential basis. Owners, developers, brokers and intermediaries welcome — reviewed against our mandate criteria with no obligation.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'submit a commercial real estate deal',
    'submit property to Murivest',
    'broker opportunity submission USA',
    'sell commercial property privately',
    'submit development site',
    'commercial real estate deal submission',
    'confidential property submission',
    'Murivest submit a deal',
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
  { name: 'Submit a Deal', path: PATH },
];

const STATS = [
  { value: 'Confidential', label: 'Every submission handled privately' },
  { value: 'No Fee to Submit', label: 'No cost to present an opportunity' },
  { value: 'NDA Before Sharing', label: 'With any prospective counterparty' },
  { value: 'KYC/AML', label: 'Before any mandate is signed' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'who',
    eyebrow: 'Who May Submit',
    title: 'Owners, developers,',
    titleEm: 'brokers and advisers.',
    variant: 'editorial',
    paragraphs: [
      'If you own, control or represent a US commercial real estate opportunity that might suit a mandate-based process, we would like to hear about it. We accept submissions from owners and sponsors directly, developers with sites or projects, licensed brokers and intermediaries, and professional advisers acting for clients.',
      'Murivest reviews each submission against its mandate criteria: asset quality, market, size, ownership clarity and readiness to transact. Where an opportunity fits a current owner or capital mandate, we will respond with next steps. Where it does not, we will tell you promptly and keep the details on file with your permission.',
      'There is no charge to submit an opportunity and no obligation on either side. A submission is not a listing agreement and does not grant Murivest any exclusivity or authority to market the asset.',
    ],
    atAGlance:
      'Send the key facts of your opportunity to Murivest through the contact page at /usa/contact, marking the enquiry “Opportunity Submission”. If you are a licensed broker, include your licence details and any existing marketing materials. A member of the deal desk will respond within a reasonable time.',
  },
  {
    id: 'what-to-include',
    eyebrow: 'What to Include',
    title: 'The information we need',
    titleEm: 'to assess an opportunity.',
    intro:
      'A concise, accurate summary is more useful than a glossy deck. The items below are the minimum for an initial review.',
    variant: 'cards',
    cards: [
      {
        tag: 'Property',
        title: 'Asset Overview',
        desc: 'Address or metro, asset type, size (units, square feet or acres), year built, occupancy and a short description of the property and its position in the submarket.',
      },
      {
        tag: 'Numbers',
        title: 'Financial Headline',
        desc: 'Trailing and in-place rental income, operating expenses, net operating income and any capital expenditure history or known deferred maintenance.',
      },
      {
        tag: 'Ownership',
        title: 'Ownership & Authority',
        desc: 'Who owns the asset, the entity structure, who has authority to transact and whether any partner or lender consent is required.',
      },
      {
        tag: 'Debt',
        title: 'Existing Financing',
        desc: 'Loan balance, lender, rate, maturity, prepayment or defeasance terms and whether the loan is assumable. A payoff estimate is helpful but not essential at first.',
      },
      {
        tag: 'Documentation',
        title: 'Readiness Materials',
        desc: 'Any available rent roll, leases, operating statements, title, survey, environmental or zoning reports. Do not send confidential documents until we have an NDA in place if you prefer.',
      },
      {
        tag: 'Objective',
        title: 'Your Objective & Timing',
        desc: 'Whether you are testing the market, preparing a sale, seeking a recapitalisation or seeking a joint-venture partner, and any timing constraints such as a loan maturity or tax deadline.',
      },
    ],
  },
  {
    id: 'screening',
    eyebrow: 'Screening Criteria',
    title: 'How opportunities are assessed.',
    intro:
      'We apply the same criteria to every submission. Being honest about weaknesses at the outset saves time for everyone.',
    variant: 'table',
    table: {
      caption: 'Exhibit A · Initial Screening Criteria',
      sideNote: 'Indicative · every opportunity reviewed on its facts',
      columns: ['Criterion', 'What we look for', 'Common reason for decline'],
      rows: [
        ['Asset type', 'Multifamily, industrial, retail, office, self-storage, net lease, land, special use', 'Assets outside our mandate or expertise'],
        ['Geography', 'Top 50 US metros and secondary growth markets', 'Markets where we lack credible buyer relationships'],
        ['Size', 'Equity requirement from around $2m; asset values from around $5m', 'Too small to support a disciplined process'],
        ['Ownership clarity', 'Clear title, authority and partner position', 'Disputed ownership or unclear authority'],
        ['Readiness', 'Core financial and property information available', 'Owner not ready to provide basic information'],
        ['Price expectation', 'Grounded in comparable transactions and current markets', 'Expectations unsupported by evidence'],
        ['Conduct', 'Willing to follow a confidential, NDA-gated process', 'Refusal to support confidentiality or disclosure'],
      ],
      note: 'Illustrative only. Screening outcomes depend on the individual opportunity, our current mandates and capacity. A decline is not a judgment on asset quality and we do not provide valuation advice as part of the screening.',
    },
  },
  {
    id: 'process',
    eyebrow: 'Submission Process',
    title: 'What happens after',
    titleEm: 'you get in touch.',
    intro:
      'We aim to be clear and prompt at every stage. If an opportunity is not a fit, we will say so rather than leave it in limbo.',
    variant: 'steps',
    steps: [
      {
        step: '01',
        title: 'Initial Submission',
        desc: 'You send the opportunity summary via /usa/contact. Include your role, the asset facts and the best way to reach you. No fee, no obligation and no authority granted.',
      },
      {
        step: '02',
        title: 'Deal Desk Review',
        desc: 'A member of the deal desk reviews the submission against our mandate criteria and, where useful, asks brief follow-up questions or requests a short call.',
      },
      {
        step: '03',
        title: 'Confidential Discussion',
        desc: 'If there is a potential fit, we schedule a confidential call, share any relevant NDA for documents and discuss the owner’s objectives, process and timing.',
      },
      {
        step: '04',
        title: 'Mandate or Referral',
        desc: 'Where we are well placed to help, we propose a written mandate with scope and fees. Where we are not, we say so and, where appropriate, suggest the kind of adviser who may be.',
      },
      {
        step: '05',
        title: 'Qualified Outreach',
        desc: 'For accepted mandates, we complete KYC/AML verification, prepare the materials and approach only qualified counterparties under NDA.',
      },
    ],
  },
  {
    id: 'confidentiality',
    eyebrow: 'Confidentiality & Conduct',
    title: 'How we protect',
    titleEm: 'your information.',
    variant: 'kv',
    rows: [
      {
        k: 'Private by default',
        v: 'Submissions are treated as confidential from the moment they arrive. We do not publish, list or discuss them outside the deal desk without your consent.',
      },
      {
        k: 'NDA before documents',
        v: 'If you wish to share sensitive documents, we will execute a mutual NDA first. Do not send tenant or financial information you are not comfortable sharing before that.',
      },
      {
        k: 'No authority by submission',
        v: 'Submitting an opportunity does not appoint Murivest as your adviser or grant any marketing rights. Any mandate is documented separately and only takes effect when signed.',
      },
      {
        k: 'Clear role where brokers are involved',
        v: 'If you are a licensed broker, we respect your relationship with the owner. Any co-brokerage or referral arrangement is documented in writing and disclosed to the owner.',
      },
      {
        k: 'No guarantee of outcome',
        v: 'We do not guarantee that an opportunity will be accepted, marketed, matched with capital or transacted. Decisions rest on mandate fit and market conditions.',
      },
    ],
  },
  {
    id: 'boundaries',
    eyebrow: 'Boundaries',
    title: 'What a submission is',
    titleEm: 'and is not.',
    variant: 'dark',
    paragraphs: [
      'A submission is the start of a conversation, not a mandate, a valuation, or a commitment by Murivest to market, sell or fund an opportunity. We do not provide investment, valuation, legal or tax advice in response to a submission, and we do not offer or sell securities.',
      'Where an opportunity raises questions of ownership, tax, environmental or legal status, those should be addressed with your own advisers. We will work alongside them if a mandate proceeds.',
    ],
    cards: [
      {
        title: 'Not a Listing Agreement',
        desc: 'Submitting an opportunity does not list it, market it or create any exclusivity or agency relationship.',
      },
      {
        title: 'Not a Valuation',
        desc: 'Any feedback on price expectation is an indicative market view, not an appraisal or valuation opinion.',
      },
      {
        title: 'Not Securities Activity',
        desc: 'Murivest does not offer or sell securities. Any capital raising involving securities must be run by licensed and registered parties.',
      },
    ],
    quote:
      'A good opportunity deserves a prompt, honest answer — even when the answer is no.',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'How do I submit a commercial real estate deal to Murivest?',
    answer:
      'Use the contact page at /usa/contact and mark your enquiry “Opportunity Submission”. Include your role, the asset type and location, headline financials, ownership and debt position, your objective and the best way to reach you. A member of the deal desk will review it and respond.',
  },
  {
    question: 'Who can submit an opportunity?',
    answer:
      'Owners and sponsors, developers, licensed brokers and intermediaries, and professional advisers acting for clients. If you are not the owner or an authorised representative, please tell us your relationship to the opportunity and whether you have authority to share the information.',
  },
  {
    question: 'Is there a fee to submit a deal?',
    answer:
      'No. Submitting an opportunity is free and does not obligate you to enter into a mandate. Fees apply only if Murivest and the owner or sponsor agree a written mandate for a specific engagement.',
  },
  {
    question: 'What happens if Murivest is not interested in my opportunity?',
    answer:
      'We will tell you promptly and honestly. A decline usually reflects mandate fit, size, geography, readiness or current capacity rather than a judgment on the asset. With your permission, we may keep the summary on file for future mandates.',
  },
  {
    question: 'Will you sign an NDA before I share information?',
    answer:
      'Yes. You can share a high-level summary without an NDA, but if you want to provide tenant, financial or other sensitive documents, we will execute a mutual NDA first. We can also use your NDA where appropriate.',
  },
  {
    question: 'Do I need to send a full offering memorandum?',
    answer:
      'No. A concise summary of the asset, financials, ownership, debt and objective is enough for initial review. If an opportunity fits, we will request the additional materials needed for a proper assessment under NDA.',
  },
  {
    question: 'How do brokers get paid if Murivest transacts on an opportunity?',
    answer:
      'Any co-brokerage or referral arrangement is documented in writing and disclosed to the owner before marketing begins. Where a licensed broker is the procuring cause of the transaction, their commission is addressed in the mandate and the purchase agreement.',
  },
  {
    question: 'How long does the review take?',
    answer:
      'Most initial reviews are completed within a few business days, though complex or incomplete submissions may take longer. We will acknowledge receipt and let you know if we need further information.',
  },
];

const RELATED = [
  { label: 'Deal Desk', href: '/usa/deals' },
  { label: 'Owners Hub', href: '/usa/owners' },
  { label: 'Developers Hub', href: '/usa/developers' },
  { label: 'Asset Sales', href: '/usa/owners/asset-sales' },
  { label: 'Contact Murivest USA', href: '/usa/contact' },
];

const NOTICE =
  'This page is general information and is not tax, legal, valuation or investment advice. A submission creates no mandate, agency, exclusivity or brokerage relationship and is subject to review. All engagements are subject to written scope, KYC/AML verification, confidentiality and market conditions. Murivest does not offer or sell securities, and no acceptance, transaction or outcome is guaranteed.';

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

export default function SubmitADealPage() {
  return (
    <EditorialPage
      eyebrow="Submit a Deal"
      title="Bring us the opportunity."
      titleEm="We will give you a straight answer."
      description="Murivest invites owners, developers, brokers and intermediaries to submit US commercial real estate opportunities for confidential review. Tell us the asset, the numbers, the ownership and your objective — no fee, no obligation and no public listing."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="A conversation costs nothing."
      closingEm="A poorly prepared process costs a great deal."
      closingDescription="Send a concise summary of your opportunity through our contact page, marked “Opportunity Submission”. A member of the deal desk will respond with next steps or an honest view."
      primaryLabel="Submit via Contact"
      primaryHref="/usa/contact"
      secondaryLabel="Explore the Deal Desk"
      secondaryHref="/usa/deals"
      jsonLd={jsonLd}
      midCtaAfter={3}
      midCtaTitle="The earlier we see an opportunity,"
      midCtaEm="the more options an owner has."
      midCtaLabel="Contact the Deal Desk"
      midCtaHref="/usa/contact"
    />
  );
}
