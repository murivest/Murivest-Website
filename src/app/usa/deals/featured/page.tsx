import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
} from '../../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/deals/featured';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Featured Commercial Real Estate Deals | Murivest USA';
const DESCRIPTION =
  'Featured US commercial real estate mandates selected by the Murivest deal desk — active opportunities with a clear thesis, prepared materials and owner readiness, shared privately with qualified investors after NDA.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'featured commercial real estate deals',
    'selected real estate mandates',
    'active CRE opportunities USA',
    'qualified investor real estate',
    'institutional real estate deals',
    'off-market property opportunities',
    'commercial property investments',
    'Murivest featured deals',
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
  { name: 'Deals', path: '/usa/deals' },
  { name: 'Featured', path: PATH },
];

const STATS = [
  { value: 'Curated', label: 'A small active selection' },
  { value: 'Owner-Ready', label: 'Materials prepared before release' },
  { value: 'NDA-Gated', label: 'Asset detail after qualification' },
  { value: 'Adviser-Led', label: 'One senior point of contact' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'what-featured-means',
    eyebrow: 'What Featured Means',
    title: 'A short list,',
    titleEm: 'not a catalogue.',
    variant: 'editorial',
    paragraphs: [
      'Every deal desk is tempted to show more. We do the opposite. Featured mandates are the handful of active opportunities that have passed our internal readiness test: a clear investment thesis, a credible owner or sponsor, complete core documentation and a realistic pricing expectation.',
      'Being featured does not mean an opportunity is safe, certain or suitable for every investor. It means the file is prepared well enough for a serious investor to evaluate quickly, and that the owner is genuinely engaged in a transaction. Those qualities are rarer than they should be.',
      'Because mandates move quickly and many are confidential, we do not list individual featured opportunities on this page. Share your criteria in a confidential briefing and we will tell you what is currently available, or nearing release, that fits.',
    ],
    atAGlance:
      'Featured deals are shared privately with investors who have completed a briefing, executed an NDA and cleared KYC/AML verification. Access to any specific mandate remains subject to owner approval. Nothing on this page is an offer to sell or a solicitation to buy any security or property interest.',
  },
  {
    id: 'qualify',
    eyebrow: 'How Mandates Qualify',
    title: 'What a mandate must have',
    titleEm: 'to make the short list.',
    intro:
      'Our deal desk applies the same test to every opportunity, whoever brings it. These are the criteria an owner should expect to be asked about.',
    variant: 'cards',
    cards: [
      {
        tag: 'Clarity',
        title: 'A Defined Thesis',
        desc: 'A simple, defensible reason the asset will perform — location, tenancy, supply constraint, business plan or basis — expressed in numbers rather than adjectives.',
      },
      {
        tag: 'Evidence',
        title: 'Reconciled Financials',
        desc: 'Trailing operating statements that reconcile to the rent roll, a credible budget and a transparent view of capex and deferred maintenance.',
      },
      {
        tag: 'Ownership',
        title: 'Clean Authority',
        desc: 'Clear ownership chain, authority to transact, partner consents and a realistic view of debt prepayment, defeasance or assumption.',
      },
      {
        tag: 'Readiness',
        title: 'Core Documentation',
        desc: 'Title, survey, environmental, zoning, leases and service contracts available or scheduled — with gaps disclosed early rather than discovered in diligence.',
      },
      {
        tag: 'Alignment',
        title: 'Realistic Price',
        desc: 'A pricing expectation grounded in comparable transactions and current capital markets, not anchored to a peak-year valuation.',
      },
      {
        tag: 'Conduct',
        title: 'Owner Engagement',
        desc: 'An owner or sponsor ready to make decisions on a timetable and comfortable with marker checks, NDA and the discipline of a process.',
      },
    ],
  },
  {
    id: 'briefing-pack',
    eyebrow: 'The Briefing Pack',
    title: 'What a qualified investor receives.',
    intro:
      'We share enough to make an informed first decision — and no more than the owner has approved for that stage.',
    variant: 'kv',
    rows: [
      {
        k: 'Executive summary',
        v: 'A two to four page overview: asset description, location, tenancy or occupancy, financial headline, business plan where relevant, key risks and indicative terms.',
      },
      {
        k: 'Financial summary',
        v: 'Historical and in-place operating summary, a rent roll extract and the key assumptions behind any projected figures, clearly labelled as projections.',
      },
      {
        k: 'Market snapshot',
        v: 'Submarket fundamentals, comparable transactions and supply or demand factors relevant to the thesis — with sources.',
      },
      {
        k: 'Risk disclosure',
        v: 'A candid summary of the principal risks and open diligence items. We do not hide known issues to generate interest.',
      },
      {
        k: 'Process & timetable',
        v: 'The offer date, expected diligence period, closing target and the conditions an owner requires of a buyer.',
      },
      {
        k: 'Data room access',
        v: 'Permissioned access to detailed documents following a second-stage NDA or access agreement, with an audit trail of who viewed what.',
      },
    ],
  },
  {
    id: 'access',
    eyebrow: 'Access Process',
    title: 'From enquiry to introduction.',
    intro:
      'Qualification is designed to be respectful of your time. Most investors complete it within a few business days.',
    variant: 'steps',
    steps: [
      {
        step: '01',
        title: 'Investor Briefing',
        desc: 'A short conversation to understand your mandate: asset classes, markets, ticket size, target returns, leverage and hold period.',
      },
      {
        step: '02',
        title: 'NDA & Verification',
        desc: 'Execute a mutual NDA and complete KYC/AML verification. We also confirm professional investor status where the structure requires it.',
      },
      {
        step: '03',
        title: 'Matching & Summary Release',
        desc: 'Where a mandate fits, we release the executive summary and arrange a call with the Murivest deal lead. We explain why if nothing currently matches.',
      },
      {
        step: '04',
        title: 'Diligence & Offer',
        desc: 'Interested investors receive data room access, tour or sponsor meetings, and instructions for submitting an offer alongside proof of funds.',
      },
    ],
  },
  {
    id: 'archetypes',
    eyebrow: 'Illustrative Archetypes',
    title: 'The shape of a featured mandate.',
    intro:
      'The examples below are composites that illustrate typical deal profiles. They are not live offers, past transactions or predictions.',
    variant: 'table',
    table: {
      caption: 'Exhibit A · Illustrative Featured Mandate Profiles',
      sideNote: 'Composites for illustration only',
      columns: ['Profile', 'Asset', 'Thesis', 'Investor fit'],
      rows: [
        ['Stabilised multifamily', '200–350 unit community, Sun Belt metro', 'Workforce housing, value-add interiors and management upgrade', 'Core-plus / value-add equity'],
        ['Last-mile industrial', 'Multi-tenant small-bay park', 'Supply-constrained infill, short lease WALT with mark-to-market', 'Core-plus income funds'],
        ['Neighbourhood retail', 'Grocery-anchored centre', 'Essential-needs tenancy and below-market anchor rent', 'Private income investors and family offices'],
        ['Flex / small-bay office', 'Multi-suite suburban asset', 'Occupier demand from local service businesses, low capex', 'Regional operators and private capital'],
        ['Net-lease single tenant', 'Recently built distribution facility', 'Long lease, investment-grade credit, bond-like income', '1031 exchange and income buyers'],
      ],
      note: 'Illustrative composites only. They are not actual mandates, do not represent past or current offerings, and are not a projection of available deal flow. Any live opportunity is described only in its own confidential materials after qualification.',
    },
  },
  {
    id: 'conduct',
    eyebrow: 'Conduct',
    title: 'What we will not do',
    titleEm: 'to create interest.',
    variant: 'dark',
    paragraphs: [
      'We will not present a mandate as featured unless it meets the readiness test above, and we will not describe an opportunity in terms that overstate its quality, security or upside. We will not provide a return projection without the assumptions behind it, and we will not hide a known material risk.',
      'We also do not give investment advice. Whether a featured mandate suits your objectives is your decision, taken with your own financial, legal and tax advisers. Our role is to bring you clear information and a well-run process.',
    ],
    cards: [
      {
        title: 'No Return Guarantees',
        desc: 'Any projected or targeted returns shown in mandate materials are estimates, not promises. Capital is at risk.',
      },
      {
        title: 'No Securities Offerings',
        desc: 'Murivest does not offer or sell securities. Where a transaction involves securities, they are offered only by licensed and registered parties.',
      },
      {
        title: 'No Pressure Selling',
        desc: 'We do not use artificial deadlines or bidding pressure. Live timetables exist where owners set them and are disclosed honestly.',
      },
    ],
    quote:
      'A featured deal should be one you would be comfortable recommending to your own advisers.',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What are featured deals?',
    answer:
      'Featured deals are a small selection of active commercial real estate mandates that have passed the Murivest deal desk’s readiness test: a clear thesis, reconciled financials, clean authority, core documentation and a realistic price expectation. They are presented privately to qualified investors rather than listed publicly.',
  },
  {
    question: 'Why are there no live listings on this page?',
    answer:
      'Most of our mandates are confidential or off-market, and details change as owners and buyers move through process. Rather than publish stale or misleading listings, we share current mandates privately after a briefing and qualification, so investors receive accurate information.',
  },
  {
    question: 'How do I see which featured deals are currently available?',
    answer:
      'Contact us for a confidential investor briefing. We will take your criteria, complete an NDA and KYC/AML verification, and then share the executive summaries of any live mandates that match your mandate.',
  },
  {
    question: 'What is the difference between featured and off-market deals?',
    answer:
      'Off-market describes an asset that is not publicly marketed at all — it is sourced through owner relationships and shared narrowly. Featured is a deal desk designation for active mandates that are ready and selected for presentation. A featured mandate may be off-market, institutional or private in nature.',
  },
  {
    question: 'Are featured deals only for institutional investors?',
    answer:
      'No. Featured mandates span a range of sizes and asset types. Depending on the opportunity, they may suit family offices, private investors, 1031 exchange buyers, regional operators or institutional funds. We match opportunities to the investor criteria confirmed at the briefing stage.',
  },
  {
    question: 'What qualification do you require before sharing details?',
    answer:
      'A confidential briefing, a signed mutual NDA, KYC/AML verification and, where relevant, confirmation of professional or accredited investor status. Detailed documents are released through a permissioned data room after a further access agreement.',
  },
  {
    question: 'How recent is the information you share?',
    answer:
      'We share the latest owner-approved materials at the time of release and tell you the date of the financial information and any known changes. Diligence materials in the data room are the authoritative record and should be verified with your advisers.',
  },
  {
    question: 'Is Murivest paid by the investor or the owner?',
    answer:
      'On sell-side mandates, Murivest is compensated by the owner under a written mandate. We do not charge investors to receive deal materials, although a separate buy-side sourcing mandate would be fee-based. Any third-party compensation relevant to a transaction is disclosed.',
  },
];

