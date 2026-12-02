import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/buy/new-build-apartments';
const PAGE_NAME = 'New-build apartments in the United Kingdom';

export const metadata: Metadata = {
  title: 'New-Build Apartments in the UK | Murivest',
  description: 'New-build apartments in the United Kingdom: development information, construction status, tenure, reservation process and the risks of buying off plan.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/buy/new-build-apartments' },
  openGraph: {
    title: 'New-Build Apartments in the UK | Murivest',
    description: 'New-build apartments in the United Kingdom: development information, construction status, tenure, reservation process and the risks of buying off plan.',
    url: 'https://murivest.com/united-kingdom/buy/new-build-apartments',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'New-Build Apartments in the UK | Murivest',
    description: 'New-build apartments in the United Kingdom: development information, construction status, tenure, reservation process and the risks of buying off plan.',
  },
};

const FAQS = [
  {
    q: 'What information appears on a development page?',
    a: 'Each development page carries the fields that have been supplied and verified for that scheme: location, the apartment mix, tenure, service charge context, floor plans and rental estimates where the developer has provided them, and construction status with a completion date only where that date has been verified. A field with no verified data is shown as such rather than filled with an assumption.',
  },
  {
    q: 'Why is no completion date shown on some developments?',
    a: 'Because Murivest publishes completion dates only where they have been verified. Construction programmes move, and an unverified date presented as a fact would be worse than no date at all. Where a development page carries no date, the absence is deliberate, and the enquiry route can confirm the current position of the specific scheme.',
  },
  {
    q: 'What does a reservation secure?',
    a: 'A reservation takes a specific unit off the market for a defined period whilst contracts and, where applicable, funding are arranged. What is payable, what it protects and how it is treated at exchange are matters for the development\u2019s reservation agreement, which is reviewed in full before anything is signed. Payment schedules beyond the reservation are specific to each development and are only published where verified.',
  },
  {
    q: 'Are rental estimates on development pages a promise of income?',
    a: 'No. Rental estimates are estimates — an expectation of the open market prepared before a building exists. They are useful for underwriting and comparison, and they are labelled as estimates for that reason, but no tenancy exists at the point of estimate and no income is contracted until a tenancy agreement is actually executed.',
  },
];

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', name: 'Murivest Group Ltd', url: SITE_URL, slogan: 'Principal Intelligence in Institutional Real Estate' },
    { '@type': 'WebPage', name: PAGE_NAME, url: `${SITE_URL}${PAGE_PATH}` },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'United Kingdom', item: `${SITE_URL}/united-kingdom` },
      { '@type': 'ListItem', position: 3, name: 'Buy', item: `${SITE_URL}/united-kingdom/buy` },
      { '@type': 'ListItem', position: 4, name: PAGE_NAME, item: `${SITE_URL}${PAGE_PATH}` },
    ] },
    { '@type': 'FAQPage', mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ],
};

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

const AVAILABILITY_ROUTES = [
  { title: 'Developments', desc: 'Schemes with construction status published only where verified.', href: '/united-kingdom/developments' },
  { title: 'Apartments for sale', desc: 'Current apartment stock across the United Kingdom, new and established.', href: '/united-kingdom/apartments-for-sale' },
];

const RELATED_ROUTES = [
  { title: 'Developments', desc: 'The development list, with fields published on a verify-first basis.', href: '/united-kingdom/developments' },
  { title: 'Apartments', desc: 'Apartment buying guidance from studios to penthouses.', href: '/united-kingdom/buy/apartments' },
  { title: 'Apartments for sale', desc: 'Live availability across the United Kingdom.', href: '/united-kingdom/apartments-for-sale' },
  { title: 'Buying off-plan guide', desc: 'How an off-plan purchase proceeds and where its protections lie.', href: '/united-kingdom/property-guides/buying-off-plan' },
  { title: 'Locations', desc: 'City and district analysis for judging a scheme’s setting.', href: '/united-kingdom/locations' },
];

/* ─── MAIN PAGE ───────────────────────────────────────────────── */

