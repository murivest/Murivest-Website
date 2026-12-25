import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
  type EditorialStat,
} from '../../components/EditorialPage';

const BASE = 'https://murivest.com';
const PATH = '/usa/invest/opportunities';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Investment Opportunities | Confidential US Real Estate | Murivest';
const DESCRIPTION =
  'Confidential, qualification-gated commercial real estate opportunities in the United States: off-market and brokered acquisitions, recapitalisations, development sites and 1031 replacement assets matched to a written investor brief.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'off-market commercial real estate opportunities',
    'confidential real estate opportunities',
    'US commercial real estate acquisitions',
    'institutional real estate opportunities',
    'family office real estate opportunities',
    '1031 replacement property opportunities',
    'value-add multifamily opportunities',
    'commercial real estate deal sourcing',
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
  { name: 'Invest', path: '/usa/invest' },
  { name: 'Opportunities', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: 'Confidential', label: 'No public listings or property addresses' },
  { value: 'Brief-led', label: 'Opportunities matched to written criteria' },
  { value: '6 Sectors', label: 'Multifamily, industrial, logistics, office, retail, data centres' },
  { value: 'NDA-gated', label: 'Qualification and KYC/AML before disclosure' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'overview',
    eyebrow: 'How the Opportunity Set Works',
    title: 'Opportunities are matched',
    titleEm: 'to a brief, not broadcast.',
    paragraphs: [
      'Murivest does not operate a public marketplace, a listing portal or a fund with inventory to place. Opportunities reach investors through a controlled process: an investor’s written criteria are agreed, qualification and KYC/AML are completed, and only then are relevant opportunities, with enough information to make an informed first decision, presented under confidentiality.',
      'That discipline protects everyone involved. Sellers and sponsors share information on the basis that it will not be circulated; investors see opportunities that genuinely fit their strategy, sector, market and ticket size rather than a firehose of broker flyers. The result is a shorter pipeline, a higher proportion of relevant opportunities and a clearer record of what was reviewed and why it was rejected.',
      'Opportunities come from three broad sources: our own origination and principal relationships, licensed US brokers and investment sales teams with whom we work on specific mandates, and sponsors or owners seeking capital or a recapitalisation. We disclose the source and our role in every presentation, and we do not accept undisclosed compensation from any counterparty.',
    ],
    atAGlance:
      'A confidential, criteria-led opportunity set spanning off-market and brokered acquisitions, recapitalisations, development and joint-venture opportunities, and 1031 replacement assets. Access follows a written brief, qualification, KYC/AML verification and a confidentiality agreement — never a public listing.',
  },
  {
    id: 'access',
    variant: 'steps',
    eyebrow: 'Access and Qualification',
    title: 'Four steps from enquiry',
    titleEm: 'to confidential opportunity pack.',
    intro:
      'Access is deliberately staged. The sequence ensures that investors see relevant opportunities and that owners and sponsors can share information with confidence.',
    steps: [
      {
        step: '01',
        title: 'Confidential briefing',
        desc: 'We establish the investor’s strategy, sectors, target markets, ticket size, leverage, hold period and timing. No property information is exchanged at this stage.',
      },
      {
        step: '02',
        title: 'Qualification and KYC/AML',
        desc: 'Identity, beneficial ownership, source of funds at a high level and sanctions status are verified. For entities, the investor provides its constitutional and authority documents.',
      },
      {
        step: '03',
        title: 'Written criteria and NDA',
        desc: 'Criteria are documented in a short written brief and a confidentiality agreement is executed. Only then are opportunity summaries released.',
      },
      {
        step: '04',
        title: 'Matched presentations',
        desc: 'Relevant opportunities are presented with a summary, key metrics, the source of the opportunity and our role — followed by data-room access for those the investor wishes to pursue.',
      },
    ],
  },
  {
    id: 'sectors',
    variant: 'cards',
    eyebrow: 'What Reaches Investors',
    title: 'Six sectors.',
    titleEm: 'A defined range of situations.',
    intro:
      'We concentrate on situations where our underwriting and execution capability adds most: income assets with a clear business plan, recapitalisations, selective development and 1031 replacement assets.',
    cards: [
      {
        tag: 'Income',
        title: 'Stabilised core-plus assets',
        desc: 'Well-located multifamily, industrial, logistics and necessity retail assets with durable income, modest value-add potential and financeable debt profiles.',
      },
      {
        tag: 'Business plan',
        title: 'Value-add and repositioning',
        desc: 'Multifamily renovation, office repositioning, retail redevelopment and industrial conversion — assets where capital and active management can change the income profile.',
      },
      {
        tag: 'Capital structure',
        title: 'Recapitalisations and preferred equity',
        desc: 'Situations where an owner needs liquidity, a partner buy-out or growth capital, and an investor can take a structured position alongside or instead of common equity.',
      },
      {
        tag: 'Development',
        title: 'Development and joint ventures',
        desc: 'Entitled or near-entitled residential, industrial and mixed-use sites, and joint-venture opportunities with experienced local sponsors, subject to rigorous partner and feasibility review.',
      },
      {
        tag: 'Tax-deferred',
        title: '1031 replacement assets',
        desc: 'Multifamily and other replacement properties screened for debt replacement, value and closeability, and sequenced against the investor’s 45- and 180-day deadlines.',
      },
      {
        tag: 'Selective',
        title: 'Opportunistic and special situations',
        desc: 'Distressed debt, recapitalisation-driven acquisitions and data-centre or specialised opportunities where the risk can be analysed and priced explicitly.',
      },
    ],
  },
  {
    id: 'illustrative',
    variant: 'table',
    eyebrow: 'Illustrative Typologies',
    title: 'What a matched opportunity',
    titleEm: 'typically looks like.',
    intro:
      'The table below illustrates the kinds of situations that pass through our mandate work. It is not a list of live offerings, and no property, price or return shown should be read as available or achievable.',
    table: {
      caption: 'Exhibit A · Illustrative opportunity typologies',
      sideNote: 'Composite examples only — not live offers',
      columns: ['Typology', 'Typical size', 'Business plan', 'Key risks tested'],
      rows: [
        ['Sun Belt value-add multifamily', '150–300 units', 'Unit interiors, amenity and operations; rent to market', 'Supply pipeline, capex, rent regulation'],
        ['Core-plus industrial / logistics', '100k–400k sq ft', 'Lease-up or modest reversion to market rent', 'Tenant concentration, reversion, site access'],
        ['Grocery-anchored necessity retail', '50k–150k sq ft', 'Anchor renewal, shop-unit leasing, pad development', 'Lease rollover, trade-area depth, e-commerce'],
        ['Office repositioning', '80k–250k sq ft', 'Capex-led repositioning and lease-up in a strong submarket', 'Occupancy, capex, refinancing window'],
        ['Recapitalisation / preferred equity', 'Sponsor-specific', 'Liquidity or growth capital with defined return and controls', 'Structure, sponsor alignment, exit path'],
        ['Infill residential development', 'Site-specific', 'Entitlement, construction and lease-up with a local partner', 'Entitlement, construction cost, absorption'],
      ],
      note:
        'Illustrative composites only. They are not offers, listings, client disclosures or forecasts. Any live opportunity is presented confidentially with actual information, and outcomes depend on asset selection, execution and market conditions.',
    },
  },
  {
    id: 'diligence',
    variant: 'kv',
    eyebrow: 'Inside the Opportunity Pack',
    title: 'What investors receive',
    titleEm: 'before committing time.',
    intro:
      'An opportunity summary is designed to let an investor decide quickly whether to spend time on deeper diligence. It is candid about what is not yet known.',
    rows: [
      {
        k: 'Opportunity summary',
        v: 'Asset or situation description, location, sector, size, strategy fit, source of the opportunity and our role, together with the reason it fits the investor’s brief.',
      },
      {
        k: 'Indicative economics',
        v: 'Asking or target price where appropriate, current and projected income, capital plan, leverage parameters and a summary of the downside case. Projections are estimates, not promises.',
      },
      {
        k: 'Underwriting highlights',
        v: 'Market and submarket evidence, rent and occupancy comparisons, tenant or rent-roll profile, capex estimate and exit assumptions, each with the key risks identified.',
      },
      {
        k: 'Seller or sponsor background',
        v: 'Who is on the other side, their track record where relevant, and any known conflicts or conditions. We assess counterparties as sceptically as assets.',
      },
      {
        k: 'Data room and diligence',
        v: 'Access to a controlled data room for investors who proceed, covering leases or rent roll, operating statements, physical reports, title, surveys and contracts, as available.',
      },
      {
        k: 'Process and timetable',
        v: 'Offer deadline, expected diligence period, financing and closing timetable, and the decision gates at which the investor’s approval is required.',
      },
    ],
  },
  {
    id: 'conduct',
    variant: 'dark',
    eyebrow: 'Confidentiality and Conduct',
    title: 'Discretion is',
    titleEm: 'part of the service.',
    intro:
      'Owners, sponsors and investors all need to know how information will be handled. Our rules are simple and apply to every opportunity, whatever its size.',
    cards: [
      {
        title: 'No public listings',
        desc: 'Property addresses, pricing and counterparty identities are not published on this website or circulated publicly. This page describes typologies only.',
      },
      {
        title: 'Qualification first',
        desc: 'KYC/AML verification and a confidentiality agreement precede any asset-level disclosure. Data-room access is controlled and logged.',
      },
      {
        title: 'One side only',
        desc: 'Where we act for a buyer or investor, we do not also represent the seller on the same transaction. Where we introduce a sponsor, we disclose it.',
      },
      {
        title: 'No undisclosed fees',
        desc: 'We do not accept undisclosed compensation from sellers, sponsors or lenders. Any third-party fee payable in a transaction is disclosed to the investor in writing.',
      },
      {
        title: 'No inventory, no pressure',
        desc: 'We do not own the assets we present. There is no book to clear, and no incentive to recommend a transaction that fails the brief.',
      },
      {
        title: 'Advisory, not advice on tax or law',
        desc: 'Tax, legal, accounting and securities advice remain with the investor’s appointed professionals, with whom we coordinate as needed.',
      },
    ],
    quote:
      'The right opportunity set is small, specific and confidential. Scale comes from the quality of the match, not the length of the list.',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'Can I browse current opportunities on this website?',
    answer:
      'No. We do not publish a public listing of opportunities. Sellers, sponsors and investors share confidential information on the basis that it is not circulated publicly. This page describes the typologies of opportunities we see; actual opportunities are presented privately to qualified investors after a briefing, KYC/AML verification and a confidentiality agreement.',
  },
  {
    question: 'How do I gain access to opportunities?',
    answer:
      'Begin with a confidential briefing through our contact page. We will discuss your strategy, sectors, markets, ticket size and timing, complete KYC/AML verification, document your criteria in a short brief and agree confidentiality terms. Matched opportunity summaries follow.',
  },
  {
    question: 'Do I need to be an institutional investor?',
    answer:
      'No. We work with institutions, family offices, private equity funds, high-net-worth and ultra-high-net-worth principals, international investors and developers. What matters is that the investor is qualified, has a clear written brief and can move at the pace a transaction requires. We will say plainly if we do not think we are the right adviser.',
  },
  {
    question: 'Are the opportunities on this page live offerings?',
    answer:
      'No. The table on this page contains illustrative composites of the kinds of situations that pass through our mandate work. It is not a list of live offerings, and no property, price or return shown should be read as available or achievable. Any live opportunity is presented confidentially with actual information.',
  },
  {
    question: 'Where do your opportunities come from?',
    answer:
      'From three broad sources: our own origination and principal relationships, licensed US brokers and investment sales teams working on specific mandates, and sponsors or owners seeking capital or a recapitalisation. We disclose the source and our role in every presentation, and we do not accept undisclosed compensation from any counterparty.',
  },
  {
    question: 'How quickly can I see opportunities after briefing?',
    answer:
      'Timing depends on how closely your brief matches current origination. A narrow brief in a competitive sector and market may take longer; a broad mandate with flexible timing will see more. We report on the pipeline at the agreed cadence even when there is little that meets the brief, and we do not present marginal opportunities to fill a report.',
  },
  {
    question: 'Do you offer financing alongside opportunities?',
    answer:
      'We can coordinate financing through our capital advisory work — sourcing debt and equity from agency lenders, banks, life companies, debt funds and institutional partners — but we do not lend or commit capital ourselves. Financing remains subject to lender underwriting, and we coordinate with the investor’s finance and legal advisers.',
  },
  {
    question: 'Is property information kept confidential?',
    answer:
      'Yes. KYC/AML verification and confidentiality terms are agreed before any asset-level disclosure. Data-room access is controlled and logged, and information is shared only with parties the investor approves, on a need-to-know basis, under NDA where required.',
  },
];

