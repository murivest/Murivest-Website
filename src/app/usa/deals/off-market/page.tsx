import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
} from '../../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/deals/off-market';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Off-Market Commercial Real Estate Deals | Murivest USA';
const DESCRIPTION =
  'Off-market US commercial real estate opportunities sourced through Murivest’s owner and sponsor relationships — never publicly listed, shared individually under NDA to screened, qualified investors.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'off-market commercial real estate',
    'off-market property deals USA',
    'pre-market real estate opportunities',
    'confidential property sale',
    'quiet commercial real estate listings',
    'qualified investor off-market deals',
    'pocket listings commercial real estate',
    'Murivest off-market',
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
  { name: 'Off-Market', path: PATH },
];

const STATS = [
  { value: 'Never Listed', label: 'No public marketing footprint' },
  { value: 'Owner Consent', label: 'Before any identity is shared' },
  { value: 'NDA-Gated', label: 'Every buyer, every mandate' },
  { value: 'Screened', label: 'Capital and conduct verified' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'why-off-market',
    eyebrow: 'Why Off-Market',
    title: 'The best price is not always',
    titleEm: 'the loudest process.',
    variant: 'editorial',
    paragraphs: [
      'Off-market means an asset is not publicly advertised or widely marketed. The owner has chosen to explore a sale or recapitalisation through a small, controlled group of buyers — usually because confidentiality protects the asset’s operations, its tenancy, its financing or the owner’s own timing.',
      'For the right buyer, off-market access is valuable. There is less competition, more room for a constructive conversation and a chance to buy an asset that never reaches the open market. For the owner, the discipline of a narrow buyer list can preserve value and avoid the disruption of a broad campaign.',
      'Off-market does not mean off-process. We apply the same preparation, underwriting discipline and governance as a fully marketed mandate — because a private transaction still needs credible numbers, clean documentation and a buyer who can close.',
    ],
    atAGlance:
      'Murivest sources off-market mandates through direct owner and sponsor relationships, existing deal desk mandates and adviser referrals. Every opportunity is prepared to a common readiness standard and released stage by stage to investors who have signed an NDA, passed KYC/AML screening and been confirmed as a fit for that mandate.',
  },
  {
    id: 'how-they-arise',
    eyebrow: 'How Mandates Arise',
    title: 'Where quiet opportunities',
    titleEm: 'come from.',
    intro:
      'Most off-market situations begin with a reason not to go public. Understanding that reason tells an investor whether the opportunity is genuinely attractive or simply difficult.',
    variant: 'cards',
    cards: [
      {
        tag: 'Owner timing',
        title: 'Pre-Decision Owners',
        desc: 'An owner is testing the market before committing to a sale, often ahead of a lease event, loan maturity or estate-planning decision. Early engagement can secure a priority position.',
      },
      {
        tag: 'Operational privacy',
        title: 'Business & Tenant Sensitivity',
        desc: 'Asset sales can unsettle tenants, staff, franchisees or an operating business. A quiet process avoids that disruption and protects value.',
      },
      {
        tag: 'Institutional',
        title: 'Portfolio Pruning & Fund Events',
        desc: 'Funds and institutions selling non-core assets or approaching end of life often prefer a targeted buyer list to manage market signal and preserve pricing.',
      },
      {
        tag: 'Ownership events',
        title: 'Estate, Partnership & Succession',
        desc: 'Estates, partner retirements, buyouts and family transitions can require liquidity with dignity and discretion. These situations demand sensitive handling.',
      },
      {
        tag: 'Special situations',
        title: 'Maturity & Recapitalization',
        desc: 'Owners facing a loan maturity, covenant pressure or a capital gap may explore a recapitalisation or quick sale with a small group of capable parties before any public process.',
      },
      {
        tag: 'Relationship',
        title: 'Direct Owner Relationships',
        desc: 'Owners who know Murivest or our principals may bring an asset to us first, without a mandate or a market test, because they trust the process.',
      },
    ],
  },
  {
    id: 'confidential-process',
    eyebrow: 'The Confidential Process',
    title: 'Disclosure happens',
    titleEm: 'one gate at a time.',
    intro:
      'Each stage releases only the information a buyer needs to make the next decision. It protects the owner and keeps the process efficient.',
    variant: 'steps',
    steps: [
      {
        step: '01',
        title: 'Investor Criteria',
        desc: 'We understand your acquisition brief — asset type, market, size, return profile and timing — before discussing any specific mandate.',
      },
      {
        step: '02',
        title: 'NDA & Screening',
        desc: 'Mutual NDA, identity and entity verification, source-of-funds confirmation and sanctions screening. We also assess whether the mandate is a genuine fit.',
      },
      {
        step: '03',
        title: 'Anonymous Summary',
        desc: 'A blind profile: asset type, metro, size, occupancy headline, income range and indicative process. No identity until the investor confirms interest.',
      },
      {
        step: '04',
        title: 'Owner-Approved Introduction',
        desc: 'Where the investor and owner agree, we release the asset identity, executive summary and financial detail, and arrange a call with the deal lead.',
      },
      {
        step: '05',
        title: 'Data Room, Diligence & Offer',
        desc: 'Detailed documents are shared in a permissioned data room, followed by diligence, site access where appropriate, offers and the path to signing.',
      },
    ],
  },
  {
    id: 'disclosure-ladder',
    eyebrow: 'Disclosure Ladder',
    title: 'Who sees what, and when.',
    intro:
      'A clear disclosure ladder is the operating system of an off-market process. It should be documented and agreed with the owner at the outset.',
    variant: 'table',
    table: {
      caption: 'Exhibit A · Off-Market Disclosure Ladder',
      sideNote: 'Indicative · owner may tailor each stage',
      columns: ['Stage', 'Information released', 'Conditions', 'Recipient'],
      rows: [
        ['1 · Blind profile', 'Asset type, metro, size band and headline income', 'No NDA if fully anonymised; general discussion only', 'Screened investors only'],
        ['2 · Executive summary', 'Asset identity, tenancy overview, financial headline, key risks', 'Mutual NDA and KYC/AML verified', 'Investor confirmed as fit'],
        ['3 · Financial detail', 'Rent roll, operating statements, capex history and assumptions', 'Owner approval, second-stage NDA or access agreement', 'Investor preparing an indication'],
        ['4 · Data room', 'Leases, title, survey, environmental, zoning, service contracts', 'Hosted permissioned data room with logs', 'Qualified buyer in diligence'],
        ['5 · Confidential confirmations', 'Owner-sensitive documents and confirmatory diligence', 'Counsel-coordinated and case by case', 'Buyer under offer/LOCI'],
      ],
      note: 'Illustrative only. The actual disclosure protocol is agreed with the owner for each mandate and may be more restrictive. Murivest does not offer or sell securities and does not provide investment advice.',
    },
  },
  {
    id: 'buyer-profile',
    eyebrow: 'Buyer Profile',
    title: 'The buyers who',
    titleEm: 'see off-market opportunities.',
    variant: 'kv',
    rows: [
      {
        k: 'Proof of funds and credibility',
        v: 'Owners share sensitive information only with buyers who can demonstrate the ability to transact — whether through a letter of credit, a mandate letter or a credible capital structure.',
      },
      {
        k: 'A clear acquisition thesis',
        v: 'Buyers who can articulate why they want the asset and how they will execute are preferred over price bidders without a plan. Certainty matters in a private process.',
      },
      {
        k: 'Speed and responsiveness',
        v: 'Off-market processes often move in weeks, not months. Buyers must be able to review materials, visit the asset and issue an indication quickly.',
      },
      {
        k: 'Conduct and confidentiality',
        v: 'The buyer must not contact the owner, tenants or staff directly, must not market or flip the opportunity before closing, and must respect the NDA.',
      },
      {
        k: 'Capital readiness',
        v: 'For leveraged buyers, lender relationships or committed equity should be in place before diligence begins. Financing contingency is negotiable, but the owner will price the risk.',
      },
      {
        k: 'Discretion',
        v: 'No press, no social media, no approach to the asset outside the agreed process. A breached door closes permanently.',
      },
    ],
  },
  {
    id: 'conduct',
    eyebrow: 'Conduct',
    title: 'Why owners trust',
    titleEm: 'a quiet process.',
    variant: 'dark',
    paragraphs: [
      'An owner who goes off-market is trusting a small group of people with something valuable. That trust is easily broken by an uncontrolled email list, a colleague who talks out of turn or a buyer who approaches tenants directly. We treat every off-market mandate as a confidentiality assignment first and a sale second.',
      'We also tell investors when an off-market opportunity is not right for them. A private process is not a reason to overlook weak fundamentals, an unready owner or a price expectation the evidence does not support.',
    ],
    cards: [
      {
        title: 'No Public Footprint',
        desc: 'We never publish an off-market mandate on a website, portal, social channel or mass email. It is shared only individually.',
      },
      {
        title: 'No Guaranteed Access',
        desc: 'Qualification does not entitle an investor to see every mandate. Owner approval is required for each introduction.',
      },
      {
        title: 'No Pricing Guarantee',
        desc: 'We do not guarantee that an off-market asset will be available at a particular price or that a transaction will close.',
      },
    ],
    quote:
      'An off-market opportunity is a confidence shared. Treat it the way you would expect your own sale treated.',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What does off-market mean in commercial real estate?',
    answer:
      'It means the property is not publicly advertised or listed. The owner, through an adviser, shares the opportunity privately with a targeted group of buyers. Off-market sales are common where the owner values confidentiality, wants to avoid disruption or is testing buyer interest before a broader process.',
  },
  {
    question: 'How can I find off-market deals through Murivest?',
    answer:
      'Start with a confidential briefing on your acquisition criteria. If your mandate fit is credible, you will sign a mutual NDA and complete KYC/AML verification. We then share blind profiles of relevant mandates and, with the owner’s approval, introduce the specific opportunity.',
  },
  {
    question: 'Are off-market deals cheaper than marketed deals?',
    answer:
      'Not necessarily. The absence of an open auction can mean less competition, but owners still expect fair value and often choose off-market to protect price as much as confidentiality. Buyers should underwrite the asset on its fundamentals, not assume a discount.',
  },
  {
    question: 'Why would a seller choose an off-market sale?',
    answer:
      'Confidentiality, operational stability, control of the buyer list, speed and privacy are the usual reasons. An owner may also be testing valuation, dealing with a sensitive ownership transition or avoiding a public campaign that would unsettle tenants or staff.',
  },
  {
    question: 'How quickly do off-market deals move?',
    answer:
      'It varies. Some owners are ready to transact and move from introduction to offer in a few weeks; others are months from a decision. We tell investors candidly where the owner stands so they do not spend time on a process that is not yet live.',
  },
  {
    question: 'What is a blind profile?',
    answer:
      'A blind profile describes an opportunity without identifying the asset or owner — typically asset type, metro, size, occupancy and a headline income range. It lets an investor decide whether to sign an NDA and proceed without revealing the owner’s identity.',
  },
  {
    question: 'Are off-market opportunities only available to institutions?',
    answer:
      'No. Buyers range from private investors and family offices to regional operators and institutional funds. The common requirement is credibility, capital readiness and a willingness to follow a disciplined confidential process.',
  },
  {
    question: 'What is expected of me if I receive an off-market opportunity?',
    answer:
      'Respect the NDA, do not contact the owner, tenants or staff directly, do not share materials outside authorised individuals, and respond within the timetable. If the opportunity is not a fit, tell us so we can focus on mandates that are.',
  },
];

