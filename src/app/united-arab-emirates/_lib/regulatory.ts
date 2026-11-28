/* ————————————————————————————————————————————————
   MURIVEST UAE — REGULATORY DIRECTORY REGISTER
   Jurisdictional register of the authorities that govern
   land, real estate activity and advertising across the
   seven Emirates, plus the federal layer.

   Editorial discipline:
   - Official domains listed below were verified on
     24 November 2026. Entries marked "Verification
     pending" have not been independently confirmed in
     this verification pass and must not be presented
     as confirmed channels.
   - Regulation names are reproduced only where they are
     established public instruments; where the register
     cannot verify the instrument, the entry says so.
   - Dubai's regulatory framework does not apply to the
     other six Emirates; every emirate section states its
     own framework or its own verification gap.
   ———————————————————————————————————————————————— */

export type WebsiteStatus = "Verified" | "Verification pending";

export type RegulatoryAuthority = {
  name: string;
  role: string;
  responsibilities: string[];
  website?: string;
  websiteLabel?: string;
  websiteStatus: WebsiteStatus;
  regulations: string[];
  licensing?: string;
  advertising?: string;
  reviewNote?: string;
};

export type EmirateRegulation = {
  name: string;
  slug: string;
  ownershipChannel: string;
  authorities: RegulatoryAuthority[];
  reviewNote?: string;
};

export const REGISTRY_VERIFICATION_DATE = "24 November 2026";

export const DIRECTORY_STANDING_NOTE =
  "The regulatory framework of one emirate does not apply to the other six. Ownership channels, registration procedures and advertising permissions are set per emirate, and federal law interacts with emirate decrees differently in each jurisdiction. Nothing in this directory is legal advice; every entry carries its own verification status and last-verification date.";

const VERIFIED: WebsiteStatus = "Verified";
const PENDING: WebsiteStatus = "Verification pending";

/* ————— Federal layer ————— */

export const FEDERAL_AUTHORITIES: RegulatoryAuthority[] = [
  {
    name: "Federal Competitiveness and Statistics Centre (FCSC)",
    role: "Official federal statistics",
    responsibilities: [
      "Unified official statistics for the federation, including national accounts and the labour force survey",
      "SDG reporting and global competitiveness data",
    ],
    website: "https://fcsc.gov.ae",
    websiteLabel: "fcsc.gov.ae",
    websiteStatus: VERIFIED,
    regulations: ["Federal statistical framework (qualitative reference)"],
    reviewNote:
      "Statistic definitions and release calendars should be confirmed against the Centre before any figure is republished.",
  },
  {
    name: "Central Bank of the UAE",
    role: "Monetary policy and banking supervision",
    responsibilities: [
      "Dirham peg management and the policy rate corridor",
      "Licensing and supervision of banks and finance companies",
      "Mortgage-market prudential frameworks, including loan-to-value limits",
    ],
    website: "https://www.centralbank.ae",
    websiteLabel: "centralbank.ae",
    websiteStatus: VERIFIED,
    regulations: ["Central Bank rulebook framework (qualitative reference)"],
    reviewNote:
      "Current policy rates and prudential limits must be read from the Bank's own publications at the time of use.",
  },
  {
    name: "Federal Tax Authority",
    role: "Federal tax administration",
    responsibilities: [
      "Value added tax administration, including property-related treatment",
      "Federal corporate tax administration",
      "Tax registration, e-services and legislation library",
    ],
    website: "https://tax.gov.ae",
    websiteLabel: "tax.gov.ae",
    websiteStatus: VERIFIED,
    regulations: ["Federal tax legislation library (qualitative reference)"],
    reviewNote:
      "Property-related VAT and corporate tax treatment varies by asset and transaction structure; confirm against the Authority's guides.",
  },
  {
    name: "Ministry of Economy and Tourism",
    role: "Federal economic policy and company affairs",
    responsibilities: [
      "Federal economic policy, company registration framework and tourism sector strategy",
    ],
    website: "https://www.moet.gov.ae",
    websiteLabel: "moet.gov.ae",
    websiteStatus: PENDING,
    regulations: ["Verification pending"],
    reviewNote:
      "Ministry structure and mandate have been reorganised in recent years; confirm the current remit and domain before publication.",
  },
  {
    name: "UAE Government Portal",
    role: "Federal services gateway",
    responsibilities: [
      "Official federal services portal, including residency programmes and emirate government directories",
    ],
    website: "https://u.ae",
    websiteLabel: "u.ae",
    websiteStatus: VERIFIED,
    regulations: ["Not applicable — services gateway"],
  },
];

