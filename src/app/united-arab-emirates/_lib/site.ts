/* ————————————————————————————————————————————————
   MURIVEST UAE — LOCKED CONTENT MODEL
   Every locked string below is drawn from the Murivest UAE
   Locked Copy & Branding Specification. Locked strings are
   reproduced verbatim and must not be paraphrased.

   All internal links resolve under /united-arab-emirates/…
   so the folder can be dropped into the root project at
   src/app/ as murivest.com/united-arab-emirates.
   ———————————————————————————————————————————————— */

export const BASE = "/united-arab-emirates";

export type RouteKey =
  | "home"
  | "economy"
  | "government"
  | "demographics"
  | "land"
  | "mapIndex"
  | "capitalMarkets"
  | "differential"
  | "privateWealth"
  | "privateClient"
  | "research"
  | "emirates"
  | "calculators"
  | "properties"
  | "about"
  | "legal"
  | "transaction"
  | "conditions"
  | "regulatoryDirectory"
  | "emirate";

export const ROUTES: Record<Exclude<RouteKey, "emirate">, string> & {
  emirate: (slug: string) => string;
  property: (slug: string) => string;
} = {
  home: `${BASE}`,
  economy: `${BASE}/economy`,
  government: `${BASE}/government`,
  demographics: `${BASE}/demographics`,
  land: `${BASE}/land`,
  mapIndex: `${BASE}/map-index`,
  capitalMarkets: `${BASE}/capital-markets`,
  differential: `${BASE}/differential-intelligence`,
  privateWealth: `${BASE}/private-wealth`,
  privateClient: `${BASE}/private-client`,
  research: `${BASE}/research`,
  emirates: `${BASE}/emirates`,
  calculators: `${BASE}/calculators`,
  properties: `${BASE}/properties`,
  about: `${BASE}/about`,
  legal: `${BASE}/legal`,
  transaction: `${BASE}/transaction-intelligence`,
  conditions: `${BASE}/conditions-of-sale`,
  regulatoryDirectory: `${BASE}/regulatory-directory`,
  emirate: (slug: string) => `${BASE}/emirates/${slug}`,
  property: (slug: string) => `${BASE}/properties/${slug}`,
};

