import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
  type EditorialStat,
} from '../components/EditorialPage';

const BASE = 'https://murivest.com';
const PATH = '/usa/investors';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Investor Profiles | US Real Estate Capital Advisory | Murivest';
const DESCRIPTION =
  'Mandate-based US commercial real estate advisory for institutions, family offices, private equity, high-net-worth and ultra-high-net-worth principals, international investors and developers — one standard of governance, tailored to each type of capital.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'US commercial real estate advisory for investors',
    'institutional real estate advisory',
    'family office commercial real estate',
    'private equity real estate advisory',
    'high net worth real estate advisory',
    'ultra high net worth real estate',
    'international real estate investors USA',
    'developer capital advisory',
    'mandate-based real estate advisory',
    'Murivest Group Ltd',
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
  robots: {
    index: true,
    follow: true,
    'max-snippet': -1,
    'max-image-preview': 'large',
  },
};

const CRUMBS = [
  { name: 'Home', path: '/' },
  { name: 'United States', path: '/usa' },
  { name: 'Investors', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: '7 Profiles', label: 'Investor types we advise by mandate' },
  { value: 'Mandate-only', label: 'Written scope before any work begins' },
  { value: 'KYC/AML', label: 'Verification before confidential disclosure' },
  { value: 'One Standard', label: 'The same governance for every profile' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'overview',
    eyebrow: 'Why Investor Type Matters',
    title: 'The same discipline,',
    titleEm: 'tailored to the capital.',
    paragraphs: [
      'An insurance company, a single-family office and a development sponsor all invest in US commercial real estate, but they do not share a definition of risk, liquidity or time. A mandate that ignores those differences produces advice that is technically sound and commercially useless. Murivest begins with the investor — the source of capital, the decision rights, the tax position, the return requirement and the horizon — and builds the brief around it.',
      'Seven investor profiles appear below, each with its own page setting out how we typically work, the situations that fit and the questions we ask first. They share one standard of governance: mandate-only engagements, written scope, defined decision gates, KYC/AML verification, confidentiality by default and no undisclosed compensation from counterparties.',
      'We are an adviser and sourcing firm, not a fund, dealer or licensed US broker. We do not manage proprietary inventory or earn a spread on the other side of a trade. Where a transaction requires licensed brokerage, legal, tax or securities services, those are provided by the investor’s appointed US professionals, and we coordinate with them throughout the mandate.',
    ],
    atAGlance:
      'Seven investor profiles — institutional, family offices, private equity, high-net-worth, ultra-high-net-worth, international and developers — each advised under a written mandate. The brief differs by capital type; the standard of underwriting, governance and confidentiality does not.',
  },
  {
    id: 'profiles',
    variant: 'cards',
    eyebrow: 'Investor Profiles',
    title: 'Seven kinds of capital.',
    titleEm: 'One standard of care.',
    intro:
      'Select the profile closest to your situation for a detailed view of how we work, or begin with a confidential briefing if your requirement spans several.',
    cards: [
      {
        tag: 'Institutional',
        title: 'Institutional Investors',
        desc: 'Pension funds, endowments, foundations, insurers and RIAs seeking portfolio alignment, acquisition and disposition execution and institutional-grade reporting.',
      },
      {
        tag: 'Family capital',
        title: 'Family Offices',
        desc: 'Single- and multi-family offices consolidating or building direct US real estate allocations with discretion, flexibility on hold period and multi-generational governance.',
      },
      {
        tag: 'Funds',
        title: 'Private Equity',
        desc: 'Value-add, core-plus and opportunistic funds and programme vehicles seeking off-market sourcing, disciplined underwriting and execution capacity alongside their teams.',
      },
      {
        tag: 'Private clients',
        title: 'High Net Worth',
        desc: 'Qualified individuals and trusts making direct commercial real estate allocations, including 1031 exchange replacement sourcing and first-time institutional access.',
      },
      {
        tag: 'Private clients',
        title: 'Ultra High Net Worth',
        desc: 'Principal-led, large-scale and highly confidential mandates for UHNW individuals, family trusts and their advisers, with bespoke structuring coordination.',
      },
      {
        tag: 'Cross-border',
        title: 'International Investors',
        desc: 'Non-US family offices, institutions and private principals entering or repositioning within US real estate, with FIRPTA-aware coordination through specialist advisers.',
      },
      {
        tag: 'Sponsors',
        title: 'Developers',
        desc: 'Developers and operating partners seeking capital partners, recapitalisations, development site sourcing, joint ventures and disposition advisory.',
      },
    ],
  },
  {
    id: 'standard',
    variant: 'table',
    eyebrow: 'What Changes and What Does Not',
    title: 'The brief flexes.',
    titleEm: 'The governance does not.',
    intro:
      'Each investor profile changes the strategy, the asset profile, the leverage and the decision process. None of them changes the standards below.',
    table: {
      caption: 'Exhibit A · Profile differences against the common standard',
      sideNote: 'Typical positions; confirmed in the written mandate',
      columns: ['Dimension', 'Typical variation by profile', 'Common Murivest standard'],
      rows: [
        ['Strategy', 'Core-plus to opportunistic and development', 'Strategy agreed in writing before sourcing'],
        ['Hold period', 'Open-ended family capital to fixed-life funds', 'Exit case documented with downside sensitivity'],
        ['Leverage', 'Unlevered to structured preferred equity', 'Debt parameters agreed within the brief'],
        ['Decision process', 'Investment committee to single principal and advisers', 'Decision gates recorded in the mandate'],
        ['Reporting', 'Quarterly committee pack to deal-by-deal updates', 'Written reporting at the agreed cadence'],
        ['Confidentiality', 'Strict NDA for UHNW and cross-border principals', 'KYC/AML and confidentiality before disclosure'],
        ['Advice boundary', 'Varies by in-house tax and legal capability', 'Advisory only; tax, legal and securities with the investor’s advisers'],
      ],
      note:
        'The table is a general guide to how briefs differ by investor profile. It does not describe any individual engagement, and every mandate is scoped separately in writing.',
    },
  },
  {
    id: 'engage',
    variant: 'steps',
    eyebrow: 'How an Engagement Begins',
    title: 'From first conversation',
    titleEm: 'to written scope.',
    intro:
      'The route is the same for every investor profile. What differs is the depth of work and the decision gates that follow.',
    steps: [
      {
        step: '01',
        title: 'Confidential briefing',
        desc: 'A structured conversation covering objectives, constraints, capital source, time horizon, tax position (with advisers) and reporting expectations.',
      },
      {
        step: '02',
        title: 'KYC/AML verification',
        desc: 'Identity, beneficial ownership and sanctions status are verified before any confidential opportunity or asset-level information is exchanged.',
      },
      {
        step: '03',
        title: 'Written scope',
        desc: 'Mandate family, fee basis, authority, reporting cadence, decision gates and confidentiality terms are documented and signed by both parties.',
      },
      {
        step: '04',
        title: 'Criteria and execution',
        desc: 'The brief is translated into criteria, sourcing and underwriting commence, and opportunities are presented with a clear recommendation or rejection.',
      },
    ],
  },
  {
    id: 'confidentiality',
    variant: 'kv',
    eyebrow: 'Confidentiality and Boundaries',
    title: 'What every investor',
    titleEm: 'can expect from us.',
    intro:
      'Whatever the profile, these commitments are fixed. They are stated in every mandate and apply from the first conversation.',
    rows: [
      {
        k: 'Discretion by default',
        v: 'The investor’s identity, portfolio and objectives are shared only with parties approved by the investor, under NDA where required and on a need-to-know basis. Data-room access is controlled and logged.',
      },
      {
        k: 'No proprietary inventory',
        v: 'We do not sell our own assets or prioritise a captive fund. Every recommendation is tested against the investor’s written brief and nothing else.',
      },
      {
        k: 'No undisclosed compensation',
        v: 'We do not accept undisclosed fees from sellers, sponsors or lenders. Any third-party fee payable in a transaction is disclosed in writing to the investor.',
      },
      {
        k: 'No guaranteed outcomes',
        v: 'We commit to process, standard and reporting — not to a return, an IRR or a closing. Projections are estimates based on stated assumptions, and actual outcomes will differ.',
      },
      {
        k: 'Advisory boundary',
        v: 'Murivest provides commercial real estate advisory and sourcing. Tax, legal, accounting, insurance and securities advice remain with the investor’s appointed licensed US professionals, with whom we coordinate.',
      },
      {
        k: 'One principal at a time',
        v: 'We do not represent both buyer and seller on the same transaction. Conflicts are disclosed before work begins, and we step back where that is the cleaner course.',
      },
    ],
  },
  {
    id: 'governance',
    variant: 'dark',
    eyebrow: 'Governance and Conflicts',
    title: 'Advice without',
    titleEm: 'a captive product.',
    intro:
      'Institutional, family and private capital should not have to decode their adviser’s incentives. Our model is deliberately narrow so that the recommendation can be judged against the brief alone.',
    cards: [
      {
        title: 'Mandate-only engagements',
        desc: 'We act only under written scope, with defined fees, reporting and decision gates. No engagement begins on a handshake or an implied exclusivity.',
      },
      {
        title: 'Independent of capital',
        desc: 'We do not depend on a single lender, fund or sponsor to complete a mandate, which keeps our recommendation honest and our sequencing independent.',
      },
      {
        title: 'Adviser-coordinated',
        desc: 'Your investment committee, family advisers, tax counsel, lawyers and lenders remain central. We provide the commercial analysis and coordination they need.',
      },
      {
        title: 'Conflicts disclosed in writing',
        desc: 'Where an existing relationship touches a transaction, we disclose it before work begins and decline where the conflict cannot be managed cleanly.',
      },
      {
        title: 'Documented decisions',
        desc: 'Every opportunity reviewed is logged against the brief, including those rejected and the reasons why. The record survives changes of personnel and adviser.',
      },
      {
        title: 'Subject to verification',
        desc: 'All engagements are subject to KYC/AML verification, sanctions screening and confidentiality terms before confidential information is exchanged.',
      },
    ],
    quote:
      'The right adviser for a family office and the right adviser for a pension fund should share one quality above all: a standard that does not move with the size of the fee.',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'Which investor types does Murivest advise?',
    answer:
      'We advise seven profiles: institutional investors, family offices, private equity funds and vehicles, high-net-worth individuals and trusts, ultra-high-net-worth principals, international investors and developers. Each has a dedicated page describing how we typically work; our governance standard is the same across all of them.',
  },
  {
    question: 'How do I know which profile applies to me?',
    answer:
      'Most investors recognise themselves in one profile, but many span two — a family office with an internal fund, for example, or an international principal with a US trust. The profile is only a starting point. The written brief, not the label, determines how we work.',
  },
  {
    question: 'Is Murivest a fund, a broker or an adviser?',
    answer:
      'Murivest is a mandate-based commercial real estate advisory and sourcing firm. We do not manage a proprietary fund, hold inventory or act as a licensed US real estate broker or dealer. Where a transaction requires licensed brokerage, securities, legal or tax advice, we coordinate with appropriately licensed US professionals appointed by the investor.',
  },
  {
    question: 'What is a mandate and why does it matter?',
    answer:
      'A mandate is a written engagement recording scope, authority, fees, reporting, confidentiality and decision gates. It matters because it makes the adviser accountable to a documented standard rather than to a sales process, and it gives the investor’s committee or advisers a clear basis on which to judge each recommendation.',
  },
  {
    question: 'Do you work with smaller private investors?',
    answer:
      'We do not publish a minimum ticket. We consider mandates where the investment programme is large enough to support institutional-quality underwriting, diligence and reporting and fits our sector and market coverage. For smaller or first-time requirements, we will say plainly if a DST, syndication or another adviser is the more appropriate route.',
  },
  {
    question: 'How is confidentiality handled for private clients?',
    answer:
      'KYC/AML verification and confidentiality terms are agreed before any asset-level disclosure. The investor’s identity, portfolio and objectives are shared only with counterparties the investor approves, under NDA where required and on a need-to-know basis. Data-room access is controlled and logged.',
  },
  {
    question: 'Do you provide tax, legal or securities advice?',
    answer:
      'No. Murivest provides commercial real estate advisory and sourcing only. Nothing on this page or in our reports is tax, legal, accounting or investment advice, and nothing constitutes an offer of securities. We work with the investor’s tax counsel, lawyers and licensed professionals and can coordinate with them throughout a mandate.',
  },
  {
    question: 'How do I begin?',
    answer:
      'Submit a confidential enquiry through our contact page setting out your broad objective, sectors and markets under consideration, and timeline. We will arrange a briefing to test the fit and, if it makes sense, follow with a short written scope proposal before any engagement letter is signed.',
  },
];

