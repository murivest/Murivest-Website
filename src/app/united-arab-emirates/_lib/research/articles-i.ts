import { type RawArticle } from "./types";

/* Market Intelligence II cluster — Task I. */
export const ARTICLES_I: RawArticle[] = [
  {
    slug: "dubai-property-supply-pipeline-2026",
    title: "The Supply Question: Dubai's Delivery Pipeline to 2030",
    description:
      "Dubai logged 270,328 transactions worth AED 917 billion in 2025. We read the delivery pipeline, off-plan share and absorption logic behind the record.",
    category: "Market Intelligence",
    keywords: [
      "dubai property supply 2026",
      "dubai off-plan share",
      "dubai real estate transactions 2025",
      "dubai delivery pipeline",
      "dubai housing supply forecast",
      "off-plan vs ready dubai",
    ],
    date: "2026-10-22",
    readMinutes: 5,
    body: [
      {
        type: "p",
        text: "Dubai closed 2025 with 270,328 real estate transactions worth AED 917 billion, a 20 percent rise on 2024 and the strongest year the emirate has recorded, according to the Dubai Land Department (DLD) annual data review. Headlines naturally ask what comes next: whether the market is building too much, too fast, or precisely enough to absorb a demand base that is still expanding. The honest answer lies in how the pipeline is read, not in any single figure.",
      },
      {
        type: "p",
        text: "Supply analysis in Dubai differs from mature markets because most headline activity is forward-looking rather than secondary. In 2025, off-plan transactions represented about 62.6 percent of the total, roughly 134,600 transactions, meaning the majority of what changed hands was a claim on future delivery rather than standing stock. That single structural fact reframes the entire supply debate: the question is not how much Dubai has built, but how much it has contracted to build, and whether demand can meet it on schedule.",
      },
      { type: "h2", text: "What the 2025 Record Actually Measures" },
      {
        type: "p",
        text: "The composition of the record year matters more than the headline. DLD data breaks 2025 into 217,889 sales transactions valued at AED 680 billion, with mortgage registrations adding about AED 180 billion. Within the sales line, the off-plan segment carried a median price of AED 2,034 per sq ft, up 7.6 percent year-on-year. Momentum carried into 2026: first-quarter transactions rose 31 percent year-on-year to AED 252 billion, including investment value of AED 173 billion across 57,744 transactions, and April alone recorded 13,977 transactions worth about USD 13.1 billion. A pipeline read in isolation from this flow would miss the point; delivery schedules only matter against transaction depth of this order.",
      },
      {
        type: "facts",
        title: "2025 baseline (DLD annual data review and market analytics)",
        items: [
          { label: "Total transactions", value: "270,328 worth AED 917 billion, up 20 percent on 2024" },
          { label: "Sales composition", value: "217,889 sales transactions valued at AED 680 billion" },
          { label: "Mortgage registrations", value: "About AED 180 billion" },
          { label: "Off-plan share", value: "About 62.6 percent of transactions, roughly 134,600" },
          { label: "Median off-plan price", value: "AED 2,034 per sq ft, up 7.6 percent year-on-year" },
        ],
      },
      { type: "h2", text: "Off-Plan as Forward Supply, Not Standing Stock" },
      {
        type: "p",
        text: "An off-plan purchase is a scheduled future delivery. Each of those roughly 134,600 transactions represents a unit that must be built, inspected, registered and handed over across 2026, 2027 and beyond. The apartment segment dominated this composition at about 83.3 percent of the off-plan market in 2025, up from 80.7 percent in 2024, a concentration that tells developers and market readers precisely where delivery risk and delivery opportunity sit. The first quarter of 2025 alone logged 24,920 off-plan transactions worth AED 53.8 billion, indicating that the pipeline feeding 2026 and 2027 handovers was already deep before the record year closed.",
      },
      {
        type: "table",
        title: "Reading the cycle: headline indicators",
        head: ["Indicator", "Reading", "Basis"],
        rows: [
          ["2025 transactions", "270,328 worth AED 917 billion, up 20 percent", "DLD annual data review, January 2026"],
          ["2025 off-plan share", "About 62.6 percent of transactions", "Market analytics of DLD data"],
          ["Q1 2026 value", "AED 252 billion, up 31 percent year-on-year", "DLD"],
          ["Q1 2026 investment value", "AED 173 billion across 57,744 transactions", "DLD"],
          ["April 2026", "13,977 transactions, about USD 13.1 billion", "Market monitor"],
        ],
      },
      { type: "h2", text: "Absorption: The Binding Variable" },
      {
        type: "p",
        text: "Delivery schedules matter only in relation to demand. Dubai's population reached 4.58 million at end-2025, rising 7.5 percent for the year, about 332,000 net residents added, per the Dubai Digital Authority. Every net arrival is a household that rents first and buys later, which is why absorption capacity tracks migration as closely as construction. A pipeline is not oversized if the resident base expands at a comparable pace; it becomes oversized only when handovers outrun household formation over successive quarters. On current evidence the two forces have moved together, though delivery concentrated in specific districts can still produce localised imbalances even when the emirate-wide picture is balanced.",
      },
      { type: "h2", text: "Developer Signals and the Escrow Discipline" },
      {
        type: "p",
        text: "Master-developer programmes are the clearest public signal of pipeline depth. In June 2026, Emaar announced plans for an approximately USD 55 billion, about AED 200 billion, new urban district in Dubai to house about 150,000 residents, while reporting a revenue backlog of AED 164.9 billion at mid-year, contracted revenue awaiting delivery rather than aspiration. The regulatory floor beneath all of this is Law No. 8 of 2007, under which the Real Estate Regulatory Agency (RERA) requires every developer selling off-plan to hold project-specific escrow accounts with approved agents, with buyer monies released against construction progress certification, and every project registered with the DLD before sales open. Pipeline depth without that discipline would be a risk; with it, delivery becomes an auditable process.",
      },
      {
        type: "faq",
        items: [
          {
            q: "How many units are scheduled for delivery in Dubai through 2030?",
            a: "A single official unit-level delivery series does not exist in the public record used here, and this analysis deliberately avoids estimating one. Read the pipeline through DLD transaction composition, developer backlog disclosures and announced programmes, and treat third-party unit forecasts with care.",
          },
          {
            q: "Does a 62.6 percent off-plan share signal oversupply?",
            a: "It signals forward commitment, not oversupply. Off-plan dominance means buyers have contracted for future units; whether that becomes oversupply depends on handover pacing versus household formation, which tracked population growth of 7.5 percent in 2025.",
          },
          {
            q: "What protects off-plan buyers if delivery slips?",
            a: "Law No. 8 of 2007 escrow accounts held with RERA-approved agents, release of monies against certified construction progress, and mandatory DLD registration of every off-plan project before sales open.",
          },
          {
            q: "Why does the apartment share of the pipeline matter?",
            a: "At about 83.3 percent of the 2025 off-plan market, apartments dominate what gets delivered, so rental absorption and service-charge economics in apartment districts will drive the market narrative more than villa handovers.",
          },
          {
            q: "Which indicator matters most for 2026 to 2030?",
            a: "The gap between handover pace and net resident growth, currently 4.58 million residents rising 7.5 percent, alongside the volume of off-plan resales entering the secondary market before completion.",
          },
        ],
      },
      {
        type: "note",
        text: "Figures cited are from the Dubai Land Department annual data review, Dubai Media Office, Dubai Digital Authority and company disclosures as itemised in the Murivest fact base. Unit-level delivery forecasts are deliberately excluded pending an official series.",
      },
    ],
  },
  {
    slug: "dubai-prime-market-intelligence",
    title: "Prime Dubai: How the Top of the Market Behaves",
    description:
      "AED 161 million villa, AED 365 million plot, AED 48 million median: how Palm Jumeirah and prime Dubai price, trade and hold value through cycles.",
    category: "Market Intelligence",
    keywords: [
      "palm jumeirah villa prices",
      "prime dubai real estate",
      "dubai luxury property market",
      "palm jumeirah records",
      "dubai prime residential intelligence",
      "signature villas dubai",
    ],
    date: "2026-06-17",
    readMinutes: 4,
    body: [
      {
        type: "p",
        text: "The top of the Dubai market moves on different mechanics from the median. In 2025 the emirate recorded 270,328 transactions worth AED 917 billion, the strongest year on record, per the Dubai Land Department (DLD), yet prime pricing is set by a small number of registered trades rather than by volume. Reading the top of the market correctly matters because it leads sentiment: record prints on the Palm Jumeirah register travel through valuation bands well below them, shaping what buyers expect to pay in districts they will never set foot in.",
      },
      {
        type: "p",
        text: "Prime Dubai is substantially a freehold story. Regulation No. 3 of 2002 opened designated areas to foreign ownership and Law No. 7 of 2006 defined freehold registration for non-GCC nationals, which is why waterfront districts such as Palm Jumeirah hold deep international buyer pools. Freehold title registered with the DLD gives owners registered, transferable rights, and that legal certainty is part of what the top of the market pays for.",
      },
      { type: "h2", text: "The 2025 Record Prints" },
      {
        type: "p",
        text: "Two DLD-registered transactions frame the year. A Palm Jumeirah villa sold for AED 161 million in 2025, an area of 10,900 sq ft equating to about AED 14,773 per sq ft, a benchmark for completed signature stock. Separately, a 90,000 sq ft undeveloped Palm Jumeirah plot was purchased in June 2025 for AED 365 million. A land trade at that scale is a distinct signal from a villa trade: the buyer is pricing future construction potential on one of the few districts where frontage of that size rarely reaches the market, and the price clears without any building attached.",
      },
      {
        type: "facts",
        title: "Palm Jumeirah, DLD-registered benchmarks",
        items: [
          { label: "Record villa sale 2025", value: "AED 161 million, 10,900 sq ft, about AED 14,773 per sq ft" },
          { label: "Undeveloped plot, June 2025", value: "AED 365 million for 90,000 sq ft" },
          { label: "2026 median registered villa sale", value: "About AED 48 million (DLD data)" },
          { label: "Villa values", value: "Up about 244 percent since pandemic lows" },
        ],
      },
      { type: "h2", text: "What the Median Says That Records Do Not" },
      {
        type: "p",
        text: "Records are anecdotes; the median is the trend. In 2026 the median registered villa sale on Palm Jumeirah stands at about AED 48 million per DLD data, meaning half of registered villa trades clear above that line. A median in the tens of millions confirms that prime demand is broad-based rather than a sequence of outliers, while the roughly 244 percent recovery in villa values since pandemic lows shows how quickly conviction returned to the segment. For underwriting purposes, the distance between the AED 48 million median and the AED 161 million record describes the width of the market: a thin top above a deep bench, with each layer clearing on its own evidence.",
      },
      { type: "h2", text: "Why the Top Behaves Differently" },
      {
        type: "list",
        items: [
          "Capital permanence: the dirham has been pegged to the US dollar at 3.6725 since 1997, so prime buyers are underwriting currency stability alongside the asset itself.",
          "Scarcity is structural: frontage plots and signature villas cannot be manufactured, and the June 2025 AED 365 million plot trade shows how thin replacement supply has become.",
          "Carrying costs stay low: there is no annual property tax on residential real estate in Dubai, with recurring costs concentrated in service charges rather than recurring levies.",
          "Residency alignment: the property investor Golden Visa threshold of AED 2 million sits far below prime price points, so residency motive and capital allocation compound rather than compete.",
          "Liquidity is episodic: prime trades cluster around new supply and generational sales events, so comparable evidence ages faster than in the broad market.",
        ],
      },
      {
        type: "p",
        text: "Practical consequences follow. Valuation on the prime register is a negotiated outcome between few parties, so median-based extrapolation from the broad market understates dispersion. Due diligence should verify title, permitted use and service-charge history through official channels, including the DLD Dubai REST app for title verification, and plot purchases should be read as development commitments subject to planning and construction obligations, not as passive holdings. Investors who treat prime evidence as a leading indicator, rather than as a directly comparable price band, extract the most signal from the segment.",
      },
      {
        type: "faq",
        items: [
          {
            q: "What were the landmark Palm Jumeirah sales of 2025?",
            a: "A DLD-registered villa at AED 161 million, 10,900 sq ft at about AED 14,773 per sq ft, alongside an undeveloped 90,000 sq ft plot purchased for AED 365 million in June 2025.",
          },
          {
            q: "What is the median villa price on Palm Jumeirah in 2026?",
            a: "About AED 48 million per DLD data, the midpoint of registered villa sales, which indicates broad-based prime demand rather than isolated outliers.",
          },
          {
            q: "How much have Palm villa values recovered?",
            a: "Roughly 244 percent since the pandemic lows, based on registered price analysis.",
          },
          {
            q: "Do prime buyers gain residency rights?",
            a: "Property investment of AED 2 million or more can qualify for the 10-year renewable Golden Visa subject to prevailing DLD and ICP conditions, and prime price points exceed that threshold comfortably.",
          },
          {
            q: "Are plot purchases on the Palm different from villa purchases?",
            a: "Yes. A plot is priced on development potential, carries planning and construction obligations, and its value realisation depends on delivery, unlike completed villa stock where the asset exists on registration day.",
          },
        ],
      },
      {
        type: "note",
        text: "Prime-market figures are DLD-registered benchmarks reported by Dubai Sotheby's in September 2025 and DLD median data. Single transactions are evidence of clearing prices, not repeatable comparables.",
      },
    ],
  },
  {
    slug: "dubai-commercial-office-market-2026",
    title: "Dubai Offices in 2026: Occupancy and the Flight to Quality",
    description:
      "Dubai offices in 2026: occupancy, the flight to quality, the DIFC English-law framework and the tax structure shaping where companies choose to lease.",
    category: "Market Intelligence",
    keywords: [
      "dubai office market 2026",
      "dubai commercial real estate",
      "difc offices dubai",
      "dubai office occupancy",
      "flight to quality dubai offices",
      "office rents dubai",
    ],
    date: "2026-10-09",
    readMinutes: 4,
    body: [
      {
        type: "p",
        text: "Residential headlines dominate coverage of the Dubai market, but the office segment is where the emirate's corporate economy makes its footprint visible. Occupancy in better buildings is tight, rents in graded stock have repriced, and occupiers are consolidating toward fewer, better-specified premises, the pattern institutional markets call the flight to quality. This article reads the demand structure qualitatively, because office evidence in Dubai is district-specific rather than series-wide, and precision here comes from knowing the district, not the average.",
      },
      {
        type: "p",
        text: "Corporate formation is the underlying engine. A federal corporate tax of 9 percent on taxable profits above AED 375,000 has anchored Dubai as a place of substance, while free zone qualifying income may still be taxed at 0 percent subject to conditions. Businesses that must demonstrate real operations need real premises, and that requirement converts headline registration growth into physical occupancy demand: desks, floor plates and lease terms rather than paperwork addresses.",
      },
      { type: "h2", text: "The Flight to Quality, Defined" },
      {
        type: "p",
        text: "Flight to quality describes occupiers moving up-grade within a fixed budget, trading floor area for specification. In Dubai this shows up as strong demand for recently completed, well-served buildings with efficient floor plates, reliable cooling, adequate parking ratios and credible management, while older stock competes mainly on price. The spread between prime and secondary office rents in the same district is the observable signature: where the spread widens, quality is scarce; where it compresses, the market is oversupplied or demand is weakening. Because Dubai's office map is district-by-district, the spread must be read locally rather than emirate-wide.",
      },
      { type: "h3", text: "DIFC and the English-Law Advantage" },
      {
        type: "p",
        text: "The Dubai International Financial Centre (DIFC) operates its own legal system based on English-law principles with its own courts, and freeholds inside the DIFC register with the DIFC Registrar of Real Property rather than with the Dubai Land Department (DLD). For occupiers raising international capital or operating under cross-border contracts, drafting leases within a common-law framework reduces legal-translation risk and makes enforcement predictable. That institutional advantage is a structural reason the DIFC trades at a premium, and why its office stock behaves more like a global financial centre than a regional submarket.",
      },
      { type: "h2", text: "Occupancy Economics for Underwriters" },
      {
        type: "p",
        text: "Office underwriting in Dubai rests on three recurring items. Service charges come first: buildings recover operating costs from occupiers, and their trajectory shapes effective rents as much as headline rates, with approved rates verifiable through the DLD Service Charge Index. Value-added tax is second: the standard VAT rate is 5 percent, and commercial leases sit within the standard regime, unlike residential rent which is exempt. Currency is third: the dirham has been pegged at 3.6725 to the US dollar since 1997, so dollar-linked occupiers face no exchange-rate drift in their occupancy costs, which supports longer lease durations and steadier renewal behaviour.",
      },
      {
        type: "facts",
        title: "Occupier cost framework (official)",
        items: [
          { label: "Corporate tax", value: "9 percent on taxable profits above AED 375,000" },
          { label: "Free zone qualifying income", value: "May be 0 percent, subject to conditions" },
          { label: "VAT", value: "5 percent standard rate; residential rent exempt" },
          { label: "Currency", value: "AED pegged to USD at 3.6725 since 1997" },
        ],
      },
      { type: "h2", text: "Reading the 2026 Signals" },
      {
        type: "p",
        text: "The broader transaction backdrop gives context for office capital flows rather than occupancy itself: first-quarter 2026 transactions rose 31 percent year-on-year to AED 252 billion, with investment value of AED 173 billion across 57,744 transactions, and April 2026 recorded 13,977 transactions worth about USD 13.1 billion. Office assets ride inside those totals alongside residential and industrial trades. The qualitative watch-list for 2026 is district-level absorption, the prime-to-secondary rent spread, and the pace at which new office completions in mixed-use districts release into the market without pre-commitment.",
      },
      {
        type: "faq",
        items: [
          {
            q: "Is Dubai office demand driven by multinationals only?",
            a: "No. Corporate substance requirements, free zone activity and a resident base of 4.58 million generate occupancy demand from local and regional businesses as well as international entrants.",
          },
          {
            q: "Why does DIFC registration matter?",
            a: "Freeholds inside the DIFC register with the DIFC Registrar of Real Property under an English-law system with its own courts, a familiar and enforceable framework for international occupiers and their counsel.",
          },
          {
            q: "What is the flight to quality in one sentence?",
            a: "Occupiers trade floor area for specification within a fixed budget, which widens the rent spread between prime and secondary buildings in the same district.",
          },
          {
            q: "How does the AED peg affect office underwriting?",
            a: "With the dirham fixed at 3.6725 to the US dollar since 1997, dollar-based occupiers and investors face no currency drift in rents or occupancy costs.",
          },
          {
            q: "Where can service charges be verified?",
            a: "The Dubai Land Department Service Charge Index publishes approved service charge rates per building and community.",
          },
        ],
      },
      {
        type: "note",
        text: "Office occupancy and rent levels are treated qualitatively here; district-level office indices should be verified against current published data before being used in underwriting.",
      },
    ],
  },
  {
    slug: "uae-industrial-logistics-demand",
    title: "Industrial and Logistics: The Quiet Compounder",
    description:
      "Al Maktoum International's US$35 billion expansion, the 2027 runway and Etihad Rail frame industrial and logistics as the UAE's steady compounder.",
    category: "Market Intelligence",
    keywords: [
      "dubai industrial real estate",
      "uae logistics property",
      "dubai south al maktoum airport",
      "dwc expansion 2032",
      "etihad rail freight",
      "warehouse investment dubai",
    ],
    date: "2026-11-14",
    readMinutes: 3,
    body: [
      {
        type: "p",
        text: "Industrial and logistics property rarely leads the news cycle in the UAE, which is precisely why it deserves institutional attention. The segment compounds through utilisation rather than spectacle: warehouses and light-industrial assets earn from throughput, tenancy duration and land scarcity near airports, ports and rail nodes. The demand case rests on geography being upgraded at scale, most visibly around Dubai South and Al Maktoum International, where the infrastructure calendar is now public and dated.",
      },
      {
        type: "p",
        text: "Dubai's logistics geography is anchored in the south of the emirate, where the port complex at Jebel Ali and Al Maktoum International airport, known as DWC, sit within a single planned district. Assets inside that catchment serve freight moving between sea, air and road within a compressed radius, and that adjacency is the sector's core economic moat: land with that access is finite, while demand for it follows trade volumes and consumption growth.",
      },
      { type: "h2", text: "The Al Maktoum Expansion Resets the Map" },
      {
        type: "p",
        text: "The expansion of Al Maktoum International is a USD 35 billion programme, with Dubai International operations to relocate there over the coming decade. Initial operations at the expanded airport are planned from 2032, and the second runway is targeted for 2027. Each milestone compresses the effective distance between air cargo capacity and the surrounding logistics stock, and the relocation of passenger operations over the decade re-zones demand for airport-adjacent land across the whole district, from distribution sheds to airport-serving services.",
      },
      {
        type: "facts",
        title: "Al Maktoum International (DWC) programme milestones",
        items: [
          { label: "Expansion programme", value: "USD 35 billion" },
          { label: "DXB relocation", value: "Over the coming decade" },
          { label: "Initial operations", value: "Planned from 2032" },
          { label: "Second runway", value: "Targeted 2027" },
          { label: "Metro link", value: "AED 2 billion, two stations over about 3 kilometres, announced November 2026" },
        ],
      },
      { type: "h2", text: "Connectivity Beyond the Runway" },
      {
        type: "p",
        text: "Airport capacity is only one leg. An approved metro extension, AED 2 billion across two stations over about three kilometres linking Route 2020 to the West Terminal, announced in November 2026, ties the airport city into the emirate's rail spine and improves labour access for the district's employers. At the national scale, the Etihad Rail freight network connects the emirates and passenger services are planned, extending the catchment a Dubai South distribution node can serve from a single facility.",
      },
      {
        type: "p",
        text: "Demand foundations sit beneath the infrastructure. The UAE population reached 12.06 million in 2025, a consumer base whose consumption, re-export trade and e-commerce flows all require floor space near the corridors described above. Distribution occupiers choose locations to minimise total cost per delivered unit, so every improvement in corridor connectivity widens the area a single warehouse can serve economically, and raises the value of the land already inside the catchment.",
      },
      { type: "h2", text: "What Compounding Looks Like for Investors" },
      {
        type: "p",
        text: "Industrial returns build differently from residential. Income is typically set on longer lease structures with fewer tenant events, capital expenditure is lighter than in hospitality or residential conversion, and value growth tracks land scarcity within the logistics catchment rather than amenity cycles. The risks are equally specific: single-tenant concentration, specification obsolescence as automation standards rise, and timing exposure to infrastructure milestones such as the 2032 operations start. None of these are emirate-level risks; they are asset-selection risks, which rewards diligence over timing.",
      },
      {
        type: "faq",
        items: [
          {
            q: "Why is Al Maktoum International central to logistics demand?",
            a: "Its USD 35 billion expansion, the DXB relocation over the coming decade and initial operations from 2032 concentrate air cargo capacity and passenger scale inside the Dubai South district.",
          },
          {
            q: "What does the metro extension change?",
            a: "The AED 2 billion, two-station link over about three kilometres connects Route 2020 to the West Terminal, improving workforce access across the airport city.",
          },
          {
            q: "How does Etihad Rail matter for warehouses?",
            a: "The freight network connects the emirates, so a node in Dubai South can serve a multi-emirate catchment as services scale, and passenger operations are planned.",
          },
          {
            q: "Is industrial demand tied to population?",
            a: "Consumption and trade follow people. The UAE's 12.06 million residents in 2025 are the demand base behind distribution floor space.",
          },
          {
            q: "What are the main asset-level risks?",
            a: "Tenant concentration, specification obsolescence and milestone timing. Each is addressable through selection and lease structure rather than by avoiding the segment entirely.",
          },
        ],
      },
      {
        type: "note",
        text: "Programme milestones cited are official announcements. Industrial rent and yield levels are treated qualitatively and should be verified against current market evidence district by district.",
      },
    ],
  },
  {
    slug: "dubai-holiday-homes-market-dtc",
    title: "Holiday Homes in Dubai: The Short-Stay Income Model",
    description:
      "19.6 million international visitors stayed in Dubai in 2025. How DTC licensing, permits, the 5% housing fee and service charges shape short-stay income.",
    category: "Market Intelligence",
    keywords: [
      "dubai holiday homes",
      "dubai short term rental licence",
      "dtc permit dubai",
      "dubai short stay rental income",
      "holiday home housing fee dubai",
      "dubai tourism property investment",
    ],
    date: "2026-08-05",
    readMinutes: 4,
    body: [
      {
        type: "p",
        text: "Dubai hosted 19.6 million international overnight visitors in 2025, and a meaningful share of those guests stayed in privately owned apartments and villas operating as holiday homes. The short-stay model converts the emirate's tourism depth into residential income, but it is an operating business inside a residential asset: the difference between gross yield and net outcome is decided by licensing, cost structure and management discipline, not by the view alone.",
      },
      {
        type: "p",
        text: "The model's appeal is straightforward. Nightly pricing captures seasonal peaks that annual leases cannot, and unit owners retain use of the property between bookings. Its demands are equally real: furnishings, cleaning, guest handling, permits and building rules, each a recurring obligation rather than a one-time setup. This article maps the institutional outline of the model without projecting returns, which vary by district, building and operator.",
      },
      { type: "h2", text: "Licensing and Permits" },
      {
        type: "p",
        text: "Operating a holiday home in Dubai requires registration and permits from the Department of Tourism (DTC), which classifies and lists short-stay units and sets operating conditions. Approval is not automatic at the building level: individual developments and their management may restrict or condition short-stay activity, so permitability must be confirmed per tower before purchase. The framework is distinct from long-term tenancy. Ejari registration under the Real Estate Regulatory Agency (RERA) applies to tenancy contracts, while holiday homes sit in a tourism-licensing lane, with ownership of the unit itself registered with the Dubai Land Department (DLD).",
      },
      {
        type: "list",
        items: [
          "Confirm DTC permitability with the building management and secure the required tourism registration before completing the purchase.",
          "Verify title and service-charge history through official DLD channels, including the Dubai REST app and the Service Charge Index.",
          "Treat furnishing and fit-out as business capital expenditure, replaced on a cycle rather than bought once.",
          "Model seasonality honestly: peak-month nightly rates do not describe the year, and low-season occupancy decides viability.",
          "Choose between self-management and professional operators, and price the fee difference against realistic occupancy assumptions.",
        ],
      },
      { type: "h2", text: "The Cost Base That Decides Net Income" },
      {
        type: "p",
        text: "Recurring costs are the model's margin. Service charges for apartments commonly run AED 10 to 30 per sq ft per year, with premium towers above AED 30 and luxury buildings exceeding AED 60, and holiday-home usage can carry higher utility and wear profiles than standard tenancies. Where the unit is itself rented from a landlord, the municipality housing fee of 5 percent of annual rent applies on the DEWA bill. There is no annual property tax on residential real estate in Dubai, which keeps the holding cost stack shorter than in most comparable markets, while VAT at the standard 5 percent applies across most consumer services, including hospitality-type supplies.",
      },
      {
        type: "table",
        title: "Recurring cost items in the short-stay model",
        head: ["Item", "Basis", "Range or rule"],
        rows: [
          ["Service charges, apartments", "Per sq ft per year", "Commonly AED 10 to 30; premium above AED 30; luxury above AED 60"],
          ["Housing fee", "Municipality charge on the DEWA bill", "5 percent of annual rent where the unit is rented"],
          ["Annual property tax", "Residential real estate", "None in Dubai"],
          ["VAT", "Standard rate", "5 percent across most consumer services"],
        ],
      },
      { type: "h2", text: "Reading the Income Model Against the Long Lease" },
      {
        type: "p",
        text: "The correct comparison is against the alternative, not against zero. Long-let pricing in Dubai now reprices through the Smart Rental Index, live since January 2025, which RERA drives by building classification rather than area averages, a useful and verifiable benchmark for what the annual lease alternative would pay. Short-stay income must justify its higher operating intensity against that index-anchored baseline, net of furnishing capital, management fees and permit conditions. The 19.6 million visitor base of 2025 explains why the opportunity exists; the cost table above explains why outcomes diverge so widely between disciplined and casual operators.",
      },
      {
        type: "faq",
        items: [
          {
            q: "Do holiday homes in Dubai need a permit?",
            a: "Yes. Operation requires Department of Tourism (DTC) registration and permits, and individual buildings may impose additional restrictions, which should be confirmed before purchase.",
          },
          {
            q: "Is Ejari registration required for short-stay units?",
            a: "No. Ejari applies to tenancy contracts; holiday homes operate under tourism licensing, while unit ownership is registered with the Dubai Land Department.",
          },
          {
            q: "What recurring costs shape short-stay net income?",
            a: "Service charges, commonly AED 10 to 30 per sq ft per year and higher in premium towers, utilities, furnishing cycles and management fees. Where the unit is rented, a 5 percent housing fee applies on the DEWA bill.",
          },
          {
            q: "How large is the demand base?",
            a: "Dubai hosted 19.6 million international overnight visitors in 2025, the widest funnel the short-stay sector has had to draw from.",
          },
          {
            q: "What benchmark should owners track?",
            a: "The RERA Smart Rental Index, live since January 2025, as the verifiable annual-lease alternative against which short-stay economics must justify themselves.",
          },
        ],
      },
      {
        type: "note",
        text: "Visitor and cost figures follow the Murivest fact base. Short-stay occupancy and nightly rates vary materially by building and season and are treated qualitatively here.",
      },
    ],
  },
  {
    slug: "expat-demand-dubai-housing",
    title: "Expatriate Demand: The Migration Engine of Dubai Housing",
    description:
      "Dubai's population reached 4.58 million at end-2025, up 7.5 percent. How migration, the Golden Visa and the Green Visa convert new residents into buyers.",
    category: "Market Intelligence",
    keywords: [
      "dubai expat property demand",
      "dubai population growth 2025",
      "golden visa property dubai",
      "green visa uae",
      "dubai migration housing demand",
      "dubai resident buyers",
    ],
    date: "2026-08-25",
    readMinutes: 3,
    body: [
      {
        type: "p",
        text: "Every structural claim about Dubai housing resolves to one variable: people. The emirate's population reached 4.58 million at end-2025, rising 7.5 percent for the year, roughly 332,000 net residents added, according to the Dubai Digital Authority. No rent index, launch calendar or mortgage rate matters as much as that flow, because each net arrival brings a housing need before anything else: a place to live is the first purchase every new resident makes, whether the contract is a lease or a title deed.",
      },
      {
        type: "p",
        text: "The wider federation frames the funnel: the UAE population stood at 12.06 million in 2025, and Dubai remains its most internationally connected labour market. Migration to Dubai is employment-led and family-forming. Arrivals take jobs, rent initially, enrol children in schools, and convert to ownership once residency stabilises. That sequence, repeated tens of thousands of times a year, is the demand engine beneath the emirate's 270,328 transactions in 2025.",
      },
      { type: "h2", text: "What 332,000 Net Arrivals Does to Housing" },
      {
        type: "p",
        text: "Net in-migration at that scale is absorbed first by the rental market, then gradually by sales. Renters become buyers when three conditions align: income stability, financing access and residency confidence. Financing access is quantifiable. Resident loan-to-value limits reach 80 percent for first homes valued below AED 5 million, minimum salary requirements commonly sit around AED 15,000 per month, and typical fixed mortgage rates have printed from about 3.99 percent on two-to-five-year terms. Each net arrival who crosses those thresholds converts rental demand into transaction demand, which is why migration statistics lead sales statistics rather than follow them.",
      },
      {
        type: "facts",
        title: "Population and demand base (official)",
        items: [
          { label: "Dubai population", value: "4.58 million at end-2025, up 7.5 percent for the year" },
          { label: "Net residents added in 2025", value: "About 332,000" },
          { label: "UAE population 2025", value: "12.06 million" },
          { label: "International overnight visitors 2025", value: "19.6 million" },
        ],
      },
      { type: "h2", text: "Visa Frameworks Convert Stayers into Buyers" },
      {
        type: "p",
        text: "Residency design is Dubai's most underrated demand instrument. The property investor Golden Visa grants 10-year renewable residency for property investment of AED 2 million or more, single or combined title deeds, with the Dubai Land Department (DLD) administering the investor track; mortgaged and off-plan cases are subject to prevailing conditions and should be verified with the DLD and the ICP. Alongside it, the Green Visa provides 5-year self-sponsored residency for skilled residents, decoupling a household's right to stay from a single employer. Lengthening the residency horizon changes the household calculus from renting indefinitely to owning early, and it does so across hundreds of thousands of households at a time.",
      },
      {
        type: "table",
        title: "Residency instruments relevant to housing demand",
        head: ["Instrument", "Duration", "Housing relevance"],
        rows: [
          ["Golden Visa, property investor track", "10 years, renewable", "AED 2 million minimum property investment; administered by the DLD"],
          ["Green Visa", "5 years, self-sponsored", "Skilled residents gain tenure independent of a single employer"],
          ["Employment-sponsored residency", "Tied to employment", "Standard path; ownership possible within designated freehold areas"],
        ],
      },
      { type: "h2", text: "From Visitors to Residents: The Funnel" },
      {
        type: "p",
        text: "The 19.6 million international overnight visitors of 2025 are the top of the funnel, a live demonstration of connectivity and urban quality that a fraction of visitors each year convert into residency. Below them sits the resident base doing the structural work: 4.58 million people generating rental demand that repriced through the Real Estate Regulatory Agency (RERA) Smart Rental Index, live since January 2025, with rent-increase brackets running from 0 to 20 percent depending on how far current rents sit below index values. For landlords, migration depth means tenant replacement risk is low; for investors, it means absorption of new handovers has a demand floor that few cities can claim.",
      },
      {
        type: "faq",
        items: [
          {
            q: "How fast is Dubai's population growing?",
            a: "7.5 percent in 2025, reaching 4.58 million residents, about 332,000 net additions in a single year.",
          },
          {
            q: "What property investment qualifies for the Golden Visa?",
            a: "AED 2 million or more in property, single or combined title deeds, through the DLD-administered investor track. Mortgaged and off-plan cases are subject to prevailing conditions, which should be verified with the DLD and ICP.",
          },
          {
            q: "What is the Green Visa?",
            a: "A 5-year self-sponsored residency for skilled residents, independent of a single employer.",
          },
          {
            q: "Why does migration matter more than tourism for housing?",
            a: "Visitors stay nights; residents stay years. The 332,000 net arrivals of 2025 generate durable rental and purchase demand, while the 19.6 million visitors primarily shape the short-stay segment.",
          },
          {
            q: "How are rent increases regulated?",
            a: "Through the RERA Smart Rental Index brackets, which run from 0 to 20 percent based on the gap between the current rent and the index value for the unit.",
          },
        ],
      },
      {
        type: "note",
        text: "Population figures are from the Dubai Digital Authority and official sources. Visa conditions change and should be verified with the DLD and ICP before reliance.",
      },
    ],
  },
  {
    slug: "dubai-2040-urban-master-plan",
    title: "Dubai 2040: The Master Plan Behind the Map",
    description:
      "The Dubai 2040 Urban Master Plan frames growth corridors and green space. What the plan signals for land, infrastructure and community investment to 2040.",
    category: "Market Intelligence",
    keywords: [
      "dubai 2040 urban master plan",
      "dubai growth corridors",
      "dubai master plan property",
      "dubai south corridor",
      "dubai urban planning 2040",
      "dubai green space plan",
    ],
    date: "2026-11-17",
    readMinutes: 3,
    body: [
      {
        type: "p",
        text: "Plans are the least glamorous documents in real estate and the most consequential. The Dubai 2040 Urban Master Plan frames how the emirate intends to grow: which corridors absorb new population, how green space and waterfront access are protected, and where infrastructure investment is sequenced. For investors, the plan is not a promise of prices; it is a map of where delivery, services and livability spending will concentrate over the next decade and a half.",
      },
      {
        type: "p",
        text: "Dubai's planning logic matters more than in most cities because the emirate builds in whole districts rather than incremental plots. Master-developer programmes, transport links and utility capacity move together, and the 2040 plan is the coordination layer over that machinery. Reading it alongside delivery announcements is how analysts distinguish planned growth from speculation: one has published sequencing, the other has only renderings.",
      },
      { type: "h2", text: "Corridors: How Growth Is Shaped" },
      {
        type: "p",
        text: "The plan's corridor logic directs growth along defined axes rather than scattering it. The southern corridor is the clearest case in point: the USD 35 billion expansion of Al Maktoum International, with Dubai International operations relocating over the coming decade and initial operations planned from 2032, anchors a district whose logistics and residential functions are being built simultaneously. Corridor investing is a bet on sequencing, meaning infrastructure arrives first, services follow, then population. The plan's value is that it states the order publicly, so investors can underwrite the sequence rather than guess at it.",
      },
      { type: "h2", text: "Green Space as Infrastructure, Not Decoration" },
      {
        type: "p",
        text: "The plan frames green space targets alongside its growth corridors, and the framing deserves emphasis: parks, waterfront access and shaded public realm function as infrastructure in a climate-adapted city. They influence where families choose to live, which buildings retain tenants, and how communities age across cycles. Without reproducing specific targets, the direction is legible: livability spending follows population corridors, and districts aligned with both tend to hold value better through cycles than districts aligned with neither.",
      },
      {
        type: "facts",
        title: "Planning and infrastructure anchors (official)",
        items: [
          { label: "Dubai 2040 Urban Master Plan", value: "Frames growth corridors and green space targets" },
          { label: "Al Maktoum International", value: "USD 35 billion expansion; initial operations from 2032; second runway targeted 2027" },
          { label: "Metro extension to the airport city", value: "AED 2 billion, two stations over about 3 kilometres, announced November 2026" },
          { label: "Etihad Rail", value: "Freight network connecting the emirates; passenger services planned" },
        ],
      },
      { type: "h2", text: "Private Capital Is Already Aligning" },
      {
        type: "p",
        text: "The clearest confirmation of corridor logic is private behaviour. In June 2026, Emaar announced plans, reported by Reuters, for an approximately USD 55 billion, about AED 200 billion, new urban district in Dubai to house about 150,000 residents, a programme whose scale only makes sense where the plan supports density, access and services. The same developer reported a revenue backlog of AED 164.9 billion at mid-2026, contracted work awaiting delivery. Meanwhile, the resident base that must occupy all of this reached 4.58 million at end-2025, up 7.5 percent, providing the demand floor beneath the planning horizon.",
      },
      {
        type: "p",
        text: "For due diligence, the plan converts into three verifiable checks: whether a district sits on a named growth corridor, whether title and permitted use are confirmed through Dubai Land Department (DLD) channels such as the Dubai REST app, and whether infrastructure milestones such as rail, metro and airport phases sit on announced schedules. Where all three align, planning risk is lowest. Where any one is missing, the discount applied should reflect precisely that gap.",
      },
      {
        type: "faq",
        items: [
          {
            q: "What is the Dubai 2040 Urban Master Plan?",
            a: "The emirate's long-range planning framework, which frames growth corridors and green space targets and coordinates where population, transport and livability investment concentrate to 2040.",
          },
          {
            q: "Does this analysis cite specific plan targets?",
            a: "No. It references the plan's corridor and green space framing without reproducing specific targets, which should be read in the official plan documents.",
          },
          {
            q: "How does the southern corridor connect to the plan?",
            a: "The USD 35 billion Al Maktoum expansion, initial operations from 2032 and the AED 2 billion metro extension concentrate growth along the airport city axis.",
          },
          {
            q: "Why does green space matter to investors?",
            a: "Parks and public realm act as livability infrastructure, influencing family location choice and tenant retention across cycles.",
          },
          {
            q: "What is the practical due-diligence checklist?",
            a: "Corridor alignment, DLD-verified title and permitted use, and infrastructure milestones sitting on published schedules.",
          },
        ],
      },
      {
        type: "note",
        text: "Planning frameworks evolve. Corridor designations, green space targets and programme dates should be verified against current official publications before underwriting.",
      },
    ],
  },
  {
    slug: "mortgage-vs-cash-buyers-dubai-share",
    title: "Cash and Mortgage Buyers: Reading the Transaction Mix",
    description:
      "Mortgage registrations reached about AED 180 billion of Dubai's AED 917 billion 2025 market. What the cash-to-mortgage mix implies for liquidity and depth.",
    category: "Market Intelligence",
    keywords: [
      "dubai cash buyers share",
      "dubai mortgage registrations 2025",
      "dubai transaction mix",
      "cash vs mortgage dubai property",
      "dubai ltv rules",
      "uae mortgage market 2026",
    ],
    date: "2026-09-20",
    readMinutes: 4,
    body: [
      {
        type: "p",
        text: "Dubai's 2025 record, 270,328 transactions worth AED 917 billion per the Dubai Land Department (DLD), contains a quieter statistic with real informational value: mortgage registrations of about AED 180 billion sat alongside 217,889 sales transactions valued at AED 680 billion. The gap between those lines is the cash economy. Reading the mix correctly tells you who is actually setting prices, and how the market would behave if financing conditions changed.",
      },
      {
        type: "p",
        text: "The headline implication is that leverage is a minority force by value. Registered mortgage value of about AED 180 billion against sales of AED 680 billion means a substantial majority of Dubai's transaction value cleared without new debt, a depth of cash participation few global markets match. That mix has consequences. It cushions the market against rate cycles, it means financing statistics understate true demand, and it concentrates price-setting power with liquidity-rich buyers who do not need committee approval to transact.",
      },
      { type: "h2", text: "The Numbers Behind the Mix" },
      {
        type: "table",
        title: "2025 transaction composition (DLD)",
        head: ["Line", "Transactions", "Value"],
        rows: [
          ["All real estate transactions", "270,328", "AED 917 billion, up 20 percent on 2024"],
          ["Sales", "217,889", "AED 680 billion"],
          ["Mortgage registrations", "Count not stated in the headline release", "About AED 180 billion"],
          ["Off-plan share", "About 62.6 percent of transactions, roughly 134,600", "Within the sales line"],
        ],
      },
      {
        type: "p",
        text: "Two structural features keep the mortgage share lower than in mature markets. First, off-plan purchases, about 62.6 percent of 2025 transactions, are typically paid through developer-linked payment plans rather than fully drawn mortgages, moving a large slice of demand outside bank financing. Second, cash participation spans resident end-users, international buyers and investor capital; non-resident loan-to-value ceilings of roughly 50 to 65 percent make debt a partial rather than dominant tool for that cohort.",
      },
      { type: "h2", text: "Where Leverage Does Concentrate" },
      {
        type: "p",
        text: "The mortgage channel concentrates where policy puts it. Residents buying first homes valued below AED 5 million can access up to 80 percent loan-to-value, with lower ceilings above that threshold and on subsequent properties, and minimum salary requirements commonly around AED 15,000 per month. Typical fixed rates have printed from about 3.99 percent on two-to-five-year terms, while variable products price at three-month EIBOR, about 3.70 percent, plus a margin near 1 percent, giving all-in examples near 4.69 percent. Those parameters describe exactly the price bands where leveraged demand lives, and where any tightening of financing conditions would bite first.",
      },
      {
        type: "facts",
        title: "Financing parameters (bank published rates, late 2025 to 2026)",
        items: [
          { label: "Typical fixed rates", value: "From about 3.99 percent on two-to-five-year terms" },
          { label: "Variable pricing", value: "Three-month EIBOR about 3.70 percent plus a margin near 1 percent" },
          { label: "Resident loan-to-value", value: "Up to 80 percent for first homes below AED 5 million" },
          { label: "Non-resident loan-to-value", value: "Roughly 50 to 65 percent" },
          { label: "Mortgage registration fee", value: "0.25 percent of the loan amount plus AED 290" },
        ],
      },
      { type: "h2", text: "Rate Transmission Through the Peg" },
      {
        type: "p",
        text: "Dubai imports its interest-rate cycle through the currency. The dirham has been pegged to the US dollar at 3.6725 since 1997, so bank borrowing costs track US policy, and mortgage pricing moves with it through the EIBOR-linked examples above. In a cash-dominant market that transmission is muted at the point of prices: cash buyers are rate-insensitive, so tightening slows the leveraged margin of demand rather than the market's core. The 2026 momentum, with first-quarter transactions up 31 percent year-on-year to AED 252 billion, occurred while the mix remained cash-heavy, and that combination is precisely what to monitor.",
      },
      {
        type: "p",
        text: "For market participants, the mix is a liquidity gauge. Heavy cash participation shortens closing timelines, reduces fall-through rates and supports depth in secondary transactions. A rising mortgage share would signal broader retail participation and greater rate sensitivity, changing how quickly prices respond to financing conditions. Tracking DLD mortgage registrations each quarter against sales value is therefore one of the cleanest single-series reads on market structure available.",
      },
      {
        type: "faq",
        items: [
          {
            q: "What share of Dubai's 2025 transaction value was mortgaged?",
            a: "Mortgage registrations totalled about AED 180 billion against sales of AED 680 billion, a clear minority of transaction value, which implies cash dominance in price-setting.",
          },
          {
            q: "Why is off-plan demand less mortgage-dependent?",
            a: "Off-plan purchases, about 62.6 percent of 2025 transactions, are typically structured through developer payment plans rather than fully drawn bank financing.",
          },
          {
            q: "What loan-to-value do residents get?",
            a: "Up to 80 percent for first homes valued below AED 5 million, with lower ceilings above that threshold and on subsequent properties; non-residents face roughly 50 to 65 percent.",
          },
          {
            q: "How does the AED peg affect mortgages?",
            a: "With the dirham fixed at 3.6725 to the US dollar since 1997, borrowing costs track US rate policy, transmitted into mortgage pricing through EIBOR-linked products.",
          },
          {
            q: "What does the mix signal about liquidity?",
            a: "A cash-heavy mix shortens timelines and deepens secondary activity; a rising mortgage share signals wider retail participation and higher rate sensitivity.",
          },
        ],
      },
      {
        type: "note",
        text: "Composition figures are from the Dubai Land Department 2025 annual data review. Lending parameters reflect bank published sheets from late 2025 to 2026 and vary by bank and borrower profile.",
      },
    ],
  },
];