/* §10 — LOCKED META DESCRIPTIONS */
export const META: Record<Exclude<RouteKey, "emirate">, { title: string; description: string }> & {
  emirate: (name: string) => { title: string; description: string };
} = {
  home: {
    title: "Murivest UAE — The Concierge of Capital",
    description:
      "Commercial real estate services and economic intelligence across the UAE. Brokerage, asset management and investment property services. Mandate-only, non-pooled.",
  },
  economy: {
    title: "UAE Economic Intelligence | Murivest UAE",
    description:
      "Analysis of the UAE economy: GDP, fiscal position, trade, diversification and the forces that determine commercial property demand.",
  },
  government: {
    title: "UAE Government and National Strategy | Murivest UAE",
    description:
      "Federal structure, emirate-level strategy, free zones, land authorities and the policy decisions that shape commercial real estate.",
  },
  demographics: {
    title: "UAE Population and Demographics | Murivest UAE",
    description:
      "Population growth, migration, household formation and the demographic forces that underpin commercial property demand in the UAE.",
  },
  land: {
    title: "UAE Land Intelligence | Murivest UAE",
    description:
      "Where UAE land is, who controls it, how it is allocated, permitted use, development potential and ownership structures.",
  },
  mapIndex: {
    title: "UAE Capital Atlas | Murivest UAE",
    description:
      "Interactive geographic intelligence across all seven Emirates — cities, districts, free zones, infrastructure corridors and investment locations.",
  },
  capitalMarkets: {
    title: "UAE Commercial Capital Markets | Murivest UAE",
    description:
      "Institutional analysis of office, industrial, logistics, retail, hospitality, mixed-use and development land across the Emirates.",
  },
  differential: {
    title: "Differential Underwriting | Murivest UAE",
    description:
      "Commercial property evaluated through competing explanations, alternative assumptions, downside scenarios and disconfirming evidence.",
  },
  privateWealth: {
    title: "UAE Private Wealth Intelligence | Murivest UAE",
    description:
      "Editorial analysis of the UAE private wealth ecosystem: aviation, golf, automotive, hospitality, architecture, maritime assets and art.",
  },
  privateClient: {
    title: "Private Client | Murivest UAE",
    description:
      "Confidential engagement: private briefs, mandates, research access and secure document exchange.",
  },
  research: {
    title: "Institutional Research | Murivest UAE",
    description:
      "Original, source-backed analysis of the UAE economy, land, capital markets, commercial real estate and private wealth.",
  },
  emirates: {
    title: "The Seven Emirates | Murivest UAE",
    description:
      "Abu Dhabi, Dubai, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah and Fujairah — economic, demographic and commercial profiles.",
  },
  calculators: {
    title: "Commercial Property Calculators | Murivest UAE",
    description:
      "Professional calculators for ROI, yields, cap rates, DSCR, IRR, residual land value and differential underwriting.",
  },
  properties: {
    title: "UAE Commercial Assets | Murivest UAE",
    description:
      "Assets presented by Murivest UAE under formal mandate. Particulars are released to qualified investors under executed NDA.",
  },
  about: {
    title: "About Murivest UAE — The Concierge of Capital",
    description:
      "The UAE division of Murivest Group Ltd — commercial real estate services and economic intelligence under fiduciary standards.",
  },
  legal: {
    title: "Legal and Disclosures | Murivest UAE",
    description:
      "Privacy, terms, disclosures and regulatory information for murivest.com/united-arab-emirates.",
  },
  transaction: {
    title: "UAE Property Transaction Intelligence | Murivest UAE",
    description:
      "How a UAE property transaction proceeds: engagement, due diligence, contracts, completion and registration, explained as an institutional workflow.",
  },
  conditions: {
    title: "Conditions of Sale and Transaction Costs | Murivest UAE",
    description:
      "Transaction conditions, registration fee schedules and off-plan protections, presented as source-tagged information rather than universal rates.",
  },
  regulatoryDirectory: {
    title: "UAE Regulatory Directory | Murivest UAE",
    description:
      "The land and real estate regulatory authorities of all seven Emirates and the federal layer, with official channels and verification status.",
  },
  emirate: (name: string) => ({
    title: `${name} | Murivest UAE`,
    description: `${name} — economic, demographic, geographic and commercial real estate intelligence. Part of the Seven Emirates research series by Murivest UAE.`,
  }),
};

/* §1 — DICTIONARY ENTRY (verbatim; footer, meta, schema) */
export const DICTIONARY_ENTRY =
  "Murivest UAE n. The United Arab Emirates division of Murivest Group Ltd; an international commercial real estate services and economic intelligence platform operating from the UAE and serving private capital, institutional investors and family offices across the Emirates. Provides commercial real estate brokerage, property and asset management, investment property services, economic and geographic intelligence, differential underwriting, and confidential private client engagement. Does not pool capital, operate collective investment schemes, or offer unlicensed financial products. All engagements are by mandate only and subject to KYC/AML verification.";

/* §11 — ORGANIZATION SCHEMA (verbatim) */
export const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Murivest Group Ltd",
  alternateName: "Murivest UAE",
  url: "https://murivest.com/united-arab-emirates",
  logo: "https://murivest.com/logo.svg",
  description:
    "International commercial real estate services and investment firm operating across East Africa, the United Kingdom, the United Arab Emirates and other international markets.",
  areaServed: ["United Arab Emirates", "East Africa", "United Kingdom"],
  sameAs: [
    "https://murivest.com",
    "https://www.linkedin.com/company/murivest",
  ],
};

