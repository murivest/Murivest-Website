import { Cinzel, Jost } from '@/lib/fonts';
import type { Metadata } from 'next';
import Link from 'next/link';

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/1031-exchange';
const URL = `${BASE}${PATH}`;
const ORG_ID = `${BASE}/#organization`;
const WEBSITE_ID = `${BASE}/#website`;
const LAST_REVIEWED = '2026-11-21'; // update whenever the legal content is re-checked

const TITLE = '1031 Exchange into US Multifamily Apartments | Murivest';
const DESCRIPTION =
  'Mandate-only 1031 exchange advisory for family offices, institutions and private principals acquiring US multifamily apartments: replacement sourcing, 45/180-day deadline governance, DST and reverse structures.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    '1031 exchange multifamily',
    '1031 exchange apartments',
    'warehouse 1031 exchange',
    'industrial 1031 exchange',
    'US commercial real estate investment',
    'like-kind exchange advisory',
    'multifamily investment USA',
    'DST 1031 exchange',
    'reverse 1031 exchange',
    'replacement property sourcing',
    'commercial real estate advisory USA',
    '1031 exchange family office',
    '1031 exchange institutional investors',
    'tenant in common 1031 exchange',
    '1031 debt replacement',
    'FIRPTA 1031 exchange',
    'ultra high net worth real estate advisory',
    'Murivest Group Ltd',
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: 'Murivest Group Ltd',
    locale: 'en_US',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
  robots: {
    index: true,
    follow: true,
    'max-snippet': -1,
    'max-image-preview': 'large',
  },
};

/* ─── DATA ────────────────────────────────────────────────────── */
const CRUMBS = [
  { name: 'Home', path: '/' },
  { name: 'United States', path: '/usa' },
  { name: '1031 Exchange', path: PATH },
];

const KEY_FACTS = [
  { value: '45 Days', label: 'To identify replacement property' },
  { value: '180 Days', label: 'To close, or return due date if earlier' },
  { value: '§1031', label: 'Real property only since 2017' },
  { value: 'Form 8824', label: 'Filed for the year of exchange' },
];

const TOC = [
  { id: 'overview', num: 'I', label: 'Overview' },
  { id: 'audience', num: 'II', label: 'Who We Advise' },
  { id: 'arithmetic', num: 'III', label: 'The Arithmetic' },
  { id: 'multifamily', num: 'IV', label: 'Multifamily Thesis' },
  { id: 'geography', num: 'V', label: 'Where We Source' },
  { id: 'timeline', num: 'VI', label: 'The Clock' },
  { id: 'identification', num: 'VII', label: 'Identification' },
  { id: 'structures', num: 'VIII', label: 'Structures' },
  { id: 'mandate', num: 'IX', label: 'Our Mandate' },
  { id: 'process', num: 'X', label: 'Process' },
  { id: 'archetypes', num: 'XI', label: 'Representative Mandates' },
  { id: 'risks', num: 'XII', label: 'Risk' },
  { id: 'plain-words', num: 'XIII', label: 'In Plain Words' },
  { id: 'glossary', num: 'XIV', label: 'Glossary' },
  { id: 'faq', num: 'XV', label: 'FAQ' },
];

const BENEFITS = [
  {
    title: 'Tax deferral, compounded',
    desc: 'A completed exchange defers federal capital gains tax, depreciation recapture (up to 25%) and the 3.8% net investment income tax. Capital that would have left for the Treasury stays invested and keeps compounding.',
  },
  {
    title: 'Portfolio repositioning',
    desc: 'Move from management-intensive or late-cycle assets into better-located, more institutional property without a tax toll on the transition.',
  },
  {
    title: 'Estate efficiency',
    desc: 'Under current law, deferred gain can be eliminated at death through the step-up in basis. For family offices, the exchange is a multi-generational planning instrument, not merely a transaction.',
  },
];

const AUDIENCE = [
  {
    title: 'Institutions & Funds',
    desc: 'REITs, private equity real estate vehicles and taxable partnerships repositioning single assets or entire portfolios — including contributors weighing §721 UPREIT contributions alongside §1031 pathways.',
    focus: 'Portfolio sequencing and multi-asset deferral.',
  },
  {
    title: 'Family Offices',
    desc: 'Multi-generational capital consolidating scattered holdings into core multifamily, with an eye to basis step-up, depreciation planning and estate efficiency.',
    focus: 'Consolidation strategy and successor-ready structures.',
  },
  {
    title: 'Principals & Executives',
    desc: 'Founders and executives whose operating companies own the real estate — headquarters, plants, warehouses, depots — and who wish to convert operating property into passive, professionally managed residential income.',
    focus: 'One disposal, a disciplined residential portfolio.',
  },
  {
    title: 'Cross-Border Principals',
    desc: 'Non-US investors and family offices entering, or repositioning within, US real estate — where FIRPTA withholding, entity selection and home-country treaty treatment decide the net result.',
    focus: 'FIRPTA-aware structuring with specialist advisers.',
  },
];

const AT_A_GLANCE =
  'A 1031 exchange is a provision of Section 1031 of the US Internal Revenue Code that allows an investor to defer capital gains tax on the sale of investment real estate by reinvesting the proceeds in like-kind property — identifying replacements within 45 days and closing within 180. Since the Tax Cuts and Jobs Act of 2017, it applies to real property only. Murivest advises family offices, institutions and private principals on the sourcing, deadline governance and coordination of exchanges into US multifamily apartments.';

const EXHIBIT_ROWS = [
  { item: 'Sale price of the relinquished asset', taxable: '$10,000,000', exchange: '$10,000,000' },
  { item: 'Adjusted tax basis', taxable: '($4,000,000)', exchange: '($4,000,000)' },
  { item: 'Realised capital gain', taxable: '$6,000,000', exchange: '$6,000,000' },
  {
    item: 'Federal tax on gain (20% LTCG + 3.8% NIIT)',
    taxable: '($1,428,000)',
    exchange: 'Deferred',
  },
  { item: 'Equity available to reinvest', taxable: '$8,572,000', exchange: '$10,000,000' },
  { item: 'Portfolio value after ten years at 6%', taxable: '$15,351,000', exchange: '$17,908,000' },
  { item: 'Advantage of deferral', taxable: '—', exchange: '$2,557,000' },
];

const EXHIBIT_NOTE =
  'Illustrative only. Federal long-term capital gains rate of 20% plus the 3.8% net investment income tax; depreciation recapture (up to 25%), state taxes, transaction costs and financing are excluded, and the 6% growth rate is assumed for illustration. Figures rounded. Model your own position with your tax adviser.';

const MULTIFAMILY = [
  {
    title: 'Resilient Demand',
    desc: 'Housing is a non-discretionary expense. Apartment income has historically been steadier than office or retail, which supports lender appetite and exit liquidity.',
  },
  {
    title: 'Structural Undersupply',
    desc: 'Household formation, high ownership costs and constrained supply in many metros sustain renter demand. Submarket selection, not national headlines, determines returns.',
  },
  {
    title: 'Operational Scalability',
    desc: 'Professionally managed communities offer levers beyond appreciation: standardised operations, value-add programmes and rent growth.',
  },
  {
    title: 'Depreciation Shelter',
    desc: 'A new basis in replacement property resets depreciation (27.5 years for residential rental), and cost segregation can accelerate deductions. Model both with your tax adviser.',
  },
  {
    title: 'Lender Depth',
    desc: 'Fannie Mae and Freddie Mac provide competitive, long-dated debt for stabilised apartments, which improves the arithmetic of debt replacement.',
  },
  {
    title: 'Exit Optionality',
    desc: 'Apartments draw the deepest buyer pool in commercial real estate: private capital, REITs, institutions and further 1031 buyers.',
  },
];

