import { type RawArticle } from "./types";

/* Market Intelligence cluster — Task A.
   All statistics sourced to the Murivest research fact sheet
   (Dubai Land Department releases, Dubai Digital Authority
   statistics, company disclosures). Style rules locked. */

export const ARTICLES_A: RawArticle[] = [
  {
    slug: "dubai-real-estate-market-2025-record-year",
    title: "Dubai Real Estate Market 2025: A Record AED 917 Billion Year",
    description: "Dubai recorded 270,328 transactions worth AED 917 billion in 2025, up 20 percent on 2024. What its composition means for underwriting discipline.",
    category: "Market Intelligence",
    keywords: [
      "dubai real estate market 2025",
      "dubai property transactions 2025",
      "dld statistics",
      "dubai property market record year",
      "dubai mortgage registrations 2025",
      "dubai sales transactions 2025",
    ],
    date: "2026-10-13",
    readMinutes: 4,
    body: [
      {
        type: "p",
        text: "The Dubai Land Department (DLD) closed 2025 with the strongest year on record: 270,328 real estate transactions worth AED 917 billion, a 20% increase on 2024. Volumes of this size reward preparation rather than enthusiasm. A record headline tells an underwriter that liquidity is deep, that counterparties are plentiful and that pricing is being set by transaction evidence rather than by asking prices. It also tells the careful buyer that errors of haste become more expensive, because competition compresses the time available for diligence.",
      },
      {
        type: "p",
        text: "Composition matters more than the total. Of the 270,328 transactions, sales accounted for 217,889 transfers valued at AED 680 billion, while mortgage registrations added roughly AED 180 billion to the ledger. That split is the first analytical fact to absorb: the market is not a leverage story, it is a cash-and-conveyancing story with a financing layer on top. Underwriters who read the headline and stop there miss the more useful information sitting underneath it.",
      },
      { type: "h2", text: "The Headline Numbers, Decomposed" },
      {
        type: "facts",
        title: "Dubai 2025 at a glance",
        items: [
          { label: "Total transactions", value: "270,328" },
          { label: "Total transaction value", value: "AED 917 billion" },
          { label: "Growth on 2024", value: "+20% — strongest year on record" },
          { label: "Sales transactions", value: "217,889" },
          { label: "Sales value", value: "AED 680 billion" },
          { label: "Mortgage registrations", value: "About AED 180 billion" },
        ],
      },
      {
        type: "p",
        text: "A sales book of AED 680 billion across 217,889 transfers spans everything from studio apartments to multi-million-dirham villas, so the headline average is not a planning input. What matters is where a specific asset sits in the distribution, and whether the sub-market it belongs to is clearing quickly or slowly. City-level totals set the liquidity backdrop; underwriting happens at the level of the building, the payment plan and the service charge.",
      },
      { type: "h2", text: "What a Record Year Means for Underwriting Discipline" },
      {
        type: "p",
        text: "Record years change behaviour, and not always for the better. When transaction counts climb 20% in a single year, buyers face compressed decision windows and sellers face tempting offers to abandon process. The disciplined response is to fix the analytical routine before the search begins: define the acceptable price band from registration evidence, verify every figure against Dubai Land Department data rather than listing platforms, and hold the line on escrow checks and service charge history even when a competing offer is forming.",
      },
      {
        type: "list",
        items: [
          "Price evidence from registered transactions, not asking prices on portals",
          "Escrow verification for every off-plan position, per Law No. 8 of 2007",
          "Service charge history checked against the DLD Service Charge Index",
          "Exit analysis completed before entry: who buys this asset in five years",
          "Financing pre-approved before the offer, since rate windows move",
        ],
      },
      { type: "h2", text: "The Financing Layer: Mortgages in the 2025 Mix" },
      {
        type: "p",
        text: "Mortgage registrations of about AED 180 billion show that leverage is present but not dominant in the market's structure. The published rate environment supports that picture: typical fixed rates start from about 3.99% on two-to-five-year terms, while variable products price at three-month EIBOR, about 3.70%, plus a margin near 1%, producing all-in examples around 4.69%. Loan-to-value rules cap residents at 80% for first homes valued below AED 5 million, with lower limits above that threshold and for subsequent properties.",
      },
      {
        type: "table",
        title: "Mortgage underwriting inputs (published bank indications, late 2025–2026)",
        head: ["Parameter", "Typical position"],
        rows: [
          ["Loan-to-value, residents, first home below AED 5 million", "Up to 80%"],
          ["Loan-to-value above AED 5 million or subsequent property", "Lower than 80%"],
          ["Loan-to-value, non-residents", "Often around 50–65%"],
          ["Fixed rates, 2–5 year terms", "From about 3.99%"],
          ["Variable pricing", "3-month EIBOR (about 3.70%) plus a margin near 1%"],
          ["Minimum salary requirement", "Commonly about AED 15,000 per month, varies by bank"],
        ],
      },
      {
        type: "p",
        text: "None of these inputs is static. Rates, margins and loan-to-value tiers move with the banking cycle, and the only reliable practice is to verify current terms with the lender at the time of the offer. What the 2025 data establishes is direction: mortgage activity of this scale indicates functioning credit channels and a broad base of financed buyers, which is itself a liquidity signal an underwriter can use when assessing exit scenarios.",
      },
      {
        type: "faq",
        items: [
          {
            q: "How many property transactions did Dubai record in 2025?",
            a: "Dubai Land Department data shows 270,328 real estate transactions in 2025, worth AED 917 billion, up 20% on 2024 — the strongest year on record.",
          },
          {
            q: "How much of the 2025 total was sales versus mortgages?",
            a: "Sales accounted for 217,889 transactions valued at AED 680 billion, with mortgage registrations adding about AED 180 billion, per DLD figures.",
          },
          {
            q: "Does a record year mean prices will keep rising?",
            a: "No. A record year measures liquidity and volume, not future direction. Prices are underwritten asset by asset, using registered comparables, rental evidence and cost inputs rather than city-level headlines.",
          },
          {
            q: "What should a buyer verify before committing in a fast market?",
            a: "Registered price evidence for the specific building, escrow status for any off-plan purchase, service charge history via the DLD Service Charge Index, and financing terms confirmed directly with the lender.",
          },
        ],
      },
      {
        type: "p",
        text: "A record year is best treated as context, not permission. The 270,328 transactions and AED 917 billion behind 2025 tell an investor the market is deep and liquid; they say nothing about whether one specific unit, in one specific tower, at one specific price, is a disciplined purchase. That determination still requires the slower work: registered comparables, escrow checks, service charges and exit logic. Murivest's research library exists to make that work repeatable, and the firm's district datasets organise the underlying data by community and asset type.",
      },
    ],
  },
  {
    slug: "dubai-real-estate-transactions-q1-2026",
    title: "Q1 2026 Dubai Transactions: AED 252 Billion and What It Signals",
    description: "Q1 2026 Dubai transactions reached AED 252 billion, up 31 percent year-on-year, with AED 173 billion of investment across 57,744 deals. How to read the pace.",
    category: "Market Intelligence",
    keywords: [
      "dubai real estate transactions q1 2026",
      "dubai property market q1 2026",
      "dubai transaction volumes 2026",
      "dld quarterly data",
      "dubai investment transactions 2026",
      "dubai property sales april 2026",
    ],
    date: "2026-10-16",
    readMinutes: 4,
    body: [
      {
        type: "p",
        text: "The first quarter of 2026 kept the momentum of the record 2025 year: transactions rose 31% year-on-year to reach AED 252 billion, according to Dubai Land Department (DLD) data. Within that total, investment value reached AED 173 billion across 57,744 transactions. For an underwriter, the distinction between the two figures is not decoration. The AED 252 billion measures the value of everything registered in the quarter; the AED 173 billion isolates the investment activity that actually moves capital between parties.",
      },
      {
        type: "p",
        text: "A 31% rate of growth on a base as large as 2025 is a stronger signal than the same percentage off a small base. It suggests demand is broadening rather than tapering, and it sets the quarterly cadence against which individual project absorption should be judged. A tower selling at the city's pace is normal; a tower materially slower than the city needs a reason, and that reason belongs in the underwriting file.",
      },
      { type: "h2", text: "The Quarter in Numbers" },
      {
        type: "facts",
        title: "Q1 2026, official figures",
        items: [
          { label: "Total transaction value", value: "AED 252 billion" },
          { label: "Year-on-year growth", value: "+31%" },
          { label: "Investment value", value: "AED 173 billion" },
          { label: "Investment transactions", value: "57,744" },
          { label: "Prior-year comparison", value: "2025 closed at 270,328 transactions, AED 917 billion" },
        ],
      },
      {
        type: "p",
        text: "Definitions matter when reading official aggregates. Total registered value includes every conveyance recorded in the period, while investment value isolates purchases made with investment intent, and the two will not move in lockstep. Analysts who blend them produce misleading velocity estimates. The practical habit is to label every figure in a model with its definition and source date, so that a quarter-on-quarter comparison compares identical concepts rather than similar-sounding ones. The same discipline applies across time: a figure labelled Q1 2026 in one report may cover a different registration cut-off in another, so the label carries the date the data was extracted as well as the period it describes.",
      },
      { type: "h2", text: "April 2026: The Monthly Pulse" },
      {
        type: "p",
        text: "Quarterly aggregates arrive slowly, so monthly cadence does the near-term work. April 2026 recorded 13,977 transactions, about USD 13.1 billion, a pace consistent with a market still clearing at scale. Monthly figures are noisier than quarterly ones — a single large plot sale can bend a month — but tracked consistently they reveal acceleration or hesitation weeks before official quarterly releases confirm it. Monitoring registration flow month by month is the practical way to keep an underwriting model current.",
      },
      { type: "h2", text: "How to Use Quarterly Data Without Overreading It" },
      {
        type: "list",
        items: [
          "Benchmark project absorption against the city-wide pace, not against sales-office targets",
          "Separate investment value from total registered value before drawing demand conclusions",
          "Track off-plan and ready segments separately; their liquidity behaves differently",
          "Treat single months as pulses and quarters as trends; neither is a forecast",
          "Cross-check every figure against Dubai Land Department releases before it enters a model",
          "Record the source and date beside every figure before it enters analysis",
        ],
      },
      {
        type: "p",
        text: "The 57,744 investment transactions in the quarter carry their own lesson: at that count, no single transaction type explains the market. Sub-segments matter more than totals — off-plan launches, secondary villa transfers and plot sales behave differently across a cycle. The Q1 2025 off-plan market, for reference, ran at 24,920 transactions worth AED 53.8 billion; comparing like with like, quarter against quarter, is what turns statistics into intelligence.",
      },
      {
        type: "table",
        title: "Recent markers in one frame",
        head: ["Period", "Transactions", "Value"],
        rows: [
          ["2025 full year", "270,328", "AED 917 billion (+20% on 2024)"],
          ["Q1 2025 off-plan", "24,920", "AED 53.8 billion"],
          ["Q1 2026", "57,744 investment transactions", "AED 252 billion total (+31% year-on-year)"],
          ["April 2026", "13,977", "About USD 13.1 billion"],
        ],
      },
      {
        type: "p",
        text: "Put in sequence, these markers describe an expansion still under way at the start of 2026, not a market coasting on 2025's record. The underwriting implication is symmetrical: expansion supports exit liquidity and rental depth, and it also concentrates competition for well-priced assets. Both halves belong in the model. A buyer who prices only the upside of momentum has confused a market condition with an asset conclusion.",
      },
      {
        type: "faq",
        items: [
          {
            q: "What was the value of Dubai real estate transactions in Q1 2026?",
            a: "AED 252 billion, up 31% year-on-year, per Dubai Land Department data. Investment value within the quarter reached AED 173 billion across 57,744 transactions.",
          },
          {
            q: "How many transactions did April 2026 record?",
            a: "13,977 transactions, about USD 13.1 billion, based on market monitoring of registration data. Monthly figures are noisier than quarterly aggregates and read most usefully as a pulse.",
          },
          {
            q: "Is a 31% increase sustainable?",
            a: "Sustainability is not a claim this data supports or refutes. Growth rates describe the present; underwriting decisions should rest on asset-level evidence, absorption and exit scenarios rather than extrapolated percentages.",
          },
          {
            q: "Where can these figures be verified?",
            a: "Dubai Land Department publishes transaction data through its annual reviews and open data channels, and the Dubai REST application carries official services for title and transaction verification.",
          },
        ],
      },
      {
        type: "note",
        text: "Figures in this article are drawn from Dubai Land Department releases and market monitoring of registration data. Verify current quarters against official DLD publications before relying on them in a transaction.",
      },
    ],
  },
  {
    slug: "dubai-property-prices-outlook-2026",
    title: "Dubai Property Prices in 2026: Reading the Cycle Without Hype",
    description: "Dubai price analysis for 2026 anchored on official data: off-plan median of AED 2,034 per sq ft, up 7.6 percent, and what the cycle actually signals.",
    category: "Market Intelligence",
    keywords: [
      "dubai property prices 2026",
      "dubai real estate price forecast",
      "dubai property market outlook 2026",
      "dubai price per sq ft",
      "off plan prices dubai",
      "dubai housing market cycle",
    ],
    date: "2026-10-03",
    readMinutes: 4,
    body: [
      {
        type: "p",
        text: "Price conversations in Dubai attract more noise than almost any other topic in the market. The disciplined starting point is the official record: Dubai Land Department (DLD) data shows 270,328 transactions worth AED 917 billion in 2025, up 20%, and Q1 2026 transactions rising a further 31% year-on-year to AED 252 billion. Against that backdrop, the median price per square foot for off-plan transactions in 2025 stood at AED 2,034, an increase of 7.6% year-on-year. Those are the anchors; everything else is interpretation.",
      },
      {
        type: "p",
        text: "A median is a more honest instrument than an average in a market whose product ranges from studios to signature villas. It sits at the middle of the distribution and is less distorted by a handful of record sales. When the off-plan median rises 7.6% while transaction volumes reach record levels, the reading is that pricing pressure is broad rather than concentrated at the top — demand is pulling the whole distribution, not merely its upper tail.",
      },
      { type: "h2", text: "What the Official Data Establishes" },
      {
        type: "facts",
        title: "Price and volume anchors",
        items: [
          { label: "2025 transactions", value: "270,328 (up 20% on 2024)" },
          { label: "2025 transaction value", value: "AED 917 billion" },
          { label: "Q1 2026 transaction value", value: "AED 252 billion (+31% year-on-year)" },
          { label: "Off-plan median price, 2025", value: "AED 2,034 per sq ft" },
          { label: "Off-plan median change", value: "+7.6% year-on-year" },
          { label: "Off-plan share of 2025 transactions", value: "About 62.6%" },
        ],
      },
      {
        type: "p",
        text: "The gap between perception and registration is itself information. Asking prices on listing platforms move faster than registered evidence, and in both directions: optimism inflates them first, caution discounts them first. An underwriter who anchors on registered transactions accepts a slower, noisier view of the market in exchange for one that reflects completed transfers rather than intentions. Slower evidence is the price of reliable evidence.",
      },
      { type: "h2", text: "Cycle Mechanics Without Predictions" },
      {
        type: "p",
        text: "Cycles in transaction markets are driven by the interaction of supply timing, credit conditions and population flow. Dubai's version has a distinctive feature: the off-plan system converts future supply into present demand, so the pipeline visible in developer launches is simultaneously a leading indicator of price pressure and a lagging indicator of completion risk. An underwriter reading 2026 should therefore hold two truths together — momentum in registrations, and the physical delivery schedule that will convert reservations into occupied units over the coming years.",
      },
      {
        type: "list",
        items: [
          "Absorption pace per launch, measured against city-wide transaction growth",
          "The spread between off-plan entry prices and ready-market resale comparables",
          "Rental evidence from the Smart Rental Index, which reflects occupied reality",
          "Service charge drift in specific buildings, which erodes net returns quietly",
          "Mortgage rate and loan-to-value conditions, which set leveraged demand's ceiling",
        ],
      },
      {
        type: "p",
        text: "None of these indicators produces a forecast on its own. Together they describe whether pricing is supported by occupation and income, or merely by transaction momentum. A market where rents, service charges and financing costs reconcile with entry prices is structurally different from one where price growth outruns the income statement. The 7.6% move in the off-plan median is an input to that reconciliation, not a verdict.",
      },
      { type: "h2", text: "Positioning for 2026" },
      {
        type: "p",
        text: "The honest position for 2026 is conditional. If population growth continues at the pace official statistics recorded for 2025, occupancy supports pricing in well-located, efficiently managed assets. If supply arrives faster than households do, the pressure moves from prices to incentives, and the effect appears first in off-plan payment plans and then in ready-market asking prices. Neither scenario requires prediction; both require that the asset purchased clears its own arithmetic at today's numbers, with today's rents and today's costs.",
      },
      {
        type: "table",
        title: "The reconciliation an underwriter runs",
        head: ["Input", "Source", "What it tests"],
        rows: [
          ["Median off-plan PSF: AED 2,034 (+7.6%)", "DLD-registered 2025 data", "Entry price against the wider market"],
          ["Registered transaction volumes", "Dubai Land Department releases", "Liquidity for the exit"],
          ["Rent evidence for the unit type", "Smart Rental Index", "Income support for the price"],
          ["Service charges per sq ft", "DLD Service Charge Index", "Cost drag on net returns"],
          ["Financing terms", "Published bank schedules", "Leverage cost and headroom"],
        ],
      },
      {
        type: "faq",
        items: [
          {
            q: "Will Dubai property prices rise in 2026?",
            a: "No published source in this research commits to a direction. What official data shows is momentum into 2026: a record 2025 and Q1 2026 transactions up 31% year-on-year. Asset-level underwriting should not rely on city-wide forecasts.",
          },
          {
            q: "What does the AED 2,034 median price per sq ft represent?",
            a: "The median price per square foot across DLD-registered off-plan transactions in 2025, up 7.6% year-on-year. It is a market-wide reference point, not a valuation for any specific unit.",
          },
          {
            q: "How do I value a specific unit against these averages?",
            a: "Use registered transactions for the same building and unit type, adjusted for floor, view and condition, then reconcile the price against achievable rent and service charges. Building-level evidence outranks district averages.",
          },
          {
            q: "Is Dubai in a bubble?",
            a: "That question cannot be settled with a single statistic. The analytical approach is to test each asset against rent, cost and liquidity evidence, and to hold financing headroom for scenarios where momentum slows.",
          },
        ],
      },
      {
        type: "note",
        text: "Price analysis here is anchored on Dubai Land Department registered data and market analytics of that data. It is informational research, not a valuation or a prediction for any specific asset.",
      },
    ],
  },
  {
    slug: "off-plan-vs-ready-market-share-dubai",
    title: "Off-Plan vs Ready in Dubai: How a 62% Share Changes Underwriting",
    description: "Off-plan took about 62.6 percent of Dubai's 2025 transactions, roughly 134,600 deals. What that weighting changes when underwriting off-plan versus ready.",
    category: "Market Intelligence",
    keywords: [
      "off plan vs ready dubai",
      "off plan market share dubai",
      "buying off plan dubai",
      "dubai off plan transactions 2025",
      "ready property market dubai",
      "oqood registration dubai",
    ],
    date: "2026-08-02",
    readMinutes: 4,
    body: [
      {
        type: "p",
        text: "Roughly 62.6% of Dubai's 2025 transactions were off-plan — about 134,600 purchases of homes that did not yet exist. The figure, derived from Dubai Land Department (DLD) registration data, is the single most consequential structural fact in the market. It means the typical Dubai buyer is not purchasing a completed asset with a title deed and a history; the typical buyer is purchasing a payment schedule, a construction programme and a developer's track record.",
      },
      {
        type: "p",
        text: "The composition inside the off-plan segment matters as much as its size. Apartments represented about 83.3% of the off-plan market in 2025, up from 80.7% in 2024, while the median price per square foot for off-plan transactions reached AED 2,034, up 7.6% year-on-year. Buyers are concentrating in apartment product at rising median prices. Ready-market purchases — transfers of completed, registered units — behave differently in every dimension that matters: pricing evidence, financing terms, timing of income and exit liquidity.",
      },
      { type: "h2", text: "The Shape of the 2025 Market" },
      {
        type: "facts",
        title: "Off-plan versus ready, 2025",
        items: [
          { label: "Off-plan share of transactions", value: "About 62.6%" },
          { label: "Off-plan transaction count", value: "Roughly 134,600" },
          { label: "Apartment share of off-plan market", value: "83.3% (up from 80.7% in 2024)" },
          { label: "Median off-plan price per sq ft", value: "AED 2,034 (+7.6% year-on-year)" },
          { label: "Q1 2025 off-plan market", value: "24,920 transactions, AED 53.8 billion" },
        ],
      },
      {
        type: "p",
        text: "Weighting matters because the two segments carry different risk grammar. An off-plan position is exposed to construction risk, handover timing and the quality of the developer's delivery history; its protection is structural — the escrow regime under Law No. 8 of 2007 requires every developer selling off-plan to hold project-specific accounts with an escrow agent approved by the Real Estate Regulatory Agency (RERA), with releases tied to certified construction progress. A ready position trades that construction exposure for price and liquidity exposure: the buyer pays today's market in full and inherits the building's service charge history on day one.",
      },
      { type: "h2", text: "Underwriting an Off-Plan Position" },
      {
        type: "list",
        items: [
          "Confirm project registration with DLD before any payment",
          "Verify the escrow account and understand that releases follow certified progress",
          "Register the initial sale contract through Oqood: 4% of the price plus AED 1,050 administration",
          "Model the payment plan against realistic completion and handover dates",
          "Study the developer's completed projects, not only current launches",
          "Price the wait: capital deployed today earns nothing until handover",
        ],
      },
      {
        type: "p",
        text: "The Oqood step deserves emphasis because it is where protection becomes formal. Initial registration converts a sales agreement into a record the Dubai Land Department recognises, and unregistered off-plan contracts are the classic weak point in a disputed file. Confirmation costs are modest relative to the capital at stake, and the receipt belongs in the buyer's permanent records alongside the escrow details and the payment schedule.",
      },
      { type: "h2", text: "Underwriting a Ready Position" },
      {
        type: "p",
        text: "Ready-market underwriting starts with evidence the off-plan buyer cannot yet have: actual rents, actual service charges, actual transaction history for the building. The costs are also concrete. The transfer fee is 4% of the sale price paid to the Dubai Land Department at transfer, trustee office fees typically run AED 2,000–4,200 plus VAT depending on value band, and knowledge and innovation fees add AED 580 on typical secondary transfers. Financing is easier to arrange against a completed, registered asset, with loan-to-value limits of up to 80% for resident buyers of first homes below AED 5 million.",
      },
      {
        type: "table",
        title: "Two segments, two underwriting files",
        head: ["Dimension", "Off-plan", "Ready"],
        rows: [
          ["What is purchased", "A payment plan and construction programme", "A completed, registered asset"],
          ["Key protection", "Escrow under Law No. 8 of 2007", "Registered title and building history"],
          ["Registration cost", "Oqood: 4% plus AED 1,050", "Transfer fee 4% plus trustee fees"],
          ["Pricing evidence", "Launch prices and payment plans", "Registered comparables and rents"],
          ["Income start", "After handover", "Immediately"],
          ["Exit liquidity", "Resale before handover or at completion", "Market liquidity today"],
        ],
      },
      {
        type: "p",
        text: "A 62.6% share is not an instruction to buy off-plan, nor is the remaining share an instruction to buy ready. It is a description of where the market's activity concentrates, and it frames the choice honestly: off-plan offers staged capital deployment and new-build specification in exchange for construction and timing risk; ready offers immediate occupation, rent and complete evidence in exchange for full capital at today's price. The disciplined buyer chooses by underwriting file, not by market share.",
      },
      {
        type: "faq",
        items: [
          {
            q: "What share of Dubai transactions were off-plan in 2025?",
            a: "About 62.6%, roughly 134,600 transactions, based on market analytics of Dubai Land Department registration data.",
          },
          {
            q: "How is an off-plan purchase protected?",
            a: "Law No. 8 of 2007 requires a project-specific escrow account with a RERA-approved escrow agent, with releases tied to certified construction progress, and every off-plan project must be registered with DLD before sales.",
          },
          {
            q: "What does Oqood registration cost?",
            a: "Initial off-plan registration is 4% of the price plus AED 1,050 in administration fees, sometimes covered by the developer.",
          },
          {
            q: "Which segment suits a first-time investor?",
            a: "Neither is categorically preferable. Off-plan suits staged capital and longer horizons; ready suits immediate income and full evidence. The decision should follow the underwriting file, not the market's headline share.",
          },
        ],
      },
      {
        type: "p",
        text: "Market share is a context number. It tells a buyer which evidence base is thinner — off-plan pricing rests on launches and payment plans, ready pricing rests on registered transfers — and therefore where diligence must work harder. Murivest's research treats the split as an input to segment selection, alongside absorption, escrow status and service charge evidence, rather than as a recommendation in either direction.",
      },
    ],
  },
  {
    slug: "dubai-population-growth-property-demand",
    title: "Population Growth and Property Demand: The 4.58 Million Base",
    description: "Dubai's population reached 4.58 million at end-2025, adding about 332,000 residents in a year. What that demand base means for property underwriting.",
    category: "Market Intelligence",
    keywords: [
      "dubai population growth",
      "dubai population 2025",
      "dubai property demand",
      "dubai residents growth",
      "dubai visitors 2025",
      "uae population 2025",
    ],
    date: "2026-10-26",
    readMinutes: 4,
    body: [
      {
        type: "p",
        text: "Demand in property markets begins with people, and Dubai's people count moved decisively in 2025. The emirate's population reached 4.58 million at the end of the year, a 7.5% increase that added roughly 332,000 net residents in twelve months, according to official statistics published by the Dubai Digital Authority. For context, the UAE as a whole counted 12.06 million people in 2025, and Dubai hosted 19.6 million international overnight visitors. These are the demand-side anchors beneath every transaction statistic.",
      },
      {
        type: "p",
        text: "A 7.5% annual increase is a demanding pace. Households arriving at that rate need housing stock delivered, tenancies registered with Ejari under Dubai Land Department (DLD) administration, schools, roads and services to keep pace. For property underwriting, population growth converts into demand through several channels that behave differently: primary residence purchases, rental absorption, visitor-driven short-stay demand and residency-linked investment such as the property route to the ten-year Golden Visa, which requires a minimum property investment of AED 2 million.",
      },
      { type: "h2", text: "The Numbers Behind the Demand" },
      {
        type: "facts",
        title: "Population and demand, official figures",
        items: [
          { label: "Dubai population, end-2025", value: "4.58 million" },
          { label: "Annual growth", value: "+7.5%" },
          { label: "Net residents added in 2025", value: "About 332,000" },
          { label: "UAE population, 2025", value: "12.06 million" },
          { label: "International overnight visitors, 2025", value: "19.6 million" },
        ],
      },
      { type: "h2", text: "From Residents to Rent Rolls" },
      {
        type: "p",
        text: "The translation from population to rents runs through occupancy. New residents must first rent, which supports the rental base that the Real Estate Regulatory Agency (RERA) measures through its Smart Rental Index; some later buy, which feeds the ready market; some arrive already intending to purchase off-plan. Occupancy is therefore the variable that connects the population statistic to the income statement of a specific building. A tower's rent roll reflects its catchment, and catchments grow unevenly even when the city grows quickly.",
      },
      {
        type: "list",
        items: [
          "Primary residence demand: supports sale prices and resale liquidity in family-oriented stock",
          "Rental demand: supports yields, and is read through the Smart Rental Index and Ejari registrations",
          "Visitor demand: supports short-stay strategies, subject to building and community rules",
          "Residency-linked demand: the AED 2 million Golden Visa threshold shapes the ticket sizes of some purchases",
        ],
      },
      {
        type: "p",
        text: "Growth also disciplines the supply question. Roughly 332,000 net additions in a single year is absorption capacity, and it is the honest denominator against which delivery pipelines should be judged. Developers announcing new districts — Emaar's June 2026 plan for a new urban area housing about 150,000 residents is one example on the record — are responding to the same population curve. Underwriters should read announcements and statistics as one system: arrivals create the demand, deliveries answer it, and pricing settles the difference.",
      },
      { type: "h2", text: "What Population Data Cannot Tell You" },
      {
        type: "p",
        text: "City-level population growth says nothing about where the next thousand households will choose to live. Distribution within the emirate — between established districts, new corridors and waterfront extensions — is decided by employment patterns, school capacity, transport investment and price. The Dubai 2040 Urban Master Plan frames where growth is intended to go, and infrastructure such as the metro network and the Etihad Rail freight programme shape what is practical. None of that removes the need for building-level evidence; it only narrows where to look for it.",
      },
      {
        type: "table",
        title: "Reading demand into a specific asset",
        head: ["Demand lens", "Evidence to collect", "Underwriting question"],
        rows: [
          ["Population growth", "Official end-of-year statistics", "Is the catchment expanding?"],
          ["Rental absorption", "Smart Rental Index, Ejari registration flow", "Will the unit rent at the assumed rate?"],
          ["Visitor economy", "Official visitor counts", "Does short-stay demand apply here, and is it permitted?"],
          ["Residency programmes", "DLD-administered Golden Visa conditions", "Does the ticket size align with the AED 2 million threshold?"],
          ["Delivery pipeline", "Developer disclosures and DLD project registration", "How much competing stock arrives before exit?"],
        ],
      },
      {
        type: "faq",
        items: [
          {
            q: "What was Dubai's population at the end of 2025?",
            a: "4.58 million, a 7.5% increase for the year, adding about 332,000 net residents, according to Dubai Digital Authority statistics.",
          },
          {
            q: "How does population growth affect property prices?",
            a: "It supports occupancy and rental demand first, and sale prices second. The effect is uneven across districts, so building-level evidence must confirm any city-level assumption.",
          },
          {
            q: "Does buying property in Dubai grant residency?",
            a: "The Property Investor Golden Visa grants ten-year renewable residency at a minimum property investment of AED 2 million, single or combined title deeds. Conditions apply to mortgaged and off-plan cases; verify current rules with DLD and ICP.",
          },
          {
            q: "Why do visitor numbers matter to investors?",
            a: "Dubai hosted 19.6 million international overnight visitors in 2025, a demand base for hospitality and short-stay formats where community rules permit them.",
          },
        ],
      },
      {
        type: "p",
        text: "Population is the deepest layer of the underwriting stack: it sits beneath transactions, beneath prices and beneath rents. The 4.58 million base, growing 7.5% in a year, is the reason Dubai's liquidity statistics are credible rather than merely impressive. Murivest's district models apply that base to specific communities, so the demand argument stops being abstract and starts being an occupancy model for one building at one price.",
      },
    ],
  },
  {
    slug: "dubai-land-department-data-how-to-read",
    title: "Reading DLD Data Like an Analyst: Transactions, Values and Rentals",
    description: "A working guide to Dubai Land Department data: the annual review, open data channels, the Dubai REST app, the rental index and the service charge index.",
    category: "Market Intelligence",
    keywords: [
      "dubai land department data",
      "dld statistics",
      "dubai rest app",
      "dld annual data review",
      "dubai rental index data",
      "dld service charge index",
      "ejari registration",
    ],
    date: "2026-06-30",
    readMinutes: 4,
    body: [
      {
        type: "p",
        text: "Most disagreements about the Dubai market dissolve when both parties look at the same data. The Dubai Land Department (DLD) publishes the market's primary record: every registered transaction, every title, every tenancy registration and the official indexes that govern rents and service charges. Learning to read those sources is the highest-return skill available to a serious buyer, because it replaces argument with evidence and marketing language with registration facts.",
      },
      {
        type: "p",
        text: "The department's output is larger than most buyers realise, and it is organised for different jobs. Annual reviews consolidate the year — 2025 closed with 270,328 transactions worth AED 917 billion — while open data channels expose granular records, and the Dubai REST application puts official services on a phone: title verification, Ejari, the rental index calculator, the service charge index and mortgage registration services. Knowing which source answers which question is the whole discipline.",
      },
      { type: "h2", text: "The Core Sources" },
      {
        type: "list",
        items: [
          "DLD annual data review: the official consolidation of the year's transactions and values",
          "Open data channels: granular transaction records for building-level price evidence",
          "Dubai REST app: title verification, Ejari, rental index calculator, service charge index, mortgage registration",
          "Smart Rental Index: the official rent reference, building-driven since January 2025",
          "Service Charge Index: approved service charge rates per building and community",
          "Trakheesi: the permit system behind lawful property advertising",
        ],
      },
      {
        type: "p",
        text: "Two cautions apply to all of them. First, official data describes what was registered, which is largely what happened — but registration lags negotiation, so the newest weeks of any trend are the least certain. Second, aggregation choices change meaning: a district total can hide a building-level reversal, and an annual total can hide a quarterly slowdown. Analysts keep both granularities open at once, the way a physician reads a chart and a scan together.",
      },
      { type: "h2", text: "Transactions and Values" },
      {
        type: "p",
        text: "Transaction data answers the pricing question, but only when handled correctly. A registered price is a completed fact; an asking price is an intention. Building-level comparables drawn from registration records — the same tower, the same unit type, adjusted for floor and condition — are the strongest valuation evidence available without a formal appraisal. The 2025 composition also shows why the source matters: sales ran to 217,889 transactions worth AED 680 billion alongside about AED 180 billion of mortgage registrations, and blending those categories produces nonsense.",
      },
      {
        type: "facts",
        title: "What registration data reveals",
        items: [
          { label: "Transaction count and value, by period", value: "The headline series — 270,328 transactions and AED 917 billion in 2025" },
          { label: "Sales versus mortgage split", value: "217,889 sales (AED 680 billion); mortgage registrations about AED 180 billion" },
          { label: "Title records", value: "Ownership evidence, and the basis for verification before any transfer" },
          { label: "Fees on transfer", value: "4% transfer fee; title deed issuance AED 250; land plot map AED 100" },
        ],
      },
      { type: "h2", text: "Rentals: The Index That Actually Governs" },
      {
        type: "p",
        text: "Rental evidence has its own official machinery. The Smart Rental Index, live since January 2025, replaced the former rental index calculator and is driven by building classification rather than area averages, updating far more frequently. Its increase brackets run from 0% to 20% depending on how far a current rent sits below the index value for the unit. Ejari registration is mandatory for every tenancy contract, and a registered Ejari is the precondition for activating a DEWA utilities account. Disputes route to the Rental Disputes Centre (RDC), the judicial authority for tenancy matters.",
      },
      {
        type: "table",
        title: "Match the question to the source",
        head: ["Question", "Official source", "What it gives you"],
        rows: [
          ["What did this building actually sell for?", "DLD transaction records", "Registered comparables, not asking prices"],
          ["What rent can this unit command?", "Smart Rental Index", "A building-classified rent reference"],
          ["What does ownership cost each year?", "Service Charge Index", "Approved per-sq-ft service charge rates"],
          ["Is this title genuine?", "Dubai REST title verification", "Official ownership confirmation before payment"],
          ["Is this listing lawful?", "Trakheesi permit number", "Evidence the advertisement carries a valid permit"],
          ["What must a tenancy cost to register?", "Ejari via Dubai REST", "About AED 155 excluding VAT through the app"],
        ],
      },
      {
        type: "p",
        text: "The habit that separates analysts from browsers is documentation. Every figure that enters an underwriting file should carry its source and date, and every source should be official wherever an official equivalent exists. Where official data is silent — forward delivery schedules, for instance, or developer-level absorption — the gap should be marked as an estimate rather than dressed as a fact. A model is only as credible as the labels on its inputs, and DLD's datasets supply most of the labels that matter.",
      },
      {
        type: "faq",
        items: [
          {
            q: "What is the Dubai REST app?",
            a: "The Dubai Land Department's official application, carrying title verification, Ejari registration, the rental index calculator, the service charge index and mortgage registration services.",
          },
          {
            q: "How often is rental data updated?",
            a: "The Smart Rental Index, in force since January 2025, updates far more frequently than the former calculator and is driven by building classification rather than area averages.",
          },
          {
            q: "Can transaction data be used to value a specific unit?",
            a: "Yes, as the primary evidence. Registered transactions for the same building and unit type, adjusted for floor, view and condition, provide comparables stronger than any asking-price list.",
          },
          {
            q: "What does Ejari registration cost?",
            a: "Ejari fees are AED 100 plus AED 10 knowledge and AED 10 innovation fees, plus service partner fees. Through the Dubai REST app the typical cost is about AED 155 excluding VAT.",
          },
        ],
      },
      {
        type: "note",
        text: "Datasets and fees referenced here are published by the Dubai Land Department. Figures such as the 2025 transaction totals come from the DLD annual data review; always confirm current fees and index values in the official channels before transacting.",
      },
    ],
  },
  {
    slug: "palm-jumeirah-record-sales-analysis",
    title: "Palm Jumeirah Records: What AED 161 Million Signals About Prime Dubai",
    description: "A Palm Jumeirah villa sold for AED 161 million in 2025; an undeveloped plot fetched AED 365 million. What prime records and the AED 48 million median say.",
    category: "Market Intelligence",
    keywords: [
      "palm jumeirah villa sale",
      "palm jumeirah record price",
      "prime dubai property market",
      "palm jumeirah prices 2026",
      "dubai luxury villa sales",
      "palm jumeirah plot sale",
    ],
    date: "2026-08-12",
    readMinutes: 4,
    body: [
      {
        type: "p",
        text: "Prime Dubai produces headlines, and headlines mislead more often than they inform. The useful discipline is to separate the records from the median. In 2025, a Palm Jumeirah villa registered with the Dubai Land Department (DLD) at AED 161 million — 10,900 square feet at roughly AED 14,773 per square foot — while a 90,000 square foot undeveloped plot on the island changed hands in June 2025 for AED 365 million. Both are genuine market facts. Neither is a valuation.",
      },
      {
        type: "p",
        text: "The figure that behaves better for underwriting is the median: about AED 48 million for registered villa sales on Palm Jumeirah in 2026. A median reflects the transactions that actually clear in ordinary market conditions, which is what an exit assumption needs. Records, by contrast, are tail events — they establish what is possible at the very top of the distribution, and they often carry story value beyond price: provenance, design, a specific frontage. Underwriters use medians to price, and records to understand where the ceiling of demand sits.",
      },
      { type: "h2", text: "The Records on the Register" },
      {
        type: "facts",
        title: "Palm Jumeirah, on the record",
        items: [
          { label: "Villa sale, 2025", value: "AED 161 million (10,900 sq ft, about AED 14,773 per sq ft)" },
          { label: "Plot sale, June 2025", value: "AED 365 million for a 90,000 sq ft undeveloped plot" },
          { label: "2026 median registered villa sale", value: "About AED 48 million" },
          { label: "Recovery since pandemic lows", value: "Villa values up about 244%" },
          { label: "Registration", value: "All figures from DLD-registered transactions" },
        ],
      },
      {
        type: "p",
        text: "The 244% recovery since the pandemic lows deserves careful reading. Percentage gains measured from a trough flatter the narrative — a fall followed by a partial recovery can still produce a large percentage from the bottom. The analytically honest sequence is: values fell sharply during the pandemic period, then repriced upward through the subsequent expansion, with 2025 records and the AED 48 million 2026 median marking how far the repricing has run. What matters for a buyer today is the level, not the journey: current medians, current comparables and current costs.",
      },
      { type: "h2", text: "How Prime Markets Underwrite Differently" },
      {
        type: "list",
        items: [
          "Thin comparables: few transactions per building type, so each registered sale carries weight",
          "Plot-versus-built value: undeveloped land at AED 365 million prices optionality, not accommodation",
          "Service charges at the top of the range: premium towers run above AED 30 per sq ft annually, with the highest exceeding AED 60",
          "Longer marketing periods: deep liquidity exists, but for any single villa the buyer pool is narrow",
          "Currency and residency: the USD-pegged dirham and Golden Visa eligibility at AED 2 million shape the buyer base",
        ],
      },
      {
        type: "p",
        text: "The plot transaction is the more interesting underwriting case of the two records. A 90,000 square foot undeveloped plot at AED 365 million is a purchase of future possibility — the buyer is pricing what could be built, the entitlements that permit it and the time the process will take. Land pricing of this kind is a different discipline from dwelling pricing: no rent roll exists to support the number, so the case rests on development mathematics and the strength of the buyer's balance sheet through the construction period.",
      },
      { type: "h2", text: "Reading Prime Signals Without Imitating Them" },
      {
        type: "p",
        text: "Record sales in one enclave do not validate prices elsewhere. Palm Jumeirah's scarcity — frontage, privacy and a brand established over two decades — is not replicable in ordinary districts, and the median villa at AED 48 million belongs to that specific market. The transferable lesson is methodological, not price-based: prime markets reveal where demand's ceiling sits, and that ceiling influences sentiment across the city. Sentiment, however, is not evidence. Each asset, in each location, still needs its own comparables, its own cost stack and its own exit logic.",
      },
      {
        type: "table",
        title: "Records, medians and their uses",
        head: ["Figure", "What it is", "Underwriting use"],
        rows: [
          ["AED 161 million", "2025 registered villa sale, 10,900 sq ft", "Evidence of demand depth at the top"],
          ["AED 365 million", "June 2025 plot sale, 90,000 sq ft undeveloped", "Land optionality pricing, development case"],
          ["About AED 48 million", "2026 median registered villa sale", "Pricing anchor for ordinary clearances"],
          ["About 244%", "Recovery from pandemic lows", "Context on the cycle, not a forecast"],
        ],
      },
      {
        type: "faq",
        items: [
          {
            q: "What is the most expensive villa sale recorded on Palm Jumeirah?",
            a: "A registered sale at AED 161 million in 2025, for a villa of 10,900 square feet, roughly AED 14,773 per square foot, per Dubai Land Department records.",
          },
          {
            q: "What is the median villa price on Palm Jumeirah in 2026?",
            a: "About AED 48 million for registered villa sales, which is a more reliable pricing anchor than headline records.",
          },
          {
            q: "Why did an empty plot sell for AED 365 million?",
            a: "The June 2025 sale priced a 90,000 square foot undeveloped plot — optionality on what can be built and the entitlements permitting it, not accommodation value.",
          },
          {
            q: "Do Palm Jumeirah records justify prices in other districts?",
            a: "No. The island's scarcity is specific. Its records indicate the strength of demand at the very top, which influences sentiment, but each district and asset requires its own comparables and cost evidence.",
          },
        ],
      },
      {
        type: "p",
        text: "Prime markets are where narratives run strongest, which is precisely why they reward the slowest reading. The AED 161 million villa, the AED 365 million plot and the AED 48 million median each say something different about Palm Jumeirah, and only one of them belongs in a valuation. Sorting which is which — record, option, median — is the small discipline that keeps prime underwriting honest.",
      },
    ],
  },
  {
    slug: "dubai-rental-market-2026-outlook",
    title: "The Dubai Rental Market in 2026: Supply, Index and Renter Mathematics",
    description: "Dubai's Smart Rental Index, the 5 percent housing fee and the true cost stack of renting in 2026, read alongside supply conditions and occupancy dynamics.",
    category: "Market Intelligence",
    keywords: [
      "dubai rental market 2026",
      "dubai smart rental index",
      "dubai rent increase 2026",
      "ejari registration fees",
      "dubai housing fee 5 percent",
      "renting in dubai costs",
    ],
    date: "2026-07-16",
    readMinutes: 4,
    body: [
      {
        type: "p",
        text: "Renting in Dubai became a more rule-driven experience in 2025, and 2026 is the first full cycle under the new machinery. The Real Estate Regulatory Agency (RERA), operating under the Dubai Land Department (DLD), switched on the Smart Rental Index in January 2025, replacing the former calculator with a system driven by building classification rather than area averages and updated far more frequently. For tenants and landlords alike, that index — not negotiation folklore — now frames what an increase can look like.",
      },
      {
        type: "p",
        text: "The index's increase brackets run from 0% to 20%, depending on how far the current rent sits below the index value for the unit. That structure changes rent conversations in a specific way: the reference is the building's classification, so two identical apartments in buildings graded differently can carry different lawful increase paths. Enforcement of the index is part of the 2026 picture, which moves the market's centre of gravity from individual bargaining toward documented, building-level evidence. The practical effect is that a rent review in 2026 starts from a document, not from a rumour.",
      },
      { type: "h2", text: "The Renter's Cost Stack" },
      {
        type: "table",
        title: "What a Dubai tenancy actually costs beyond rent",
        head: ["Cost line", "Amount", "Notes"],
        rows: [
          ["Annual rent", "Contractual", "Residential rent is exempt from VAT"],
          ["Housing fee", "5% of annual rent", "Municipality fee collected on the DEWA bill"],
          ["Ejari registration", "About AED 155 via Dubai REST, excluding VAT", "Mandatory for every tenancy; enables DEWA activation"],
          ["Security deposit", "Per the tenancy contract", "Held against condition; terms vary by contract"],
          ["Payment schedule", "Per the tenancy contract", "Instalment terms vary by landlord and building"],
        ],
      },
      {
        type: "p",
        text: "Two structural features of that stack deserve emphasis. The first is tax treatment: residential rent is exempt from the UAE's 5% VAT, so the advertised rent is the rent. The second is the housing fee, a municipality charge of 5% of annual rent collected through the DEWA bill, which tenants should model as part of occupancy cost from the first month. Neither item is negotiable; both belong in the affordability arithmetic before a contract is signed, alongside the deposit and the payment schedule.",
      },
      { type: "h2", text: "Supply and the 2026 Balance" },
      {
        type: "p",
        text: "Supply conditions in 2026 are best described structurally rather than with invented counts. The record 2025 sales year — 270,328 transactions, AED 917 billion, up 20% — was dominated by off-plan purchases, about 62.6% of transactions, and off-plan purchases are future supply by definition. As delivery programmes complete, the stock of available units widens, which is the mechanism through which rent growth moderates in a maturing expansion. Emaar's disclosed revenue backlog of AED 164.9 billion at mid-2026 gives a sense of the pipeline's scale at a single developer.",
      },
      {
        type: "list",
        items: [
          "Tenants: an increase proposal can be tested against the official index value for the building",
          "Landlords: pricing must respect building classification, or risk the Rental Disputes Centre",
          "Investors: rent assumptions in a model should reconcile with index evidence for the unit type",
          "Renewals: index evidence replaces anecdotes when a renewal letter arrives",
          "Disputes: the Rental Disputes Centre (RDC) remains the judicial authority for tenancy matters",
        ],
      },
      {
        type: "p",
        text: "For investors, the rental mathematics end with service charges. Apartments commonly carry service charges of AED 10–30 per square foot per year, and premium towers run higher — above AED 30, with the most expensive exceeding AED 60. The DLD Service Charge Index publishes approved rates per building, which makes the net-yield calculation unusually auditable for a major market: gross rent minus service charges, management and maintenance produces the income figure that supports or fails to support the purchase price.",
      },
      {
        type: "p",
        text: "The renter mathematics of 2026 therefore run on three documents: the tenancy contract, the Ejari registration that makes it official, and the index value that frames increases. Ejari registration is mandatory for every tenancy, costs about AED 155 excluding VAT through the Dubai REST app, and is the precondition for activating a DEWA account. A tenant who keeps those three documents in order holds a documented position, and a documented position is what the Rental Disputes Centre can actually act upon.",
      },
      {
        type: "faq",
        items: [
          {
            q: "How much can my rent increase in 2026?",
            a: "Increases follow the Smart Rental Index brackets, which run from 0% to 20% depending on how far the current rent sits below the index value for the unit, with the reference being the building's classification.",
          },
          {
            q: "What is the housing fee in Dubai?",
            a: "A municipality housing fee of 5% of annual rent, collected through the DEWA bill. Residential rent itself is exempt from VAT.",
          },
          {
            q: "Is Ejari registration compulsory?",
            a: "Yes. Every tenancy contract in Dubai must be registered with Ejari, and a registered Ejari is required to activate a DEWA utilities account. Registration costs about AED 155 excluding VAT through the Dubai REST app.",
          },
          {
            q: "Where are rental disputes heard?",
            a: "The Rental Disputes Centre (RDC) is the judicial authority for tenancy matters in Dubai.",
          },
        ],
      },
      {
        type: "note",
        text: "The Smart Rental Index, Ejari and the Service Charge Index are administered through the Dubai Land Department. Verify current index values for a specific building in the official channels before signing or renewing a tenancy.",
      },
    ],
  },
  {
    slug: "dubai-market-corrections-history",
    title: "Dubai Market Cycles: What History Teaches Before You Underwrite",
    description: "Dubai has moved through boom and correction before. A framework for stress-testing a property position, and why the dirham's dollar peg matters.",
    category: "Market Intelligence",
    keywords: [
      "dubai property market cycle",
      "dubai market correction history",
      "dubai real estate crash history",
      "property investment stress test",
      "dubai market risk",
      "aed dollar peg",
    ],
    date: "2026-05-29",
    readMinutes: 4,
    body: [
      {
        type: "p",
        text: "Dubai's property market is young enough that its full history fits in one working memory, and old enough to contain booms, corrections and recoveries. The freehold opening — Regulation No. 3 of 2002, with Law No. 7 of 2006 defining registration for non-GCC nationals — created the international market, and the years since have included rapid expansions and genuine downturns. The point is not nostalgia; it is that today's rules exist because earlier structures failed. This article avoids reciting dates with invented statistics and extracts the structural lessons an underwriter can actually use.",
      },
      {
        type: "p",
        text: "The most durable lesson is institutional. Each downturn exposed a weakness, and each weakness produced regulation that still operates today. The escrow regime — Law No. 8 of 2007 — requires every developer selling off-plan to open a project-specific account with an escrow agent approved by the Real Estate Regulatory Agency (RERA), releasing against certified construction progress, and every off-plan project must be registered with the Dubai Land Department (DLD) before sales. Loan-to-value limits, the rental index machinery and broker licensing through RERA's examination path all belong to the same pattern: the market's protection architecture was built by experience.",
      },
      { type: "h2", text: "Stress-Testing Before Purchase" },
      {
        type: "list",
        items: [
          "Slower absorption: the unit takes materially longer to sell or let than the base case assumes",
          "Rent reset: the Smart Rental Index permits 0% where current rents sit at or above the index value",
          "Cost drift: service charges migrate toward the upper end of the AED 10–30 per sq ft range for apartments",
          "Rate environment: financing costs move with the US rate cycle, given the dirham's peg",
          "Liquidity compression: transaction volumes fall city-wide, and exit pricing follows evidence downward",
          "Concentration: a portfolio tilted to one developer, one district or one completion year",
        ],
      },
      {
        type: "p",
        text: "Stress-testing is not pessimism; it is pricing. A position that only works if every variable cooperates is not an investment, it is a bet on perfection. The practical test is to rebuild the purchase model with the adverse column: a longer holding period, rents held flat where the index permits no increase, service charges at the top of the published range, and financing at the upper end of the prevailing band. If the position still clears its required return under those assumptions, the base case becomes a cushion rather than a condition.",
      },
      { type: "h2", text: "The Peg as a Stabiliser" },
      {
        type: "p",
        text: "The dirham has been pegged to the US dollar at 3.6725 since 1997, and that single structural fact changes what a Dubai correction can and cannot be. For a USD-based buyer, there is no currency layer in the return calculation — no exchange loss stacking on top of a price decline, as investors in other markets have experienced. For leveraged buyers, mortgage pricing follows the US rate cycle, since the currency arrangement anchors local rates to dollar conditions. The peg removes a whole category of volatility from the underwriting page.",
      },
      {
        type: "facts",
        title: "Structural anchors from the market's history",
        items: [
          { label: "Freehold opening", value: "Regulation No. 3 of 2002; Law No. 7 of 2006 defines registration for non-GCC nationals" },
          { label: "Escrow protection", value: "Law No. 8 of 2007, project-specific accounts with RERA-approved escrow agents" },
          { label: "Currency peg", value: "AED 3.6725 to the US dollar, unchanged since 1997" },
          { label: "Leverage limits", value: "Loan-to-value up to 80% for residents' first homes below AED 5 million" },
          { label: "Regulatory continuity", value: "RERA's framework now spans escrow, rental index, broker licensing and advertising permits" },
        ],
      },
      { type: "h2", text: "What History Does Not Teach" },
      {
        type: "p",
        text: "History cannot tell an investor when the next correction arrives, and pretending otherwise is how discipline dies. What it can establish is the shape of the market's response: downturns in Dubai have been followed by regulatory hardening and eventual recovery, but the timing has varied, and holders without financing headroom or patience have been forced sellers at the worst moments. The lesson is not to predict the cycle; it is to build positions that survive being wrong about it — conservative leverage, verified income, auditable costs and an exit that does not depend on peak sentiment.",
      },
      {
        type: "faq",
        items: [
          {
            q: "Has the Dubai property market crashed before?",
            a: "The market has experienced booms and genuine corrections since the freehold opening in 2002. This research avoids reciting percentage figures outside sourced data; the structural lesson is that each downturn produced regulation still operating today.",
          },
          {
            q: "Why does the dirham peg matter to property investors?",
            a: "The AED has been pegged at 3.6725 to the US dollar since 1997, removing currency risk for dollar-based buyers and anchoring mortgage pricing to the US rate cycle.",
          },
          {
            q: "How should I stress-test a Dubai purchase?",
            a: "Rebuild the model with slower absorption, flat rents where the index permits no increase, service charges at the top of the published range and financing at the upper end of prevailing terms. The position should still clear its required return.",
          },
          {
            q: "Does escrow protect off-plan buyers in a downturn?",
            a: "Law No. 8 of 2007 requires project-specific escrow accounts with releases against certified construction progress. It protects the construction payment discipline; it is not a promise about price performance.",
          },
        ],
      },
      {
        type: "note",
        text: "This article deliberately avoids unsourced cycle statistics. Dubai Land Department publishes the official transaction record for any period an investor wishes to examine; cycle claims built on unverified numbers should be treated as narrative, not evidence.",
      },
    ],
  },
  {
    slug: "uae-real-estate-news-this-quarter",
    title: "UAE Real Estate This Quarter: The Facts That Matter",
    description: "A quarterly digest of sourced facts: the AED 2 billion DWC metro link, Emaar's AED 164.9 billion backlog, Q1 2026 transactions and rental index enforcement.",
    category: "Market Intelligence",
    keywords: [
      "uae real estate news",
      "dubai real estate news 2026",
      "dwc metro link",
      "emaar backlog 2026",
      "dubai q1 2026 transactions",
      "dubai smart rental index news",
    ],
    date: "2026-11-21",
    readMinutes: 4,
    body: [
      {
        type: "p",
        text: "News cycles in real estate reward volume; this digest rewards verification. Every item below is drawn from official releases or company disclosures: Dubai Land Department (DLD) transaction data, published infrastructure approvals and Emaar Properties' reported figures. The aim is a quarter's worth of material facts an institutional reader can place directly into a model — transport, developer capacity, market velocity and the regulatory machinery that governs rents.",
      },
      {
        type: "p",
        text: "A note on method: facts are separated from interpretation throughout. Where a figure is official, it is labelled with its source; where the reading is ours, the language marks it. Investors lose money less often on bad facts than on good facts read carelessly, so each item ends with the question it actually answers rather than the headline it might appear to support.",
      },
      { type: "h2", text: "Infrastructure: The Metro Reaches Airport City" },
      {
        type: "p",
        text: "In November 2026, a metro extension to Al Maktoum International's airport city was approved: AED 2 billion for two stations over roughly three kilometres, linking Route 2020 to the West Terminal. The reading that matters is sequencing. The wider Al Maktoum programme — a US$35 billion expansion that will absorb Dubai International's operations over the coming decade, with initial operations planned from 2032 and a second runway targeted for 2027 — creates a long-horizon demand corridor in Dubai South. A rail link is the kind of commitment that converts a master plan into commute mathematics.",
      },
      {
        type: "facts",
        title: "Airport city, on the record",
        items: [
          { label: "Metro extension approval", value: "AED 2 billion, two stations, about three kilometres (November 2026)" },
          { label: "Route", value: "Linking Route 2020 to the West Terminal" },
          { label: "Al Maktoum expansion", value: "US$35 billion programme" },
          { label: "Operations timeline", value: "Initial operations planned from 2032; second runway targeted 2027" },
          { label: "Relocation", value: "Dubai International (DXB) operations to shift over the coming decade" },
        ],
      },
      { type: "h2", text: "Developer Capacity: Emaar's Backlog" },
      {
        type: "p",
        text: "Emaar Properties' mid-2026 disclosures describe a developer working at depth: first-half profit up 23% and revenue up 21% year-on-year, with a revenue backlog of AED 164.9 billion. Through nine months, property sales reached AED 34.7 billion and revenue rose 13% to AED 37.5 billion. In June, the company announced plans for a new urban district of approximately US$55 billion — about AED 200 billion — intended to house roughly 150,000 residents. A backlog of this size is revenue already contracted and waiting to be built and delivered.",
      },
      {
        type: "table",
        title: "Emaar disclosures at a glance",
        head: ["Disclosure", "Figure", "Period"],
        rows: [
          ["Profit growth", "+23% year-on-year", "H1 2026"],
          ["Revenue growth", "+21% year-on-year", "H1 2026"],
          ["Revenue backlog", "AED 164.9 billion", "H1 2026"],
          ["Property sales", "AED 34.7 billion", "Nine months 2026"],
          ["Revenue", "AED 37.5 billion, up 13%", "Nine months 2026"],
          ["New district announcement", "About US$55 billion (AED 200 billion), some 150,000 residents", "June 2026"],
        ],
      },
      { type: "h2", text: "Market Velocity and the Rental Machinery" },
      {
        type: "p",
        text: "The market-wide numbers carry the quarter's other signal. Q1 2026 transactions rose 31% year-on-year to AED 252 billion, with investment value of AED 173 billion across 57,744 transactions — momentum continuing directly out of 2025's record AED 917 billion year. On the rental side, enforcement of the Smart Rental Index is the operative fact: brackets running from 0% to 20% against building-classified index values, replacing negotiation folklore with documented references. Velocity on the sales side and enforcement on the rental side are the same story read twice — a market moving into its rules.",
      },
      {
        type: "list",
        items: [
          "DWC metro link approved: AED 2 billion, two stations, roughly three kilometres",
          "Emaar revenue backlog: AED 164.9 billion, with nine-month sales of AED 34.7 billion",
          "Q1 2026 transactions: AED 252 billion, up 31% year-on-year",
          "Smart Rental Index: enforcement of 0–20% brackets tied to building classification",
        ],
      },
      {
        type: "p",
        text: "What an investor should do with a digest is small and specific: place each fact where it belongs in a model. The metro link belongs in a Dubai South absorption and accessibility argument, not in a city-wide price claim. The backlog belongs in a supply-timing assessment, because contracted revenue becomes delivered stock on a schedule. The transaction figures belong in liquidity assumptions. Facts that cannot be placed into a model are colour, not inputs — a distinction worth maintaining every quarter.",
      },
      {
        type: "faq",
        items: [
          {
            q: "What is the DWC metro link and when was it approved?",
            a: "An AED 2 billion metro extension approved in November 2026 — two stations over about three kilometres, linking Route 2020 to Al Maktoum International's West Terminal.",
          },
          {
            q: "How large is Emaar's development backlog?",
            a: "AED 164.9 billion in revenue backlog at H1 2026, with first-half revenue up 21% and nine-month property sales of AED 34.7 billion, per company disclosures.",
          },
          {
            q: "How did the Dubai market perform in Q1 2026?",
            a: "Transactions rose 31% year-on-year to AED 252 billion, with investment value of AED 173 billion across 57,744 transactions, according to Dubai Land Department data.",
          },
          {
            q: "What changed on the rental side?",
            a: "Enforcement of the Smart Rental Index, whose increase brackets run from 0% to 20% based on building classification rather than area averages.",
          },
        ],
      },
      {
        type: "note",
        text: "Sources: Dubai Land Department releases for transaction data; company disclosures for developer figures; official announcements for infrastructure approvals. Figures should be re-verified against the issuing bodies before use in transactions.",
      },
    ],
  },
];
