import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
} from '../../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/deals/private';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Private Commercial Real Estate Deals | Murivest USA';
const DESCRIPTION =
  'Privately negotiated US commercial real estate transactions — single-asset mandates and situation-specific opportunities shared discreetly with qualified investors after briefing, NDA and KYC/AML verification.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'private commercial real estate deals',
    'privately negotiated property transactions',
    'single asset real estate opportunities',
    'discreet property investments USA',
    'private real estate mandates',
    'off-market single asset deals',
    'qualified investor property deals',
    'Murivest private deals',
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
  { name: 'Private', path: PATH },
];

const STATS = [
  { value: 'Privately Negotiated', label: 'No public process' },
  { value: 'Single Asset', label: 'Focused, discretion-led mandates' },
  { value: 'Discreet', label: 'Owner and buyer identities protected' },
  { value: 'KYC/AML', label: 'Verified before materials' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'negotiated',
    eyebrow: 'Private Transactions',
    title: 'Sometimes the right sale',
    titleEm: 'has no audience.',
    variant: 'editorial',
    paragraphs: [
      'Not every transaction benefits from a broad market. A partnership buyout, an estate settlement, an owner-operator retirement or a sensitive recapitalisation may need to happen quietly, with a small number of capable parties and a process tailored to the circumstances.',
      'Murivest’s private deals channel exists for these situations. The mandates are typically single assets or small groups of assets where the owner’s priority is discretion, certainty or speed rather than a public auction. We design the process around the owner’s constraints and present the opportunity only to investors whose criteria and conduct fit.',
      'Private does not mean less rigorous. Every private mandate is prepared to the same standard as an institutional process: reconciled numbers, clear title and documentation, candid risk disclosure and a written timetable. The difference is who sees it and how it is negotiated.',
    ],
    atAGlance:
      'Private deals are shared with qualified investors following a confidential briefing, a mutual NDA and KYC/AML verification, and only with the owner’s approval for each introduction. Live private mandates are never listed on this website. Murivest does not offer or sell securities or provide investment advice.',
  },
  {
    id: 'situations',
    eyebrow: 'Typical Situations',
    title: 'Where discretion matters most.',
    intro:
      'Private transactions usually arise from a specific event or constraint. Understanding the situation behind the opportunity is part of underwriting it.',
    variant: 'cards',
    cards: [
      {
        tag: 'Estate',
        title: 'Estate & Succession Sales',
        desc: 'Executors and trustees seeking a fair, documented sale process for an inherited or closely held asset, often with beneficiaries who value privacy and certainty.',
      },
      {
        tag: 'Partnership',
        title: 'Partner Buyouts & Dissolutions',
        desc: 'One owner wants liquidity while another wants to continue, or a partnership is winding down. A private sale or recapitalisation can resolve the tension without a public process.',
      },
      {
        tag: 'Operating owner',
        title: 'Owner-Operator Exits',
        desc: 'A founder or family operator retiring from an asset they have managed for decades. Continuity for tenants and staff often matters as much as price.',
      },
      {
        tag: 'Maturity',
        title: 'Loan Maturity & Capital Gaps',
        desc: 'An owner facing a refinancing shortfall may seek a quick sale, a preferred-equity partner or a joint-venture solution within a tight timetable.',
      },
      {
        tag: 'Portfolio pruning',
        title: 'Non-Core Asset Sales',
        desc: 'An investor or family office divesting a single non-core property to simplify a portfolio, with no appetite for a public marketing campaign.',
      },
      {
        tag: 'Confidentiality',
        title: 'Sensitive Ownership',
        desc: 'Situations where publicity would affect tenants, employees, litigation, negotiations or the owner’s competitive position — and where a quiet process protects value.',
      },
    ],
  },
  {
    id: 'ticket-discretion',
    eyebrow: 'Ticket & Discretion',
    title: 'How private mandates are structured.',
    variant: 'kv',
    rows: [
      {
        k: 'Ticket size',
        v: 'Private mandates span a wide range. Many sit in the $2m to $25m equity range, but larger single assets can be handled privately where the buyer universe is naturally narrow. Each mandate is priced and structured on its own facts.',
      },
      {
        k: 'Narrow buyer list',
        v: 'We typically approach a handful of investors or families whose criteria match, rather than a broad list. Every approach is personal, under NDA and approved by the owner.',
      },
      {
        k: 'Direct negotiation',
        v: 'Private transactions often involve a bilateral negotiation rather than a formal auction. We advise the owner on valuation, terms and certainty, and keep the process moving without unnecessary pressure.',
      },
      {
        k: 'Certainty over headline price',
        v: 'Owners choosing a private route often value a clean buyer and a reliable closing over the last dollar of price. Offers are compared on certainty, proof of funds and diligence posture as well as number.',
      },
      {
        k: 'Flexible structure',
        v: 'Private deals can accommodate creative structures — seller financing, partial interest retention, a leaseback, a staged closing or a recapitalisation — where they serve a genuine owner objective and are properly documented.',
      },
      {
        k: 'Confidentiality by design',
        v: 'No listing, no signage, no tenant communication without agreement and no public trail. Information is released stage by stage through a permissioned data room.',
      },
    ],
  },
  {
    id: 'process',
    eyebrow: 'The Process',
    title: 'A private process, run properly.',
    intro:
      'Discretion is not an excuse for improvisation. The process is documented, stage-gated and managed to a timetable.',
    variant: 'steps',
    steps: [
      {
        step: '01',
        title: 'Confidential Mandate Briefing',
        desc: 'We understand the owner’s situation, constraints and objectives, and agree whether a private sale, a quiet recapitalisation or a different route serves best.',
      },
      {
        step: '02',
        title: 'Preparation & Scope',
        desc: 'We assemble the financial, legal and physical information pack, document the mandate and fees, and agree the approved buyer criteria and approach list.',
      },
      {
        step: '03',
        title: 'Targeted, NDA-Gated Outreach',
        desc: 'We approach a small number of suitable investors individually under NDA after KYC/AML screening, sharing a blind profile before any identity is released.',
      },
      {
        step: '04',
        title: 'Negotiation & Certainty Test',
        desc: 'We advise on offers, test proof of funds and diligence readiness, and support the owner in negotiating terms that balance price with certainty.',
      },
      {
        step: '05',
        title: 'Diligence & Closing',
        desc: 'We coordinate diligence and closing with counsel, the lender and escrow, keeping the process discreet through to completion.',
      },
    ],
  },
  {
    id: 'archetypes',
    eyebrow: 'Illustrative Archetypes',
    title: 'The shape of a private mandate.',
    intro:
      'The profiles below are illustrative composites only. They are not live opportunities, past transactions or a forecast of available deal flow.',
    variant: 'table',
    table: {
      caption: 'Exhibit A · Illustrative Private Mandate Profiles',
      sideNote: 'Composites for illustration only',
      columns: ['Situation', 'Asset', 'Owner priority', 'Buyer profile'],
      rows: [
        ['Estate settlement', 'Legacy mixed-use building, established metro', 'Fair value and certainty within 90 days', 'Private family office or local operator'],
        ['Partnership dissolution', 'Multi-tenant office or flex asset', 'Clean separation and discreet process', 'Regional investor or 1031 buyer'],
        ['Owner-operator retirement', 'Special-use commercial property', 'Continuity for staff and tenants', 'Strategic user or operating company'],
        ['Maturity recapitalisation', 'Value-add multifamily, maturing loan', 'Speed and certainty of funding', 'Preferred-equity provider or JV partner'],
        ['Portfolio pruning', 'Single non-core retail asset', 'Quiet exit at a fair price', 'Private income investor'],
        ['Sensitive ownership', 'Operating asset with active negotiations', 'No publicity before closing', 'Institutional fund or strategic buyer'],
      ],
      note: 'Illustrative composites only. They are not actual mandates, do not represent past or current offerings, and are not a projection of available deal flow. Any live opportunity is described only in its own confidential materials after qualification.',
    },
  },
  {
    id: 'conduct',
    eyebrow: 'Conduct',
    title: 'What private dealing requires of us.',
    variant: 'dark',
    paragraphs: [
      'Private transactions depend on trust between owner, adviser and buyer. That trust requires us to be candid about value, disciplined about who sees information and firm about conduct. It also requires us to tell an investor when an opportunity is not worth their time — however attractive the story may sound.',
      'We do not provide investment advice, legal advice or tax advice. We do not offer or sell securities. We do not guarantee that a private mandate will complete, or at what price. We commit to a discreet, well-prepared process and honest answers.',
    ],
    cards: [
      {
        title: 'Owner-Approved Access',
        desc: 'No investor receives asset-level detail without the owner’s consent. The approach list is agreed before outreach begins.',
      },
      {
        title: 'No Hidden Incentives',
        desc: 'All fees, co-brokerage and any third-party compensation relevant to a mandate are disclosed in writing.',
      },
      {
        title: 'No Public Leakage',
        desc: 'Private mandates are never published or discussed outside the agreed process. Breaches of confidentiality end an investor’s participation.',
      },
    ],
    quote:
      'A private sale is not a secret. It is a confidence, placed carefully.',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What is a private real estate deal?',
    answer:
      'A private deal is a commercial real estate transaction negotiated with a small number of chosen parties rather than marketed publicly. Private deals are common for estate settlements, partner buyouts, owner-operator retirements, loan-maturity situations and other cases where the owner values discretion, certainty or speed.',
  },
  {
    question: 'How do private deals differ from off-market deals?',
    answer:
      'The terms overlap. Off-market describes an asset not publicly listed; private often describes a transaction where the negotiation is bilateral or limited to a very small group and the circumstances are sensitive. On our desk, both are shared only after NDA, KYC/AML verification and owner approval.',
  },
  {
    question: 'How can I see private deals available through Murivest?',
    answer:
      'Contact us for a confidential briefing on your acquisition criteria. After an NDA and KYC/AML verification, we will share relevant blind profiles and, with the owner’s approval, introduce specific opportunities. Live private mandates are not listed on this website.',
  },
  {
    question: 'What ticket sizes do private deals typically involve?',
    answer:
      'Private mandates range widely, often from around $2 million to $25 million of equity, with larger single assets handled privately where the buyer universe is naturally narrow. The right size depends on the asset, structure and owner objectives rather than a fixed minimum.',
  },
  {
    question: 'Can private deals include seller financing or creative structures?',
    answer:
      'Sometimes, where the structure serves a genuine owner objective and can be properly documented. Seller financing, partial-interest retention, leasebacks and staged closings are examples. All structures require legal, tax and accounting advice from the parties’ own advisers.',
  },
  {
    question: 'How long does a private transaction take?',
    answer:
      'Timelines vary with owner readiness, buyer diligence and financing. A prepared owner and a funded buyer can move from introduction to offer in two to four weeks, with closing six to ten weeks later. Unprepared situations take longer, and no timetable is guaranteed.',
  },
  {
    question: 'Why would an owner choose a private sale over a public process?',
    answer:
      'To protect confidentiality, avoid unsettling tenants or staff, control the buyer list, reduce disruption or move quickly with a known counterparty. A public process may produce a higher headline price in some cases, so we compare both routes honestly before recommending one.',
  },
  {
    question: 'How is Murivest compensated on private deals?',
    answer:
      'On sell-side mandates, the owner pays an agreed advisory fee under a written mandate. On buy-side sourcing mandates, the investor pays an agreed fee. Any third-party compensation or co-brokerage is disclosed. We do not accept undisclosed fees from any party.',
  },
];

