/* ————————————————————————————————————————————————
   MURIVEST UAE — TRANSACTION INTELLIGENCE MODEL
   Educational workflow for how a commercial property
   transaction actually proceeds, what the standard Dubai
   brokerage documents are, and how transaction conditions,
   costs and off-plan protections are structured.

   Editorial discipline:
   - Fee figures are confined to the sourced fact sheet
     (scripts/research_facts.md) and are tagged with their
     emirate, their source and their last review date.
     Rates are emirate- and time-specific; nothing here is
     a universal rate.
   - Form A, Form B and Form F are Dubai brokerage and
     transaction documents associated with DLD/RERA
     processes. They are not Murivest-created substitutes.
   ———————————————————————————————————————————————— */

export const COSTS_REVIEW_DATE = "24 November 2026";

export const COSTS_STANDING_NOTE =
  "Rates below are Dubai Land Department figures for the Dubai emirate unless stated otherwise. They are not universal: every emirate maintains its own registration authority and fee schedule, and schedules change. Verify the applicable rate against the relevant authority at the time of any transaction.";

/* §5 — Transaction stages */

export type TransactionStage = {
  stage: string;
  title: string;
  body: string;
};

export const TRANSACTION_STAGES: TransactionStage[] = [
  {
    stage: "01",
    title: "Investment criteria",
    body: "The engagement starts with written criteria: asset class, emirate, income requirements, holding period, financing intention and risk boundaries. Criteria discipline is what keeps the search institutional rather than opportunistic.",
  },
  {
    stage: "02",
    title: "Initial client engagement",
    body: "Scope, confidentiality and the applicable engagement terms are established before any asset is discussed. KYC verification precedes the release of confidential information, and no mandate is implied by an enquiry alone.",
  },
  {
    stage: "03",
    title: "Client due diligence",
    body: "Where required, the client's own verification — identity, source-of-funds readiness, financing pre-assessment — is completed early, because lenders and registration authorities will require it downstream.",
  },
  {
    stage: "04",
    title: "Asset identification",
    body: "Assets are screened against the written criteria using registered data wherever it exists, and asking-market material is treated as intention, not evidence.",
  },
  {
    stage: "05",
    title: "Verification of seller and intermediary authority",
    body: "The seller's authority to dispose is verified, and any intermediary's mandate is confirmed in writing. A transaction contracted with a party who lacks authority fails at registration, late.",
  },
  {
    stage: "06",
    title: "Title and ownership checks",
    body: "Title is verified against the emirate's official register — in Dubai through Dubai Land Department channels such as the title deed verification service and the Dubai REST application — together with ownership restrictions and encumbrances.",
  },
  {
    stage: "07",
    title: "Lease and tenancy verification",
    body: "Existing tenancies are verified against registered contracts — in Dubai, Ejari registration — including rent, term, deposits and any renewal position, because occupied assets transfer with their leases.",
  },
  {
    stage: "08",
    title: "Financial due diligence",
    body: "Rental income, service charges, operating expenses, arrears and deposits are reconciled against evidence — leases, invoices, statements — and the income model is rebuilt rather than accepted.",
  },
  {
    stage: "09",
    title: "Technical and engineering due diligence",
    body: "Building condition, structure, mechanical systems, maintenance history and deferred capex are inspected and costed, because technical liabilities transfer with the asset.",
  },
  {
    stage: "10",
    title: "Legal due diligence",
    body: "Permitted use, planning approvals, disputes, encumbrances, mortgage position and the contractual pack are reviewed by qualified counsel. Software checklists do not constitute legal review.",
  },
  {
    stage: "11",
    title: "Indicative offer",
    body: "The offer states price, payment terms, conditions precedent and timelines. Under the Differential Underwriting discipline, the offer is tested against the downside scenario before it is signed, not after.",
  },
  {
    stage: "12",
    title: "Applicable brokerage and contractual documentation",
    body: "Where brokerage documentation applies, the emirate's standard forms are used — in Dubai, the DLD/RERA-related Form A, Form B and Form F framework described below. Documents are completed as the official process requires, never substituted.",
  },
  {
    stage: "13",
    title: "Sale and purchase agreement",
    body: "The sale and purchase agreement records the transaction conditions: price, deposit, payment schedule, completion date, transfer conditions, default and cancellation provisions, and the treatment of any existing tenancy.",
  },
  {
    stage: "14",
    title: "Payment and completion",
    body: "Funds move against completion mechanics agreed in the contract — deposits held or released, mortgage discharge where applicable, and handover conditions satisfied. Payment evidence is retained for registration.",
  },
  {
    stage: "15",
    title: "Transfer and registration",
    body: "Ownership passes at registration, not at signature. In Dubai the transfer is executed through the Dubai Land Department or a registration trustee, fees are settled, and the new title deed issues. Until registration, the buyer holds contractual rights only.",
  },
  {
    stage: "16",
    title: "Post-acquisition administration",
    body: "Service charge registration, utility accounts, tenancy administration, insurance and the asset-management plan are transferred to the new ownership. The underwriting file is closed with actuals against assumptions.",
  },
];

