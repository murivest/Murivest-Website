import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
} from '../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/deals';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Commercial Real Estate Deal Desk & Opportunities | Murivest USA';
const DESCRIPTION =
  'Murivest’s US deal desk presents select commercial real estate mandates to qualified investors on a confidential basis — featured, off-market, institutional and private opportunities shared only after NDA and KYC/AML qualification.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'commercial real estate deals USA',
    'off-market commercial property',
    'institutional real estate opportunities',
    'private real estate deals',
    'qualified investors commercial real estate',
    'CRE investment opportunities',
    'commercial property mandates',
    'Murivest USA deals',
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
  { name: 'Deals', path: PATH },
];

const STATS = [
  { value: '4 Channels', label: 'Featured, off-market, institutional, private' },
  { value: 'Qualified Only', label: 'Materials for verified investors' },
  { value: 'NDA First', label: 'Before any asset-level detail' },
  { value: 'KYC/AML', label: 'Every investor and sponsor' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'deal-desk',
    eyebrow: 'The Deal Desk',
    title: 'Opportunities are shared',
    titleEm: 'not advertised.',
    variant: 'editorial',
    paragraphs: [
      'The most interesting commercial real estate transactions rarely appear on a public listing portal. They circulate among a small group of owners, sponsors and advisers who know one another — and who share information only when confidentiality and credibility are assured. The Murivest deal desk exists to operate in that environment with discipline.',
      'We represent owners and sponsors on selected mandates, and we maintain relationships with capital sources seeking specific risk profiles. When a mandate matches an investor’s written criteria, we make a discreet introduction and provide the materials appropriate to the stage — never before the investor has been qualified.',
      'This page is not a listing service. It describes how our deal desk works, what types of mandates flow through it and what we require before sharing information. Live opportunities are discussed privately after a briefing and qualification.',
    ],
    atAGlance:
      'Access to Murivest deal materials requires: a confidential briefing to establish investment criteria, execution of a mutual NDA, completion of KYC/AML verification and, where applicable, confirmation of professional investor status. Murivest does not offer or sell securities or provide investment advice.',
  },
  {
    id: 'channels',
    eyebrow: 'Four Channels',
    title: 'Four ways a mandate',
    titleEm: 'reaches the right investor.',
    intro:
      'Each channel describes how a mandate is brought to market and the level of exposure it receives. The distinction matters to owners and investors alike.',
    variant: 'cards',
    cards: [
      {
        tag: 'Selected',
        title: 'Featured Deals',
        desc: 'A small group of active mandates selected by the deal desk for their clarity of thesis and readiness — shared with qualified investors as a curated briefing.',
      },
      {
        tag: 'Confidential',
        title: 'Off-Market Deals',
        desc: 'Opportunities sourced directly through owner and sponsor relationships that are never publicly listed. Shared individually under NDA to a narrow buyer list.',
      },
      {
        tag: 'Scale',
        title: 'Institutional Deals',
        desc: 'Larger single assets and portfolios requiring institutional underwriting, committee approval and substantial equity — prepared for serious capital.',
      },
      {
        tag: 'Direct',
        title: 'Private Deals',
        desc: 'Privately negotiated single-asset and situation-specific transactions — estates, partnership events, owner-operator exits — shared discreetly.',
      },
      {
        tag: 'Capital',
        title: 'Capital Requirements',
        desc: 'Not every mandate is a sale. Recapitalisations, preferred equity and JV opportunities are presented to capital sources where the profile fits.',
      },
      {
        tag: 'Acquisition',
        title: 'Buy-Side Mandates',
        desc: 'Investors with written acquisition criteria can mandate Murivest to source off-market opportunities that match — a separate, buyer-side engagement.',
      },
    ],
  },
  {
    id: 'qualification',
    eyebrow: 'Qualification',
    title: 'How access is granted.',
    intro:
      'Qualification protects owners and investors alike. It normally takes a few business days and is handled with complete discretion.',
    variant: 'steps',
    steps: [
      {
        step: '01',
        title: 'Confidential Briefing',
        desc: 'We establish investment criteria: asset types, geographies, ticket size, return profile, leverage and hold period. No obligation and no personal details required beyond the basics.',
      },
      {
        step: '02',
        title: 'NDA & KYC/AML',
        desc: 'Before asset-level detail is shared, the investor executes a mutual NDA and completes identity, entity and source-of-funds verification to the standard our owners and regulators expect.',
      },
      {
        step: '03',
        title: 'Mandate Fit & Introduction',
        desc: 'We match criteria to mandates and arrange a confidential introduction with the deal team. Where a mandate is not a fit, we say so rather than waste anyone’s time.',
      },
      {
        step: '04',
        title: 'Materials & Diligence',
        desc: 'Qualified investors receive the executive summary and, where appropriate, access to a permissioned data room and management or sponsor meetings.',
      },
      {
        step: '05',
        title: 'Offer & Process',
        desc: 'Where an investor wishes to proceed, we coordinate offers, diligence and the path to signing, working alongside the investor’s counsel and advisers.',
      },
    ],
  },
  {
    id: 'profile',
    eyebrow: 'Mandate Profile',
    title: 'What flows through the deal desk.',
    intro:
      'The table below describes the broad parameters of typical mandates. It is indicative only — every opportunity is assessed on its own facts.',
    variant: 'table',
    table: {
      caption: 'Exhibit A · Indicative Mandate Parameters',
      sideNote: 'Illustrative ranges only',
      columns: ['Parameter', 'Typical range', 'Notes'],
      rows: [
        ['Asset classes', 'Multifamily, industrial, retail, office, self-storage, net lease, land', 'Specialist assets assessed case by case'],
        ['Equity ticket', '$2m – $50m+', 'Depends on asset size, leverage and co-investment'],
        ['Geographies', 'Top 50 US metros and secondary growth markets', 'Opportunistic in select tertiary markets'],
        ['Transaction types', 'Direct sale, portfolio, off-market, recapitalisation, JV equity', 'Distressed situations subject to specialist diligence'],
        ['Leverage', 'Typically 50% – 75% loan-to-value or loan-to-cost', 'Financing availability varies by asset and market'],
        ['Hold profile', 'Core, core-plus, value-add and opportunistic', 'Matched to investor mandate and risk tolerance'],
      ],
      note: 'Illustrative only. Murivest does not publish live inventory on this website, does not guarantee that any mandate will be available or suitable, and does not provide investment advice. Investors must conduct their own diligence and take their own legal, tax and financial advice.',
    },
  },
  {
    id: 'confidentiality',
    eyebrow: 'Confidentiality & Conduct',
    title: 'How we handle information.',
    variant: 'kv',
    rows: [
      {
        k: 'Owner identity protected',
        v: 'We do not disclose the identity of an owner or asset to any investor until that investor has been qualified and the owner has approved the approach.',
      },
      {
        k: 'Investor identity protected',
        v: 'Investor criteria and identity are shared with an owner only with consent, and only to the extent needed to evaluate a specific mandate.',
      },
      {
        k: 'Permissioned data rooms',
        v: 'Detailed materials are hosted in access-controlled data rooms with logs. Watermarking and staged release are used where sensitive information is involved.',
      },
      {
        k: 'No securities activity',
        v: 'Murivest does not offer or sell securities, operate a pooled investment vehicle or act as a broker-dealer. Securities offerings are conducted only by appropriately licensed and registered parties.',
      },
      {
        k: 'Suitability and risk',
        v: 'We do not assess suitability or provide investment advice. Investors must confirm that any opportunity fits their objectives and risk tolerance with their own advisers.',
      },
    ],
  },
  {
    id: 'engagement',
    eyebrow: 'Investor Mandates',
    title: 'For investors who want to',
    titleEm: 'see less noise and more fit.',
    variant: 'dark',
    paragraphs: [
      'Investors who know what they want can mandate Murivest to source it directly. We translate your acquisition criteria into a written sourcing brief, run a targeted search across our owner and sponsor relationships, and present only opportunities that meet the brief with an honest view of the risks.',
      'Buy-side mandates are fee-based and disclosed. They sit alongside our sell-side mandates with conflicts managed through written disclosure and, where necessary, declining one side of a transaction.',
    ],
    cards: [
      {
        title: 'Written Acquisition Brief',
        desc: 'Asset types, markets, size, return thresholds, financing and hold period documented before sourcing begins.',
      },
      {
        title: 'Screened Opportunities',
        desc: 'Only opportunities that meet the brief are presented, with a concise underwriting summary and risk notes.',
      },
      {
        title: 'Discreet Execution',
        desc: 'Approaches to owners and sponsors are made individually under NDA, with no public footprint.',
      },
    ],
    quote:
      'Access to off-market deal flow is not a mailing list. It is a relationship earned one honest introduction at a time.',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'How do I access live deals through Murivest?',
    answer:
      'Begin with a confidential briefing to establish your investment criteria. If there is a potential fit, we will ask you to execute a mutual NDA and complete KYC/AML verification before sharing asset-level information. Access to any particular mandate is at the owner’s discretion.',
  },
  {
    question: 'Does Murivest publish live listings on its website?',
    answer:
      'No. The deal desk shares mandates privately with qualified investors. This page explains how the desk works, but asset-level details are provided only after qualification and a briefing.',
  },
  {
    question: 'What is an off-market deal?',
    answer:
      'An off-market opportunity is one that is not publicly advertised or listed. It is brought directly to a select group of buyers, usually because the owner values confidentiality, wants to avoid disruption to tenants or staff, or is testing interest before a broader process.',
  },
  {
    question: 'Are there minimum investment requirements?',
    answer:
      'Minimums vary by mandate and depend on the asset size, structure and co-investment terms. Our typical deal flow involves equity tickets from approximately $2 million upward, but smaller or larger opportunities are assessed case by case. Direct investments and securities offerings may carry different requirements set by the issuer or licensed parties.',
  },
  {
    question: 'Does Murivest provide investment advice or manage money?',
    answer:
      'No. Murivest is a commercial real estate advisory and sourcing firm. We do not manage discretionary capital, provide investment advice, or offer or sell securities. Investors make their own decisions with their own advisers.',
  },
  {
    question: 'What does KYC/AML verification involve?',
    answer:
      'Identity verification for individuals and entities, beneficial ownership disclosure, source-of-funds confirmation and sanctions and politically exposed person screening. We may request passport or corporate documents and verify through reputable screening providers. Information is held securely and used only for compliance.',
  },
  {
    question: 'Can I mandate Murivest to find deals for me?',
    answer:
      'Yes. We accept buy-side sourcing mandates from investors with clear acquisition criteria. We document the brief, geography, asset types, ticket size and return profile in a written mandate, agree fees and run a discreet sourcing process on your behalf.',
  },
  {
    question: 'How does Murivest get paid on a transaction?',
    answer:
      'On sell-side mandates, the owner pays an agreed advisory fee. On buy-side mandates, the investor pays an agreed fee. Any co-brokerage, third-party or issuer compensation is disclosed. We do not accept undisclosed fees from any party to a transaction.',
  },
];

