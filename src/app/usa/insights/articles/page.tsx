import type { Metadata } from 'next';
import EditorialPage from '../../components/EditorialPage';
import type {
  EditorialFaq,
  EditorialSection,
  EditorialStat,
} from '../../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/insights/articles';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'US CRE Market Articles: Frameworks & Deal Walkthroughs | Murivest';
const DESCRIPTION =
  'Murivest articles on US commercial real estate — investment frameworks, market-regime analysis, investor behaviour and anonymised deal-structure walkthroughs for institutional investors and private principals.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'commercial real estate articles',
    'US CRE thought leadership',
    'real estate investment frameworks',
    'deal structure walkthrough',
    'market regime analysis real estate',
    'institutional real estate insights',
    'Murivest articles',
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

/* ─── DATA ────────────────────────────────────────────────────── */
const CRUMBS = [
  { name: 'Home', path: '/' },
  { name: 'United States', path: '/usa' },
  { name: 'Insights', path: '/usa/insights' },
  { name: 'Articles', path: PATH },
];

const STATS: EditorialStat[] = [
  { value: '06', label: 'Article series' },
  { value: '05', label: 'Editorial tests' },
  { value: '04', label: 'Reading steps' },
  { value: '0%', label: 'Sponsored content' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'scope',
    eyebrow: 'Editorial Scope',
    title: 'Frameworks for principals',
    titleEm: 'who decide for themselves.',
    variant: 'editorial',
    paragraphs: [
      'Murivest Articles is the long-form channel of our Insights desk. Each piece takes a single question that matters to a principal or investment committee and works through it with a framework, evidence and a clear statement of what remains uncertain.',
      'The series draws on live mandate experience — underwriting debates, structuring choices, negotiation lessons and the recurring errors we see in papers. Client identities and confidential terms are never disclosed; where we use an example it is an anonymised composite.',
      'We write for readers who want to think clearly about US real estate, not to be sold a narrative. Articles do not recommend specific assets or securities and do not promise outcomes.',
    ],
    atAGlance:
      'A monthly series covering investment frameworks, market regimes, investor behaviour, deal-structure walkthroughs, sector deep dives and cross-border playbooks. General information only, written by the Murivest advisory team.',
    cards: [
      {
        title: 'One question per piece',
        desc: 'Each article is organised around a single decision or misconception, rather than a survey of the news.',
      },
      {
        title: 'Anonymised composites',
        desc: 'Examples are drawn from mandate experience but are composites, not client disclosures or offers.',
      },
      {
        title: 'No house product',
        desc: 'We do not use articles to promote a fund, listing or sponsor. There is nothing to buy at the end.',
      },
    ],
  },
  {
    id: 'series',
    eyebrow: 'The Article Series',
    title: 'Six lines of enquiry,',
    titleEm: 'one standard of rigour.',
    variant: 'cards',
    intro:
      'Articles are grouped into six recurring series. Each can be read independently, though the frameworks build on one another.',
    cards: [
      {
        tag: 'Series 01',
        title: 'Investment Frameworks',
        desc: 'How we approach risk pricing, sector allocation and entry-point discipline — the questions a committee should settle before it sees a deal.',
      },
      {
        tag: 'Series 02',
        title: 'Market Regime Analysis',
        desc: 'Observations on the forces shaping US real estate: monetary policy, supply and demand imbalances, and structural rotation between sectors.',
      },
      {
        tag: 'Series 03',
        title: 'Investor Behaviour',
        desc: 'What institutional allocators and family offices are prioritising, how pricing is evolving and where capital is actually deploying.',
      },
      {
        tag: 'Series 04',
        title: 'Deal-Structure Walkthroughs',
        desc: 'Anonymised reviews of transaction mechanics — capital stacks, joint ventures, preferred equity, 1031 sequencing and closing governance.',
      },
      {
        tag: 'Series 05',
        title: 'Sector Deep Dives',
        desc: 'Multifamily, industrial, office, retail and specialty assets examined through the same underwriting lens, with attention to submarket evidence.',
      },
      {
        tag: 'Series 06',
        title: 'Cross-Border Playbooks',
        desc: 'Practical coordination notes for non-US principals — entity and treaty questions, currency, source of funds and multi-time-zone execution.',
      },
    ],
  },
  {
    id: 'themes',
    eyebrow: 'Current Themes',
    title: 'Questions we are',
    titleEm: 'writing on now.',
    variant: 'table',
    intro:
      'A snapshot of the questions currently in the editorial pipeline. It is indicative and changes as evidence and market conditions develop.',
    table: {
      caption: 'Exhibit A · Themes in the editorial pipeline',
      sideNote: 'Indicative · general information only',
      columns: ['Theme', 'Core question', 'Series'],
      rows: [
        ['The bid–ask gap', 'What finally clears price discovery between buyers and sellers?', 'Market Regime'],
        ['Debt maturity walls', 'Where refinancing risk is real and where it is overstated', 'Frameworks'],
        ['Sun Belt supply', 'Which growth metros can absorb new apartment deliveries?', 'Sector Deep Dive'],
        ['Family-office governance', 'How should multi-generational capital approve real estate?', 'Investor Behaviour'],
        ['1031 buyer demand', 'How exchange capital is shaping pricing for mid-market assets', 'Deal Walkthrough'],
        ['Inbound capital', 'Why currency and withholding now decide more cross-border bids', 'Cross-Border'],
      ],
      note: 'Themes are indicative editorial topics, not recommendations or forecasts. Publication dates are not guaranteed.',
    },
  },
  {
    id: 'craft',
    eyebrow: 'How We Write',
    title: 'Five tests every',
    titleEm: 'article must pass.',
    variant: 'kv',
    intro:
      'Before publication each article is checked against the same set of standards. The tests are deliberately demanding.',
    rows: [
      {
        k: 'The decision test',
        v: 'Does the piece help a reader make or challenge a decision? If it only describes the market, it is not yet an article.',
      },
      {
        k: 'The evidence test',
        v: 'Is every factual claim sourced or clearly framed as our observation? Estimates are labelled as estimates.',
      },
      {
        k: 'The steelman test',
        v: 'Is the strongest opposing view represented fairly? A framework that only beats a straw man is not useful.',
      },
      {
        k: 'The conflict test',
        v: 'Are Murivest’s own commercial interests disclosed where relevant? Articles do not promote specific offerings.',
      },
      {
        k: 'The limits test',
        v: 'Does the piece say what it cannot conclude — and where the reader needs their own legal, tax or investment advice?',
      },
    ],
  },
  {
    id: 'theses',
    eyebrow: 'Selected Theses',
    title: 'Positions we have',
    titleEm: 'put in writing.',
    variant: 'dark',
    intro:
      'Where we hold a view we publish it alongside the evidence that would prove it wrong. These are illustrative of the arguments developed in the series.',
    paragraphs: [
      'A thesis is not a promise. Each of these is held tentatively and revisited as the data develops. None is a recommendation to acquire or dispose of any particular asset.',
    ],
    cards: [
      {
        title: 'Leverage no longer hides weak plans',
        desc: 'At higher financing costs, business plans that depend on cap-rate compression or aggressive rent growth are exposed. Underwriting quality matters more than it did a decade ago.',
      },
      {
        title: 'Submarket evidence beats national averages',
        desc: 'National vacancy and rent series obscure the differences that decide returns. The investable unit is the submarket, not the metro or the country.',
      },
      {
        title: 'Governance is a return factor',
        desc: 'Principal-led committees with written briefs and clear stop conditions consistently avoid the deals that look cheapest for a reason.',
      },
    ],
    quote:
      'An article succeeds when a reader finishes it disagreeing better — not when they finish it agreeing more easily.',
  },
  {
    id: 'engage',
    eyebrow: 'From Article to Briefing',
    title: 'When a question',
    titleEm: 'needs a conversation.',
    variant: 'steps',
    intro:
      'Articles are a starting point. Where a question is live for a principal or committee, the next step is a confidential briefing.',
    steps: [
      {
        step: '01',
        title: 'Identify the live question',
        desc: 'Separate the general theme from the specific decision your committee must take, and note the date by which it must be taken.',
      },
      {
        step: '02',
        title: 'Gather your own data',
        desc: 'Bring the assumptions, constraints and existing positions that make your situation different from the general case.',
      },
      {
        step: '03',
        title: 'Request a briefing',
        desc: 'Murivest will discuss the framework in confidence, including where it may not apply to your position.',
      },
      {
        step: '04',
        title: 'Decide on scope',
        desc: 'If useful, we record a written scope and KYC/AML pack before any asset-level work begins.',
      },
    ],
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What topics do Murivest Articles cover?',
    answer:
      'Six series: investment frameworks, market regime analysis, investor behaviour, anonymised deal-structure walkthroughs, sector deep dives and cross-border playbooks. All relate to US commercial real estate and the decisions principals make.',
  },
  {
    question: 'Are the deal walkthroughs based on real transactions?',
    answer:
      'They are anonymised composites drawn from mandate experience. Client identities, financial terms and confidential details are never disclosed, and composites are not representations of any single transaction.',
  },
  {
    question: 'Do articles recommend specific investments?',
    answer:
      'No. Articles are general information and analysis. They do not recommend specific assets, securities or sponsors and are not an offer or solicitation.',
  },
  {
    question: 'How often are articles published?',
    answer:
      'The series is roughly monthly, though cadence follows substance. Longer studies are published on the Research desk, and shorter observations in Commentary.',
  },
  {
    question: 'Can I republish an article?',
    answer:
      'Short extracts may be quoted with attribution to Murivest and a link to the original. Full republication or commercial use requires written consent; contact the team through the contact page.',
  },
  {
    question: 'How do articles differ from Murivest Research?',
    answer:
      'Articles develop a framework or argument in a readable format. Research papers are longer sector or market studies with fuller data exhibits, published on the research desk for institutional allocators.',
  },
  {
    question: 'Do you accept external contributions?',
    answer:
      'We do not publish unsolicited external articles under the Murivest byline. We may engage specialist contributors for specific pieces, with authorship and any interests disclosed.',
  },
  {
    question: 'How do I discuss an article with the team?',
    answer:
      'Request a confidential briefing through the contact page, noting the article and the decision it relates to. We will confirm whether a discussion or a mandate is the appropriate next step.',
  },
];

