import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
  type EditorialStat,
} from '../../components/EditorialPage';

const BASE = 'https://murivest.com';
const PATH = '/usa/investors/high-net-worth';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'High Net Worth Investors | US Real Estate Advisory | Murivest';
const DESCRIPTION =
  'Mandate-based US commercial real estate advisory for qualified high-net-worth individuals and trusts: direct acquisitions, 1031 exchange replacement sourcing, portfolio diversification and institutional-quality underwriting without institutional bureaucracy.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'high net worth real estate investing',
    'HNW commercial real estate advisory',
    'qualified high net worth real estate',
    '1031 exchange replacement property',
    'direct commercial real estate ownership',
    'private investor commercial real estate',
    'trust real estate investment',
    'commercial real estate advisory for individuals',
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
  { name: 'Investors', path: '/usa/investors' },
  { name: 'High Net Worth', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: 'Direct', label: 'Ownership options from single asset to portfolio' },
  { value: '1031 Ready', label: 'Replacement sourcing and deadline governance' },
  { value: 'One Principal', label: 'Advised under written scope, not a sales desk' },
  { value: 'KYC/AML', label: 'Verification and confidentiality before disclosure' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'overview',
    eyebrow: 'Private Capital, Institutional Standard',
    title: 'Direct real estate, advised',
    titleEm: 'without the sales pressure.',
    paragraphs: [
      'High-net-worth investors often come to commercial real estate after a liquidity event — the sale of a business, an inheritance, a maturing portfolio or a 1031 exchange with a deadline running. They want direct ownership, tangible income and control, but they do not want to be sold a property by a broker whose only product is the one in front of them. Murivest exists for that gap: institutional-quality sourcing, underwriting and coordination, on a mandate-only basis, for the individual or trust rather than a fund.',
      'We work with qualified high-net-worth individuals, family trusts and private investors who are committing capital to US commercial real estate directly or alongside a small group of co-investors. Mandates range from a single acquisition or a 1031 replacement search to a multi-year programme building a diversified income portfolio. Each begins with a written brief and a conversation about liquidity, income needs, tax position and how much management the investor actually wants.',
      'We are an adviser and sourcing firm, not a broker selling inventory, a fund manager or a tax adviser. We do not provide tax, legal, accounting or securities advice, and we do not act as a licensed US real estate broker. Where a transaction calls for those services, we coordinate with the investor’s own tax counsel, attorney, lender and, where required, a licensed US broker. We are candid about the limits of our role and about the risks in every opportunity we present.',
    ],
    atAGlance:
      'Mandate-based US commercial real estate advisory for qualified high-net-worth individuals and trusts: direct acquisitions, 1031 exchange replacement sourcing, portfolio diversification and disposal support — scoped in writing, preceded by KYC/AML verification and delivered alongside the investor’s own tax and legal advisers.',
  },
  {
    id: 'services',
    variant: 'cards',
    eyebrow: 'What We Help With',
    title: 'From a single acquisition',
    titleEm: 'to a diversified income portfolio.',
    intro:
      'Most private investors need one or two of the following at any given time. The mandate is scoped around what is actually needed, not a fixed package.',
    cards: [
      {
        tag: 'Acquisition',
        title: 'Direct property sourcing',
        desc: 'Off-market and brokered multifamily, industrial, retail and select office assets matched to a written brief on market, size, yield, leverage and hold period.',
      },
      {
        tag: 'Tax-deferred',
        title: '1031 replacement search',
        desc: 'Replacement property sourcing and deadline governance under the 45- and 180-day clocks, working alongside the investor’s qualified intermediary and tax counsel.',
      },
      {
        tag: 'Diversification',
        title: 'Portfolio building and rebalancing',
        desc: 'A sequenced plan to spread capital across sectors, markets and tenants, including hold-or-sell analysis on existing holdings and reinvestment of proceeds.',
      },
      {
        tag: 'Financing',
        title: 'Debt and leverage coordination',
        desc: 'Introductions to and coordination with agency, bank, life company and debt-fund lenders, with loan-to-value, coverage and debt replacement modelled before offers are made.',
      },
      {
        tag: 'Exit',
        title: 'Disposition and timing',
        desc: 'Pricing evidence, buyer targeting and process coordination when the right decision is to sell, including coordination with a licensed US broker where required.',
      },
      {
        tag: 'Access',
        title: 'Institutional situations, privately',
        desc: 'Select co-investment, preferred equity and recapitalisation opportunities that would not normally reach a private investor, assessed with the same rigour as a direct purchase.',
      },
    ],
  },
  {
    id: 'fit',
    variant: 'table',
    eyebrow: 'Where a Mandate Fits',
    title: 'Honest about who',
    titleEm: 'we can help.',
    intro:
      'Not every private investor is best served by a direct commercial real estate mandate. The table sets out where our model adds value and where another route is usually better.',
    table: {
      caption: 'Exhibit A · Fit for a Murivest private investor mandate',
      sideNote: 'General guide; every enquiry is assessed individually',
      columns: ['Situation', 'Fit with Murivest', 'Usual route', 'What to expect'],
      rows: [
        ['Liquidity event seeking direct income', 'Strong', 'Acquisition mandate', 'Written brief, matched sourcing, full underwriting'],
        ['1031 exchange with deadline', 'Strong', '1031 advisory mandate', 'Replacement sourcing and deadline governance'],
        ['Legacy holdings needing consolidation', 'Strong', 'Portfolio / disposition mandate', 'Hold-or-sell analysis and sequenced execution'],
        ['First direct purchase, modest ticket', 'Selective', 'Co-investment or another adviser', 'Candid view on whether direct is right yet'],
        ['Seeking passive, hands-off income', 'Limited', 'DST or fund via licensed professionals', 'We explain the trade-offs and do not sell securities'],
        ['Need to borrow against existing property', 'Limited', 'Capital advisory mandate', 'Debt sourcing coordination; no lending by Murivest'],
      ],
      note:
        'The table is a general guide to fit and is not investment advice. Murivest does not publish a minimum ticket; we consider mandates where the programme supports institutional-quality underwriting and fits our sector and market coverage. We will tell you plainly if another route is more appropriate.',
    },
  },
  {
    id: 'tax',
    variant: 'kv',
    eyebrow: '1031 Exchanges and Your Advisers',
    title: 'The deadline is ours to govern.',
    titleEm: 'The tax advice is not.',
    intro:
      'For many private investors the exchange is the reason for the mandate. We are precise about where our role ends and the investor’s tax and legal advisers begin.',
    rows: [
      {
        k: 'Our 1031 role',
        v: 'Replacement property sourcing against the exchange brief, underwriting, bid support and day-by-day governance of the 45-day identification and 180-day closing deadlines.',
      },
      {
        k: 'Qualified intermediary',
        v: 'The qualified intermediary holds the proceeds and prepares exchange documentation. We coordinate with the QI on identification notices and closing mechanics, but we do not act as a QI.',
      },
      {
        k: 'Tax counsel',
        v: 'Exchange eligibility, boot, debt replacement, basis, depreciation and state tax consequences are analysed by the investor’s tax adviser. We provide the transaction facts they need and will not opine on tax treatment.',
      },
      {
        k: 'Identification strategy',
        v: 'We explain the three-property, 200% and 95% rules in plain terms and help the investor and tax counsel choose a strategy that preserves flexibility without over-committing.',
      },
      {
        k: 'DST and TIC backstops',
        v: 'Where a passive backstop is appropriate, we explain the trade-offs of DST and TIC interests. These are securities or fractional interests offered only through licensed professionals; Murivest does not sponsor, sell or recommend them as securities.',
      },
      {
        k: 'Legal and lender advice',
        v: 'Contract, title, survey, entity and financing decisions remain with the investor’s attorney and lender. We coordinate the process and keep every deadline visible.',
      },
    ],
  },
  {
    id: 'access',
    variant: 'editorial',
    eyebrow: 'How We Work',
    title: 'Institutional access,',
    titleEm: 'privately handled.',
    intro:
      'Private investors should receive the same quality of process as an institution — and more candour, because there is no committee to hide behind.',
    paragraphs: [
      'We begin with a confidential briefing covering your objectives, liquidity needs, existing holdings, tax position (in coordination with your advisers), experience with commercial real estate and the level of involvement you want in management. That conversation determines whether a direct mandate makes sense, and if so, what it should cover.',
      'Once scope and fees are agreed in writing and KYC/AML verification is complete, we prepare a short written brief: sectors, markets, asset size, going-in yield, leverage, hold period and exit assumptions. Opportunities are then sourced and presented with a candid summary, a recommendation or rejection, and a clear view of the downside. We do not send marginal opportunities to keep a pipeline busy.',
      'Through diligence and closing we coordinate the investor’s attorney, tax adviser, lender, qualified intermediary and, where required, a licensed US broker. After closing we can remain involved for reporting, hold-or-sell analysis and the next acquisition, or step back until the next decision point. The mandate is set by what you need, not by a product to sell.',
    ],
    cards: [
      {
        title: 'A single point of accountability',
        desc: 'One mandate letter, one decision log and one adviser accountable for coordination — rather than a chain of brokers, lenders and consultants each holding a fragment of the process.',
      },
      {
        title: 'No pressure, no inventory',
        desc: 'We do not own the assets we present. There is no book to clear and no incentive to recommend a transaction that fails the brief.',
      },
      {
        title: 'Coordination with your advisers',
        desc: 'Your tax counsel, attorney and existing wealth adviser remain central. We provide the commercial analysis and coordination they need to advise you properly.',
      },
    ],
  },
  {
    id: 'governance',
    variant: 'dark',
    eyebrow: 'Confidentiality and Conduct',
    title: 'Your name is not',
    titleEm: 'a marketing asset.',
    intro:
      'Private investors value discretion, and rightly so. These commitments apply to every private client mandate from the first conversation.',
    cards: [
      {
        title: 'Discretion by default',
        desc: 'Your identity, holdings and objectives are shared only with parties you approve, under NDA where required and on a need-to-know basis.',
      },
      {
        title: 'Written scope and fees',
        desc: 'Scope, fee basis, authority and reporting are agreed in writing before work begins. No undisclosed compensation is accepted from counterparties.',
      },
      {
        title: 'One principal at a time',
        desc: 'We do not represent both buyer and seller on the same transaction and do not place our interests ahead of the investor’s brief.',
      },
      {
        title: 'No guaranteed outcomes',
        desc: 'We commit to process, candour and coordination — not to a return, an IRR or a closing. Projections are estimates, not promises.',
      },
      {
        title: 'Clear boundaries',
        desc: 'We provide commercial real estate advisory and sourcing, not tax, legal, accounting, insurance or securities advice, and not licensed brokerage.',
      },
      {
        title: 'KYC/AML verification',
        desc: 'Identity, beneficial ownership and sanctions status are verified before any confidential or asset-level information is exchanged.',
      },
    ],
    quote:
      'A good adviser for private capital is measured by the deals they talk you out of as much as the ones they bring you.',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'Who is a high-net-worth investor for Murivest?',
    answer:
      'We work with qualified high-net-worth individuals, family trusts and private investors committing capital to direct US commercial real estate or a structured co-investment. There is no published minimum ticket; what matters is that the programme is large enough to support institutional-quality underwriting, diligence and reporting and fits our sector and market coverage.',
  },
  {
    question: 'Is Murivest a broker or a fiduciary?',
    answer:
      'Murivest is a mandate-based commercial real estate advisory and sourcing firm. We are not a licensed US real estate broker, a fund manager or a broker-dealer. Where a transaction requires licensed brokerage, securities, legal or tax services, those are provided by the investor’s appointed US professionals, and we coordinate with them under the written mandate.',
  },
  {
    question: 'Can Murivest help with a 1031 exchange?',
    answer:
      'Yes. We source replacement properties and govern the 45- and 180-day deadlines alongside your qualified intermediary and tax counsel. The exchange itself, identification mechanics, boot and debt replacement analysis and tax reporting remain with those professionals. We do not act as a qualified intermediary or give tax advice.',
  },
  {
    question: 'Do I need to buy a large asset on my own?',
    answer:
      'No. Depending on your brief and ticket size, options include a single direct acquisition, a small portfolio, a co-investment alongside other private investors, or a structured position such as preferred equity in a recapitalisation. We will explain the trade-offs, including the loss of control that comes with co-investment or passive structures.',
  },
  {
    question: 'How much involvement will I have in management?',
    answer:
      'That is your choice and is recorded in the brief. Some investors want full control over asset management and leasing; others prefer a professional operator or property manager. Where a hands-off, passive structure such as a DST or fund is more appropriate, we will say so, even though Murivest does not sponsor or sell those products.',
  },
  {
    question: 'How are your fees structured?',
    answer:
      'Fees are agreed in writing before work begins, typically a retainer plus a success fee or a fixed-scope fee depending on the work. Every component is set out in the mandate letter. We do not accept undisclosed compensation from sellers, sponsors or lenders, and any third-party fee payable in a transaction is disclosed to you in writing.',
  },
  {
    question: 'How is my confidentiality protected?',
    answer:
      'KYC/AML verification and confidentiality terms are agreed before any asset-level disclosure. Your identity, holdings and objectives are shared only with counterparties you approve, under NDA where required and on a need-to-know basis. Data-room access is controlled and logged.',
  },
  {
    question: 'How do I begin?',
    answer:
      'Submit a confidential enquiry through our contact page describing your objective, approximate capital, sectors or markets of interest and timeline. We will arrange a briefing to test whether a direct mandate is the right route and, if it is, follow with a short written scope before any engagement begins.',
  },
];