/* §5 — Dubai standard contracts */

export type StandardForm = {
  code: string;
  name: string;
  purpose: string;
};

export const DUBAI_STANDARD_FORMS: StandardForm[] = [
  {
    code: "Form A",
    name: "Broker agreement between seller and brokerage",
    purpose:
      "The contractual agreement through which a seller appoints a brokerage to market a property in Dubai. It records the mandate, the commission and the authority to advertise, and it anchors the permit under which the listing may be published.",
  },
  {
    code: "Form B",
    name: "Broker agreement between buyer and brokerage",
    purpose:
      "The equivalent appointment on the buyer side. It records the buyer's engagement of a brokerage, its commission and the scope of the search, so that representation is documented before offers are made.",
  },
  {
    code: "Form F",
    name: "Sale contract between buyer and seller (commonly the MOU)",
    purpose:
      "The agreement between buyer and seller — commonly known in the market as the Memorandum of Understanding — recording price, deposit, payment schedule, transfer date and the conditions under which the transaction completes or is cancelled.",
  },
];

export const DUBAI_FORMS_NOTE =
  "Form A, Form B and Form F are Dubai brokerage and transaction documents associated with Dubai Land Department and Real Estate Regulatory Agency processes. They are not Murivest-created substitutes, and they are not presented as legal advice. The appropriate documents and process depend on the transaction, the emirate and the parties' appointments; obtain independent professional advice before executing any contract.";

/* §5 — Property due diligence checklist */

export type ChecklistItem = {
  item: string;
  group: "Ownership" | "Tenancy and income" | "Building and use" | "Completion";
};

export const DD_CHECKLIST_GROUPS: { name: ChecklistItem["group"]; description: string }[] = [
  {
    name: "Ownership",
    description: "Who owns, who can sell, and what is registered against the title.",
  },
  {
    name: "Tenancy and income",
    description: "What income transfers with the asset and what it truly nets.",
  },
  {
    name: "Building and use",
    description: "What the asset physically is and what it is permitted to be.",
  },
  {
    name: "Completion",
    description: "What must be true on the day funds move.",
  },
];

export const DD_CHECKLIST: ChecklistItem[] = [
  { item: "Title deed and registered owner", group: "Ownership" },
  { item: "Seller authority to dispose", group: "Ownership" },
  { item: "Property identification against the register", group: "Ownership" },
  { item: "Ownership restrictions applicable to the buyer profile", group: "Ownership" },
  { item: "Encumbrances registered against the title", group: "Ownership" },
  { item: "Mortgage position and discharge mechanics", group: "Ownership" },
  { item: "Existing tenancy contracts and registration status", group: "Tenancy and income" },
  { item: "Rental income evidence and arrears position", group: "Tenancy and income" },
  { item: "Security deposits held and transferability", group: "Tenancy and income" },
  { item: "Service charges — rates, arrears and approved index", group: "Tenancy and income" },
  { item: "Maintenance liabilities and history", group: "Building and use" },
  { item: "Outstanding utilities position", group: "Building and use" },
  { item: "Building condition and structural issues", group: "Building and use" },
  { item: "Permitted use under planning and zoning", group: "Building and use" },
  { item: "Planning approvals and outstanding violations", group: "Building and use" },
  { item: "Outstanding disputes involving the asset", group: "Building and use" },
  { item: "Transfer requirements for this emirate and asset", group: "Completion" },
  { item: "Completion conditions and payment mechanics", group: "Completion" },
  { item: "Handover and possession position", group: "Completion" },
  { item: "Documentation retained for registration", group: "Completion" },
];

