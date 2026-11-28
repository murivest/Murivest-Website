/* ————————————————————————————————————————————————
   MURIVEST UAE — LEGAL DOCUMENT REGISTER
   The twelve disclosure documents required by the
   implementation specification, each carried with its
   editorial metadata: version, publication date, effective
   date, last review, applicable jurisdiction and review
   status.

   IMPORTANT: every document in this register is drafted
   website wording prepared for review by UAE-qualified
   counsel. It is not an approved legal opinion and must be
   reviewed against Murivest Group Ltd's actual entity,
   activities, licences and contractual arrangements before
   it is treated as final.
   ———————————————————————————————————————————————— */

export type LegalDocStatus = "Draft — pending UAE counsel review" | "Editorial review passed";

export type LegalDoc = {
  id: string;
  name: string;
  kind: string;
  version: string;
  publicationDate: string;
  effectiveDate: string;
  lastReviewed: string;
  jurisdiction: string;
  status: LegalDocStatus;
  points: { t: string; d: string }[];
};

const DRAFT: LegalDocStatus = "Draft — pending UAE counsel review";
const PUBLISHED_ON = "24 November 2026";
const REVIEWED_ON = "24 November 2026";
const JURISDICTION = "United Arab Emirates (division site); Murivest Group Ltd constitutional documents";

