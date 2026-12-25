import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
} from '../../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/capital/equity';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Equity Financing & Institutional Equity Sourcing | Murivest USA';
const DESCRIPTION =
  'Equity advisory and sourcing for US commercial real estate: joint-venture equity, preferred equity, co-investment and institutional equity structured around the business plan and introduced through licensed professionals under written mandate.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'commercial real estate equity financing',
    'joint venture equity real estate',
    'preferred equity structuring',
    'co-investment real estate',
    'institutional equity sourcing',
    'JV waterfall advisory',
    'equity placement advisory USA',
    'Murivest equity financing',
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
  { name: 'Capital', path: '/usa/capital' },
  { name: 'Equity Financing', path: PATH },
];

const STATS = [
  { value: 'Four Structures', label: 'JV · Preferred · Co-investment · Institutional' },
  { value: 'Advisory-Only', label: 'No fund · no balance sheet · no product' },
  { value: 'Written Mandate', label: 'Scope, fees and governance agreed first' },
  { value: 'KYC/AML Verified', label: 'Every principal and source qualified' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'mandate',
    eyebrow: 'The Equity Mandate',
    title: 'Equity is structured for the business plan,',
    titleEm: 'not the template.',
    variant: 'editorial',
    paragraphs: [
      'Equity capital is not one instrument. A joint-venture partner, a preferred-equity investor and an institutional co-investor each bring different return expectations, governance rights and exit mechanics. Murivest advises sponsors and owners on the form of equity that fits the asset and the business plan, then introduces capital through appropriately licensed professionals where required.',
      'Our role is advisory and sourcing. We do not manage a fund, invest our own capital or pool client funds, so the structure we recommend is not constrained by a standard set of terms. Waterfall, promote, preferred return, governance and exit mechanics are designed deliberately and tested against the downside case.',
      'Any securities offering or placement is conducted through appropriately licensed broker-dealers or placement professionals alongside Murivest. We prepare the institutional materials, define the written scope and manage the process from first introduction to closing coordination.',
    ],
    atAGlance:
      'An equity mandate typically delivers a structuring memorandum, waterfall and return sensitivity analysis, an investor or partner universe matched to the mandate, a confidential introduction process and coordination of diligence through closing. All engagements are fee-based, subject to written scope, KYC/AML verification and confidentiality.',
  },
  {
    id: 'structures',
    eyebrow: 'Equity Structures',
    title: 'Four forms of equity,',
    titleEm: 'one disciplined process.',
    intro:
      'We advise on and source the principal equity structures used in US commercial real estate, matching the form to the risk profile, governance needs and return objectives.',
    variant: 'cards',
    cards: [
      {
        tag: 'Partnership',
        title: 'Joint-Venture Equity',
        desc: 'LP/GP structures that align sponsor and capital around a defined business plan, waterfall, promote and governance framework, with exit mechanics agreed up front.',
      },
      {
        tag: 'Subordinate',
        title: 'Preferred Equity',
        desc: 'Structured capital that sits behind debt and ahead of common equity, bridging a gap in the stack while preserving sponsor control and upside participation.',
      },
      {
        tag: 'Direct',
        title: 'Co-Investment',
        desc: 'Bilateral or programme equity from institutional partners seeking exposure alongside an operating sponsor, sized and structured for the specific asset or portfolio.',
      },
      {
        tag: 'Programmatic',
        title: 'Institutional Equity',
        desc: 'Larger allocations from pension funds, endowments, insurance capital and family offices, typically requiring institutional reporting, governance and documented underwriting.',
      },
      {
        tag: 'Sponsor',
        title: 'Sponsor Equity',
        desc: 'Advice on the sizing and form of first-loss sponsor capital, which lenders and partners read as the clearest signal of conviction and alignment.',
      },
      {
        tag: 'Exit',
        title: 'Recapitalisation Equity',
        desc: 'Fresh equity introduced to refinance, buy out a partner or fund the next phase of an asset, structured alongside existing debt and ownership.',
      },
    ],
  },
  {
    id: 'waterfall',
    eyebrow: 'Economics & Governance',
    title: 'Value is won or lost',
    titleEm: 'in the waterfall.',
    intro:
      'The economics of an equity partnership are set long before capital is deployed. These are the terms we test and negotiate with the sponsor’s counsel.',
    variant: 'table',
    table: {
      caption: 'Exhibit A · Equity Term Comparison',
      sideNote: 'Illustrative framework · not advice',
      columns: ['Structure', 'Priority', 'Return profile', 'Control rights', 'Typical use'],
      rows: [
        ['Preferred equity', 'Ahead of common', 'Fixed preferred return, limited upside', 'Protective covenants, cure rights', 'Gap capital, recapitalisation'],
        ['JV equity', 'Common with waterfall', 'Preferred return, then promote split', 'Major decisions, budget, exit', 'Acquisition, development'],
        ['Co-investment', 'Common alongside sponsor', 'Shared promoted economics', 'Information and consent rights', 'Single asset or portfolio'],
        ['Institutional equity', 'Common or preferred', 'Programme target return', 'Reporting, governance, ESG', 'Scaled platforms, portfolios'],
        ['Sponsor equity', 'First loss, last out', 'Residual promote and fees', 'Operational control', 'Alignment beneath all layers'],
      ],
      note: 'Indicative comparison only. Actual terms depend on the asset, sponsor track record, market conditions and negotiation. This is not an offer or solicitation of any security and is not tax, legal or investment advice.',
    },
  },
  {
    id: 'process',
    eyebrow: 'Structuring Discipline',
    title: 'Alignment before',
    titleEm: 'capital.',
    variant: 'kv',
    rows: [
      {
        k: 'Structure & waterfall',
        v: 'Preferred return, catch-up, promote, clawbacks, fees and residual splits modelled across base and downside scenarios before any introduction.',
      },
      {
        k: 'Governance',
        v: 'Major decisions, budgets, leasing, financing and exit rights documented so sponsor and partner authority is clear from day one.',
      },
      {
        k: 'Institutional materials',
        v: 'Investment memorandum, model and data room prepared to the standard institutional equity expects, shortening diligence.',
      },
      {
        k: 'Matched introduction',
        v: 'A confidential process across equity providers whose mandate, cheque size and risk appetite fit the asset — not a generic list.',
      },
      {
        k: 'Licensing & disclosure',
        v: 'Any securities placement is performed by appropriately licensed broker-dealers or placement professionals, with roles documented in writing.',
      },
      {
        k: 'No outcome guarantees',
        v: 'We do not guarantee a partner, a return, a valuation or a closing date. Commitments are subject to investor diligence and approval.',
      },
    ],
  },
  {
    id: 'boundaries',
    eyebrow: 'Boundaries & Compliance',
    title: 'What an equity mandate',
    titleEm: 'does and does not do.',
    variant: 'dark',
    paragraphs: [
      'We advise on structure and coordinate introductions; we do not offer securities, manage funds or make investment decisions for investors. Every equity commitment is the result of the provider’s own diligence and credit or investment committee approval.',
      'We also do not advise on the tax treatment of partnership interests, depreciation, 1031 exchange qualification or securities law compliance. Those questions belong with the sponsor’s own tax, legal and securities counsel.',
    ],
    cards: [
      {
        title: 'Advisory-Only',
        desc: 'No fund, no proprietary capital and no pooled client money. The structure follows the asset and the sponsor’s objectives.',
      },
      {
        title: 'Licensed Execution',
        desc: 'Any securities offering or placement is performed by appropriately licensed broker-dealers or placement professionals.',
      },
      {
        title: 'No Return Guarantees',
        desc: 'No distribution, preferred return, promote or exit value is promised. Returns depend on asset performance and market conditions.',
      },
    ],
    quote:
      'The best partnership is the one that still works when the business plan runs late and the market turns.',
  },
  {
    id: '',
    eyebrow: 'Engage Murivest',
    title: 'Structure and source your equity.',
    variant: 'cta',
    ctaTitle: 'Design the partnership',
    ctaEm: 'before you seek the partner.',
    ctaLabel: 'Discuss Equity Financing',
    ctaHref: '/usa/contact',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What equity structures does Murivest advise on?',
    answer:
      'Joint-venture equity, preferred equity, co-investment, institutional equity and sponsor equity, together with recapitalisation equity for existing assets. The form is matched to the asset, the business plan, governance needs and the return the capital seeks.',
  },
  {
    question: 'Does Murivest invest its own capital or manage a fund?',
    answer:
      'No. Murivest does not manage a fund, invest its own capital or pool client funds. It advises on structure and coordinates introductions, which keeps the recommendation independent of any proprietary product.',
  },
  {
    question: 'Is Murivest a broker-dealer or placement agent?',
    answer:
      'No. Any securities offering or placement is performed by appropriately licensed broker-dealers or placement professionals alongside Murivest. Murivest does not hold itself out as a broker-dealer, placement agent or investment adviser.',
  },
  {
    question: 'What is the difference between preferred equity and mezzanine debt?',
    answer:
      'Mezzanine debt is a loan secured by the ownership interest, with interest and a fixed maturity. Preferred equity is an equity interest with a preferred return and priority over common equity, but no fixed repayment obligation. The choice depends on the structure, tax position and desired control rights.',
  },
  {
    question: 'How is the equity waterfall structured?',
    answer:
      'Typically a preferred return to the capital partner, a catch-up, then a promote split between sponsor and partner, with tiers above a hurdle. Terms such as fees, reserves, clawbacks and residual splits are modelled across base and downside cases before introduction.',
  },
  {
    question: 'What documents are needed to begin an equity mandate?',
    answer:
      'Typically the asset or pipeline summary, business plan, operating model, sponsor track record, sources and uses, debt terms and ownership structure. KYC/AML verification is completed on all principals before engagement, and confidentiality is governed by written agreement.',
  },
  {
    question: 'Do you work with international investors?',
    answer:
      'Yes, where the structure and tax position are clear. Cross-border equity typically requires coordination on entity structure, FIRPTA withholding, banking and reporting. We work alongside the investor’s own tax and legal advisers on those questions.',
  },
  {
    question: 'How is an equity mandate priced?',
    answer:
      'Fees are agreed in writing before work begins, typically a fixed fee, retainer or success-based basis depending on scope and complexity. Any placement fee or securities compensation payable to licensed professionals is disclosed and documented separately.',
  },
];

