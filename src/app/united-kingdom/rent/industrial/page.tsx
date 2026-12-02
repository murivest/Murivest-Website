import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/rent/industrial';
const PAGE_NAME = 'Industrial property to let in the United Kingdom';

export const metadata: Metadata = {
  title: 'Industrial Property To Let in the UK | Murivest',
  description: 'Industrial property to let in the United Kingdom through Murivest Group Ltd. Manufacturing facilities, trade units, industrial estates and operational requirements.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/rent/industrial' },
  openGraph: {
    title: 'Industrial Property To Let in the UK | Murivest',
    description: 'Industrial property to let in the United Kingdom through Murivest Group Ltd. Manufacturing facilities, trade units, industrial estates and operational requirements.',
    url: 'https://murivest.com/united-kingdom/rent/industrial',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Industrial Property To Let in the UK | Murivest',
    description: 'Industrial property to let in the United Kingdom through Murivest Group Ltd. Manufacturing facilities, trade units, industrial estates and operational requirements.',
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
      { '@type': 'ListItem', position: 4, name: 'Industrial', item: `${SITE_URL}${PAGE_PATH}` },
    ] },
    { '@type': 'FAQPage', mainEntity: [
      { '@type': 'Question', name: 'What should a manufacturer establish before taking industrial premises?', acceptedAnswer: { '@type': 'Answer', text: 'The physical questions come first: the power supply the building can deliver against what the process draws, the floor loading the slab supports against what the plant weighs, and the clear height available for plant and equipment. Services such as ventilation and extraction, and the condition of the fabric, are established alongside. The commercial terms are negotiated once the building has passed the technical test.' } },
      { '@type': 'Question', name: 'What is the difference between a trade unit and a warehouse?', acceptedAnswer: { '@type': 'Answer', text: 'Trade units are compact premises serving local trades and light industrial work, commonly grouped on managed estates. Warehouses are storage and logistics buildings, judged on clear height, floor area, loading and yard circulation, and they have a dedicated page on this site. The formats overlap in construction, but the requirements that drive each search differ.' } },
      { '@type': 'Question', name: 'How are industrial requirements assessed by Murivest?', acceptedAnswer: { '@type': 'Answer', text: 'The requirement is captured in operational language — eaves height, power, yard depth, loading arrangements and the split between operational and office space — and worked against the managed dataset and the market. The shortlist is then tested at technical inspections, because an industrial building either carries the operation or does not.' } },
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
  { title: 'Industrial & logistics sector', desc: 'The sector view behind industrial and logistics availability.', href: '/united-kingdom/sectors/industrial-logistics' },
  { title: 'Warehouses', desc: 'Logistics, distribution and storage buildings with loading and yard detail.', href: '/united-kingdom/rent/warehouses' },
  { title: 'Locations', desc: 'City and area pages for the places Murivest publishes.', href: '/united-kingdom/locations' },
  { title: 'Contact', desc: 'Enquiries, requirements and the start of an engagement.', href: '/united-kingdom/contact' },
];

const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'What should a manufacturer establish before taking industrial premises?',
    answer:
      'The physical questions come first: the power supply the building can deliver against what the process draws, the floor loading the slab supports against what the plant weighs, and the clear height available for plant and equipment. Services such as ventilation and extraction, and the condition of the fabric, are established alongside. The commercial terms are negotiated once the building has passed the technical test.',
  },
  {
    question: 'What is the difference between a trade unit and a warehouse?',
    answer:
      'Trade units are compact premises serving local trades and light industrial work, commonly grouped on managed estates. Warehouses are storage and logistics buildings, judged on clear height, floor area, loading and yard circulation, and they have a dedicated page on this site. The formats overlap in construction, but the requirements that drive each search differ.',
  },
  {
    question: 'How are industrial requirements assessed by Murivest?',
    answer:
      'The requirement is captured in operational language — eaves height, power, yard depth, loading arrangements and the split between operational and office space — and worked against the managed dataset and the market. The shortlist is then tested at technical inspections, because an industrial building either carries the operation or does not.',
  },
];

/* ─── MAIN PAGE ───────────────────────────────────────────────── */

