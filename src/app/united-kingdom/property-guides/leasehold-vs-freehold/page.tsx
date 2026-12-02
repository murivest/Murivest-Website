/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — UNITED KINGDOM · LEASEHOLD VS FREEHOLD (guide)

   Restyled to align 1:1 with the delivered United Kingdom hub page: dark page
   hero, quiet manifesto, hairline sections, KVTable tenure comparison,
   details/summary FAQ, concierge close. All original content and JSON-LD
   preserved verbatim.

   Fonts:   The Seasons (all headings) — self-hosted via @font-face.
            Times New Roman (all body copy) — system font.
            Jost 300/400 (eyebrows, labels, buttons, breadcrumb).
   Palette: hero #17251D · ivory #F8F7F4 · border #E5E2DC · ink #2C2C2C ·
            muted #5A5A5A · bronze #8B7355 · gold #C9A87C · deep green #0B3D2E.
─────────────────────────────────────────────────────────────────────────────── */

import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/property-guides/leasehold-vs-freehold';
const PAGE_NAME = 'Leasehold vs Freehold';

export const metadata: Metadata = {
  title: 'Leasehold vs Freehold | Murivest United Kingdom',
  description: 'Freehold and leasehold defined plainly, with the practical differences for control, obligations, value and finance, and the jurisdiction rules that apply.',
  alternates: { canonical: `${SITE_URL}${PAGE_PATH}` },
  openGraph: {
    title: 'Leasehold vs Freehold | Murivest United Kingdom',
    description: 'Freehold and leasehold defined plainly, with the practical differences for control, obligations, value and finance, and the jurisdiction rules that apply.',
    url: `${SITE_URL}${PAGE_PATH}`,
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Leasehold vs Freehold | Murivest United Kingdom',
    description: 'Freehold and leasehold defined plainly, with the practical differences for control, obligations, value and finance, and the jurisdiction rules that apply.',
  },
};

const FAQ_ITEMS = [
  {
    q: 'Is leasehold worse than freehold?',
    a: 'Neither is universally better, and the honest answer depends on the asset and the reader. A well-drafted lease with sound management can be uneventful to hold, and a freehold carries every obligation of the property outright, with nobody to share the works with. The question worth asking is not which form is better in the abstract but what the documents of a specific property actually provide.',
  },
  {
    q: 'Can a lease be extended?',
    a: 'In England and Wales, qualifying leaseholders have statutory routes to seek an extension of the term, and qualifying flat holders together may pursue collective enfranchisement — the purchase of the freehold by the flat holders. The conditions, the procedure and the cost depend on the lease and on the legislation, and they are matters for specialist professional advice. Scotland and Northern Ireland work differently, so the jurisdiction is confirmed before any of it is assumed.',
  },
  {
    q: 'Who pays the service charge?',
    a: 'Where a lease provides for one, the leaseholder pays charges for the communal services of the building, in the proportions the lease sets. The accounts, the reserve position and the consultation record are the documents to read before committing, because the charge is only as disciplined as the management behind it. Freehold property outside a managed estate bears no service charge, though the owner funds everything directly.',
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
      { '@type': 'ListItem', position: 3, name: 'Property guides', item: `${SITE_URL}/united-kingdom/property-guides` },
      { '@type': 'ListItem', position: 4, name: PAGE_NAME, item: `${SITE_URL}${PAGE_PATH}` },
    ] },
    { '@type': 'FAQPage', mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })) },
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

  .link-hover {
    transition: color 0.3s ease;
  }
  .link-hover:hover {
    color: var(--brass);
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

function CellCard({
  tag,
  title,
  desc,
  href,
}: {
  tag: string;
  title: string;
  desc: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className={`group block bg-white p-8 transition-colors duration-500 hover:bg-[#F8F7F4] lg:p-10 ${FOCUS}`}
    >
      <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]">
        {tag}
      </p>
      <h3
        className={`${SEASONS} mt-4 mb-4 text-[1.15rem] leading-[1.3] text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8B7355]`}
      >
        {title}
      </h3>
      <p className="tnr mb-6 text-[13px] leading-[1.8] text-[#5A5A5A]">{desc}</p>
      <span className="group/link inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.2em] text-[#8B7355]/80 transition-colors duration-300 hover:text-[#8B7355]">
        <span>Read More</span>
        <span className="h-[1px] w-4 bg-current transition-all duration-300 group-hover/link:w-8" />
      </span>
    </Link>
  );
}