const RELATED = [
  { label: 'All Capital Services', href: '/usa/capital' },
  { label: 'Debt Financing', href: '/usa/capital/debt' },
  { label: 'Recapitalization', href: '/usa/capital/recapitalization' },
  { label: 'Capital Advisory', href: '/usa/capital/capital-advisory' },
  { label: 'Capital Introduction', href: '/usa/capital/capital-introduction' },
];

const NOTICE =
  'This page is general information and is not tax, legal, accounting or investment advice, and nothing on it is an offer or solicitation of any security. Murivest provides mandate-based commercial real estate advisory and sourcing, working alongside the investor’s own advisers and licensed US professionals. Murivest does not manage a fund, pool capital, invest its own capital or act as a broker-dealer, placement agent or investment adviser. Indicative structures and tables are illustrative only; no partner, return or outcome is guaranteed. All engagements are subject to written scope, KYC/AML verification and confidentiality.';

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

export default function EquityPage() {
  return (
    <EditorialPage
      eyebrow="Capital · Equity Financing"
      title="Equity structured for"
      titleEm="the business plan."
      description="Murivest advises on and sources joint-venture, preferred, co-investment and institutional equity for US commercial real estate — designing the waterfall, governance and exit terms around the asset, then introducing capital through appropriately licensed professionals."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      faqsIntro="Direct answers on structures, waterfalls, licensing and what an equity mandate does and does not cover."
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="Structure and source"
      closingEm="your equity."
      closingDescription="Tell us the asset, the business plan and the capital need. We will map the equity form, the waterfall and a written scope before any introduction is made."
      primaryLabel="Discuss Equity Financing"
      primaryHref="/usa/contact"
      secondaryLabel="Explore Debt Financing"
      secondaryHref="/usa/capital/debt"
      jsonLd={jsonLd}
      midCtaAfter={-1}
    />
  );
}
