import type { Block } from "./types";

export const EXTENSIONS_X3: Record<string, Block[]> = {
  "rent-increase-caps-dubai-explained": [
    { type: "h2", text: "Running a Renewal in Sequence" },
    {
      type: "p",
      text: "A renewal that respects the brackets is a sequence rather than an event. The landlord reads the index value for the unit, the tenant checks the same figure through the same official channel, and the notice that follows either matches the bracket or invites challenge. Order matters because each step creates the document the next step relies on: the calculator output supports the notice, the notice frames the new rent, and the new rent feeds the Ejari registration that keeps the position current. A renewal assembled in that order produces a file in which every figure traces to a source, which is precisely the file the framework is built to read.",
    },
    {
      type: "p",
      text: "Two habits hold the sequence together. The first is to treat the calculator output as the only admissible statement of the bracket, in the way a title deed is the only admissible statement of ownership; district chatter, listing prices and last year's outcome are context, none of them authority. The second is to date-stamp each step, because a renewal that is ever questioned is questioned as a timeline, and a timeline is only as strong as its dated entries.",
    },
    {
      type: "list",
      items: [
        "Confirm the registered rent on the current Ejari contract, since that figure is the base the bracket applies to.",
        "Run the unit details through the Dubai REST calculator and record the bracket it returns.",
        "Serve renewal terms inside the notice window regulation allows, stating a rent the bracket can support.",
        "Register the renewed contract so the new rent becomes the figure the index measures next cycle.",
        "Align payment records to the registered terms from the first month, so the paper never drifts from the position.",
      ],
    },
    {
      type: "p",
      text: "Each step is administrative and each is cheap, and together they take less effort than a single contested notice. What the sequence prevents is the expensive version of a renewal: a notice served before anyone has run the calculation, an agreed figure that never reaches the register, or a payment history that quietly disagrees with the contract it is meant to evidence.",
    },
    { type: "h2", text: "Bracket Arithmetic: An Illustrative Renewal" },
    {
      type: "p",
      text: "The mechanics are clearest on a worked case, so the table below takes a hypothetical apartment through a renewal. Every figure in it is illustrative: the rent is invented, and the bracket shown is a hypothesis rather than the real mapping, which only the Dubai REST calculator states for a specific unit. The arithmetic, however, is exactly what both sides perform, and it is the arithmetic a court would perform if the renewal were ever contested.",
    },
    {
      type: "table",
      title: "Illustrative renewal arithmetic, hypothetical unit",
      head: ["Item", "Basis", "Result"],
      rows: [
        ["Registered rent", "The current Ejari contract", "AED 90,000 per year"],
        ["Bracket returned", "Calculator output for the unit", "A 10 percent increase permitted"],
        ["Renewal ceiling", "Registered rent multiplied out", "AED 99,000 per year"],
        ["Rent served above the ceiling", "Outside the bracket", "Contestable before the Rental Disputes Centre"],
      ],
    },
    {
      type: "p",
      text: "The same logic bounds the downside for owners. A rent that already sits at or near the index value renews flat, because the bracket permits nothing, and an owner who priced above the index at the last renewal carries that position into the next cycle. Portfolio holders can run this arithmetic unit by unit and schedule the renewal calendar so that no notice is served before its calculator output exists — a discipline that costs an afternoon a year and removes the most common source of renewal disputes before it is created.",
    },
    { type: "h2", text: "When a Bracket Is Breached" },
    {
      type: "p",
      text: "An increase served beyond the applicable bracket is not merely poor practice; it is a position that fails on documents. The tenant who receives such a notice can decline the new terms, continue meeting the registered rent, and bring the matter before the Rental Disputes Centre, where the registered Ejari contract and the calculator output together form a complete evidentiary picture. The centre does not need to reconstruct a negotiation: the bracket is published, the registered rent is recorded, and the excess is a matter of subtraction.",
    },
    {
      type: "p",
      text: "The cost of breach runs in both directions. A landlord who over-reaches can see the increase struck down along with the goodwill that was meant to price it; a tenant who pays an excess quietly may find the higher figure absorbed into the next registration, resetting the base for the following cycle. Silence converts a bounded disagreement into a compounding one, which is why the moment to object is the notice, not the third payment.",
    },
    { type: "h2", text: "Failure Points and What They Cost" },
    {
      type: "p",
      text: "Renewals fail at predictable joints: the unregistered contract that leaves the bracket nothing to measure; the notice served before a calculator output exists to support it; the renewal agreed in conversation but never registered, so the higher rent is invisible to the framework that will judge the next cycle; and the payment record that drifts from the registered rent until reconciliation becomes an argument in its own right. Every one of these is cheaper to fix in advance than to litigate afterwards, and the fixing is measured in minutes rather than hearings.",
    },
    {
      type: "p",
      text: "None of this demands unusual effort; it demands order, applied at the same points every cycle. The brackets removed the discretion that once made renewals adversarial, and what remains is a sequence of calculations and registrations any organised owner or tenant can run. The questions that follow take up the points readers raise most often once the mechanics are clear.",
    },
  ],

  "rental-disputes-centre-dubai": [
    { type: "h2", text: "Building the File Before Filing" },
    {
      type: "p",
      text: "A tenancy case is shaped long before a judge reads it. Because the centre's process is document-led, the party that arrives with a complete and ordered file moves through hearings that are short and focused, while the party that arrives with gaps spends its hearings repairing evidence instead of arguing substance. Preparation therefore has a definite shape, and it starts when a dispute becomes plausible rather than when a claim is drafted. What follows is the working file either side assembles before lodging anything.",
    },
    {
      type: "list",
      items: [
        "The tenancy contract with its Ejari registration, which fixes the terms and the rent the case is measured against.",
        "Payment evidence reconciled to the registered rent, bank records where possible rather than informal acknowledgements.",
        "The notice history in date order: renewal notices, eviction notices and correspondence about any alleged breach.",
        "The calculator output for any rent figure in dispute, showing the bracket the Smart Rental Index permits.",
        "Inspection records, photographs and maintenance requests where the condition of the property is in issue.",
        "Prior correspondence that shows what was agreed, when, and by whom.",
      ],
    },
    {
      type: "p",
      text: "The file is not static. Notices served after filing, payments made while the case runs and any settlement discussions should join it as they happen, because hearings can span several sessions and the record at the later session is the one that decides. A file that stops moving on the filing date is a file that ages badly.",
    },
    { type: "h2", text: "Case Types and Their Evidence" },
    {
      type: "p",
      text: "Different disputes turn on different documents, and knowing which line a case will run on sharpens the preparation. The grouping below collects the matters that reach the centre most often and the records each is decided on.",
    },
    {
      type: "table",
      title: "Matters before the centre and the records that decide them",
      head: ["Matter", "Decided principally on", "Common weakness"],
      rows: [
        ["Renewal increase above the bracket", "Registered contract and calculator output", "An unregistered renewal that hides the base rent"],
        ["Eviction for breach", "Notices served and evidence of the breach", "Notices that do not meet the statutory conditions"],
        ["Deposit return", "Handover and inventory records", "No condition record agreed at the start of the term"],
        ["Lease termination", "Contract terms and notice compliance", "Termination argued informally by message alone"],
        ["Unpaid rent", "Payment records against the registered rent", "Cash payments without receipts"],
      ],
    },
    {
      type: "p",
      text: "The right-hand column is the useful one. Across case types the failures cluster around registration and record-keeping rather than around the law: the brackets are published, the notice conditions are published, and what separates parties is whether anyone kept the paper. That is an encouraging finding, because record-keeping is the one variable entirely under each party's control before a dispute begins.",
    },
    {
      type: "p",
      text: "A complete file does something else besides winning hearings: it makes settlement rational. When both sides can see the registered rent, the bracket and the notice history, the range of defensible outcomes narrows, and parties often close the gap between sessions rather than across them. The process tolerates that: a matter that settles withdraws from the list, and a settlement that converts into agreed terms should still be registered so the resolved position is the one the framework carries forward. What settlement cannot do is paper over a registration defect, because the defect survives the deal and waits for the next one.",
    },
    { type: "h2", text: "After Judgment: Execution" },
    {
      type: "p",
      text: "A judgment is not the end of the machinery; for the winning party it is the point where execution begins. Execution converts a decision into recovered monies or recovered possession, and it runs on the same document discipline as the case itself: the judgment, the amounts due and the counterparty's registered position all feed a process that can reach bank accounts and tenancy registrations. A landlord who recovers an eviction order, for instance, needs the execution file in order before the tenant's position can be unwound from registration through to vacant possession.",
    },
    {
      type: "p",
      text: "Execution is also where delay becomes expensive in a concrete way. Monies unpaid after judgment grow into a larger recovery problem, and possession that waits on an incomplete file leaves an asset in a state the next occupant cannot take. Parties on the winning side therefore treat execution as a second filing with its own checklist rather than as an automatic sequel to the verdict, and they start that checklist while the case is still running rather than after it.",
    },
    { type: "h2", text: "Where Cases Go Wrong" },
    {
      type: "p",
      text: "The recurring failure points are few, and none of them is exotic. Claims are filed before a registration defect is repaired, so an unregistered contract sits at the centre of the case. Notices are served informally, by message or conversation, and the record the framework expects never comes into existence. Payment channels multiply until reconciliation to the registered rent becomes an argument in itself, hearings are missed until a strong position becomes a default, and matters stop at judgment on the assumption that recovery follows automatically. Each of these is avoidable at a cost measured in minutes, and each is the kind of defect a quarterly file review catches years before it matters. The review itself is the habit that matters most: files age, contacts change, and a position that was clean when it was built is not clean by default.",
    },
    {
      type: "p",
      text: "The centre is built to read a prepared file, and the party that brings one gives the process nothing else to do. Registration itself costs little — around AED 155 through the Dubai REST app excluding VAT, or AED 219.75 at registration trustee offices including VAT — which makes the cheapest document in the file the one the whole case rests on. The questions below answer the points that arise most often once a party decides to use it.",
    },
  ],

  "rera-broker-card-requirements": [
    { type: "h2", text: "Verifying a Counterparty in Minutes" },
    {
      type: "p",
      text: "Broker verification in Dubai is unusually easy for the party that bothers to do it. Every element of the authorisation chain resolves to an identifier that can be checked through official channels: the broker card identifies the individual, the company licence identifies the firm, and the Trakheesi permit number on a listing ties the specific advertisement to both. A counterparty that cannot produce these identifiers on request is not being cagey; that counterparty is describing itself accurately, and the description deserves to be taken seriously.",
    },
    {
      type: "list",
      items: [
        "Ask for the broker card details and confirm the individual is currently linked to the brokerage claimed.",
        "Match the company name on the licence to the name on the listing and on any payment instructions.",
        "Read the Trakheesi permit number on the listing and confirm it is live for that advertisement.",
        "Check that payment instructions run to the brokerage or to a trustee centre, never to a personal account.",
        "Record what was verified and when, so the file supports the transaction later rather than recalls it.",
      ],
    },
    {
      type: "p",
      text: "The sequence takes minutes and it scales. An institution buying across a year runs the same checks on every counterparty, which turns broker selection from an impression formed at a viewing into a recorded control with an audit trail. Individuals buying once benefit from identical logic at smaller stakes: the checks are free, and the transactions they guard are not. The same five checks also work in reverse: an agent confident in their own authorisation welcomes them, because the checks cost nothing and screen out the competitors who could not pass.",
    },
    { type: "h2", text: "The Three-Layer Authorisation Stack" },
    {
      type: "p",
      text: "Confusion between the layers is the most common verification error. A firm can hold a licence while a particular agent holds no current card; an agent can hold a card that has lapsed from the firm now advertising; and a permit can attach to an advertisement that neither layer has authorised. The stack below separates the three checks so that each is run on its own merits and its own evidence.",
    },
    {
      type: "table",
      title: "The authorisation stack, layer by layer",
      head: ["Layer", "What it authorises", "How it is verified"],
      rows: [
        ["Company licence", "The firm to operate real estate activity", "The licence record behind the company name"],
        ["Broker card", "The individual to practise brokerage", "Card validity through official channels"],
        ["Trakheesi permit", "A specific advertisement or activity", "The permit number on the listing itself"],
      ],
    },
    {
      type: "p",
      text: "Each layer fails separately, which is why each is checked separately. A listing with a valid permit and a lapsed card is still outside the compliance perimeter, and so is a valid card marketing an advertisement no permit covers. The stack also makes the system self-reporting: an intermediary asked for all three layers either produces them quickly or produces a story, and the difference between the two is the signal.",
    },
    { type: "h2", text: "When a Card Is Suspended" },
    {
      type: "p",
      text: "RERA's ability to suspend broker cards is what gives the framework its force, and suspension is worth understanding from the counterparty's side of the desk. An agent whose card is suspended cannot lawfully practise brokerage for the period of the suspension, which strands a transaction mid-flight: listings go dark or remain live without authority, documents held by the agent stop moving, and monies already paid may sit with a party no longer entitled to act. The exposure is therefore temporal as much as compliance-based, because a deal that engaged an agent whose status later changed inherits the change.",
    },
    {
      type: "p",
      text: "The mitigation is timing. Card and permit checks are cheapest at engagement and before every payment, and the payment moments are the ones that matter: reservation amounts, deposits and commissions should each follow a fresh confirmation that the individual and the firm remain authorised. Institutions formalise this by re-running the verification stack at each milestone; a one-time buyer should simply decline to pay anyone whose status was last confirmed weeks earlier.",
    },
    {
      type: "p",
      text: "From the counterparty's chair, suspension is usually discovered rather than announced: a listing that stops resolving, an agent who cannot produce current card details at the moment they are asked, a company whose permit numbers go stale across several advertisements at once. None of these is proof of suspension, but each is a reason to stop and re-verify before the next payment moves. The habit of asking for current authorisation at every milestone is what turns that discovery from a crisis into a pause, and a pause is recoverable in a way a completed payment is not.",
    },
    { type: "h2", text: "Onboarding Brokers as a Repeat Buyer" },
    {
      type: "p",
      text: "A buyer who transacts repeatedly in Dubai eventually treats broker onboarding like any other vendor control, with a light file per counterparty and rules that do not bend for charm. The file holds the card, licence and permit confirmations with their dates; the rules specify that no payment moves against a stale confirmation and that a check which fails twice is not an administrative delay but a pattern. Permit discipline is sampled across the counterparty's live listings rather than only the property enquired about, because an agent careful with one advertisement and careless with nine is telling the market something. Escalation completes the design: the file states in advance exactly what pauses a payment, so the pause is procedure rather than confrontation.",
    },
    {
      type: "p",
      text: "The burden this creates is small against the sums that move through a Dubai transaction, and it compounds the other way too: a record of verified counterparties is itself an asset when the next transaction moves quickly. The questions below cover the verification points readers ask about most.",
    },
  ],

  "rera-compliance-checklist-investors": [
    { type: "h2", text: "Sequencing the Checks Against the Transaction" },
    {
      type: "p",
      text: "The checklist's value depends on when each item is run. Title verification done before the offer shapes price and negotiating posture; the same check done after signing merely documents a problem already owned. The order below maps the verification stack onto the transaction's own milestones, so each check lands while its result can still change the buyer's behaviour rather than the buyer's regret.",
    },
    {
      type: "list",
      items: [
        "Before the offer: title verification through the Dubai REST app, seller identity against the register, and for off-plan the project registration and escrow status.",
        "Before any reservation payment: broker card, company licence and the Trakheesi permit on the listing.",
        "Before signature: the cost stack assembled — the 4 percent transfer fee, trustee office fees typically AED 2,000 to AED 4,200 plus VAT, AED 580 in knowledge and innovation fees, and mortgage registration at 0.25 percent of the loan plus AED 290 where financed.",
        "Before transfer: re-verification of title and, for leased assets, the Ejari registration and the applicable Smart Rental Index bracket.",
        "After transfer: the building's Service Charge Index rate read into the model.",
      ],
    },
    {
      type: "p",
      text: "The pattern is re-verification at each money moment. Statuses change between offer and transfer: permits lapse, registrations move, and a check that was clean four weeks earlier is a historical fact rather than a current one. A buyer who re-runs the stack at each milestone pays for confirmation, which is the cheapest thing a Dubai transaction ever buys.",
    },
    {
      type: "p",
      text: "None of this is heavy lifting, and that is worth saying to readers arriving from markets where title insurance substitutes for verification. The Dubai framework puts the primary checks in the buyer's own hands, at no charge, through an official channel that also hosts the calculators and indexes the model needs. A control that costs minutes and nothing else is not a burden to be minimised; it is the highest-returning hour in the transaction.",
    },
    { type: "h2", text: "A Verification Calendar" },
    {
      type: "p",
      text: "The calendar below is illustrative — milestones are described by transaction stage rather than by dates, which vary deal by deal — but the discipline it encodes is fixed: no stage of a Dubai purchase should advance on checks that predate it.",
    },
    {
      type: "table",
      title: "Illustrative verification calendar by transaction stage",
      head: ["Stage", "Checks that must be current", "Cost of running them late"],
      rows: [
        ["Offer", "Title, seller identity, project registration", "Price set on unverified facts"],
        ["Reservation", "Broker card, licence, listing permit", "Monies paid to an unauthorised party"],
        ["Signature", "Full cost stack assembled", "The cash requirement discovered at the trustee appointment"],
        ["Transfer", "Re-verified title, Ejari and bracket", "Arrears or bracket surprises inherited with the asset"],
        ["Post-transfer", "Service Charge Index rate, tenancy registration", "A model built on assumptions rather than the indexed rate"],
      ],
    },
    {
      type: "p",
      text: "Reading the right-hand column downwards is the argument for the calendar in a single line: every late check converts a verification into a dispute. Institutions that operate the calendar as a standing control report a quieter benefit — counterparties learn early that verification is routine, which screens out the parties who would have objected to it. It also explains why the calendar survives contact with real deals: every row is a check the framework publishes, so it never depends on a counterparty's cooperation.",
    },
    { type: "h2", text: "When a Check Fails" },
    {
      type: "p",
      text: "A failed check is information, and the response should be proportionate rather than fatal. A permit that does not resolve pauses the enquiry until it does; a title discrepancy pauses the transaction and reopens identity verification; escrow status that cannot be confirmed ends an off-plan consideration outright, because project registration is the precondition that makes the sale lawful in the first place. The distinction worth holding onto is between checks a counterparty can cure and checks that describe a defect in the asset itself: the former tolerate a pause, the latter reprice the deal or end it.",
    },
    {
      type: "p",
      text: "Institutional buyers also assign the checks. Title and project verification sit with the acquisitions analyst; broker, card and permit checks sit with whoever controls counterparty onboarding; the recurring-cost lines sit with asset management after completion. Attaching each check to a named role with a deadline is what makes the checklist durable across people and quarters — a checklist that lives in one person's head retires when they do, and the next transaction inherits the gaps.",
    },
    {
      type: "p",
      text: "Escalation has a shape too. A check that fails once may be administrative; the same check failing after a second confirmation is a pattern, and patterns about counterparty behaviour are the most portable due-diligence output an investor can carry between transactions. The file records both the failure and the response, because a reviewer who later asks why the deal paused should find an answer rather than a memory.",
    },
    { type: "h2", text: "Keeping the Audit Trail" },
    {
      type: "p",
      text: "Verification that is not recorded did not happen, as far as any later reviewer can tell. Each check leaves an artifact — a calculator output, a permit resolution, a title confirmation — and a folder per transaction that holds them, dated, converts the checklist from personal discipline into an auditable control. For institutions reporting to boards or partners, that trail is what demonstrates the regulatory architecture described in this article was actually used rather than admired.",
    },
    {
      type: "p",
      text: "The trail also has a rhythm. Files reviewed at completion, and again after the first renewal or the first service-charge cycle, catch the gaps that emerge once the transaction stops being the centre of attention; a portfolio reviewed on that cadence arrives at every new deal with its controls already warm. The cost is a calendar entry. The alternative is reconstructing what was checked, by whom and when, from the memory of someone who has since moved on. The questions that follow take up the individual checks in more depth, from title verification through to the recurring-cost lines.",
    },
  ],

  "rera-offplan-buyer-protection": [
    { type: "h2", text: "Reading an Escrow Position as a Buyer" },
    {
      type: "p",
      text: "Escrow under Law No. 8 of 2007 is usually described from the developer's side: an account, a RERA-approved escrow agent, releases against certified progress. The buyer's side of the same mechanism is a set of questions worth asking at reservation — which account, held with which approved agent, and against what certification schedule. The answers belong in the sale and purchase agreement, where they convert escrow from a regulatory abstraction into a term the buyer can monitor across the construction period.",
    },
    {
      type: "p",
      text: "The monitoring is passive but real. Monies released against certified progress mean a project that stops building stops drawing, so the buyer's remaining exposure tracks what has actually been constructed rather than what has been promised. A buyer who knows the release schedule also reads construction updates intelligently: the question at each milestone is not whether the tower looks taller but whether the certification behind the latest release exists, and that question is answered from documents rather than from photographs.",
    },
    {
      type: "p",
      text: "What the buyer cannot see from outside — the account's balance, the release schedule in detail — matters less than it appears, because the framework's leverage does not depend on surveillance. The escrow requirement is written into the project's registration, the arrangement sits with an approved escrow agent outside the developer's own books, and the buyer's remedy for silence is to ask: registration status, escrow standing and the payment schedule are all confirmable before reservation through the same official channels that verify title. A buyer who collects those confirmations at reservation holds them for the whole construction period; a buyer who did not can still request them, though a late request carries weight it did not have on day one.",
    },
    { type: "h2", text: "Assignments: Selling Before Handover" },
    {
      type: "p",
      text: "A share of off-plan buyers exit before completion, and the framework gives that exit its own mechanics. An assignment transfers the sale and purchase agreement to a new buyer, and it runs on developer consent: the NOC, commonly priced between AED 500 and AED 5,000 depending on the developer plus any conditions attached, is the document that makes the transfer possible. On the registration side, the outgoing buyer's Oqood certificate is the recorded chain the assignment amends, which is why interim registration matters even to buyers who never intended to hold through completion.",
    },
    {
      type: "p",
      text: "The commercial arithmetic should be modelled before an assignment is attempted rather than after it is agreed. The seller carries the NOC cost, whatever conditions the developer attaches and the position of the 4 percent already paid at initial registration; the incoming buyer re-runs the verification sequence from project registration onward, because the protections described in this article attach to the registered position, not to the personality who holds it. Deals of this kind fail more often on unpriced clearance conditions than on price itself.",
    },
    {
      type: "p",
      text: "Timing shapes assignments as much as price. Consent sought early in the construction period meets a developer processing a known workflow; consent sought near completion competes with handover logistics, and conditions can widen accordingly. The seller's own account standing matters too: an assignment with unpaid instalments must clear with the developer first, and the deposit position should be documented so neither side carries the other's exposure. None of these issues appears in the headline price; all of them appear in the completion date.",
    },
    { type: "h2", text: "Red Flags Across the Lifecycle" },
    {
      type: "p",
      text: "The protection sequence is strong, but it presumes the buyer uses it. The flags below recur across off-plan purchases, and each is visible early enough to act on. The earlier the look, the cheaper the answer.",
    },
    {
      type: "list",
      items: [
        "A project that cannot be traced in DLD records at reservation — the point at which the enquiry ends rather than opens.",
        "Pressure to pay a reservation amount before the sale and purchase agreement reflects the escrow details.",
        "An Oqood certificate that does not arrive after initial registration, or terms that leave its cost ambiguous.",
        "Handover approached with unresolved snagging, when the buyer's leverage is at its widest and cheapest to use.",
        "Title registration left incomplete after handover, which leaves ownership recorded in an interim register only.",
      ],
    },
    {
      type: "p",
      text: "None of these flags requires specialist knowledge to spot; each requires only that someone looks. The cost of looking is an hour. The cost of not looking is measured against the full price of the unit.",
    },
    { type: "h2", text: "An Illustrative Payment Sequence" },
    {
      type: "p",
      text: "Payment structures differ by project and developer, so the sequence below is illustrative rather than prescriptive — it shows where the statutory costs land against a typical instalment pattern, using a hypothetical unit and round descriptions.",
    },
    {
      type: "table",
      title: "Illustrative off-plan cost sequence, hypothetical unit",
      head: ["Point in time", "Payment", "Basis"],
      rows: [
        ["Contract", "4 percent plus AED 1,050", "Oqood initial registration on the price"],
        ["Instalments", "Construction-linked amounts", "Paid per the agreement into the escrow structure"],
        ["Mid-construction exit", "AED 500 to AED 5,000", "Developer NOC for the assignment, plus conditions"],
        ["Handover", "AED 250", "Title deed issuance"],
        ["After title", "Recurring charges begin", "Service charges per the building's indexed rate"],
      ],
    },
    {
      type: "p",
      text: "Read as a whole, the sequence shows why off-plan cash-flow planning differs from a resale: the statutory 4 percent is paid at the start rather than at a transfer appointment, and the construction period carries the buyer's capital at a pace set by certification rather than by negotiation. The instalment pattern is also the one part of the sequence a buyer signs rather than follows, which is why the escrow stage is where a buyer's questions earn most. The questions that follow address the stages in turn, from registration checks through to what happens if construction stalls.",
    },
  ],

  "smart-rental-index-dubai-2025-2026": [
    { type: "h2", text: "A Worked Renewal, Line by Line" },
    {
      type: "p",
      text: "The index is easiest to understand on a single lease taken through its renewal. The table below walks a hypothetical apartment through the sequence, and every figure in it is illustrative: the unit is invented, and the live bracket for any real property comes only from the Dubai REST calculator. What the exercise shows is the shape of the process rather than any particular outcome.",
    },
    {
      type: "table",
      title: "Illustrative renewal sequence, hypothetical apartment",
      head: ["Step", "Input", "Result"],
      rows: [
        ["Registered rent", "The current Ejari contract", "The base the bracket applies to"],
        ["Index value", "Building classification for the unit", "The reference the gap is measured against"],
        ["Calculator output", "Unit details entered in Dubai REST", "The applicable bracket for this renewal"],
        ["Served renewal", "A rent inside the bracket", "A notice that holds on its documents"],
        ["Registration", "The renewed contract registered", "The base for the next cycle"],
      ],
    },
    {
      type: "p",
      text: "Two readings follow from the table. The first is that the registered rent, not the negotiated history, is the figure everything keys from, which is why registration discipline carries commercial weight rather than administrative weight. The second is that the sequence is closed: the output of one renewal is the input of the next, so an error in any year propagates forward until it is corrected. A framework that compounds both ways rewards the party that keeps its records straight from the first term onward.",
    },
    { type: "h2", text: "Landlord Strategy Under a Published Ceiling" },
    {
      type: "p",
      text: "A published bracket changes landlord behaviour in a specific way: it moves the margin from the renewal notice to the initial pricing. An owner who sets a new lease far below the index value donates the next cycle's headroom to the tenant, bounded by the bracket; an owner who prices at the index renews flat and keeps the calendar predictable. Between those poles sits the practical question of vacancy: a bracket-bounded increase is weighed against re-letting costs and void periods, and the index makes both sides of that comparison calculable in advance rather than after a negotiation.",
    },
    {
      type: "p",
      text: "Building condition re-enters through the back door. Because the reference is built on building classification, owners whose buildings classify well hold higher reference values, and the maintenance budget becomes part of the renewal arithmetic rather than a separate line. The index quietly links the capital plan to the rent roll: a tower that lets its services age is writing down its own reference value, and the renewal calendar will eventually say so.",
    },
    {
      type: "p",
      text: "The published ceiling also disciplines negotiation behaviour. A landlord who opens above the bracket is not testing the tenant's appetite; they are creating a document that fails, and tenants who understand that can respond to an inflated notice with the calculator output rather than with a counteroffer. The reverse holds too: a tenant who asks for a rent below the registered figure without cause is asking the owner to accept a position the index does not require, and the owner is entitled to decline. The bracket has not ended negotiation; it has narrowed the range within which negotiation is worth having.",
    },
    { type: "h2", text: "The Tenant's Verification Routine" },
    {
      type: "p",
      text: "Tenants gain as much from the framework as landlords, but only if they run a short routine at renewal rather than reacting to whatever arrives in the letterbox.",
    },
    {
      type: "list",
      items: [
        "Confirm the current contract is registered, and that the rent on it matches what is actually paid.",
        "Run the unit details through the Dubai REST calculator before responding to any notice.",
        "Compare the served increase with the bracket output, in writing, and keep the comparison.",
        "Register any agreed renewal so the new rent becomes the measured figure going forward.",
        "Keep payment records aligned to the registered rent throughout the term, not only near renewal.",
      ],
    },
    {
      type: "p",
      text: "The routine costs about an hour a year. Its alternative is discovering at the third payment that an excess has quietly become the registered base, carrying itself into every renewal that follows. Objecting early costs nothing; objecting late is a different conversation with a different forum.",
    },
    { type: "h2", text: "Renewal Misconceptions That Cost Money" },
    {
      type: "p",
      text: "Three readings of the framework recur, and all three are expensive. The first is that the 20 percent ceiling applies to every renewal: it applies only where the gap to the index value is wide enough to trigger the top bracket, and many renewals compute to a partial bracket or none at all. The second is that a landlord's asking rents in the district set the reference: the reference is the index value for the unit, built on building classification, not the neighbourhood's most optimistic listings. The third is that an unregistered increase is simply the new reality: until the contract is registered and the matter reaches the Rental Disputes Centre, an excess is a position with no document under it.",
    },
    {
      type: "p",
      text: "Timing produces its own errors. Because the index updates far more frequently than the tool it replaced, a bracket read last year is not the bracket that applies now, and renewal files that carry forward stale calculator outputs invite the same treatment as files with no output at all. The correction is trivial — re-run the calculation at each renewal — but it is easy to skip in a large portfolio, which is why the re-run belongs to the calendar rather than to memory. Teams that tie the refresh to the notice cycle avoid the entire class of stale-reference disputes.",
    },
    {
      type: "p",
      text: "The index rewards the party that runs the numbers, on either side of the table, and it does so at a cost of minutes. The questions below take up the calculator, the brackets and the edge cases readers raise most often.",
    },
  ],

  "trakheesi-permit-guide": [
    { type: "h2", text: "The Life of a Permit" },
    {
      type: "p",
      text: "A Trakheesi permit is not a standing licence; it attaches to a specific advertisement for a specific property, and it has a working life of its own. A permit issues through Dubai Land Department channels to a licensed brokerage, runs for a defined period, and lapses if the listing outlives it. Advertisements that run for months — a slow-moving unit, a re-listed tenancy — therefore need permit renewals just as they need price updates, and a number that was valid when the listing went live may be stale by the time a reader finds it.",
    },
    {
      type: "facts",
      title: "The two permit families",
      items: [
        { label: "Advertising permits", value: "Issued per listing, tying one advertisement to one property" },
        { label: "Activity permits", value: "Authorising a brokerage to operate and market within a specific building or development" },
        { label: "Issuer", value: "Dubai Land Department channels, to licensed brokerages" },
        { label: "Display rule", value: "The permit number appears on the listing itself" },
        { label: "Verification", value: "The number resolves to a licensed company and a licensed agent" },
      ],
    },
    {
      type: "p",
      text: "This is why verification is a present-tense exercise. The question is not whether the listing once carried a permit but whether the permit resolves today, against the same property and the same brokerage. Changes along the way — a new price, new photographs, a different agent's name — are the moments where an advertisement drifts out of registration with its permit, and the drift is invisible to a reader who checked only once at first sight.",
    },
    { type: "h2", text: "Permit Discipline Inside a Brokerage" },
    {
      type: "p",
      text: "For brokerages, permit management is an operational discipline with a direct enforcement shadow. Every live listing needs a current permit, every re-advertisement needs a fresh authorisation, and activity inside a development — the on-site marketing that covers a building or community — needs its own permit separate from the listings themselves. Brokerages that scale this manually accumulate gaps; those that run permit status against their listing inventory as a standing report keep the gaps visible before a regulator or a counterparty finds them.",
    },
    {
      type: "p",
      text: "The stakes sit in two places. RERA can suspend broker cards for violations, so an advertising lapse lands on named individuals rather than only on the firm. And counterparty screening increasingly reads permit hygiene as a proxy for operational hygiene generally: a brokerage that cannot keep its advertisements registered is telling the market something about its file discipline everywhere else. The reporting cost of a standing permit report is trivial; the alternative is discovering the gaps through enforcement correspondence.",
    },
    {
      type: "p",
      text: "Renewal and re-advertisement are where discipline actually erodes. A listing refreshed with new photographs is a new advertisement in the eyes of the permit system, and a brokerage that treats the original permit as durable accumulates drift one edit at a time. The fix is unglamorous: permit status reviewed whenever a listing materially changes, and an owner for the process — a named role, however small the shop — who can answer how many live listings lack a current number. That question has a definite answer at any moment, which is precisely why it is safe to ask.",
    },
    { type: "h2", text: "Enforcement: When Listings Run Outside the System" },
    {
      type: "p",
      text: "A listing without a permit is not merely non-compliant; it is unverifiable, and the difference is what enforcement acts on. Unpermitted advertising cannot be traced to a licensed company or agent, which is precisely the property phantom inventory relies on: units that do not exist, prices that are not real, and counterparties who collect enquiries before disappearing. The permit system attacks that pattern at the listing layer, and the tools behind it — permit refusal, lapse, and the suspension of the cards that let an agent practise — aim at the incentive rather than the instance.",
    },
    {
      type: "p",
      text: "For the reader, the practical version is simpler than the regulatory one. A market where every legitimate listing carries a resolvable number is a market where the absence of a number is itself the finding: no further diligence is needed to decline the enquiry. That symmetry — one number, one lookup, one decision — is what makes the permit system usable at the speed the market actually moves.",
    },
    {
      type: "p",
      text: "Enforcement specifics are best left qualitative here — the sanctions and their scaling sit with the regulator — but the direction is consistent: the listing layer is protected because every other layer reads from it. A buyer underwriting a transaction, a bank securing a mortgage and a tenant activating utilities all touch records that upstream advertising errors can contaminate, and the permit system is the cheapest point in the chain to stop them.",
    },
    { type: "h2", text: "A Sixty-Second Verification Routine" },
    {
      type: "p",
      text: "The check below runs in under a minute and filters most enquiry risk before any contact details change hands. It is worth running identically every time, because the routine only protects when it is habitual. Read once, the list below is obvious; applied every time, it is a filter.",
    },
    {
      type: "list",
      items: [
        "Read the permit number on the listing and confirm it is present, legible and matches the property shown.",
        "Confirm the brokerage identity and the named agent behind the advertisement.",
        "Resolve the permit through official channels rather than accepting it at face value.",
        "Note whether the number covers advertising or development-level activity, which are different authorisations.",
        "Walk away from any listing where the number is absent, blurred or described as coming later.",
      ],
    },
    {
      type: "p",
      text: "Permit checks reward the reader who treats the number as the entry point to the whole regulatory stack rather than as decoration on a page. The questions below cover the details that come up most often before an enquiry is made.",
    },
  ],

  "what-is-rera-dubai-guide": [
    { type: "h2", text: "How a Rule Travels From Instrument to Enforcement" },
    {
      type: "p",
      text: "The agency's rules are easiest to follow by tracing one instrument end to end. Take the escrow regime: Law No. 8 of 2007 requires every developer selling off-plan to open a project-specific escrow account with a RERA-approved escrow agent; registration of the project with the Dubai Land Department is the precondition that makes selling lawful; and releases from the account run against certified construction progress. A buyer, an escrow agent and a regulator all read the same chain from different ends, and the enforcement question — was this release certified — is answerable from records that already exist rather than from reconstruction.",
    },
    {
      type: "p",
      text: "The same pattern holds across the stack. Ejari makes every tenancy contract a registered object; the Smart Rental Index measures registered rents against building-classified reference values; Trakheesi ties every advertisement to a licensed firm and a licensed individual. Each instrument converts a market behaviour into a record, and each record is a hook enforcement can act on without new machinery. That conversion of conduct into registry entries is the agency's characteristic method, and it is why Dubai's compliance checks tend to look like lookups.",
    },
    {
      type: "p",
      text: "Tracing the chain also explains how the framework grows. The instruments arrived at different moments, and each addition closes a gap the registry made visible: escrow answered the diversion of buyer monies, the index answered renewal disputes priced to negotiating asymmetry, permits answered the listing layer's anonymity. A framework built this way accretes rather than resets, because new instruments read from the same records the old ones wrote. That is why institutional diligence in Dubai is cumulative as well — verification run years ago answers a smaller share of today's questions than verification run today, but it never has to be repeated from zero; the register remembers.",
    },
    { type: "h2", text: "One Registry, Many Instruments" },
    {
      type: "p",
      text: "The architecture's distinguishing feature is that the instruments share a substrate: the DLD register. That is what makes the market auditable in a way fragmented regimes are not, and it is why the summary below reads as a single system rather than a list of unrelated rules.",
    },
    {
      type: "facts",
      title: "The shared-substrate effect",
      items: [
        { label: "Title", value: "Registered with DLD, verified through the Dubai REST app" },
        { label: "Tenancies", value: "Ejari registration mandatory for every contract, anchoring utilities activation" },
        { label: "Rents", value: "Measured by the Smart Rental Index against the registered figure, brackets from 0 to 20 percent" },
        { label: "Advertising", value: "Trakheesi permits displayed on listings, tied to licensed firms and agents" },
        { label: "Off-plan", value: "Project registration precedes lawful sales; escrow under Law No. 8 of 2007 holds buyer monies" },
        { label: "Disputes", value: "The Rental Disputes Centre adjudicates, reading the same registered records" },
      ],
    },
    {
      type: "p",
      text: "Reading the summary vertically shows the lifecycle a Dubai asset passes through — registered, leased, indexed, advertised, built, adjudicated — with the same registry underneath each step. Reading it horizontally shows the participant map: owners, tenants, brokers, developers and the judiciary each appear once, and each appears attached to an instrument rather than to a promise. That is the practical meaning of legibility: every participant's obligations are written somewhere the participant can be checked against.",
    },
    {
      type: "p",
      text: "For an institution, the practical consequence is verification economics. One app, Dubai REST, surfaces title, tenancy, index and service-charge data because all of it grows from the same root register; a framework with separate registers per instrument would price the same assurance far higher. Deep registers also compound: every additional transaction enriches the data the next verification reads, which is a form of infrastructure that private duplication cannot easily reproduce.",
    },
    { type: "h2", text: "The Enforcement Toolkit" },
    {
      type: "p",
      text: "RERA's enforcement power is mostly the power to unmake authorisations, and the levers are worth enumerating because each acts on a different participant.",
    },
    {
      type: "list",
      items: [
        "Broker card suspension, removing an individual from lawful practice.",
        "Permit refusal and lapse, removing inventory from lawful advertising.",
        "Escrow conditions, constraining how a project's accounts operate during construction.",
        "Project registration itself, without which sales cannot lawfully begin.",
      ],
    },
    {
      type: "p",
      text: "None of these requires a court: they operate on the authorisation layer the agency itself controls, which is why compliance in Dubai is less about defending against penalties than about staying inside a system that can switch the lights off per participant. The judicial layer sits deliberately beside this toolkit rather than inside it. The Rental Disputes Centre adjudicates tenancy matters as a judicial authority, and contested outcomes can travel onward, but the day-to-day force of the framework is administrative. Institutions should read the design as one built for speed: the regulator acts on authorisations quickly, and the courts are reserved for contested facts.",
    },
    { type: "h2", text: "What RERA Does Not Reach" },
    {
      type: "p",
      text: "The agency's perimeter is worth stating as precisely as its remit. Inside the Dubai International Financial Centre, a separate English-law system applies and freeholds register with the DIFC Registrar of Real Property, so RERA's instruments bind the wider market rather than the centre. Across the federation, each emirate runs its own authorities — Abu Dhabi's designated investment zones, Sharjah's long-term usufruct in defined areas — and Dubai's framework travels with the emirate's border rather than the country's. Even inside Dubai, adjudication is separated from regulation, and custody of title sits with the department the agency serves. Perimeter questions are also planning questions: a verification sequence built for one jurisdiction does not transfer by renaming, and the checks that travel well are the ones every authority shares. Mapping the perimeter is what stops an investor from importing Dubai assurances into a jurisdiction that never issued them.",
    },
    {
      type: "p",
      text: "The questions below take up the boundaries and the instruments in the detail readers most often need.",
    },
  ],

  "budgeting-dubai-purchase-fees-guide": [
    { type: "h2", text: "Two Worked Totals" },
    {
      type: "p",
      text: "The stage table above becomes a budget the moment it is applied to a price. The two cases below are illustrative — round figures on a hypothetical resale, cash and financed — chosen to show how the statutory lines stack rather than to price any specific transaction. Actual amounts follow the trustee band, the loan terms and the agreement reached in each deal.",
    },
    {
      type: "table",
      title: "Illustrative statutory cost stack, hypothetical AED 2,000,000 resale",
      head: ["Line", "Cash purchase", "Financed at 70 percent loan"],
      rows: [
        ["DLD transfer fee, 4 percent", "AED 80,000", "AED 80,000"],
        ["Trustee office fee", "Within the AED 2,000 to AED 4,200 band, plus VAT", "Same band, plus VAT"],
        ["Knowledge and innovation fees", "AED 580", "AED 580"],
        ["Mortgage registration", "Not applicable", "0.25 percent of AED 1,400,000, plus AED 290"],
        ["Title deed", "AED 250", "AED 250"],
      ],
    },
    {
      type: "p",
      text: "The financed column adds one line and changes the timing arithmetic too: the mortgage registration charge falls due at the same appointment as the transfer fee, so the financed buyer's transfer-day requirement is the larger of the two. Agency commission sits outside the statutory stack and is set in the brokerage agreement, but it belongs in the same budget group because it usually settles in the same window. A buyer who models only the 4 percent headline has budgeted for the largest line and none of the company it keeps.",
    },
    { type: "h2", text: "Who Pays Which Line" },
    {
      type: "p",
      text: "Dubai has working conventions on the allocation of costs, and a buyer who knows which lines default to which side is negotiating from the standard position rather than from a guess. The 4 percent transfer fee is conventionally a buyer-side cost. Agency commission is typically paid by both sides under separate agreements, though practice varies deal by deal. The NOC on developer-managed communities is generally arranged and settled by the seller, since the clearance is theirs to obtain, with the cost sometimes negotiated across the table. The seller also clears service charge arrears before transfer, because outstanding charges block the developer's clearance and surface at the least convenient moment in the calendar.",
    },
    {
      type: "p",
      text: "None of these conventions is a statute, which is the point of naming them: the statutory lines are fixed, the commercial lines are negotiable, and a budget that does not separate the two will misprice the negotiation as well as the transaction. The convention column is also where deals quietly differ, so the allocation should be written into the agreement rather than assumed from the last transaction.",
    },
    {
      type: "p",
      text: "Sellers carry their own version of the ledger, and buyers should know it exists because it explains delays more often than it explains price. An existing mortgage must be settled or formally handled before title can move; the seller's share of commission is agreed separately; and any administrative line attached to early loan settlement belongs to the seller's budget rather than the buyer's. A seller who has not started the clearance conversation is a seller whose completion date is negotiable, whatever the contract says — which is a reason to ask about the seller's preparation early, and to hear the answer precisely.",
    },
    { type: "h2", text: "Cash-Flow Timing at the Trustee Appointment" },
    {
      type: "p",
      text: "The trustee appointment concentrates most of the statutory stack into a single day, and that concentration is the budgeting event of the transaction. Transfer fees, the office fee within its band, the knowledge and innovation contribution, mortgage registration where financed and the deed issuance all fall due around the appointment, alongside any balance of price moving that day. A buyer who has modelled only the headline fee arrives with a shortfall that delays registration — and delay has its own costs, from holding costs on bridged positions to renegotiation risk if the seller's plans were priced to a specific completion date.",
    },
    {
      type: "p",
      text: "The practical rule is to size the transfer-day requirement as the full statutory block plus the price balance, less any deposit monies already paid against the agreement, and to hold that figure liquid well before the appointment. Deposits deserve their own line in the model: they are agreed at offer, held against completion and applied at transfer, and the trustee process assumes they exist and are documented. Cash-flow planning for a Dubai purchase is therefore less about the total than about the date the total concentrates.",
    },
    {
      type: "p",
      text: "Financing adds a second calendar to reconcile. The loan offer, the property valuation and the trustee appointment all have to line up inside the completion window the agreement sets, and the bank's conditions — salary evidence, aged documents, a valuation visit — each take their turn in the queue. A buyer who starts the financing conversation when the offer is agreed, rather than when it is accepted, gives those steps the room they quietly need.",
    },
    { type: "h2", text: "Edge Cases That Move the Total" },
    {
      type: "p",
      text: "A handful of situations move the standard stack, and each is cheap to anticipate once named.",
    },
    {
      type: "list",
      items: [
        "A mortgaged property being sold, where the seller's existing loan must be settled or transferred before title can move.",
        "A first home valued above the AED 5 million loan-to-value threshold, where resident financing limits step down and the equity requirement rises.",
        "An off-plan resale before handover, where the 4 percent has already been paid at initial registration and the assignment runs on the developer's NOC instead.",
        "Land transactions, where the AED 100 plot map line joins the stack.",
        "Joint purchases by multiple buyers, where the registration lines follow the title structure agreed at offer.",
      ],
    },
    {
      type: "p",
      text: "The stack itself is stable; the variations around it are knowable in advance, and knowing them is what keeps the trustee appointment an administrative milestone rather than a surprise. Anticipation, here as everywhere in the process, is cheaper than the appointment it protects. The questions below cover the points buyers raise most often between offer and appointment.",
    },
  ],

  "dld-service-charge-index": [
    { type: "h2", text: "Approved Rate Versus Actual Spend" },
    {
      type: "p",
      text: "The index publishes an approved rate, and the building spends real money — the two are related but not identical, and the gap between them is where audit work lives. An approved rate anchors what the building's service charge regime is set at; the owner's statements show what was actually billed and, in the detail, what the money bought. Reading the two together is more informative than reading either alone: a building billed at its indexed rate with visibly declining services is telling a different story from one billed at the indexed rate with a rising maintenance standard, and both differ from a building billing above its approved rate, which deserves a direct question before it deserves a purchase.",
    },
    {
      type: "p",
      text: "The reconciliation is mechanical. Multiply the indexed rate by the unit's area to fix the expected annual charge, compare the owner's statements against that figure, and treat every deviation as a question rather than a rounding matter. Deviations cluster around special assessments, one-off works and reserve contributions — items the index does not carry — so the audit is not an accusation; it is a way of finding out which costs recur and which were events. The distinction matters because recurring deviations belong in the yield model and one-off events belong in the negotiation.",
    },
    { type: "h2", text: "Service Charges at Acquisition" },
    {
      type: "p",
      text: "Between agreement and transfer, service charges move from an underwriting input to a transaction condition. Arrears must be cleared for the developer's NOC to issue in managed communities, so unpaid charges stall the clearance and, with it, the transfer calendar. The buyer's file should therefore include the charge account's position in writing, and the items below are the working set.",
    },
    {
      type: "list",
      items: [
        "Amounts billed to date and amounts paid, confirmed in writing by the seller or the management.",
        "Any arrears, and the side that settles them before transfer.",
        "The billing basis the seller has been using, so the first invoice lands as expected.",
        "Any approved works programme that will bill during the first year of ownership.",
        "The indexed rate for the building, pulled fresh rather than quoted from memory.",
      ],
    },
    {
      type: "p",
      text: "The acquisition moment also fixes the buyer's first-year assumption. Charges billed in arrears or in instalments can leave a new owner meeting a half-year's bill shortly after handover, and a building with a works programme approved mid-year can hand the incoming owner a share of it. The indexed rate sets the anchor; the statements set the calendar; both belong in the cash-flow model before completion rather than after it. Read together they also tell the buyer when to be uneasy: an indexed rate quoted from memory, a statement that will not be produced, an arrears figure that changes between enquiry and contract.",
    },
    { type: "h2", text: "How a Building's Charge Travels Over Time" },
    {
      type: "p",
      text: "Service charges are not stationary. Buildings age, equipment cycles, and the staffing and amenity model a community chooses can be revised by its management; the approved rate follows this story rather than leading it. A tower in its first years may carry a charge near the bottom of its category as original equipment performs; a decade on, the same building may sit a band higher as plant is replaced and common areas are reworked. None of this is mismanagement by itself — it is the cost of keeping a building the classification it was sold with — but it is a trend the index makes visible, and a trend is what a multi-year hold underwrites.",
    },
    {
      type: "p",
      text: "The portfolio-level read is the same discipline repeated. Comparing indexed rates across candidate buildings is a snapshot; re-reading them across the hold is the trend line that decides whether a net yield underwritten at purchase survives the building's second decade. Investors who log the indexed rate at acquisition, and again at each refinement of the model, give themselves that line almost for free.",
    },
    {
      type: "p",
      text: "Trend reading also has a comparative use. A building whose indexed rate rises faster than its peer set is either investing ahead of its neighbours or repairing behind them, and the difference between the two shows up in the works programme and in the classification over time. Neither direction is automatically wrong; both are priceable, and the index is what makes them visible early enough to price. That visibility is worth having before the offer, because a charge on a rising trend is a different underwriting problem from a charge that has settled.",
    },
    { type: "h2", text: "An Illustrative Net-Yield Comparison" },
    {
      type: "p",
      text: "The yield effect of service charges is easiest to see on two hypothetical apartments with identical rents in differently classified buildings. The figures below are illustrative and round; the live rates come from the index for the specific buildings.",
    },
    {
      type: "table",
      title: "Illustrative net-yield bridge, hypothetical identical rents",
      head: ["Line", "Building A", "Building B"],
      rows: [
        ["Annual rent", "AED 110,000", "AED 110,000"],
        ["Indexed service charge", "AED 12 per sq ft", "AED 26 per sq ft"],
        ["Annual charge on 1,000 sq ft", "AED 12,000", "AED 26,000"],
        ["Charge as a share of rent", "About 11 percent", "About 24 percent"],
        ["Effect on the bridge", "The narrower deduction", "The wider deduction"],
      ],
    },
    {
      type: "p",
      text: "The table's point is not the specific percentages but the spread: two assets that look interchangeable at gross level diverge visibly once the indexed rates are applied, and the divergence repeats every year of the hold. The index earns its place in the workflow by making that comparison official rather than anecdotal. Nothing in the bridge requires a site visit; both lines are pullable before the first viewing, which is why the index belongs at the top of the funnel rather than the bottom. The questions below take up the reading and reconciliation points readers raise most often.",
    },
  ],
};