/* §5 — REBRANDING MANIFESTO (verbatim) */
export const MANIFESTO: { body: string[] } = {
  body: [
    "The Concierge of Capital.",
    "Capital. Intelligence. Real Assets.",
    "The United Arab Emirates is not a property market. It is a convergence of capital, geography, policy and infrastructure — a country engineered to move money, goods and people through a strategically positioned economy.",
    "To understand commercial real estate in the UAE, one must first understand the country: its economic engine, its fiscal position, its trade corridors, its demographics, its land, its free zones, its financial centres, its ports, its airports, its government strategy. Property values are the visible surface. The forces that determine them lie elsewhere.",
    "Murivest UAE exists to make those forces legible to capital.",
    "We do not introduce investors to buildings. We help capital understand the markets, economics, geography and underlying fundamentals that determine real estate value — and then we connect that understanding to commercial assets on a direct, non-pooled basis.",
    "We operate through six intellectual pillars: the UAE economy; the land; the capital; the assets; the geography; and the private wealth ecosystem. The first five are the centre of gravity. The sixth is an editorial extension, not the business.",
    "We apply a single methodology — Differential Underwriting — to every asset, location and scenario. A property is not evaluated through one projected return. It is evaluated through competing explanations, alternative assumptions, downside scenarios and disconfirming evidence.",
    "We are not a listing platform. We are not a luxury brokerage. We are not a fund. We are a commercial real estate services firm and an economic intelligence platform, operating under fiduciary standards, mandate-only, non-pooled, KYC/AML-verified.",
    "Murivest Group Ltd. The Concierge of Capital.",
    "Capital. Intelligence. Real Assets.",
  ],
};

/* §7 — THE SIX PILLARS (locked names and one-line descriptions) */
export const PILLARS: {
  number: string;
  name: string;
  description: string;
  route?: string;
}[] = [
  {
    number: "01",
    name: "The UAE Economy",
    description:
      "Understand the country’s economic engine: government strategy, fiscal position, trade, demographics and global competitiveness.",
    route: ROUTES.economy,
  },
  {
    number: "02",
    name: "The Land",
    description:
      "Understand where the land is, who controls it, how it is allocated, its permitted use, development potential and ownership structures.",
    route: ROUTES.land,
  },
  {
    number: "03",
    name: "The Capital",
    description:
      "Understand how money enters, moves through and exits the UAE property market.",
    route: ROUTES.capitalMarkets,
  },
  {
    number: "04",
    name: "The Assets",
    description:
      "Analyse commercial buildings, offices, logistics, industrial estates, retail, hospitality, residential income portfolios and development land.",
    route: ROUTES.capitalMarkets,
  },
  {
    number: "05",
    name: "The Geography",
    description:
      "Understand all seven Emirates, cities, districts, economic zones, infrastructure corridors and investment locations.",
    route: ROUTES.mapIndex,
  },
  {
    number: "06",
    name: "The Lifestyle",
    description:
      "Understand the private wealth ecosystem: aviation, golf, automotive, hospitality, architecture, maritime assets, art and private banking.",
    route: ROUTES.privateWealth,
  },
];

export const PILLARS_POSITIONING_NOTE =
  "The sixth pillar is an editorial extension of the platform, not the commercial business. Commercial real estate and capital intelligence remain the centre of gravity.";

/* §12 — SIGNATURE PRODUCTS (locked names) */
export const SIGNATURE_PRODUCTS: {
  name: string;
  kind: string;
  route: string;
  external?: boolean;
  description: string;
}[] = [
  {
    name: "Murivest UAE Capital Atlas",
    kind: "Interactive geographic atlas",
    route: ROUTES.mapIndex,
    description:
      "An interactive intelligence system covering the seven Emirates, cities, districts, economic zones, infrastructure corridors and investment locations.",
  },
  {
    name: "Murivest UAE Economic Observatory",
    kind: "Live economic dashboard",
    route: ROUTES.economy,
    description:
      "A sourced research dashboard for the indicators that determine commercial property demand, with definitions, reference periods and data-gap status.",
  },
  {
    name: "Differential Underwriting",
    kind: "Underwriting methodology",
    route: ROUTES.differential,
    description:
      "An evaluation framework built on competing explanations, alternative assumptions, downside scenarios and disconfirming evidence.",
  },
];

/* Asset-class research structure — each class carries its demand drivers,
   income mechanics and risk/exit profile. Figures publish through the
   Observatory only when bound to a source; these entries are structural. */
export type AssetClass = {
  name: string;
  focus: string;
  demand: string;
  income: string;
  risk: string;
  arabic?: string;
};