export const DD_STATUS_MODEL: { status: string; meaning: string }[] = [
  { status: "Verified", meaning: "Confirmed against primary evidence — the register, the executed document or the issuing authority. Evidence is filed." },
  { status: "Pending", meaning: "Required, but not yet evidenced. The item blocks reliance until it moves to Verified." },
  { status: "Not applicable", meaning: "Documented as not relevant to this asset and transaction, with the reason recorded." },
  { status: "Unable to verify", meaning: "The item could not be evidenced. The transaction proceeds, if at all, with the risk priced or the condition excluded." },
];

export const DD_STATUS_NOTE =
  "A checklist is a control instrument, not a conclusion. No property is treated as fully verified merely because a brochure, a listing or an uploaded document contains the relevant information; verification means primary evidence, filed. The controlled checklist is issued per transaction through the private client desk.";

/* §6 — Transaction conditions */

export type ConditionRow = {
  condition: string;
  body: string;
};

export const TRANSACTION_CONDITIONS: ConditionRow[] = [
  {
    condition: "Purchase price and deposit",
    body: "The contract records the price and the deposit — commonly paid on signing of the sale contract and held against completion under the mechanism the parties agree. Deposit forfeiture and refund triggers are contractual; read them before signing, not at default.",
  },
  {
    condition: "Payment schedule",
    body: "For secondary transactions the schedule is typically deposit against completion; for off-plan it follows construction-linked milestones under the registered contract. Each payment's trigger should be objective and evidenced.",
  },
  {
    condition: "Completion date",
    body: "The contract fixes the completion and transfer date and what happens on delay. A completion date without a consequence clause is an aspiration, not a term.",
  },
  {
    condition: "Transfer conditions",
    body: "Registration through the emirate's channel — in Dubai, the Dubai Land Department or a registration trustee — with fees settled and mortgage discharge, where applicable, completed on or before transfer.",
  },
  {
    condition: "Mortgage release",
    body: "Where the asset is mortgaged, the discharge or substitution mechanics are agreed in advance: who clears the mortgage, against what evidence, and how the funds are applied at completion.",
  },
  {
    condition: "Seller obligations",
    body: "Clear title, disclosed encumbrances, settled service charges and utility position, delivery of documents required for registration, and handover in the agreed state.",
  },
  {
    condition: "Buyer obligations",
    body: "Payment per the schedule, provision of documents required for registration and financing, and acceptance procedures exercised on the agreed timelines.",
  },
  {
    condition: "Handover and vacant possession",
    body: "The contract states what is delivered: vacant possession or subject to existing tenancy. Vacant possession means no occupiers and no undisclosed occupant claims; tenanted transfer means the leases transfer intact.",
  },
  {
    condition: "Existing tenancy",
    body: "Tenanted assets transfer with their leases. The verification of registered tenancy contracts — in Dubai, Ejari — is a pre-contract item, and the buyer inherits the landlord's position, including any renewal or disputes exposure.",
  },
  {
    condition: "Default",
    body: "Default clauses define the cure period and the consequences for each party. Institutional practice prices the default scenario before signature rather than negotiating it after breach.",
  },
  {
    condition: "Cancellation",
    body: "Cancellation provisions define who may withdraw, on what notice, and what portion of the deposit or price is forfeited or refunded. Off-plan cancellation runs under the emirate's regulatory framework, not only the private contract.",
  },
  {
    condition: "Dispute resolution",
    body: "The contract records the competent forum — in Dubai, tenancy matters sit with the Rental Disputes Centre, while other property disputes follow the emirate's courts — and governing law. Confirm the forum before signing.",
  },
];

/* §6 — Financial costs, structured and source-tagged */

export type CostRow = {
  item: string;
  charge: string;
  emirate: string;
  source: string;
  note?: string;
};

