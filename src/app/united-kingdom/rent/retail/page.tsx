import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/rent/retail';
const PAGE_NAME = 'Retail space to let in the United Kingdom';

export const metadata: Metadata = {
  title: 'Retail Space To Let in the United Kingdom | Murivest',
  description: 'Retail space to let in the United Kingdom through Murivest Group Ltd. High street, shopping centre, retail park and standalone trading premises considered.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/rent/retail' },
  openGraph: {
    title: 'Retail Space To Let in the United Kingdom | Murivest',
    description: 'Retail space to let in the United Kingdom through Murivest Group Ltd. High street, shopping centre, retail park and standalone trading premises considered.',
    url: 'https://murivest.com/united-kingdom/rent/retail',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Retail Space To Let in the United Kingdom | Murivest',
    description: 'Retail space to let in the United Kingdom through Murivest Group Ltd. High street, shopping centre, retail park and standalone trading premises considered.',
  },
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', name: 'Murivest Group Ltd', url: SITE_URL, slogan: 'Principal Intelligence in Institutional Real Estate' },
    { '@type': 'WebPage', name: PAGE_NAME, url: `${SITE_URL}${PAGE_PATH}` },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'United Kingdom', item: `${SITE_URL}/united-kingdom` },
      { '@type': 'ListItem', position: 3, name: 'Rent', item: `${SITE_URL}/united-kingdom/rent` },
      { '@type': 'ListItem', position: 4, name: 'Retail', item: `${SITE_URL}${PAGE_PATH}` },
    ] },
    { '@type': 'FAQPage', mainEntity: [
      { '@type': 'Question', name: 'How is a retail unit assessed before a lease is committed?', acceptedAnswer: { '@type': 'Answer', text: 'Assessment runs on three measures in combination: frontage, which is the unit presence on its setting; footfall, both its volume and its character; and accessibility, including customer access, parking and service delivery. The catchment the setting draws from is read alongside them, and units are observed at different times where trade patterns vary.' } },
      { '@type': 'Question', name: 'What is a turnover rent?', acceptedAnswer: { '@type': 'Answer', text: 'A turnover rent is a lease structure that links part of the rent to the performance of the unit, usually alongside a base rent. It can align the landlord interest with the retailer trade, and it adds reporting obligations and definitions that are read in full before commitment. Whether such a structure suits a retailer depends on the trading plan and the negotiating position.' } },
      { '@type': 'Question', name: 'Can a retailer change the use of premises after taking a lease?', acceptedAnswer: { '@type': 'Answer', text: 'Use is governed by planning and restricted by the lease, and neither moves automatically. A change of use requires confirmation from the local planning authority where the intended use is not already permitted, and the lease itself must allow the use in view. Both are established before commitment rather than after, and a concept that needs a change of use is planned with its own timeline.' } },
    ] },
  ],
};
const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const STYLE_BLOCK = `
  :root {
    --charcoal: #2C2C2C;
    --ivory: #F8F7F4;
    --brass: #8B7355;
    --grey: #5A5A5A;
    --hairline: #E5E2DC;
    --white: #FFFFFF;
  }
  .m-charcoal { color: var(--charcoal); }
  .bg-[#0B3D2E] { background-color: var(--charcoal); }
  .m-brass { color: var(--brass); }
  .m-brass-bg { background-color: var(--brass); }
  .m-ivory { color: var(--ivory); }
  .m-ivory-bg { background-color: var(--ivory); }
  .m-cream-dark-bg { background-color: #F5F4F0; }
  .m-grey { color: var(--grey); }
  .m-hairline { border-color: var(--hairline); }
  .font-serif {
    font-family: 'Playfair Display', 'Cormorant Garamond', 'Libre Baskerville', Georgia, 'Times New Roman', serif;
  }
  .font-sans {
    font-family: 'Montserrat', 'Inter', 'Helvetica Neue', Arial, sans-serif;
  }

  .eyebrow {
    font-family: 'Montserrat', 'Inter', 'Helvetica Neue', Arial, sans-serif;
    font-size: 0.75rem;
    font-weight: 500;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--brass);
    margin-bottom: 1rem;
    display: block;
  }

  .hover-lift {
    transition: box-shadow 0.4s ease, transform 0.4s ease, border-color 0.4s ease;
  }
  .hover-lift:hover {
    box-shadow: 0 16px 48px rgba(44, 44, 44, 0.06);
    transform: translateY(-3px);
    border-color: var(--brass);
  }

  .market-cell {
    transition: background-color 0.3s ease;
  }
  .market-cell:hover {
    background-color: rgba(255, 255, 255, 0.04);
  }

  .investor-cell {
    transition: background-color 0.3s ease, border-color 0.3s ease;
  }
  .investor-cell:hover {
    background-color: rgba(248, 247, 244, 0.04);
    border-color: rgba(139, 115, 85, 0.4);
  }

  .link-hover {
    transition: color 0.3s ease;
  }
  .link-hover:hover {
    color: var(--brass);
  }

  .footer-link {
    color: rgba(248, 247, 244, 0.6);
    transition: color 0.3s ease;
    text-decoration: none;
    font-size: 0.8rem;
  }
  .footer-link:hover {
    color: var(--ivory);
  }

  .leadership-card {
    transition: transform 0.4s ease, box-shadow 0.4s ease, border-color 0.4s ease;
  }
  .leadership-card:hover {
    transform: translateY(-3px);
    box-shadow: 0 16px 48px rgba(44, 44, 44, 0.06);
    border-color: var(--brass);
  }
`;