export const ASSET_CLASSES: AssetClass[] = [
  {
    name: "Office",
    focus: "Grade A and Grade B stock, prime CBD and decentralised campuses, occupancy, WAULT and rental reversion",
    demand: "Professional services, trading houses, technology occupiers and government-adjacent demand; leasing depth follows labour-market growth and flight-to-quality between grades.",
    income: "Rental performance is grade-specific — Grade A carries the premium and the reversion, while vacancy concentrates in secondary stock. Operating costs run through service charges against the approved index; yield methodology separates prime going-in yields from stabilised income after voids and incentives.",
    risk: "Obsolescence of secondary stock, oversupply waves in the pipeline and tenant concentration in single occupiers. Exit liquidity tracks institutional grade and covenant strength.",
    arabic: "المكاتب",
  },
  {
    name: "Industrial",
    focus: "Warehouses, factories, industrial estates and free-zone manufacturing land",
    demand: "Manufacturing output, free-zone licensing activity and industrial land models — the RAKEZ-type platform of land plus licensing anchors the northern emirates.",
    income: "Long leases with modest escalations; low operating costs but high capital expenditure on plant and power supply. Covenant matters more than headline rent.",
    risk: "Single-tenant dependency, power-supply obsolescence and a specialist exit pool. Exit pricing rewards functional specification over location alone.",
    arabic: "الصناعة",
  },
  {
    name: "Logistics",
    focus: "Distribution, cold storage, last-mile facilities and port/airport-adjacent sheds",
    demand: "Trade volumes through ports, airports and rail, e-commerce fulfilment and regional distribution re-engineering.",
    income: "Strong reversion on modern stock; vacancy is low for prime logistics and materially higher for obsolete sheds. Net-to-gross discipline is decisive.",
    risk: "Specification obsolescence — clear height, floor loading, power — and corridor dependency. Institutional exit demand is the deepest of the industrial family.",
    arabic: "اللوجستيات",
  },
  {
    name: "Retail",
    focus: "Malls, neighbourhood centres and high-street assets",
    demand: "Resident population growth, visitor spend and the community-format expansion that follows rooftops.",
    income: "Base rent with turnover components in larger centres; heavy operating costs through management and marketing charges. Vacancy concentrates in secondary centres between anchors.",
    risk: "Substitution by digital channels, oversupply and anchor-covenant failure. Exit is by scale — institutional buyers take centres, private capital takes units.",
    arabic: "التجزئة",
  },
  {
    name: "Hospitality",
    focus: "Hotels, resorts and serviced apartments",
    demand: "Visitor economics — events, leisure, business travel — and the accommodation pipeline that follows them.",
    income: "Revenue-driven rather than lease-driven: rate and occupancy produce the income line, with heavy operating costs and management agreements between owner and operator.",
    risk: "Visitor-economy cyclicality and supply waves. Exit prices performance and operator brand, not the bricks alone.",
    arabic: "الضيافة",
  },
  {
    name: "Mixed-use",
    focus: "Integrated commercial developments across office, retail and residential components",
    demand: "Urban-district demand where live, work and leisure economics reinforce each other — master-planned communities and transit-adjacent schemes.",
    income: "A blended income stack whose parts behave differently: office reversion, retail turnover, residential renewal caps. The blend is the underwriting problem.",
    risk: "Management complexity and cross-subsidy — a weak component can carry the overhead of a strong one. Exit can be whole-asset, phased or component-wise.",
    arabic: "الاستخدام المتعدد",
  },
  {
    name: "Residential income",
    focus: "Multifamily and institutional rental portfolios",
    demand: "Population growth, workforce housing and the rental depth of the central corridor labour market.",
    income: "Tenancy-based income under registered contracts — in Dubai, Ejari registration — with renewal increases governed by the Smart Rental Index and service charges carried by the owner.",
    risk: "Renewal caps, supply waves and collections quality. Exit pools include private capital as well as institutions — deeper than most commercial classes at unit level.",
    arabic: "الدخل السكني",
  },
  {
    name: "Development land",
    focus: "Freehold and leasehold land, zoning entitlements and residual land value",
    demand: "Master-plan release, infrastructure delivery and the absorption capacity of the target district.",
    income: "No income until development: value is computed on residual land value — achievable value against development cost, finance and developer margin — never on a headline price per square foot.",
    risk: "Planning, cost inflation, programme risk and absorption failure. Exit is the development itself, which makes due diligence on entitlements the whole game.",
    arabic: "أراضي التطوير",
  },
  {
    name: "Healthcare",
    focus: "Medical centres and healthcare real estate",
    demand: "Insurance-mandated care volume, population growth and medical-tourism programmes.",
    income: "Operator covenant and licence conditions dominate the income line; fit-out is specialised and capital expenditure follows clinical regulation.",
    risk: "Licensing and regulator dependency, single-operator concentration and specialised-fit-out obsolescence. Exit is to a specialist pool with regulatory knowledge.",
    arabic: "الرعاية الصحية",
  },
  {
    name: "Education",
    focus: "Schools, campuses and education infrastructure",
    demand: "Resident family growth and the emirate-level education strategy; demand quality is read through regulator inspection frameworks.",
    income: "Long leases to education operators with fee-regulated revenue lines; covenant analysis reads the operator's enrolment, not only its brand.",
    risk: "Regulator ratings move demand, and single-operator concentration is the norm. Exit depth is improving as operators consolidate.",
    arabic: "التعليم",
  },
  {
    name: "Data centres",
    focus: "Digital infrastructure, power availability and carrier connectivity",
    demand: "Cloud adoption, data-localisation requirements and AI compute demand — with power allocation as the gating resource.",
    income: "Long leases with power-linked and inflation-linked escalations; heavy capital expenditure on shell, power and cooling fit-out.",
    risk: "Power allocation risk, technology obsolescence and hyperscaler concentration. Exit is institutional and specification-driven.",
    arabic: "مراكز البيانات",
  },
  {
    name: "Infrastructure-linked property",
    focus: "Ports, airports, rail adjacencies and economic-corridor assets",
    demand: "Trade volumes and the freight programme — port throughput, aviation traffic and the Etihad Rail network's corridor effect.",
    income: "Contracted or regulated income structures rather than open-market leasing; revenue quality is the covenant behind it.",
    risk: "Policy and regulation dependency with a specialist exit pool. The assets trade on throughput, which must be underwritten as an economic variable.",
    arabic: "المرتبطة بالبنية الأساسية",
  },
];

