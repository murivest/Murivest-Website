import type { Metadata } from 'next';
import EditorialPage, {
  type EditorialFaq,
  type EditorialSection,
} from '../components/EditorialPage';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/sale-leaseback';
const URL = `${BASE}${PATH}`;
const LAST_REVIEWED = '2026-11-21';

const TITLE = 'Sale-Leaseback Advisory for Commercial Real Estate Owners | Murivest USA';
const DESCRIPTION =
  'Sale-leaseback advisory for US owner-occupiers and corporate real estate owners: unlock equity in mission-critical property while retaining operational control under a long-term lease — sourced, structured and negotiated on a mandate basis.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'sale leaseback advisory USA',
    'commercial real estate sale leaseback',
    'unlock equity owner occupied property',
    'corporate real estate monetization',
    'net lease sale leaseback',
    'sale leaseback investor',
    'owner occupier capital release',
    'Murivest sale leaseback',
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
  { name: 'Sale-Leaseback', path: PATH },
];

const STATS = [
  { value: 'Stay & Operate', label: 'Control retained under lease' },
  { value: 'Long-Dated', label: 'Lease terms built around the business' },
  { value: 'Credit Underwritten', label: 'Buyers price the occupier, not just the bricks' },
  { value: 'Written Scope', label: 'Process and fees documented' },
];