const RELATED = [
  { label: 'Investment Strategies', href: '/usa/invest/strategies' },
  { label: 'Investment Criteria', href: '/usa/invest/criteria' },
  { label: 'Investor Mandates', href: '/usa/invest/mandates' },
  { label: 'Investor Profiles', href: '/usa/investors' },
  { label: 'Featured Deals', href: '/usa/deals/featured' },
  { label: 'Off-Market Deals', href: '/usa/deals/off-market' },
];

const NOTICE =
  'This page is general information about how Murivest presents opportunities and is not an offer to sell or a solicitation to buy any security or real property. Illustrative typologies are composites, not live offerings or forecasts. Nothing here is tax, legal, accounting, investment or securities advice, and no return or outcome is promised. Access to confidential opportunities is subject to qualification, KYC/AML verification, a signed confidentiality agreement and, where relevant, a written mandate. Properties are not published publicly, and all transactions depend on asset selection, execution and market conditions.';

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

export default function OpportunitiesPage() {
  return (
    <EditorialPage
      eyebrow="Investment Opportunities"
      title="A short list,"
      titleEm="matched to your brief."
      description="Confidential, qualification-gated opportunities across US commercial real estate — acquisitions, value-add business plans, recapitalisations, development and 1031 replacement assets — matched to written criteria rather than broadcast."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="Direct answers to the questions investors ask about how opportunities are sourced, qualified and shared."
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      jsonLd={jsonLd}
      midCtaAfter={2}
      midCtaTitle="Share your criteria."
      midCtaEm="We will tell you honestly what the market offers."
      midCtaLabel="Request a Confidential Briefing"
      midCtaHref="/usa/contact"
      primaryLabel="Request Access"
      primaryHref="/usa/contact"
      secondaryLabel="View Investment Criteria"
      secondaryHref="/usa/invest/criteria"
      closingTitle="The right opportunity begins"
      closingEm="with a clear brief."
      closingDescription="Begin with a confidential briefing. We will define your criteria, complete qualification and show you only the opportunities that genuinely fit — or tell you plainly when nothing does."
    />
  );
}
