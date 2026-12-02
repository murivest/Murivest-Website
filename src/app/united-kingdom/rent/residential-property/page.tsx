import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/rent/residential-property';
const PAGE_NAME = 'Residential property to rent in the United Kingdom';

export const metadata: Metadata = {
  title: 'Residential Property To Rent in the UK | Murivest',
  description: 'Residential property to rent in the United Kingdom: how tenant registration works, the property types available, and how residential letting differs from commercial leasing.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/rent/residential-property' },
  openGraph: {
    title: 'Residential Property To Rent in the UK | Murivest',
    description: 'Residential property to rent in the United Kingdom: how tenant registration works, the property types available, and how residential letting differs from commercial leasing.',
    url: 'https://murivest.com/united-kingdom/rent/residential-property',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Residential Property To Rent in the UK | Murivest',
    description: 'Residential property to rent in the United Kingdom: how tenant registration works, the property types available, and how residential letting differs from commercial leasing.',
  },
};

const FAQS = [
  {
    q: 'What does registering as a tenant involve?',
    a: 'Registration captures the household\u2019s requirements — location, configuration, timing and budget — and, where a specific property is pursued, references and identity checks appropriate to the jurisdiction of the property. The process exists to make the tenancy workable for both sides, and the requirements that apply differ across England, Wales, Scotland and Northern Ireland.',
  },
  {
    q: 'Is residential letting the same as commercial leasing?',
    a: 'No, and the two should not be confused. Residential letting creates a home under a residential tenancy regime, with rules on deposits, notice and habituation that are specific to housing. Commercial leasing creates business premises under a commercial lease, with rent reviews, repairing covenants and security-of-tenure arrangements of a different character. Each has its own documentation and its own law.',
  },
  {
    q: 'How do I know which tenancy rules apply to a property?',
    a: 'By the jurisdiction where the property stands. England, Wales, Scotland and Northern Ireland each operate their own residential tenancy regimes, and the differences are material rather than technical. The tenancy agreement itself identifies the regime that governs it, and a tenant unsure of their position should have the agreement reviewed before signing.',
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
      { '@type': 'ListItem', position: 3, name: 'Rent', item: `${SITE_URL}/united-kingdom/rent` },
      { '@type': 'ListItem', position: 4, name: PAGE_NAME, item: `${SITE_URL}${PAGE_PATH}` },
    ] },
    { '@type': 'FAQPage', mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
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

function KVTable({ rows, className = '' }: { rows: { k: string; v: string }[]; className?: string }) {
  return (
    <div className={`border-b border-[#E5E2DC] ${className}`}>
      {rows.map((r) => (
        <div
          key={r.k}
          className="grid grid-cols-1 gap-2 border-t border-[#E5E2DC] py-6 transition-colors duration-300 hover:bg-[#F8F7F4]/60 sm:grid-cols-12 sm:gap-8"
        >
          <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355] sm:col-span-3 lg:col-span-2">
            {r.k}
          </p>
          <p className="tnr text-[13.5px] leading-[1.8] text-[#5A5A5A] sm:col-span-9 lg:col-span-10">
            {r.v}
          </p>
        </div>
      ))}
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
  { title: 'Apartments to rent', desc: 'Configurations, furnishing and lease requirements for apartment lettings.', href: '/united-kingdom/rent/apartments' },
  { title: 'Commercial property to let', desc: 'The commercial leasing discipline, kept clearly separate from lettings.', href: '/united-kingdom/rent/commercial-property' },
  { title: 'Listings to let', desc: 'Current availability from the managed dataset.', href: '/united-kingdom/listings/to-let' },
  { title: 'Locations', desc: 'City and district analysis to choose a home location properly.', href: '/united-kingdom/locations' },
  { title: 'Build-to-rent sector', desc: 'Managed rental developments and what they offer tenants.', href: '/united-kingdom/sectors/build-to-rent' },
];

/* ─── MAIN PAGE ───────────────────────────────────────────────── */

export default function ResidentialToRentPage() {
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
              <span className="text-white/80">Residential property</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>Occupier — Residential Lettings</Eyebrow>
              <h1 className={H1}>Residential property to rent in the United Kingdom</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Residential property to rent in the United Kingdom is a home let under the residential tenancy regime of the jurisdiction where it stands. This page explains how tenant registration works at Murivest, which property types are available, and why residential letting is a different discipline from commercial leasing.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                  Register a tenant requirement
                </Link>
                <Link href="/united-kingdom/rent/apartments" className={BTN_GHOST_DARK}>
                  Apartments to rent
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            I — RESIDENTIAL TENANT REQUIREMENTS (manifesto)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Understanding the subject</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>
              Residential tenant <em className="italic text-[#C9A87C]">requirements</em>
            </h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  A residential search begins with the household, not the property: the location that the household&rsquo;s work, schooling and relationships make necessary, the configuration that fits the way it lives, and the budget it can sustain comfortably rather than marginally. Rent is the largest recurring cost in most households, and a tenancy chosen at the edge of the budget converts every other life event into a housing problem.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Registration with Murivest Group Ltd captures those requirements on a structured basis, so that suitable properties are surfaced as they become available rather than discovered by accident. Where a specific property is pursued, references and identity checks appropriate to the jurisdiction are completed before a tenancy is granted — a process that protects both the tenant and the landlord, and that differs in its details between England, Wales, Scotland and Northern Ireland.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  The aspiration behind a well-chosen tenancy is worth naming: stability. A home whose tenancy terms are understood, whose management responds, and whose costs hold steady is what makes the rest of life easier to organise. That outcome is built during the search, not after it.
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {[
                    {
                      title: 'The household first',
                      desc: 'Location, configuration and a budget sustained comfortably rather than marginally — the search begins with the household, not the property.',
                    },
                    {
                      title: 'Registration',
                      desc: 'Requirements are captured on a structured basis, so that suitable properties are surfaced as they become available rather than discovered by accident.',
                    },
                    {
                      title: 'Referenced before grant',
                      desc: 'References and identity checks appropriate to the jurisdiction are completed before a tenancy is granted — a process that protects both the tenant and the landlord.',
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
            II — AVAILABLE PROPERTY TYPES
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Availability</Eyebrow>
              <h2 className={H2}>Available property types</h2>
              <p className={`${BODY} mt-6`}>
                Residential availability through Murivest Group Ltd falls into three broad families. Apartments in purpose-built blocks — the mainstay of city-centre renting — offer managed common parts, concierge provision in the better buildings and consistency of specification; houses suit households needing space and private amenity; and units within managed developments, including build-to-rent schemes, bundle services into a single managed offer.
              </p>
              <p className={`${BODY} mt-6`}>
                The configuration families within those types — studio, one-bedroom, two-bedroom and larger — trade against each other in predictable ways: space, privacy and cost. The right choice depends on the household&rsquo;s actual pattern of living, which is why the registration brief asks about it rather than assuming it.
              </p>
              <p className={`${BODY} mt-6`}>
                Current availability is published on the listings pages from Murivest&rsquo;s managed dataset, with rents and configurations shown per record where supplied. This guidance page carries no inventory of its own, so nothing on it drifts out of date.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            III — RESIDENTIAL LETTING IS NOT COMMERCIAL LEASING
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>A clear distinction</Eyebrow>
              <h2 className={H2}>Residential letting is not commercial leasing</h2>
              <p className={`${BODY} mt-6`}>
                The two words sound interchangeable and are not. <strong>Residential letting</strong> creates a home. It is governed by the residential tenancy regime of the jurisdiction — rules on deposits and their protection, notice, possession grounds, property standards and how rents may be reviewed — designed around the fact that the premises are somebody&rsquo;s dwelling.
              </p>
              <p className={`${BODY} mt-6`}>
                <strong>Commercial leasing</strong> creates business premises. It is negotiated between businesses on terms such as lease length, rent review machinery, repairing obligations, service charge structures and security of tenure, with statutory frameworks of a different character. A tenant of commercial space is presumed to understand what they are signing; a residential tenant is protected on the assumption they may not.
              </p>
              <p className={`${BODY} mt-6`}>
                The practical consequence for a tenant is to know which document they are signing and which law governs it. It is also the consequence for landlords and agents: the obligations are not portable between the two regimes, and managing residential property with commercial habits — or the reverse — is where disputes begin. Murivest keeps the two disciplines separate throughout this site.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            IV — TENANT CONSIDERATIONS
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Practical matters</Eyebrow>
              <h2 className={H2}>Tenant considerations</h2>
              <p className={`${BODY} mt-6`}>
                Before signing, a tenant should understand the commitments the tenancy creates. The agreement sets the term and the notice arrangements that apply to it; deposits are handled under the protection rules of the jurisdiction; and the responsibilities for repairs and day-to-day maintenance are divided between landlord and tenant in the agreement, so it is worth reading that division before, not after.
              </p>
              <p className={`${BODY} mt-6`}>
                The condition and running cost of the property deserve equal attention. An energy-efficient home is materially cheaper to live in and more comfortable in winter; the building&rsquo;s energy rating is recorded on the certificate that accompanies the property, and asking about it is a reasonable question in every jurisdiction. Standards regulation continues to evolve in each nation, and better-performing homes sit on the right side of it.
              </p>
              <p className={`${BODY} mt-6`}>
                Finally, the management of the building matters as much as the unit itself. Who handles repairs, how quickly, and with what escalation route — these are answerable questions before commitment, and tenants registering with Murivest are encouraged to ask them.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            V — WHAT TO RESOLVE BEFORE SIGNING
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Risks and considerations</Eyebrow>
              <h2 className={H2}>What to resolve before signing</h2>
              <p className={`${BODY} mt-6`}>
                Residential tenancies carry a small set of recurring difficulties, each avoidable with attention at the right moment.
              </p>
            </div>

            <KVTable
              className="mt-14"
              rows={[
                { k: 'Deposit handling', v: 'Deposits are governed by protection rules that differ by jurisdiction. Confirm how and where the deposit will be held, and what deductions the agreement permits, before paying it.' },
                { k: 'Tenancy terms', v: 'The term, notice and rent review arrangements define flexibility for the whole duration. Read them as a household decision, not a formality.' },
                { k: 'Management quality', v: 'Unresponsive management turns small problems into large ones. Ask who manages the building and how repairs are handled before committing.' },
                { k: 'Running costs', v: 'Energy performance and service charges alter the true monthly cost of a home. Price the home in full, not by rent alone.' },
                { k: 'Jurisdictional confusion', v: 'Rules differ across the four nations of the United Kingdom. Confirm which regime governs the tenancy and take advice where any doubt exists.' },
              ]}
            />
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            STATEMENT — pullquote
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-20 lg:py-28`}>
            <div className="mx-auto max-w-4xl text-center">
              <p className={`${SEASONS} text-2xl italic leading-[1.4] text-[#F8F7F4] md:text-3xl`}>
                A tenancy chosen carefully is the quietest form of stability there is.
              </p>
              <p
                className={`${jost.className} mt-6 text-[10px] font-medium uppercase tracking-[0.3em] text-white/50`}
              >
                Murivest Group Ltd — residential lettings
              </p>
              <div className="mx-auto mt-8 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            VI — FAQ (details/summary)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-4">
                <Eyebrow>Questions</Eyebrow>
                <h2 className={`${H2} mb-6`}>Frequently asked questions</h2>
              </div>

              <div className="lg:col-span-8">
                {FAQS.map((f) => (
                  <details key={f.q} className="group border-b border-[#E5E2DC] py-6 first:border-t">
                    <summary
                      className={`flex list-none cursor-pointer items-start justify-between gap-4 [&::-webkit-details-marker]:hidden ${FOCUS}`}
                    >
                      <span
                        className={`${SEASONS} text-[17px] leading-snug text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8B7355] md:text-[18px]`}
                      >
                        {f.q}
                      </span>
                      <span
                        aria-hidden="true"
                        className="mt-0.5 text-lg font-light leading-none text-[#8B7355] transition-transform duration-300 group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <p className="tnr mt-4 max-w-2xl text-[14px] leading-[1.85] text-[#5A5A5A]">
                      {f.a}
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