const SECTIONS: EditorialSection[] = [
  {
    id: 'monetise',
    eyebrow: 'Monetise Without Moving',
    title: 'Your property is capital.',
    titleEm: 'Your lease keeps it working.',
    variant: 'editorial',
    paragraphs: [
      'A sale-leaseback separates two things that owner-occupiers usually hold together: ownership of the real estate and use of the space. The owner-occupier sells the property to an investor and simultaneously signs a long-term lease back, converting illiquid brick and land into cash while staying in the same building, with the same address and the same operations.',
      'For many companies, the capital tied up in real estate is the largest underused asset on the balance sheet. A sale-leaseback can release it to fund growth, repay expensive debt, finance equipment or acquisitions, or return capital to shareholders — without disrupting the business or moving the team.',
      'Murivest advises owner-occupiers on sale-leaseback transactions. We assess whether the structure makes sense against the alternatives, position the property and lease for the right investor, and run a confidential process from the initial briefing through to closing. We coordinate with the company’s counsel, tax advisers and, where required, licensed brokers.',
    ],
    atAGlance:
      'A sale-leaseback is appropriate for owner-occupied commercial real estate — industrial, warehouse, manufacturing, retail, medical, office or special-use — where the occupier expects to remain in the property for the long term and wants to release equity without moving. Whether it is the right route depends on the company’s cost of capital, tax position, lease obligations and plans.',
  },
  {
    id: 'who-uses',
    eyebrow: 'Who Uses Sale-Leasebacks',
    title: 'Four kinds of occupier,',
    titleEm: 'one common goal.',
    intro:
      'The structure suits businesses whose real estate is mission-critical, whose operations would be costly to relocate and whose capital has a better use elsewhere.',
    variant: 'cards',
    cards: [
      {
        tag: 'Industrial',
        title: 'Manufacturers & Distributors',
        desc: 'Owners of plants, warehouses and distribution hubs with long operating horizons. The property is essential to the business, but the capital can fund automation, capacity or acquisitions.',
      },
      {
        tag: 'Healthcare',
        title: 'Medical & Healthcare Operators',
        desc: 'Physician groups, clinics, surgery centres and specialist operators who own their premises. Buyers value long leases with creditworthy tenant operators and predictable escalations.',
      },
      {
        tag: 'Retail & Franchise',
        title: 'Retailers & Franchise Groups',
        desc: 'Established retail and franchise operators with good locations. Sale-leasebacks can fund new units, remodels or debt reduction while preserving the trading locations.',
      },
      {
        tag: 'Corporate & Office',
        title: 'Owner-Occupied Offices & Campuses',
        desc: 'Companies that own their headquarters or campus but want capital for the core business — often paired with partial space rationalisation or a longer-term commitment.',
      },
      {
        tag: 'Special-use',
        title: 'Special-Purpose Facilities',
        desc: 'Cold storage, food processing, labs, auto and logistics facilities where the property is difficult to replicate and the tenant’s covenant is strong.',
      },
      {
        tag: 'Growth',
        title: 'Founder-Led & Sponsor-Backed Companies',
        desc: 'Businesses seeking growth capital without further equity dilution or traditional debt — releasing real estate equity while keeping control of operations.',
      },
    ],
  },
  {
    id: 'lease-economics',
    eyebrow: 'Lease Economics',
    title: 'The buyer is underwriting',
    titleEm: 'two assets at once.',
    intro:
      'A sale-leaseback buyer prices the real estate and the lease together. The lease terms are as important to the buyer as the building.',
    variant: 'table',
    table: {
      caption: 'Exhibit A · Lease Terms That Drive Pricing',
      sideNote: 'Indicative · negotiated case by case',
      columns: ['Term', 'What the buyer tests', 'Owner consideration'],
      rows: [
        ['Lease length', 'Remaining term beyond financing and investor hold horizon', 'Longer term typically improves price but lengthens commitment'],
        ['Rent structure', 'Base rent, escalations and market comparability', 'Fixed annual bumps are common; CPI-linked rents shift inflation risk'],
        ['Lease type', 'Net, double-net or gross and who bears repairs, insurance and tax', 'Absolute-net transfers more cost risk but may simplify budgeting'],
        ['Tenant credit', 'Financial strength, guaranty and operating history', 'A corporate or parent guaranty may be required by buyers'],
        ['Renewal options', 'Options, fair-market rent provisions and notice periods', 'Flexibility for the business versus value to the buyer'],
        ['Purchase option', 'Whether the tenant may buy the asset back and at what price', 'Rarely offered at below-market; negotiate carefully with tax counsel'],
        ['Assignment & sublet', 'Flexibility to assign or sublet if the business changes', 'Balanced against buyer’s desire for tenant continuity'],
      ],
      note: 'Illustrative only. Lease terms interact with price, accounting treatment and tax outcomes. Murivest does not provide legal, tax or accounting advice; the tenant’s counsel and advisers should approve the lease and accounting position before signing.',
    },
  },
  {
    id: 'underwriting',
    eyebrow: 'Underwriting the Occupier',
    title: 'What the buyer will ask',
    titleEm: 'about your business.',
    intro:
      'In a sale-leaseback, the lease is only as good as the tenant. Buyers diligence the company with the same seriousness as the property.',
    variant: 'kv',
    rows: [
      {
        k: 'Financial strength',
        v: 'Three years of financial statements, profitability, cash flow, leverage and liquidity. Buyers want to see that the rent is comfortably covered by operating cash flow.',
      },
      {
        k: 'Guaranty and covenant',
        v: 'Whether the lease is guaranteed by the operating company, a parent or principals, and any financial covenants or reporting obligations the tenant will accept.',
      },
      {
        k: 'Rent coverage',
        v: 'The ratio of the tenant’s EBITDA or operating cash flow to annual rent. Higher coverage supports a lower cap rate and better pricing.',
      },
      {
        k: 'Operating history at the site',
        v: 'How long the business has occupied the property, its importance to the operation and any relocation alternatives. A mission-critical site commands better terms.',
      },
      {
        k: 'Property condition and capex',
        v: 'Roof, structure, MEP, environmental and deferred maintenance. Buyers will price or escrow for capital needs and may require a capital plan from the tenant.',
      },
      {
        k: 'Industry and credit risk',
        v: 'Sector stability, customer concentration, regulatory risk and macro sensitivity. Cyclical or distressed industries face higher cap rates or buyer reluctance.',
      },
    ],
  },
  {
    id: 'process',
    eyebrow: 'The Process',
    title: 'From ownership to',
    titleEm: 'leasehold capital.',
    intro:
      'A sale-leaseback is a real estate sale and a lease negotiation running in parallel. The timetable must respect both.',
    variant: 'steps',
    steps: [
      {
        step: '01',
        title: 'Confidential Feasibility Briefing',
        desc: 'We review the property, the business, the balance sheet and the capital need, and compare a sale-leaseback with refinancing, a JV or other options.',
      },
      {
        step: '02',
        title: 'Structure & Preparation',
        desc: 'We define the ideal lease profile, prepare the property and tenant package, coordinate valuation, environmental and condition reports, and agree the mandate in writing.',
      },
      {
        step: '03',
        title: 'Targeted Buyer Outreach',
        desc: 'We approach a curated group of net-lease investors, REITs, family offices and institutional buyers under NDA, with KYC/AML verification before detailed materials.',
      },
      {
        step: '04',
        title: 'Offer Comparison & Lease Negotiation',
        desc: 'We compare proposals on price, lease terms, certainty and conditions, and advise the tenant through negotiation of the purchase agreement and lease.',
      },
      {
        step: '05',
        title: 'Diligence & Simultaneous Closing',
        desc: 'We coordinate property and tenant diligence and align the sale closing with the lease commencement so the business continues without interruption.',
      },
    ],
  },
  {
    id: 'boundaries',
    eyebrow: 'Boundaries',
    title: 'The right structure,',
    titleEm: 'or an honest no.',
    variant: 'dark',
    paragraphs: [
      'A sale-leaseback is not free money. It converts ownership into a long-term rent obligation, and over the life of the lease the tenant can pay substantially more than the sale proceeds in rent. It makes sense when the released capital earns a higher return in the business than the cost of that rent, or when it solves a balance-sheet problem that cannot be solved otherwise.',
      'We will also flag when accounting, tax or financing realities change the picture — for example where the transaction is treated as a financing rather than a sale, or where existing debt makes a closing impractical. Those questions belong with the company’s own accountants, tax advisers and counsel, and we coordinate with them.',
    ],
    cards: [
      {
        title: 'No Guaranteed Pricing',
        desc: 'Cap rates and proceeds depend on the property, the lease, tenant credit and market conditions. We do not guarantee a price or a closing.',
      },
      {
        title: 'No Tax or Accounting Advice',
        desc: 'We do not advise on gain recognition, accounting treatment or financial reporting. The tenant must obtain its own advice before committing.',
      },
      {
        title: 'No Securities Activity',
        desc: 'Murivest does not offer or sell securities. Where a transaction involves a securities offering, it is made only by licensed and registered parties.',
      },
    ],
    quote:
      'A sale-leaseback trades ownership for a promise. Make sure the rent is cheaper than the opportunity it funds.',
  },
];