const GEOGRAPHY = [
  {
    metro: 'Dallas–Fort Worth',
    note: 'Corporate relocations, diversified employment and continued household formation across a polycentric metro.',
  },
  {
    metro: 'Atlanta',
    note: 'A logistics and entertainment employment base with deep renter demand and expansive suburban growth corridors.',
  },
  {
    metro: 'Phoenix',
    note: 'Sustained in-migration and semiconductor-led employment growth, where the supply pipeline rewards rigorous submarket selection.',
  },
  {
    metro: 'Tampa–St. Petersburg',
    note: 'Population growth, no state income tax and coastal lifestyle demand supporting rental depth.',
  },
  {
    metro: 'Houston',
    note: 'Energy, healthcare and port employment at scale, with value spreads across submarkets.',
  },
  {
    metro: 'Charlotte',
    note: 'Banking-sector employment and a steady formation of professional households.',
  },
  {
    metro: 'Nashville',
    note: 'Healthcare, music and tourism employment within a fast-growing metropolitan population.',
  },
  {
    metro: 'Salt Lake City',
    note: 'Technology-led employment growth within a compact, supply-disciplined metro.',
  },
];

const TIMELINE = [
  {
    step: 'Day 0',
    title: 'Sale closes',
    desc: 'Proceeds go directly to the qualified intermediary. If the seller touches the funds, the exchange fails. The intermediary must be engaged before closing.',
  },
  {
    step: 'Day 45',
    title: 'Identification deadline',
    desc: 'Replacement properties must be identified in writing, signed and delivered to the intermediary or another permitted party. There are no extensions.',
  },
  {
    step: 'Day 180',
    title: 'Exchange deadline',
    desc: 'Close by day 180, or the return due date including extensions if earlier. Filing an extension protects the full 180 days.',
  },
  {
    step: 'Day 180+',
    title: 'Reporting',
    desc: 'Form 8824 is filed with the federal return for the year of the exchange, reporting the relinquished property, the replacement and the computation of deferred gain. Your tax counsel prepares it; we assemble the exchange file.',
  },
];

const ID_RULES = [
  {
    rule: 'Three-Property Rule',
    limit: 'Up to three properties, of any combined value.',
    use: 'The default. Concentrated, with the strongest control over diligence.',
  },
  {
    rule: '200% Rule',
    limit: 'Any number, if combined value is no more than 200% of the property sold.',
    use: 'Building a diversified apartment portfolio, or hedging against a failed closing.',
  },
  {
    rule: '95% Rule',
    limit: 'Any number, provided you acquire 95% of the value identified.',
    use: 'A fallback, rarely relied upon. In effect, a commitment to close on everything.',
  },
];

const STRUCTURES = [
  {
    tag: 'Selling first, buying second',
    title: 'Forward (Delayed) Exchange',
    desc: 'The standard structure. A qualified intermediary holds proceeds while you identify and acquire replacement property inside the statutory window.',
    consider: 'Diligence is compressed under a hard deadline.',
  },
  {
    tag: 'Buying before you have sold',
    title: 'Reverse Exchange',
    desc: 'An exchange accommodation titleholder holds either the replacement or the relinquished property under the safe harbor of Rev. Proc. 2008-16, within a 180-day parking period.',
    consider: 'Capital or financing is required for both properties at once.',
  },
  {
    tag: 'Value-add and renovation',
    title: 'Improvement Exchange',
    desc: 'Exchange proceeds fund improvements to the replacement property while a titleholder holds it, so the improved value counts toward the exchange.',
    consider: 'Improvements must be completed within 180 days to count.',
  },
  {
    tag: 'Passive, institutional ownership',
    title: 'Delaware Statutory Trust (DST)',
    desc: 'Fractional beneficial interests in a trust owning institutional multifamily, treated as like-kind real property under Rev. Rul. 2004-86. A useful backstop identification for investors leaving active management.',
    consider: 'Illiquid, no control over hold period, sold only through licensed securities professionals.',
  },
];

const MANDATE = [
  {
    title: 'Replacement Property Sourcing',
    desc: 'Off-market and brokered multifamily opportunities screened against your criteria: value, debt replacement, submarket fundamentals and sponsor quality.',
  },
  {
    title: 'Deadline Governance',
    desc: 'A day-by-day exchange calendar from the day we are engaged, with decision gates ahead of both deadlines so diligence never runs out the clock.',
  },
  {
    title: 'Intermediary & Counsel Coordination',
    desc: 'We work alongside your qualified intermediary, tax counsel and licensed US brokers to align escrow instructions, assignments and closing mechanics.',
  },
  {
    title: 'Structuring Advisory',
    desc: 'Forward, reverse, improvement and DST pathways weighed against your timing, leverage and control objectives, with trade-offs made explicit.',
  },
  {
    title: 'Cross-Border Principals',
    desc: 'For non-US investors and family offices, we coordinate with specialist advisers on FIRPTA, entity structuring and home-country tax treatment.',
  },
  {
    title: 'Portfolio Sequencing',
    desc: 'Multi-asset dispositions and acquisitions sequenced to preserve deferral, manage boot and serve your long-term allocation to US multifamily.',
  },
];

const PROCESS = [
  {
    title: 'Confidential Briefing',
    desc: 'We establish the relinquished asset, expected gain, debt position and your objectives for the replacement portfolio, ideally before the sale is under contract.',
  },
  {
    title: 'Criteria & Mandate',
    desc: 'Formal scope documentation, KYC/AML verification and a defined acquisition brief: markets, unit counts, vintage, leverage and hold period.',
  },
  {
    title: 'Sourcing & Screening',
    desc: 'Opportunities are screened against the brief and presented with underwriting summaries, so your 45-day identification is a decision, not a scramble.',
  },
  {
    title: 'Execution Coordination',
    desc: 'We align your qualified intermediary, counsel and licensed brokers through to closing, and track every deadline until the exchange is complete.',
  },
];

const ARCHETYPES = [
  {
    tag: 'The Executive Exit',
    situation:
      'A founder sells a manufacturing company together with its owned plant and offices, realising a substantial gain on the property.',
    mandate:
      'A forward exchange sequenced against the closing, sourcing a stabilised multifamily portfolio across two metros with agency debt in place.',
    outcome:
      'Operating real estate becomes passive residential income, fully deferred, managed by institutional operators.',
  },
  {
    tag: 'The Family Office Consolidation',
    situation:
      'Three legacy assets — a strip retail centre, a small office building and undeveloped land — held for a generation, each thinly managed.',
    mandate:
      'A multi-asset exchange under the 200% rule, consolidating into two core apartment communities, with a DST backstop identification reserved for the final leg.',
    outcome:
      'Scattered holdings become one reportable residential allocation, with succession-ready documentation.',
  },
  {
    tag: 'The Cross-Border Repositioning',
    situation:
      'A non-US family office sells a US office asset and wishes to remain in US real estate without triggering FIRPTA-driven leakage.',
    mandate:
      'Entity and withholding strategy coordinated with specialist counsel before the sale; a like-kind US residential replacement acquired inside the window.',
    outcome:
      'Continuity of US exposure, with the withholding position resolved before the clocks begin.',
  },
];

const ARCHETYPE_NOTE =
  'Archetypes are illustrative composites drawn from the kinds of briefs Murivest structures. They are not client disclosures, and outcomes depend on tax position, timing and market conditions.';

const RISKS = [
  {
    title: 'Boot',
    desc: 'Cash received, or debt reduction not replaced with new debt or added equity, is taxable. Match or exceed both value and debt on the replacement side.',
  },
  {
    title: 'Constructive Receipt',
    desc: 'Any access to sale proceeds, even briefly, disqualifies the exchange. Funds must remain with the qualified intermediary.',
  },
  {
    title: 'Related Parties',
    desc: 'Exchanges with related parties carry a two-year holding requirement under §1031(f). Early dispositions can trigger the deferred gain.',
  },
  {
    title: 'Holding Intent',
    desc: 'Both properties must be held for investment or business use. Property held primarily for resale, such as a flip, does not qualify.',
  },
  {
    title: 'Foreign vs US Property',
    desc: 'Real property inside and outside the United States is not like-kind under §1031(h). Capital relocating into US multifamily should be planned accordingly.',
  },
  {
    title: 'State-Level Rules',
    desc: 'Some states impose withholding or tracking obligations, and a few can claw back deferred gain if replacement property is bought out of state.',
  },
];