const FONT_CSS = `
@font-face {
  font-family: 'The Seasons';
  src: url('/fonts/TheSeasons-Regular.woff2') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'The Seasons';
  src: url('/fonts/TheSeasons-Italic.woff2') format('woff2');
  font-weight: 400;
  font-style: italic;
  font-display: swap;
}
@font-face {
  font-family: 'The Seasons';
  src: url('/fonts/TheSeasons-Bold.woff2') format('woff2');
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}
.seasons { font-family: 'The Seasons', Georgia, 'Times New Roman', serif; }
.tnr { font-family: 'Times New Roman', Times, Georgia, serif; }
`;

const HERO_CSS = `
@keyframes mrFadeUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
.hero-reveal { animation: mrFadeUp .9s cubic-bezier(.25,.1,.25,1) .05s both; }
.hero-reveal-delayed { animation: mrFadeUp .9s cubic-bezier(.25,.1,.25,1) .3s both; }
@keyframes mrCue { 0%, 100% { opacity: .35; transform: scaleY(.45); } 50% { opacity: 1; transform: scaleY(1); } }
.mr-cue { animation: mrCue 2.6s ease-in-out infinite; transform-origin: top; }
@media (prefers-reduced-motion: reduce) {
  .hero-reveal, .hero-reveal-delayed, .mr-cue { animation: none; }
}
details > summary::-webkit-details-marker { display: none; }
`;

/* ─── SHARED STYLES ───────────────────────────────────────────── */
const SEASONS = 'seasons';

const SECTION_PAD = 'mx-auto max-w-[1400px] px-6 md:px-12 lg:px-16';
const H2 = `${SEASONS} text-3xl md:text-4xl lg:text-[2.75rem] text-[#2C2C2C] leading-[1.15] tracking-[0.005em]`;
const H2_DARK = `${SEASONS} text-3xl md:text-4xl lg:text-[2.75rem] text-[#F8F7F4] leading-[1.15] tracking-[0.005em]`;
const BODY = 'tnr text-[14px] leading-[1.9] text-[#5A5A5A]';
const H1 = `${SEASONS} text-[2.1rem] leading-[1.12] tracking-[0.005em] text-[#F8F7F4] md:text-5xl lg:text-[3.4rem]`;
const FOCUS =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B7355] focus-visible:ring-offset-2';

