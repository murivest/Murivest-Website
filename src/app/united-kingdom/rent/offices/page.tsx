import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/rent/offices';
const PAGE_NAME = 'Offices to let in the United Kingdom';

export const metadata: Metadata = {
  title: 'Offices To Let in the United Kingdom | Murivest',
  description: 'Offices to let in the United Kingdom through Murivest Group Ltd. Grade A and Grade B space, serviced suites, fit-out stages and lease terms explained.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/rent/offices' },
  openGraph: {
    title: 'Offices To Let in the United Kingdom | Murivest',
    description: 'Offices to let in the United Kingdom through Murivest Group Ltd. Grade A and Grade B space, serviced suites, fit-out stages and lease terms explained.',
    url: 'https://murivest.com/united-kingdom/rent/offices',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Offices To Let in the United Kingdom | Murivest',
    description: 'Offices to let in the United Kingdom through Murivest Group Ltd. Grade A and Grade B space, serviced suites, fit-out stages and lease terms explained.',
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
      { '@type': 'ListItem', position: 4, name: 'Offices', item: `${SITE_URL}${PAGE_PATH}` },
    ] },
    { '@type': 'FAQPage', mainEntity: [
      { '@type': 'Question', name: 'What is the difference between Grade A and Grade B offices?', acceptedAnswer: { '@type': 'Answer', text: 'Grade A offices are newly built or comprehensively refurbished buildings specified to current expectations. Grade B offices are older buildings whose specification predates them; they offer more space or a better location for a given budget, with condition and services to be verified. The choice between them is a trade of specification against cost, made building by building.' } },
      { '@type': 'Question', name: 'Should a business take a serviced office or a traditional lease?', acceptedAnswer: { '@type': 'Answer', text: 'A serviced office suits teams that need speed, flexibility and services bundled into one payment, with commitments running in months. A traditional lease suits businesses with a planning horizon that want control over configuration, branding and fit-out. The comparison is made on total cost over the duration the business actually needs, not on headline figures.' } },
      { '@type': 'Question', name: 'What do Category A and Category B fit-out mean?', acceptedAnswer: { '@type': 'Answer', text: 'Category A fit-out is the landlord baseline: floors, ceilings and building services taken to a standardised finish, ready for occupation to be built. Category B is the occupier fit-out — configuration, meeting space, furniture, technology and branding. The landlord delivers or funds the first as part of the letting; the second is the occupier project, and it interacts with the repairing obligation at the end of the lease.' } },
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
  { title: 'London', desc: 'Office districts, connectivity and the shape of availability across the capital.', href: '/united-kingdom/locations/london' },
  { title: 'Manchester', desc: 'The city’s office districts, transport links and local availability.', href: '/united-kingdom/locations/manchester' },
  { title: 'Birmingham', desc: 'Office districts, connectivity and availability across Birmingham.', href: '/united-kingdom/locations/birmingham' },
  { title: 'Office sector', desc: 'The sector view behind the office leasing pages.', href: '/united-kingdom/sectors/offices' },
];

const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'What is the difference between Grade A and Grade B offices?',
    answer:
      'Grade A offices are newly built or comprehensively refurbished buildings specified to current expectations. Grade B offices are older buildings whose specification predates them; they offer more space or a better location for a given budget, with condition and services to be verified. The choice between them is a trade of specification against cost, made building by building.',
  },
  {
    question: 'Should a business take a serviced office or a traditional lease?',
    answer:
      'A serviced office suits teams that need speed, flexibility and services bundled into one payment, with commitments running in months. A traditional lease suits businesses with a planning horizon that want control over configuration, branding and fit-out. The comparison is made on total cost over the duration the business actually needs, not on headline figures.',
  },
  {
    question: 'What do Category A and Category B fit-out mean?',
    answer:
      'Category A fit-out is the landlord’s baseline: floors, ceilings and building services taken to a standardised finish, ready for occupation to be built. Category B is the occupier’s fit-out — configuration, meeting space, furniture, technology and branding. The landlord delivers or funds the first as part of the letting; the second is the occupier’s project, and it interacts with the repairing obligation at the end of the lease.',
  },
];

/* ─── MAIN PAGE ───────────────────────────────────────────────── */

