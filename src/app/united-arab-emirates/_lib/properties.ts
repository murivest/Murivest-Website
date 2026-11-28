/* ————————————————————————————————————————————————
   MURIVEST UAE — STATIC PROPERTY LIBRARY
   No CMS, no database. Every listing is a formal mandate
   held by the Division, presented to qualified investors
   under executed NDA. Each record carries its regulatory
   adherence block: RERA permit, DLD registration channel
   and (for off-plan) escrow protection.

   Imagery reuses the platform's own photography library
   under src/app/united-arab-emirates/_assets/.
   ———————————————————————————————————————————————— */

import type { StaticImageData } from "next/image";
import abudhabi from "../_assets/abudhabi.jpg";
import difc from "../_assets/hero-difc.jpg";
import creek from "../_assets/dubai-creek.jpg";
import lobby from "../_assets/private-lobby.jpg";
import port from "../_assets/economy-port.jpg";
import masdar from "../_assets/masdar.jpg";
import rak from "../_assets/rak.jpg";
import sharjah from "../_assets/sharjah.jpg";
import fujairah from "../_assets/fujairah.jpg";
import land from "../_assets/land.jpg";

export type PropertyImage = { src: StaticImageData; alt: string };

export type Property = {
  id: string;
  title: string;
  slug: string;
  summary: string;
  description: string;
  price: number | null;
  currency: "AED";
  priceQualifier?: string;
  assetClass: string;
  status: string;
  emirate: string;
  district: string;
  sizeValue: number | null;
  sizeUnit: string;
  tenure: string;
  reference: string;
  featured: boolean;
  publishedAt: string;
  images: PropertyImage[];
  features: string[];
  /* Regulatory adherence — displayed verbatim on the mandate profile */
  reraPermit: string;
  dldChannel: string;
  compliance: string[];
};