const RELATED = [
  { label: 'Deal Desk', href: '/usa/deals' },
  { label: 'Featured Deals', href: '/usa/deals/featured' },
  { label: 'Institutional Deals', href: '/usa/deals/institutional' },
  { label: 'Private Deals', href: '/usa/deals/private' },
  { label: 'Acquire Off-Market', href: '/usa/acquire/off-market' },
];

const NOTICE =
  'This page is general information and is not an offer to sell or a solicitation to buy any security or real estate interest, nor investment, tax or legal advice. Off-market opportunities are available only to qualified investors following a briefing, NDA and KYC/AML verification, subject to owner approval. Murivest does not offer or sell securities. Investment involves risk, including possible loss of capital, and no availability, price or outcome is guaranteed.';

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

export default function OffMarketDealsPage() {
  return (
    <EditorialPage
      eyebrow="Deal Desk · Off-Market"
      title="Quiet opportunities,"
      titleEm="disciplined process."
      description="Murivest sources off-market US commercial real estate through direct owner and sponsor relationships — opportunities that are never publicly listed and are shared individually, under NDA, with screened investors whose mandate fits."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="The best off-market access"
      closingEm="starts with a clear brief."
      closingDescription="Share your acquisition criteria in confidence. If a current or forthcoming off-market mandate fits, we will explain the qualification and owner-approval process."
      primaryLabel="Request an Investor Briefing"
      primaryHref="/usa/contact"
      secondaryLabel="Submit an Off-Market Asset"
      secondaryHref="/usa/submit-a-deal"
      jsonLd={jsonLd}
      midCtaAfter={2}
      midCtaTitle="A quiet process protects"
      midCtaEm="the asset, the tenants and the price."
      midCtaLabel="Arrange a Briefing"
      midCtaHref="/usa/contact"
    />
  );
}