const BTN_ON_DARK = `inline-flex items-center justify-center px-8 py-4 bg-[#F8F7F4] text-[#0B3D2E] text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#C9A87C] hover:text-[#17251D] transition-colors duration-500 ${FOCUS}`;
const BTN_GHOST_DARK = `inline-flex items-center justify-center px-8 py-4 border border-white/40 text-[#F8F7F4] text-[11px] tracking-[0.2em] uppercase font-medium hover:border-[#C9A87C] hover:text-[#C9A87C] transition-colors duration-500 ${FOCUS}`;
const BTN_PRIMARY = `inline-flex items-center justify-center px-8 py-4 bg-[#0B3D2E] text-[#F8F7F4] text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#8B7355] transition-colors duration-500 shrink-0 ${FOCUS}`;

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span
        className={`w-8 h-[1px] ${light ? 'bg-[#C9A87C]' : 'bg-[#8B7355]'}`}
        aria-hidden="true"
      />
      <p
        className={`text-[10px] tracking-[0.35em] uppercase font-medium ${
          light ? 'text-[#C9A87C]' : 'text-[#8B7355]'
        }`}
      >
        {children}
      </p>
    </div>
  );
}

function IndexRow({
  n,
  title,
  desc,
  href,
  last = false,
}: {
  n: number;
  title: string;
  desc: string;
  href?: string;
  last?: boolean;
}) {
  const inner = (
    <>
      <p className={`${SEASONS} text-[15px] text-[#8B7355] lg:col-span-1`}>
        {String(n).padStart(2, '0')}
      </p>
      <h3
        className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8B7355] md:text-2xl lg:col-span-4`}
      >
        {title}
      </h3>
      <p className="tnr text-[13.5px] leading-[1.8] text-[#5A5A5A] lg:col-span-5">{desc}</p>
      {href ? (
        <span className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#8B7355] lg:col-span-2 lg:justify-end">
          <span className="hidden lg:inline">Learn More</span>
          <span className="w-6 h-[1px] bg-current transition-all duration-300 group-hover:w-10" />
        </span>
      ) : null}
    </>
  );
  const cls = `group grid grid-cols-1 gap-3 border-t border-[#E5E2DC] py-10 transition-colors duration-300 hover:bg-[#F8F7F4]/60 lg:grid-cols-12 lg:items-baseline lg:gap-8 lg:px-4 ${
    last ? 'border-b' : ''
  } ${FOCUS}`;
  return href ? (
    <Link href={href} className={cls}>{inner}</Link>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

/* ─── PAGE CONTENT ────────────────────────────────────────────── */

const RELATED_ROUTES = [
  { title: 'Retail sector', desc: 'The retail sector view behind the trading locations.', href: '/united-kingdom/sectors/retail' },
  { title: 'Locations', desc: 'City and area pages for the places Murivest publishes.', href: '/united-kingdom/locations' },
  { title: 'Commercial property', desc: 'Lease structures, rents, incentives and service charges in detail.', href: '/united-kingdom/rent/commercial-property' },
  { title: 'Contact', desc: 'Enquiries, requirements and the start of an engagement.', href: '/united-kingdom/contact' },
];

const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'How is a retail unit assessed before a lease is committed?',
    answer:
      'Assessment runs on three measures in combination: frontage, which is the unit’s presence on its setting; footfall, both its volume and its character; and accessibility, including customer access, parking and service delivery. The catchment the setting draws from is read alongside them, and units are observed at different times where trade patterns vary.',
  },
  {
    question: 'What is a turnover rent?',
    answer:
      'A turnover rent is a lease structure that links part of the rent to the performance of the unit, usually alongside a base rent. It can align the landlord’s interest with the retailer’s trade, and it adds reporting obligations and definitions that are read in full before commitment. Whether such a structure suits a retailer depends on the trading plan and the negotiating position.',
  },
  {
    question: 'Can a retailer change the use of premises after taking a lease?',
    answer:
      'Use is governed by planning and restricted by the lease, and neither moves automatically. A change of use requires confirmation from the local planning authority where the intended use is not already permitted, and the lease itself must allow the use in view. Both are established before commitment rather than after, and a concept that needs a change of use is planned with its own timeline.',
  },
];

/* ─── MAIN PAGE ───────────────────────────────────────────────── */

export default function RetailSpaceToLetPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <style>{STYLE_BLOCK}</style>
      <style>{FONT_CSS}</style>
      <style>{HERO_CSS}</style>

      <main className="m-ivory-bg">
        {/* ═════════════════════════════════════════════════════════
            PAGE HERO
        ═════════════════════════════════════════════════════════ */}
        <section className="relative overflow-hidden bg-[#17251D]">
          <div
            className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/30"
            aria-hidden="true"
          />
          <div className={`${SECTION_PAD} relative py-20 lg:py-28`}>
            <nav
              aria-label="Breadcrumb"
              className={`${jost.className} mb-10 flex flex-wrap items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-white/50`}
            >
              <Link
                href="/united-kingdom"
                className="transition-colors duration-300 hover:text-[#C9A87C]"
              >
                United Kingdom
              </Link>
              <span aria-hidden="true" className="h-px w-5 bg-white/25" />
              <Link
                href="/united-kingdom/rent"
                className="transition-colors duration-300 hover:text-[#C9A87C]"
              >
                Rent
              </Link>
              <span aria-hidden="true" className="h-px w-5 bg-white/25" />
              <span className="text-white/80">Retail</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>Rent — Retail</Eyebrow>
              <h1 className={H1}>Retail space to let in the United Kingdom</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Retail space to let in the United Kingdom divides by setting — the high street, the shopping centre, the retail park and the standalone premises — and each setting trades differently. Murivest Group Ltd helps retailers match a trading requirement to the right setting and negotiate the lease that carries it.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                  Discuss a retail requirement
                </Link>
                <Link href="/united-kingdom/listings/to-let" className={BTN_GHOST_DARK}>
                  View properties to let
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            THE SETTINGS (manifesto)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Settings</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>
              Four settings, each trading <em className="italic text-[#C9A87C]">differently</em>
            </h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  This page explains the settings, how unit quality is assessed and where the risks sit.
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {[
                    {
                      title: 'High street',
                      desc: 'Units fronting town and city centre streets, trading on passing custom and the density of a living centre.',
                    },
                    {
                      title: 'Shopping centres',
                      desc: 'Managed retail environments — footfall delivered to the door, in exchange for obligations and costs a standalone unit would not carry.',
                    },
                    {
                      title: 'Retail parks',
                      desc: 'Open-air clusters of larger units trading on planned, car-borne trips, with parking as the infrastructure the model runs on.',
                    },
                    {
                      title: 'Standalone',
                      desc: 'Single-occupancy buildings — identity and self-reliance, with the wider diligence the format rewards.',
                    },
                  ].map((pr) => (
                    <div key={pr.title} className="py-6 first:pt-0 last:pb-0">
                      <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#C9A87C]">
                        {pr.title}
                      </p>
                      <p className="tnr mt-3 text-[13px] leading-[1.85] text-white/60">
                        {pr.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            I — HIGH-STREET RETAIL
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>High street</Eyebrow>
              <h2 className={H2}>High-street retail</h2>
              <p className={`${BODY} mt-6`}>
                High-street retail is the traditional trading location: units fronting the streets of town and city centres, sized from small lock-up shops to large stores, and set among the other uses that give a centre its life. The trade a high-street unit receives is a mixture — people who came for the street’s wider offer and people who came for the retailer itself — and frontage, position within the street and the neighbouring occupiers all shape the mix.
              </p>
              <p className={`${BODY} mt-6`}>
                High-street units suit retailers whose trade benefits from passing custom and from the density of a centre: food and beverage operators, service retailers, and brands for which the street itself is part of the proposition. The stock is varied in age and configuration, so the condition of individual units — and the obligations that come with them — varies as much as their position.
              </p>
              <p className={`${BODY} mt-6`}>
                The high street’s competitive setting is worth stating plainly: consumers have alternatives, and a centre’s strength is not uniform across its streets. A retailer assessing a high-street unit reads the street as an operator would — its footfall, its occupier mix, its condition and its direction of travel — rather than as a point on a map. For the right concept, the density of a living centre remains a trading advantage no other format replicates.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            II — SHOPPING CENTRES
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Shopping centres</Eyebrow>
              <h2 className={H2}>Shopping centres</h2>
              <p className={`${BODY} mt-6`}>
                Shopping centres are managed retail environments: enclosed or open-air schemes in which the units, the common parts and the trading pattern are run as a whole. A retailer taking a centre unit joins a curated mix — anchored by the larger stores that generate the centre’s footfall — and trades within rules set in the lease and the centre’s management provisions.
              </p>
              <p className={`${BODY} mt-6`}>
                The economics differ from the high street in two respects. First, the service charge carries the running costs of the mall, the common parts and the centre’s management, and in a scheme those costs are substantial and visible in the certification. Second, the landlord’s interest in the centre’s overall performance runs through the lease: opening hours, use and sometimes the trading structure — including turnover-based elements, where a lease links part of the rent to the unit’s performance — are shaped to keep the centre coherent.
              </p>
              <p className={`${BODY} mt-6`}>
                For a retailer, the centre trade is footfall delivered to the door and a trading environment managed on its behalf, in exchange for obligations and costs that a standalone unit would not carry. The assessment is therefore of the centre as much as the unit: its anchors, its management, its catchment and the certification behind its charges.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            III — RETAIL PARKS
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Retail parks</Eyebrow>
              <h2 className={H2}>Retail parks</h2>
              <p className={`${BODY} mt-6`}>
                Retail parks are open-air clusters of larger units, usually anchored by food stores or the big-footprint retailers that generate car-borne trips. The trade is planned rather than passing: customers drive to the park for a purpose, and the units around the anchor trade against the convenience of the trip. Parking is not an amenity here but the infrastructure the model runs on, and the relationship between parking provision and unit size is part of how a park is assessed.
              </p>
              <p className={`${BODY} mt-6`}>
                The units themselves are larger and simpler in specification than high-street stock — trading floors with service access and yard or loading provision behind. They suit retailers whose goods are bulky, whose trade is planned, or whose operation needs floor area the high street cannot supply at the rent the high street commands.
              </p>
              <p className={`${BODY} mt-6`}>
                The assessment questions are operational: the strength and covenant of the anchors, the park’s catchment and its road access, the mix around the unit and the way service and customer movement are separated. A retail-park unit is a trading machine more than a location, and it rewards retailers who read it that way.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            IV — STANDALONE PREMISES
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Standalone</Eyebrow>
              <h2 className={H2}>Standalone premises</h2>
              <p className={`${BODY} mt-6`}>
                Standalone premises are single-occupancy buildings — purpose-built stores, former banks and institutional buildings, roadside units — traded without the shared structure of a centre or a park. Their appeal is identity: the building belongs to the retailer entirely, inside and out, and the premises can be shaped to the brand without reference to neighbours or centre management.
              </p>
              <p className={`${BODY} mt-6`}>
                The corollary is self-reliance. Everything a scheme would provide collectively — maintenance, security, insurance of the structure, external works — the standalone occupier provides alone, and the lease will say so. Standalone buildings also carry their own history: many were built for other uses, and their conversion to a new trading use engages planning questions of the kind described in the permitted-use section below.
              </p>
              <p className={`${BODY} mt-6`}>
                The assessment is therefore broader than for a unit in a managed environment. The building’s condition and services, the site’s access and parking, the visibility of the frontage from the road network and the planning position of the use all belong in the same review. For the right retailer — one whose concept needs a whole building — the format rewards the wider diligence.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            V — FRONTAGE, FOOTFALL AND ACCESSIBILITY
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Assessment</Eyebrow>
              <h2 className={H2}>Frontage, footfall and accessibility</h2>
              <p className={`${BODY} mt-6`}>
                Three measures do most of the work in assessing a retail unit, and none of them is the interior. Frontage is the unit’s presence on its setting — the width of the shopfront, its visibility along the street or from the car park, and the relation between the entrance and the flow of people past it. Footfall is the volume of that flow, and its character: the people passing a unit are not all its customers, and the composition of the trade — purpose trips versus passing trade — matters as much as the count.
              </p>
              <p className={`${BODY} mt-6`}>
                Accessibility is how the setting is reached: transport into a centre, parking at a park or a roadside unit, and the delivery and service access the operation needs behind the scenes. Each measure is weighted by the concept in view — a food operator reads evening trade and delivery windows differently from a comparison-goods retailer reading weekend trips.
              </p>
              <p className={`${BODY} mt-6`}>
                Murivest Group Ltd assesses units against these measures in combination, at different times of day and week where trade patterns demand it, and against the catchment the setting draws from. A unit that scores well on one measure and poorly on the others is a specific kind of opportunity or a specific kind of trap, and the assessment exists to tell the difference before a lease is committed.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            STATEMENT — pullquote
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-20 lg:py-28`}>
            <div className="mx-auto max-w-4xl text-center">
              <p className={`${SEASONS} text-2xl italic leading-[1.4] text-[#F8F7F4] md:text-3xl`}>
                A trading location is judged by what passes the frontage, not only by what sits behind it.
              </p>
              <div className="mx-auto mt-8 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            VI — PERMITTED USE
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Planning</Eyebrow>
              <h2 className={H2}>Permitted use</h2>
              <p className={`${BODY} mt-6`}>
                The use a retailer may make of premises is governed by the planning system, which groups uses into classes and controls movement between them. What a class permits, what needs an application and what falls outside the classes altogether varies with the building, its history and the local authority’s position — which is why this page describes the mechanism rather than enumerating categories. The rule that matters operationally is simple: the permitted use of specific premises is confirmed, never assumed.
              </p>
              <p className={`${BODY} mt-6`}>
                The confirmation runs in two places. The first is planning: whether the use the retailer intends is permitted for the building, or needs consent, is a question for the local planning authority. The second is the lease: leases restrict the use the tenant may make of premises, and the permitted use written into the lease may be narrower than the planning position allows.
              </p>
              <p className={`${BODY} mt-6`}>
                Murivest Group Ltd flags the permitted-use question at shortlist stage — a unit’s availability will state the basis on which it is offered — and the confirmation itself is completed with the authority and the lease documents before commitment. A trading concept that needs a change of use is planned as a project with its own timeline, not as a detail discovered after heads of terms.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            VII — LEASE STRUCTURES
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Leases</Eyebrow>
              <h2 className={H2}>Lease structures</h2>
              <p className={`${BODY} mt-6`}>
                Retail leases follow the commercial structures described on the{' '}
                <Link href="/united-kingdom/rent/commercial-property" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                  commercial property page
                </Link>{' '}
                — rents quoted per annum, full repairing and insuring obligations, rent reviews and, in managed environments, service charges — with a few features the setting adds.
              </p>
              <p className={`${BODY} mt-6`}>
                In shopping centres and retail parks, the service charge is a substantial part of occupancy cost, because it carries the mall, the car park and the management of the scheme, and its certification is read as carefully as the rent. Repairing obligations in retail reach the shopfront — glazing, signage and the appearance that faces the street — and the boundary between landlord and tenant responsibility is drawn precisely for that reason. Some retail leases link part of the rent to the performance of the unit — the turnover-based arrangements discussed in the risks section below — and where they do, the definitions, the reporting and the cap arrangements in the lease carry real weight.
              </p>
              <p className={`${BODY} mt-6`}>
                Term and flexibility follow the occupier’s trading plan: a concept being tested is leased differently from a store being committed to. Murivest Group Ltd negotiates retail leases against that plan, so the document fits the trade rather than the other way round.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            VIII — RISKS AND CONSIDERATIONS
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Risks</Eyebrow>
              <h2 className={H2}>Risks and considerations</h2>
              <p className={`${BODY} mt-6`}>
                Retail commitments carry risks that deserve stating openly, because the trade a unit does is never assured by the lease.
              </p>
              <p className={`${BODY} mt-6`}>
                Footfall variability is the first. A location’s trade moves with the season, the economy and the drift of custom between settings, and a rent committed against last year’s trade can sit awkwardly against next year’s. Retailers model the downside — the unit trading below the level the rent assumes — before committing, and weigh lease flexibility accordingly.
              </p>
              <p className={`${BODY} mt-6`}>
                Turnover rent structures, where a lease links part of the rent to the unit’s performance, change the character of that risk rather than removing it. They can align the landlord’s interest with the retailer’s trade, but they also add reporting obligations and definitions whose details matter, and they sit alongside a base rent that still has to be paid. The whole structure is read together, not the headline alone.
              </p>
              <p className={`${BODY} mt-6`}>
                Permitted-use constraints are the structural risk. The use written into the lease and the use permitted by planning define what the premises can be used for, and neither moves easily once committed. A concept that needs a different use, or a change of format inside the same use, faces a process with its own timeline — which is why permitted use is confirmed before commitment, as described above, and why a retailer’s growth plan is checked against the unit’s limits before the lease is signed.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            IX — AVAILABLE PROPERTIES
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Availability</Eyebrow>
              <h2 className={H2}>Available properties</h2>
              <p className={`${BODY} mt-6`}>
                Retail availability is published from the managed listings dataset rather than assembled for this page. Units to let — high street, centre, park and standalone — are listed on the{' '}
                <Link href="/united-kingdom/listings/to-let" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                  listings page
                </Link>{' '}
                with particulars verified at publication: the unit, its frontage and floor area, its setting and the basis on which it is offered. The schedule changes as instructions are added, let or withdrawn, so the listings page is the current record.
              </p>
              <p className={`${BODY} mt-6`}>
                Two routes lead from here. The first is to browse: open the listings page, filter to properties to let and read the particulars of anything that fits the concept. The second is to enquire: state the trading requirement through the contact page and receive the units that match it, including availability that is not yet published or that would not surface under a filter. For retailers with a defined concept, the second route is usually faster.
              </p>
              <p className={`${BODY} mt-6`}>
                A retail enquiry is strongest when it carries the trading concept as well as the size: what the unit will sell, to whom, and the format it needs. That is the information the response is built around, and it is why concept-first enquiries move faster than size-first ones.
              </p>
            </div>

            <div className="mt-14 max-w-2xl border-l-2 border-[#8B7355] bg-[#F8F7F4] p-8 lg:p-10">
              <p className="tnr text-[13px] leading-[1.9] text-[#5A5A5A]">
                Current retail availability changes as instructions are added, let or withdrawn. The live schedule of properties to let is maintained on the listings page.
              </p>
              <p className="tnr mt-4 text-[13px] leading-[1.9] text-[#5A5A5A]">
                <Link href="/united-kingdom/listings/to-let" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                  View properties to let
                </Link>
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            X — FAQ (details/summary)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-4">
                <Eyebrow>Questions</Eyebrow>
                <h2 className={`${H2} mb-6`}>Frequently asked questions</h2>
              </div>

              <div className="lg:col-span-8">
                {FAQ_ITEMS.map((faq) => (
                  <details key={faq.question} className="group border-b border-[#E5E2DC] py-6 first:border-t">
                    <summary
                      className={`flex list-none cursor-pointer items-start justify-between gap-4 [&::-webkit-details-marker]:hidden ${FOCUS}`}
                    >
                      <span
                        className={`${SEASONS} text-[17px] leading-snug text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8B7355] md:text-[18px]`}
                      >
                        {faq.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className="mt-0.5 text-lg font-light leading-none text-[#8B7355] transition-transform duration-300 group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <p className="tnr mt-4 max-w-2xl text-[14px] leading-[1.85] text-[#5A5A5A]">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            RELATED — numbered hairline index
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Related</Eyebrow>
              <h2 className={H2}>Related pages</h2>
            </div>

            <div className="mt-16">
              {RELATED_ROUTES.map((r, i) => (
                <IndexRow
                  key={r.title}
                  n={i + 1}
                  title={r.title}
                  desc={r.desc}
                  href={r.href}
                  last={i === RELATED_ROUTES.length - 1}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════════
            CLOSING — slogan, desk routes, compliance.
        ═════════════════════════════════════════════════════════════ */}
        <section className="bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-32`}>
            <div className="flex flex-col gap-12 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <Eyebrow light>Murivest Group Ltd — United Kingdom desk</Eyebrow>
                <p
                  className={`${SEASONS} text-3xl italic leading-[1.2] text-[#F8F7F4] md:text-4xl lg:text-[2.75rem]`}
                >
                  Principal Intelligence in Institutional Real Estate.
                </p>
                <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
                <p className="tnr mt-6 max-w-xl text-[14px] leading-[1.9] text-white/70">
                  Engagements open with a stated requirement or asset, followed by a
                  written mandate. Advisory-only: Murivest does not pool capital,
                  operates no collective investment schemes, and verifies every
                  counterparty through KYC/AML before work begins.
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row lg:items-end">
                <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                  Contact the United Kingdom desk
                </Link>
                <Link href="/united-kingdom/listings" className={BTN_GHOST_DARK}>
                  Browse UK listings
                </Link>
              </div>
            </div>

            <div className="mt-16 grid gap-10 border-t border-white/10 pt-12 sm:grid-cols-3">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#C9A87C]">
                  United Kingdom
                </p>
                <ul className="mt-4 space-y-2.5">
                  {[
                    { label: 'About', href: '/united-kingdom/about' },
                    { label: 'Services', href: '/united-kingdom/services' },
                    { label: 'Listings', href: '/united-kingdom/listings' },
                    { label: 'Locations', href: '/united-kingdom/locations' },
                    { label: 'Sectors', href: '/united-kingdom/sectors' },
                    { label: 'Research', href: '/united-kingdom/research' },
                  ].map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="text-[11px] uppercase tracking-[0.2em] text-white/55 transition-colors duration-300 hover:text-[#C9A87C]"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#C9A87C]">
                  Engagement
                </p>
                <ul className="mt-4 space-y-2.5">
                  {[
                    { label: 'Invest', href: '/united-kingdom/invest' },
                    { label: 'Sell', href: '/united-kingdom/sell' },
                    { label: 'Contact', href: '/united-kingdom/contact' },
                    { label: 'Book consultation', href: '/united-kingdom/book-consultation' },
                    { label: 'Frequently asked questions', href: '/united-kingdom/faq' },
                    { label: 'Regulatory disclosures', href: '/united-kingdom/legal/regulatory-disclosures' },
                  ].map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="text-[11px] uppercase tracking-[0.2em] text-white/55 transition-colors duration-300 hover:text-[#C9A87C]"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#C9A87C]">
                  The desk
                </p>
                <p className="tnr mt-4 text-[13px] leading-[1.9] text-white/55">
                  Commercial real estate services across East Africa, the United
                  Kingdom, the United Arab Emirates and international markets.
                </p>
                <p className="mt-4 text-[10px] uppercase tracking-[0.3em] text-white/40">
                  London · United Kingdom
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-white/10 pt-8">
              <p className="tnr max-w-4xl text-[12px] leading-[1.9] text-white/50">
                <strong className="text-white/75">Murivest Group Ltd</strong> provides
                commercial real estate services — brokerage, property and asset
                management, and investment property services — across East Africa, the
                United Kingdom, the United Arab Emirates and international markets.
                Murivest does not pool capital, operate collective investment schemes,
                or offer unlicensed financial products. All engagements are by mandate
                only and subject to KYC/AML verification.
              </p>
              <p className="tnr mt-4 max-w-4xl border-l-2 border-[#C9A87C]/50 pl-4 text-[11px] leading-[1.8] text-white/40">
                Views on price and yield are not formal valuations and must not be
                relied upon as such. Formal advice will be explicitly stated with its
                basis, purpose and limitations.
              </p>
              <p className="mt-6 text-[10px] uppercase tracking-[0.3em] text-white/35">
                Advisory-only engagement · No pooled capital · Written mandate ·
                KYC/AML verified · Not tax, legal or investment advice
              </p>
              <p className="mt-4 text-[10px] uppercase tracking-[0.3em] text-white/35">
                © {new Date().getFullYear()} Murivest Group Ltd. All rights reserved.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