const IS_MURIVEST = [
  'A mandate-based commercial real estate advisory and sourcing firm.',
  'A deadline-governance partner, accountable for the 45/180 calendar from the day of engagement.',
  'A coordinator of qualified intermediaries, tax counsel and licensed US brokers.',
  'A counterpart working under written scope, with KYC/AML verification and NDA-gated diligence.',
];

const IS_NOT_MURIVEST = [
  'A qualified intermediary.',
  'A tax adviser, accountant or law firm.',
  'A licensed US real estate broker or dealer.',
  'A securities issuer, pooled fund or listing site.',
];

const GLOSSARY = [
  {
    term: 'Relinquished Property',
    def: 'The investment property being sold. Its closing starts both statutory clocks.',
  },
  {
    term: 'Replacement Property',
    def: 'The like-kind property identified within 45 days and acquired within 180.',
  },
  {
    term: 'Like-Kind',
    def: 'A broad standard for US real property held for investment or business use: an apartment building is like-kind to land, office, retail or industrial property.',
  },
  {
    term: 'Qualified Intermediary (QI)',
    def: 'The independent party that holds proceeds and prepares exchange documentation. Required for a delayed exchange, and engaged before the sale closes.',
  },
  {
    term: 'Boot',
    def: 'Any non-like-kind value received — cash, or net debt relief — taxable to the extent of gain realised.',
  },
  {
    term: 'Debt Replacement',
    def: 'The requirement to replace relinquished-property debt with equal or greater new debt, or additional cash equity, to avoid taxable boot.',
  },
  {
    term: 'Basis',
    def: 'The tax cost of property. A completed exchange carries basis over to the replacement, deferring gain until a future taxable disposition.',
  },
  {
    term: 'Cost Segregation',
    def: 'An engineering-based study that reclassifies building components into shorter depreciation lives, accelerating deductions on the new basis.',
  },
  {
    term: 'Delaware Statutory Trust (DST)',
    def: 'A trust holding institutional real estate in which investors hold fractional beneficial interests, treated as like-kind real property under Rev. Rul. 2004-86.',
  },
  {
    term: 'Tenant in Common (TIC)',
    def: 'Undivided fractional ownership of real property, recognised for 1031 purposes under the conditions of Rev. Rul. 2002-22.',
  },
  {
    term: 'FIRPTA',
    def: 'The Foreign Investment in Real Property Tax Act, under which dispositions of US real property by foreign persons carry statutory withholding unless an exception or withholding certificate applies.',
  },
  {
    term: 'Constructive Receipt',
    def: 'The disqualifying event of having sale proceeds available for use, even briefly, rather than leaving them with the qualified intermediary.',
  },
];

const FAQS = [
  {
    question: 'What is a 1031 exchange?',
    answer:
      'A 1031 exchange, named after Section 1031 of the Internal Revenue Code, allows an investor who sells real property held for investment or business use to defer capital gains tax by reinvesting the proceeds in like-kind real property. Since the Tax Cuts and Jobs Act of 2017, the provision applies only to real property.',
  },
  {
    question: 'Can I use a 1031 exchange to buy multifamily apartments?',
    answer:
      'Yes. Under the like-kind standard for real property, an investor may exchange into multifamily apartment buildings from almost any other investment real estate in the United States, including land, retail, office, industrial or other residential rental property, provided both properties are held for investment or business use.',
  },
  {
    question: 'What are the 45-day and 180-day deadlines?',
    answer:
      'The investor has 45 calendar days from the closing of the sale to identify replacement property in writing, and must complete the purchase within 180 days of the sale or by the due date, including extensions, of the tax return for that year, whichever comes first. Neither deadline can be extended except in limited federally declared disaster circumstances.',
  },
  {
    question: 'What is a qualified intermediary and do I need one?',
    answer:
      'A qualified intermediary, or QI, is an independent third party that holds the sale proceeds and facilitates the exchange documentation. A QI is effectively required for a delayed exchange because the investor cannot take possession of the funds. The QI must be engaged before the relinquished property closes.',
  },
  {
    question: 'How many properties can I identify?',
    answer:
      'Under the three-property rule you may identify up to three properties of any value. Under the 200% rule you may identify any number whose combined fair market value does not exceed 200% of the relinquished property. Under the 95% rule you may identify more, but you must acquire at least 95% of the value identified.',
  },
  {
    question: 'What is boot in a 1031 exchange?',
    answer:
      'Boot is any value received in the exchange that is not like-kind real property, typically cash or net debt relief. Boot is taxable to the extent of the gain realised. To defer all gain, the replacement property should be of equal or greater value, and equity and debt should be fully reinvested.',
  },
  {
    question: 'Can a 1031 exchange be used for a Delaware Statutory Trust?',
    answer:
      'Yes. Under IRS Revenue Ruling 2004-86, a properly structured Delaware Statutory Trust interest is treated as an interest in real property for 1031 purposes. DSTs are securities offered through licensed professionals, are illiquid, and give investors no control over the hold period.',
  },
  {
    question: 'Can non-US investors use a 1031 exchange?',
    answer:
      'Non-US persons may use a 1031 exchange when selling US real property and buying US replacement property, but FIRPTA withholding, entity structure and home-country tax treatment require specialist advice. Foreign real property and US real property are not like-kind to each other.',
  },
  {
    question: 'What happens if I miss a deadline or the exchange fails?',
    answer:
      'If the identification or closing deadline is missed, the exchange fails and the transaction is treated as a taxable sale. The gain, including depreciation recapture, becomes taxable in the year of sale. This is why replacement-property sourcing should begin before the relinquished property is under contract.',
  },
  {
    question: 'How is a 1031 exchange different from an Opportunity Zone investment?',
    answer:
      'A 1031 exchange defers gain by rolling the full proceeds from one US investment property into another, and can be repeated across successive acquisitions. A Qualified Opportunity Fund investment defers eligible gain reinvested within 180 days and can exclude tax on the fund investment\u2019s own appreciation after a ten-year hold, but it requires investing the gain itself rather than the entire proceeds and applies to a wider range of assets. The two are complementary rather than competing; many portfolios use both. Compare them with your tax adviser in light of your own position.',
  },
  {
    question: 'What is debt replacement and why does it matter?',
    answer:
      'To defer all gain, the value of the replacement property and its net mortgage debt must equal or exceed those of the relinquished property. If new debt plus added cash equity falls short, the shortfall is taxable boot. This is why debt replacement should be underwritten as carefully as the asset itself — agency, bank and debt-fund execution each behave differently inside a 180-day window.',
  },
  {
    question: 'Can I complete a partial 1031 exchange?',
    answer:
      'Yes. An exchange can be partial: gain is deferred to the extent that value, equity and debt are reinvested, and any balance received — cash or debt relief — is taxable boot. Partial exchanges are common where the ideal replacement is smaller than the asset sold.',
  },
  {
    question: 'What is the difference between a DST and a TIC?',
    answer:
      'Both are fractional ownership structures recognised for 1031 purposes — DST interests under Rev. Rul. 2004-86 and TIC interests under Rev. Rul. 2002-22. A DST is a passive trust interest offered as a security, with no investor control over decisions; a TIC is direct undivided ownership in which co-owners retain certain management rights under the revenue ruling\u2019s conditions. DSTs suit investors exiting active management entirely; TICs suit those who want direct title with shared governance.',
  },
  {
    question: 'Does the replacement property have to be in the same state?',
    answer:
      'No. Like-kind treatment applies nationwide, so property sold in one state may be replaced in any other. But state-level withholding on the sale, and rules in some states that track or claw back deferred gain when replacement property is located elsewhere, should be modelled before the sale closes.',
  },
  {
    question: 'How many times can I use a 1031 exchange?',
    answer:
      'There is no statutory limit. A common long-horizon strategy is to exchange through successive acquisitions and hold the final asset until death, when the stepped-up basis eliminates the deferred gain for heirs. The strategy works precisely because it is how the provision is designed to operate.',
  },
  {
    question: 'Is Murivest a tax adviser or a licensed US broker?',
    answer:
      'No. Murivest provides mandate-based commercial real estate advisory and sourcing, working alongside the investor\u2019s tax counsel, qualified intermediary and licensed US brokers on every transaction. Nothing on this page is tax, legal or investment advice.',
  },
];