/* ─── PAGE CONTENT ────────────────────────────────────────────── */

const COMPARISON: { k: string; v: string }[] = [
  {
    k: 'Ownership',
    v: 'Freehold: the title to the land and buildings is held outright. Leasehold: an interest for a term, granted out of a freehold or a superior interest.',
  },
  {
    k: 'Duration',
    v: 'Freehold: indefinite, continuing until the title is transferred. Leasehold: the term the lease grants, which shortens with time unless it is extended.',
  },
  {
    k: 'Obligations',
    v: 'Freehold: the owner bears the property’s obligations directly. Leasehold: obligations are allocated between leaseholder and landlord by the covenants of the lease.',
  },
  {
    k: 'Service charge',
    v: 'Freehold: none, save where the freehold itself sits within a managed estate. Leasehold: charges for communal services as the lease provides, with accounts to inspect and consultation where major works are proposed.',
  },
  {
    k: 'Typical use',
    v: 'Freehold: houses, commercial buildings and land held outright. Leasehold: flats and apartments, and commercial premises held for a term.',
  },
];

const RELATED: { tag: string; title: string; desc: string; href: string }[] = [
  {
    tag: 'Guide',
    title: 'The buying process',
    desc: 'The stages of a purchase, where the tenure documents are examined.',
    href: '/united-kingdom/property-guides/buying-process',
  },
  {
    tag: 'Guide',
    title: 'Hidden property costs',
    desc: 'The costs beyond the price, including the charges a lease creates.',
    href: '/united-kingdom/property-guides/hidden-property-costs',
  },
  {
    tag: 'Guide',
    title: 'Property ownership costs',
    desc: 'The recurring and event-driven costs of holding the property.',
    href: '/united-kingdom/property-guides/property-ownership-costs',
  },
  {
    tag: 'Guide',
    title: 'Stamp duty',
    desc: 'Transaction tax as a budget input, with a pointer to the official calculators.',
    href: '/united-kingdom/property-guides/stamp-duty',
  },
  {
    tag: 'Listings',
    title: 'Residential property listings',
    desc: 'Available houses, flats and apartments published as instructed.',
    href: '/united-kingdom/listings/residential-property',
  },
  {
    tag: 'Engagement',
    title: 'Contact the United Kingdom desk',
    desc: 'Tenure questions, requirements and enquiries received directly.',
    href: '/united-kingdom/contact',
  },
];

