import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/rent';
const PAGE_NAME = 'Rent property in the United Kingdom';

export const metadata: Metadata = {
  title: 'Rent Property in the United Kingdom | Murivest',
  description: 'Rent commercial or residential property in the United Kingdom through Murivest Group Ltd. Leasing paths, letting processes, enquiries and available stock.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/rent' },
  openGraph: {
    title: 'Rent Property in the United Kingdom | Murivest',
    description: 'Rent commercial or residential property in the United Kingdom through Murivest Group Ltd. Leasing paths, letting processes, enquiries and available stock.',
    url: 'https://murivest.com/united-kingdom/rent',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rent Property in the United Kingdom | Murivest',
    description: 'Rent commercial or residential property in the United Kingdom through Murivest Group Ltd. Leasing paths, letting processes, enquiries and available stock.',
  },
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', name: 'Murivest Group Ltd', url: SITE_URL, slogan: 'Principal Intelligence in Institutional Real Estate' },
    { '@type': 'WebPage', name: PAGE_NAME, url: `${SITE_URL}${PAGE_PATH}` },
    { '@type': 'CollectionPage', name: PAGE_NAME, url: `${SITE_URL}${PAGE_PATH}` },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'United Kingdom', item: `${SITE_URL}/united-kingdom` },
      { '@type': 'ListItem', position: 3, name: 'Rent', item: `${SITE_URL}${PAGE_PATH}` },
    ] },
    { '@type': 'FAQPage', mainEntity: [
      { '@type': 'Question', name: 'What is the difference between commercial leasing and residential letting?', acceptedAnswer: { '@type': 'Answer', text: 'Commercial leasing is the occupation of premises — offices, retail units, industrial space, warehouses — by a business under a lease, with rent reviews, service charges and repair obligations. Residential letting is the occupation of a home by a private tenant under a tenancy agreement, with deposits, references and notice periods. Murivest Group Ltd keeps the two paths separate throughout, because the documentation, obligations and processes differ in kind.' } },
      { '@type': 'Question', name: 'How do I see what is currently available to let?', acceptedAnswer: { '@type': 'Answer', text: 'Current availability is published on the listings page, filtered to properties to let. Availability is maintained as a managed dataset and changes as instructions are added, let or withdrawn. Where a requirement is specific, an enquiry through the contact page is often the faster route, because the response is built around the stated requirement rather than around browsing.' } },
      { '@type': 'Question', name: 'What happens after I make an enquiry?', acceptedAnswer: { '@type': 'Answer', text: 'An enquiry is acknowledged, qualified against the requirement and answered with matching availability or with an honest description of the gap. Where an enquiry develops into a formal engagement, Murivest Group Ltd completes KYC and AML verification first. Engagements are mandate-only, and the checks are administrative rather than onerous.' } },
      { '@type': 'Question', name: 'Which parts of the United Kingdom does Murivest serve?', acceptedAnswer: { '@type': 'Answer', text: 'Murivest Group Ltd provides commercial real estate services across the United Kingdom, alongside its work in East Africa, the United Arab Emirates and international markets. Property law differs across England, Wales, Scotland and Northern Ireland, so jurisdiction-specific points are confirmed during transaction work rather than assumed on the page. The Locations pages set out the places published in detail.' } },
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

const LETTING_ROUTES = [
  { title: 'Commercial property', desc: 'Lease structures, rents, incentives, reviews and service charges for commercial occupiers.', href: '/united-kingdom/rent/commercial-property' },
  { title: 'Offices', desc: 'Grade A and Grade B space, serviced suites, fit-out stages and office lease terms.', href: '/united-kingdom/rent/offices' },
  { title: 'Retail', desc: 'High-street units, shopping centres, retail parks and standalone trading premises.', href: '/united-kingdom/rent/retail' },
  { title: 'Industrial', desc: 'Manufacturing facilities, trade units and industrial estates, led by specification.', href: '/united-kingdom/rent/industrial' },
  { title: 'Warehouses', desc: 'Logistics and distribution buildings, storage, loading and yard geometry.', href: '/united-kingdom/rent/warehouses' },
  { title: 'Apartments', desc: 'Residential apartment letting, from studios to three-bedroom homes.', href: '/united-kingdom/rent/apartments' },
  { title: 'Residential property', desc: 'Houses, flats and developments let to private tenants.', href: '/united-kingdom/rent/residential-property' },
];

const FAQ_ITEMS: { question: string; answer: React.ReactNode }[] = [
  {
    question: 'What is the difference between commercial leasing and residential letting?',
    answer:
      'Commercial leasing is the occupation of premises — offices, retail units, industrial space, warehouses — by a business under a lease, with rent reviews, service charges and repair obligations. Residential letting is the occupation of a home by a private tenant under a tenancy agreement, with deposits, references and notice periods. Murivest Group Ltd keeps the two paths separate throughout, because the documentation, obligations and processes differ in kind.',
  },
  {
    question: 'How do I see what is currently available to let?',
    answer: (
      <>
        Current availability is published on the{' '}
        <Link href="/united-kingdom/listings/to-let" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
          listings page
        </Link>
        , filtered to properties to let. Availability is maintained as a managed dataset and changes as instructions are added, let or withdrawn. Where a requirement is specific, an enquiry through the contact page is often the faster route, because the response is built around the stated requirement rather than around browsing.
      </>
    ),
  },
  {
    question: 'What happens after I make an enquiry?',
    answer:
      'An enquiry is acknowledged, qualified against the requirement and answered with matching availability or with an honest description of the gap. Where an enquiry develops into a formal engagement, Murivest Group Ltd completes KYC and AML verification first. Engagements are mandate-only, and the checks are administrative rather than onerous.',
  },
  {
    question: 'Which parts of the United Kingdom does Murivest serve?',
    answer: (
      <>
        Murivest Group Ltd provides commercial real estate services across the United Kingdom, alongside its work in East Africa, the United Arab Emirates and international markets. Property law differs across England, Wales, Scotland and Northern Ireland, so jurisdiction-specific points are confirmed during transaction work rather than assumed on the page. The{' '}
        <Link href="/united-kingdom/locations" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
          Locations pages
        </Link>{' '}
        set out the places published in detail.
      </>
    ),
  },
];

/* ─── MAIN PAGE ───────────────────────────────────────────────── */

export default function RentHubPage() {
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
              <span className="text-white/80">Rent</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Rent</Eyebrow>
              <h1 className={H1}>Rent property in the United Kingdom</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Renting property in the United Kingdom through Murivest Group Ltd covers two distinct paths: commercial leasing for corporate occupiers and residential letting for private tenants. The two paths share an enquiry process and a managed listings dataset, yet they differ in tenure, documentation and the obligations that follow.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                  Enquire about renting
                </Link>
                <Link href="/united-kingdom/listings/to-let" className={BTN_GHOST_DARK}>
                  View properties to let
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            I — TWO PATHS (manifesto)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Two paths</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>
              Commercial occupiers and <em className="italic text-[#C9A87C]">residential tenants</em>
            </h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  This page explains both, and routes each reader to the pages that match the requirement in view.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Commercial leasing serves corporate occupiers — businesses taking offices, retail units, industrial premises or warehouses under lease. The decisions are measured in years, the documentation is contractual, and the obligations travel with the occupation: rent reviews, service charges, repair and, at the end of the term, dilapidations. Murivest Group Ltd represents occupiers and landlords across this process, by mandate, from requirement to commitment.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Residential letting serves private tenants renting apartments, flats and houses. The documentation is a tenancy agreement rather than a commercial lease, the financial mechanics are those of deposits and rent payable in advance, and the considerations are personal — location, management quality and the terms on which a home can be occupied and, later, vacated. The two paths are kept separate throughout this section of the site, because the documentation, obligations and processes differ in kind.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  Both paths begin with a requirement stated plainly. The occupier wants premises that let the business operate efficiently and present itself credibly to its own market; the tenant wants a home in good order, managed by people who respond. Either way the outcome is the same in kind — the right space, on terms that can be lived with — and reaching it is a process of matching a stated requirement to verified availability. That process is what the rent section of this site supports.
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {[
                    {
                      title: 'Commercial leasing',
                      desc: 'Corporate occupiers under lease — the decisions are measured in years and the obligations travel with the occupation: rent reviews, service charges, repair and, at the end of the term, dilapidations.',
                    },
                    {
                      title: 'Residential letting',
                      desc: 'Private tenants under a tenancy agreement rather than a commercial lease — deposits, rent payable in advance, references and notice periods.',
                    },
                    {
                      title: 'One enquiry process',
                      desc: 'Both paths share the enquiry process and the managed listings dataset, and are kept separate throughout this section of the site because the documentation, obligations and processes differ in kind.',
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
            II — PROPERTY SEARCH
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Availability</Eyebrow>
              <h2 className={H2}>Property search</h2>
              <p className={`${BODY} mt-6`}>
                Availability is presented from a managed dataset rather than assembled for display. Properties to let are published as instructed, with particulars that reflect the position as verified at publication, and they change as instructions are added, let or withdrawn. Particulars state what is offered and on what basis, so that a listing can be read without a follow-up question.
              </p>
              <p className={`${BODY} mt-6`}>
                The current schedule of commercial and residential properties to let is published on the{' '}
                <Link href="/united-kingdom/listings/to-let" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                  listings page
                </Link>
                . A search can begin there, by browsing what is available, or with an enquiry that states the requirement and lets the team respond with what matches it. For occupiers and households whose requirement is specific, the enquiry route is usually the faster one, because the response is built around the requirement rather than around browsing.
              </p>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Available properties
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Availability changes as instructions are added, let or withdrawn, so the listings page is the live record rather than a catalogue. Where nothing current fits a requirement, the requirement itself becomes the search: registered with the team and worked against the market as instructed. That is how specific searches are meant to run.
                </p>
              </div>
              <div className="mt-10 max-w-2xl border-l-2 border-[#8B7355] bg-[#F8F7F4] p-8 lg:p-10">
                <p className="tnr text-[13px] leading-[1.9] text-[#5A5A5A]">
                  <Link href="/united-kingdom/listings/to-let" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    View properties to let
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            III — OCCUPIER REQUIREMENTS
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Requirements</Eyebrow>
              <h2 className={H2}>Occupier requirements</h2>
              <p className={`${BODY} mt-6`}>
                A workable requirement is stated before the search begins. It sets out the use to which the space will be put, the area required, the locations that would serve it, the specification the operation needs and the timing that governs the decision. None of these points needs to be precise at the outset, but all of them need to be present, because each one narrows the field in a different way.
              </p>
              <p className={`${BODY} mt-6`}>
                Space strategy and specification interact. A business planning to grow reads space against a different test from one consolidating into fewer, better-configured premises. An operation dependent on plant or technology reads specification — power, floor loading, clear height — before it reads rent. An office-based team reads connectivity, amenity and the quality of the working environment. Timing carries its own weight: commitments on existing premises, project dates and the lead time a fit-out or a relocation will need all set the calendar.
              </p>
              <p className={`${BODY} mt-6`}>
                Murivest Group Ltd captures requirements in this structure and works them against the managed dataset and against the market as instructed. The output is a shortlist that can be defended — buildings that answer the brief — rather than a long list that has to be filtered. Where a requirement has hardened into a single answer, it is tested before it is worked, because the assumptions inside a requirement are often where the better options sit.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            IV — LEASING CONSIDERATIONS
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Considerations</Eyebrow>
              <h2 className={H2}>Leasing considerations</h2>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Commercial leasing
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  For commercial occupiers, the considerations are structural. The length of the term sets how long the commitment runs; the rent review pattern sets how the rent moves within it; incentives — rent-free periods and fit-out contributions — shape the effective cost of the early years; and the service charge attaches the running costs of the building to the occupation. The repairing obligation determines what is returned at the end, and break rights, where a lease contains them, are the occupier’s principal flexibility. Each of these points is explained in detail on the commercial property page of this section.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Residential letting
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  For residential tenants, the considerations are more immediate. The tenancy agreement sets how long the occupation runs and on what notice it can be ended. The deposit is money held against the condition of the property, and its handling matters as much as its amount. References establish that the rent is affordable and the tenancy sustainable, and the difference between a professionally managed building and one managed directly shows itself in how repairs are handled — worth establishing before commitment, not after.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            STATEMENT — slogan
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-20 lg:py-28`}>
            <div className="mx-auto max-w-4xl text-center">
              <p className={`${SEASONS} text-3xl italic leading-[1.25] text-[#F8F7F4] md:text-4xl`}>
                Principal Intelligence in Institutional Real Estate.
              </p>
              <div className="mx-auto mt-8 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            V — LOCATION DISCOVERY
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Locations</Eyebrow>
              <h2 className={H2}>Location discovery</h2>
              <p className={`${BODY} mt-6`}>
                Location is the variable both paths share, although it weighs differently on each. A commercial occupier reads location through access — workforce, customers, suppliers and the transport infrastructure that connects them. A residential tenant reads it through daily life: the journey to work, the amenities within reach, the character of the streets around the building. The same city can answer both questions in different districts, which is why the two searches are kept separate even where the postcode is close.
              </p>
              <p className={`${BODY} mt-6`}>
                The{' '}
                <Link href="/united-kingdom/locations" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                  Locations section
                </Link>{' '}
                of the site carries the places Murivest Group Ltd publishes. City and area pages set out what a place offers an occupier or a tenant in plain terms — connectivity, districts and the shape of local availability — and link onward to the relevant rent and listings pages. Reading the location before the individual property saves time on both paths.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            VI — ENQUIRY PROCEDURES
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Enquiries</Eyebrow>
              <h2 className={H2}>Enquiry procedures</h2>
              <p className={`${BODY} mt-6`}>
                Enquiries are received through the{' '}
                <Link href="/united-kingdom/contact" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                  contact page
                </Link>{' '}
                and, for specific properties, directly from listings. Each enquiry is acknowledged, qualified against the stated requirement and answered with the availability that matches it — or, where nothing matches, with an honest description of the gap. Enquiries that carry a clear requirement move faster than general questions, because the requirement is what the response is built around.
              </p>
              <p className={`${BODY} mt-6`}>
                New relationships are verified before they become engagements. Murivest Group Ltd operates mandate-only engagements, subject to KYC and AML verification; identity and source-of-funds checks are part of establishing a relationship, as they are across institutional real estate. The checks are administrative rather than onerous, and they exist to protect both parties to a transaction.
              </p>
              <p className={`${BODY} mt-6`}>
                The practical points that speed an enquiry are the same on both paths: the use in view, the area or size required, the preferred locations, the timing and, for residential tenants, the move-in window. Stating them up front turns an exchange of questions into a shortlist. What cannot be stated is worth saying so, because a partial answer still narrows the field.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            VII — RISKS AND CONSIDERATIONS
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Risks</Eyebrow>
              <h2 className={H2}>Risks and considerations</h2>
              <p className={`${BODY} mt-6`}>
                For commercial occupiers, three exposures deserve attention before any commitment. Service charge exposure sits in the running costs of the building, which are borne by occupiers and can move year to year; the lease sets how they are apportioned and how they are reviewed. Lease rigidity is the price of a long term: without break rights, a lease commits the business to premises for its full duration, whatever happens to the operation. Dilapidations — the cost of returning the premises at the end of the term — are a genuine liability, and the repairing obligation that creates them is understood best when the lease is negotiated, not when it ends.
              </p>
              <p className={`${BODY} mt-6`}>
                For residential tenants, the risks are different in kind. Deposit handling matters: how a deposit is held, what it is protected against and how it is returned are set by the tenancy and by the rules that govern deposits in the property’s jurisdiction. Tenancy terms — notice periods, rent payable in advance, the conditions for ending the occupation early — deserve reading in full. And the quality of property management, often invisible at viewing, becomes the tenant’s daily experience once the agreement is signed.
              </p>
              <p className={`${BODY} mt-6`}>
                None of these risks is exotic; they are the standard exposures of occupation. The discipline is to surface them before commitment, weigh them into the decision and record the answers in the documentation. Pages deeper in this section carry the detail for each path.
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
            IX — RENT SECTION PAGES (numbered hairline index)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Rent section</Eyebrow>
              <h2 className={H2}>Rent section pages</h2>
            </div>

            <div className="mt-16">
              {LETTING_ROUTES.map((r, i) => (
                <IndexRow
                  key={r.title}
                  n={i + 1}
                  title={r.title}
                  desc={r.desc}
                  href={r.href}
                  last={i === LETTING_ROUTES.length - 1}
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