/* §8 — MANDATORY DISCLOSURES (verbatim) */
export const DISCLOSURES = {
  calculator:
    "Results are illustrative. They are not a valuation, an offer, or investment advice. Verify all inputs against the legal pack and independent professional advice.",
  privateClientForm:
    "Submissions are confidential. Murivest UAE does not guarantee transaction outcomes or investment returns. All engagements are by mandate only and subject to KYC/AML verification.",
  assetClassPage:
    "This page presents market research. It does not present assets under formal mandate. Assets available through Murivest UAE are presented to qualified investors under executed NDA.",
  taxLegal:
    "This page is provided for information only. It is not legal, tax or regulatory advice. Obtain independent professional advice appropriate to your circumstances before entering into any transaction.",
  methodology:
    "Methodology note. Murivest UAE research is editorial in nature. Claims are published only where they carry a source, a reference period and a last-reviewed date. Where verified data is unavailable, the gap is identified and the structure is held ready for future data. No illustrative data is presented as actual performance.",
  properties:
    "Assets shown on this page are held under formal mandate and are presented to qualified investors under executed NDA. Full particulars, legal packs and documentation are released after verification through the private client desk. Submissions are confidential. Murivest UAE does not guarantee transaction outcomes or investment returns. All engagements are by mandate only and subject to KYC/AML verification.",
};

/* Corporate disclosure block — footer of every page */
export const CORPORATE_DISCLOSURE =
  "Murivest UAE is the United Arab Emirates division of Murivest Group Ltd and is not a separate legal entity. The Division is not authorised to contract on behalf of the Company except as expressly delegated; formal engagements are executed by Murivest Group Ltd. Murivest UAE does not pool capital, operate collective investment schemes, or offer, distribute or promote unlicensed financial products or securities. All engagements are mandate-only and subject to KYC/AML verification. Nothing on this site constitutes an offer to sell, or a solicitation of an offer to buy, any security or investment product.";