export default function OfficesToLetPage() {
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
              <span className="text-white/80">Offices</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>Rent — Offices</Eyebrow>
              <h1 className={H1}>Offices to let in the United Kingdom</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Offices to let in the United Kingdom range from newly specified Grade A buildings to refurbished Grade B stock, serviced suites and traditionally leased floors. Murivest Group Ltd works with occupiers across that range, from the definition of a requirement to the negotiation of a lease.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                  Discuss an office requirement
                </Link>
                <Link href="/united-kingdom/listings/to-let" className={BTN_GHOST_DARK}>
                  View properties to let
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            THE OFFICE MARKET (manifesto)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>The office market</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>
              The office market as an <em className="italic text-[#C9A87C]">occupier</em> meets it
            </h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  This page sets out the office market as an occupier meets it — the grades, the occupation models, the fit-out stages and the risks.
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {[
                    {
                      title: 'The grades',
                      desc: 'Newly specified Grade A buildings, refurbished Grade B stock, serviced suites and traditionally leased floors.',
                    },
                    {
                      title: 'Occupation models',
                      desc: 'Licence versus lease — the two models are compared on total cost and on the duration the business actually needs.',
                    },
                    {
                      title: 'Fit-out stages',
                      desc: 'Category A and Category B — the stages that turn a floor into a working office.',
                    },
                    {
                      title: 'Risks',
                      desc: 'Specification obsolescence, fit-out cost and lease inflexibility — each visible in advance.',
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
            I — GRADE A OFFICES
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Grade A</Eyebrow>
              <h2 className={H2}>Grade A offices</h2>
              <p className={`${BODY} mt-6`}>
                Grade A offices are the newest or most recently refurbished buildings in a market, specified to current expectations: efficient floorplates, comfortable floor-to-ceiling heights, modern lifts and building services, and entrance and amenity provision that reflects the building’s role in its district. Sustainability credentials are part of the specification — the energy performance of the fabric and services, and the environmental certification a building has pursued — and they are discussed qualitatively at shortlist stage, with the detail confirmed from the building’s own documentation.
              </p>
              <p className={`${BODY} mt-6`}>
                For an occupier, Grade A is as much a presentational decision as a technical one. The building receives clients and candidates on the business’s behalf, and the quality of the working environment is a factor in how a team uses the space. Specification also has a practical edge: floorplates that let a team be configured efficiently, services that support modern equipment, and infrastructure that does not constrain the operation.
              </p>
              <p className={`${BODY} mt-6`}>
                Grade A space concentrates in city centres and business districts, where new development is limited by land and planning. An occupier pursuing it should expect the search to be a genuine search — well-specified floors are finite in any district, and timing matters as much as specification in securing one.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            II — GRADE B OFFICES
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Grade B</Eyebrow>
              <h2 className={H2}>Grade B offices</h2>
              <p className={`${BODY} mt-6`}>
                Grade B offices are the buildings a market already has — sound, occupied stock whose specification predates current expectations. They trade at a different point on the cost curve, and for many occupiers that is the argument: more space, or a better location, for the same budget that would secure less Grade A floor area. The trade is real, and so are its conditions.
              </p>
              <p className={`${BODY} mt-6`}>
                The condition of Grade B stock varies with its history. Some buildings have been refurbished to a high standard and compete on quality; others have been maintained rather than modernised, and the gap shows in the services, the common parts and the environmental performance. Refurbishment — by the landlord before letting, or by the occupier as part of the fit-out — can close that gap, but it moves cost and time onto whichever party carries it.
              </p>
              <p className={`${BODY} mt-6`}>
                An occupier considering Grade B space reads the building’s components as an engineer would: the age and condition of plant, the energy performance of the fabric, the life left in lifts and risers, and the cost profile those imply. Where refurbishment is contemplated, the question is who pays for it and who owns the benefit — a question the lease answers, and one worth asking before heads of terms.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            III — SERVICED OFFICES
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Serviced</Eyebrow>
              <h2 className={H2}>Serviced offices</h2>
              <p className={`${BODY} mt-6`}>
                Serviced offices are floors and buildings run by an operator, occupied under licence rather than under lease. The occupier takes configured, furnished space with services — cleaning, reception, meeting rooms, connectivity — bundled into a single periodic payment, and the commitment runs for months rather than years. The model trades control for speed: a team can move in quickly, and move again when it changes size.
              </p>
              <p className={`${BODY} mt-6`}>
                Flexibility is the model’s substance. Occupiers scale across more or fewer desks as the operation changes, take space in more than one building where a network suits them, and avoid the fit-out project that a lease requires. For project teams, growing companies and businesses testing a location, that flexibility is often the deciding feature.
              </p>
              <p className={`${BODY} mt-6`}>
                The considerations run the other way as well. Licence pricing bundles services into a headline figure, which makes comparison with leased premises an exercise in unbundling. The operator’s standards govern the space, so branding and configuration follow the building rather than the occupier. And over a long horizon, the convenience of a licence is priced against the control of a lease — which is why the two models are compared on total cost and on the duration the business actually needs, rather than on headline figures alone.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            IV — TRADITIONAL OFFICE LEASING
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Traditional leases</Eyebrow>
              <h2 className={H2}>Traditional office leasing</h2>
              <p className={`${BODY} mt-6`}>
                Traditional office leasing is the direct relationship: the occupier takes a lease of defined floors from the building’s owner, pays rent per annum in the manner described on the{' '}
                <Link href="/united-kingdom/rent/commercial-property" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                  commercial property page
                </Link>
                , and carries the obligations the lease sets — rent reviews, service charge contribution, repair and, at the end, dilapidations. In exchange the occupier controls the space: its configuration, its branding and the fit-out that turns it into a working office.
              </p>
              <p className={`${BODY} mt-6`}>
                The process is structured. A requirement defines the space and the term; a shortlist narrows the market; heads of terms record the commercial agreement — rent, term, incentives, break rights — and the lease document follows. The timescale is longer than a licence, because the document is heavier and the fit-out is a project in its own right.
              </p>
              <p className={`${BODY} mt-6`}>
                The model suits occupiers with a planning horizon: businesses that know where they will be for several years, that intend to invest in their space, and that want the premises to carry their identity rather than an operator’s. For those occupiers the lease is not overhead but infrastructure — the fixed point the rest of the operation is planned around.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            V — FLOOR AREA AND OCCUPANCY REQUIREMENTS
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Area</Eyebrow>
              <h2 className={H2}>Floor area and occupancy requirements</h2>
              <p className={`${BODY} mt-6`}>
                Floor area is the quantity an office requirement is built on, and it is stated in the brief before the search begins. The area an occupier needs is a function of the team, the way it works and the space the working pattern assumes — enclosed rooms, open floorplates or a mix — so two businesses of the same headcount can need different amounts of floor area. Densities are an occupier decision rather than a market constant, and the brief should record the assumption rather than inherit one.
              </p>
              <p className={`${BODY} mt-6`}>
                Areas are quoted in square feet across much of the United Kingdom market, with square metres used alongside; whichever unit the search runs in, the measurement basis matters. Net internal area — the space actually usable — is the basis an occupier plans on, and it is verified against the building rather than assumed from particulars.
              </p>
              <p className={`${BODY} mt-6`}>
                The brief should also carry its trajectory. A team expecting to grow plans its area against the growth; one consolidating plans against the reduction. Murivest Group Ltd tests the area assumption at the outset — it is the figure requirements most often get wrong, and the easiest to correct before viewings rather than after.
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
                Floor area is only part of the brief; the working life of the space decides the rest.
              </p>
              <div className="mx-auto mt-8 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            VI — FIT-OUT
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Fit-out</Eyebrow>
              <h2 className={H2}>Fit-out</h2>
              <p className={`${BODY} mt-6`}>
                Office fit-out is described in two stages. Category A — the landlord’s baseline — takes the space to a standardised finish: floors and ceilings in place, building services distributed to the floor, lifts, lavatories and the common parts complete. It is a building in which an office can be built, not an office in which a team can sit. Category B — the occupier’s fit-out — is everything that makes the space work: configuration, meeting rooms and collaboration space, furniture, technology and the branding that puts the business’s identity on the premises.
              </p>
              <p className={`${BODY} mt-6`}>
                The division matters because the two stages are paid for differently and scheduled differently. The landlord delivers or funds the first as part of the letting — sometimes through a fit-out contribution of the kind described on the commercial property page — while the second is the occupier’s project, with its own cost, programme and decisions.
              </p>
              <p className={`${BODY} mt-6`}>
                Fit-out also reaches forward to the end of the lease. What is installed becomes part of the premises, and the repairing obligation decides what is removed, reinstated or handed back at expiry. An occupier planning a significant fit-out reads that end position at the beginning — it is one of the points where fit-out cost and lease structure meet.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            VII — TRANSPORT CONNECTIVITY
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Connectivity</Eyebrow>
              <h2 className={H2}>Transport connectivity</h2>
              <p className={`${BODY} mt-6`}>
                Transport connectivity is the access test an office location has to pass, and it is read from the workforce inward. The question is not whether a building is near a station but whether the team can reach it in reasonable time from where the team actually lives — which is why connectivity is mapped against the geography of the workforce rather than against the building’s particulars. Rail, metro and bus provision carry most of that load in city centres; road access and parking carry more of it in business and business-park locations.
              </p>
              <p className={`${BODY} mt-6`}>
                The same test runs for clients and visitors, weighted by how often the office receives them. Cycle provision — storage, showers, the routes themselves — has become part of the assessment for city-centre buildings, as has the amenity around the building: the places a team can meet, eat and use across the working day.
              </p>
              <p className={`${BODY} mt-6`}>
                Connectivity is also where the office decision touches the residential one. A well-connected office widens the catchment a business can recruit from; an office reachable only by car narrows it. Murivest Group Ltd treats connectivity as a requirement question — recorded in the brief, tested at shortlist — rather than as a note in the particulars.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            VIII — LEASE TERMS
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Terms</Eyebrow>
              <h2 className={H2}>Lease terms</h2>
              <p className={`${BODY} mt-6`}>
                The mechanics of an office lease — rent per annum, review pattern, service charge, repair and dilapidations — are the commercial leasing mechanics described on the{' '}
                <Link href="/united-kingdom/rent/commercial-property" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                  commercial property page
                </Link>
                , and they apply to offices as they do to retail and industrial premises. What the office market adds is texture around those mechanics.
              </p>
              <p className={`${BODY} mt-6`}>
                Office leases are commonly granted of whole floors or whole buildings, and the condition on which space is handed over — the fit-out baseline described above — is agreed as part of the letting. Break rights often appear in office leases because occupier flexibility is a real feature of the market, and the conditions attached to them — reinstatement of alterations, for instance — are office-specific in their detail. Service charges in multi-let buildings recover the running costs of shared services and amenity, and their scope and certification are part of the occupier’s assessment of a building.
              </p>
              <p className={`${BODY} mt-6`}>
                The points an office occupier weighs when shaping terms are the ones any occupier weighs — term against flexibility, incentive against obligation, presentation against cost — with the addition that offices are worked harder than most premises. The team sits in the space every day, which is why the specification decisions and the lease decisions are made together rather than in sequence.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            IX — RISKS AND CONSIDERATIONS
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Risks</Eyebrow>
              <h2 className={H2}>Risks and considerations</h2>
              <p className={`${BODY} mt-6`}>
                Three risks belong in every office decision, and each is visible in advance.
              </p>
              <p className={`${BODY} mt-6`}>
                Specification obsolescence is the quiet one. Buildings are specified to the expectations of their moment, and those expectations move — in energy performance, in technology, in the amenity a working day assumes. An office that reads as current at commitment can read as dated within the term, and the occupier carries the consequences in recruitment, presentation and cost. The mitigation is judgement at selection: buildings whose specification has headroom age better than buildings specified exactly to today.
              </p>
              <p className={`${BODY} mt-6`}>
                Fit-out cost is the capital risk. The occupier’s fit-out is spent once, at the beginning, and its recovery depends on the occupation lasting as planned. A lease that ends early — an exercised break, a relocation, growth into different premises — leaves the fit-out partly spent, and the repairing obligation may require parts of it to be removed at the occupier’s cost. Fit-out decisions are therefore lease decisions, taken together.
              </p>
              <p className={`${BODY} mt-6`}>
                Lease inflexibility is the commitment risk. A term without workable break rights fixes the business to the premises for the term’s duration, whatever happens to the team, the strategy or the market. The commitment is priced — it usually buys stronger incentives — but it should be taken deliberately, with the scenarios modelled, not absorbed by default.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            X — AVAILABLE PROPERTIES
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Availability</Eyebrow>
              <h2 className={H2}>Available properties</h2>
              <p className={`${BODY} mt-6`}>
                Office availability is published from the managed listings dataset rather than assembled for this page. Floors, buildings and serviced suites available to let are listed on the{' '}
                <Link href="/united-kingdom/listings/to-let" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                  listings page
                </Link>{' '}
                with particulars verified at publication — the specification, the floor area, the location and the basis on which the space is offered. The schedule changes as instructions are added, let or withdrawn, so the listings page is the current record.
              </p>
              <p className={`${BODY} mt-6`}>
                Two routes lead from here. The first is to browse: open the listings page, filter to properties to let and read the particulars of anything that fits the requirement. The second is to enquire: state the requirement through the contact page and receive the spaces that match it, including availability that is not yet published or that would not surface under a filter. For occupiers with a defined brief, the second route is usually faster.
              </p>
              <p className={`${BODY} mt-6`}>
                Office searches reward precision in the brief — the grade of space in view, the area, the districts and the date occupation should begin. Those four points are enough for an enquiry to return a considered shortlist, and enough for a filter to do useful work. Where the brief is still forming, the enquiry route tests it against what the market can actually answer.
              </p>
            </div>

            <div className="mt-14 max-w-2xl border-l-2 border-[#8B7355] bg-white p-8 lg:p-10">
              <p className="tnr text-[13px] leading-[1.9] text-[#5A5A5A]">
                Current office availability changes as instructions are added, let or withdrawn. The live schedule of properties to let is maintained on the listings page.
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
            XI — FAQ (details/summary)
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