export const LEGAL_DOCUMENTS: LegalDoc[] = [
  {
    id: "legal-notice",
    name: "Legal Notice",
    kind: "Website publication notice",
    version: "1.0",
    publicationDate: PUBLISHED_ON,
    effectiveDate: "On publication",
    lastReviewed: REVIEWED_ON,
    jurisdiction: JURISDICTION,
    status: DRAFT,
    points: [
      {
        t: "Publisher",
        d: "This website is published by Murivest Group Ltd through its United Arab Emirates division, Murivest UAE. The Division is not a separate legal entity; formal engagements are executed by Murivest Group Ltd except as expressly delegated. The registered office, registration number and constitutional documents of the Company apply to all Division engagements.",
      },
      {
        t: "Scope of the site",
        d: "The site provides economic, geographic and commercial real estate research and information for educational and informational purposes. It describes markets, methodology and process. It does not present a public offer of any asset, security or investment product, and it does not conduct brokerage activity through its pages.",
      },
      {
        t: "Intellectual property",
        d: "The Murivest name, The Concierge of Capital positioning, the six-pillar architecture, Differential Underwriting, the Capital Atlas, the Economic Observatory and the design system of this site are the intellectual property of Murivest Group Ltd. Reproduction beyond fair reading requires written permission.",
      },
      {
        t: "Liability",
        d: "The site is provided as information. While material is prepared with source discipline, no representation is made that every statement is complete at the moment of reading; regulation, fee schedules and market conditions change. Use of the site does not create any engagement, mandate or reliance relationship. Liability is limited to the fullest extent permitted by applicable law.",
      },
      {
        t: "Governing law",
        d: "Use of the public website is governed by the laws applicable to Murivest Group Ltd's constitutional documents. Engagements carry their own governing-law and dispute provisions, agreed in the engagement documentation.",
      },
    ],
  },
  {
    id: "regulatory-status",
    name: "Regulatory Status and Licensing Disclosure",
    kind: "Regulatory position statement",
    version: "1.0",
    publicationDate: PUBLISHED_ON,
    effectiveDate: "On publication",
    lastReviewed: REVIEWED_ON,
    jurisdiction: JURISDICTION,
    status: DRAFT,
    points: [
      {
        t: "What the division is",
        d: "Murivest UAE is the United Arab Emirates division of Murivest Group Ltd, operating as a commercial real estate services and economic intelligence platform. The website provides general economic, geographic and commercial real estate research and information for educational and informational purposes.",
      },
      {
        t: "Licensing position",
        d: "Unless expressly identified otherwise, Murivest does not represent that it is licensed or authorised by the Dubai Land Department, the Real Estate Regulatory Agency, the Abu Dhabi Real Estate Centre or any other UAE regulatory authority. Nothing on this site should be read as a claim of licensing, authorisation, registration or endorsement by any authority.",
      },
      {
        t: "What publication is not",
        d: "The publication of property market information does not constitute an offer to sell, an invitation to purchase, a property brokerage appointment, a valuation, a regulated investment recommendation or an assurance of investment performance. Assets shown under mandate are presented to qualified investors under executed confidentiality arrangements, not advertised to the public.",
      },
      {
        t: "Where regulated activity arises",
        d: "Any prospective property transaction, brokerage activity, regulated engagement or property marketing activity will be undertaken only where the relevant legal, licensing, registration and advertising requirements have been satisfied for the emirate concerned. Where an activity requires a licence or permit Murivest does not hold, the work is declined or referred appropriately rather than performed without authorisation.",
      },
      {
        t: "Verification and advice",
        d: "Property information, financial projections, market commentary and indicative returns are subject to independent verification and due diligence. Nothing on this website constitutes legal, tax, financial or investment advice. Prospective purchasers should obtain independent professional advice before entering into any transaction. Access to confidential property information is subject to appropriate eligibility, confidentiality and due diligence requirements.",
      },
      {
        t: "Status of this wording",
        d: "This is drafted website wording prepared for review by UAE-qualified counsel against Murivest's actual entity, activities, licences and contractual arrangements. It is not an approved legal opinion and may change after review.",
      },
    ],
  },
  {
    id: "terms",
    name: "Terms of Use",
    kind: "Website terms",
    version: "1.1",
    publicationDate: PUBLISHED_ON,
    effectiveDate: "On publication",
    lastReviewed: REVIEWED_ON,
    jurisdiction: JURISDICTION,
    status: DRAFT,
    points: [
      {
        t: "Use of this site",
        d: "murivest.com/united-arab-emirates is provided for information. By using it you accept these terms. Content is directed at professional and institutional audiences and at private individuals assessing the UAE market; it is not directed at any jurisdiction where its distribution would be unlawful.",
      },
      {
        t: "No offer, no advice",
        d: "Nothing on this site is an offer to sell, or a solicitation of an offer to buy, any security or investment product. Nothing on this site is investment, legal, tax or regulatory advice. Obtain independent professional advice appropriate to your circumstances before entering into any transaction.",
      },
      {
        t: "Research and data",
        d: "Research content is editorial in nature. Figures are published only with a source, reference period and last-updated date; where verified data is unavailable, the gap is identified rather than estimated. Illustrative calculator results are not valuations or advice.",
      },
      {
        t: "Acceptable use",
        d: "The site may not be used to upload malicious code, scrape content at scale, misrepresent identity, or attempt to obtain confidential information without the applicable verification. Enquiry submissions that are unlawful, misleading or abusive may be declined without response.",
      },
      {
        t: "Amendments",
        d: "These terms may be amended as the platform develops. The version and review dates in the document register above show the current wording; continued use of the site after an amendment constitutes acceptance of the amended terms.",
      },
      {
        t: "Intellectual property",
        d: "The Murivest name, The Concierge of Capital positioning, the six-pillar architecture, Differential Underwriting methodology, the Capital Atlas and the Economic Observatory are the intellectual property of Murivest Group Ltd. Reproduction requires written permission.",
      },
    ],
  },
  {
    id: "privacy",
    name: "Privacy Policy",
    kind: "Data privacy statement",
    version: "1.1",
    publicationDate: PUBLISHED_ON,
    effectiveDate: "On publication",
    lastReviewed: REVIEWED_ON,
    jurisdiction: JURISDICTION,
    status: DRAFT,
    points: [
      {
        t: "What the public site collects",
        d: "The confidential enquiry form collects the information you enter — name, professional email, organisation, country, enquiry category, investor classification, indicative acquisition budget, preferred asset class, investment objective, preferred emirate, holding period, districts of interest and mandate description — together with your consent record and the privacy-notice version you accepted. The public site does not use advertising trackers and does not sell personal information.",
      },
      {
        t: "How information is used",
        d: "Enquiry content is used solely to structure and respond to your enquiry and, where a relationship proceeds, to perform verification and mandate documentation through the private client desk. The public form operates no database of enquiries: entries are structured in the browser and nothing is stored online. Information handling follows the fiduciary standards of Murivest Group Ltd.",
      },
      {
        t: "What is not collected here",
        d: "Do not submit identity documents, passport numbers, account details or personal identification data through the public form. Such material is collected only through appropriately secured, access-controlled channels after the relevant legal basis and engagement are established.",
      },
      {
        t: "Retention and rights",
        d: "Enquiry records are retained only as long as required to service the enquiry and to meet legal and regulatory obligations. You may request access, correction or erasure of enquiry records through the private client desk, subject to legal retention duties.",
      },
      {
        t: "International handling",
        d: "Murivest Group Ltd operates across multiple markets. Where enquiry information is handled outside the emirate in which you are located, it is handled under the Company's data-protection standards and the engagement's confidentiality terms.",
      },
    ],
  },
  {
    id: "cookies",
    name: "Cookie Policy",
    kind: "Cookie and tracking statement",
    version: "1.0",
    publicationDate: PUBLISHED_ON,
    effectiveDate: "On publication",
    lastReviewed: REVIEWED_ON,
    jurisdiction: JURISDICTION,
    status: DRAFT,
    points: [
      {
        t: "Current position",
        d: "The public pages of this site do not set advertising or analytics cookies and do not embed third-party tracking scripts. There is no cross-site tracking, no behavioural profiling and no advertising network on the platform.",
      },
      {
        t: "What may be stored",
        d: "Strictly technical browser storage may be used for interface behaviour only. No consent banner is currently required because no cookies requiring consent are set. If the platform later introduces preference storage or audience measurement, this policy will be updated first and consent obtained where required.",
      },
      {
        t: "Third-party pages",
        d: "Links to official authorities and external sources open on their own domains, which carry their own cookie and privacy practices. Murivest is not responsible for third-party cookie usage on those domains.",
      },
    ],
  },
  {
    id: "aml-kyc",
    name: "AML/KYC Policy",
    kind: "Financial-crime control framework",
    version: "1.0",
    publicationDate: PUBLISHED_ON,
    effectiveDate: "On publication",
    lastReviewed: REVIEWED_ON,
    jurisdiction: JURISDICTION,
    status: DRAFT,
    points: [
      {
        t: "Framework, not a licence claim",
        d: "This policy describes the verification framework applied to engagements. It does not assert that Murivest holds any particular regulatory status, nor that every activity described on this site carries identical obligations — obligations depend on the actual activity performed and the applicable UAE framework, which is mapped before regulated obligations are assumed.",
      },
      {
        t: "Activity mapping",
        d: "Before any activity is undertaken, it is mapped against the applicable requirements for that activity and emirate: whether the activity falls within regulated real estate activity, what verification obligations attach, and what records must be kept. Where an obligation requires a licence or registration Murivest does not hold, the activity is not performed.",
      },
      {
        t: "Client verification",
        d: "Engagements proceed subject to client verification appropriate to the proposed activity: identification of the client and, where applicable, beneficial ownership; the source of capital and, where required, the source of wealth; screening against sanctions and politically exposed persons lists; and risk classification with enhanced verification where the risk profile requires it.",
      },
      {
        t: "Escalation and records",
        d: "Matters that cannot be evidenced, or that present unexplained risk, are escalated and may be declined. Records of verification are retained per the applicable retention requirements and are never collected through public web forms — sensitive documentation moves only through secured, access-controlled channels after engagement.",
      },
      {
        t: "Status of this wording",
        d: "The obligations described here are a drafted framework prepared for review by UAE-qualified counsel against the Company's actual activities. Nothing here constitutes a claim of certification or supervisory approval.",
      },
    ],
  },
  {
    id: "conflicts",
    name: "Conflicts of Interest Policy",
    kind: "Governance policy",
    version: "1.0",
    publicationDate: PUBLISHED_ON,
    effectiveDate: "On publication",
    lastReviewed: REVIEWED_ON,
    jurisdiction: JURISDICTION,
    status: DRAFT,
    points: [
      {
        t: "Mandate-only structure",
        d: "Murivest operates mandate-only and non-pooled: the platform does not operate collective investment schemes and does not hold client capital. This structure removes the largest category of principal conflicts before it can arise.",
      },
      {
        t: "Research independence",
        d: "Research content is editorial. Market analysis is not written to promote a transaction, and assets under mandate are not presented as independent research. Where content discusses an asset class in which the platform acts, the presentation labels are part of the information.",
      },
      {
        t: "Competing mandates",
        d: "Where the interests of two clients conflict — two buyers for one asset, or opposing sides of a negotiation — the conflict is disclosed to the affected clients before work proceeds, and the engagement is declined where the conflict cannot be managed with informed consent.",
      },
      {
        t: "Referral and remuneration",
        d: "Where work is referred to or received from third parties — licensed brokers, counsel, lenders — any remuneration or reciprocal arrangement is disclosed to the affected client where material. Murivest does not accept undisclosed consideration for recommending a counterparty.",
      },
    ],
  },
  {
    id: "risk-disclosure",
    name: "Risk Disclosure",
    kind: "Risk statement",
    version: "1.0",
    publicationDate: PUBLISHED_ON,
    effectiveDate: "On publication",
    lastReviewed: REVIEWED_ON,
    jurisdiction: JURISDICTION,
    status: DRAFT,
    points: [
      {
        t: "Market and liquidity risk",
        d: "Real estate values and rents move with supply pipelines, demand cycles, credit conditions and policy. Commercial property is illiquid: exit periods can extend, and exit pricing can differ materially from entry assumptions. Any acquisition should be underwritten with a downside exit scenario, not only a base case.",
      },
      {
        t: "Income risk",
        d: "Income-producing assets carry vacancy, arrears, early termination, re-gearing and service-charge drift. Reported occupancy and passing rents require verification against leases and registered contracts; income that cannot be evidenced is not income.",
      },
      {
        t: "Financing and rate risk",
        d: "Leverage amplifies both outcomes. Mortgage pricing follows the dirham's US-dollar peg cycle, and refinancing terms at maturity are unknown at acquisition. Loan-to-value limits and bank criteria vary by borrower profile and asset.",
      },
      {
        t: "Development and off-plan risk",
        d: "Off-plan positions carry construction, delay, cancellation and handover risk, mitigated — where the emirate's framework provides it — by project registration and escrow. Protection depends on registration status, which must be verified per project.",
      },
      {
        t: "Regulatory and data risk",
        d: "Ownership frameworks, fee schedules and licensing requirements change per emirate. Analysis also depends on data: where a figure cannot be bound to a source, this platform says so, and decisions taken without verified data carry the unmeasured risk.",
      },
      {
        t: "Model risk",
        d: "Calculator outputs and underwriting models are illustrative. They move with their assumptions, and a model's precision is not evidence of its accuracy. Distinguish actual financial data from assumptions in every analysis; this platform does.",
      },
    ],
  },
  {
    id: "investment-disclaimer",
    name: "Investment Disclaimer",
    kind: "Investment statement",
    version: "1.0",
    publicationDate: PUBLISHED_ON,
    effectiveDate: "On publication",
    lastReviewed: REVIEWED_ON,
    jurisdiction: JURISDICTION,
    status: DRAFT,
    points: [
      {
        t: "No advice, no assurance",
        d: "Nothing on this site is investment advice or a recommendation to acquire or dispose of any asset. No representation is made that any transaction or strategy presented is suitable for any particular investor, and no assurance of performance is given or implied.",
      },
      {
        t: "Calculators are illustrative",
        d: "The Financial Laboratory's calculators demonstrate methodology. Their outputs are arithmetic on the inputs entered; they are not valuations, offers, projections of any actual asset's performance, or statements about any market.",
      },
      {
        t: "Research is editorial",
        d: "Research articles and market commentary are editorial analyses prepared with source discipline. They describe conditions as at their stated reference periods; markets move after publication. Analysis is labelled as analysis, never as data.",
      },
      {
        t: "Independent advice",
        d: "Before any transaction, obtain independent legal, tax, financial and technical advice appropriate to your circumstances and jurisdiction. Decisions taken on the basis of website content alone are taken without the advice this site does not give.",
      },
    ],
  },
  {
    id: "property-information",
    name: "Property Information Disclaimer",
    kind: "Property particulars statement",
    version: "1.0",
    publicationDate: PUBLISHED_ON,
    effectiveDate: "On publication",
    lastReviewed: REVIEWED_ON,
    jurisdiction: JURISDICTION,
    status: DRAFT,
    points: [
      {
        t: "Presentation under mandate",
        d: "Assets shown on this platform are held under formal mandate and presented to qualified investors under executed confidentiality arrangements. Public pages do not advertise named assets for sale; particulars, legal packs and documentation are released only after verification through the private client desk.",
      },
      {
        t: "Not a valuation",
        d: "No asset description, indicative pricing or yield statement on this site is a valuation. Valuation is a regulated professional activity performed by qualified valuers on defined instructions. Any figure shown is indicative and subject to the verification stated alongside it.",
      },
      {
        t: "Verification discipline",
        d: "A brochure, listing or uploaded document is marketing, not verification. Title, ownership, encumbrances, tenancies, service charges, building condition and permitted use are verified against the register, the executed documents and the issuing authority — per the due diligence standards described on the transaction intelligence page. Nothing is treated as fully verified because a document describing it exists.",
      },
      {
        t: "Measurements and registration",
        d: "Areas, boundaries and descriptions require survey verification against registered plans. Off-plan positions are verified against project registration and escrow status through the emirate's official channels before commitment.",
      },
    ],
  },
  {
    id: "complaints",
    name: "Complaints and Dispute Resolution",
    kind: "Complaints procedure",
    version: "1.0",
    publicationDate: PUBLISHED_ON,
    effectiveDate: "On publication",
    lastReviewed: REVIEWED_ON,
    jurisdiction: JURISDICTION,
    status: DRAFT,
    points: [
      {
        t: "How to complain",
        d: "Complaints about the platform, its content or an engagement are submitted through the private client desk, which records the complaint, its date and its subject. Complainants receive an acknowledgement and are not charged for making a complaint.",
      },
      {
        t: "How complaints are handled",
        d: "A complaint is reviewed by personnel independent of the conduct complained of where practicable. The complainant receives a written outcome with reasons. Where a complaint concerns regulated activity by another party, it is escalated to the appropriate authority or forum.",
      },
      {
        t: "Dispute resolution",
        d: "Disputes arising from engagements are resolved under the governing law and forum stated in the engagement documentation. Public regulatory disputes — registration, tenancy, licensing — belong with the competent authority for the emirate concerned; the regulatory directory describes those authorities and their channels.",
      },
      {
        t: "What this page is not",
        d: "This procedure governs complaints to Murivest about its own platform and engagements. It is not a dispute forum for third-party transactions and does not replace the authorities and courts described in the regulatory directory.",
      },
    ],
  },
  {
    id: "data-protection",
    name: "Data Protection Notice",
    kind: "Data-handling notice",
    version: "1.0",
    publicationDate: PUBLISHED_ON,
    effectiveDate: "On publication",
    lastReviewed: REVIEWED_ON,
    jurisdiction: JURISDICTION,
    status: DRAFT,
    points: [
      {
        t: "Controller and scope",
        d: "Data handling on this site is the responsibility of Murivest Group Ltd, exercised through the UAE division. This notice covers information submitted through the public enquiry channel; engagement documentation carries its own confidentiality and data terms.",
      },
      {
        t: "Purpose limitation",
        d: "Enquiry information is processed to assess and respond to the enquiry, to route it to the correct desk, and — where an engagement proceeds — to perform verification and mandate documentation. It is not used for advertising, resale or unrelated purposes.",
      },
      {
        t: "Access and security",
        d: "Enquiry content is accessible only to authorised personnel handling the enquiry. Sensitive identity documentation is not collected through the public form and moves only through secured, access-controlled channels after the relevant engagement and legal basis are established.",
      },
      {
        t: "Your rights",
        d: "Subject to legal retention duties, you may request access to, correction of, or erasure of your enquiry record through the private client desk, and you may withdraw consent to further contact at any time. Withdrawal does not affect handling already completed before withdrawal.",
      },
      {
        t: "Contact and versioning",
        d: "Data-protection questions are directed through the private client desk. This notice carries its version, publication and review dates in the document register; material changes are published as a new version with a new effective date.",
      },
    ],
  },
];

export const LEGAL_REGISTER_NOTE =
  "Every document above is drafted website wording prepared for review by UAE-qualified counsel against Murivest Group Ltd's actual entity, activities, licences and contractual arrangements. Review status is carried per document; a document does not become final because it is published on the site.";