export default function IndustrialPropertyToLetPage() {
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
              <span className="text-white/80">Industrial</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>Rent — Industrial</Eyebrow>
              <h1 className={H1}>Industrial property to let in the United Kingdom</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Industrial property to let in the United Kingdom covers the premises production and trade need: manufacturing facilities, trade units and the estates that gather them. Specification decides more here than in any other commercial sector, because the building has to carry the operation.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                  Discuss an industrial requirement
                </Link>
                <Link href="/united-kingdom/listings/to-let" className={BTN_GHOST_DARK}>
                  View properties to let
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            I — INDUSTRIAL PREMISES (manifesto)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Overview</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>
              Industrial premises, where <em className="italic text-[#C9A87C]">specification leads</em>
            </h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Murivest Group Ltd works from the operational requirement backwards to the building, and this page explains how that works.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Industrial premises are the buildings behind the economy’s physical work: manufacturing, engineering, servicing, storage and distribution. The format is functional — a production or trading floor, office accommodation for the administration that supports it, service access and a yard where the operation’s vehicles and goods move. Unlike offices, where configuration is negotiable, an industrial building either carries the operation or does not, which is why specification leads every industrial conversation.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  The market divides into recognisable formats. Manufacturing facilities are buildings designed around plant and process. Trade units are smaller premises, often grouped on estates, serving local trades and light industry. Estates themselves — collections of units under common management — are the sector’s characteristic environment, and warehouses, which have their own page on this site, are the storage and logistics end of the same field.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  Leasing follows the commercial structures described on the{' '}
                  <Link href="/united-kingdom/rent/commercial-property" className="text-[#C9A87C] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-white">
                    commercial property page
                  </Link>
                  : rents quoted per annum, full repairing and insuring leases, rent reviews and the negotiation of term and incentives. The difference is in the brief: an industrial requirement is written in operational language — power, height, loading, yard — and Murivest Group Ltd works from that language to the buildings that can satisfy it.
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {[
                    {
                      title: 'Manufacturing facilities',
                      desc: 'Buildings designed around plant and process — power, floor loading and clear height lead the assessment.',
                    },
                    {
                      title: 'Trade units',
                      desc: 'Smaller premises, often grouped on estates, serving local trades and light industry.',
                    },
                    {
                      title: 'Industrial estates',
                      desc: 'Collections of units under common management — the sector’s characteristic environment.',
                    },
                    {
                      title: 'Warehouses',
                      desc: 'The storage and logistics end of the same field, with a dedicated page on this site.',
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
            II — MANUFACTURING FACILITIES
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Manufacturing</Eyebrow>
              <h2 className={H2}>Manufacturing facilities</h2>
              <p className={`${BODY} mt-6`}>
                Manufacturing premises are judged on three physical questions before any commercial one, and the first is power. Plant has an appetite, expressed in the supply a building can deliver, and capacity differs building by building and sometimes unit by unit within an estate. Whether an existing supply meets a process, or an upgrade is possible and at whose cost, is a question with an engineering answer — confirmed for each building rather than assumed from its particulars.
              </p>
              <p className={`${BODY} mt-6`}>
                Floor loading is the second. Machinery concentrates weight in ways offices never do, and the capacity of a floor slab sets what can be installed where. The question is answered from the building’s construction records, and where the records do not carry the answer, it is established before commitment rather than after.
              </p>
              <p className={`${BODY} mt-6`}>
                Clear height is the third — the unobstructed height within the building, which governs the plant, racking and equipment a process can hold. Alongside these three run the wider services a process needs: ventilation and extraction, the routing of services, and the condition of the fabric that has to contain all of it. Murivest Group Ltd captures these points in the requirement brief so that viewings test the building against the process, not against a schedule of areas.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            III — TRADE UNITS
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Trade units</Eyebrow>
              <h2 className={H2}>Trade units</h2>
              <p className={`${BODY} mt-6`}>
                Trade units are the small end of the industrial market: compact premises, commonly grouped on estates, serving the trades and light-industrial businesses that keep the wider economy running — engineering shops, vehicle service, wholesale supply, the workshops behind the building trades. Their specification is simple by design: a clear span or benched floor, a loading door, power, modest office space and shared estate access.
              </p>
              <p className={`${BODY} mt-6`}>
                What trade units trade on is fit and flexibility. A business taking one is usually matching premises to a local catchment — customers within a drive, suppliers nearby, staff from the surrounding area — and the estate setting provides management, security and neighbours in the same trade. Terms are shaped to the occupier’s scale, and the leasing mechanics are the standard commercial ones described on the commercial property page.
              </p>
              <p className={`${BODY} mt-6`}>
                The assessment questions are practical rather than architectural. Does the door and yard arrangement suit the vehicles and goods the business moves. Is the power adequate for the equipment in view. Is the unit’s condition consistent with the repairing obligation it will carry. These are answerable questions at viewing, and answering them is most of what a trade-unit search requires.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            IV — INDUSTRIAL ESTATES
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Estates</Eyebrow>
              <h2 className={H2}>Industrial estates</h2>
              <p className={`${BODY} mt-6`}>
                The industrial estate is the sector’s characteristic environment: a collection of units on a planned site, with estate roads, shared services and common management. Estates concentrate the market’s availability — an occupier searching an area is often searching its estates — and they give smaller occupiers an environment no single building could provide: managed common parts, controlled access and a community of neighbouring trades.
              </p>
              <p className={`${BODY} mt-6`}>
                Occupation on an estate carries the service charge mechanics described on the commercial property page. The running costs of the estate — roads, lighting, landscaping, security, management — are shared among occupiers, usually by apportionment related to the units, and the charge’s certification and scope are part of the assessment of any unit on the estate.
              </p>
              <p className={`${BODY} mt-6`}>
                Estate selection is location logic as much as unit selection. Estates sit where the road network, the workforce and the customer base put them, and the differences between two estates in the same town are often about access and management rather than about the units themselves. Murivest Group Ltd reads estates as systems — access, management, occupier mix, condition of the common parts — before reading the units within them, because the estate’s condition is the context every tenancy inherits.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            V — OPERATIONAL REQUIREMENTS
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Requirements</Eyebrow>
              <h2 className={H2}>Operational requirements</h2>
              <p className={`${BODY} mt-6`}>
                An industrial requirement is written in operational language, and the brief Murivest Group Ltd builds captures it in the operation’s own terms. The questions are physical: the clear height the process or storage needs, expressed at eaves; the power the plant draws, and whether the building’s supply can carry it; the yard depth the vehicles in use require to manoeuvre; the loading arrangements — doors, level access or docks — the flow of goods assumes; and the split between operational floor area and the office content the administration needs.
              </p>
              <p className={`${BODY} mt-6`}>
                Timing and term complete the brief. A process being installed has a programme, and a lease has to fit it. A business investing in its equipment reads term length and break rights against the life of that investment, on the principle that the lease should not outlast the plan that justified it.
              </p>
              <p className={`${BODY} mt-6`}>
                The brief is then worked against the managed dataset and the market, and it returns a shortlist of buildings that can be tested against the operation itself. In industrial work the viewing is a technical inspection as much as a commercial one, which is why the brief matters: it is the specification the buildings are inspected against.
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
                In industrial space, the specification decides the operation, not the other way round.
              </p>
              <div className="mx-auto mt-8 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            VI — RISKS AND CONSIDERATIONS
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Risks</Eyebrow>
              <h2 className={H2}>Risks and considerations</h2>
              <p className={`${BODY} mt-6`}>
                Industrial occupation concentrates its risks in the building and the network around it, and all three of the exposures below are visible before commitment.
              </p>
              <p className={`${BODY} mt-6`}>
                Specification limits are the first. A building cannot deliver more power, more floor loading or more clear height than it has, and retrofitting any of them is a project with uncertain cost and consent. The mitigation is the technical inspection: establish the supply, the slab and the height from records and site work before the lease is negotiated, and treat any upgrade as a negotiated item with a costed answer, not an assumption.
              </p>
              <p className={`${BODY} mt-6`}>
                Planning constraints on use are the second. The planning system controls what industrial buildings may be used for, and movement between uses — industrial to another use, or between categories of industrial activity — requires confirmation from the local planning authority. Estate leases may add their own use restrictions. The permitted use is confirmed before commitment, in the manner described on the retail page, and never assumed from the unit’s appearance.
              </p>
              <p className={`${BODY} mt-6`}>
                Infrastructure dependence is the third. An industrial operation runs on the road network, the utilities and the access around its building, and a building can be sound while its setting fails it — congestion on the approach road, an access shared with conflicting traffic, utility capacity already spoken for. The network is assessed with the building, because the operation will live with both.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            VII — AVAILABLE PROPERTIES
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Availability</Eyebrow>
              <h2 className={H2}>Available properties</h2>
              <p className={`${BODY} mt-6`}>
                Industrial availability is published from the managed listings dataset rather than assembled for this page. Manufacturing facilities, trade units and estate premises available to let are listed on the{' '}
                <Link href="/united-kingdom/listings/to-let" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                  listings page
                </Link>{' '}
                with particulars verified at publication — the specification, the power and height the particulars record, the yard and access, and the basis on which the premises are offered. The schedule changes as instructions are added, let or withdrawn, so the listings page is the current record.
              </p>
              <p className={`${BODY} mt-6`}>
                Two routes lead from here. The first is to browse: open the listings page, filter to properties to let and read the particulars of anything that fits the requirement. The second is to enquire: state the operational requirement through the contact page and receive the buildings that match it, including availability that is not yet published or that would not surface under a filter. For occupiers with a defined brief, the second route is usually faster.
              </p>
              <p className={`${BODY} mt-6`}>
                An industrial enquiry is strongest when it carries the operation’s numbers — the eaves height, the power and the yard depth the brief calls for. Buildings that satisfy them are few enough that precision pays, and the response is a shortlist of buildings that can be inspected technically rather than a directory to be browsed.
              </p>
            </div>

            <div className="mt-14 max-w-2xl border-l-2 border-[#8B7355] bg-white p-8 lg:p-10">
              <p className="tnr text-[13px] leading-[1.9] text-[#5A5A5A]">
                Current industrial availability changes as instructions are added, let or withdrawn. The live schedule of properties to let is maintained on the listings page.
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
            VIII — FAQ (details/summary)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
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
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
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