const RELATED = [
  { label: 'Featured Deals', href: '/usa/deals/featured' },
  { label: 'Off-Market Deals', href: '/usa/deals/off-market' },
  { label: 'Institutional Deals', href: '/usa/deals/institutional' },
  { label: 'Private Deals', href: '/usa/deals/private' },
  { label: 'Investment Sales', href: '/usa/sell/investment-sales' },
];

const NOTICE =
  'This page is general information and is not an offer to sell or a solicitation to buy any security or real estate interest, nor tax, legal or investment advice. Murivest does not offer or sell securities. Any investment involves significant risk, including possible loss of capital. Opportunities are shared privately with qualified investors subject to NDA, KYC/AML verification, written scope and owner consent. No availability, return or outcome is guaranteed.';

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

export default function DealsPage() {
  return (
    <EditorialPage
      eyebrow="Deal Desk"
      title="The best opportunities"
      titleEm="travel quietly."
      description="Murivest’s US deal desk represents selected commercial real estate mandates and introduces them privately to qualified investors. Explore the four channels through which opportunities reach the market — and what we require before sharing detail."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="Tell us what you are looking for."
      closingEm="We will tell you what fits."
      closingDescription="Begin with a confidential briefing on your acquisition criteria. We will confirm whether any current or forthcoming mandate matches — and what qualification requires."
      primaryLabel="Request an Investor Briefing"
      primaryHref="/usa/contact"
      secondaryLabel="Submit an Opportunity"
      secondaryHref="/usa/submit-a-deal"
      jsonLd={jsonLd}
      midCtaAfter={2}
      midCtaTitle="Confidentiality is not a formality."
      midCtaEm="It is the first test of a counterparty."
      midCtaLabel="Arrange a Confidential Briefing"
      midCtaHref="/usa/contact"
    />
  );
}