const RELATED = [
  { label: 'Deal Desk', href: '/usa/deals' },
  { label: 'Featured Deals', href: '/usa/deals/featured' },
  { label: 'Off-Market Deals', href: '/usa/deals/off-market' },
  { label: 'Institutional Deals', href: '/usa/deals/institutional' },
  { label: 'Submit a Private Opportunity', href: '/usa/submit-a-deal' },
];

const NOTICE =
  'This page is general information and is not an offer to sell or a solicitation to buy any security or real estate interest, nor investment, legal or tax advice. Profiles shown are illustrative composites, not live mandates or past transactions. Murivest does not offer or sell securities. Private opportunities are shared only with qualified investors following a briefing, NDA, KYC/AML verification and owner approval. Investment involves risk, including possible loss of capital, and no availability, price or outcome is guaranteed.';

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

export default function PrivateDealsPage() {
  return (
    <EditorialPage
      eyebrow="Deal Desk · Private"
      title="Some transactions are"
      titleEm="better negotiated quietly."
      description="Murivest’s private deals channel handles single-asset and situation-specific mandates where discretion, certainty or speed matter most — estate sales, partner buyouts, owner-operator exits and confidential recapitalisations, shared only with qualified investors the owner approves."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="A private process needs"
      closingEm="a trusted counterparty."
      closingDescription="Tell us your acquisition criteria or owner situation in confidence. We will explain how our private deals process works and whether it fits your objectives."
      primaryLabel="Request a Confidential Briefing"
      primaryHref="/usa/contact"
      secondaryLabel="Submit a Private Opportunity"
      secondaryHref="/usa/submit-a-deal"
      jsonLd={jsonLd}
      midCtaAfter={3}
      midCtaTitle="Discretion is a service,"
      midCtaEm="not a loophole."
      midCtaLabel="Arrange a Briefing"
      midCtaHref="/usa/contact"
    />
  );
}