export const PRIVATE_ACCESS_NOTICE = {
  arabic:
    "النسخة العربية من المنصة قيد الإعداد، وستُنشر وفق المعايير التحريرية نفسها. لأي استفسار، يرجى التواصل مع مكتب العملاء الخاصين.",
  english:
    "The Arabic edition of the platform is in preparation and will be published to the same editorial standards. For any enquiry, please contact the private client desk.",
};

/* Navigation model */
export const NAV_ITEMS: {
  label: string;
  route?: string;
  columns: { heading: string; links: { label: string; route?: string; external?: string; note?: string }[] }[];
}[] = [
  {
    label: "UAE Intelligence",
    route: ROUTES.home,
    columns: [
      {
        heading: "Pillar one — the economy",
        links: [
          { label: "Economic Observatory", route: ROUTES.economy, note: "Sourced indicators, definitions and data-gap status" },
          { label: "Government and national strategy", route: ROUTES.government, note: "Federal structure, free zones, land authorities" },
          { label: "Regulatory directory", route: ROUTES.regulatoryDirectory, note: "Land and real estate authorities across the seven Emirates" },
          { label: "Population and demographics", route: ROUTES.demographics, note: "The demand chain beneath commercial property" },
        ],
      },
      {
        heading: "Country overview",
        links: [
          { label: "UAE home", route: ROUTES.home, note: "The Concierge of Capital in the Emirates" },
          { label: "The seven Emirates", route: ROUTES.emirates, note: "Seven distinct economic and property profiles" },
          { label: "Research", route: ROUTES.research, note: "The institutional research programme" },
        ],
      },
    ],
  },
  {
    label: "Land & Geography",
    route: ROUTES.land,
    columns: [
      {
        heading: "Pillar two — the land",
        links: [
          { label: "Land intelligence", route: ROUTES.land, note: "Allocation, permitted use, ownership structures" },
          { label: "Murivest UAE Capital Atlas", route: ROUTES.mapIndex, note: "Signature geographic intelligence system" },
          { label: "Transaction intelligence", route: ROUTES.transaction, note: "The workflow from criteria to registration" },
          { label: "Conditions of sale and costs", route: ROUTES.conditions, note: "Fee schedules and off-plan protections" },
        ],
      },
      {
        heading: "Emirates",
        links: [
          { label: "Abu Dhabi", route: ROUTES.emirate("abu-dhabi") },
          { label: "Dubai", route: ROUTES.emirate("dubai") },
          { label: "Sharjah", route: ROUTES.emirate("sharjah") },
          { label: "Ajman", route: ROUTES.emirate("ajman") },
          { label: "Umm Al Quwain", route: ROUTES.emirate("umm-al-quwain") },
          { label: "Ras Al Khaimah", route: ROUTES.emirate("ras-al-khaimah") },
          { label: "Fujairah", route: ROUTES.emirate("fujairah") },
        ],
      },
    ],
  },
  {
    label: "Capital Markets",
    route: ROUTES.capitalMarkets,
    columns: [
      {
        heading: "Pillar three — the capital",
        links: [
          { label: "Commercial capital markets", route: ROUTES.capitalMarkets, note: "Institutional asset-class research structure" },
          { label: "Assets under mandate", route: ROUTES.properties, note: "Qualified investors, executed NDA" },
          { label: "The Financial Laboratory", route: ROUTES.calculators, note: "Professional-grade property calculators" },
        ],
      },
      {
        heading: "Private engagement",
        links: [
          { label: "Private client", route: ROUTES.privateClient, note: "Confidential engagement and mandates" },
          { label: "The Financial Laboratory", route: ROUTES.calculators, note: "Professional-grade property calculators" },
        ],
      },
    ],
  },
  {
    label: "Research",
    route: ROUTES.research,
    columns: [
      {
        heading: "Editorial architecture",
        links: [
          { label: "Institutional research", route: ROUTES.research, note: "Categories, programme and methodology" },
          { label: "Differential Intelligence", route: ROUTES.differential, note: "The methodology behind the research" },
          { label: "The Financial Laboratory", route: ROUTES.calculators, note: "Illustrative analytical tools" },
        ],
      },
    ],
  },
  {
    label: "Private Wealth",
    route: ROUTES.privateWealth,
    columns: [
      {
        heading: "Pillar six — editorial extension",
        links: [
          { label: "The private wealth ecosystem", route: ROUTES.privateWealth, note: "Aviation, golf, automotive, maritime, art" },
          { label: "Private client", route: ROUTES.privateClient, note: "Confidential engagement" },
        ],
      },
    ],
  },
  {
    label: "About Murivest",
    route: ROUTES.about,
    columns: [
      {
        heading: "The firm",
        links: [
          { label: "About Murivest UAE", route: ROUTES.about, note: "The division and the Company behind it" },
          { label: "Legal and disclosures", route: ROUTES.legal, note: "Privacy, terms, regulatory information" },
        ],
      },
    ],
  },
];