const RELATED = [
  { label: 'Institutional Investors', href: '/usa/investors/institutional' },
  { label: 'Family Offices', href: '/usa/investors/family-offices' },
  { label: 'Private Equity', href: '/usa/investors/private-equity' },
  { label: 'High Net Worth', href: '/usa/investors/high-net-worth' },
  { label: 'Ultra High Net Worth', href: '/usa/investors/ultra-high-net-worth' },
  { label: 'International Investors', href: '/usa/investors/international' },
  { label: 'Developers', href: '/usa/investors/developers' },
  { label: 'Invest Platform', href: '/usa/invest' },
];

const NOTICE =
  'This page is general information about the investor profiles Murivest advises. It is not tax, legal, accounting, investment or securities advice, and nothing here promises a return or an investment outcome. Murivest provides advisory and sourcing services on a mandate-only basis under written scope, subject to KYC/AML verification and confidentiality. All engagements are tailored to the individual investor and undertaken alongside the investor’s own licensed US professionals.';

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
      about: { '@id': `${BASE}/#organization` },
      breadcrumb: { '@id': `${URL}#breadcrumb` },
      mainEntity: { '@id': `${URL}#faq` },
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
    {
      '@type': 'FAQPage',
      '@id': `${URL}#faq`,
      mainEntity: FAQS.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
  ],
};

export default function InvestorsPage() {
  return (
    <EditorialPage
      eyebrow="Investor Profiles"
      title="Seven kinds of capital."
      titleEm="One standard of governance."
      description="Institutions, family offices, private equity, high-net-worth and ultra-high-net-worth principals, international investors and developers — each advised by written mandate, to the same institutional standard."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="Direct answers to the questions investors and their advisers ask before appointing Murivest."
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      jsonLd={jsonLd}
      midCtaAfter={2}
      midCtaTitle="The brief begins with the investor, not the asset."
      midCtaEm="Tell us what kind of capital you represent."
      midCtaLabel="Request a Confidential Briefing"
      midCtaHref="/usa/contact"
      primaryLabel="Request a Mandate"
      primaryHref="/usa/contact"
      secondaryLabel="Explore the Invest Platform"
      secondaryHref="/usa/invest"
      closingTitle="The right mandate starts"
      closingEm="with the right conversation."
      closingDescription="Begin with a confidential briefing. We will map your objectives, constraints and decision process, then propose a short written scope — or tell you plainly if we are not the right adviser."
    />
  );
}