const RELATED = [
  { label: 'Insights Hub', href: '/usa/insights' },
  { label: 'Market Analysis', href: '/usa/insights/analysis' },
  { label: 'Commentary', href: '/usa/insights/commentary' },
  { label: 'Murivest Research', href: '/usa/research' },
  { label: 'Resources · Guides', href: '/usa/resources/guides' },
  { label: 'Resources · Glossary', href: '/usa/resources/glossary' },
];

const SOURCES = [
  {
    label: 'Federal Reserve: Beige Book',
    href: 'https://www.federalreserve.gov/monetarypolicy/beigebook/default.htm',
  },
  {
    label: 'SEC: Investor Bulletin on Real Estate Investment Trusts',
    href: 'https://www.sec.gov/oiea/investor-alerts-and-bulletins/ib_reits',
  },
  {
    label: 'IRS: Like-Kind Exchanges Under IRC Section 1031',
    href: 'https://www.irs.gov/businesses/small-businesses-self-employed/like-kind-exchanges-under-irc-section-1031',
  },
];

const NOTICE =
  'Murivest Articles are general information and commentary, not tax, legal, accounting or investment advice, and not an offer or solicitation for any security or asset. Walkthroughs are anonymised composites. Murivest provides mandate-based real estate advisory and sourcing under written scope, subject to KYC/AML verification. No return is guaranteed.';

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
      publisher: { '@id': `${BASE}/#organization` },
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

/* ─── PAGE ────────────────────────────────────────────────────── */
export default function ArticlesPage() {
  return (
    <EditorialPage
      eyebrow="Insights · Articles"
      title="Frameworks for"
      titleEm="the thinking principal."
      description="Long-form articles on US commercial real estate — investment frameworks, market regimes, investor behaviour, anonymised deal walkthroughs and cross-border playbooks, written from live mandate practice."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="What the article series covers, how it is written and how it differs from our research."
      related={RELATED}
      sources={SOURCES}
      notice={NOTICE}
      reviewed="2026-11-21"
      closingTitle="A framework is a beginning."
      closingEm="A briefing makes it specific."
      closingDescription="If an article speaks to a live decision, bring us the context. We will test the framework against your position in confidence."
      primaryLabel="Request a Confidential Briefing"
      primaryHref="/usa/contact"
      secondaryLabel="Read Market Analysis"
      secondaryHref="/usa/insights/analysis"
      jsonLd={jsonLd}
      midCtaTitle="Good writing clarifies the question."
      midCtaEm="Good advice answers it."
      midCtaLabel="Discuss a Question"
      midCtaHref="/usa/contact"
    />
  );
}