const RELATED = [
  { label: 'Ultra High Net Worth', href: '/usa/investors/ultra-high-net-worth' },
  { label: 'Family Offices', href: '/usa/investors/family-offices' },
  { label: '1031 Exchange Advisory', href: '/usa/1031-exchange' },
  { label: 'Investment Opportunities', href: '/usa/invest/opportunities' },
  { label: 'Investor Mandates', href: '/usa/invest/mandates' },
  { label: 'All Investor Profiles', href: '/usa/investors' },
];

const NOTICE =
  'This page is general information about Murivest’s advisory work with high-net-worth investors. It is not tax, legal, accounting, investment or securities advice, is not an offer to sell or a solicitation to buy any security, and nothing here promises a return or an investment outcome. Murivest provides commercial real estate advisory and sourcing on a mandate-only basis under written scope, subject to KYC/AML verification and confidentiality, alongside the investor’s own licensed US professionals.';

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

export default function HighNetWorthPage() {
  return (
    <EditorialPage
      eyebrow="High Net Worth"
      title="Direct real estate,"
      titleEm="advised with candour."
      description="Mandate-based US commercial real estate advisory for qualified high-net-worth individuals and trusts — direct acquisitions, 1031 replacement sourcing, portfolio diversification and institutional-quality underwriting without the sales pressure."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="Direct answers to the questions private investors and their advisers ask before appointing Murivest."
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      jsonLd={jsonLd}
      midCtaAfter={3}
      midCtaTitle="A private mandate should be as rigorous as an institutional one."
      midCtaEm="Start with the brief."
      midCtaLabel="Request a Confidential Briefing"
      midCtaHref="/usa/contact"
      primaryLabel="Request a Mandate"
      primaryHref="/usa/contact"
      secondaryLabel="Explore 1031 Exchange Advisory"
      secondaryHref="/usa/1031-exchange"
      closingTitle="Build the brief first."
      closingEm="The right property follows."
      closingDescription="Begin with a confidential briefing. We will discuss your objectives, liquidity needs and time horizon, then propose a short written scope before any search begins."
    />
  );
}