const RELATED = [
  { label: 'United States Advisory', href: '/usa' },
  { label: 'Global Research', href: '/research' },
  { label: 'Governance & Mandate Standards', href: '/compliance' },
  { label: 'About Murivest', href: '/about' },
];

const SOURCES = [
  {
    label: 'IRS: Like-Kind Exchanges Under IRC Section 1031',
    href: 'https://www.irs.gov/businesses/small-businesses-self-employed/like-kind-exchanges-under-irc-section-1031',
  },
  {
    label: 'IRS: About Form 8824, Like-Kind Exchanges',
    href: 'https://www.irs.gov/forms-pubs/about-form-8824',
  },
  {
    label: '26 U.S.C. §1031: Exchange of real property held for productive use or investment',
    href: 'https://www.law.cornell.edu/uscode/text/26/1031',
  },
  {
    label: 'Treasury Regulation §1.1031(k)-1: Treatment of deferred exchanges',
    href: 'https://www.ecfr.gov/current/title-26/section-1.1031(k)-1',
  },
  {
    label: 'IRS Revenue Ruling 2004-86: DST interests as like-kind real property (PDF)',
    href: 'https://www.irs.gov/pub/irs-drop/rr-04-86.pdf',
  },
  {
    label: 'IRS Revenue Ruling 2002-22: Tenant-in-common interests as like-kind (PDF)',
    href: 'https://www.irs.gov/pub/irs-drop/rr-02-22.pdf',
  },
  {
    label: 'IRS Revenue Procedure 2008-16: Reverse exchange safe harbor (PDF)',
    href: 'https://www.irs.gov/pub/irs-drop/rp-08-16.pdf',
  },
];

/* ─── FONTS ───────────────────────────────────────────────────── */
const cinzel = Cinzel({ subsets: ['latin'], weight: ['400'], display: 'swap' });
const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

/* ─── SHARED STYLES ───────────────────────────────────────────── */
const H2 = 'font-serif text-3xl md:text-4xl lg:text-[2.75rem] text-[#2C2C2C] leading-[1.1]';
const H2_DARK = 'font-serif text-3xl md:text-4xl lg:text-[2.75rem] text-[#F8F7F4] leading-[1.1]';
const BODY = 'text-[14px] leading-[1.9] text-[#5A5A5A] font-light';
const SECTION_PAD = 'max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-24 lg:py-36';
const FOCUS =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B7355] focus-visible:ring-offset-2';
const BTN_LIGHT = `inline-flex items-center justify-center px-8 py-4 bg-[#0B3D2E] text-[#F8F7F4] text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#8B7355] transition-colors duration-500 ${FOCUS}`;
const BTN_DARK = `inline-flex items-center justify-center px-8 py-4 bg-[#F8F7F4] text-[#0B3D2E] text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#C9A87C] transition-colors duration-500 ${FOCUS} focus-visible:ring-offset-[#17251D]`;
const BTN_GHOST = `inline-flex items-center justify-center px-8 py-4 border border-white/40 text-[#F8F7F4] text-[11px] tracking-[0.2em] uppercase font-medium hover:border-[#C9A87C] hover:text-[#C9A87C] transition-colors duration-500 ${FOCUS} focus-visible:ring-offset-[#17251D]`;

/* ─── LOCAL PRIMITIVES ────────────────────────────────────────── */
function Eyebrow({
  children,
  dark = false,
  num,
}: {
  children: React.ReactNode;
  dark?: boolean;
  num?: string;
}) {
  return (
    <div className="flex items-center gap-3 mb-6">
      {num && (
        <span
          className={`font-serif text-[15px] leading-none ${
            dark ? 'text-[#C9A87C]' : 'text-[#8B7355]'
          }`}
        >
          {num}
        </span>
      )}
      <span className={`w-8 h-[1px] ${dark ? 'bg-[#C9A87C]' : 'bg-[#8B7355]'}`} />
      <p
        className={`text-[10px] tracking-[0.35em] uppercase font-medium ${
          dark ? 'text-[#C9A87C]' : 'text-[#8B7355]'
        }`}
      >
        {children}
      </p>
    </div>
  );
}

function TextLink({
  href,
  children,
  dark = false,
}: {
  href: string;
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase font-medium transition-colors duration-300 ${
        dark ? 'text-[#C9A87C] hover:text-white' : 'text-[#8B7355] hover:text-[#2C2C2C]'
      }`}
    >
      <span>{children}</span>
      <span className="w-6 h-[1px] bg-current group-hover:w-10 transition-all duration-300" />
    </Link>
  );
}

/* ─── STRUCTURED DATA ─────────────────────────────────────────── */
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': ORG_ID,
      name: 'Murivest Group Ltd',
      alternateName: 'Murivest',
      url: BASE,
      logo: `${BASE}/logo.png`,
      knowsAbout: [
        '1031 exchanges',
        'Delaware Statutory Trusts',
        'Tenant in common structures',
        'US multifamily investment',
        'FIRPTA',
        'Qualified intermediaries',
        'Commercial real estate advisory',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: BASE,
      name: 'Murivest Group Ltd',
      publisher: { '@id': ORG_ID },
      inLanguage: 'en-US',
    },
    {
      '@type': 'WebPage',
      '@id': `${URL}#webpage`,
      url: URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: 'en-US',
      dateModified: LAST_REVIEWED,
      isPartOf: { '@id': WEBSITE_ID },
      publisher: { '@id': ORG_ID },
      breadcrumb: { '@id': `${URL}#breadcrumb` },
      about: { '@id': `${URL}#service` },
      mainEntity: { '@id': `${URL}#service` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${URL}#breadcrumb`,
      itemListElement: CRUMBS.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        item: `${BASE}${c.path === '/' ? '' : c.path}`,
      })),
    },
    {
      '@type': 'Service',
      '@id': `${URL}#service`,
      name: '1031 Exchange Advisory for US Multifamily Investors',
      serviceType: 'Commercial real estate advisory',
      category: 'Tax-deferred real estate advisory',
      description: DESCRIPTION,
      provider: { '@id': ORG_ID },
      areaServed: { '@type': 'Country', name: 'United States' },
      audience: {
        '@type': 'Audience',
        audienceType:
          'Institutional investors, family offices and ultra-high-net-worth individuals',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: '1031 exchange advisory services',
        itemListElement: MANDATE.map((m) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: m.title, description: m.desc },
        })),
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${URL}#faq`,
      mainEntity: FAQS.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
  ],
};