/* Search index — all live routes */
export const SEARCH_INDEX: { label: string; route: string; group: string; note: string }[] = [
  { label: "UAE home", route: ROUTES.home, group: "UAE", note: "The Concierge of Capital" },
  { label: "Economic Observatory", route: ROUTES.economy, group: "UAE", note: "Sourced economic intelligence" },
  { label: "Government and national strategy", route: ROUTES.government, group: "UAE", note: "Policy architecture" },
  { label: "Population and demographics", route: ROUTES.demographics, group: "UAE", note: "The demand chain" },
  { label: "Land intelligence", route: ROUTES.land, group: "Geography", note: "Allocation and ownership" },
  { label: "Murivest UAE Capital Atlas", route: ROUTES.mapIndex, group: "Geography", note: "Signature atlas" },
  { label: "The seven Emirates", route: ROUTES.emirates, group: "Geography", note: "Emirate profiles" },
  { label: "Abu Dhabi", route: ROUTES.emirate("abu-dhabi"), group: "Emirates", note: "Emirate profile" },
  { label: "Dubai", route: ROUTES.emirate("dubai"), group: "Emirates", note: "Emirate profile" },
  { label: "Sharjah", route: ROUTES.emirate("sharjah"), group: "Emirates", note: "Emirate profile" },
  { label: "Ajman", route: ROUTES.emirate("ajman"), group: "Emirates", note: "Emirate profile" },
  { label: "Umm Al Quwain", route: ROUTES.emirate("umm-al-quwain"), group: "Emirates", note: "Emirate profile" },
  { label: "Ras Al Khaimah", route: ROUTES.emirate("ras-al-khaimah"), group: "Emirates", note: "Emirate profile" },
  { label: "Fujairah", route: ROUTES.emirate("fujairah"), group: "Emirates", note: "Emirate profile" },
  { label: "Commercial capital markets", route: ROUTES.capitalMarkets, group: "Capital", note: "Asset-class research" },
  { label: "Assets under mandate", route: ROUTES.properties, group: "Capital", note: "From the property library" },
  { label: "Differential Intelligence", route: ROUTES.differential, group: "Capital", note: "Methodology" },
  { label: "The Financial Laboratory", route: ROUTES.calculators, group: "Tools", note: "Calculators" },
  { label: "Institutional research", route: ROUTES.research, group: "Research", note: "Research programme" },
  { label: "Private wealth ecosystem", route: ROUTES.privateWealth, group: "Editorial", note: "Lifestyle intelligence" },
  { label: "Private client", route: ROUTES.privateClient, group: "Private", note: "Confidential engagement" },
  { label: "About Murivest UAE", route: ROUTES.about, group: "Firm", note: "The division" },
  { label: "Legal and disclosures", route: ROUTES.legal, group: "Firm", note: "Privacy and terms" },
  { label: "Regulatory directory", route: ROUTES.regulatoryDirectory, group: "UAE", note: "Authorities across the seven Emirates" },
  { label: "Transaction intelligence", route: ROUTES.transaction, group: "Process", note: "From criteria to registration" },
  { label: "Conditions of sale and costs", route: ROUTES.conditions, group: "Process", note: "Fee schedules and off-plan protections" },
];

/* Platform review date */
export const REVIEW_DATE = "23 November 2026";