/* ————— Seven Emirates ————— */

export const EMIRATE_REGULATIONS: EmirateRegulation[] = [
  {
    name: "Dubai",
    slug: "dubai",
    ownershipChannel:
      "Freehold ownership for non-GCC nationals inside designated areas, registered in the Dubai Land Department register; leasehold and usufruct structures operate elsewhere. Freeholds inside the DIFC register with the DIFC Registrar of Real Property under the Centre's own legal system.",
    authorities: [
      {
        name: "Dubai Land Department (DLD)",
        role: "Land registration and title",
        responsibilities: [
          "Real estate registration and custody of the property register",
          "Title deed issuance and official title verification e-services",
          "Dubai REST application as the official channel for title verification, Ejari and mortgage registration services",
        ],
        website: "https://dubailand.gov.ae",
        websiteLabel: "dubailand.gov.ae",
        websiteStatus: VERIFIED,
        regulations: [
          "Law No. 7 of 2006 Concerning Real Property Registration in the Emirate of Dubai",
          "Regulation No. 3 of 2002 — designated areas opened to foreign ownership",
        ],
        licensing:
          "Registration trustee offices process title transfers under DLD fee schedules (transfer fee 4 per cent; trustee office fees band by value; verify current schedule against DLD).",
      },
      {
        name: "Real Estate Regulatory Agency (RERA)",
        role: "Real estate activity regulation (regulatory arm of DLD)",
        responsibilities: [
          "Broker registration and licensing, including the broker practice card",
          "Off-plan project registration and escrow account oversight",
          "Rental market regulation, including the Smart Rental Index in operation since January 2025",
        ],
        website: "https://dubailand.gov.ae",
        websiteLabel: "dubailand.gov.ae",
        websiteStatus: VERIFIED,
        regulations: [
          "Law No. 8 of 2007 — escrow accounts for real estate development (off-plan sales)",
        ],
        licensing:
          "Broker path: Dubai Real Estate Institute training, RERA examination, company licence and Trakheesi permit, then the broker card. Broker cards can be suspended for violations.",
        advertising:
          "Trakheesi is the DLD permit system for advertising and real estate activity; listings must carry a valid permit number.",
      },
      {
        name: "Rental Disputes Centre (RDC)",
        role: "Judicial authority for tenancy matters",
        responsibilities: [
          "Adjudication of rental and tenancy disputes in Dubai",
        ],
        websiteStatus: PENDING,
        regulations: ["Verification pending"],
        reviewNote:
          "Confirm the Centre's current official domain and filing channels directly before citing a URL.",
      },
    ],
  },
  {
    name: "Abu Dhabi",
    slug: "abu-dhabi",
    ownershipChannel:
      "Freehold ownership for eligible foreign buyers inside designated investment zones, following the ownership amendments of 2019–2020; registration runs through the emirate's official transaction platform. Confirm eligibility area-by-area before reliance.",
    authorities: [
      {
        name: "Department of Municipalities and Transport (DMT)",
        role: "Municipal and transport governance",
        responsibilities: [
          "Municipal affairs across Abu Dhabi city, Al Ain and the Al Dhafra region",
          "Building permits, rental contracts and land plot services",
        ],
        website: "https://dmt.gov.ae",
        websiteLabel: "dmt.gov.ae",
        websiteStatus: VERIFIED,
        regulations: ["Emirate legislation (confirm instrument names before citation)"],
        reviewNote:
          "Instrument names for the ownership amendments require legal verification before they are quoted.",
      },
      {
        name: "Abu Dhabi Real Estate Centre (ADREC)",
        role: "Real estate sector regulation and market development",
        responsibilities: [
          "Sector regulation and market data, launched under DMT in 2023",
          "DARI platform for real estate transactions and services",
        ],
        website: "https://adrec.gov.ae",
        websiteLabel: "adrec.gov.ae",
        websiteStatus: VERIFIED,
        regulations: ["Verification pending"],
        licensing:
          "Broker and activity licensing requirements are administered through the emirate's channels; confirm current requirements with ADREC before reliance.",
        advertising:
          "Advertising permissions for property listings in Abu Dhabi require confirmation against current ADREC guidance.",
      },
    ],
  },
  {
    name: "Sharjah",
    slug: "sharjah",
    ownershipChannel:
      "Long-term usufruct of up to 100 years for eligible foreign buyers in designated areas, rather than freehold title; registration runs through the emirate's registration department. Confirm area eligibility and instrument details before reliance.",
    authorities: [
      {
        name: "Sharjah Real Estate Registration Department",
        role: "Real estate registration",
        responsibilities: [
          "Title deed registration and transfers",
          "Legal property guidance and registration services",
        ],
        website: "https://www.shjrerd.gov.ae",
        websiteLabel: "shjrerd.gov.ae",
        websiteStatus: VERIFIED,
        regulations: ["Verification pending"],
        reviewNote:
          "The enabling instruments for the long-term usufruct framework require legal verification before they are quoted by name.",
      },
    ],
  },
  {
    name: "Ajman",
    slug: "ajman",
    ownershipChannel:
      "Ownership channels in Ajman differ from Dubai's framework; confirm freehold eligibility and designated areas directly with the emirate's land department before reliance.",
    authorities: [
      {
        name: "Department of Land and Real Estate Regulation",
        role: "Land and real estate regulation",
        responsibilities: [
          "Land registration, sale and transfer services, including a remote sale service",
          "Regulation of real estate activity, with an open-data programme",
        ],
        website: "https://ajmanre.gov.ae",
        websiteLabel: "ajmanre.gov.ae",
        websiteStatus: VERIFIED,
        regulations: [
          "Established by Amiri Decree No. 7 of 2017",
        ],
        reviewNote:
          "Foreign-ownership instruments and advertising permit requirements require legal verification before they are quoted.",
      },
    ],
  },
  {
    name: "Ras Al Khaimah",
    slug: "ras-al-khaimah",
    ownershipChannel:
      "Freehold zones operate in the emirate, with communities such as Al Marjan Island open to foreign buyers; registration runs through the emirate's municipality channels. Confirm area eligibility before reliance.",
    authorities: [
      {
        name: "Ras Al Khaimah Municipality Department",
        role: "Municipal governance and real estate regulation",
        responsibilities: [
          "Real estate regulation through its Real Estate Regulatory Administration",
          "Property registration and real estate trading reporting services",
        ],
        website: "https://mun.rak.ae",
        websiteLabel: "mun.rak.ae",
        websiteStatus: VERIFIED,
        regulations: ["Verification pending"],
        reviewNote:
          "The enabling instruments for freehold zones and the brokerage licensing framework require legal verification before they are quoted.",
      },
    ],
  },
  {
    name: "Umm Al Quwain",
    slug: "umm-al-quwain",
    ownershipChannel:
      "Ownership channels in the emirate are narrower and administered through municipal and industrial-authority channels; confirm eligibility directly with the Government of Umm Al Quwain before reliance.",
    authorities: [
      {
        name: "Umm Al Quwain Government — official services portal",
        role: "Government services gateway",
        responsibilities: [
          "Central hub for municipality, economic development and government e-services",
        ],
        website: "https://digitaluaq.ae",
        websiteLabel: "digitaluaq.ae",
        websiteStatus: VERIFIED,
        regulations: ["Verification pending"],
        reviewNote:
          "The authority currently responsible for real estate registration and brokerage oversight in the emirate, and its exact remit, require legal verification before they are stated as fact.",
      },
      {
        name: "Umm Al Quwain Industrial City Authority",
        role: "Industrial leases and estates",
        responsibilities: [
          "Lease management and tenant affairs within the industrial city",
          "Industrial land marketing and related consultancy services",
        ],
        website: "https://ia.uaq.ae",
        websiteLabel: "ia.uaq.ae",
        websiteStatus: VERIFIED,
        regulations: ["Verification pending"],
      },
    ],
  },
  {
    name: "Fujairah",
    slug: "fujairah",
    ownershipChannel:
      "Ownership channels in the emirate are administered through municipal channels; confirm eligibility directly with the Government of Fujairah before reliance.",
    authorities: [
      {
        name: "Fujairah Municipality",
        role: "Municipal governance",
        responsibilities: [
          "Municipal affairs across the emirate, including urban and rural services",
        ],
        website: "https://www.fujmun.gov.ae",
        websiteLabel: "fujmun.gov.ae",
        websiteStatus: VERIFIED,
        regulations: ["Verification pending"],
        reviewNote:
          "The emirate's real estate registration authority and its exact remit require legal verification before they are stated as fact. The official Fujairah government services portal is fujairah.ae.",
      },
    ],
  },
];
