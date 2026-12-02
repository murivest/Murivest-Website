import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/buy/development-land';
const PAGE_NAME = 'Development land for sale in the United Kingdom';

export const metadata: Metadata = {
  title: 'Development Land for Sale in the UK | Murivest',
  description: 'Development land for sale in the United Kingdom examined carefully: planning regimes, permission status, title and access, infrastructure and the risks that shape land value.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/buy/development-land' },
  openGraph: {
    title: 'Development Land for Sale in the UK | Murivest',
    description: 'Development land for sale in the United Kingdom examined carefully: planning regimes, permission status, title and access, infrastructure and the risks that shape land value.',
    url: 'https://murivest.com/united-kingdom/buy/development-land',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Development Land for Sale in the UK | Murivest',
    description: 'Development land for sale in the United Kingdom examined carefully: planning regimes, permission status, title and access, infrastructure and the risks that shape land value.',
  },
};

const FAQS = [
  {
    q: 'Does a land listing mean planning consent exists?',
    a: 'No. Planning consent exists only where it is verified and stated on the record for the specific asset. Land is offered in many conditions — with consent in place, with an application pending, or as bare land subject to the planning regime of its jurisdiction — and the status published on each record is the status to rely on. Anything further must be confirmed with the local planning authority.',
  },
  {
    q: 'Why does jurisdiction matter so much for land?',
    a: 'Planning law, land registration and transaction tax all differ across the United Kingdom. England, Wales, Scotland and Northern Ireland each operate their own planning framework and their own transaction tax — Stamp Duty Land Tax in England and Northern Ireland, Land and Buildings Transaction Tax in Scotland and Land Transaction Tax in Wales. An assessment made under one nation&rsquo;s rules does not transfer to another.',
  },
  {
    q: 'How is development land priced?',
    a: 'Land value responds to what can be built, how certain that outcome is and when it can be realised. Consent certainty, remaining planning obligations, site preparation costs and the time the process takes all sit between the price paid today and the value realised later. Where a view on price is expressed, it is an observation to support enquiry and not a valuation; formal advice will be explicitly stated with its basis, purpose and limitations.',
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
  { title: 'Property listings', desc: 'Published availability across all categories from the managed dataset.', href: '/united-kingdom/listings' },
  { title: 'Commercial listings', desc: 'Commercial availability, including development and investment stock.', href: '/united-kingdom/listings/commercial-property' },
];

const RELATED_ROUTES = [
  { title: 'Development land sector', desc: 'The asset class, its characteristics and its market drivers.', href: '/united-kingdom/sectors/development-land' },
  { title: 'Commercial property listings', desc: 'Current commercial availability from the managed dataset.', href: '/united-kingdom/listings/commercial-property' },
  { title: 'Locations', desc: 'City and district analysis to ground a land assessment locally.', href: '/united-kingdom/locations' },
  { title: 'Acquisition services', desc: 'How Murivest conducts acquisition mandates from criteria to exchange.', href: '/united-kingdom/services/acquisition-advisory' },
  { title: 'Contact', desc: 'Raise a land requirement with the United Kingdom desk.', href: '/united-kingdom/contact' },
];

/* ─── MAIN PAGE ───────────────────────────────────────────────── */

export default function DevelopmentLandPage() {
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
              <span className="text-white/80">Development land</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>Acquisition — Land and Development</Eyebrow>
              <h1 className={H1}>Development land for sale in the United Kingdom</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Development land for sale in the United Kingdom is bought on the strength of what
                can be built, how certain that outcome is and what stands between purchase and
                completion. This page sets out the planning context, the verification standard for
                permission status, and the title, access and infrastructure questions every land
                buyer must answer.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            MANIFESTO — planning and land use
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Understanding the subject</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>Planning and land use</h2>
            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Development land in the United Kingdom is defined less by what stands on it than by
                  what the planning regime allows upon it. Land in the same district, with the same
                  ground conditions, can carry materially different values depending on the uses
                  permitted, the density accepted and the obligations attached — because value
                  follows the permission, not the soil.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  The planning system differs across the four nations of the United Kingdom. England,
                  Wales, Scotland and Northern Ireland each operate their own planning framework,
                  their own land registration arrangements and their own transaction taxes — Stamp
                  Duty Land Tax in England and Northern Ireland, Land and Buildings Transaction Tax
                  in Scotland and Land Transaction Tax in Wales. Every land assessment must therefore
                  be conducted under the law of the jurisdiction where the site stands, and
                  conclusions drawn in one nation should not be projected onto another.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  Within any jurisdiction, the practical starting points are the development plan for
                  the area, the site’s existing allocation and use class position, the history of
                  planning decisions nearby, and the constraints — environmental, infrastructural,
                  heritage — that shape what an application can realistically achieve. Murivest
                  Group Ltd examines land against these documents rather than against optimism.
                </p>
                <div className="mt-10 flex flex-wrap gap-4">
                  <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                    Discuss a land requirement
                  </Link>
                  <Link href="/united-kingdom/sectors/development-land" className={BTN_GHOST_DARK}>
                    Development land sector
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {[
                    {
                      title: 'Value follows the permission',
                      desc: 'Value follows the permission, not the soil.',
                    },
                    {
                      title: 'Consent status, verified only',
                      desc: 'Consent status appears on a land record only where it has been verified and documented.',
                    },
                    {
                      title: 'Jurisdiction governs',
                      desc: 'An assessment made under one nation’s rules does not transfer to another.',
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
            I — PLANNING PERMISSION AND HOW STATUS IS PUBLISHED
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Verification</Eyebrow>
              <h2 className={H2}>Planning permission and how status is published</h2>
              <p className={`${BODY} mt-6`}>
                Planning permission is the most consequential fact about any development site, and it
                is the fact most often misunderstood. Permission exists where a lawful grant has been
                made by the relevant authority for defined works on defined land, subject to
                conditions, time limits and any obligations that accompany it. Anything short of that
                — an allocation in a plan, a pre-application discussion, a refused or lapsed consent,
                an option contingent on obtaining consent — is not permission.
              </p>
              <p className={`${BODY} mt-6`}>
                The publication standard on this site is therefore strict: consent status appears on
                a land record only where it has been verified and documented. Where a record
                describes land without consent, with an application pending, or with consent subject
                to conditions, it says so plainly. No page on this site claims planning consent that
                has not been verified for the specific asset, and buyers should confirm status
                directly with the local planning authority as part of their own diligence.
              </p>
              <p className={`${BODY} mt-6`}>
                Buyers acquiring with consent in place should read the grant itself: the conditions,
                the time limit for implementation, any s106 or equivalent obligations, and the scope
                of what was approved. Buying the permission means buying all of it — including the
                obligations that accompany it.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            II — DEVELOPMENT POTENTIAL
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Potential</Eyebrow>
              <h2 className={H2}>Development potential</h2>
              <p className={`${BODY} mt-6`}>
                Development potential is the product of four questions: what the planning regime
                would accept, what the market will absorb, what the site can physically accommodate
                and what the numbers support. Potential assessed on one question alone is
                speculation. The planning question is answered by the development plan and local
                decision history; the market question by occupational demand in the intended use —
                examined through the relevant sector pages; the physical question by the site itself.
              </p>
              <p className={`${BODY} mt-6`}>
                The physical question deserves care because it is where optimism most often meets
                ground reality. Site area and configuration, topography, ground conditions and
                contamination, flood risk, existing structures and rights of way all shape what can
                be built economically. Professional surveys exist for each of these, and on land
                purchases they are a cost of the decision rather than an optional extra.
              </p>
              <p className={`${BODY} mt-6`}>
                The financial question ties the rest together: the cost of acquisition, of any
                consent process, of remediation and infrastructure, against the value of the
                completed scheme and the time the whole process takes. A disciplined buyer models the
                timeline as well as the costs, because on land, time is one of the largest expenses.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            III — TITLE, ACCESS AND INFRASTRUCTURE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Legal and physical</Eyebrow>
              <h2 className={H2}>Title, access and infrastructure</h2>
              <p className={`${BODY} mt-6`}>
                Title is where land transactions are won or lost quietly. The questions are
                unglamorous and decisive: who owns the land, is the vendor able to convey what is
                being sold, what rights and covenants burden it, what rights does it enjoy over
                neighbouring land, and are the boundaries what the marketing particulars imply.
                Registration practice differs across the United Kingdom’s jurisdictions, and a
                solicitor’s title review is a prerequisite, not a formality.
              </p>
              <p className={`${BODY} mt-6`}>
                Access is a legal question before it is a practical one: whether the site enjoys a
                right of way adequate for construction and for the completed use, over land that will
                remain available for that purpose. Sites without adequate access are worth a fraction
                of their apparent potential, however compelling everything else may be.
              </p>
              <p className={`${BODY} mt-6`}>
                Infrastructure completes the triad. Utilities capacity, drainage, highway capacity and
                the cost of connecting to each sit between the site and the scheme it could host;
                where infrastructure must be delivered through agreements with authorities or
                neighbours, the time and cost of that delivery belong in the model. The proximity and
                quality of transport connections also shape the end value, and are examined on the
                relevant location pages.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IV — DEVELOPMENT RISK
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Risks and considerations</Eyebrow>
              <h2 className={H2}>Development risk</h2>
              <p className={`${BODY} mt-6`}>
                Land is the most exposed form of property purchase, because the buyer underwrites
                outcomes that do not yet exist. The risks are identifiable, however, and a
                disciplined process prices each of them rather than hoping past them.
              </p>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">Planning risk.</strong> Consent may
                be refused, granted more narrowly than sought, conditioned expensively, or delayed.
                The mitigation is evidence-based assessment of the development plan and local decision
                history before commitment, and contract structures that reflect the uncertainty.
              </p>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">Ground and environmental risk.</strong>{' '}
                Contamination, unstable ground, flood exposure and archaeology can transform site
                costs. The mitigation is professional surveys commissioned before exchange wherever
                the transaction structure allows.
              </p>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">Title and access risk.</strong>{' '}
                Defective title, inadequate access or unknown rights can reduce a site’s utility
                permanently. The mitigation is full legal review under the jurisdiction’s own
                registration framework.
              </p>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">Infrastructure and obligation risk.</strong>{' '}
                Utilities, highways and planning obligations carry costs and timelines of their own.
                The mitigation is costing them explicitly and scheduling them honestly.
              </p>
              <p>
                <strong className="font-semibold text-[#2C2C2C]">Market and time risk.</strong> The
                demand for the completed scheme is a future fact, assessed today. The mitigation is
                conservative absorption assumptions and an exit view formed at purchase.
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
              On land, the permission is the asset. Everything else is groundwork.
            </p>
            <p className="mt-6 text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]">
              Murivest Group Ltd — land acquisition principle
            </p>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            V — AVAILABLE PROPERTIES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Availability</Eyebrow>
              <h2 className={H2}>Available properties</h2>
              <p className={`${BODY} mt-6`}>
                Land and development opportunities are published through the listings pages where the
                owner’s mandate permits, with consent status shown only where verified. Opportunities
                of a confidential character — where publicity would prejudice the site or the owner’s
                position — are introduced to qualified buyers through the desk rather than published.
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
            VI — FAQ (details/summary)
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
            VII — RELATED PAGES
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