export default function LeaseholdVsFreeholdGuidePage() {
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
                href="/united-kingdom/property-guides"
                className="transition-colors duration-300 hover:text-[#C9A87C]"
              >
                Property guides
              </Link>
              <span aria-hidden="true" className="h-px w-5 bg-white/25" />
              <span className="text-white/80">Leasehold vs freehold</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Property guides</Eyebrow>
              <h1 className={H1}>Leasehold vs Freehold</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Freehold and leasehold are the two tenure forms through which most UK property is
                held: a freehold is ownership of the land and the buildings on it outright, whilst
                a leasehold is a right to occupy and use a property for the term a lease grants,
                on the conditions the lease sets. The difference decides who controls the asset,
                who bears its obligations, how it is valued and how it can be financed.
              </p>
            </div>
            <div className="hero-reveal-delayed mt-10 flex flex-wrap gap-4">
              <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                Contact the United Kingdom desk
              </Link>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            I — FREEHOLD, DEFINED (manifesto)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Freehold</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>
              Freehold, defined
            </h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  This page defines both forms plainly, states the jurisdiction each statement
                  addresses and describes leasehold in practice.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  A freehold is the title to a piece of land and the buildings on it, held
                  outright and without a fixed end. The freeholder owns the asset itself rather
                  than a right to use it for a term, and the position continues indefinitely
                  unless the title is sold or transferred. Houses held outright, commercial
                  buildings and the land beneath them are the ordinary examples, and a leasehold
                  interest is typically granted out of a freehold somewhere above it.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  The practical consequence is control paired with responsibility. The freeholder
                  decides how the property is used, improved and managed, within the law and any
                  covenants the title itself carries; the freeholder also bears the property’s
                  obligations directly — repair, insurance where appropriate, and every cost the
                  property generates. There is no landlord above and no lease to interpret, which
                  is why freehold is often the simpler tenure to understand and sometimes the
                  heavier one to hold. For a household, the aspiration it answers is permanence: a
                  home held outright, with the security and the obligations that ownership
                  implies.
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {[
                    {
                      title: 'Freehold',
                      desc: 'Ownership of the land and the buildings on it outright, without a fixed end.',
                    },
                    {
                      title: 'Leasehold',
                      desc: 'A right to occupy and use a property for the term the lease grants, defined entirely by its document.',
                    },
                    {
                      title: 'The document decides',
                      desc: 'Tenure questions are answered by the lease rather than by the label.',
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
            II — LEASEHOLD, DEFINED
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Leasehold</Eyebrow>
              <h2 className={H2}>Leasehold, defined</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  A leasehold is a right to occupy and use a property for the term the lease
                  grants, created out of a superior interest — ordinarily a freehold — and defined
                  entirely by its document. The lease states the term, the rent where one is
                  payable (a ground rent, in the England and Wales regime), the covenants that
                  bind both sides, and the arrangements for the services and maintenance the
                  building requires. Flats and apartments are the ordinary leasehold examples, and
                  some commercial premises are held for a term in the same way.
                </p>
                <p>
                  The lease is a document to be read, not a formality. Its covenants allocate the
                  obligations of the property between leaseholder and landlord — who repairs what,
                  who insures what, what consent is required for alterations, and what charges may
                  be made for the services provided. The service charge funds those services, and
                  the lease sets the disciplines around it: what can be charged, how it is
                  accounted for and how major works are consulted on before costs land. Two leases
                  over identical flats can allocate these things differently, which is why tenure
                  questions are answered by the document rather than by the label.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            III — WHAT THE DIFFERENCE MEANS IN PRACTICE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>In practice</Eyebrow>
              <h2 className={H2}>What the difference means in practice</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Control is the first difference. The freeholder decides; the leaseholder
                  occupies within the covenants and seeks consent where the lease requires it —
                  for alterations, for subletting, for the keeping of animals or the running of a
                  business, according to what the document provides. Where the management of a
                  building is exercised by a landlord or a managing agent, the leaseholder’s
                  influence is exercised through the lease and the consultation rights it carries,
                  rather than through ownership of the building itself.
                </p>
                <p>
                  Obligations are the second. The freeholder funds everything directly; the
                  leaseholder funds what the lease assigns — the interior ordinarily, a share of
                  the communal costs through the service charge, and the rent where one exists.
                  Value is the third: a leasehold interest is an interest for a term, and as the
                  unexpired term shortens the interest it represents shortens with it unless the
                  term is extended, whilst the freehold persists. Finance is the fourth: lenders
                  examine the terms that remain on a lease and the charges that attach to it
                  before they lend, because the security they take is the leasehold interest
                  itself. Murivest Group Ltd is not a mortgage adviser, and questions of lending
                  are taken to a regulated mortgage adviser; the desk’s role is to make sure the
                  tenure documents are available for that examination early.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IV — JURISDICTION
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Jurisdiction</Eyebrow>
              <h2 className={H2}>Which jurisdiction the statements address</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Unless a statement above says otherwise, it addresses the tenure regime of
                  England and Wales, and that framing matters. The leasehold law of England and
                  Wales differs materially from the Scottish tenure system: Scotland maintains its
                  own framework of property holding, in which the English leasehold model and the
                  statutory routes attached to it do not translate as they stand. Northern Ireland
                  operates its own registration framework and its own leasehold practice, separate
                  from both. No page on this site applies English tenure rules to the whole of the
                  United Kingdom.
                </p>
                <p>
                  The practical instruction is the same wherever the reader stands: establish the
                  jurisdiction the property sits in, read the documents of that jurisdiction, and
                  take advice from professionals who practise in it. A tenure question — what can
                  be charged, what can be altered, what rights exist on either side of the lease —
                  is answered by the law of the property’s own nation and by the lease written
                  under it, not by a general description on any page, including this one.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            V — LEASEHOLD IN PRACTICE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Leasehold in practice</Eyebrow>
              <h2 className={H2}>Leasehold in practice</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Lease length is the first practical variable: terms are granted for periods that
                  vary widely from lease to lease, and the unexpired term — what remains at the
                  time of the transaction — is what the buyer actually acquires. A long unexpired
                  term behaves more like an outright holding; a short one narrows what the
                  interest is worth and how it can be financed. The lease itself, and the title it
                  issues from, record the term and the position at any date.
                </p>
                <p>
                  Extensions and collective enfranchisement are the routes by which the term is
                  renewed or the freehold acquired. In England and Wales, qualifying leaseholders
                  have statutory routes to seek an extension of the term, and qualifying flat
                  holders together may pursue the purchase of the freehold through collective
                  enfranchisement. The conditions, the procedure and the cost are set by
                  legislation and by the lease; they are described here only qualitatively, and
                  they are questions for specialist professional advice rather than for a general
                  guide. Scotland and Northern Ireland provide their own arrangements, and the
                  jurisdiction is established first.
                </p>
                <p>
                  Service charges and consultation are the daily experience of leasehold. The
                  lease provides for the charges that fund communal services and maintenance; the
                  accounts and the reserve position record what has been spent and set aside; and
                  where major works are proposed, the regime provides for leaseholders to be
                  consulted before the charge is made. The quality of the management behind those
                  mechanics is, in practice, the difference between an uneventful leasehold and a
                  difficult one.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VI — RISKS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Risks</Eyebrow>
              <h2 className={H2}>Risks and considerations</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Declining lease terms are the structural risk of the tenure. An unexpired term
                  shortens with time, and a term left to run down narrows the interest, the
                  finance available against it and the pool of future buyers — the risk is quiet
                  because it accrues while nothing appears to be happening. The remedies exist,
                  but they carry conditions and costs of their own, and they are cheaper to
                  consider early than late.
                </p>
                <p>
                  Escalating charges are the second risk. Service charges can rise with the works
                  a building needs and the services it provides, and where major works arrive the
                  charge can be substantial; the disciplines the lease provides — consultation,
                  accounting, reasonable cost — are the protections, and they are only as
                  effective as the management operating them. Management quality is therefore the
                  third risk and, in practice, the most decisive: a competent and communicative
                  manager makes an ordinary lease uneventful, and a poor one makes the same lease
                  a dispute in instalments. The accounts, the reserve position and the
                  consultation record are read before the offer, not after completion.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VII — THE COMPARISON, ATTRIBUTE BY ATTRIBUTE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Comparison</Eyebrow>
              <h2 className={H2}>The comparison, attribute by attribute</h2>
              <div className={`${BODY} mt-6`}>
                <p>
                  The table below compares the two tenure forms attribute by attribute. It
                  describes the England and Wales regime unless stated, and it stays qualitative:
                  the documents of a specific property settle what applies to it.
                </p>
              </div>
            </div>

            <KVTable className="mt-14" rows={COMPARISON} />

            <div className="mt-16 max-w-3xl border-l-2 border-[#8B7355] bg-white p-8 lg:p-10">
              <p className={`${SEASONS} text-xl italic leading-[1.5] text-[#2C2C2C] md:text-2xl`}>
                Two leases over identical flats can allocate control and cost differently — the
                document decides.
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
                <h2 className={`${H2} mb-6`}>Questions about tenure</h2>
                <p className={BODY}>
                  Three of the questions the desk answers most often about tenure are answered
                  here. The{' '}
                  <Link href="/united-kingdom/faq" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    frequently asked questions
                  </Link>{' '}
                  page carries the wider set, and the contact desk receives the rest directly.
                </p>
              </div>

              <div className="lg:col-span-8">
                {FAQ_ITEMS.map((item) => (
                  <details key={item.q} className="group border-b border-[#E5E2DC] py-6 first:border-t">
                    <summary
                      className={`flex list-none cursor-pointer items-start justify-between gap-4 [&::-webkit-details-marker]:hidden ${FOCUS}`}
                    >
                      <span
                        className={`${SEASONS} text-[17px] leading-snug text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8B7355] md:text-[18px]`}
                      >
                        {item.q}
                      </span>
                      <span
                        aria-hidden="true"
                        className="mt-0.5 text-lg font-light leading-none text-[#8B7355] transition-transform duration-300 group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <p className="tnr mt-4 max-w-2xl text-[14px] leading-[1.85] text-[#5A5A5A]">
                      {item.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            RELATED PAGES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Related</Eyebrow>
              <h2 className={H2}>Related pages</h2>
            </div>
            <div className="mt-14 grid gap-px border border-[#E5E2DC] bg-[#E5E2DC] sm:grid-cols-2 lg:grid-cols-3">
              {RELATED.map((r) => (
                <CellCard key={r.href} tag={r.tag} title={r.title} desc={r.desc} href={r.href} />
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
