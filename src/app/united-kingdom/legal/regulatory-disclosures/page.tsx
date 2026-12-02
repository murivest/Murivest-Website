import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/legal/regulatory-disclosures';
const PAGE_NAME = 'Regulatory Disclosures';

export const metadata: Metadata = {
  title: 'Regulatory Disclosures | Murivest United Kingdom',
  description: 'Regulatory disclosures for Murivest Group Ltd: what the firm does and does not do, mandate-only engagement, estimates versus valuations and the governing framework.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/legal/regulatory-disclosures' },
  openGraph: {
    title: 'Regulatory Disclosures | Murivest United Kingdom',
    description: 'Regulatory disclosures for Murivest Group Ltd: what the firm does and does not do, mandate-only engagement, estimates versus valuations and the governing framework.',
    url: 'https://murivest.com/united-kingdom/legal/regulatory-disclosures',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Regulatory Disclosures | Murivest United Kingdom',
    description: 'Regulatory disclosures for Murivest Group Ltd: what the firm does and does not do, mandate-only engagement, estimates versus valuations and the governing framework.',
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
      { '@type': 'ListItem', position: 4, name: 'Regulatory disclosures', item: `${SITE_URL}${PAGE_PATH}` },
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

export default function RegulatoryDisclosuresPage() {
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
              <span className="text-white/80">Regulatory disclosures</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>Legal — Regulatory disclosures</Eyebrow>
              <h1 className={H1}>Regulatory Disclosures</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Every page on this site carries two statements in its footer, and they
                are there because they bound everything else the site says. This page
                restates them, explains what Murivest Group Ltd does and what it does
                not do, and describes how estimates differ from formal valuations, how
                property law varies across the United Kingdom and how complaints are
                received. It is written to be read before engagement, not instead of
                advice.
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
            THE DISCLOSURES — clauses in original order
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Legal</Eyebrow>
              <h2 className={H2}>The disclosures</h2>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]">
                Statements
              </p>
              <h3 className={`${SEASONS} mt-3 text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                The disclosures as published
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Two statements appear in the footer of every page on this site. They
                  are reproduced here verbatim, in one place, so that they can be read
                  as the frame around everything else:
                </p>
              </div>
              <div className="mt-8 max-w-3xl space-y-5 border-l-2 border-[#8B7355] bg-white p-8">
                <p className="tnr text-[14px] leading-[1.9] text-[#5A5A5A]">
                  <strong className="text-[#2C2C2C]">Murivest Group Ltd</strong> provides
                  commercial real estate services — brokerage, property and asset
                  management, and investment property services — across East Africa, the
                  United Kingdom, the United Arab Emirates and international markets.
                  Murivest does not pool capital, operate collective investment schemes,
                  or offer unlicensed financial products. All engagements are by mandate
                  only and subject to KYC/AML verification.
                </p>
                <p className="tnr text-[14px] leading-[1.9] text-[#5A5A5A]">
                  Views on price and yield are not formal valuations and must not be
                  relied upon as such. Formal advice will be explicitly stated with its
                  basis, purpose and limitations.
                </p>
              </div>
              <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
                <p>
                  Everything on this page expands those two statements; nothing on it
                  modifies them. Where a page of the site discusses a service, a market
                  or a figure, the discussion operates inside the boundaries these
                  statements draw.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]">
                Practice
              </p>
              <h3 className={`${SEASONS} mt-3 text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                What Murivest does
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Murivest Group Ltd provides commercial real estate services. In
                  practice that means three things, named in the disclosure itself.
                  Brokerage: acting for buyers and sellers of property in acquisition
                  and disposal, on mandate, across the markets the firm covers. Property
                  and asset management: looking after buildings and portfolios on an
                  owner’s instruction — the operational, financial and compliance work
                  that ownership requires. And investment property services: the
                  analysis, sourcing and transaction work behind income-producing real
                  estate, for the investors and occupiers described across this site.
                </p>
                <p>
                  The work is delivered through the service tracks set out on the{' '}
                  <Link href="/united-kingdom/services" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    services
                  </Link>{' '}
                  pages, and each track is described there with its own boundaries. What
                  unites them is the form of engagement: the firm acts for a named
                  client on a named instruction, and the interest it serves is the
                  client’s own.
                </p>
                <p>
                  The firm’s work spans several markets — East Africa, the United
                  Kingdom, the United Arab Emirates and other international markets — and
                  the same disciplines govern it in each: mandate-only engagement,
                  verification before work, and confidentiality throughout.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]">
                Boundaries
              </p>
              <h3 className={`${SEASONS} mt-3 text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                What Murivest does not do
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  The boundaries are as much a part of the practice as the services, and
                  they are stated with equal directness. Murivest does not pool capital:
                  client funds are never combined with those of other clients, and no
                  mandate places one client’s position alongside another’s. Murivest
                  does not operate collective investment schemes: there is no fund, no
                  syndicate and no shared vehicle into which participants subscribe.
                  Murivest does not offer unlicensed financial products. And Murivest
                  does not provide regulated financial advice — the services are
                  commercial real estate services, and where a decision requires
                  regulated or professional advice of any kind, that advice is obtained
                  from the appropriate adviser.
                </p>
                <p>
                  These boundaries explain features of the site that might otherwise
                  look like gaps. There is no fund to join and no product page to read,
                  because no fund or product exists. There is no performance history to
                  publish, because the firm sells none. There is no onboarding that
                  begins with money, because engagements begin with instructions and
                  verification, not with subscriptions.
                </p>
              </div>
              <KVTable
                className="mt-10 max-w-3xl"
                rows={[
                  { k: 'Pooled capital', v: 'Not pooled — clients never share a pot or a vehicle' },
                  { k: 'Collective investment schemes', v: 'Not operated — no fund, syndicate or shared vehicle' },
                  { k: 'Unlicensed financial products', v: 'Not offered — the services are commercial real estate services' },
                  { k: 'Regulated financial advice', v: 'Not provided — obtained from the appropriate adviser where required' },
                ]}
              />
            </div>

            <div className="mt-16 border-l-2 border-[#8B7355] pl-8">
              <blockquote className={`${SEASONS} max-w-2xl text-2xl italic leading-[1.45] text-[#2C2C2C]`}>
                By mandate only, verified before work, and nothing pooled in between.
              </blockquote>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]">
                Engagement
              </p>
              <h3 className={`${SEASONS} mt-3 text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Mandate-only engagement and verification
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Every engagement is by mandate — a written instruction from a named
                  client, defining the requirement, the scope and the terms. The mandate
                  is what the desk works to, and it is agreed before work begins; a
                  conversation is not a mandate, and a submission through a form is not
                  an acceptance of one. The routes into engagement —{' '}
                  <Link href="/united-kingdom/register-interest" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    register interest
                  </Link>
                  , the{' '}
                  <Link href="/united-kingdom/acquisition-mandate" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    acquisition mandate
                  </Link>
                  , a{' '}
                  <Link href="/united-kingdom/book-consultation" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    consultation
                  </Link>{' '}
                  — all end at the same document, in writing.
                </p>
                <p>
                  Before any engagement begins, KYC and AML verification is completed:
                  identity, authority to act and source of funds, examined to the
                  standards applied across institutional real estate. Verification
                  precedes disclosure as well as work — confidential material is
                  exchanged only with verified counterparties, which is what allows
                  owners to authorise discrete introductions and clients to speak
                  plainly about requirements. The checks are completed once, discreetly,
                  and they are not waived for scale, speed or seniority.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]">
                Figures
              </p>
              <h3 className={`${SEASONS} mt-3 text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Estimates and formal valuations
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Much of what this site discusses is numerical, and the disclosure
                  draws the necessary line: views on price and yield are not formal
                  valuations. A view is an opinion formed on stated assumptions —
                  comparables, income, condition, market context — and it is honest
                  about being an opinion; a formal valuation is a different instrument,
                  prepared and expressly stated as such, with its basis, purpose and
                  limitations set out in the document itself.
                </p>
                <p>
                  The site applies the same discipline internally. Gross figures are
                  shown separately from net; a target rent is never presented as a
                  contracted rent; estimates carry their assumptions with them; and
                  nothing about a future income, yield or outcome is promised. Where a
                  formal valuation is needed for an engagement — for lending, reporting
                  or the transaction itself — it is obtained through the appropriate
                  channel and delivered in that form.
                </p>
                <p>
                  Readers should carry the same line into their own reading: any figure
                  on this site is supplied for information, qualified as the page
                  qualifies it, and not to be relied upon as a valuation. The footer
                  states this on every page because it applies to every page.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]">
                Jurisdictions
              </p>
              <h3 className={`${SEASONS} mt-3 text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Property law across the four nations
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  The United Kingdom is one market in some respects and four in others.
                  England, Wales, Scotland and Northern Ireland each maintain their own
                  property law, their own land registration framework, their own tenure
                  system and their own regime of transaction tax. Leasehold law in
                  England and Wales differs materially from the Scottish tenure system;
                  Northern Ireland operates its own registration framework; and the
                  taxes payable on a transaction differ by nation as well. Which nation
                  an asset sits in therefore determines which rules apply to it — a fact
                  the site treats as structural rather than as a caveat.
                </p>
                <p>
                  No page of this site publishes rates, thresholds or charges for these
                  regimes, and none applies one nation’s rules to another’s. Where a
                  page touches transaction tax or tenure, it states the jurisdiction it
                  addresses and defers the specifics to the transaction: confirmed
                  during the work, with official government sources and the client’s
                  professional advisers carrying the detail. That is why the figures on
                  this site are fewer than a reader might expect, and why the figures
                  that do appear are qualified in the way they are.
                </p>
                <p>
                  The governing law of the site itself is a separate matter, described
                  on the{' '}
                  <Link href="/united-kingdom/legal/terms" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    website terms of use
                  </Link>{' '}
                  page, which also records that property matters vary across the four
                  nations in the way described here.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]">
                Complaints
              </p>
              <h3 className={`${SEASONS} mt-3 text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Complaints and the governing framework
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  A complaint about any aspect of the firm’s work or this site is
                  received as ordinary correspondence and handled as a serious one. It
                  is made through the{' '}
                  <Link href="/united-kingdom/contact" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    contact
                  </Link>{' '}
                  desk, it is acknowledged and answered substantively, and it is handled
                  by someone other than the person whose conduct is in question where
                  that is practicable. Data protection complaints may also be taken to
                  the supervisory authority responsible for the United Kingdom, as
                  described on the{' '}
                  <Link href="/united-kingdom/legal/privacy-policy" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    privacy policy
                  </Link>{' '}
                  page.
                </p>
                <p>
                  The firm operates within the legal and regulatory framework that
                  applies to a provider of commercial real estate services in the United
                  Kingdom, including its obligations under anti-money-laundering law and
                  data protection law, and it states its position within that framework
                  rather than beyond it. Where a reader’s question is whether a
                  particular service is regulated, or whether a particular interaction
                  requires a licence, the honest answer is given by the boundaries in
                  section III: the services are real estate services, the engagements
                  are by mandate, and the regulated advice the reader might need is
                  obtained from an appropriately regulated adviser.
                </p>
                <p className="font-semibold text-[#2C2C2C]">[Pending external counsel review]</p>
              </div>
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
