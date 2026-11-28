import type { Block } from "./types";

export const EXTENSIONS_X9: Record<string, Block[]> = {
  "who-can-buy-property-dubai-foreigners": [
    { type: "h2", text: "Sequencing a Registered Purchase: From Contract to Title" },
    {
      type: "p",
      text: "The decrees answer who may own; the register answers when ownership exists. Between contract and title runs a sequence, and the order is not decorative: verification precedes commitment, payments travel only through the channels the process prescribes, and the title deed is both the end of the sequence and the only conclusive evidence that it worked. A buyer who treats the sequence as a formality discovers its weight at the first irregularity — a designation question raised late, a payment made outside the prescribed route, a deed that arrives recording a name the contract never contained.",
    },
    {
      type: "p",
      text: "The stages themselves are public and largely standardised. The Dubai REST application carries the Dubai Land Department's verification services, and the registration trustee office processes the transfer. What varies between transactions is usually the buyer's preparation, not the machinery.",
    },
    {
      type: "table",
      title: "The purchase sequence at the Dubai Land Department (illustrative framework)",
      head: ["Stage", "What happens", "What the buyer verifies"],
      rows: [
        ["Pre-contract due diligence", "Designation and existing title checked through Dubai REST and the trustee office", "Seller identity, registered mortgages, designated-area status"],
        ["Contract and deposit", "Sale agreement signed; deposit lodged through the prescribed channel", "Payment route, written receipts, contractual timelines"],
        ["Transfer application", "The trustee office processes the transfer; the 4 percent transfer fee falls due", "Fee lines: trustee fee by value band, AED 580 combined knowledge and innovation fees"],
        ["Title issuance", "The title deed is issued at a fee of AED 250", "Name spelling, unit details, any mortgage recorded on the deed"],
      ],
    },
    {
      type: "p",
      text: "None of these stages is optional, and none can be reconstructed cheaply once skipped. The transfer fee of 4 percent is payable on the transaction regardless; what preparation changes is the probability of reaching issuance without rework.",
    },
    { type: "h2", text: "How Title Can Be Held: Structures the Register Recognises" },
    {
      type: "p",
      text: "The register records more than one form of holding. A sole name is the simplest: one owner, one deed. Co-ownership places two or more names on a single title, with the register recording the shares as documented between them. Corporate holding is recognised where the entity qualifies within the designated-area framework, and it changes the paperwork rather than the underlying permission — the designated-area rule applies to the owner, whatever form the owner takes. Each structure carries different consequences for succession, management and eventual resale, and the choice interacts with obligations in the owner's home jurisdiction as well as in the Emirates. That choice therefore belongs with qualified counsel before the contract is signed, not after the deed is issued. Freeholds inside the Dubai International Financial Centre follow their own register, as set out earlier, and a structure built for a DLD-registered asset cannot simply be carried across that boundary.",
    },
    { type: "h2", text: "Representatives, Powers of Attorney and Distance" },
    {
      type: "p",
      text: "A large share of foreign purchases are completed without the principal standing at the trustee office. The instrument that makes this possible is the power of attorney, and it is also the point where remote purchases most often go wrong. A properly attested power of attorney authorises a named representative to sign; an instrument executed abroad generally requires legalisation before it functions; and an authority drafted too broadly creates risk that has nothing to do with the property itself. The representative signs, but the principal owns — and the trustee office will verify identity and scope at transfer. A short checklist covers most of the exposure.",
    },
    {
      type: "list",
      items: [
        "Confirm the instrument is attested and, where executed abroad, legalised to the standard the trustee office requires",
        "Restrict the scope to the specific transaction rather than granting general authority over the principal's affairs",
        "Verify the seller's title independently through Dubai REST rather than relying on documents supplied by intermediaries",
        "Route every payment through the trustee office or a registered escrow account, never through a private bank account",
        "Retain the receipt trail for each payment against the contract obligation it discharges",
      ],
    },
    { type: "h2", text: "Succession and the Register" },
    {
      type: "p",
      text: "Title outlives its holder, and the register updates only when the recognised succession documents are produced. Which documents those are depends on the law applicable to the deceased's estate and on the instruments the owner put in place beforehand. Cross-border families face the intersection of more than one system, and survivorship between co-owners is not automatic in every configuration, so the treatment of a deceased co-owner's share should be understood before co-ownership is created. The practical consequence is anticipatory: owners with dependants, co-owners or multi-jurisdiction family arrangements address succession in advance, through instruments recognised by the relevant authorities, so that the register can be updated without dispute. A title that cannot be cleanly transmitted is a discount waiting to be applied at the worst possible moment.",
    },
    { type: "h2", text: "The Golden Visa Overlay" },
    {
      type: "p",
      text: "Ownership records also feed residency. The Property Investor Golden Visa grants renewable ten-year residency against a qualifying property investment, and the Dubai Land Department administers the investor track.",
    },
    {
      type: "facts",
      title: "Golden Visa conditions on the investor track",
      items: [
        { label: "Residency term", value: "10 years, renewable" },
        { label: "Minimum property investment", value: "AED 2 million, on a single title deed or combined deeds" },
        { label: "Administering authority", value: "Dubai Land Department, investor track" },
        { label: "Mortgaged and off-plan cases", value: "Subject to prevailing conditions; verify current rules with the DLD and ICP" },
      ],
    },
    {
      type: "p",
      text: "Two features of the condition deserve attention in sequencing. The minimum can be met across combined deeds, which makes unit selection a residency question as well as an investment question. And mortgaged or off-plan cases carry additional conditions, so a buyer whose residency plan depends on a financed or pre-completion purchase should confirm the current rules before choosing that route, not after the payment plan is signed. The questions buyers raise most often about eligibility, structures and succession are collected below.",
    },
  ],

  "cash-vs-mortgage-dubai-property": [
    { type: "h2", text: "Worked Arithmetic: One Asset, Two Structures (Illustrative)" },
    {
      type: "p",
      text: "Abstraction is where leverage arguments go wrong, so it is worth running one asset both ways. Take a hypothetical apartment priced at AED 2,000,000, with a 1,000 square foot area, an illustrative contract rent of AED 120,000 and a net operating income of AED 90,000 after service charge at AED 18 per square foot, management, voids and in-unit maintenance. The fee stack at entry follows the published schedule: the 4 percent transfer fee, trustee office and issuance lines of roughly AED 5,000 combined, and mortgage registration of 0.25 percent of the loan plus AED 290 where the purchase is financed. On those assumptions the two structures read as follows.",
    },
    {
      type: "table",
      title: "The same AED 2,000,000 asset, financed and unfinanced (illustrative arithmetic)",
      head: ["Measure", "Cash purchase", "Financed at 80 percent, 3.99 percent fixed", "Financed at 80 percent, 4.69 percent variable"],
      rows: [
        ["Capital deployed at entry", "about AED 2,085,000", "about AED 490,000", "about AED 490,000"],
        ["Annual interest on the AED 1,600,000 loan", "not applicable", "about AED 63,840", "about AED 75,040"],
        ["Cash flow after debt service, on AED 90,000 of net operating income", "AED 90,000", "about AED 26,160", "about AED 14,960"],
        ["Return on capital deployed", "about 4.3 percent", "about 5.3 percent", "about 3.1 percent"],
      ],
    },
    {
      type: "p",
      text: "Read across the bottom row and the entire argument is visible in one line. At the fixed indication the spread is positive and leverage lifts the return on deployed equity above the ungeared figure; at the all-in variable example the same structure drags it below. Nothing about the asset changed between those columns — only the price of the debt. The table also exposes what the cash column omits: the AED 1.6 million parked in the asset is capital not working elsewhere, and its opportunity return belongs on the same page as the interest line, because the cash structure competes against whatever that capital could have earned in its next deployment.",
    },
    { type: "h2", text: "The Break-Even Spread and Rate Sensitivity" },
    {
      type: "p",
      text: "The table implies a threshold worth naming: the break-even cost of debt, the rate at which interest on the loan exactly consumes the net operating income. On the illustrative figures it sits at about 5.6 percent on the AED 1,600,000 loan — AED 90,000 divided by AED 1,600,000. Below that line, leverage assists the equity; above it, leverage taxes the same equity. Published indications put the all-in variable example at about 4.69 percent, which leaves a margin of roughly nine-tenths of a percentage point, and a stress of one percentage point takes the variable basis through the line. The threshold also explains why the choice is asset-specific: two apartments in the same district, one let at a strong renewal position and one carrying a heavier approved service charge, can sit on opposite sides of the same loan's break-even rate. The stresses that matter follow directly.",
    },
    {
      type: "list",
      items: [
        "A variable reset about one percentage point above the all-in example, to roughly 5.69 percent, which crosses the break-even line on these figures",
        "A void quarter, which removes rent for a fourth of the year while the instalment and the service charge continue",
        "A service charge revised upward at the next approved rate, moving the largest recurring deduction before any other line",
        "A renewal re-let at a level below the expiring contract, since escalation brackets cap increases and place no floor under re-letting",
        "An exit inside the fixed window, where the early settlement terms defined in the contract apply",
      ],
    },
    { type: "h2", text: "Refinance and Early-Settlement Logic" },
    {
      type: "p",
      text: "Leverage is not a decision made once at purchase. A performing loan can be repriced: refinancing renews the spread test against current offers, and a borrower whose fixed window is expiring should re-run the arithmetic rather than accept reversion by default. Early settlement runs the same test in reverse — it converts future interest obligations into a present use of capital, and it is worth exercising where the capital would otherwise earn less than the loan charges and where the contract's prepayment terms permit it at acceptable cost. Partial prepayment typically forces a choice between shortening the term and reducing the instalment; the first minimises total interest, the second maximises monthly resilience, and the right answer depends on the household's objective rather than on the arithmetic alone. None of these moves is free: settlement and conversion clauses are contractual, and they should be read when the offer letter is read, not when the decision arrives.",
    },
    { type: "h2", text: "A Decision Sequence for the Structure" },
    {
      type: "p",
      text: "The choice, then, is a procedure rather than a preference. Compute the asset's net operating income on its own cost stack, not on a district average. Price the debt at the terms actually offered, including the fee lines. Locate the break-even spread for the specific loan size. Stress the position against a reset and a void before trusting the base case. Then decide by resilience: the financed structure wins where the stressed cash flow remains comfortably serviceable and the spread holds; the cash structure wins where the spread is thin, the income volatile or the owner's tolerance for reset dates low. Investors who cannot state their break-even rate have not yet made the decision — they have only made a payment. The questions readers raise about these calculations are collected below.",
    },
    {
      type: "note",
      text: "The worked figures above are illustrative: the rent, net income and trustee-charge estimates are assumptions constructed for demonstration, and amortising instalments differ from interest-only arithmetic. Only the fee schedule, the loan-to-value cap and the published rate indications are sourced figures.",
    },
  ],

  "dubai-buy-to-let-strategy": [
    { type: "h2", text: "Stress-Testing the Underwriting File" },
    {
      type: "p",
      text: "An underwriting file is finished not when the base case looks attractive but when the stressed cases are survivable. The stresses that matter for a Dubai income asset are few and identifiable: vacancy, the renewal level, the service charge revision and the rate reset. Each is public in its mechanics — the Smart Rental Index governs renewal benchmarks, the Service Charge Index shows the approved charge, and the reset calendar is contractual — which means each can be modelled before commitment rather than discovered after it.",
    },
    {
      type: "table",
      title: "Stress grid for a hypothetical income asset (illustrative)",
      head: ["Scenario", "Assumption", "Effect on the file"],
      rows: [
        ["Base case", "The unit lets for the full year at the registered rent", "The file stands on the published cost ranges"],
        ["Vacancy stress", "One quarter unlet between tenancies", "A fourth of the year's rent disappears while instalments and service charges continue"],
        ["Renewal stress", "Re-letting below the expiring contract rent", "Escalation brackets cap increases at 20 percent; they place no floor under re-letting levels"],
        ["Cost stress", "The approved service charge is revised upward", "The largest recurring deduction moves before every other line"],
        ["Rate stress", "The variable basis resets about one percentage point higher", "Debt service rises on an unchanged income"],
      ],
    },
    {
      type: "p",
      text: "The grid's discipline is honesty about correlation: the stresses do not arrive one at a time. A softening year can deliver the vacancy, the weaker renewal and the reset together, and a file that only works on the base case was never underwritten — it was hoped for. Correlation is also why the grid should be run on the worst pair of stresses simultaneously rather than on each alone.",
    },
    { type: "h2", text: "Worked Net Income Arithmetic (Illustrative)" },
    {
      type: "p",
      text: "One worked example shows the reconciliation at full depth. Take a 1,000 square foot apartment at an illustrative rent of AED 120,000, a service charge of AED 18 per square foot within the published range, management and leasing at 5 percent of rent, two weeks of void and AED 3,000 of in-unit maintenance. Entry capital is an illustrative price of AED 1,500,000 plus the 4 percent transfer fee and roughly AED 5,000 of trustee and issuance lines.",
    },
    {
      type: "table",
      title: "Net income on a hypothetical unit (illustrative arithmetic)",
      head: ["Line", "Amount"],
      rows: [
        ["Contract rent", "AED 120,000"],
        ["Service charge at AED 18 per square foot", "AED 18,000"],
        ["Management and leasing at 5 percent of rent", "AED 6,000"],
        ["Voids, two weeks", "about AED 4,600"],
        ["In-unit maintenance", "AED 3,000"],
        ["Net operating income", "about AED 88,400"],
        ["All-in capital, price plus fees", "about AED 1,565,000"],
        ["Net yield on all-in capital", "about 5.6 percent"],
      ],
    },
    {
      type: "p",
      text: "The same unit financed at 80 percent converts the file into an equity view: interest of about AED 47,900 at the 3.99 percent fixed indication on a AED 1,200,000 loan leaves a cash flow of roughly AED 40,500 against equity of about AED 368,000 — near 11 percent — while the 4.69 percent all-in example brings that to about AED 32,100, near 8.7 percent. Both figures rest on the illustrative income; the point is the method, not the numbers, and the method is repeatable on any candidate unit in an afternoon.",
    },
    { type: "h2", text: "The Compliance Trail Around the Income" },
    {
      type: "p",
      text: "Income in Dubai is not merely collected; it is registered. The tenancy is registered in Ejari, the rent is benchmarked through the Smart Rental Index, increases run through published brackets from 0 to 20 percent, and disputes route to the Rental Disputes Centre as the judicial authority. Advertising is permitted through Trakheesi, and listings carry permit numbers. For an underwriter this trail is an asset: a rent that can be evidenced before a court, against a published benchmark, inside a mandatory registry, is a more durable income than one that rests on informal arrangements.",
    },
    {
      type: "p",
      text: "The trail an owner of an income asset maintains is short and fixed.",
    },
    {
      type: "list",
      items: [
        "The Ejari-registered contract for every tenancy, renewed each cycle without gap",
        "The rent level against the Smart Rental Index value for the unit, at signing and at renewal",
        "Any increase applied within the published brackets, with the notice trail that supports it",
        "Service charge and maintenance records for the building and the unit",
        "Payment history and handback condition documented at each handover",
      ],
    },
    {
      type: "p",
      text: "Investors sometimes read compliance as friction; on an income asset it functions as documentation of a different kind — the same papers that make the income defensible are the papers a future buyer or lender will ask to see. Tenant selection adds a quieter layer to the same trail: payment history, employment evidence and the condition in which a tenancy is handed back are all verifiable inputs, and a landlord who records them systematically is building the file the exit will eventually require.",
    },
    { type: "h2", text: "The Exit in the File" },
    {
      type: "p",
      text: "An income asset is bought with an exit in the model, and the exit mirrors the entry: the 4 percent transfer fee falls due again at the next transfer, along with trustee office charges, so the round trip of transaction costs is a real line against a short hold. The holding period also aligns with the financing structure — a fixed window that outlasts the intended hold simply transfers settlement decisions into the sale process, where early settlement terms then apply. Improvements complicate the arithmetic in both directions: capital spent well lifts the achievable rent against the index, while capital spent on taste rather than on lettable quality rarely returns through the benchmark. Renewal evidence is the exit's leading indicator, because a file of registered renewals at stable or rising levels is precisely the documentation a future buyer pays for. The questions landlords raise most often follow from these mechanics, and several are collected below.",
    },
  ],

  "dubai-mortgage-guide-2026": [
    { type: "h2", text: "Inside the Variable Rate: How EIBOR Resets Work" },
    {
      type: "p",
      text: "The all-in variable example of about 4.69 percent is not one number but a construction: three-month EIBOR, about 3.70 percent, plus a contractual margin near 1 percent. The margin is fixed for the life of the facility; the reference is not. At each reset date the loan observes the reference for the coming quarter, the outstanding balance is recomputed, and the instalment is recalculated. The borrower's exposure is therefore not the rate as quoted but the reset calendar — a series of small repricing events rather than a single one.",
    },
    {
      type: "list",
      items: [
        "The margin near 1 percent is contractual and fixed; the reference rate is what moves",
        "Each reset recalculates the instalment on the outstanding balance, which is largest in the early years",
        "A falling reference lowers the instalment by the same arithmetic that raises it",
        "A fixed window converts the exposure into a single reversion event at expiry",
        "The dirham's peg at 3.6725 means the United States rate cycle transmits into EIBOR, so resets track that cycle rather than local conditions",
      ],
    },
    {
      type: "p",
      text: "Two practical consequences follow. Early resets act on the largest balances, so the interest-rate risk of a variable loan is front-loaded into the years when the borrower has the least equity in the asset. And because reversion from a fixed window lands on whatever EIBOR then is, the decision made at booking is really a decision about the date on which the borrower will re-underwrite the loan.",
    },
    { type: "h2", text: "Instalments at Different Rate Levels (Illustrative)" },
    {
      type: "p",
      text: "Sensitivity is easiest to see in instalments. On a hypothetical loan of AED 1,600,000 amortising over 25 years — 300 monthly instalments — the arithmetic runs as follows.",
    },
    {
      type: "table",
      title: "Monthly instalments on a AED 1,600,000 loan over 25 years (illustrative)",
      head: ["Rate basis", "Monthly instalment", "Difference against the fixed example"],
      rows: [
        ["3.99 percent fixed", "about AED 8,440", "baseline"],
        ["4.69 percent, the all-in variable example", "about AED 9,070", "about AED 630 more"],
        ["5.69 percent, one percentage point above the example", "about AED 10,010", "about AED 1,570 more"],
      ],
    },
    {
      type: "p",
      text: "The differences look modest monthly and are not modest annually: the stressed case adds roughly AED 18,800 a year of debt service against the fixed example, sustained across the term unless the loan is refinanced or prepaid. Amortisation softens the movement — the balance shrinks as the schedule runs, so later resets act on smaller bases — but a borrower sized to the fixed example with no margin has no room for the third row. As an arithmetic matter, the third-row instalment against a net monthly income of AED 22,000 consumes about 45 percent of it; whatever the bank's own policy line, a borrower can compute that ratio before applying, and the computation costs nothing.",
    },
    { type: "h2", text: "Sizing the Loan Against the Buffer" },
    {
      type: "p",
      text: "Affordability is where the cap meets the household. Banks size the advance against income net of existing commitments, and the instalment is not the only monthly obligation of ownership: the service charge recurs whether the unit is occupied or not, and the municipality housing fee follows occupation. A disciplined sizing leaves the instalment comfortably inside income after all of those lines, and holds a buffer against the reset arithmetic above. Overpayment and partial prepayment options vary by product and belong in the comparison at booking, because the flexibility to run ahead of schedule is the least expensive hedge a borrower can hold against resets. Existing commitments deserve as much attention as the salary threshold itself: a borrower carrying another facility, dependants' schooling or a second property's outgoings will find the advance sized to the residual, not to the headline income, and the file assembled for the application should present those commitments accurately rather than optimistically.",
    },
    { type: "h2", text: "Reading the Offer Letter as an Underwriting Document" },
    {
      type: "p",
      text: "The offer letter is where every element discussed here becomes contractual: the fixed rate and its expiry, the margin over EIBOR, the reset cadence, the arrangement and valuation charges, the insurance requirements, and the settlement and conversion clauses. Read as a quote, it invites comparison on one line — the rate. Read as an underwriting document, it invites comparison on total cost across the expected hold, on identical assumptions, which is the comparison protocol the fee article in this library sets out in detail. The documentation the bank assembles — valuation, income verification, commitments schedule — is worth reviewing in the same spirit, because it is the evidence base on which the advance was sized, and a borrower who disagrees with a line in it should resolve the disagreement before transfer rather than after. The questions borrowers raise most often about rates, resets and structures are collected below.",
    },
  ],

  "dubai-rental-yields-guide": [
    { type: "h2", text: "A Worked Reconciliation (Illustrative)" },
    {
      type: "p",
      text: "The structure above becomes concrete on a single asset. Take a hypothetical 1,000 square foot apartment at an illustrative price of AED 1,400,000 and a contract rent of AED 110,000, with a service charge of AED 18 per square foot — the middle of the published apartment range — and ordinary assumptions for the remaining lines.",
    },
    {
      type: "table",
      title: "Gross to net on a hypothetical apartment (illustrative arithmetic)",
      head: ["Line", "Amount"],
      rows: [
        ["Contract rent", "AED 110,000"],
        ["Service charge at AED 18 per square foot", "AED 18,000"],
        ["Management and leasing at 5 percent of rent", "AED 5,500"],
        ["Voids, two weeks", "about AED 4,200"],
        ["In-unit maintenance", "AED 3,000"],
        ["Net operating income", "about AED 79,300"],
        ["All-in capital, price plus 4 percent transfer and trustee lines", "about AED 1,461,000"],
        ["Net yield on all-in capital", "about 5.4 percent"],
      ],
    },
    {
      type: "p",
      text: "The gross yield on the same figures reads about 7.9 percent. The reconciliation removes roughly a third of it before the first financing charge, and every line removed is a line a seller's brochure has no obligation to mention. Management and leasing deserve one caution of their own: the percentage varies with who lets the unit and how, so the assumption used should reflect the letting route actually intended rather than a convenient convention. This is why printed yields are treated here as advertising rather than analysis — they are accurate and useless at the same time.",
    },
    { type: "h2", text: "The Equity View: Net Yield Under Leverage (Illustrative)" },
    {
      type: "p",
      text: "Financing converts the reconciliation from a capital view to an equity view, and the service charge stays exactly where it was — leverage does not shrink operating costs; it only divides the equity. On the same asset, an 80 percent advance of AED 1,120,000 at the 4.69 percent all-in example costs about AED 52,500 of first-year interest, leaving a cash flow of roughly AED 26,800 against equity of about AED 344,000 — near 7.8 percent, above the ungeared 5.4 percent because the spread is positive. Stressed one percentage point higher, to about 5.69 percent, interest rises to roughly AED 63,700 and the equity return falls to about 4.5 percent — below the ungeared position.",
    },
    {
      type: "table",
      title: "The same asset, ungeared and geared (illustrative)",
      head: ["Measure", "Ungeared", "80 percent at 4.69 percent", "80 percent at 5.69 percent"],
      rows: [
        ["Equity deployed", "about AED 1,461,000", "about AED 344,000", "about AED 344,000"],
        ["Income after debt service", "about AED 79,300", "about AED 26,800", "about AED 15,600"],
        ["Return on deployed equity", "about 5.4 percent", "about 7.8 percent", "about 4.5 percent"],
      ],
    },
    {
      type: "p",
      text: "The lesson is the spread, again: leverage improves an equity return only while net income exceeds the cost of debt, and a stress that seemed hypothetical in the purchase meeting is the arithmetic that decides the fifth year of the hold.",
    },
    { type: "h2", text: "Voids and Renewals: The Timing of Income" },
    {
      type: "p",
      text: "Voids are usually modelled as a number and experienced as a timing problem. The cost of a gap is not only the lost weeks but the season in which they fall, the state of the market at re-letting, and whether the renewal conversation began early enough to matter. Re-letting at a level below the expiring contract is a real possibility in any softening year — the Smart Rental Index brackets cap increases at 20 percent, and they place no floor under a re-let — so the renewal discipline that matters most is earliness itself. A landlord who opens the renewal conversation months ahead is negotiating against the index; one who opens it after notice has been given is negotiating against the clock, and the clock rarely offers favourable terms. The same earliness applies to preparation for re-letting: photographs, listings with valid permit numbers and a decision on the asking level prepared before the handover date shorten the gap more reliably than any rent concession made in haste.",
    },
    { type: "h2", text: "A Field Protocol for Comparing Buildings" },
    {
      type: "list",
      items: [
        "Pull the approved service charge for each candidate building from the DLD Service Charge Index, not the community average",
        "Rebuild the reconciliation on each asset's actual area and its asking rent, line by line",
        "Model voids at the re-letting interval local evidence supports, never at zero",
        "Where financing is intended, recompute the equity view at a reset rate above today's indication",
        "Compare all-in capital rather than price, so the 4 percent transfer fee and trustee lines enter the denominator",
        "Re-run the file annually, because approved charges and index values are revised",
      ],
    },
    {
      type: "p",
      text: "Run the protocol across three or four candidate buildings and the comparison stops being a contest of asking prices and becomes a contest of net positions — which is the only contest that settles into income. The questions readers raise most often about these calculations are collected below.",
    },
  ],

  "housing-fee-dubai-municipality": [
    { type: "h2", text: "The Fee Through the Tenancy Cycle" },
    {
      type: "p",
      text: "Because the base is the registered rent, the fee moves when the registration moves. A new tenancy registered in Ejari sets the base; a renewal registered at a higher rent raises it; a renewal at the same rent leaves it untouched. Mid-term adjustments depend on what the contract and its registration permit — the registered base, not any informal side arrangement, is what the calculation follows. From there the 5 percent flows through the DEWA billing cycle in monthly portions rather than arriving as a single annual levy, which is why many residents meet it as a quiet line on the utility statement rather than as a distinct charge.",
    },
    {
      type: "p",
      text: "The mechanics place the fee inside the compliance trail described across this library: Ejari registration is mandatory for every tenancy, DEWA account activation depends on a valid registration, and the registered rent is the figure the calculation follows. A landlord who renews a tenancy without updating the registration has not removed the liability; they have mis-stated the base, and the correction surfaces precisely when it is least convenient — at dispute, at audit or at sale. The registration itself is inexpensive and quick through the official channels, which makes the gap between getting the base right and leaving it stale hard to justify on any grounds except neglect.",
    },
    { type: "h2", text: "Worked Budgeting Arithmetic (Illustrative)" },
    {
      type: "p",
      text: "The arithmetic is a single multiplication, which is what makes the fee unusually easy to budget.",
    },
    {
      type: "table",
      title: "The fee at different registered rents (illustrative arithmetic)",
      head: ["Registered annual rent", "Annual fee at 5 percent", "Monthly equivalent"],
      rows: [
        ["AED 60,000", "AED 3,000", "about AED 250"],
        ["AED 90,000", "AED 4,500", "about AED 375"],
        ["AED 120,000", "AED 6,000", "about AED 500"],
        ["AED 200,000", "AED 10,000", "about AED 833"],
      ],
    },
    {
      type: "p",
      text: "The schedule is deliberately linear: no bands, no thresholds, no step changes. Whatever the registered rent is, the fee is one twentieth of it, carried in proportional slices across the billing year. For a household that means an exact figure rather than an estimate; for a portfolio landlord it means the same multiplication runs per unit, and the aggregate behaves like an indexed levy — moving only when registered rents move, and never otherwise.",
    },
    { type: "h2", text: "Points of Recurring Confusion" },
    {
      type: "p",
      text: "Most surprises around the fee trace to a short list of confusions, worth stating plainly.",
    },
    {
      type: "list",
      items: [
        "The housing fee is not the service charge: one is a municipal levy computed from occupation value, the other is the building's operating invoice computed from area",
        "On rented premises the fee follows the tenant's DEWA account; on owner-occupied premises it follows an assessed rental value determined by the authorities",
        "The base is the registered rent, so a stale or unregistered Ejari mis-states the calculation rather than removing it",
        "There are no bands or thresholds: the fee is a flat 5 percent of the registered annual rent",
        "The fee attaches to occupation, not to transactions; it does not move with a sale price",
        "It is not a substitute for a property tax, because Dubai charges no annual property tax on residential real estate",
      ],
    },
    {
      type: "p",
      text: "None of the confusions is exotic. They persist because the fee sits at the junction of three registries — the tenancy, the utility account and the municipality's assessed basis for owner-occupied homes — and each junction invites an assumption that the other two behave the same way. They do not.",
    },
    { type: "h2", text: "Reading the Fee Beside Its Neighbours" },
    {
      type: "p",
      text: "The fee is one of a small set of recurring charges on residential occupation, and its meaning is clearest beside them.",
    },
    {
      type: "facts",
      title: "Recurring residential charges in Dubai, beside the housing fee",
      items: [
        { label: "Housing fee", value: "5 percent of annual rent, collected on the DEWA bill; tenant-borne on rentals" },
        { label: "Building service charge", value: "AED 10 to 30 per square foot per year for apartments; about AED 2 to 6 for villas and townhouses" },
        { label: "Annual property tax", value: "None on residential real estate in Dubai" },
        { label: "VAT on residential rent", value: "Exempt from the 5 percent standard rate" },
      ],
    },
    {
      type: "p",
      text: "Read together, the structure is coherent: Dubai taxes occupation lightly and transparently, leaves the transaction itself to the one-time fee schedule at transfer, and leaves the building's operation to the service charge. The housing fee is the municipality's line in that structure — narrow, published and computed from a registered figure. An owner who can state all three recurring lines for a specific asset has described its true holding cost; one who can state only the rent has described its brochure.",
    },
    { type: "h2", text: "What the Fee Means in Ownership Decisions" },
    {
      type: "p",
      text: "For a buy-to-let underwriter, the fee is tenant-borne on rentals but still belongs in the file, because pass-through does not make it invisible — it converts it into a competitiveness input. Tenants weigh the whole occupancy stack, rent, fee and the service charge embedded in rent, when they compare buildings, and a unit whose stack totals more than a competing building's loses the tenant without either landlord moving the nominal rent. Fee evidence therefore belongs beside rent evidence in any pricing decision.",
    },
    {
      type: "p",
      text: "For an owner-occupier, the fee is a holding cost budgeted beside the service charge, computed on an assessed value determined by the authorities rather than on a market contract. For both, the discipline is the one this library repeats: the number is published, the mechanism is registered, and verification costs minutes against the surprise it prevents. The questions residents raise most often about the fee are collected below.",
    },
  ],

  "loan-to-value-rules-uae": [
    { type: "h2", text: "When the Valuation Sits Below the Price" },
    {
      type: "p",
      text: "The caps apply to the lower of price or valuation, and the gap between those two numbers is where equity requirements expand silently. A bank advancing 80 percent against a valuation below the agreed price advances less than the buyer's arithmetic assumed, and the difference lands entirely on the cash the buyer must produce at transfer — at the same moment the fee stack falls due. The valuation is commissioned before the offer is issued, which means the shortfall, when it exists, is knowable before commitment; the buyers who meet it as a surprise are the ones who never asked to see it.",
    },
    {
      type: "table",
      title: "A valuation shortfall on a hypothetical AED 2,000,000 purchase at 80 percent (illustrative)",
      head: ["Component", "Valuation matches price", "Valuation AED 100,000 lower"],
      rows: [
        ["Advance at 80 percent of the lower of price or valuation", "AED 1,600,000", "AED 1,520,000"],
        ["Down payment", "AED 400,000", "AED 480,000"],
        ["DLD transfer fee at 4 percent of price", "AED 80,000", "AED 80,000"],
        ["Mortgage registration, 0.25 percent of loan plus AED 290", "AED 4,290", "AED 4,090"],
        ["Approximate equity cheque at transfer", "about AED 490,000", "about AED 569,000"],
      ],
    },
    {
      type: "p",
      text: "The shortfall costs the buyer about AED 80,000 of additional cash on these illustrative figures. The management responses are limited and unglamorous: renegotiate the price toward the valuation, increase the equity, or re-underwrite the structure. What the shortfall punishes is the buyer who sized their cash to the ceiling rather than to the evidence — which is why the valuation, not the asking price, is the number the file should be built on from the first offer, and why a second valuation can be worth commissioning where the first looks inconsistent with the comparables.",
    },
    { type: "h2", text: "The Ladder Above the Threshold and on Second Properties" },
    {
      type: "facts",
      title: "The lending ladder at a glance (published indications)",
      items: [
        { label: "Resident first home below AED 5 million", value: "Up to 80 percent financing" },
        { label: "Above AED 5 million, or subsequent properties", value: "Lower advances" },
        { label: "Non-residents", value: "Often around 50 to 65 percent" },
        { label: "Basis of the advance", value: "The lower of contract price and bank valuation" },
      ],
    },
    {
      type: "p",
      text: "The ladder's geometry matters more than its headline. Each step up in property value or acquisition count reduces the share a bank will advance, which means the equity share of a portfolio rises mechanically as it grows. A buyer planning a second and third acquisition is planning a sequence of ever-larger equity cheques, and the capital plan should be built on the ladder's later rungs, not its first. The non-resident band compresses the same logic further: at 50 to 65 percent advances, leverage is a moderating tool rather than an amplifier, and the currency alignment many international earners enjoy through the dollar peg operates on the income side while the advance remains the binding constraint. Neither the threshold nor the bands are punishments; they are the market's way of keeping the equity beneath every advance real, and they reward the buyer who plans capital in sequence rather than purchase by purchase.",
    },
    { type: "h2", text: "Stress-Testing the Leverage Decision" },
    {
      type: "list",
      items: [
        "Model the instalment at the offered rate and again about one percentage point higher",
        "Hold the equity buffer in cash rather than financing to the ceiling",
        "Price the fee stack as cash at transfer; none of it is financed",
        "Test the effect of a valuation shortfall before committing to a price",
        "Where income is variable, size the borrowing against the weaker year rather than the stronger",
        "Revisit the fixed-versus-variable balance at each reset window rather than once at booking",
      ],
    },
    {
      type: "p",
      text: "None of these tests requires a forecast. Each converts an unknown — where rates, values or income go — into a known arithmetic question: whether the position survives. That is the whole content of stress discipline, and it is available to any buyer willing to run the file twice, once at the offered terms and once at worse ones.",
    },
    { type: "h2", text: "Leverage as a Boundary, Not a Target" },
    {
      type: "p",
      text: "The cap is where the bank's responsibility ends and the buyer's begins. Financing to the ceiling is a coherent choice for a borrower with stable income, a deep cash reserve and a tolerance for reset arithmetic; it is a fragile choice for everyone else, and the fragilities arrive together — a valuation shortfall, a rate reset and an income interruption rarely queue politely. Headroom held at entry costs less than almost any other form of resilience, and it is the one element of the structure the buyer controls outright at the table. A purchase that works at 65 percent and fails at 80 percent was never a 65 percent purchase; the discipline lies in choosing the advance the file supports rather than the advance the cap allows. The questions buyers raise most often about the caps and the cash they imply are collected below.",
    },
  ],

  "mortgage-fees-dubai-true-cost": [
    { type: "h2", text: "A Worked Comparison of Two Offers (Illustrative)" },
    {
      type: "p",
      text: "Total cost of credit becomes concrete when two offers are run side by side. Take a hypothetical loan of AED 1,600,000 with an expected hold of a few years. Offer A prices at the 3.99 percent fixed indication with an arrangement charge of about AED 10,000; Offer B prices a quarter point higher, at about 4.24 percent, with an arrangement charge of about AED 2,500. Every other line — registration, trustee office fees, insurance — is assumed identical, so the comparison isolates the two variables that matter most.",
    },
    {
      type: "table",
      title: "Two offers on the same loan (illustrative arithmetic)",
      head: ["Line", "Offer A", "Offer B"],
      rows: [
        ["Fixed rate", "about 3.99 percent", "about 4.24 percent"],
        ["Arrangement charge", "AED 10,000", "AED 2,500"],
        ["Annual interest on AED 1,600,000", "about AED 63,840", "about AED 67,840"],
        ["Fee advantage of B at entry", "not applicable", "AED 7,500"],
        ["Interest disadvantage of B, per year", "not applicable", "AED 4,000"],
        ["Break-even hold", "not applicable", "just under two years"],
      ],
    },
    {
      type: "p",
      text: "The break-even falls out of the two differences: B saves AED 7,500 on entry and pays AED 4,000 a year for the privilege, so the cheaper headline wins once the hold runs past roughly its second year. Every comparison in this market reduces to the same shape — a one-time line set against a recurring line, resolved by the expected holding period. That is why the hold must be fixed before the offers are compared, not after: without it, the comparison has no denominator, and the buyer is choosing on presentation rather than on cost.",
    },
    { type: "h2", text: "The Recurring Lines: Insurance Across the Term" },
    {
      type: "p",
      text: "Insurance belongs in the total at the same weight as interest, because it recurs for as long as the loan does. Life cover assigned to the bank is underwritten on age, cover level, term and health, and its premium is a profile number rather than a published rate; property cover at rebuilding value is a market line that varies with the asset. Both can be repriced at review — a borrower whose age band changes, whose cover requirement falls as the balance amortises, or whose insurer revises terms will see the total cost of credit move without the headline rate moving at all. A comparison that omits them is comparing two-thirds of the product, and the omission is invisible at signing precisely because these lines arrive on an insurer's invoice rather than the bank's. Where a bank permits an externally held policy in place of its own, the saving belongs in the comparison; where it does not, the premium is part of the price of that offer. Asking each lender to state the required cover structure — and whether a policy held elsewhere can satisfy it — is part of the comparison, not an afterthought to it.",
    },
    { type: "h2", text: "The Settlement Calendar" },
    {
      type: "p",
      text: "The end of the loan deserves the same itemisation as its start. Early settlement charges and partial prepayment terms are contractual, and they decide whether capital inflows can be applied to the balance at acceptable cost. Partial prepayment typically forces a choice between shortening the term and reducing the instalment; the first minimises total interest, the second maximises monthly resilience, and the right answer depends on the household's objective rather than on the arithmetic alone. Selling inside a fixed window converts the settlement clause from fine print into a transaction cost, which is why a borrower with a plausible sale horizon should price that clause before signing. Conversion options between fixed and variable bases belong in the same reading, since the flexibility to move between structures at review is worth more in an uncertain rate cycle than a quarter point of headline. A borrower who knows their settlement clauses can act within them; one who discovers them at settlement negotiates from weakness.",
    },
    { type: "h2", text: "A Comparison Protocol" },
    {
      type: "list",
      items: [
        "Fix the expected holding period first, and hold it identical across every offer compared",
        "Collect offer letters rather than advertisements: rate, margin, reset cadence, fees, insurance and settlement clauses",
        "Express every one-time line in cash at entry and every recurring line per year",
        "Sum rate-driven interest across the hold on identical balance assumptions",
        "Add the fixed lines: registration, trustee office fees, valuation and arrangement charges",
        "Re-rank the offers after stressing the rate one point higher and the hold one year longer",
      ],
    },
    {
      type: "p",
      text: "Run the protocol on two offers and the marketing evaporates; what remains is arithmetic over the hold, and the hold is the buyer's own decision. The questions borrowers raise most often about these fee lines are collected below.",
    },
    {
      type: "note",
      text: "The comparison figures are illustrative: the arrangement charges and the second rate are assumptions constructed to demonstrate the break-even method, and only the registration, transfer and trustee fee schedules are published figures.",
    },
  ],

  "off-plan-payment-plans-dubai": [
    { type: "h2", text: "A Payment Plan as a Capital-Flow Schedule (Illustrative)" },
    {
      type: "p",
      text: "The payment plan reads differently once it is laid out as a capital-flow schedule — a sequence of dated calls on the buyer's liquidity, each with its own evidence trail. On a hypothetical contract of AED 1,500,000 under a common 60/40 construction-linked structure, the schedule runs roughly as follows.",
    },
    {
      type: "table",
      title: "A 60/40 plan on a hypothetical AED 1,500,000 contract (illustrative)",
      head: ["Stage", "Share of price", "Amount"],
      rows: [
        ["Booking deposit", "10 percent", "AED 150,000"],
        ["Eight quarterly instalments across construction", "50 percent", "AED 750,000, about AED 93,750 each"],
        ["Final tranche at handover", "40 percent", "AED 600,000"],
        ["Oqood initial registration", "4 percent plus AED 1,050", "about AED 61,050"],
      ],
    },
    {
      type: "p",
      text: "Three features of the schedule shape the return profile. Capital at risk rises in steps rather than at once, which is the plan's genuine advantage over a secondary purchase of the same price. Income during construction is zero, so the carry is implicit and unhedged — the buyer is, in effect, holding an interest-free position with the developer while paying rent or an existing mortgage elsewhere, and that forgone return belongs in the comparison the same way interest belongs in a financed purchase. And the largest single call, the handover tranche, arrives in the same quarter as the moving, snagging and completion costs that always accompany delivery, which is why the liquidity plan should be built around the final quarter rather than the first.",
    },
    { type: "h2", text: "What Escrow Does and Does Not Do" },
    {
      type: "p",
      text: "The escrow framework under Law No. 8 of 2007 is the plan's load-bearing protection, and its limits deserve the same clarity as its coverage. What it does: monies paid by buyers sit in a project-specific account with a Real Estate Regulatory Agency (RERA)-approved escrow agent and are released against certified construction progress, with the project registered at the Dubai Land Department before sales begin. What it does not do is equally important to price.",
    },
    {
      type: "list",
      items: [
        "Releases follow certified progress, not calendar dates, so escrow disciplines the application of monies rather than delay itself",
        "It does not fix a delivery date; remedies for delay live in the contract's provisions",
        "It does not cap price risk: the contract price is fixed while the market moves around it",
        "It does not replace verification: confirm the project registration and the escrow account details before any payment",
        "Post-handover obligations, including defects periods, sit in the contract rather than in the escrow",
      ],
    },
    {
      type: "p",
      text: "Read as a whole, escrow converts the developer's promises into a supervised construction schedule without converting them into certainty about timing or price. The buyer's protection is therefore layered: escrow for the monies, the contract for the dates and remedies, and the buyer's own verification for the registration and account details that everything else rests on.",
    },
    { type: "h2", text: "Handover Arithmetic: The Final Tranche" },
    {
      type: "p",
      text: "The final tranche concentrates the plan's finance question into one quarter. Mortgage engagement generally arrives near completion, when the finished asset can be valued and mortgaged within the prevailing loan-to-value caps; the leverage decision is therefore priced at completion — at the salary test of about AED 15,000 per month and rate indications from about 3.99 percent fixed prevailing then — not at booking. A buyer who assumes today's indications will still be on offer at handover is assuming a rate view, whether or not they admit to holding one. The liquidity plan for the completion quarter should carry the handover tranche, the completion costs beside it and the down payment on any new mortgage in the same schedule, because a buyer who can cover everything except the last call has not secured the asset at all. At or after completion, the Oqood record converts to title through the DLD's processes, with title deed issuance at AED 250 — the moment the contract becomes a titled asset and the file becomes a holding.",
    },
    { type: "h2", text: "Resale Before Handover: Pricing the Constraints" },
    {
      type: "p",
      text: "Selling the contract before completion is a recognised route and a priced one. The developer no-objection certificate commonly costs AED 500 to 5,000, with deposits held while formalities complete, and some developers restrict assignment until a paid-share threshold or construction stage is reached. Those constraints belong in the exit model from the first quarter of the hold: a plan that cannot be assigned before 40 percent is paid is a different liquidity instrument from one that can be assigned immediately, and the market prices that difference even when the brochure does not mention it. A secondary buyer inheriting the contract also inherits the remaining schedule, so the paid-in capital and the outstanding calls together — not either alone — form the asset's effective price. The questions buyers raise most often about plans, escrow and handover are collected below.",
    },
  ],

  "service-charges-explained-dubai": [
    { type: "h2", text: "Sensitivity: How the Range Moves Net Income (Illustrative)" },
    {
      type: "p",
      text: "The published ranges are wide enough to be a yield decision in themselves. On 1,000 square feet of apartment area, the published range converts to an annual deduction of AED 10,000 at the floor and AED 30,000 at the ceiling of the common range, and because the charge is deducted before every other cost, its level moves net income one-for-one. Set against a hypothetical rent of AED 100,000, the arithmetic is direct.",
    },
    {
      type: "table",
      title: "The charge against a hypothetical AED 100,000 rent (illustrative)",
      head: ["Approved charge per square foot", "Annual deduction on 1,000 square feet", "Share of the illustrative rent"],
      rows: [
        ["AED 10", "AED 10,000", "10 percent"],
        ["AED 20", "AED 20,000", "20 percent"],
        ["AED 30", "AED 30,000", "30 percent"],
        ["AED 60", "AED 60,000", "60 percent"],
      ],
    },
    {
      type: "p",
      text: "Before management, voids or a single maintenance invoice, the charge alone can absorb from a tenth to well over half of the illustrative rent depending on the building. Two units with identical rents can therefore carry net incomes differing by more than most district rent spreads — which is why the building, not the district, is the correct unit of service-charge analysis. The sensitivity also compounds under leverage: the deduction comes out of the cash flow that services debt, so a charge revision lands on the equity return with gearing applied. Villa ranges of about AED 2 to 6 per square foot look modest beside the apartment figures, but they apply to larger areas and to stock where external maintenance carries real weight, so the villa figure deserves the same building-level verification rather than the comfort of a small number.",
    },
    { type: "h2", text: "Reading a Building's Budget Like an Underwriter" },
    {
      type: "p",
      text: "The approved rate is the summary; the budget behind it is the analysis. The questions an underwriter asks are few enough to put to every building, every time.",
    },
    {
      type: "list",
      items: [
        "What is the approved rate per square foot, and when was it last revised through the index",
        "What share of the budget flows to the reserve, and what is the accumulated balance",
        "How large are owner arrears relative to the annual budget",
        "What is included: chillers and district cooling arrangements, security, cleaning, common-area utilities, management",
        "Who manages the building, and how are the major contracts tendered",
        "What major works are scheduled over the coming years, and how will they be paid for",
      ],
    },
    {
      type: "p",
      text: "The answers sort buildings more reliably than their lobbies do. A moderate rate building a genuine reserve against a clean arrears book describes a building priced for continuity; a low rate that leaves the reserve thin describes works deferred, not money saved; and a budget dominated by a single management contract deserves a question about how that contract was tendered and when it next comes up for review.",
    },
    { type: "h2", text: "What the Charge Does Not Cover" },
    {
      type: "p",
      text: "The charge is not a total cost of occupation, and the boundary matters at budgeting. It does not cover maintenance inside the unit, which remains the owner's; it does not cover the municipality housing fee, which is computed from rent rather than from area and is described elsewhere in this library; and it does not cover the utility consumption billed separately through DEWA. Owners sometimes discover the boundary at the first month of ownership, when three invoices arrive where one rent figure had been expected. An underwriter who lists all three recurring lines beside the mortgage or the opportunity cost of cash has described the true monthly burden of the asset; one who models only the service charge has modelled a third of it.",
    },
    { type: "h2", text: "Charges Across the Asset Cycle" },
    {
      type: "p",
      text: "Service charges behave differently at each stage of a building's life. Newer stock typically runs lower near-term maintenance while the reserve is being built; the middle years are the quietest; and as mechanical systems age, replacement works push approved rates upward — which is why premium towers above AED 30 and top-end stock exceeding AED 60 cluster where service intensity and system complexity are highest. The comparison that matters is within vintage: a decade-old tower against a decade-old peer, not against a handover-year building whose reserve has yet to be tested. Approved rates are revised through the DLD Service Charge Index over time, so the charge line in any underwriting file is a managed input rather than a constant — one more reason the annual re-run described earlier is discipline rather than administration.",
    },
    { type: "h2", text: "The Charge in Negotiation and at Exit" },
    {
      type: "p",
      text: "Charge evidence belongs in the negotiation, not only in the model. A high approved rate beside a thin reserve and visible arrears is a pricing argument before it is a maintenance worry; conversely, a well-reserved building at a mid-range rate supports its asking price, because the buyer is not inheriting a deferred invoice. At exit the same file works in reverse: the documentation a buyer's underwriter wants — the index history, the reserve position, the arrears record — is the file a disciplined owner has kept all along, and its absence is priced.",
    },
    {
      type: "p",
      text: "Landlords carry one further implication from the arithmetic above: rents can only be compared net of the charge, so the building choice is effectively made before the rent negotiation begins. The questions owners and buyers raise most often about charges are collected below.",
    },
  ],
};
