import { type RawArticle } from "./types";

/* RERA & Regulation cluster — Task B. */
export const ARTICLES_B: RawArticle[] = [
  {
    slug: "what-is-rera-dubai-guide",
    title: "What Is RERA? The Regulator Behind Dubai's Property Market",
    description:
      "How the Real Estate Regulatory Agency operates under the Dubai Land Department, the instruments it administers, and why its framework matters to capital.",
    category: "RERA & Regulation",
    keywords: [
      "what is rera dubai",
      "rera dubai real estate",
      "dubai real estate regulator",
      "rera role in dubai property",
      "dld and rera difference",
      "dubai property market regulation",
      "real estate regulatory agency dubai",
    ],
    date: "2026-06-24",
    readMinutes: 4,
    body: [
      {
        type: "p",
        text: "Dubai recorded 270,328 real estate transactions worth AED 917 billion in 2025, the strongest year on record and a 20 percent rise on 2024. A market of that scale attracts institutional capital only when its rules are legible: when ownership is registered, when contracts are enforceable, and when the party regulating conduct is identifiable. In Dubai that party is the Real Estate Regulatory Agency (RERA), the regulatory arm established under the Dubai Land Department (DLD) to govern how property is developed, brokered, leased and advertised across the emirate.",
      },
      {
        type: "p",
        text: "RERA's remit is deliberately broad. It sits beneath DLD, which retains custody of the register of title and the transaction data that flow from it, while RERA writes and enforces the conduct rules that apply day to day: who may broker, what a listing must display, how rents may be raised, and what a developer must do before selling a single unit off-plan. For a family office or institution allocating to Dubai, understanding this division of labour is the first step in any verification sequence.",
      },
      { type: "h2", text: "The Mandate Under the Dubai Land Department" },
      {
        type: "p",
        text: "The relationship is structural, not nominal. DLD is the principal real estate authority in Dubai and the custodian of the emirate's property register, while RERA operates as its regulatory arm. The agency that polices the market and the agency that records it sit inside one institutional structure, and that proximity is what makes the market auditable: a title deed, an Ejari contract and a broker permit all trace back to a single registry, and enforcement can act on registration data without jurisdictional friction.",
      },
      { type: "h2", text: "The Instruments RERA Administers" },
      {
        type: "list",
        items: [
          "The Smart Rental Index, live since January 2025, which calculates permissible rent increases from 0 to 20 percent on building-level classification.",
          "Ejari, the mandatory registration system for every tenancy contract in Dubai, without which utility connections cannot be activated.",
          "Escrow supervision under Law No. 8 of 2007, which requires developers to hold off-plan buyer monies in project-specific accounts with RERA-approved escrow agents.",
          "Trakheesi, the permit system through which every advertisement and real estate activity must be authorised, with permit numbers displayed on listings.",
          "Broker licensing, from Dubai Real Estate Institute (DREI) training through the RERA examination to the broker card, which the agency can suspend for violations.",
          "The interface with the Rental Disputes Centre (RDC), the judicial authority that adjudicates tenancy matters.",
        ],
      },
      { type: "h2", text: "Why Regulation Matters to Institutional Capital" },
      {
        type: "p",
        text: "Institutional allocators price legal certainty before they price yield. The questions asked in any market are consistent: can a registered title transfer on schedule, can a lease be enforced, can a developer's obligations be traced to an auditable account. Dubai's framework answers each through a named instrument rather than through custom, and RERA administers most of them. The 4 percent transfer fee, the escrow regime and the rental index are not marketing points; they are the machinery that converts a transaction from a private arrangement into a state-recognised position.",
      },
      {
        type: "facts",
        title: "The regulatory stack at a glance",
        items: [
          { label: "Regulator", value: "RERA, the regulatory arm of the DLD" },
          { label: "Escrow law", value: "Law No. 8 of 2007, project-specific accounts with approved escrow agents" },
          { label: "Rental framework", value: "Smart Rental Index, live January 2025, brackets from 0 to 20 percent" },
          { label: "Tenancy registration", value: "Ejari, mandatory for every contract" },
          { label: "Advertising control", value: "Trakheesi permits displayed on listings" },
          { label: "Tenancy judiciary", value: "Rental Disputes Centre (RDC)" },
        ],
      },
      { type: "h2", text: "Dubai Within the Wider Emirates" },
      {
        type: "p",
        text: "Dubai's framework does not extend across the federation. Each emirate operates its own real estate authorities, and ownership rights differ: Abu Dhabi opened freehold ownership to foreigners in designated investment zones, while Sharjah grants long-term usufruct in defined areas. Inside the Dubai International Financial Centre (DIFC), a separate English-law legal system applies and freeholds register with the DIFC Registrar of Real Property rather than with DLD. Institutions operating across emirates therefore run distinct verification sequences per jurisdiction, and RERA's instruments bind only where its jurisdiction reaches.",
      },
      {
        type: "faq",
        items: [
          {
            q: "Is RERA the same as the Dubai Land Department?",
            a: "No. RERA is the regulatory agency established under the Dubai Land Department. DLD holds the register of title and the transaction data; RERA writes and enforces the conduct rules that bind developers, brokers, landlords and tenants. The two are institutionally linked but perform distinct functions.",
          },
          {
            q: "Does RERA regulate property inside the DIFC?",
            a: "No. The Dubai International Financial Centre operates its own English-law legal system and courts, and freeholds inside the centre register with the DIFC Registrar of Real Property. RERA's framework applies to the wider Dubai market outside the centre.",
          },
          {
            q: "What law underpins RERA's escrow authority?",
            a: "Law No. 8 of 2007 requires every developer selling off-plan in Dubai to open a project-specific escrow account with a RERA-approved escrow agent, with monies released against construction progress certification and sales permitted only after project registration.",
          },
          {
            q: "How does RERA affect a rent renewal?",
            a: "Renewal increases run through the Smart Rental Index, which permits increases from 0 to 20 percent depending on the gap between the current rent and the index value for the unit. The Dubai REST app publishes the official calculator.",
          },
          {
            q: "Can RERA suspend a broker?",
            a: "Yes. Broker cards, formally the real estate activity practice card, can be suspended by RERA for violations. Checking card validity and the Trakheesi permit number on any listing is a standard pre-transaction step.",
          },
        ],
      },
      {
        type: "note",
        text: "Figures cited are drawn from Dubai Land Department publications. Institutional readers can model jurisdiction-specific verification sequences before capital commits.",
      },
    ],
  },
  {
    slug: "smart-rental-index-dubai-2025-2026",
    title: "The Smart Rental Index: How Dubai Calculates Rent Caps Now",
    description:
      "Live since January 2025, the Smart Rental Index bases renewals on building classification. How Dubai's rent caps are calculated and read through Dubai REST.",
    category: "RERA & Regulation",
    keywords: [
      "smart rental index dubai",
      "dubai rental index 2026",
      "rent increase calculator dubai",
      "dubai rest rental calculator",
      "rera rent cap calculator",
      "building classification rental index",
      "dubai rent renewal rules",
    ],
    date: "2026-07-07",
    readMinutes: 3,
    body: [
      {
        type: "p",
        text: "Since January 2025, every rent renewal conversation in Dubai has run through a single instrument: the Smart Rental Index. Introduced within the framework of the Dubai Land Department (DLD) and administered by the Real Estate Regulatory Agency (RERA), it replaced the former rental index calculator and changed how the permissible increase for any unit is determined.",
      },
      {
        type: "p",
        text: "The practical consequence is that rent caps are no longer a function of district averages alone. Two units on the same street can now carry different reference values if their buildings classify differently, and the gap between a tenant's current rent and the index value for the unit determines whether an increase applies at all.",
      },
      { type: "h2", text: "From Area Averages to Building Classification" },
      {
        type: "p",
        text: "The prior calculator read broadly, using area-level averages that treated a maintained tower and a tired one on the same plot as equivalents. The Smart Rental Index is driven by building classification rather than only area averages, so the condition, services and overall grade of a building feed the reference value against which renewals are measured. The index is also updated far more frequently than its predecessor, which means the reference moves with the market rather than trailing it by long intervals.",
      },
      { type: "h2", text: "How the 0 to 20 Percent Brackets Work" },
      {
        type: "p",
        text: "The increase brackets run from 0 to 20 percent depending on how far the current rent sits below the index value for the unit. A rent at or near its index value triggers no increase; as the gap widens, the permitted percentage steps upward through the brackets until it reaches the 20 percent ceiling. Neither endpoint is negotiable at the building level: a landlord above the applicable bracket cannot lawfully impose the excess at renewal, and a landlord below it retains the bracket's headroom.",
      },
      {
        type: "table",
        title: "Reading the bracket logic",
        head: ["Position of current rent", "Permitted renewal increase"],
        rows: [
          ["At or near the index value for the unit", "0 percent, no increase applies"],
          ["Moderately below the index value", "A partial increase within the bracket range"],
          ["Substantially below the index value", "Up to the 20 percent ceiling"],
        ],
      },
      { type: "h2", text: "The Dubai REST Calculator" },
      {
        type: "p",
        text: "The official calculator runs inside the Dubai REST app, the Dubai Land Department's channel for title verification, Ejari services, the rental index calculator and the Service Charge Index. A tenant or landlord enters the unit's details and reads the applicable bracket before renewal is negotiated. Because the calculation is tied to a registered Ejari contract, keeping the contract current is a precondition for a clean renewal: the registered rent is the figure the framework measures.",
      },
      {
        type: "facts",
        title: "Smart Rental Index at a glance",
        items: [
          { label: "Live since", value: "January 2025, replacing the former rental index calculator" },
          { label: "Reference basis", value: "Building classification, not only area averages" },
          { label: "Update frequency", value: "Far more frequent than the previous index" },
          { label: "Increase range", value: "0 to 20 percent depending on the gap to the index value" },
          { label: "Official calculator", value: "The Dubai REST app" },
        ],
      },
      { type: "h2", text: "What It Means for Underwriting" },
      {
        type: "p",
        text: "For institutional holders of residential portfolios, the index compresses estimation error. Renewal income is no longer a negotiation unconstrained by reference: the bracket mechanics cap the upside on under-rented units and protect occupancy where rents sit near the index. Lease models built on area-level assumptions should be re-based on building classification, and renewal calendars should assume the reference updates frequently rather than annually at fixed intervals.",
      },
      {
        type: "faq",
        items: [
          {
            q: "When did the Smart Rental Index take effect?",
            a: "The index has been live since January 2025. It replaced the former rental index calculator and is updated far more frequently than the tool it replaced.",
          },
          {
            q: "Why did a neighbouring unit receive a different increase?",
            a: "The index is driven by building classification rather than only area averages. Units in differently classified buildings can carry different index values, so the applicable bracket can differ unit by unit.",
          },
          {
            q: "Where is the official rent calculator?",
            a: "Inside the Dubai REST app, the Dubai Land Department's official channel. The same app hosts title verification, Ejari services and the Service Charge Index.",
          },
          {
            q: "Can a landlord increase rent beyond 20 percent?",
            a: "No. The brackets run from 0 to 20 percent depending on how far the current rent sits below the index value for the unit. An increase above the applicable bracket is contestable before the Rental Disputes Centre.",
          },
          {
            q: "Does the index apply to commercial leases?",
            a: "The framework is documented primarily for residential tenancies. Commercial renewals should be tested against prevailing contractual terms first, with index applicability for specific asset classes treated as verification in progress.",
          },
        ],
      },
      {
        type: "note",
        text: "Bracket thresholds are read qualitatively here by design. Read the precise gap-to-percentage mapping per unit inside the Dubai REST calculator before any renewal decision.",
      },
    ],
  },
  {
    slug: "rent-increase-caps-dubai-explained",
    title: "Dubai Rent Increase Caps: The 0 to 20 Percent Brackets Explained",
    description:
      "Dubai permits rent increases from 0 to 20 percent, set by the Smart Rental Index. The bracket mechanics, landlord and tenant obligations, and the Ejari link.",
    category: "RERA & Regulation",
    keywords: [
      "dubai rent increase cap",
      "rera rent increase rules",
      "rent cap brackets dubai",
      "20 percent rent increase dubai",
      "dubai rent renewal law",
      "ejari rent cap link",
      "smart rental index brackets",
    ],
    date: "2026-07-23",
    readMinutes: 3,
    body: [
      {
        type: "p",
        text: "Dubai's rent increase caps are mechanical, not discretionary. Under the Smart Rental Index, live since January 2025, a landlord may raise rent at renewal only within a bracket that runs from 0 to 20 percent, and the bracket that applies is determined by how far the current rent sits below the index value for the unit. The framework is administered by the Real Estate Regulatory Agency (RERA) under the Dubai Land Department (DLD).",
      },
      {
        type: "p",
        text: "The design removes the two failure modes of unregulated renewal markets: arbitrary increases priced to a tenant's lack of alternatives, and under-recovery for owners who priced far below the market. Both sides now calculate from the same reference, and both know the ceiling before the negotiation begins.",
      },
      { type: "h2", text: "The Bracket Mechanics" },
      {
        type: "p",
        text: "The index assigns each unit a reference value built from building classification rather than area averages alone. Where the current rent sits at or near that value, no increase applies. As the gap widens, the permitted increase steps through intermediate brackets toward the 20 percent ceiling. The mapping is published and calculable, which converts renewal risk from a matter of landlord temperament into a matter of arithmetic.",
      },
      {
        type: "table",
        title: "Bracket logic in summary",
        head: ["Rent position versus index value", "Permitted increase at renewal"],
        rows: [
          ["At or near the index value", "0 percent"],
          ["Below the index value by a moderate margin", "A partial percentage within the bracket range"],
          ["Well below the index value", "Up to 20 percent"],
        ],
      },
      { type: "h2", text: "Landlord Obligations" },
      {
        type: "list",
        items: [
          "Calculate any proposed increase against the index value for the unit using the Dubai REST calculator, not against asking rents observed in the district.",
          "Confine the renewal increase to the applicable bracket; an increase beyond it is contestable before the Rental Disputes Centre.",
          "Serve renewal terms within the notice framework set by regulation, preserving the tenant's window to respond.",
          "Maintain the property to the standard its classification presumes, since the index value is built partly on building condition and services.",
        ],
      },
      { type: "h2", text: "Tenant Obligations and the Ejari Link" },
      {
        type: "p",
        text: "The tenant's side of the equation is simpler: pay the agreed rent on the dates contracted, accept increases that fall within the applicable bracket, and keep the tenancy registered. Ejari registration is mandatory for every tenancy contract in Dubai, and the registered contract is the reference document on which utilities activation, dispute filings and renewal calculations all rest. A tenant whose contract is unregistered has no clean basis for invoking the bracket protections, because the figure the index measures is the registered rent.",
      },
      {
        type: "p",
        text: "Tenants should also model the recurring costs attached to a registered lease. Residential rent is exempt from value added tax, but a municipality housing fee of 5 percent of annual rent is applied to the DEWA bill, and service charges remain an owner-side cost that shapes the building services a tenant experiences.",
      },
      {
        type: "facts",
        title: "Renewal framework in numbers",
        items: [
          { label: "Increase range", value: "0 to 20 percent, set by the Smart Rental Index" },
          { label: "Reference rent", value: "The rent on the registered Ejari contract" },
          { label: "Official calculator", value: "The Dubai REST app" },
          { label: "Housing fee", value: "5 percent of annual rent, applied to the DEWA bill" },
          { label: "Dispute forum", value: "The Rental Disputes Centre (RDC)" },
        ],
      },
      {
        type: "faq",
        items: [
          {
            q: "What is the maximum rent increase in Dubai?",
            a: "Twenty percent at renewal, and that ceiling applies only where the current rent sits far enough below the index value for the unit. Smaller gaps trigger smaller brackets, and a rent at or near the index value triggers no increase.",
          },
          {
            q: "How do I check which bracket applies to me?",
            a: "Enter the unit details into the Dubai REST calculator, the official channel published by the Dubai Land Department. The result states the applicable bracket against the registered rent.",
          },
          {
            q: "Does the cap apply automatically at every renewal?",
            a: "No. The cap bounds what a landlord may impose. A landlord may renew at the same rent, within the bracket, or on terms the tenant freely accepts, subject to the notice framework.",
          },
          {
            q: "What if my landlord demands more than the bracket allows?",
            a: "An increase beyond the applicable bracket is contestable before the Rental Disputes Centre, the judicial authority for tenancy matters in Dubai. A registered Ejari contract is the primary evidence in that process.",
          },
          {
            q: "Does Ejari registration affect renewals?",
            a: "Yes. The registered rent is the figure the index measures, so renewal terms should be registered to keep the calculation, the utilities activation and the dispute standing intact.",
          },
        ],
      },
      {
        type: "note",
        text: "The bracket mapping is presented qualitatively here. Read the precise percentage steps per unit inside the Dubai REST calculator before serving or accepting renewal terms.",
      },
    ],
  },
  {
    slug: "dubai-escrow-law-8-of-2007",
    title: "Escrow Protection: Law No. 8 of 2007 and Off-Plan Safety",
    description:
      "Law No. 8 of 2007 requires every Dubai off-plan developer to hold buyer monies in a project escrow account. What the framework secures and how release works.",
    category: "RERA & Regulation",
    keywords: [
      "dubai escrow law",
      "law 8 of 2007 dubai",
      "off plan escrow account dubai",
      "rera approved escrow agent",
      "off plan buyer protection dubai",
      "oqood registration dubai",
      "dubai off plan safety",
    ],
    date: "2026-05-06",
    readMinutes: 3,
    body: [
      {
        type: "p",
        text: "Off-plan sales accounted for about 62.6 percent of Dubai's 2025 transactions, roughly 134,600 deals, so the question of what protects a buyer who pays today for a unit delivered years from now is not marginal. It is the majority case. The answer is Law No. 8 of 2007, the escrow statute administered by the Real Estate Regulatory Agency (RERA) under the Dubai Land Department (DLD).",
      },
      {
        type: "p",
        text: "The law's logic is to separate the developer's promise from the developer's access to capital. Buyer monies do not flow into operating accounts. They sit in a project-specific escrow account held with a RERA-approved escrow agent, and they move toward the developer only against certified construction progress.",
      },
      { type: "h2", text: "What Law No. 8 of 2007 Requires" },
      {
        type: "list",
        items: [
          "Every developer selling off-plan in Dubai must open a project-specific escrow account with a RERA-approved escrow agent.",
          "Monies paid by buyers are held in that account and released against construction progress certification, in tranches tied to verified stages of completion.",
          "Every off-plan project must be registered with the Dubai Land Department before sales may begin.",
          "Sales from an unregistered project sit outside the protection structure, which is why registration status is a first-order due diligence check.",
        ],
      },
      { type: "h2", text: "Construction-Linked Release" },
      {
        type: "p",
        text: "The release mechanism is the load-bearing element. Because monies exit the escrow account against certified progress rather than on request, a stalled project freezes the developer's access to buyer capital rather than continuing to draw it. Buyers underwrite construction milestones, not developer solvency, and the certification trail gives the regulator and the courts a documented sequence if a project fails. No structure eliminates completion risk, but the escrow design removes the diversion risk that unregulated pre-sales markets carry.",
      },
      { type: "h2", text: "Registration Before Sales, and Oqood" },
      {
        type: "p",
        text: "Registration precedes marketing. A project must be registered with DLD before units are offered, which means the project a buyer is shown should be traceable in official records before any payment is discussed. After purchase, the buyer's position is documented through Oqood, the off-plan register: initial registration carries a fee of 4 percent of the price plus AED 1,050 in administration, sometimes covered by the developer. The Oqood certificate is the recorded chain between the sale and purchase agreement and the title that eventually issues.",
      },
      {
        type: "facts",
        title: "Escrow framework in brief",
        items: [
          { label: "Statute", value: "Law No. 8 of 2007" },
          { label: "Account structure", value: "Project-specific escrow with a RERA-approved escrow agent" },
          { label: "Release basis", value: "Construction progress certification" },
          { label: "Precondition", value: "Project registration with DLD before sales" },
          { label: "Interim registration", value: "Oqood, 4 percent of price plus AED 1,050 administration" },
        ],
      },
      { type: "h2", text: "The Market Context" },
      {
        type: "p",
        text: "The scale explains the stakes. Off-plan activity reached roughly 134,600 transactions in 2025, with a median price of AED 2,034 per square foot, up 7.6 percent year-on-year, and apartments made up about 83.3 percent of the off-plan market. The first quarter of 2025 alone recorded 24,920 off-plan transactions worth AED 53.8 billion. A framework governing this volume is not a niche consumer measure; it is core market infrastructure, and its credibility is a reason institutional capital participates in Dubai's development pipeline at all.",
      },
      {
        type: "faq",
        items: [
          {
            q: "What does Law No. 8 of 2007 protect?",
            a: "It requires developers selling off-plan in Dubai to hold buyer monies in project-specific escrow accounts with RERA-approved escrow agents, released only against construction progress certification, and it conditions sales on prior project registration with the Dubai Land Department.",
          },
          {
            q: "Can a developer take a deposit into its own account?",
            a: "Under the escrow framework, buyer payments for a registered off-plan project belong in the project escrow account. Payments routed outside that structure are a red flag and should stop a transaction until clarified.",
          },
          {
            q: "What happens to escrowed monies if construction stalls?",
            a: "Release is linked to certified progress, so a stalled project stops drawing buyer monies. The account, the certification trail and the project registration give the regulator and the courts a documented basis for any subsequent process.",
          },
          {
            q: "Is escrow the same as project registration?",
            a: "No. Registration is the precondition that makes a project saleable under the framework; escrow is the account structure that holds buyer monies once sales proceed. Both sit under RERA supervision.",
          },
          {
            q: "Who pays the Oqood registration fee?",
            a: "The 4 percent initial registration plus AED 1,050 administration attaches to the off-plan purchase, and in some transactions the developer covers it. Confirm the allocation in the sale and purchase agreement before signing.",
          },
        ],
      },
      {
        type: "note",
        text: "Escrow status, project registration and release schedules are verifiable per project. Confirm each against official records before committing capital to any off-plan position.",
      },
    ],
  },
  {
    slug: "trakheesi-permit-guide",
    title: "Trakheesi Permits: Why Every Dubai Listing Carries a Permit",
    description:
      "Every property listing in Dubai must carry a valid Trakheesi permit issued through the Dubai Land Department. How advertising compliance works in practice.",
    category: "RERA & Regulation",
    keywords: [
      "trakheesi permit dubai",
      "dld advertising permit",
      "trakheesi listing permit number",
      "dubai property advertising rules",
      "permit number on dubai listings",
      "dubai real estate marketing compliance",
    ],
    date: "2026-06-07",
    readMinutes: 3,
    body: [
      {
        type: "p",
        text: "Every legitimate property advertisement in Dubai carries a permit number, and the number is not decoration. It is the Trakheesi authorisation issued through the Dubai Land Department (DLD), the system through which the Real Estate Regulatory Agency (RERA) controls who may advertise what, and it ties each listing to a licensed brokerage with a licensed agent behind it.",
      },
      {
        type: "p",
        text: "The market the system polices is large. Dubai recorded 270,328 transactions worth AED 917 billion in 2025, and each transaction is preceded by advertising that shapes pricing expectations across the market. Permitting that advertising is how the regulator keeps the listing layer honest.",
      },
      { type: "h2", text: "What Trakheesi Is" },
      {
        type: "p",
        text: "Trakheesi is the DLD permit system for advertising and real estate activity. A permit attaches to a specific advertisement by a specific brokerage for a specific property, which is why the permit number appears on the listing itself. The same architecture covers activity permits for brokerages operating within a building or development, where on-site marketing requires its own authorisation. The permit is the link between the open surface of the internet and the licensed layer beneath it.",
      },
      { type: "h2", text: "How the Permit Number Works on a Listing" },
      {
        type: "list",
        items: [
          "A compliant listing displays a valid Trakheesi permit number alongside the property details and the brokerage identity.",
          "The permit number allows any reader to trace the advertisement back to a licensed company and a licensed agent.",
          "Listings without a permit number, or with a number that does not resolve, sit outside the compliance perimeter.",
          "Where a unit is marketed on-site within a development, the activity itself carries a Trakheesi authorisation.",
        ],
      },
      { type: "h2", text: "Who Issues Permits and How They Are Checked" },
      {
        type: "p",
        text: "Permits issue through DLD channels to licensed brokerages. The chain beneath a permit is worth understanding, because it is what makes the number meaningful: an agent completes Dubai Real Estate Institute (DREI) training, passes the RERA examination, and operates under a company licence with Trakheesi authorisation before a broker card is issued. RERA can suspend broker cards for violations, which gives the permit system teeth: an agent who advertises outside the rules risks the card that lets them practise at all.",
      },
      {
        type: "facts",
        title: "Permit system in brief",
        items: [
          { label: "System", value: "Trakheesi, the DLD permit system for advertising and real estate activity" },
          { label: "Requirement", value: "Listings must carry a valid permit number" },
          { label: "Issuer", value: "Dubai Land Department channels, to licensed brokerages" },
          { label: "Enforcement", value: "Broker cards can be suspended by RERA for violations" },
          { label: "Verification", value: "A permit number resolves to a licensed company and agent" },
        ],
      },
      { type: "h2", text: "Why It Matters Before You Enquire" },
      {
        type: "p",
        text: "For buyers and tenants, the permit number is the cheapest due diligence available. It costs nothing to read, and it filters out unlicensed intermediaries before any personal data is shared. For institutions screening broker counterparties, permit discipline is a usable signal of operational hygiene, alongside card validity and office licensing. A market where every listing traces to a licence is harder to manipulate with phantom inventory, which is precisely the point.",
      },
      {
        type: "faq",
        items: [
          {
            q: "What is a Trakheesi permit?",
            a: "It is the permit issued through the Dubai Land Department for advertising and real estate activity. Property listings in Dubai must carry a valid permit number that ties the advertisement to a licensed brokerage and agent.",
          },
          {
            q: "Where do I find the permit number?",
            a: "On the listing itself. Compliant advertisements display the permit number alongside the property details and the brokerage identity, so it can be traced before any enquiry is made.",
          },
          {
            q: "Can a broker advertise without a permit?",
            a: "No. Advertising is a permitted activity under the Trakheesi system, and listings without a valid permit number sit outside the compliance perimeter. Enforcement can reach the broker card itself, which RERA can suspend for violations.",
          },
          {
            q: "Does an activity permit differ from an advertising permit?",
            a: "Yes. Advertising permits attach to specific listings, while activity permits authorise a brokerage to operate within a particular building or development, including on-site marketing. Both run through the same Trakheesi architecture.",
          },
          {
            q: "Who trains and examines Dubai brokers?",
            a: "Agents complete Dubai Real Estate Institute training and pass the RERA examination before operating under a company licence with the required permits and a broker card.",
          },
        ],
      },
      {
        type: "note",
        text: "Permit validity is verifiable per listing. Confirm the permit number resolves before sharing documents or paying any reservation amount against an advertised property.",
      },
    ],
  },
  {
    slug: "rera-broker-card-requirements",
    title: "The RERA Broker Card: Who May Legally Broker Dubai Property",
    description:
      "Who may legally broker Dubai property: DREI training, the regulator's examination, a licence and Trakheesi permit, then the broker card. Each stage explained.",
    category: "RERA & Regulation",
    keywords: [
      "rera broker card dubai",
      "dubai real estate broker license",
      "drei training dubai",
      "rera exam requirements",
      "broker card suspension dubai",
      "dubai broker licensing path",
      "evaluator card dubai valuation",
    ],
    date: "2026-04-26",
    readMinutes: 3,
    body: [
      {
        type: "p",
        text: "Brokerage in Dubai is a licensed activity with a defined path into it. No one lawfully intermediates a property transaction in the emirate without completing Dubai Real Estate Institute (DREI) training, passing the qualifying examination, operating under a licensed company with Trakheesi permits, and holding the broker card. The framework is administered by the Real Estate Regulatory Agency (RERA) under the Dubai Land Department (DLD), and the sequence is fixed: training, examination, company link, card.",
      },
      {
        type: "p",
        text: "The path matters to counterparties as much as to agents. Every check an institution runs on a broker, from card validity to the permit numbers displayed on listings, resolves back to the stages below, and each stage gates the next.",
      },
      { type: "h2", text: "The Licensing Path, Step by Step" },
      {
        type: "list",
        items: [
          "Training: complete the Dubai Real Estate Institute (DREI) programme, the mandatory entry course for the profession.",
          "Examination: pass the RERA test that qualifies the candidate to practise brokerage.",
          "Company link: operate under a real estate company licence, with the Trakheesi permits that authorise the specific activity.",
          "The card: receive the broker card, formally the real estate activity practice card, which identifies the licensed individual.",
        ],
      },
      { type: "h2", text: "What the Broker Card Is" },
      {
        type: "p",
        text: "The card is the personal licence. It binds an identifiable individual to a licensed brokerage, and it is the document a counterparty verifies before any money or documentation moves. Cards can be suspended by RERA for violations, which is the enforcement mechanism behind the listing rules: an agent who markets without permits or misrepresents inventory risks losing the ability to practise entirely. Verification is straightforward, and it should precede engagement rather than follow it.",
      },
      { type: "h2", text: "Specialist Cards: Valuation" },
      {
        type: "p",
        text: "The profession extends beyond brokerage. Valuers follow a separate track toward the evaluator card, and the barrier is experience: about two years of approved experience is required for the evaluator card, reflecting the weight valuation reports carry in financing and reporting. Institutions commissioning valuations should confirm the valuer's card status for the same reason they confirm a broker's, since the card is what makes a report usable in official processes.",
      },
      {
        type: "facts",
        title: "The path in brief",
        items: [
          { label: "Entry training", value: "The Dubai Real Estate Institute (DREI) programme" },
          { label: "Examination", value: "The RERA test for professional qualification" },
          { label: "Activity authorisation", value: "Company licence plus Trakheesi permits" },
          { label: "Personal licence", value: "The broker card, the real estate activity practice card" },
          { label: "Valuers", value: "About two years of approved experience for the evaluator card" },
          { label: "Enforcement", value: "RERA can suspend broker cards for violations" },
        ],
      },
      { type: "h2", text: "The Compliance Overlay: Trakheesi" },
      {
        type: "p",
        text: "Licensing and advertising are separate controls, and both must hold at once. A licensed agent may market only inventory that carries valid Trakheesi permits, so card validity and permit discipline are checked together. A listing that shows neither a permit number nor an identifiable cardholder is the clearest signal available that the counterparty sits outside the system, and the cheapest filter to apply before any engagement deepens.",
      },
      {
        type: "faq",
        items: [
          {
            q: "What is the RERA broker card?",
            a: "It is the real estate activity practice card, the personal licence that identifies an agent authorised to broker property in Dubai. It follows DREI training, the RERA examination and a link to a licensed company with Trakheesi permits.",
          },
          {
            q: "Can RERA suspend a broker card?",
            a: "Yes. Broker cards can be suspended by RERA for violations, which is the primary enforcement mechanism over individual conduct in the brokerage profession.",
          },
          {
            q: "What does a valuer need?",
            a: "The evaluator card requires about two years of approved experience, alongside the training and examination requirements of the profession. Card status should be confirmed before a valuation report is commissioned.",
          },
          {
            q: "How do I verify a broker before transacting?",
            a: "Confirm the broker card, the company licence and the Trakheesi permit number displayed on any listing. Each resolves to a licensed party, and all three can be checked before documents or money move.",
          },
          {
            q: "Is the broker card the same as a company licence?",
            a: "No. The company licence authorises the firm, the broker card authorises the individual, and Trakheesi permits authorise specific advertising and activity. A lawful transaction runs on all three.",
          },
        ],
      },
      {
        type: "note",
        text: "Card and permit verification takes minutes and precedes every sound engagement. Treat their absence as a stop condition, not a negotiable detail.",
      },
    ],
  },
  {
    slug: "ejari-registration-dubai-guide",
    title: "Ejari: The Registration That Makes a Dubai Tenancy Valid",
    description:
      "Ejari registration is mandatory for every tenancy contract in Dubai and unlocks DEWA connections. Fees, channels, renewal practice and what validity requires.",
    category: "RERA & Regulation",
    keywords: [
      "ejari registration dubai",
      "ejari certificate fees",
      "ejari dubai rest app",
      "ejari dewa activation",
      "tenancy contract registration dubai",
      "ejari renewal dubai",
      "how much is ejari",
    ],
    date: "2026-06-01",
    readMinutes: 4,
    body: [
      {
        type: "p",
        text: "An unregistered tenancy contract in Dubai is, for most practical purposes, an incomplete one. Ejari is the registration system that makes a tenancy valid in the eyes of the state: registration is mandatory for every tenancy contract in the emirate, it is administered within the framework of the Real Estate Regulatory Agency (RERA) under the Dubai Land Department (DLD), and it is the document on which utilities, disputes and renewals all rest.",
      },
      {
        type: "p",
        text: "The system's function is plain: it creates one official record of who occupies a unit, at what rent, on what terms. Everything downstream, from a DEWA connection to a filing at the Rental Disputes Centre, traces back to it.",
      },
      { type: "h2", text: "What Registration Does" },
      {
        type: "p",
        text: "Ejari registration is mandatory for every tenancy contract in Dubai, and the dependency is concrete: utilities (DEWA) account activation depends on a registered Ejari. Without the certificate, a tenant cannot move in properly, an owner cannot demonstrate lawful occupancy, and a dispute cannot be framed on clean evidence. The certificate also anchors the rent figure that the Smart Rental Index measures, so renewal calculations run off the registered rent rather than an informal side agreement.",
      },
      { type: "h2", text: "Fees and Channels" },
      {
        type: "table",
        title: "Ejari registration costs by channel",
        head: ["Channel", "Typical cost"],
        rows: [
          ["Standard components", "AED 100 registration plus AED 10 knowledge fee plus AED 10 innovation fee, plus service partner fees"],
          ["Dubai REST app", "About AED 155 excluding VAT"],
          ["Registration trustee offices", "About AED 219.75 including VAT"],
        ],
      },
      {
        type: "p",
        text: "The components are fixed by the fee schedule; the totals differ by channel because service partner fees and VAT treatment vary. The Dubai REST app, the Dubai Land Department's official channel, handles registration alongside title verification, the rental index calculator and the Service Charge Index, which makes it the efficient route for portfolio operators registering multiple contracts a year.",
      },
      { type: "h2", text: "Ejari and DEWA" },
      {
        type: "p",
        text: "The utilities dependency is the system's sharpest edge. A DEWA account for a rented unit is activated against a registered Ejari, so the certificate is not paperwork filed away after signing; it is the key to occupancy. The same bill carries the municipality housing fee of 5 percent of annual rent, which is calculated against the registered rent. An inaccurate registration therefore propagates into utility activation and municipal charges alike.",
      },
      {
        type: "facts",
        title: "Ejari at a glance",
        items: [
          { label: "Status", value: "Mandatory for every tenancy contract in Dubai" },
          { label: "Dependency", value: "DEWA utilities activation requires a registered Ejari" },
          { label: "Fee components", value: "AED 100 plus AED 10 knowledge plus AED 10 innovation, plus service partner fees" },
          { label: "Dubai REST", value: "About AED 155 excluding VAT" },
          { label: "Trustee offices", value: "About AED 219.75 including VAT" },
          { label: "Downstream effect", value: "Housing fee of 5 percent of annual rent on the DEWA bill" },
        ],
      },
      { type: "h2", text: "Renewal, Changes and Cancellation" },
      {
        type: "p",
        text: "Registration follows the life of the lease. Renewals should be registered so the index measures the current rent, changes to terms should be reflected rather than left to side letters, and move-outs should close the registration so occupancy records stay accurate. For landlords, lapsed registrations create ambiguity over lawful occupancy; for tenants, they interrupt the chain that supports utilities activation and dispute standing. The cost of keeping the record current is a few hundred dirhams; the cost of not doing so is measured in blocked connections and weakened positions.",
      },
      {
        type: "faq",
        items: [
          {
            q: "Is Ejari registration legally required?",
            a: "Yes. Registration is mandatory for every tenancy contract in Dubai, and it is the precondition for DEWA utilities activation on a rented unit.",
          },
          {
            q: "How much does registration cost?",
            a: "The components are AED 100 plus AED 10 knowledge plus AED 10 innovation, plus service partner fees. Through the Dubai REST app the total is about AED 155 excluding VAT; at registration trustee offices about AED 219.75 including VAT.",
          },
          {
            q: "Who registers, landlord or tenant?",
            a: "Either party can complete registration, and practice varies by building and brokerage. What matters is that the certificate exists, is accurate, and stays current through renewals.",
          },
          {
            q: "What happens if a contract is not registered?",
            a: "Utilities activation is blocked, the registered rent that the Smart Rental Index measures does not exist, and any dispute filing rests on weaker evidence. The position is repairable, but it should be repaired before problems arise.",
          },
          {
            q: "Does Ejari affect the housing fee?",
            a: "Yes. The municipality housing fee of 5 percent of annual rent is applied to the DEWA bill and calculated against the registered rent, so the certificate underpins the charge.",
          },
        ],
      },
      {
        type: "note",
        text: "Registration fees and channel totals are quoted from the official fee schedule and move only with policy changes. Verify the live total in the Dubai REST app at the time of registration.",
      },
    ],
  },
  {
    slug: "rental-disputes-centre-dubai",
    title: "The Rental Disputes Centre: How Dubai Resolves Tenancy Cases",
    description:
      "The Rental Disputes Centre is Dubai's judicial authority for tenancy matters. How a case moves from filing to judgment, and why registration matters.",
    category: "RERA & Regulation",
    keywords: [
      "rental disputes centre dubai",
      "rdc dubai tenancy cases",
      "rental dispute filing dubai",
      "tenant landlord dispute dubai",
      "rent increase dispute dubai",
      "ejari dispute evidence",
      "dubai eviction case",
    ],
    date: "2026-05-19",
    readMinutes: 3,
    body: [
      {
        type: "p",
        text: "When a Dubai tenancy breaks down, the forum is not a complaints desk inside the regulator. It is a court. The Rental Disputes Centre (RDC) is the judicial authority for tenancy matters in Dubai, operating within the framework overseen by the Real Estate Regulatory Agency (RERA) and the Dubai Land Department (DLD), and it is where rent increases, evictions, deposit conflicts and lease terminations are adjudicated.",
      },
      {
        type: "p",
        text: "The design point is separation. RERA writes the rules, including the Smart Rental Index brackets that bound renewal increases from 0 to 20 percent; the RDC applies them to contested facts. A party that disputes an increase above the applicable bracket, or an eviction notice that does not meet the statutory conditions, argues the case before a judiciary that hears tenancy matters alone.",
      },
      { type: "h2", text: "How a Case Moves" },
      {
        type: "p",
        text: "The centre operates a filing-to-judgment sequence, and its efficiency depends on the quality of the documents behind the claim. In outline: a claim is filed with the supporting contract and evidence; hearings examine the positions; a judgment issues and can be pursued to execution. The framework is deliberately document-led, which is why the registration status of the tenancy contract shapes the case before a word is argued.",
      },
      {
        type: "list",
        items: [
          "Primary documents: the tenancy contract and its Ejari registration, payment receipts and correspondence.",
          "Filing: the claim is lodged with the centre, the sole judicial authority for tenancy matters in Dubai.",
          "Hearings: the parties present evidence, with the registered rent and the applicable index brackets as reference points.",
          "Judgment and execution: decisions are enforceable through the centre's execution machinery.",
        ],
      },
      { type: "h2", text: "Why a Registered Contract Matters" },
      {
        type: "p",
        text: "Ejari registration is mandatory for every tenancy contract in Dubai, and in a dispute the registered contract is the primary evidence of the terms and the rent. The index measures the registered figure, so a bracket dispute is calculable only when the contract is registered. Unregistered arrangements leave both sides arguing over a version of terms the state has never seen, and they break the utilities dependency, since DEWA activation requires a registered Ejari. Registration costs a few hundred dirhams; litigating without it is expensive in a different currency.",
      },
      {
        type: "facts",
        title: "The RDC in brief",
        items: [
          { label: "Status", value: "Judicial authority for tenancy matters in Dubai" },
          { label: "Relation to the regulator", value: "RERA writes the rules, the RDC adjudicates contested cases" },
          { label: "Core evidence", value: "Registered Ejari contract, payment records, correspondence" },
          { label: "Typical matters", value: "Renewal increases, evictions, deposits, lease termination" },
          { label: "Reference framework", value: "Smart Rental Index brackets from 0 to 20 percent" },
        ],
      },
      { type: "h2", text: "Positioning Before the Filing" },
      {
        type: "p",
        text: "Institutional landlords and tenants reduce dispute exposure the same way: keep registrations current, keep payment records reconciled to the contract, and serve notices within the framework rather than around it. A portfolio with clean Ejari records presents a document set that moves quickly through the centre; a portfolio with informal arrangements converts every disagreement into an evidentiary problem. The centre rewards preparation, because preparation is what its process is built to read.",
      },
      {
        type: "faq",
        items: [
          {
            q: "What is the Rental Disputes Centre?",
            a: "It is the judicial authority for tenancy matters in Dubai. Rent increases, evictions, deposit conflicts and lease terminations are adjudicated there, under rules written by the Real Estate Regulatory Agency.",
          },
          {
            q: "Is a registered contract required to file?",
            a: "Registration is mandatory for every tenancy contract in Dubai, and the registered contract is the primary evidence in a case. An unregistered arrangement can be filed, but it rests on weaker evidence and weakens the position of the party relying on it.",
          },
          {
            q: "Can a rent increase be contested there?",
            a: "Yes. Increases are bounded by the Smart Rental Index brackets, which run from 0 to 20 percent depending on the gap between the current rent and the index value. An increase beyond the applicable bracket is contestable before the centre.",
          },
          {
            q: "How long does a case take?",
            a: "Timelines vary by case type and complexity, and precise durations are kept qualitative here. Document-led cases with complete registration and payment records generally move faster than those requiring evidence repair.",
          },
          {
            q: "Is the RDC the same as RERA?",
            a: "No. RERA is the regulatory agency that writes and enforces market rules. The RDC is a judicial authority that adjudicates tenancy disputes under those rules. The separation keeps rule-making and adjudication distinct.",
          },
        ],
      },
      {
        type: "note",
        text: "Case strategy is fact-specific. Confirm current filing requirements with official sources before initiating proceedings; nothing here substitutes for case-level legal review.",
      },
    ],
  },
  {
    slug: "rera-offplan-buyer-protection",
    title: "Off-Plan Buyer Protection Under RERA: Registration to Handover",
    description:
      "With off-plan transactions at about 62.6 percent of 2025 volume, buyer protection runs from project registration and escrow to snagging, handover and title.",
    category: "RERA & Regulation",
    keywords: [
      "off plan buyer protection dubai",
      "rera off plan rules",
      "dubai off plan escrow",
      "oqood interim registration",
      "off plan handover process dubai",
      "snagging dubai off plan",
      "dubai off plan title transfer",
    ],
    date: "2026-08-28",
    readMinutes: 3,
    body: [
      {
        type: "p",
        text: "Off-plan is not a niche segment of Dubai's market; it is the majority of it. Roughly 134,600 off-plan transactions, about 62.6 percent of 2025 volume, were recorded by the Dubai Land Department (DLD), with a median off-plan price of AED 2,034 per square foot, up 7.6 percent year-on-year. The Real Estate Regulatory Agency (RERA) administers the protection framework that runs beneath those purchases, from the moment a project is registered to the moment title issues.",
      },
      {
        type: "p",
        text: "The framework is sequential. Each stage closes a specific risk: registration kills phantom projects, escrow removes capital diversion, interim registration documents the buyer's position, and handover converts a contract into a title. Reading the sequence is the fastest way to understand where an off-plan position actually stands.",
      },
      { type: "h2", text: "Stage One: Project Registration" },
      {
        type: "p",
        text: "Every off-plan project must be registered with DLD before sales may begin. Registration is the precondition that makes marketing lawful, and it is the first check in any off-plan verification: a project that cannot be traced in official records should not receive a reservation payment, whatever the showroom suggests. Registration also binds the developer to the escrow requirements that follow.",
      },
      { type: "h2", text: "Stage Two: Escrow and Construction-Linked Payments" },
      {
        type: "p",
        text: "Under Law No. 8 of 2007, the developer must hold buyer monies in a project-specific escrow account with a RERA-approved escrow agent, and monies are released against construction progress certification. The buyer's exposure is therefore linked to verified stages of completion rather than to the developer's cash position. A stalled project stops drawing buyer capital; the certification trail documents what was built and when.",
      },
      { type: "h2", text: "Stage Three: Oqood Interim Registration" },
      {
        type: "p",
        text: "After purchase, the buyer's position is documented in the off-plan register through Oqood. Initial registration carries a fee of 4 percent of the price plus AED 1,050 in administration, sometimes covered by the developer. The Oqood certificate matters at resale and at handover: it is the recorded chain between the sale and purchase agreement and the title that eventually issues.",
      },
      { type: "h2", text: "Stage Four: Snagging, Handover and Title" },
      {
        type: "p",
        text: "At completion, the buyer inspects, snags and takes handover, after which title is registered. Title deed issuance carries a fee of AED 250, and the transfer at handover is where the protections of the earlier stages resolve into an owned asset. Apartments dominate this journey: about 83.3 percent of the 2025 off-plan market, up from 80.7 percent in 2024, so for most buyers the snagging-to-title sequence above is an apartment sequence.",
      },
      {
        type: "table",
        title: "The protection sequence",
        head: ["Stage", "Instrument", "What it secures"],
        rows: [
          ["Before sales", "Project registration with DLD", "No lawful marketing of unregistered projects"],
          ["During construction", "Escrow under Law No. 8 of 2007", "Buyer monies released against certified progress"],
          ["After purchase", "Oqood interim registration", "A recorded position, at 4 percent plus AED 1,050 administration"],
          ["At completion", "Snagging, handover, title", "Title deed issuance at AED 250, ownership registered"],
        ],
      },
      {
        type: "facts",
        title: "Off-plan context, 2025",
        items: [
          { label: "Off-plan share", value: "About 62.6 percent of 2025 transactions, roughly 134,600 deals" },
          { label: "Median off-plan price", value: "AED 2,034 per square foot, up 7.6 percent year-on-year" },
          { label: "Apartment share", value: "About 83.3 percent of the off-plan market, up from 80.7 percent in 2024" },
          { label: "First quarter 2025", value: "24,920 off-plan transactions worth AED 53.8 billion" },
        ],
      },
      {
        type: "faq",
        items: [
          {
            q: "What protects an off-plan buyer in Dubai?",
            a: "A sequence of instruments administered under RERA: project registration with DLD before sales, escrow of buyer monies under Law No. 8 of 2007 with release against certified construction progress, Oqood interim registration, and registered title at handover.",
          },
          {
            q: "Can a developer sell before registering the project?",
            a: "No. Every off-plan project must be registered with the Dubai Land Department before sales begin. A project absent from official records should receive no reservation payments.",
          },
          {
            q: "What is Oqood and who pays for it?",
            a: "Oqood is the interim registration of an off-plan purchase. Initial registration costs 4 percent of the price plus AED 1,050 in administration, sometimes covered by the developer, and the allocation should be confirmed in the sale and purchase agreement.",
          },
          {
            q: "What happens to payments if construction stops?",
            a: "Escrow release is linked to certified progress, so a stalled project stops drawing buyer monies. The account and the certification trail provide the documented basis for any subsequent regulatory or judicial process.",
          },
          {
            q: "When does the buyer receive title?",
            a: "At completion, after snagging and handover, the unit is registered in the buyer's name. Title deed issuance carries a fee of AED 250, and the registered title is the final instrument in the protection sequence.",
          },
        ],
      },
      {
        type: "note",
        text: "Registration status, escrow standing and release schedules are project-specific. Verify each against official records before reservation, and re-verify at each construction milestone.",
      },
    ],
  },
  {
    slug: "rera-compliance-checklist-investors",
    title: "A Compliance Checklist for Dubai Property Investors",
    description:
      "A verification sequence for Dubai property investors: title checks, Ejari status, permit numbers, escrow confirmation and the Service Charge Index, in order.",
    category: "RERA & Regulation",
    keywords: [
      "dubai property due diligence checklist",
      "dubai property investor checklist",
      "verify title deed dubai",
      "ejari verification investor",
      "trakheesi permit check",
      "service charge index dubai",
      "off plan escrow check dubai",
    ],
    date: "2026-09-07",
    readMinutes: 3,
    body: [
      {
        type: "p",
        text: "Dubai's regulatory framework is legible by design, which makes pre-transaction verification unusually mechanical. The checks below run in order, and most resolve inside the Dubai REST app, the official channel of the Dubai Land Department (DLD) for title verification, Ejari, the rental index calculator, the Service Charge Index and mortgage registration. Each check exists because the Real Estate Regulatory Agency (RERA) has built an instrument behind it.",
      },
      {
        type: "p",
        text: "The discipline matters because the market is fast. Dubai recorded 270,328 transactions worth AED 917 billion in 2025, and velocity without verification is how institutions inherit other people's problems. The sequence below converts regulatory architecture into a working checklist.",
      },
      { type: "h2", text: "Before You Commit: Title and Project" },
      {
        type: "list",
        items: [
          "Verify the title deed against official records through the Dubai REST app, confirming the seller's identity matches the registered owner.",
          "For off-plan, confirm the project is registered with DLD before any payment, since sales are lawful only after registration.",
          "Confirm escrow status: the project should run on a project-specific escrow account with a RERA-approved escrow agent, with releases tied to certified construction progress.",
          "Price the transaction costs: the 4 percent transfer fee to DLD, trustee office fees typically AED 2,000 to AED 4,200 plus VAT depending on value band, and AED 580 in knowledge and innovation fees typical on secondary transfers.",
        ],
      },
      { type: "h2", text: "For Leased Assets: Ejari and the Index" },
      {
        type: "list",
        items: [
          "Confirm the tenancy contract carries a valid Ejari registration, which is mandatory for every contract in Dubai and anchors DEWA activation.",
          "Test the current rent against the Smart Rental Index brackets, which run from 0 to 20 percent, using the official Dubai REST calculator.",
          "Read renewal risk into the model: an under-rented lease renews upward within the bracket, an index-priced lease renews flat.",
          "Note the tenant-side housing fee of 5 percent of annual rent applied to the DEWA bill.",
        ],
      },
      { type: "h2", text: "For Advertised Inventory: Permits and Brokers" },
      {
        type: "list",
        items: [
          "Check the Trakheesi permit number on any listing; it should resolve to a licensed brokerage and agent.",
          "Confirm the broker card and company licence before documents or money move, since RERA can suspend cards for violations.",
          "Prefer counterparties whose permits and cards are current at the moment of enquiry, not merely at some earlier date.",
        ],
      },
      { type: "h2", text: "Recurring Costs: The Service Charge Index" },
      {
        type: "p",
        text: "Service charges are the recurring cost that most shapes net yield, and they are verifiable. The Service Charge Index is the official DLD e-service showing approved rates per building and community, so approved charges should be read per asset rather than assumed from district averages. Market guides place apartment charges commonly between AED 10 and AED 30 per square foot per year, villas and townhouses about AED 2 to AED 6, premium towers above AED 30, and the top tier exceeding AED 60. Read the index before underwriting, not after.",
      },
      {
        type: "facts",
        title: "The verification stack",
        items: [
          { label: "Title", value: "Verify through the Dubai REST app" },
          { label: "Off-plan", value: "Project registration and escrow status before payment" },
          { label: "Transfers", value: "4 percent DLD fee, trustee fees typically AED 2,000 to AED 4,200 plus VAT, AED 580 knowledge and innovation fees" },
          { label: "Leases", value: "Valid Ejari registration, index-calculated brackets from 0 to 20 percent" },
          { label: "Listings", value: "Valid Trakheesi permit number and broker card" },
          { label: "Recurring costs", value: "Service Charge Index rates per building and community" },
        ],
      },
      {
        type: "faq",
        items: [
          {
            q: "What should be verified before buying in Dubai?",
            a: "At minimum: the title deed through the Dubai REST app, the seller's identity against the register, and for off-plan the project registration and escrow status. Transaction costs, led by the 4 percent transfer fee, should be priced into the model.",
          },
          {
            q: "How do I check that a listing is legitimate?",
            a: "Read the Trakheesi permit number on the listing and confirm it resolves to a licensed brokerage. Verify the broker card before sharing documents or paying any reservation amount.",
          },
          {
            q: "How is a rent renewal bounded?",
            a: "By the Smart Rental Index brackets, which run from 0 to 20 percent depending on how far the current rent sits below the index value for the unit. The Dubai REST calculator states the applicable bracket.",
          },
          {
            q: "Where are approved service charges published?",
            a: "In the Service Charge Index, the official DLD e-service showing approved rates per building and community. Market ranges run from about AED 10 to AED 30 per square foot for apartments, but the index is the per-asset reference.",
          },
          {
            q: "Why does Ejari matter to an investor?",
            a: "Registration is mandatory for every tenancy contract, anchors DEWA activation, fixes the registered rent the index measures, and forms the primary evidence if a tenancy reaches the Rental Disputes Centre.",
          },
        ],
      },
      {
        type: "note",
        text: "The checklist is a floor, not a ceiling. Asset-specific documentation, developer covenants and financing conditions add checks on top; the order above is the minimum sequence before capital moves.",
      },
    ],
  },
];