const FAQS: EditorialFaq[] = [
  {
    question: 'What is a sale-leaseback in commercial real estate?',
    answer:
      'A sale-leaseback is a transaction in which an owner-occupier sells a property to an investor and simultaneously leases it back for a defined term. The occupier releases equity tied up in the real estate and continues to use the property, now as a tenant.',
  },
  {
    question: 'Why would a company use a sale-leaseback instead of a loan?',
    answer:
      'A sale-leaseback can release more capital than a mortgage, particularly for special-use or fully built-out properties, and does not add traditional debt covenants in the same way. It can also transfer property risk and capital expenditure obligations to the buyer. The trade-off is a long-term lease obligation and loss of ownership upside. The right choice depends on the company’s cost of capital and plans.',
  },
  {
    question: 'Does a sale-leaseback affect accounting or tax treatment?',
    answer:
      'It can. Whether a transaction is treated as a sale or a financing, how the lease is accounted for under applicable standards, and how any gain is taxed depend on the specific facts and current rules. Murivest does not provide accounting or tax advice; your accountants, tax advisers and counsel should analyse the transaction before you commit.',
  },
  {
    question: 'What types of properties work for a sale-leaseback?',
    answer:
      'Industrial, warehouse, manufacturing, retail, medical, office, special-use and logistics properties can all work where the occupier intends to stay long term and the tenant covenant is strong. Properties that are difficult to reposition for another tenant may attract a narrower buyer group or require a longer lease.',
  },
  {
    question: 'How long should the lease be?',
    answer:
      'Buyers typically look for a lease term that extends beyond their financing and hold horizon. Common terms range from ten to twenty years, depending on the asset, tenant credit and buyer type. Longer terms generally support better pricing but commit the business for longer, so the term should be aligned with the company’s genuine occupancy needs.',
  },
  {
    question: 'Who buys sale-leaseback properties?',
    answer:
      'Net-lease investors, REITs, private equity real estate funds, family offices, insurance companies and high-net-worth 1031 buyers. Each has a different appetite for tenant credit, lease term, asset type and price point. We target the buyer group whose underwriting matches the transaction.',
  },
  {
    question: 'Will I have to move or change how I operate?',
    answer:
      'No. The point of a sale-leaseback is to stay in place. The property changes hands, but the occupier continues operating under a lease that is negotiated to reflect its needs, generally on a triple-net or modified-net basis.',
  },
  {
    question: 'How does Murivest get paid on a sale-leaseback?',
    answer:
      'Murivest is compensated by the occupier under a written mandate, typically with a retainer for feasibility and preparation plus a success fee on closing, set out in the mandate letter. Any co-brokerage or third-party compensation is disclosed in advance.',
  },
];

const RELATED = [
  { label: 'Owners Hub', href: '/usa/owners' },
  { label: 'Recapitalization', href: '/usa/owners/recapitalization' },
  { label: 'Asset Sales', href: '/usa/owners/asset-sales' },
  { label: 'Disposition Advisory', href: '/usa/sell/disposition' },
  { label: 'Submit an Opportunity', href: '/usa/submit-a-deal' },
];

const NOTICE =
  'This page is general information and is not tax, legal, accounting or investment advice. Murivest provides mandate-based commercial real estate advisory and sourcing, working alongside the occupier’s own counsel, tax advisers, accountants and licensed US professionals. Transactions are subject to written scope, KYC/AML verification, confidentiality and market conditions, and no price, timing, financing or outcome is guaranteed.';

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

export default function SaleLeasebackPage() {
  return (
    <EditorialPage
      eyebrow="Sale-Leaseback"
      title="Own the business."
      titleEm="Lease the building."
      description="Murivest advises owner-occupiers on sale-leaseback transactions across the United States — releasing capital tied up in mission-critical property while keeping the keys, the address and operational control under a long-term lease built around the business."
      crumbs={CRUMBS}
      stats={STATS}
      sections={SECTIONS}
      faqs={FAQS}
      related={RELATED}
      notice={NOTICE}
      reviewed={LAST_REVIEWED}
      closingTitle="Your real estate may be"
      closingEm="your most underused source of capital."
      closingDescription="Begin with a confidential feasibility briefing. We will assess whether a sale-leaseback makes sense against your alternatives and what the market would require."
      primaryLabel="Request a Feasibility Briefing"
      primaryHref="/usa/contact"
      secondaryLabel="Submit a Property"
      secondaryHref="/usa/submit-a-deal"
      jsonLd={jsonLd}
      midCtaAfter={2}
      midCtaTitle="The lease is the price of the capital."
      midCtaEm="Negotiate both together."
      midCtaLabel="Discuss a Sale-Leaseback"
      midCtaHref="/usa/contact"
    />
  );
}