const RELATED = [
  { label: 'Deal Desk', href: '/usa/deals' },
  { label: 'Off-Market Deals', href: '/usa/deals/off-market' },
  { label: 'Institutional Deals', href: '/usa/deals/institutional' },
  { label: 'Private Deals', href: '/usa/deals/private' },
  { label: 'Submit a Deal', href: '/usa/submit-a-deal' },
];

const NOTICE =
  'This page is general information and is not an offer to sell or a solicitation to buy any security or real estate interest, nor investment, tax or legal advice. Profiles shown are illustrative composites, not live mandates or past transactions. Murivest does not offer or sell securities. Opportunities are shared privately with qualified investors subject to NDA, KYC/AML verification, written scope and owner consent. Investment involves risk, including possible loss of capital, and no return or outcome is guaranteed.';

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

export default function FeaturedDealsPage() {
  return (
    <EditorialPage
      eyebrow="Deal Desk · Featured"
      title="A short list,"
      titleEm="not a catalogue."
      description="Featured mandates are the active US commercial real estate opportunities that have passed the Murivest deal desk readiness test — clear thesis, reconciled numbers and an owner ready to transact. They are shared privately with qualified investors."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="Tell us your criteria."
      closingEm="We will tell you what is live."
      closingDescription="Request a confidential investor briefing. We will match your mandate against current and forthcoming opportunities and explain what qualification involves."
      primaryLabel="Request an Investor Briefing"
      primaryHref="/usa/contact"
      secondaryLabel="Submit an Opportunity"
      secondaryHref="/usa/submit-a-deal"
      jsonLd={jsonLd}
      midCtaAfter={2}
      midCtaTitle="Readiness is the real filter."
      midCtaEm="It is also the best protection for a buyer."
      midCtaLabel="Arrange a Briefing"
      midCtaHref="/usa/contact"
    />
  );
}