export const TRANSACTION_COSTS: CostRow[] = [
  {
    item: "Title transfer fee (secondary sale)",
    charge: "4 per cent of the sale price",
    emirate: "Dubai",
    source: "Dubai Land Department",
    note: "Paid to the DLD at transfer.",
  },
  {
    item: "Registration trustee office fee",
    charge: "AED 2,000–4,200 + VAT (band by value), plus AED 580 knowledge and innovation fees combined, typical on secondary transfers",
    emirate: "Dubai",
    source: "Dubai Land Department",
  },
  {
    item: "Title deed issuance / land plot map",
    charge: "AED 250 title deed; AED 100 land plot map",
    emirate: "Dubai",
    source: "Dubai Land Department",
  },
  {
    item: "Off-plan initial registration (Oqood)",
    charge: "4 per cent of the price at initial registration + AED 1,050 administration",
    emirate: "Dubai",
    source: "Dubai Land Department",
    note: "Sometimes covered by the developer; verify who pays in the contract.",
  },
  {
    item: "Mortgage registration",
    charge: "0.25 per cent of the loan amount + AED 290",
    emirate: "Dubai",
    source: "Dubai Land Department",
  },
  {
    item: "Ejari tenancy registration",
    charge: "AED 100 + AED 10 knowledge + AED 10 innovation, plus service partner fees; Dubai REST about AED 155 excluding VAT; trustee offices about AED 219.75 including VAT",
    emirate: "Dubai",
    source: "Dubai Land Department",
  },
  {
    item: "Developer no-objection certificate (NOC)",
    charge: "Commonly AED 500–5,000 depending on developer, plus refundable deposits",
    emirate: "Dubai",
    source: "Developers / managing agents",
    note: "Applies to resale cases where the developer's clearance is required before transfer.",
  },
  {
    item: "Housing fee (rented residential)",
    charge: "5 per cent of annual rent, on the DEWA bill",
    emirate: "Dubai",
    source: "Dubai Municipality housing fee",
    note: "Recurring cost on rentals, not a transfer fee.",
  },
  {
    item: "Value added tax",
    charge: "5 per cent standard rate; residential rent exempt; first supply of new residential property zero-rated within three years of completion",
    emirate: "Federal",
    source: "Federal Tax Authority",
  },
  {
    item: "Corporate tax",
    charge: "9 per cent on taxable profits above AED 375,000; free-zone qualifying income may be treated differently, subject to conditions",
    emirate: "Federal",
    source: "Federal Tax Authority",
  },
];

export const COSTS_NOTE =
  "Costs marked as typical are market-typical, not fixed. Agency commission, legal expenses, mortgage arrangement fees and valuation fees are set by the parties' own appointments and the lenders' schedules, and are therefore stated per transaction rather than as universal rates. Verify every figure against the issuing authority at the time of the transaction.";

/* §6 — Off-plan module */

export type OffPlanTopic = {
  topic: string;
  body: string;
};

export const OFF_PLAN_TOPICS: OffPlanTopic[] = [
  {
    topic: "Developer and project registration",
    body: "In Dubai, every developer selling off-plan must be registered, and every off-plan project must be registered with the Dubai Land Department before sales. Unregistered sales sit outside the protective framework; registration status is a first-day check.",
  },
  {
    topic: "Escrow accounts",
    body: "Law No. 8 of 2007 requires every developer selling off-plan in Dubai to open a project-specific escrow account with a RERA-approved escrow agent. Buyer funds sit against the project, and release follows construction progress certification.",
  },
  {
    topic: "Construction progress and payment milestones",
    body: "Payment plans are construction-linked: each milestone is triggered by certified progress, not by calendar dates. Milestones should be read against the escrow release mechanics, because the two are designed to mirror each other.",
  },
  {
    topic: "Contractual completion and delays",
    body: "The registered contract fixes the completion date and the delay consequences. Delay provisions — grace periods, liquidated amounts, cancellation rights — are contractual; verify them in the agreement rather than in marketing material.",
  },
  {
    topic: "Cancellation and refunds",
    body: "Cancellation of an off-plan contract runs under the emirate's regulatory framework as well as the contract. Refund entitlements on cancellation follow the contract and the applicable regulation; treat marketing promises as non-contractual until documented.",
  },
  {
    topic: "Assignment and resale restrictions",
    body: "Assignment of an off-plan contract before handover is possible only where the contract and the developer's process allow it, typically with developer consent and fees. Resale restrictions and permitted assignment windows must be verified per project.",
  },
  {
    topic: "Handover and defects",
    body: "Handover delivers the unit against the agreed specification, and defect liability follows the applicable framework and the registered contract. Warranty durations and defect remedies should be verified against the contract and the emirate's regulations at the time of purchase.",
  },
];

export const OFF_PLAN_NOTE =
  "This module is educational. Off-plan protections depend on the emirate, the project registration and the contract. Confirm registration and escrow status through the official channels — in Dubai, the Dubai Land Department and its Dubai REST application — before any commitment.";
