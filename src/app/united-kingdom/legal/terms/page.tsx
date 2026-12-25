import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/legal/terms';
const PAGE_NAME = 'Website Terms of Use';

export const metadata: Metadata = {
  title: 'Website Terms of Use | Murivest United Kingdom',
  description: 'Website terms of use for the Murivest United Kingdom site: use of content, reliance, intellectual property, and the governing law of England and Wales.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/legal/terms' },
  openGraph: {
    title: 'Website Terms of Use | Murivest United Kingdom',
    description: 'Website terms of use for the Murivest United Kingdom site: use of content, reliance, intellectual property, and the governing law of England and Wales.',
    url: 'https://murivest.com/united-kingdom/legal/terms',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Website Terms of Use | Murivest United Kingdom',
    description: 'Website terms of use for the Murivest United Kingdom site: use of content, reliance, intellectual property, and the governing law of England and Wales.',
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
      { '@type': 'ListItem', position: 3, name: 'Legal', item: `${SITE_URL}/united-kingdom/legal` },
      { '@type': 'ListItem', position: 4, name: 'Website terms of use', item: `${SITE_URL}${PAGE_PATH}` },
    ] },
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

/* ─── MAIN PAGE ───────────────────────────────────────────────── */

export default function TermsPage() {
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
                href="/united-kingdom/legal"
                className="transition-colors duration-300 hover:text-[#C9A87C]"
              >
                Legal
              </Link>
              <span aria-hidden="true" className="h-px w-5 bg-white/25" />
              <span className="text-white/80">Website terms of use</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>Legal — Website terms of use</Eyebrow>
              <h1 className={H1}>Website Terms of Use</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                These terms govern the use of the United Kingdom pages of this site.
                They state what the site’s content is — information published in good
                faith and not a substitute for professional advice — and what it is not,
                how it may be used, and the law that governs the site itself. They sit
                alongside the{' '}
                <Link
                  href="/united-kingdom/legal/privacy-policy"
                  className="text-[#C9A87C] underline decoration-[#C9A87C]/40 underline-offset-4 transition-colors hover:text-[#F8F7F4]"
                >
                  privacy policy
                </Link>
                , the{' '}
                <Link
                  href="/united-kingdom/legal/cookie-policy"
                  className="text-[#C9A87C] underline decoration-[#C9A87C]/40 underline-offset-4 transition-colors hover:text-[#F8F7F4]"
                >
                  cookie policy
                </Link>{' '}
                and the{' '}
                <Link
                  href="/united-kingdom/legal/regulatory-disclosures"
                  className="text-[#C9A87C] underline decoration-[#C9A87C]/40 underline-offset-4 transition-colors hover:text-[#F8F7F4]"
                >
                  regulatory disclosures
                </Link>
                , which carry the subjects named there.
              </p>
              <div className="hero-reveal-delayed mt-10">
                <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                  Contact the desk
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            THE TERMS — clauses in original order
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Legal</Eyebrow>
              <h2 className={H2}>The terms</h2>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]">
                Use
              </p>
              <h3 className={`${SEASONS} mt-3 text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Use of site content
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  The site is published for information. It describes the services of
                  Murivest Group Ltd in the United Kingdom, sets out how engagement
                  works and carries listings and reference material drawn from the
                  firm’s records. Visitors are welcome to read it, to rely on its
                  descriptions of what the firm does, and to use it as the starting
                  point for an enquiry — the routes for which are set out on the{' '}
                  <Link href="/united-kingdom/contact" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    contact
                  </Link>{' '}
                  page.
                </p>
                <p>
                  Content is provided as it stands, as at the time of publication.
                  Listings change as instructions are added, sold or withdrawn; research
                  carries its own sourcing and dating; and no page of the site promises
                  that the information on it is current at the moment of reading. Where
                  currency matters — a live requirement, a transaction in prospect — the
                  desk confirms position directly rather than through the page.
                </p>
                <p>
                  Use of the site is use of it as a whole. What is not permitted is use
                  that misrepresents: presenting extracts as the firm’s complete
                  position, framing the site’s content as advice given to a specific
                  person, or using the site’s material to imply an engagement or
                  endorsement that does not exist. Those limits follow from what the
                  site is, and they are stated here rather than left to inference.
                </p>
              </div>
              <KVTable
                className="mt-10 max-w-3xl"
                rows={[
                  { k: 'What the site is', v: 'A publication describing the firm’s services, listings and reference material' },
                  { k: 'What it is not', v: 'A substitute for professional advice, or a personal recommendation to any reader' },
                  { k: 'Currency', v: 'As at publication; live position confirmed by the desk where it matters' },
                  { k: 'Figures', v: 'Shown as supplied, with assumptions and dates, and never a formal valuation' },
                ]}
              />
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]">
                Reliance
              </p>
              <h3 className={`${SEASONS} mt-3 text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                No reliance — figures as supplied
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Figures on this site are shown as supplied. Where a listing carries a
                  rent, a price or a yield, it carries the figure recorded in the firm’s
                  records at the time of publication, together with whatever assumptions
                  accompany it; where a research page carries a statistic, it carries
                  the citation and date of the source it came from. None of these
                  figures is a formal valuation, and none may be relied upon as one.
                </p>
                <p>
                  The distinction matters and is stated throughout the site: a view of
                  price or yield is a view, formed on stated assumptions, and a formal
                  valuation is a different instrument altogether — expressly stated as
                  such, with its basis, purpose and limitations. Where an engagement
                  requires a formal valuation, one is obtained and delivered in that
                  form; until then, the figures on this site should be read as
                  indicative and treated with the caution that word implies.
                </p>
                <p>
                  The same caution applies to estimates of cost, income or outcome
                  wherever they appear on the site. They are estimates, qualified as
                  such, and they can be wrong in either direction; nothing on the site
                  is a promise of an outcome.
                </p>
              </div>
            </div>

            <div className="mt-16 border-l-2 border-[#8B7355] pl-8">
              <blockquote className={`${SEASONS} max-w-2xl text-2xl italic leading-[1.45] text-[#2C2C2C]`}>
                Information, published in good faith — and not a substitute for
                professional advice.
              </blockquote>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]">
                Advice
              </p>
              <h3 className={`${SEASONS} mt-3 text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                No regulated advice — engagements by mandate
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Murivest Group Ltd does not provide regulated financial advice.
                  Nothing on this site — editorial, figures, guides or structured data —
                  is investment, legal, tax or regulatory advice, and nothing on it
                  should be treated as a personal recommendation to any reader. Where a
                  decision requires such advice, it is obtained from the appropriate
                  regulated or professional adviser, whose role is different from and
                  complementary to the firm’s own.
                </p>
                <p>
                  What the firm provides is commercial real estate services: brokerage,
                  property and asset management, and investment property services,
                  delivered by mandate — a named instruction for a named client, subject
                  to KYC and AML verification. The firm does not pool capital, does not
                  operate collective investment schemes and does not offer unlicensed
                  financial products. These boundaries are not qualifications added
                  late; they are the structure of the practice, and the{' '}
                  <Link href="/united-kingdom/legal/regulatory-disclosures" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    regulatory disclosures
                  </Link>{' '}
                  page sets them out in full.
                </p>
                <p>
                  The consequence for this site is that its content is general by
                  nature. It cannot take account of a reader’s circumstances, and it
                  does not attempt to; the circumstances of a reader enter the work only
                  through an engagement, where they are heard directly and acted on
                  specifically.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]">
                Property
              </p>
              <h3 className={`${SEASONS} mt-3 text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Intellectual property
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  The site and its content — text, structure, data, typography and
                  design — are the property of Murivest Group Ltd or are used by it
                  under licence, and the rights in them are reserved. Readers may quote
                  from the site fairly, reference it and link to it; that is what a
                  published site is for. Reproducing substantial parts of it in another
                  publication, mirroring it, or presenting its content as one’s own is
                  not a fair use of a published site and is not permitted.
                </p>
                <p>
                  Attribution where content is quoted is simple courtesy and practical
                  necessity: figures especially travel badly without their assumptions
                  and their dates, and a quotation that strips them does not represent
                  the site’s position. Where a question about permitted use arises, it
                  is answered by asking the desk rather than by assuming.
                </p>
                <p>
                  Names, marks and the firm’s slogan identify the firm’s services, and
                  their use in a way that suggests affiliation, endorsement or agency —
                  where none exists — is not permitted. This page states the position in
                  general terms; it is not itself a trade mark filing, and it does not
                  attempt to catalogue every right the firm holds.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]">
                Elsewhere
              </p>
              <h3 className={`${SEASONS} mt-3 text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                External sites and availability
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  The site links to its own pages and, sparingly, to external ones —
                  official government resources, and the firm’s Investor Suite portal
                  at investors.murivest.com, which is a separate site reached through
                  the{' '}
                  <Link href="/united-kingdom/investor" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    access page
                  </Link>
                  . An external site is governed by its own terms, and linking to it is
                  a pointer rather than an endorsement of everything it contains; a
                  visitor who follows a link leaves the scope of these terms when they
                  arrive.
                </p>
                <p>
                  The site is provided as it is available. It is maintained, and
                  maintained with care, but no page can promise uninterrupted
                  availability, absolute security of transmission or freedom from the
                  ordinary faults of software. Where continuity matters to a piece of
                  work — as it does in an engagement — the work is conducted through the
                  desk directly rather than through the site, and the site is the
                  reference, not the channel.
                </p>
                <p>
                  Where an error on the site is identified, it is corrected rather than
                  annotated into permanence; where a correction changes the substance of
                  a figure or a statement, the page carries the correction plainly.
                  Reports of errors are received through the{' '}
                  <Link href="/united-kingdom/contact" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    contact
                  </Link>{' '}
                  desk and are treated as useful, because most of them are.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]">
                Law
              </p>
              <h3 className={`${SEASONS} mt-3 text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Governing law and jurisdiction
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  These terms, and the site as a legal matter, are governed by the law
                  of England and Wales, and the courts of England and Wales have
                  jurisdiction over disputes arising from the site. That is the correct
                  statement for the site itself, which is a publication; it is not a
                  statement about the property law that governs any particular asset,
                  which is a different question entirely.
                </p>
                <p>
                  The distinction matters across this site’s subject matter. England,
                  Wales, Scotland and Northern Ireland each maintain their own property
                  law, land registration framework, tenure system and transaction tax
                  regime; leasehold law in England and Wales differs materially from the
                  Scottish tenure system, and Northern Ireland operates its own
                  registration framework. No page of this site applies the rules of one
                  nation to the whole of the United Kingdom, and a transaction’s
                  governing law is a matter for the transaction, advised on
                  professionally, not for these terms.
                </p>
                <p>
                  Questions about these terms are received through the{' '}
                  <Link href="/united-kingdom/contact" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    contact
                  </Link>{' '}
                  desk, and complaints are handled under the route described on the{' '}
                  <Link href="/united-kingdom/legal/regulatory-disclosures" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    regulatory disclosures
                  </Link>{' '}
                  page.
                </p>
                <p className="font-semibold text-[#2C2C2C]">[Pending external counsel review]</p>
              </div>
              <KVTable
                className="mt-10 max-w-3xl"
                rows={[
                  { k: 'Site terms', v: 'Governed by the law of England and Wales' },
                  { k: 'Property law', v: 'Determined by the nation the asset sits in — England, Wales, Scotland or Northern Ireland' },
                  { k: 'Transaction tax', v: 'Differs across the four nations; confirmed per asset during transaction work' },
                  { k: 'Registration', v: 'Each nation operates its own land registration framework' },
                ]}
              />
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