/* ─── MAIN PAGE ───────────────────────────────────────────────── */
export default function USA1031ExchangePage() {
  return (
    <main className="bg-[#F8F7F4] text-[#2C2C2C] antialiased selection:bg-[#8B7355]/20">
      {/* SCHEMA.ORG */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
        }}
      />

      {/* ═══════════════════════════════════════════════════════════
          HERO
      ═══════════════════════════════════════════════════════════ */}
      <section className="relative w-full overflow-hidden bg-[#17251D] text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_80%_0%,rgba(201,168,124,0.14),transparent_60%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0B3D2E]/40 via-transparent to-black/30"
        />
        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 pt-16 pb-20 lg:pt-24 lg:pb-28">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-16 lg:mb-24">
            <ol className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] tracking-[0.25em] uppercase">
              {CRUMBS.map((c, i) => {
                const last = i === CRUMBS.length - 1;
                return (
                  <li key={c.path} className="flex items-center gap-3">
                    {last ? (
                      <span aria-current="page" className="text-white">
                        {c.name}
                      </span>
                    ) : (
                      <>
                        <Link
                          href={c.path}
                          className="text-[#C9A87C] hover:text-white transition-colors duration-300"
                        >
                          {c.name}
                        </Link>
                        <span aria-hidden="true" className="text-white/30">
                          /
                        </span>
                      </>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>

          <p
            className={`${cinzel.className} text-sm sm:text-base uppercase tracking-[0.3em] text-[#C9A87C]`}
          >
            Murivest
            <span className={`${jost.className} ml-4 text-[10px] font-light tracking-[0.5em]`}>
              United States
            </span>
          </p>
          <div className="mt-3 h-px w-16 bg-[#C9A87C]/60" />

          <h1 className="mt-10 max-w-4xl font-serif text-4xl sm:text-5xl lg:text-[4rem] leading-[1.08] text-[#F8F7F4]">
            The tax you defer is{' '}
            <em className="italic text-[#C9A87C]">the capital you keep working.</em>
          </h1>
          <p className="mt-8 max-w-2xl text-[15px] sm:text-[16px] leading-[1.9] text-white/80 font-light">
            Murivest advises institutional investors, family offices and private principals on
            1031 exchanges into US multifamily apartments. We source the replacement asset, govern
            both deadlines and coordinate your intermediary, counsel and brokers, so that a
            tax-deferred exit becomes a disciplined entry. Engagements are accepted on a
            mandate-only basis, alongside your existing advisers.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row gap-4">
            <Link href="/usa/contact" className={BTN_DARK}>
              Request a Mandate
            </Link>
            <a href="#timeline" className={BTN_GHOST}>
              Understand the 45/180 Clock
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-[10px] tracking-[0.3em] uppercase text-white/50 font-light">
            <span>Mandate-only engagements</span>
            <span aria-hidden="true" className="text-[#C9A87C]">
              ·
            </span>
            <span>KYC/AML verified</span>
            <span aria-hidden="true" className="text-[#C9A87C]">
              ·
            </span>
            <span>Adviser-coordinated</span>
          </div>

          {/* Stat rail */}
          <dl
            aria-label="1031 exchange key facts"
            className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 border-t border-white/10 pt-10"
          >
            {KEY_FACTS.map((f) => (
              <div key={f.value}>
                <dt className="font-serif text-3xl md:text-4xl text-[#F8F7F4] mb-2">{f.value}</dt>
                <dd className="text-[10px] tracking-[0.2em] uppercase text-white/60 font-medium leading-relaxed">
                  {f.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          ON THIS PAGE — sticky contents bar
          NOTE: assumes no fixed global header on this route. If your
          global header is fixed, change `top-0` to clear it (e.g. `top-20`).
      ═══════════════════════════════════════════════════════════ */}
      <nav
        aria-label="On this page"
        className="sticky top-0 z-40 bg-[#F8F7F4]/95 backdrop-blur-sm border-b border-[#E5E2DC]"
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 overflow-x-auto">
          <ul className="flex gap-6 lg:gap-8 py-5 whitespace-nowrap">
            {TOC.map((t) => (
              <li key={t.id}>
                <a
                  href={`#${t.id}`}
                  className="group inline-flex items-baseline gap-2 text-[11px] tracking-[0.2em] uppercase text-[#5A5A5A] hover:text-[#8B7355] transition-colors duration-300"
                >
                  <span className="font-serif text-[12px] text-[#8B7355]/80 group-hover:text-[#C9A87C]">
                    {t.num}
                  </span>
                  <span>{t.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* ═══════════════════════════════════════════════════════════
          I · OVERVIEW
      ═══════════════════════════════════════════════════════════ */}
      <section id="overview" className="scroll-mt-24 bg-[#F8F7F4]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
            <div className="lg:col-span-4">
              <Eyebrow num="I">What It Is</Eyebrow>
              <h2 className={H2}>The most powerful provision in US real estate taxation.</h2>
              <div className="w-16 h-[1px] bg-[#E5E2DC] mt-8 hidden lg:block" />
            </div>
            <div className="lg:col-span-8 lg:border-l lg:border-[#E5E2DC] lg:pl-16">
              <p className="text-[16px] leading-[1.9] text-[#2C2C2C] font-light mb-6">
                A 1031 exchange allows a US real estate investor to defer federal capital gains
                tax by selling investment property and reinvesting the proceeds in like-kind real
                property, identifying replacements within 45 days and closing within 180. Since
                2017, it applies to real property only.
              </p>
              <p className={BODY}>
                Section 1031 of the Internal Revenue Code converts what would be a taxable event
                into a continuation of the same investment. For an investor sitting on a heavily
                appreciated asset, the difference is not marginal. It is the difference between
                reinvesting the whole of your equity and reinvesting what remains after the tax
                bill.
              </p>
              <p className={`${BODY} mt-6`}>
                The like-kind standard is broader than most principals expect: it is measured
                against the nature of the real property, not its use — an office tower, a
                warehouse, bare land or a portfolio of apartments are all like-kind to one
                another, provided each is held for investment or productive use in a trade or
                business. That breadth is the provision&rsquo;s strategic power: it frees capital
                to move across property types, not merely within them.
              </p>
              <p className={`${BODY} mt-6`}>
                Murivest advises on the half of the exchange that most investors underestimate:
                finding, underwriting and securing the right replacement asset inside a
                non-negotiable clock. We focus that discipline on one asset class, US multifamily
                apartments.
              </p>

              <div className="mt-10 border border-[#E5E2DC] bg-white">
                <div className="flex items-center gap-3 px-8 pt-6">
                  <span className="w-8 h-[1px] bg-[#C9A87C]" />
                  <p className="text-[10px] tracking-[0.35em] uppercase text-[#8B7355] font-medium">
                    At a glance
                  </p>
                </div>
                <p className="px-8 pb-8 pt-4 text-[14px] leading-[1.9] text-[#2C2C2C] font-light">
                  {AT_A_GLANCE}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-20 grid md:grid-cols-3 gap-px bg-[#E5E2DC] border border-[#E5E2DC]">
            {BENEFITS.map((b) => (
              <article
                key={b.title}
                className="group bg-white p-8 lg:p-10 hover:bg-[#F8F7F4] transition-colors duration-500"
              >
                <h3 className="text-[15px] font-semibold tracking-wide text-[#2C2C2C] mb-4 group-hover:text-[#8B7355] transition-colors duration-300">
                  {b.title}
                </h3>
                <p className="text-[13px] leading-[1.75] text-[#5A5A5A] font-light">{b.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          II · WHO WE ADVISE
      ═══════════════════════════════════════════════════════════ */}
      <section id="audience" className="scroll-mt-24 bg-white border-t border-[#E5E2DC]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-16">
            <div className="lg:col-span-7">
              <Eyebrow num="II">Who We Advise</Eyebrow>
              <h2 className={H2}>Four kinds of capital. One standard of governance.</h2>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className={BODY}>
                Murivest works by written mandate for four kinds of capital. The brief differs;
                the discipline — sourcing, deadlines, coordination — does not.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#E5E2DC] border border-[#E5E2DC]">
            {AUDIENCE.map((a, i) => (
              <article
                key={a.title}
                className="group bg-[#F8F7F4] p-8 lg:p-10 hover:bg-white transition-colors duration-500"
              >
                <p className="text-[11px] tracking-[0.2em] text-[#8B7355] font-medium mb-4">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="text-[15px] font-semibold tracking-wide text-[#2C2C2C] mb-3 group-hover:text-[#8B7355] transition-colors duration-300">
                  {a.title}
                </h3>
                <p className="text-[13px] leading-[1.75] text-[#5A5A5A] font-light">{a.desc}</p>
                <p className="text-[10px] tracking-[0.25em] uppercase text-[#8B7355] font-medium mt-6 pt-6 border-t border-[#E5E2DC]">
                  Mandate focus
                </p>
                <p className="text-[13px] leading-[1.75] text-[#2C2C2C] font-light mt-2">
                  {a.focus}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          III · THE ARITHMETIC
      ═══════════════════════════════════════════════════════════ */}
      <section id="arithmetic" className="scroll-mt-24 bg-[#F8F7F4] border-t border-[#E5E2DC]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-16">
            <div className="lg:col-span-7">
              <Eyebrow num="III">The Arithmetic of Deferral</Eyebrow>
              <h2 className={H2}>What deferral is worth on the day of sale.</h2>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className={BODY}>
                The case for deferral is arithmetic before it is legal. A simplified disposition,
                federal rates only:
              </p>
            </div>
          </div>

          <figure className="border border-[#E5E2DC] bg-white">
            <figcaption className="flex items-center justify-between gap-4 border-b border-[#E5E2DC] px-6 md:px-10 py-5">
              <span className="text-[10px] tracking-[0.35em] uppercase text-[#8B7355] font-medium">
                Exhibit A · A $10,000,000 Disposition
              </span>
              <span className="text-[11px] italic text-[#5A5A5A]/80 font-light hidden sm:block">
                Illustrative · federal rates only
              </span>
            </figcaption>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E5E2DC]">
                    <th
                      scope="col"
                      className="px-6 md:px-10 py-4 text-[10px] tracking-[0.25em] uppercase text-[#5A5A5A] font-medium"
                    >
                      Line item
                    </th>
                    <th
                      scope="col"
                      className="px-6 md:px-10 py-4 text-[10px] tracking-[0.25em] uppercase text-[#5A5A5A] font-medium text-right"
                    >
                      Taxable sale
                    </th>
                    <th
                      scope="col"
                      className="px-6 md:px-10 py-4 text-[10px] tracking-[0.25em] uppercase text-[#8B7355] font-medium text-right"
                    >
                      1031 exchange
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {EXHIBIT_ROWS.map((r, i) => {
                    const last = i === EXHIBIT_ROWS.length - 1;
                    return (
                      <tr
                        key={r.item}
                        className={`border-b border-[#E5E2DC] ${last ? 'bg-[#F8F7F4]' : ''}`}
                      >
                        <th
                          scope="row"
                          className="px-6 md:px-10 py-4 text-[13px] text-[#2C2C2C] font-light"
                        >
                          {r.item}
                        </th>
                        <td className="px-6 md:px-10 py-4 text-[14px] text-[#5A5A5A] font-light tabular-nums text-right">
                          {r.taxable}
                        </td>
                        <td
                          className={`px-6 md:px-10 py-4 text-[14px] tabular-nums text-right ${
                            last ? 'text-[#0B3D2E] font-medium' : 'text-[#2C2C2C] font-light'
                          }`}
                        >
                          {r.exchange}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="px-6 md:px-10 py-5 text-[11px] leading-[1.7] text-[#5A5A5A]/80 font-light border-t border-[#E5E2DC]">
              {EXHIBIT_NOTE}
            </p>
          </figure>

          <div className="mt-20 border-y border-[#E5E2DC] py-10 text-center">
            <p className="mx-auto max-w-3xl font-serif text-2xl md:text-[1.75rem] leading-[1.4] text-[#2C2C2C] italic">
              &ldquo;Deferral is not avoidance; it is reinvestment at full strength.&rdquo;
            </p>
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center text-[14px] leading-[1.9] text-[#5A5A5A] font-light">
            The deferred $1,428,000 never leaves the portfolio. It is principal — capital that
            compounds for as long as the investor keeps exchanging, and which current law can
            eliminate entirely at death through the step-up in basis.
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          IV · MULTIFAMILY THESIS
      ═══════════════════════════════════════════════════════════ */}
      <section id="multifamily" className="scroll-mt-24 bg-white border-t border-[#E5E2DC]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-16">
            <div className="lg:col-span-7">
              <Eyebrow num="IV">The Multifamily Thesis</Eyebrow>
              <h2 className={H2}>Why sophisticated capital exchanges into apartments.</h2>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className={BODY}>
                Multifamily is where tax deferral, durable demand and scalable operations converge.
                For investors consolidating or leaving other property types, it is the natural
                destination.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#E5E2DC] border border-[#E5E2DC]">
            {MULTIFAMILY.map((m, i) => (
              <article
                key={m.title}
                className="group bg-[#F8F7F4] p-8 lg:p-10 hover:bg-white transition-colors duration-500"
              >
                <p className="text-[11px] tracking-[0.2em] text-[#8B7355] font-medium mb-4">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="text-[15px] font-semibold tracking-wide text-[#2C2C2C] mb-3 group-hover:text-[#8B7355] transition-colors duration-300">
                  {m.title}
                </h3>
                <p className="text-[13px] leading-[1.75] text-[#5A5A5A] font-light">{m.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          MID-PAGE CTA
      ═══════════════════════════════════════════════════════════ */}
      <section className="bg-[#17251D] text-white">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-16 lg:py-20 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <p className="max-w-2xl font-serif text-2xl md:text-3xl leading-[1.3] text-[#F8F7F4]">
            The best exchanges are designed before the sale is signed.{' '}
            <span className="text-[#C9A87C]">Begin sourcing now.</span>
          </p>
          <Link href="/usa/contact" className={`${BTN_DARK} shrink-0`}>
            Request a Confidential Briefing
          </Link>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          V · WHERE WE SOURCE
      ═══════════════════════════════════════════════════════════ */}
      <section id="geography" className="scroll-mt-24 bg-[#F8F7F4]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-16">
            <div className="lg:col-span-7">
              <Eyebrow num="V">Where We Source</Eyebrow>
              <h2 className={H2}>Institutional metros, judged submarket by submarket.</h2>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className={BODY}>
                Mandate briefs concentrate on the major US multifamily metros — markets with the
                employment depth, household formation and lender infrastructure that
                institutional apartments require. The list is indicative, not exhaustive.
              </p>
            </div>
          </div>

          <dl className="border-t border-[#E5E2DC]">
            {GEOGRAPHY.map((g) => (
              <div
                key={g.metro}
                className="grid md:grid-cols-12 gap-2 md:gap-8 py-6 border-b border-[#E5E2DC]"
              >
                <dt className="md:col-span-4 font-serif text-xl text-[#2C2C2C]">{g.metro}</dt>
                <dd className="md:col-span-8 text-[13px] leading-[1.75] text-[#5A5A5A] font-light md:self-center">
                  {g.note}
                </dd>
              </div>
            ))}
          </dl>

          <p className={`${BODY} mt-10 max-w-3xl`}>
            Coverage extends across the United States — including secondary markets, where a
            client&rsquo;s brief justifies it — and every acquisition is judged at the submarket
            level: employment nodes, supply pipelines, rent-to-income ratios and exit depth.
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          VI · THE CLOCK
      ═══════════════════════════════════════════════════════════ */}
      <section id="timeline" className="scroll-mt-24 bg-white border-t border-[#E5E2DC]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-16">
            <div className="lg:col-span-7">
              <Eyebrow num="VI">The Exchange Clock</Eyebrow>
              <h2 className={H2}>Two deadlines. No extensions. No exceptions.</h2>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className={BODY}>
                The statutory timeline is the single greatest source of failed exchanges. We build
                the calendar on the day we are engaged, not the day you sell.
              </p>
            </div>
          </div>

          <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#E5E2DC] border border-[#E5E2DC]">
            {TIMELINE.map((t) => (
              <li key={t.step} className="bg-white p-8 lg:p-10">
                <p className="font-serif text-4xl text-[#8B7355] mb-6">{t.step}</p>
                <h3 className="text-[15px] font-semibold tracking-wide text-[#2C2C2C] mb-3">
                  {t.title}
                </h3>
                <p className="text-[13px] leading-[1.75] text-[#5A5A5A] font-light">{t.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          VII · IDENTIFICATION RULES
      ═══════════════════════════════════════════════════════════ */}
      <section id="identification" className="scroll-mt-24 bg-[#F8F7F4] border-t border-[#E5E2DC]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-16">
            <div className="lg:col-span-7">
              <Eyebrow num="VII">Identification Rules</Eyebrow>
              <h2 className={H2}>Three ways to name your replacement property.</h2>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className={BODY}>
                The rule you elect determines how many properties you may identify, and how much
                risk you carry if one fails to close.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-[#E5E2DC] border border-[#E5E2DC]">
            {ID_RULES.map((r) => (
              <article key={r.rule} className="bg-white p-8 lg:p-10">
                <h3 className="font-serif text-2xl text-[#2C2C2C] mb-6">{r.rule}</h3>
                <p className="text-[10px] tracking-[0.25em] uppercase text-[#8B7355] font-medium mb-2">
                  Limit
                </p>
                <p className="text-[14px] leading-[1.75] text-[#2C2C2C] font-light mb-6">
                  {r.limit}
                </p>
                <p className="text-[10px] tracking-[0.25em] uppercase text-[#8B7355] font-medium mb-2">
                  Best Used For
                </p>
                <p className="text-[13px] leading-[1.75] text-[#5A5A5A] font-light">{r.use}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          VIII · STRUCTURES
      ═══════════════════════════════════════════════════════════ */}
      <section id="structures" className="scroll-mt-24 bg-white border-t border-[#E5E2DC]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
            <div className="lg:col-span-4">
              <Eyebrow num="VIII">Exchange Structures</Eyebrow>
              <h2 className={H2}>Four pathways, each with a different risk profile.</h2>
              <p className={`${BODY} mt-8`}>
                The right structure depends on whether you are selling first or buying first,
                whether the asset needs capital improvement, and how much control you wish to
                retain.
              </p>
              <div className="w-16 h-[1px] bg-[#E5E2DC] mt-8 hidden lg:block" />
            </div>

            <div className="lg:col-span-8 grid sm:grid-cols-2 gap-x-12 gap-y-0">
              {STRUCTURES.map((s, i) => (
                <article key={s.title} className="group border-t border-[#E5E2DC] py-10">
                  <p className="text-[11px] tracking-[0.2em] text-[#8B7355] font-medium mb-4">
                    {String(i + 1).padStart(2, '0')} · {s.tag}
                  </p>
                  <h3 className="text-[15px] font-semibold tracking-wide text-[#2C2C2C] mb-3 group-hover:text-[#8B7355] transition-colors duration-300">
                    {s.title}
                  </h3>
                  <p className="text-[14px] leading-[1.75] text-[#5A5A5A] font-light mb-4">
                    {s.desc}
                  </p>
                  <p className="text-[13px] leading-[1.7] text-[#2C2C2C] font-light">
                    <span className="font-medium">Consider: </span>
                    {s.consider}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          IX · THE MURIVEST MANDATE
      ═══════════════════════════════════════════════════════════ */}
      <section id="mandate" className="scroll-mt-24 bg-[#17251D] text-white">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-16">
            <div className="lg:col-span-7">
              <Eyebrow dark num="IX">
                The Murivest Mandate
              </Eyebrow>
              <h2 className={H2_DARK}>One mandate. Every moving part of the exchange, governed.</h2>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className="text-[14px] leading-[1.9] text-white/70 font-light">
                We do not replace your tax counsel, your qualified intermediary or your licensed
                broker. We orchestrate them, and we bring the replacement asset.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10">
            {MANDATE.map((m, i) => (
              <article
                key={m.title}
                className="group bg-[#17251D] p-8 lg:p-10 hover:bg-[#0B3D2E]/60 transition-colors duration-500"
              >
                <p className="text-[11px] tracking-[0.2em] text-[#C9A87C] font-medium mb-4">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="text-[15px] font-semibold tracking-wide text-[#F8F7F4] mb-3">
                  {m.title}
                </h3>
                <p className="text-[13px] leading-[1.75] text-white/70 font-light">{m.desc}</p>
              </article>
            ))}
          </div>

          <div className="mt-14">
            <TextLink href="/usa/contact" dark>
              Request a Mandate
            </TextLink>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          X · PROCESS
      ═══════════════════════════════════════════════════════════ */}
      <section id="process" className="scroll-mt-24 bg-[#F8F7F4] border-t border-[#E5E2DC]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
            <div className="lg:col-span-4">
              <Eyebrow num="X">How We Engage</Eyebrow>
              <h2 className={H2}>From confidential briefing to completed exchange.</h2>
              <div className="w-16 h-[1px] bg-[#E5E2DC] mt-8 hidden lg:block" />
            </div>
            <ol className="lg:col-span-8 lg:border-l lg:border-[#E5E2DC] lg:pl-16">
              {PROCESS.map((p, i) => (
                <li
                  key={p.title}
                  className="group border-t border-[#E5E2DC] py-10 first:border-t-0 first:pt-0"
                >
                  <p className="text-[11px] tracking-[0.2em] text-[#8B7355] font-medium mb-4">
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <h3 className="text-[15px] font-semibold tracking-wide text-[#2C2C2C] mb-3 group-hover:text-[#8B7355] transition-colors duration-300">
                    {p.title}
                  </h3>
                  <p className="text-[14px] leading-[1.8] text-[#5A5A5A] font-light max-w-2xl">
                    {p.desc}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          XI · REPRESENTATIVE MANDATES
      ═══════════════════════════════════════════════════════════ */}
      <section id="archetypes" className="scroll-mt-24 bg-white border-t border-[#E5E2DC]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-16">
            <div className="lg:col-span-7">
              <Eyebrow num="XI">Representative Mandates</Eyebrow>
              <h2 className={H2}>Three briefs, from mandate to outcome.</h2>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className={BODY}>
                Illustrative composites of the engagements Murivest structures — not client
                disclosures.
              </p>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-px bg-[#E5E2DC] border border-[#E5E2DC]">
            {ARCHETYPES.map((a) => (
              <article key={a.tag} className="bg-[#F8F7F4] p-8 lg:p-10">
                <h3 className="font-serif text-xl text-[#2C2C2C] mb-8">{a.tag}</h3>
                {[
                  ['Situation', a.situation],
                  ['The mandate', a.mandate],
                  ['Outcome', a.outcome],
                ].map(([label, text], i) => (
                  <div
                    key={label}
                    className={i === 0 ? '' : 'mt-6 pt-6 border-t border-[#E5E2DC]'}
                  >
                    <p className="text-[10px] tracking-[0.25em] uppercase text-[#8B7355] font-medium mb-2">
                      {label}
                    </p>
                    <p className="text-[13px] leading-[1.75] text-[#5A5A5A] font-light">{text}</p>
                  </div>
                ))}
              </article>
            ))}
          </div>

          <p className="mt-10 text-[12px] leading-[1.8] text-[#5A5A5A]/80 font-light italic">
            {ARCHETYPE_NOTE}
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          XII · RISK DISCIPLINE
      ═══════════════════════════════════════════════════════════ */}
      <section id="risks" className="scroll-mt-24 bg-[#F8F7F4] border-t border-[#E5E2DC]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-16">
            <div className="lg:col-span-7">
              <Eyebrow num="XII">Risk Discipline</Eyebrow>
              <h2 className={H2}>Where exchanges fail, and how we prevent it.</h2>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className={BODY}>
                Most failed exchanges are not lost to complexity. They are lost to avoidable errors
                in timing, structure and documentation.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#E5E2DC] border border-[#E5E2DC]">
            {RISKS.map((r) => (
              <article
                key={r.title}
                className="group bg-white p-8 lg:p-10 hover:bg-[#F8F7F4] transition-colors duration-500"
              >
                <h3 className="text-[15px] font-semibold tracking-wide text-[#2C2C2C] mb-3 group-hover:text-[#8B7355] transition-colors duration-300">
                  {r.title}
                </h3>
                <p className="text-[13px] leading-[1.75] text-[#5A5A5A] font-light">{r.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          XIII · IN PLAIN WORDS
      ═══════════════════════════════════════════════════════════ */}
      <section id="plain-words" className="scroll-mt-24 bg-white border-t border-[#E5E2DC]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-16">
            <div className="lg:col-span-7">
              <Eyebrow num="XIII">In Plain Words</Eyebrow>
              <h2 className={H2}>What Murivest is — and is not.</h2>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className={BODY}>
                Before you brief us, know exactly what you are engaging — and what you are not.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-px bg-[#E5E2DC] border border-[#E5E2DC]">
            <div className="bg-[#F8F7F4] p-8 lg:p-10">
              <div className="flex items-center gap-3 mb-8">
                <span className="w-8 h-[1px] bg-[#0B3D2E]" />
                <p className="text-[10px] tracking-[0.35em] uppercase text-[#0B3D2E] font-medium">
                  What Murivest is
                </p>
              </div>
              <ul>
                {IS_MURIVEST.map((item) => (
                  <li key={item} className="flex gap-4 py-4 border-t border-[#E5E2DC]">
                    <span aria-hidden="true" className="font-serif text-[#0B3D2E] leading-[1.9]">
                      —
                    </span>
                    <p className="text-[14px] leading-[1.9] text-[#2C2C2C] font-light">{item}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#F8F7F4] p-8 lg:p-10">
              <div className="flex items-center gap-3 mb-8">
                <span className="w-8 h-[1px] bg-[#8B7355]" />
                <p className="text-[10px] tracking-[0.35em] uppercase text-[#8B7355] font-medium">
                  What Murivest is not
                </p>
              </div>
              <ul>
                {IS_NOT_MURIVEST.map((item) => (
                  <li key={item} className="flex gap-4 py-4 border-t border-[#E5E2DC]">
                    <span aria-hidden="true" className="font-serif text-[#8B7355] leading-[1.9]">
                      —
                    </span>
                    <p className="text-[14px] leading-[1.9] text-[#5A5A5A] font-light">{item}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          XIV · GLOSSARY
      ═══════════════════════════════════════════════════════════ */}
      <section id="glossary" className="scroll-mt-24 bg-[#F8F7F4] border-t border-[#E5E2DC]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-16">
            <div className="lg:col-span-7">
              <Eyebrow num="XIV">Glossary</Eyebrow>
              <h2 className={H2}>The vocabulary of the exchange, stated plainly.</h2>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className={BODY}>
                Terms your counsel will use — defined so you can hold the process to account.
              </p>
            </div>
          </div>

          <dl className="grid md:grid-cols-2 gap-x-16">
            {GLOSSARY.map((g) => (
              <div key={g.term} className="py-6 border-b border-[#E5E2DC]">
                <dt className="text-[14px] font-medium text-[#2C2C2C]">{g.term}</dt>
                <dd className="text-[13px] leading-[1.75] text-[#5A5A5A] font-light mt-2">
                  {g.def}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          XV · FAQ
      ═══════════════════════════════════════════════════════════ */}
      <section id="faq" className="scroll-mt-24 bg-white border-t border-[#E5E2DC]">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24">
            <div className="lg:col-span-4">
              <Eyebrow num="XV">Institutional Enquiries</Eyebrow>
              <h2 className="font-serif text-3xl md:text-4xl text-[#2C2C2C] leading-[1.1] mb-6">
                1031 Exchange into Multifamily: Frequently Asked Questions
              </h2>
              <p className="text-[14px] leading-[1.8] text-[#5A5A5A] font-light">
                Direct answers to the questions principals and their advisers ask first — the
                questions we would ask if we were you.
              </p>
              <p className="text-[11px] tracking-[0.2em] uppercase text-[#8B7355] font-medium mt-6">
                {FAQS.length} questions · reviewed 21 November 2026
              </p>
            </div>

            <div className="lg:col-span-8">
              {FAQS.map((faq) => (
                <details key={faq.question} className="group border-b border-[#E5E2DC] py-6">
                  <summary
                    className={`list-none flex cursor-pointer items-start justify-between gap-4 [&::-webkit-details-marker]:hidden ${FOCUS}`}
                  >
                    <span className="text-[14px] md:text-[15px] text-[#2C2C2C] font-medium leading-relaxed group-hover:text-[#8B7355] transition-colors duration-300">
                      {faq.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-[#8B7355] text-lg leading-none mt-0.5 font-light group-open:rotate-45 transition-transform duration-300"
                    >
                      +
                    </span>
                  </summary>
                  <p className="text-[14px] leading-[1.8] text-[#5A5A5A] font-light mt-4 max-w-2xl">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          RELATED, SOURCES & NOTICE
      ═══════════════════════════════════════════════════════════ */}
      <section className="bg-[#F8F7F4] border-t border-[#E5E2DC]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-16 lg:py-24">
          <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
            <div>
              <p className="text-[10px] tracking-[0.35em] uppercase text-[#8B7355] font-medium mb-6">
                Continue Reading
              </p>
              <ul className="space-y-4">
                {RELATED.map((r) => (
                  <li key={r.href}>
                    <TextLink href={r.href}>{r.label}</TextLink>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[10px] tracking-[0.35em] uppercase text-[#8B7355] font-medium mb-6">
                Primary Sources
              </p>
              <ul className="space-y-4">
                {SOURCES.map((s) => (
                  <li key={s.href}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[13px] leading-[1.6] text-[#2C2C2C] font-light underline decoration-[#8B7355]/50 underline-offset-4 hover:text-[#8B7355] transition-colors duration-300"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[10px] tracking-[0.35em] uppercase text-[#8B7355] font-medium mb-6">
                Important Notice
              </p>
              <p className="text-[12px] leading-[1.8] text-[#5A5A5A] font-light">
                This page is general information and is not tax, legal or investment advice.
                Murivest is not a tax adviser, qualified intermediary or licensed US real estate
                broker, and works alongside the investor&rsquo;s own advisers and licensed US
                professionals. DST interests are securities offered only by appropriately licensed
                firms. Tax law is subject to change; consult qualified counsel before acting.
              </p>
              <p className="text-[11px] text-[#5A5A5A]/70 mt-4 italic">
                Last reviewed <time dateTime={LAST_REVIEWED}>21 November 2026</time>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          CLOSING CTA
      ═══════════════════════════════════════════════════════════ */}
      <section className="bg-[#17251D] text-white">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-24 lg:py-32 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="w-8 h-[1px] bg-[#C9A87C]" />
            <p className="text-[10px] tracking-[0.35em] uppercase text-[#C9A87C] font-medium">
              Engage Murivest
            </p>
            <span className="w-8 h-[1px] bg-[#C9A87C]" />
          </div>
          <h2 className="mx-auto max-w-3xl font-serif text-3xl md:text-4xl lg:text-[2.75rem] text-[#F8F7F4] leading-[1.15]">
            Your exit is a date.{' '}
            <em className="italic text-[#C9A87C]">Your replacement should be a decision.</em>
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-[14px] leading-[1.9] text-white/70 font-light">
            Whether you are exiting an asset or sourcing a multifamily replacement, begin with a
            confidential consultation. We will map the timeline and the opportunity set before your
            sale closes.
          </p>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/usa/contact" className={BTN_DARK}>
              Request a Mandate
            </Link>
            <Link href="/usa" className={BTN_GHOST}>
              Explore US Advisory
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