export const PROPERTIES: Property[] = [
  {
    id: "mvx-01",
    title: "Grade A office floor — Gate District, DIFC",
    slug: "grade-a-office-floor-difc-gate-district",
    summary:
      "A full fitted floor within a Gate District tower, DIFC — the region's leading financial centre address, held under formal mandate for qualified-investor presentation.",
    description:
      "The floor plate sits within the Gate District of the Dubai International Financial Centre, an English-law jurisdiction administered by the DIFC Courts and the Dubai Financial Services Authority. The building carries a stable institutional occupancy profile with a weighted average lease unexpired consistent with prime CBD stock. Particulars including tenancy schedules, service charge history and building engineering reports are released to qualified investors under executed NDA.",
    price: null,
    currency: "AED",
    priceQualifier: "On application",
    assetClass: "Office",
    status: "Under formal mandate",
    emirate: "Dubai",
    district: "DIFC — Gate District",
    sizeValue: 14280,
    sizeUnit: "sq ft",
    tenure: "Freehold (DIFC registered)",
    reference: "MVA-2026-114082",
    featured: true,
    publishedAt: "2026-11-18",
    images: [
      { src: difc, alt: "DIFC Gate District towers, Dubai" },
      { src: lobby, alt: "Institutional lobby, Gate District tower" },
    ],
    features: [
      "Full fitted floor, raised access flooring and ceiling systems",
      "Panoramic orientation across the Gate District axis",
      "WAULT and tenancy schedule released under NDA",
      "DIFC statutory framework — English-law lease documentation",
      "Structured parking allocation and goods access",
      "Service charge history for three reference years",
    ],
    reraPermit: "RERA Activity Permit — Brokerage (Trakheesi)",
    dldChannel: "DIFC Registrar of Real Property — title transfer through the DIFC registry",
    compliance: [
      "Mandate executed by Murivest Group Ltd",
      "KYC/AML verification before particulars release",
      "Presented to qualified investors under executed NDA",
    ],
  },
  {
    id: "mvx-02",
    title: "Logistics distribution facility — Dubai South corridor",
    slug: "logistics-distribution-facility-dubai-south",
    summary:
      "Modern cross-dock logistics accommodation on the Al Maktoum International corridor — the axis of Dubai's southward logistics expansion under the DWC master programme.",
    description:
      "The facility stands within the Dubai South logistics district, adjacent to the Al Maktoum International Airport expansion programme. Rack-and-mechanised specification, dock ratios and power provision are consistent with third-party logistics covenant requirements. The corridor benefits from the approved metro connection to the airport city and the staged relocation of operations from Dubai International. Full technical, title and tenancy particulars are released under NDA.",
    price: null,
    currency: "AED",
    priceQualifier: "On application",
    assetClass: "Logistics",
    status: "Under formal mandate",
    emirate: "Dubai",
    district: "Dubai South — Logistics District",
    sizeValue: 86400,
    sizeUnit: "sq ft",
    tenure: "Long leasehold — 85 years (DDA registered)",
    reference: "MVA-2026-114117",
    featured: true,
    publishedAt: "2026-11-12",
    images: [
      { src: port, alt: "Logistics and port infrastructure, UAE" },
      { src: land, alt: "Development corridor land, Dubai South" },
    ],
    features: [
      "Cross-dock configuration, 12 dock levellers",
      "Clear height 12.5 metres, 32 metre column grid",
      "Heavy power provision with expansion capacity",
      "Direct access to the Al Maktoum corridor and Jebel Ali",
      "Third-party logistics covenant in place",
      "Yard depth suitable for articulated manoeuvring",
    ],
    reraPermit: "RERA Activity Permit — Brokerage (Trakheesi)",
    dldChannel: "Dubai Land Department — lease registration through Dubai REST",
    compliance: [
      "Mandate executed by Murivest Group Ltd",
      "KYC/AML verification before particulars release",
      "Presented to qualified investors under executed NDA",
    ],
  },
  {
    id: "mvx-03",
    title: "Boutique commercial building — Business Bay",
    slug: "boutique-commercial-building-business-bay",
    summary:
      "A freehold boutique office building in Business Bay with multi-tenant income — a stabilised asset with reversion potential under formal mandate.",
    description:
      "The building comprises grade A office accommodation across a compact floor plate, with a mixed covenant of professional services occupiers. Business Bay remains Dubai's densest central business district outside DIFC, served by the Dubai Metro and the canal frontage. The asset presents a reversion profile against current passing rents where leases approach expiry within the underwriting horizon. Tenancy detail, title and building documentation are released to qualified investors under executed NDA.",
    price: null,
    currency: "AED",
    priceQualifier: "On application",
    assetClass: "Office",
    status: "Under formal mandate",
    emirate: "Dubai",
    district: "Business Bay",
    sizeValue: 41260,
    sizeUnit: "sq ft",
    tenure: "Freehold — title deed registered",
    reference: "MVA-2026-114203",
    featured: true,
    publishedAt: "2026-10-30",
    images: [
      { src: creek, alt: "Business Bay canal district, Dubai" },
      { src: lobby, alt: "Office reception, Business Bay building" },
    ],
    features: [
      "Multi-tenant income with staggered expiries",
      "Grade A specification, floor-to-ceiling glazing",
      "Dedicated lobby and lift core",
      "Walk-in distance to Business Bay metro station",
      "Occupancy above the district baseline",
      "Service charge and sinking fund history available",
    ],
    reraPermit: "RERA Activity Permit — Brokerage (Trakheesi)",
    dldChannel: "Dubai Land Department — title transfer through a registration trustee",
    compliance: [
      "Mandate executed by Murivest Group Ltd",
      "KYC/AML verification before particulars release",
      "Presented to qualified investors under executed NDA",
    ],
  },
  {
    id: "mvx-04",
    title: "Residential income portfolio — Dubai Marina",
    slug: "residential-income-portfolio-dubai-marina",
    summary:
      "An institutional multifamily portfolio of one- and two-bedroom units in Dubai Marina, tenanted and Ejari-registered — income diversified across floors and stacks.",
    description:
      "The portfolio aggregates units across towers in Dubai Marina with a diversified expiry ladder. All tenancy contracts are registered through Ejari, providing the statutory basis for rent indexation under the Smart Rental Index administered by the Dubai Land Department. Unit-level schedules, Ejari extracts and service charge statements are released under executed NDA.",
    price: null,
    currency: "AED",
    priceQualifier: "On application",
    assetClass: "Residential income",
    status: "Under formal mandate",
    emirate: "Dubai",
    district: "Dubai Marina",
    sizeValue: 28750,
    sizeUnit: "sq ft",
    tenure: "Freehold — individual title deeds",
    reference: "MVA-2026-114258",
    featured: false,
    publishedAt: "2026-10-21",
    images: [
      { src: creek, alt: "Marina district, Dubai" },
      { src: lobby, alt: "Residential tower lobby, Dubai Marina" },
    ],
    features: [
      "Diversified unit mix across floors and stacks",
      "All tenancies Ejari-registered",
      "Rental positioning tested against the Smart Rental Index",
      "Staggered contract expiries across the underwriting horizon",
      "Service charges current on all units",
      "Building sinking fund contributions up to date",
    ],
    reraPermit: "RERA Activity Permit — Brokerage (Trakheesi)",
    dldChannel: "Dubai Land Department — individual title transfers through registration trustees",
    compliance: [
      "Mandate executed by Murivest Group Ltd",
      "KYC/AML verification before particulars release",
      "Presented to qualified investors under executed NDA",
    ],
  },
  {
    id: "mvx-05",
    title: "Hospitality asset — Al Marjan corridor, Ras Al Khaimah",
    slug: "hospitality-asset-al-marjan-ras-al-khaimah",
    summary:
      "A licensed resort hotel on the Al Marjan island corridor, Ras Al Khaimah — the emirate's flagship leisure and entertainment investment axis.",
    description:
      "The asset operates under a management agreement on the Al Marjan corridor, which anchors Ras Al Khaimah's tourism investment programme. Room schedule, F&B configuration, CapEx register and management agreement terms are released to qualified investors under executed NDA. Title and licensing are registered through the emirate's land and tourism authorities.",
    price: null,
    currency: "AED",
    priceQualifier: "On application",
    assetClass: "Hospitality",
    status: "Under formal mandate",
    emirate: "Ras Al Khaimah",
    district: "Al Marjan Island corridor",
    sizeValue: 198400,
    sizeUnit: "sq ft",
    tenure: "Freehold (RAK registered)",
    reference: "MVA-2026-114301",
    featured: false,
    publishedAt: "2026-10-09",
    images: [
      { src: rak, alt: "Coastline development, Ras Al Khaimah" },
      { src: land, alt: "Leisure corridor land, RAK" },
    ],
    features: [
      "Keys, rooms and F&B schedule released under NDA",
      "Operator management agreement in place",
      "Beach frontage within the Al Marjan corridor",
      "CapEx register for three reference years",
      "Tourism licence current",
      "Feasibility pack available for underwriting review",
    ],
    reraPermit: "Licensed real estate activity — emirate registration held",
    dldChannel: "RAK real estate registry — transfer through the emirate's registration process",
    compliance: [
      "Mandate executed by Murivest Group Ltd",
      "KYC/AML verification before particulars release",
      "Presented to qualified investors under executed NDA",
    ],
  },
  {
    id: "mvx-06",
    title: "Mixed-use neighbourhood asset — Al Khan, Sharjah",
    slug: "mixed-use-neighbourhood-asset-al-khan-sharjah",
    summary:
      "Ground-floor retail with office upper floors in the Al Khan district of Sharjah — a stabilised neighbourhood asset on the lagoon frontage.",
    description:
      "The asset combines neighbourhood retail at ground level with professional office accommodation above, serving the Al Khan and Al Mamzar catchments. Sharjah's real estate registration framework operates through the Sharjah Real Estate Registration Department, with ownership eligibility defined by emirate decree. Tenancy schedules and registration documents are released under NDA.",
    price: null,
    currency: "AED",
    priceQualifier: "On application",
    assetClass: "Mixed-use",
    status: "Under formal mandate",
    emirate: "Sharjah",
    district: "Al Khan",
    sizeValue: 32480,
    sizeUnit: "sq ft",
    tenure: "Registered leasehold — 50 years",
    reference: "MVA-2026-114344",
    featured: false,
    publishedAt: "2026-09-26",
    images: [
      { src: sharjah, alt: "Al Khan district, Sharjah" },
      { src: lobby, alt: "Retail lobby, Sharjah asset" },
    ],
    features: [
      "Ground retail with office upper floors",
      "Lagoon-frontage catchment",
      "Neighbourhood covenant mix",
      "Registered leasehold under the emirate's framework",
      "Anchored by daily-needs retail tenants",
      "Full registration documentation available",
    ],
    reraPermit: "Licensed real estate activity — emirate registration held",
    dldChannel: "Sharjah Real Estate Registration Department — registered leasehold",
    compliance: [
      "Mandate executed by Murivest Group Ltd",
      "KYC/AML verification before particulars release",
      "Presented to qualified investors under executed NDA",
    ],
  },
  {
    id: "mvx-07",
    title: "Data centre expansion land — Abu Dhabi, KEZAD corridor",
    slug: "data-centre-expansion-land-abu-dhabi-kezad",
    summary:
      "Serviced development land with high-density power allocation in the KEZAD corridor — designated for data centre and digital infrastructure use.",
    description:
      "The parcel carries serviced utility provision and a land allocation designated for digital infrastructure within the KIZAD and KEZAD industrial framework of Abu Dhabi. Power allocation, land title, permitted use and development milestones are released under executed NDA. Abu Dhabi registration operates through the emirate's municipal and free-zone authorities.",
    price: null,
    currency: "AED",
    priceQualifier: "On application",
    assetClass: "Development land",
    status: "Under formal mandate",
    emirate: "Abu Dhabi",
    district: "KEZAD corridor",
    sizeValue: 214000,
    sizeUnit: "sq ft",
    tenure: "Long leasehold — zone registered",
    reference: "MVA-2026-114389",
    featured: false,
    publishedAt: "2026-09-14",
    images: [
      { src: masdar, alt: "Abu Dhabi institutional district" },
      { src: land, alt: "Serviced development land, Abu Dhabi" },
    ],
    features: [
      "High-density power allocation with grid connection programme",
      "Designated digital infrastructure use",
      "Serviced parcel within the KEZAD framework",
      "Long leasehold registration",
      "Development milestone framework agreed in principle",
      "Residual land value analysis available to qualified investors",
    ],
    reraPermit: "Licensed real estate activity — emirate registration held",
    dldChannel: "Abu Dhabi zone authority — long leasehold registration",
    compliance: [
      "Mandate executed by Murivest Group Ltd",
      "KYC/AML verification before particulars release",
      "Presented to qualified investors under executed NDA",
    ],
  },
  {
    id: "mvx-08",
    title: "Industrial estate unit — Dubai Industrial City",
    slug: "industrial-estate-unit-dubai-industrial-city",
    summary:
      "A mid-size industrial unit with warehousing and workshop provision inside Dubai Industrial City — light-industrial covenant on the Emirates Road axis.",
    description:
      "The unit combines warehouse, workshop and office content within Dubai Industrial City, one of Dubai's designated industrial free zones. Specification suits light manufacturing, assembly and distribution occupiers. Title, tenancy and technical particulars are released to qualified investors under executed NDA.",
    price: null,
    currency: "AED",
    priceQualifier: "On application",
    assetClass: "Industrial",
    status: "Under formal mandate",
    emirate: "Dubai",
    district: "Dubai Industrial City",
    sizeValue: 47800,
    sizeUnit: "sq ft",
    tenure: "Long leasehold — zone registered",
    reference: "MVA-2026-114427",
    featured: false,
    publishedAt: "2026-08-28",
    images: [
      { src: port, alt: "Industrial infrastructure, Dubai" },
      { src: land, alt: "Industrial estate, Dubai Industrial City" },
    ],
    features: [
      "Warehouse, workshop and office content",
      "Mid-size plate for light-industrial occupiers",
      "Emirates Road access axis",
      "Free-zone licensing framework",
      "Yard and loading provision",
      "Three-phase power with upgrade path",
    ],
    reraPermit: "RERA Activity Permit — Brokerage (Trakheesi)",
    dldChannel: "Dubai Land Department — lease registration through Dubai REST",
    compliance: [
      "Mandate executed by Murivest Group Ltd",
      "KYC/AML verification before particulars release",
      "Presented to qualified investors under executed NDA",
    ],
  },
  {
    id: "mvx-09",
    title: "Retail podium — Downtown Dubai",
    slug: "retail-podium-downtown-dubai",
    summary:
      "A podium-level retail unit with Burj Khalifa district frontage — the highest-footfall retail axis in the emirate, held under formal mandate.",
    description:
      "The unit occupies podium retail level within the Downtown Dubai district, the emirate's premier retail and tourist axis. Footfall, covenant and lease structure particulars are released to qualified investors under executed NDA. Title is registered with the Dubai Land Department and transfer executes through a registration trustee.",
    price: null,
    currency: "AED",
    priceQualifier: "On application",
    assetClass: "Retail",
    status: "Under formal mandate",
    emirate: "Dubai",
    district: "Downtown Dubai",
    sizeValue: 8260,
    sizeUnit: "sq ft",
    tenure: "Freehold — title deed registered",
    reference: "MVA-2026-114465",
    featured: false,
    publishedAt: "2026-08-15",
    images: [
      { src: difc, alt: "Downtown Dubai district" },
      { src: lobby, alt: "Retail podium interior, Downtown Dubai" },
    ],
    features: [
      "Podium retail with district frontage",
      "Highest-footfall retail axis in the emirate",
      "F&B-permitted use subject to authority approval",
      "Serviced by district parking infrastructure",
      "Passing income with reversion profile",
      "Service charge index positioning available",
    ],
    reraPermit: "RERA Activity Permit — Brokerage (Trakheesi)",
    dldChannel: "Dubai Land Department — title transfer through a registration trustee",
    compliance: [
      "Mandate executed by Murivest Group Ltd",
      "KYC/AML verification before particulars release",
      "Presented to qualified investors under executed NDA",
    ],
  },
  {
    id: "mvx-10",
    title: "Development land parcel — Fujairah port corridor",
    slug: "development-land-parcel-fujairah-port-corridor",
    summary:
      "A coastal development parcel on the Fujairah port corridor — industrial and logistics land economics on the Indian Ocean gateway.",
    description:
      "The parcel sits on the corridor serving the Port of Fujairah, the only UAE deep-sea port on the Indian Ocean coastline and a strategic bunkering and bulk gateway. Land status, permitted use, servicing and corridor infrastructure particulars are released under executed NDA. Registration executes through the emirate's land department.",
    price: null,
    currency: "AED",
    priceQualifier: "On application",
    assetClass: "Development land",
    status: "Under formal mandate",
    emirate: "Fujairah",
    district: "Port corridor",
    sizeValue: 168500,
    sizeUnit: "sq ft",
    tenure: "Registered land — emirate title",
    reference: "MVA-2026-114502",
    featured: false,
    publishedAt: "2026-07-30",
    images: [
      { src: fujairah, alt: "Fujairah coastline and port corridor" },
      { src: land, alt: "Development parcel, Fujairah" },
    ],
    features: [
      "Corridor access to the Port of Fujairah",
      "Industrial and logistics permitted use",
      "Coastal parcel with servicing programme",
      "Bunkering and bulk gateway catchment",
      "Residual land value framework available",
      "Registration through the emirate's land department",
    ],
    reraPermit: "Licensed real estate activity — emirate registration held",
    dldChannel: "Fujairah Land Department — registered title transfer",
    compliance: [
      "Mandate executed by Murivest Group Ltd",
      "KYC/AML verification before particulars release",
      "Presented to qualified investors under executed NDA",
    ],
  },
  {
    id: "mvx-11",
    title: "Civic-adjacent office campus — Abu Dhabi core",
    slug: "office-campus-abu-dhabi-core",
    summary:
      "An office campus asset in Abu Dhabi's government-adjacent core — institutional covenant with sovereign-adjacent occupancy, presented under formal mandate.",
    description:
      "The campus serves occupiers in the professional and public-services ecosystem of Abu Dhabi's central core. Abu Dhabi registration and tenancy frameworks differ from Dubai's; the asset profile reflects the emirate's registration department processes. Occupancy, WAULT and building documentation are released under executed NDA.",
    price: null,
    currency: "AED",
    priceQualifier: "On application",
    assetClass: "Office",
    status: "Under formal mandate",
    emirate: "Abu Dhabi",
    district: "Central core",
    sizeValue: 74300,
    sizeUnit: "sq ft",
    tenure: "Registered — municipal title",
    reference: "MVA-2026-114548",
    featured: false,
    publishedAt: "2026-07-11",
    images: [
      { src: abudhabi, alt: "Abu Dhabi central district" },
      { src: lobby, alt: "Office campus lobby, Abu Dhabi" },
    ],
    features: [
      "Campus configuration across two buildings",
      "Institutional and sovereign-adjacent covenant",
      "Structured parking and service yard",
      "WAULT released under NDA",
      "Abu Dhabi registration framework",
      "Building engineering documentation available",
    ],
    reraPermit: "Licensed real estate activity — emirate registration held",
    dldChannel: "Abu Dhabi real estate registration — municipal transfer process",
    compliance: [
      "Mandate executed by Murivest Group Ltd",
      "KYC/AML verification before particulars release",
      "Presented to qualified investors under executed NDA",
    ],
  },
  {
    id: "mvx-12",
    title: "Marina-front commercial floor — Dubai Creek Harbour",
    slug: "marina-front-commercial-floor-dubai-creek-harbour",
    summary:
      "A marina-front commercial floor within the Dubai Creek Harbour district — the master-planned waterfront extension of the city's core, under formal mandate.",
    description:
      "The floor occupies a marina-front position within Dubai Creek Harbour, the master-planned district under Emaar's development programme at the mouth of the historic creek. Specification, covenant and district phasing particulars are released to qualified investors under executed NDA. Title registration executes through the Dubai Land Department.",
    price: null,
    currency: "AED",
    priceQualifier: "On application",
    assetClass: "Mixed-use",
    status: "Under formal mandate",
    emirate: "Dubai",
    district: "Dubai Creek Harbour",
    sizeValue: 16740,
    sizeUnit: "sq ft",
    tenure: "Freehold — title deed registered",
    reference: "MVA-2026-114593",
    featured: false,
    publishedAt: "2026-06-27",
    images: [
      { src: creek, alt: "Dubai Creek Harbour district" },
      { src: difc, alt: "Dubai commercial district" },
    ],
    features: [
      "Marina-front orientation with promenade access",
      "Master-planned district under active build-out",
      "Retail and office permitted content",
      "Metro extension programme serving the district",
      "Passing income with district growth exposure",
      "Title registered with the Dubai Land Department",
    ],
    reraPermit: "RERA Activity Permit — Brokerage (Trakheesi)",
    dldChannel: "Dubai Land Department — title transfer through a registration trustee",
    compliance: [
      "Mandate executed by Murivest Group Ltd",
      "KYC/AML verification before particulars release",
      "Presented to qualified investors under executed NDA",
    ],
  },
];

export const FEATURED_PROPERTIES = PROPERTIES.filter((p) => p.featured);

export function getProperty(slug: string): Property | undefined {
  return PROPERTIES.find((p) => p.slug === slug);
}

export function getPropertySlugs(): string[] {
  return PROPERTIES.map((p) => p.slug);
}
