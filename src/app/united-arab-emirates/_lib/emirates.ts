/* The Seven Emirates — distinct research profiles.
   Only structural, publicly established facts are used.
   Quantitative indicators are published through the Economic
   Observatory once bound to a primary source; until then the
   gap is identified rather than filled with estimates. */

import type { StaticImageData } from "next/image";
import abudhabiImg from "../_assets/abudhabi.jpg";
import dubaiCreekImg from "../_assets/dubai-creek.jpg";
import sharjahImg from "../_assets/sharjah.jpg";
import landImg from "../_assets/land.jpg";
import rakImg from "../_assets/rak.jpg";
import fujairahImg from "../_assets/fujairah.jpg";

export type EmirateProfile = {
  slug: string;
  name: string;
  arabicName: string;
  image: StaticImageData;
  tagline: string;
  introEn: string[];
  introAr: string;
  facts: { label: string; value: string; note?: string }[];
  districts: string[];
  economy: { heading: string; body: string[] };
  land: { heading: string; body: string[] };
  property: { heading: string; body: string[] };
  infrastructure: { heading: string; body: string[] };
  considerations: { heading: string; body: string[] };
};

export const EMIRATES: EmirateProfile[] = [
  {
    slug: "abu-dhabi",
    name: "Abu Dhabi",
    arabicName: "أبوظبي",
    image: abudhabiImg,
    tagline: "The capital emirate — sovereign capital, energy and long-horizon institutions.",
    introEn: [
      "Abu Dhabi is the largest emirate by land area and the political capital of the federation. It anchors the union\u2019s fiscal position through hydrocarbon resources, sovereign investment institutions and an increasingly diversified industrial and services economy.",
      "For institutional capital, the emirate combines long-horizon sovereign institutions with a maturing commercial property market — Grade A offices around Al Maryah Island and the financial centre of ADGM, cultural infrastructure on Saadiyat Island, and industrial and logistics land at KIZAD and Mussafah.",
    ],
    introAr: "أبوظبي هي أكبر إمارات الاتحاد مساحةً وعاصمته السياسية، وتقوم اقتصادها على الطاقة والمؤسسات السيادية والصناعة والخدمات المالية، وتُعد سوقاً عقارية تجارية ناضجة تجذب رؤوس الأموال المؤسسية.",
    facts: [
      { label: "Status", value: "Capital of the federation" },
      { label: "Land area", value: "Approximately 67,340 km\u00B2", note: "Approximate gazetteer figure — about 87 per cent of the federation\u2019s land area; verify against the Federal Competitiveness and Statistics Centre" },
      { label: "Financial centre", value: "Abu Dhabi Global Market (ADGM)" },
      { label: "Key economic anchors", value: "Energy, sovereign investment institutions, industry, tourism, culture" },
    ],
    districts: [
      "ADGM — Al Maryah Island",
      "Saadiyat Island",
      "Yas Island",
      "Al Reem Island",
      "Corniche and CBD",
      "KIZAD — Khalifa Industrial Zone",
      "Mussafah industrial",
      "Khalifa Port",
      "Al Ain",
      "Al Dhafra region",
    ],
    economy: {
      heading: "The economic engine",
      body: [
        "The emirate\u2019s economy rests on energy resources managed across long investment horizons, with hydrocarbon revenues channelled through sovereign institutions into a diversified industrial base — aluminium, petrochemicals, advanced manufacturing — and into services.",
        "Abu Dhabi\u2019s Economic Vision, together with federal strategy, directs capital toward non-oil growth: financial services through ADGM, technology and innovation districts, and cultural and hospitality assets that extend the visitor economy beyond the leisure segment.",
        "For commercial real estate, the relevant demand chain is institutional: government-linked enterprises, the financial centre\u2019s growing tenant base, and the industrial programme that drives warehousing and logistics land demand.",
      ],
    },
    land: {
      heading: "Land and geography",
      body: [
        "The emirate comprises the capital island and its surrounding districts, the Al Ain hinterland to the south-east, and the Al Dhafra region to the west. Land allocation is controlled and planned at emirate level through dedicated authorities.",
        "Foreign ownership eligibility is location-specific and structure-specific: designated investment zones permit non-Emirati ownership, while other areas remain restricted. Entitlements, permitted use and development rights follow emirate-level planning frameworks and must be verified asset by asset.",
      ],
    },
    property: {
      heading: "Commercial property profile",
      body: [
        "The office market is organised around Al Maryah Island — where ADGM anchors a Grade A financial district — alongside the older CBD on and around Corniche areas, and emerging business addresses on Al Reem and Yas islands.",
        "Industrial and logistics demand concentrates at KIZAD and Mussafah, supported by Khalifa Port. Retail is anchored by super-regional malls and community centres, while hospitality benefits from Saadiyat\u2019s cultural institutions and beachfront resort stock.",
      ],
    },
    infrastructure: {
      heading: "Infrastructure and connectivity",
      body: [
        "Zayed International Airport anchors long-haul connectivity; Khalifa Port provides deep-water container capacity with industrial land adjacency; and the Etihad Rail network is extending freight connectivity across the federation.",
        "Road corridors — the E11 coastal artery and the E311 inland route — tie the capital to Dubai and the northern emirates, while Al Ain\u2019s cross-border position links the emirate to Oman.",
      ],
    },
    considerations: {
      heading: "Considerations for capital",
      body: [
        "The institutional proposition is patient: sovereign-linked demand, an evolving financial centre and industrial land economics reward underwriting that looks through cycles rather than trading them.",
        "Investors should underwrite leasing depth in the financial district, the pace of institutional migration into ADGM-regulated premises, and the distinction between investment-zone ownership entitlements and other tenures. Each claim on this page is structural and qualitative; market metrics publish through the Economic Observatory when verified.",
      ],
    },
  },
  {
    slug: "dubai",
    name: "Dubai",
    arabicName: "دبي",
    image: dubaiCreekImg,
    tagline: "The global crossroads — trade, finance, aviation and the deepest commercial market.",
    introEn: [
      "Dubai is the federation\u2019s commercial heart and one of the world\u2019s most internationally connected cities. Its economy is built on trade, aviation, logistics, financial services, tourism and real estate — an economic structure with almost no direct reliance on hydrocarbons.",
      "The emirate hosts the deepest and most liquid commercial property market in the UAE, organised around the Dubai International Financial Centre, Business Bay, the Jebel Ali corridor, Dubai South and a dense lattice of specialised free zones.",
    ],
    introAr: "دبي مركز عالمي للتجارة والتمويل والخدمات، ويقوم اقتصادها على الطيران واللوجستيات والخدمات المالية والسياحة، وتُشكّل العقارات التجارية ركيزة أساسية من بنيتها الاقتصادية.",
    facts: [
      { label: "Status", value: "Commercial capital of the federation" },
      { label: "Land area", value: "Approximately 3,885 km\u00B2", note: "Approximate gazetteer figure; verify against Dubai Statistics Center" },
      { label: "Financial centre", value: "Dubai International Financial Centre (DIFC)" },
      { label: "Key economic anchors", value: "Trade, aviation, logistics, financial services, tourism, real estate" },
    ],
    districts: [
      "Dubai International Financial Centre (DIFC)",
      "Downtown Dubai",
      "Business Bay",
      "Sheikh Zayed Road corridor",
      "Jumeirah Lakes Towers",
      "Dubai Marina",
      "Dubai Internet City and Dubai Media City",
      "Dubai Creek Harbour",
      "Expo City",
      "Jebel Ali and JAFZA",
      "Dubai South",
      "Dubai Industrial City",
    ],
    economy: {
      heading: "The economic engine",
      body: [
        "Dubai\u2019s economic model converts geography into commerce: the emirate sits between the major capital pools of Europe, Asia and Africa, and its ports, airports and free zones exist to move goods, people, companies and money across that position.",
        "The Dubai Economic Agenda D33 directs the emirate toward deepening its position as a global financial and trading centre, with the DIFC as the common-law financial hub, JAFZA as the industrial and trading core, and Dubai South as the aviation-linked logistics frontier.",
        "Commercial property demand follows the tenant economy: professional services, trading houses, technology firms, and the hospitality and retail sectors that serve the visitor economy.",
      ],
    },
    land: {
      heading: "Land and geography",
      body: [
        "Dubai\u2019s urban structure runs from Deira and the Creek through the CBD corridor to Jebel Ali and Dubai South, with a parallel northern band along the marina and Jumeirah coastline. Land is planned and released through the emirate\u2019s land and planning authorities.",
        "Since 2002, designated areas permit foreign freehold ownership; elsewhere tenure is leasehold or restricted. The distinction between freehold zones, leasehold structures and planning entitlements is asset-specific and must be verified through the Dubai Land Department.",
      ],
    },
    property: {
      heading: "Commercial property profile",
      body: [
        "The office market spans the DIFC\u2019s institutional stock, the dense business districts of Business Bay and Sheikh Zayed Road, specialised campuses at Dubai Internet City and Dubai Media City, and emerging addresses at Dubai Creek Harbour and Expo City.",
        "Logistics and industrial demand clusters around Jebel Ali, Dubai Industrial City and Dubai South, where port, airport and free-zone adjacency defines value. Retail is dominated by super-regional destinations and a growing neighbourhood format. Hospitality depth is unmatched in the region.",
      ],
    },
    infrastructure: {
      heading: "Infrastructure and connectivity",
      body: [
        "Dubai International Airport and Al Maktoum International at Dubai South give the emirate one of the deepest aviation platforms in the world; Jebel Ali Port provides the region\u2019s largest container capacity; and the E11 and E311 corridors, together with the expanding metro and the Etihad Rail programme, carry the internal movement of people and freight.",
        "This infrastructure lattice is the physical expression of the emirate\u2019s economic model — and the primary reason logistics, hospitality and office assets concentrate where they do.",
      ],
    },
    considerations: {
      heading: "Considerations for capital",
      body: [
        "Liquidity is the attraction and cyclicality is the discipline: Dubai\u2019s commercial markets move with global capital flows, visitor economics and supply waves. Differential Underwriting — competing explanations, alternative assumptions, downside scenarios — is the appropriate discipline.",
        "Investors should underwrite supply pipelines against absorption, distinguish freehold from leasehold entitlements, and treat headline yields with the scepticism that gross-to-net adjustments and transaction cost structures demand.",
      ],
    },
  },
  {
    slug: "sharjah",
    name: "Sharjah",
    arabicName: "الشارقة",
    image: sharjahImg,
    tagline: "The cultural and industrial emirate — education, manufacturing and three coasts.",
    introEn: [
      "Sharjah is the federation\u2019s cultural capital and an industrial and educational centre with an unusual geography: the emirate stretches from the Gulf coast through the interior to a long eastern coastline on the Gulf of Oman.",
      "Its commercial property market is anchored by industrial and logistics land at SAIF Zone and Hamriyah Free Zone, an education and publishing cluster, and a family-oriented retail and hospitality economy distinct from Dubai\u2019s.",
    ],
    introAr: "الشارقة عاصمة الاتحاد الثقافية، وتمتد من الساحل الغربي إلى الساحل الشرقي، ويقوم اقتصادها على الصناعة والتعليم والنشر والخدمات، وتضم مناطق حرة وموانئ بارزة.",
    facts: [
      { label: "Status", value: "Cultural capital of the federation" },
      { label: "Land area", value: "Approximately 2,590 km\u00B2", note: "Approximate gazetteer figure; verify against official emirate sources" },
      { label: "Free zones", value: "SAIF Zone, Hamriyah Free Zone" },
      { label: "Key economic anchors", value: "Industry, education, culture, logistics, family tourism" },
    ],
    districts: [
      "Sharjah city conurbation",
      "SAIF Zone",
      "Hamriyah Free Zone",
      "Industrial districts",
      "Khor Fakkan",
      "Kalba",
      "Dibba — east coast",
    ],
    economy: {
      heading: "The economic engine",
      body: [
        "Sharjah\u2019s economy combines manufacturing and light industry with education, publishing and culture — the emirate hosts universities, research institutions and one of the region\u2019s most established book-fair and publishing ecosystems.",
        "The free-zone architecture — SAIF adjacent to the airport, Hamriyah with deep-water port access on the east coast — gives the emirate an industrial logistics proposition that complements, rather than competes with, the scale economics of Jebel Ali.",
        "Demand for commercial property follows these anchors: industrial tenancies, education-linked services, professional offices serving the northern emirates, and family retail.",
      ],
    },
    land: {
      heading: "Land and geography",
      body: [
        "The emirate\u2019s territory is fragmented and strategic: the capital on the Gulf coast, inland agricultural and desert belts, and the eastern arm that holds Khor Fakkan, Kalba and Dibba on the Gulf of Oman.",
        "Ownership and planning frameworks are emirate-specific. Foreign ownership eligibility is restricted relative to Dubai and Abu Dhabi, and is largely channelled through designated zones and structures — a distinction that must be verified for every parcel and asset.",
      ],
    },
    property: {
      heading: "Commercial property profile",
      body: [
        "Commercial stock concentrates in the Sharjah city conurbation — offices serving the resident and industrial economy, retail anchored by community malls, and warehouse supply in the free zones and industrial districts.",
        "The emirate also captures demand that overflows from Dubai: occupiers seeking cost advantage within the same labour market, and residents whose daily economics straddle the E11 and E311 corridors.",
      ],
    },
    infrastructure: {
      heading: "Infrastructure and connectivity",
      body: [
        "Sharjah International Airport serves the emirate\u2019s cargo and passenger base, while Hamriyah Free Zone\u2019s port and the east-coast harbours at Khor Fakkan and Fujairah adjacency give the emirate rare two-coast logistics reach.",
        "Highways E11, E311 and E611 bind Sharjah into the central UAE labour market; cross-emirate commuting is a defining feature of its residential and retail demand.",
      ],
    },
    considerations: {
      heading: "Considerations for capital",
      body: [
        "The emirate offers industrial and cost-led propositions with two-coast logistics reach, but the ownership framework is more restrictive and the market is thinner. Underwriting should weight tenure verification and exit liquidity accordingly.",
        "Market metrics for Sharjah publish through the Economic Observatory when bound to verified sources; the profile above is structural and qualitative by design.",
      ],
    },
  },
  {
    slug: "ajman",
    name: "Ajman",
    arabicName: "عجمان",
    image: landImg,
    tagline: "The compact emirate — industry, free-zone enterprise and coastal value.",
    introEn: [
      "Ajman is the smallest emirate by land area, a compact coastal jurisdiction north of Sharjah with an economy built on light manufacturing, the Ajman Free Zone, services and value-oriented residential and retail demand.",
      "Its commercial proposition is scale-appropriate: small-unit industrial and warehousing, cost-efficient office and retail, and a residential economy that serves the northern Dubai–Sharjah labour corridor.",
    ],
    introAr: "عجمان أصغر إمارات الاتحاد مساحةً، ويقوم اقتصادها على الصناعات الخفيفة والمنطقة الحرة والخدمات، وتُشكّل القيمة السكنية والتجارية الساحلية ميزتها التنافسية.",
    facts: [
      { label: "Status", value: "Smallest emirate by land area" },
      { label: "Land area", value: "Approximately 259 km\u00B2", note: "Approximate gazetteer figure; verify against official emirate sources" },
      { label: "Free zone", value: "Ajman Free Zone" },
      { label: "Key economic anchors", value: "Light industry, free-zone enterprise, services, value residential" },
    ],
    districts: [
      "Ajman creek and corniche",
      "Ajman Free Zone",
      "Adjacent industrial and logistics clusters",
      "E311 corridor",
      "Masfut enclave",
    ],
    economy: {
      heading: "The economic engine",
      body: [
        "Ajman\u2019s economy is entrepreneurial and cost-led. The Ajman Free Zone packages licensing and incorporation for regional traders and small enterprises, while industrial districts host light manufacturing that serves the wider UAE consumer economy.",
        "Commercial property demand is correspondingly granular: small industrial units, budget-to-mid office stock, neighbourhood retail, and residential rent that prices materially below the Dubai–Sharjah corridor while feeding the same labour market.",
      ],
    },
    land: {
      heading: "Land and geography",
      body: [
        "The emirate\u2019s territory is compact — the coastal capital, a small inland extension, and the Masfut enclave far to the south-east near the Omani border.",
        "Ownership frameworks have opened to foreign buyers in designated areas on freehold terms, one of the earlier northern-emirate jurisdictions to do so. Entitlements must be verified parcel by parcel through emirate authorities.",
      ],
    },
    property: {
      heading: "Commercial property profile",
      body: [
        "Commercial stock is concentrated in the capital along the creek and corniche, with warehouse and light-industrial clusters near the free zone and the E311 corridor.",
        "The investment case rests on yield spread relative to the central corridor, offset by thinner transaction depth and a smaller occupier base. Differential Underwriting is the correct lens: the same asset can carry materially different theses depending on exit assumptions.",
      ],
    },
    infrastructure: {
      heading: "Infrastructure and connectivity",
      body: [
        "Ajman sits directly on the E311 corridor with E11 coastal connectivity, placing it within the northern emirates\u2019 commuter and logistics lattice. Port capacity is small-scale; heavy logistics rely on neighbouring emirates\u2019 facilities.",
        "Infrastructure investment is continuous but modest in scale; the emirate\u2019s property economics are driven more by the corridor\u2019s labour market than by standalone infrastructure.",
      ],
    },
    considerations: {
      heading: "Considerations for capital",
      body: [
        "The emirate suits strategies that prize entry yield and small-unit granularity over liquidity. Investors should underwrite tenant quality, verify ownership entitlements formally, and size positions to the market\u2019s exit depth.",
      ],
    },
  },
  {
    slug: "umm-al-quwain",
    name: "Umm Al Quwain",
    arabicName: "أم القيوين",
    image: landImg,
    tagline: "The coastal emirate — maritime tradition, light industry and quiet growth.",
    introEn: [
      "Umm Al Quwain is the least densely developed of the seven Emirates — a coastal emirate between Sharjah and Ras Al Khaimah whose economy has historically rested on fishing, maritime tradition and light industry.",
      "Its contemporary proposition is emerging: industrial and residential growth along the E311 corridor, coastal tourism and waterside assets, and land economics that remain among the most accessible in the federation.",
    ],
    introAr: "أم القيوين إمارة ساحلية يقوم تاريخها على البحر والصيد والصناعات الخفيفة، وتشهد اليوم نمواً صناعياً وسكنياً وسياحياً مدروساً على امتداد ممر الساحل الشمالي.",
    facts: [
      { label: "Status", value: "Coastal emirate, northern federation" },
      { label: "Land area", value: "Approximately 777 km\u00B2", note: "Approximate gazetteer figure; verify against official emirate sources" },
      { label: "Free zone", value: "UAQ Free Trade Zone" },
      { label: "Key economic anchors", value: "Maritime economy, light industry, coastal tourism" },
    ],
    districts: [
      "UAQ capital and waterfront",
      "UAQ Free Trade Zone",
      "UAQ Industrial City",
      "Coastal lagoons",
      "Inland desert belts",
    ],
    economy: {
      heading: "The economic engine",
      body: [
        "The emirate\u2019s economy is anchored in the maritime sphere — fishing fleets, boat building, and waterfront activity — complemented by light manufacturing, a free trade zone, and a growing tourism segment built on beaches, lagoons and water sports.",
        "Commercial property demand is modest in volume but distinctive in kind: industrial units along the corridor, marine and waterfront assets, and early-stage hospitality and residential-led developments.",
      ],
    },
    land: {
      heading: "Land and geography",
      body: [
        "The emirate holds the coastal capital, inland desert belts, and a rich ecological coastline — lagoons and mangrove systems that carry environmental significance and planning weight.",
        "Development is measured and environmentally constrained in places; land use, protected areas and coastal permissions are central to any underwriting. Ownership eligibility is location-specific and must be verified with emirate authorities.",
      ],
    },
    property: {
      heading: "Commercial property profile",
      body: [
        "Commercial stock is limited: neighbourhood retail, light-industrial sheds, and a small hospitality base, with new residential-led projects introducing mixed-use demand around waterfront districts.",
        "The market is early in its institutional cycle. Where verified benchmarks are absent, Murivest UAE identifies the gap rather than presenting estimates — capital engaging here should commission location-specific diligence.",
      ],
    },
    infrastructure: {
      heading: "Infrastructure and connectivity",
      body: [
        "The emirate sits on the E11 coastal road between the Sharjah and Ras Al Khaimah conurbations, with E311 connectivity inland; no commercial airport or deep-water port exists, so connectivity is borrowed from neighbours.",
        "Water and power infrastructure is adequate for current scale; large-format logistics or tourism schemes should underwrite utility capacity explicitly.",
      ],
    },
    considerations: {
      heading: "Considerations for capital",
      body: [
        "The emirate rewards patient, development-led capital with coastal land access at the federation\u2019s most accessible price points — and penalises assumptions borrowed from neighbouring markets. Underwrite environmental permissions, utility capacity and exit depth explicitly.",
      ],
    },
  },
  {
    slug: "ras-al-khaimah",
    name: "Ras Al Khaimah",
    arabicName: "رأس الخيمة",
    image: rakImg,
    tagline: "The mountain emirate — manufacturing, quarrying, tourism and northern growth.",
    introEn: [
      "Ras Al Khaimah is the northernmost emirate — a jurisdiction of mountains, wadis and coastline whose economy combines heavy manufacturing and quarrying, agriculture in the wadi belts, and a fast-growing tourism and residential proposition.",
      "The RAKEZ industrial platform gives the emirate one of the region\u2019s most cost-effective manufacturing and logistics bases, while Al Marjan Island and the Hajar foothills anchor its tourism and branded-residential growth.",
    ],
    introAr: "رأس الخيمة إمارة جبلية ساحلية يقوم اقتصادها على التصنيع والمحاجر والزراعة والسياحة، وتُعد منصة صناعية فعّالة ووجهة سياحية صاعدة في شمال الاتحاد.",
    facts: [
      { label: "Status", value: "Northernmost emirate of the federation" },
      { label: "Land area", value: "Approximately 2,486 km\u00B2", note: "Approximate gazetteer figure; verify against official emirate sources" },
      { label: "Free zone", value: "Ras Al Khaimah Economic Zone (RAKEZ)" },
      { label: "Key economic anchors", value: "Manufacturing, quarrying, agriculture, tourism, residential growth" },
    ],
    districts: [
      "RAK city",
      "RAKEZ industrial platform",
      "Al Marjan Island",
      "Saqr Port industrial belt",
      "Hajar wadi belts",
    ],
    economy: {
      heading: "The economic engine",
      body: [
        "Ras Al Khaimah\u2019s industrial economy is unusually deep for its size: cement and quarrying, ceramics, aluminium, and diversified manufacturing that exports across the region, supported by the RAKEZ platform\u2019s licensing and land packages.",
        "Tourism adds a second engine — mountain and adventure tourism in the Hajar range, beach resorts on Al Marjan Island, and a residential market that has begun to attract branded-residence capital. Demand for commercial property follows both engines: industrial sheds and factories on one side, hospitality and mixed-use on the other.",
      ],
    },
    land: {
      heading: "Land and geography",
      body: [
        "The emirate\u2019s geography is the most varied in the federation — the Musandam peninsula approach in the north, fertile wadi belts inland, desert in the south-west, and a Gulf coastline with island developments.",
        "Foreign ownership is available in designated areas on freehold terms, notably around Al Marjan and selected districts; elsewhere tenure is restricted. Planning, quarrying rights and environmental constraints are active considerations and must be verified parcel by parcel.",
      ],
    },
    property: {
      heading: "Commercial property profile",
      body: [
        "The industrial stock — warehouses, factories and logistics sheds — is the emirate\u2019s institutional strength, priced for cost advantage and served by RAKEZ\u2019s land model. Office stock is compact and largely occupier-driven.",
        "The residential and hospitality pipeline is the growth story: island resorts, branded residences and mountain-adjacent developments that introduce new asset classes to the northern emirates.",
      ],
    },
    infrastructure: {
      heading: "Infrastructure and connectivity",
      body: [
        "Ras Al Khaimah International Airport serves passenger and cargo demand; Saqr Port handles bulk and industrial cargo; and the E311 and E11 corridors connect the emirate to the central conurbation within roughly an hour\u2019s drive.",
        "The Etihad Rail programme\u2019s northern extension is a structural development to monitor for freight-intensive industrial strategies.",
      ],
    },
    considerations: {
      heading: "Considerations for capital",
      body: [
        "Industrial value, tourism optionality and residential growth define the emirate\u2019s investment case. Investors should underwrite industrial tenancy depth, the delivery risk of the tourism pipeline, and quarrying and environmental constraints on land.",
      ],
    },
  },
  {
    slug: "fujairah",
    name: "Fujairah",
    arabicName: "الفجيرة",
    image: fujairahImg,
    tagline: "The east-coast gateway — bunkering, the port, and the Gulf of Oman frontier.",
    introEn: [
      "Fujairah is the only emirate whose coastline lies entirely on the Gulf of Oman — a position outside the Strait of Hormuz that defines its strategic role in the movement of oil, bunkering and bulk trade.",
      "Its economy is built on the port and the anchorage-based marine services cluster, storage and oil infrastructure, the FUJAIRAH free zone, and a tourism segment built on diving, mountains and clean-water coastline.",
    ],
    introAr: "الفجيرة بوابة الاتحاد على بحر عُمان، ويقوم اقتصادها على الميناء وخدمات التزود بالوقود البحري والتخزين والصناعة والسياحة الساحلية والجبلية.",
    facts: [
      { label: "Status", value: "Gulf of Oman coastline, east of the Strait of Hormuz" },
      { label: "Land area", value: "Approximately 1,165 km\u00B2", note: "Approximate gazetteer figure; verify against official emirate sources" },
      { label: "Free zone", value: "Fujairah Free Zone" },
      { label: "Key economic anchors", value: "Port and marine services, bunkering and storage, industry, diving tourism" },
    ],
    districts: [
      "Fujairah city",
      "Fujairah Port and industrial belt",
      "Fujairah Free Zone",
      "Dibba — north coast",
      "Kalba — south coast",
      "Wadi agricultural belts",
    ],
    economy: {
      heading: "The economic engine",
      body: [
        "Fujairah\u2019s economic identity is maritime energy logistics: bunkering, storage terminals, shipping services and bulk cargo organised around the port and the offshore anchorage — one of the world\u2019s most significant marine fuel locations.",
        "Around that core sits a diversifying economy: manufacturing in the free zone, agriculture in the wadi belts, and tourism that trades on the emirate\u2019s mountains, dive sites and coastline.",
      ],
    },
    land: {
      heading: "Land and geography",
      body: [
        "The emirate stretches along the east coast from Dibba in the north to Kalba in the south, backed by the Hajar mountains — geography that constrains and concentrates development along coastal plains and wadi corridors.",
        "Ownership eligibility is location-specific; designated zones and structures govern non-Emirati holdings. Coastal, environmental and port-adjacent land uses are active planning considerations requiring asset-level verification.",
      ],
    },
    property: {
      heading: "Commercial property profile",
      body: [
        "Commercial stock follows the port economy — industrial land, storage-adjacent facilities, shipping and trading offices — together with neighbourhood retail and a compact hospitality base focused on dive and beach tourism.",
        "The market is specialised and moderately sized. Institutional strategies here are typically logistics- or marine-infrastructure-led rather than diversified portfolio plays.",
      ],
    },
    infrastructure: {
      heading: "Infrastructure and connectivity",
      body: [
        "Fujairah Port provides deep-water multipurpose capacity outside the Strait of Hormuz; Fujairah International Airport adds regional connectivity; and the E89 and E99 corridors, with the Sheikh Khalifa highway linking to the interior, complete the transport lattice.",
        "The emirate\u2019s position on the global bunkering map gives its property market an anchor demand driver that is rare at this scale.",
      ],
    },
    considerations: {
      heading: "Considerations for capital",
      body: [
        "The proposition is specialisation: marine logistics and energy-adjacent real assets with a tourism kicker. Investors should underwrite shipping-cycle exposure, environmental and coastal permissions, and the depth of the local occupier base.",
      ],
    },
  },
];

export const EMIRATE_BY_SLUG: Record<string, EmirateProfile> = Object.fromEntries(
  EMIRATES.map((e) => [e.slug, e])
);