export default function NewBuildApartmentsPage() {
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
                href="/united-kingdom/buy"
                className="transition-colors duration-300 hover:text-[#C9A87C]"
              >
                Buy
              </Link>
              <span aria-hidden="true" className="h-px w-5 bg-white/25" />
              <span className="text-white/80">New-build apartments</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>Buy — new-build</Eyebrow>
              <h1 className={H1}>New-build apartments in the United Kingdom</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                A new-build apartment is bought from a development, often before the building
                exists. This page describes what Murivest Group Ltd publishes about developments,
                what is shown only where it has been verified, how reservation and payment work in
                principle, and where the specific risks of buying off plan sit.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            MANIFESTO — what a development page contains
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Overview</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>What a development page contains</h2>
            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  A development is a scheme — a named building or phase with its own location,
                  apartment mix, tenure structure and construction programme. Each development page
                  on this site is a record, not a brochure: it carries the fields that have been
                  supplied and verified for that scheme, and it is silent, not speculative, where
                  data is missing. That discipline is the difference between a page a buyer can rely
                  on and a page a buyer must discount.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  In practice a development page may contain the scheme’s location and setting, the
                  range of apartment types and sizes, the tenure under which units are sold, the
                  service charge context, floor plans and rental estimates where the developer has
                  supplied them, and the construction status with a completion date where that date
                  has been verified. The{' '}
                  <Link href="/united-kingdom/developments" className="text-[#C9A87C] underline decoration-[#C9A87C]/50 underline-offset-4 transition-colors hover:text-white">
                    developments
                  </Link>{' '}
                  page lists the schemes currently recorded.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  The absence of a field is itself information. A page with no verified completion
                  date is telling the buyer something true about the state of the programme; a page
                  with a rental estimate labelled as an estimate is telling the buyer how the figure
                  was produced. Reading what is present and what is absent, in that order, is the
                  intended way to use these pages.
                </p>
                <div className="mt-10 flex flex-wrap gap-4">
                  <Link href="/united-kingdom/request-information" className={BTN_ON_DARK}>
                    Request development information
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {[
                    {
                      title: 'Verify-first publication',
                      desc: 'Each development page carries the fields that have been supplied and verified for that scheme, and it is silent, not speculative, where data is missing.',
                    },
                    {
                      title: 'Dates are movements',
                      desc: 'Treat dates as movements rather than points: build the plan around the possibility that completion shifts.',
                    },
                    {
                      title: 'Estimates are not income',
                      desc: 'No tenancy exists at the point of estimate and no income is contracted until a tenancy agreement is actually executed.',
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

        {/* ═════════════════════════════════════════════════════════
            I — DEVELOPER INFORMATION
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Counterparty</Eyebrow>
              <h2 className={H2}>Developer information, where supplied</h2>
              <p className={`${BODY} mt-6`}>
                Developer information is published on a development page where it has been supplied.
                It is the most consequential field on the page, because the buyer of a new-build
                apartment is entering a long relationship with a counterparty: the developer builds
                the scheme, sets up the management structure, discharges defects in the early years
                and, in many cases, retains the freehold or management company. A development is
                only ever as reliable as the party delivering it.
              </p>
              <p className={`${BODY} mt-6`}>
                The assessment of a developer is structural rather than reputational: what has the
                developer completed before, and is it possible to inspect completed schemes; who
                holds the freehold and the management company once units are sold; what building
                warranty backs the construction; and how have defect and service charge histories
                behaved at the developer’s earlier schemes. These are questions a buyer can put
                directly, and the answers belong in the purchase decision, not in the brochure.
              </p>
              <p className={`${BODY} mt-6`}>
                Murivest’s guidance on this assessment is set out in the{' '}
                <Link href="/united-kingdom/property-guides/property-developer-due-diligence" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                  developer due diligence guide
                </Link>
                . The discipline it describes applies to every scheme regardless of size: verify the
                counterparty before reserving, because after reservation the buyer’s leverage falls
                with every payment made.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            II — CONSTRUCTION STATUS AND COMPLETION DATES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Verification</Eyebrow>
              <h2 className={H2}>Construction status and completion dates</h2>
              <p className={`${BODY} mt-6`}>
                Construction status describes where a scheme physically stands: site preparation,
                structure, envelope, fit-out or complete. A completion date describes when units are
                expected to be ready for occupation. Murivest treats these as two separate fields,
                because the second is routinely optimistic and the first can be checked.
              </p>
              <p className={`${BODY} mt-6`}>
                The publication rule is absolute: construction status and completion dates are
                published only where they have been verified. If a development page shows no date,
                that absence is deliberate — it reflects a programme that has not been confirmed to
                a standard Murivest is willing to publish, and it is not an oversight to be filled
                in by enquiry alone. Where a date is shown, it is shown as verified at the time of
                publication and remains subject to the ordinary risks of construction.
              </p>
              <p className={`${BODY} mt-6`}>
                For the buyer, the practical instruction is to treat dates as movements rather than
                points: build the plan around the possibility that completion shifts, keep rate
                offers and deposit arrangements flexible enough to survive a move, and require
                written confirmation of the current programme from the developer at the point of
                reservation rather than relying on a date read anywhere else.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            PRINCIPLE BAND
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-20 lg:py-28`}>
            <p className={`${SEASONS} max-w-3xl text-2xl italic leading-[1.35] text-[#2C2C2C] md:text-3xl`}>
              A completion date is a plan, not a certainty.
            </p>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            III — RESERVATION PROCESS AND PAYMENT SCHEDULES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Process</Eyebrow>
              <h2 className={H2}>Reservation process and payment schedules</h2>
              <p className={`${BODY} mt-6`}>
                Buying from a development follows a sequence with more steps than an
                established-property purchase, because the unit usually exists only as a
                specification when the process begins. The generic flow is: reservation, contract
                and deposit, stage payments where the scheme provides for them, and balance on
                completion.
              </p>
              <p className={`${BODY} mt-6`}>
                Reservation takes the chosen unit off the market for a defined period, normally in
                return for a reservation payment, and is governed by a written reservation
                agreement. The exchange stage then binds both sides to the contract, at which point
                the deposit becomes payable under its terms. Off-plan schemes frequently provide for
                stage payments — sums released as construction reaches defined milestones — and the
                timing and amount of those payments are set out in the contract rather than
                negotiated verbally.
              </p>
              <p className={`${BODY} mt-6`}>
                Murivest publishes specific payment schedules only where they have been verified for
                a particular development; generic schedules are not substituted for verified ones,
                because payment timing is exactly where off-plan purchases become expensive. Before
                reserving, the buyer should have in writing: what the reservation protects, what is
                payable at each stage and when, what happens to each payment if the contract is not
                completed, and who holds funds in the interim.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IV — TENURE, SERVICE CHARGES AND GROUND RENT
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Tenure</Eyebrow>
              <h2 className={H2}>Tenure, service charges and ground rent</h2>
              <p className={`${BODY} mt-6`}>
                New-build apartments are ordinarily sold leasehold, with the building’s structure
                and common parts held by a landlord or managed through a management company. The
                lease sets the service charge regime, and in a new building the buyer is often the
                first person to experience that regime — there is no history of accounts to read,
                which makes the first years the least predictable and the management company’s
                budget the document that matters most.
              </p>
              <p className={`${BODY} mt-6`}>
                Ground rent, where it applies, is a separate payment to the freeholder under the
                lease, and its terms — amount, review mechanism and frequency — belong in the
                solicitor’s review alongside the service charge provisions. Estate charges can apply
                as well, covering shared estate infrastructure beyond the building itself. Each of
                these is a recurring cost the buyer inherits at completion, and each is knowable
                before commitment because it is written into the lease.
              </p>
              <p className={`${BODY} mt-6`}>
                Which jurisdiction matters here, as everywhere in tenure. Leasehold law in England
                and Wales differs materially from the Scottish tenure system, and Northern Ireland
                operates its own registration framework; reform of ground rent and leasehold
                practice is also advancing at different speeds in different nations. No general
                statement can substitute for review under the law that governs the specific lease,
                and that review is the solicitor’s task rather than the developer’s brochure’s.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            V — RENTAL ESTIMATES AND FLOOR PLANS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Data</Eyebrow>
              <h2 className={H2}>Rental estimates and floor plans, where supplied</h2>
              <p className={`${BODY} mt-6`}>
                Floor plans and rental estimates appear on a development page only where the
                developer has supplied them, and each is published with its own basis. Floor plans
                are the drawings from which the unit will be built or was built; they are the
                buyer’s evidence of layout and dimension, and they should be checked against the
                contract’s specification schedule at exchange.
              </p>
              <p className={`${BODY} mt-6`}>
                Rental estimates are published exactly as that — estimates. They represent an
                expectation of the open market for the unit type before the building has tenants,
                prepared on assumptions that belong to the moment they were made. They are useful
                for underwriting a purchase, comparing unit types within a scheme and framing a
                conversation with a letting agent; they are not income, and they are not a promise.
                The distinction between an estimated rent and a contracted rent is treated fully on
                the{' '}
                <Link href="/united-kingdom/buy/buy-to-let" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                  buy-to-let
                </Link>{' '}
                page, and it applies with particular force to off-plan purchases.
              </p>
              <p className={`${BODY} mt-6`}>
                Where neither field appears on a development page, the absence is the answer: the
                data has not been supplied at a standard worth publishing, and the enquiry route is
                the correct way to request the current position for the specific scheme.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VI — AVAILABLE PROPERTIES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Availability</Eyebrow>
              <h2 className={H2}>Available properties</h2>
              <p className={`${BODY} mt-6`}>
                New-build availability is recorded on the developments pages and the apartment
                listings rather than summarised here, so that each scheme and unit carries its own
                verified fields. Where a unit within a development is marketed on the open listings,
                its record appears alongside established stock, marked by its scheme. Use the links
                below to view what is live today.
              </p>
            </div>

            <div className="mt-14">
              {AVAILABILITY_ROUTES.map((r, i) => (
                <IndexRow
                  key={r.href}
                  n={i + 1}
                  title={r.title}
                  desc={r.desc}
                  href={r.href}
                  last={i === AVAILABILITY_ROUTES.length - 1}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VII — RISKS AND CONSIDERATIONS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Candour</Eyebrow>
              <h2 className={H2}>Risks and considerations</h2>
              <p className={`${BODY} mt-6`}>
                Buying a new-build apartment — and above all buying off plan — carries risks that an
                established-property purchase does not. They are stated here plainly because they
                are manageable only when they are expected.
              </p>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">Off-plan risk.</strong> An off-plan
                purchase binds the buyer to a unit that does not yet exist, on the strength of
                drawings, specification schedules and a programme. The gap between the drawing and
                the delivered building is where off-plan disputes live. The contract’s specification
                schedule, the warranty documents and the reservation agreement are the buyer’s
                protection, and each should be reviewed by a solicitor before exchange.
              </p>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">Completion delay.</strong>{' '}
                Programmes move, for ordinary reasons — weather, labour, supply chains — and a
                delayed completion costs the buyer real money: rate offers expire, deposits sit
                unproductive, and temporary accommodation extends. A plan that assumes the last
                published date rather than a verified one is not a plan.
              </p>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">Specification changes.</strong>{' '}
                Developers may substitute materials, finishes or layouts within the tolerance the
                contract allows. What was shown at reservation and what is handed over at completion
                can differ lawfully. The buyer’s defence is written: the specification schedule in
                the contract, not the impression left by a marketing suite.
              </p>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">Developer solvency.</strong> If the
                developer fails mid-programme, the scheme may be delayed, restructured or completed
                by others, and the buyer’s position depends on what the contract and any protections
                provide. This is the reason the developer assessment in the section above precedes
                the reservation: the full treatment of these risks is set out in the{' '}
                <Link href="/united-kingdom/property-guides/off-plan-property-risks" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                  off-plan property risks guide
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VIII — FAQ (details/summary)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-4">
                <Eyebrow>Questions</Eyebrow>
                <h2 className={`${H2} mb-6`}>Frequently asked questions</h2>
              </div>

              <div className="lg:col-span-8">
                {FAQS.map((faq) => (
                  <details key={faq.q} className="group border-b border-[#E5E2DC] py-6 first:border-t">
                    <summary
                      className={`flex list-none cursor-pointer items-start justify-between gap-4 [&::-webkit-details-marker]:hidden ${FOCUS}`}
                    >
                      <span
                        className={`${SEASONS} text-[17px] leading-snug text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8B7355] md:text-[18px]`}
                      >
                        {faq.q}
                      </span>
                      <span
                        aria-hidden="true"
                        className="mt-0.5 text-lg font-light leading-none text-[#8B7355] transition-transform duration-300 group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <p className="tnr mt-4 max-w-2xl text-[14px] leading-[1.85] text-[#5A5A5A]">
                      {faq.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IX — RELATED PAGES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Related</Eyebrow>
              <h2 className={H2}>Related pages</h2>
            </div>

            <div className="mt-16">
              {RELATED_ROUTES.map((r, i) => (
                <IndexRow
                  key={r.href}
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

        {/* ═══════════════════════════════════════════════════════════
            CLOSING — slogan, desk routes, compliance.
        ═══════════════════════════════════════════════════════════ */}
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
