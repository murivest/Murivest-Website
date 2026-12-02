import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/investor';
const PAGE_NAME = 'Murivest Investor Suite';

export const metadata: Metadata = {
  title: 'Murivest Investor Suite | Murivest United Kingdom',
  description: 'The Murivest Investor Suite gives registered clients access to off-market engagements, auction opportunities, documents and investment briefs in the UK.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/investor' },
  openGraph: {
    title: 'Murivest Investor Suite | Murivest United Kingdom',
    description: 'The Murivest Investor Suite gives registered clients access to off-market engagements, auction opportunities, documents and investment briefs in the UK.',
    url: 'https://murivest.com/united-kingdom/investor',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Murivest Investor Suite | Murivest United Kingdom',
    description: 'The Murivest Investor Suite gives registered clients access to off-market engagements, auction opportunities, documents and investment briefs in the UK.',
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
      { '@type': 'ListItem', position: 3, name: PAGE_NAME, item: `${SITE_URL}${PAGE_PATH}` },
    ] },
    { '@type': 'FAQPage', mainEntity: [
      { '@type': 'Question', name: 'Who can access the Investor Suite?', acceptedAnswer: { '@type': 'Answer', text: 'Registered clients of Murivest Group Ltd who have completed KYC and AML verification. Access is arranged through the register-interest or acquisition-mandate routes, and verification precedes any access to off-market material.' } },
      { '@type': 'Question', name: 'Where does the portal sit?', acceptedAnswer: { '@type': 'Answer', text: 'The portal sits at investors.murivest.com, which is an external site separate from this page. Registered clients receive their access arrangements once verification is complete; this page itself carries no login or account functions.' } },
      { '@type': 'Question', name: 'Is the Investor Suite an investment product?', acceptedAnswer: { '@type': 'Answer', text: 'No. Murivest Group Ltd does not pool capital, does not operate collective investment schemes and does not offer unlicensed financial products. The Suite is an information and engagement environment for mandate clients, and any acquired asset is owned outright by the client.' } },
      { '@type': 'Question', name: 'Is the material in the Suite financial advice?', acceptedAnswer: { '@type': 'Answer', text: 'No. Briefs, documents and calculations are information for diligence, and estimates carry their assumptions with them. Formal advice will be explicitly stated with its basis, purpose and limitations, and nothing about future income or outcome is guaranteed.' } },
      { '@type': 'Question', name: 'Does registration commit me to an instruction?', acceptedAnswer: { '@type': 'Answer', text: 'No. Registration establishes the relationship and begins verification; a mandate follows only where a client chooses to instruct. The register-interest and acquisition-mandate routes exist so that the pace of engagement stays with the client.' } },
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

/* ─── NON-GOOGLE FONTS ────────────────────────────────────────── */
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

/* ─── HERO MOTION ─────────────────────────────────────────────── */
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

const DARK_LINK =
  'text-[#C9A87C] underline decoration-[#C9A87C]/50 underline-offset-4 transition-colors hover:text-[#F8F7F4]';
const LIGHT_LINK =
  'text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]';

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

/* ─── CONTENT DATA ────────────────────────────────────────────── */

const SUITE_BOUNDARIES = [
  {
    title: 'Not a marketplace',
    desc: 'It is not a public marketplace, not an investment product and not a fund platform; Murivest Group Ltd does not pool capital, does not operate collective investment schemes and does not offer unlicensed financial products.',
  },
  {
    title: 'Mandate clients',
    desc: 'The Suite serves mandate clients, and the material in it serves diligence.',
  },
];

const RELATED = [
  { title: 'Research', desc: 'Sourced and dated market context, used to test analysis rather than decorate it.', href: '/united-kingdom/research' },
  { title: 'Off-market', desc: 'Discreet introductions under owner authorisation, with the disclosure controls explained.', href: '/united-kingdom/invest/off-market' },
  { title: 'Opportunities', desc: 'How live and near-term engagements are presented to registered clients.', href: '/united-kingdom/invest/opportunities' },
  { title: 'Investment property listings', desc: 'The live record of investment properties published from the managed dataset.', href: '/united-kingdom/listings/investment-properties' },
  { title: 'Contact', desc: 'General enquiries to the United Kingdom desk, before or after verification.', href: '/united-kingdom/contact' },
  { title: 'Register interest', desc: 'The confidential first step for clients establishing a relationship with the desk.', href: '/united-kingdom/register-interest' },
];

/* ─── MAIN PAGE ───────────────────────────────────────────────── */

export default function InvestorSuitePage() {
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
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Investor</Eyebrow>
              <h1 className={H1}>Murivest Investor Suite</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                The Murivest Investor Suite is the working environment for registered clients of Murivest Group Ltd — where verified investors see the engagements, documents and briefs that the open site does not carry. Access follows KYC and AML verification, and the portal itself sits at investors.murivest.com as an external site. This page describes what the Suite contains, how access is arranged and what its material is, and is not.
              </p>
              <div className="mt-10">
                <Link href="/united-kingdom/register-interest" className={BTN_GHOST_DARK}>
                  Request Investor Suite access
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            I — WHAT THE INVESTOR SUITE PROVIDES (dark manifesto)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Overview</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>What the Investor Suite provides</h2>
            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  The Suite gathers the practice’s working material into one place for verified clients: off-market engagements under owner authorisation, auction opportunities, owner-mandated properties, the documents behind them, investment briefs, market intelligence, financial information and the calculations used in analysis. It is a working environment rather than a shop window. The material exists to be worked, compared and interrogated.
                </p>
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  It is equally clear what the Suite is not.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  The portal sits at{' '}
                  <a
                    href="https://investors.murivest.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={DARK_LINK}
                  >
                    investors.murivest.com
                  </a>{' '}
                  — an external site, opened in a new window, and clearly separate from this page. This page carries no login or account functions. Access arrangements are made through registration and verification, described at the end of this page.
                </p>
              </div>
              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {SUITE_BOUNDARIES.map((pr) => (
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
            II — OFF-MARKET PROPERTIES
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Off-market</Eyebrow>
              <h2 className={H2}>Off-market properties</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                Authorised off-market engagements appear in the Suite with their documentation as supplied, for clients whose verification qualifies them to receive them. The disclosure controls govern every entry: the owner’s authorisation is recorded before introduction, identities are named only with the owner’s agreement, and terms under negotiation remain private to the parties.
              </p>
              <p>
                The open site shows only the fact that such engagements exist, on the{' '}
                <Link href="/united-kingdom/listings/off-market" className={LIGHT_LINK}>
                  off-market listings
                </Link>{' '}
                page. The{' '}
                <Link href="/united-kingdom/invest/off-market" className={LIGHT_LINK}>
                  off-market
                </Link>{' '}
                page explains the controls in full. The Suite is where qualified clients work with what the controls permit.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            III — AUCTION OPPORTUNITIES
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Auctions</Eyebrow>
              <h2 className={H2}>Auction opportunities</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                Auction-category engagements appear with the details the record supplies — status, deadline, guide price and terms, where each exists. The rendering rule is deliberate: fields appear where the record supplies them and are absent where it does not, and nothing is inferred to complete a picture. An incomplete auction record is shown as incomplete.
              </p>
              <p>
                The auction route carries its own discipline. Deadlines are hard, terms differ between auctioneers, and procedure varies across the United Kingdom’s jurisdictions. Diligence precedes bidding, and the{' '}
                <Link href="/united-kingdom/listings/auctions" className={LIGHT_LINK}>
                  auctions listings
                </Link>{' '}
                page carries the public record.
              </p>
              <p>
                Preparation is what makes the route usable. A client who has read the terms, arranged the funding for the completion timetable and inspected before the day bids from strength; the Suite exists so that preparation can happen early, with the papers available well before the deadline. Where a client prefers the private-treaty route instead, the mandate channel serves it.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            IV — OWNER-MANDATED PROPERTIES
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Owner-mandated</Eyebrow>
              <h2 className={H2}>Owner-mandated properties</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                Properties instructed by their owners for sale appear alongside the off-market channel, distinguished by the nature of the instruction. Verification applies before access, and the particulars are presented as verified rather than as marketed.
              </p>
              <p>
                The presentation discipline matches the open market exactly. Income is documented, expenditure is stated separately, tenure is read before opinion is formed, and estimates carry their assumptions with them. A mandate channel changes who sees the material; it does not change the standard the material is held to.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            V — PROPERTY DOCUMENTS
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Documents</Eyebrow>
              <h2 className={H2}>Property documents</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                Documents are the primary evidence of any engagement, and the Suite carries them as supplied: titles, leases, tenancy agreements, statutory certificates and compliance records. They are presented in the form they actually exist, with gaps visible rather than smoothed.
              </p>
              <p>
                Documents are also jurisdictional. England, Wales, Scotland and Northern Ireland each maintain their own registration framework and lease or tenancy law, so a document is read in the terms of its own jurisdiction. Where interpretation requires a professional, one is appointed; the Suite supplies the papers, and the papers are read properly.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            VI — INVESTMENT BRIEFS
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Briefs</Eyebrow>
              <h2 className={H2}>Investment briefs</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                Investment briefs accompany engagements in the Suite: a concise account of the asset, the income as documented, the expenditure profile and the points requiring attention. Briefs are qualitative, and assumptions travel with them — a figure is labelled an estimate where it is one, and a target rent is never presented as a contracted rent.
              </p>
              <p>
                A brief is a starting point for diligence, not a conclusion. It is designed to raise the questions a diligent buyer would ask anyway, and to answer them from the record where the record can. It is not a recommendation, and it is not an assurance of outcome.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            VII — MARKET INTELLIGENCE AND FINANCIAL INFORMATION
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Intelligence and finance</Eyebrow>
              <h2 className={H2}>Market intelligence and financial information</h2>
            </div>
            <div className="mt-14 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Market intelligence
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Context material in the Suite is drawn from the practice’s research output and the{' '}
                  <Link href="/united-kingdom/research" className={LIGHT_LINK}>
                    research
                  </Link>{' '}
                  pages, sourced and dated as recorded. Views are stated as views, and context is used to test an analysis rather than to decorate it. Where a question needs data the record does not carry, the answer is that the data is not carried — the gap is stated, not filled.
                </p>
              </div>
            </div>
            <div className="mt-12 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Financial information
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Financial material follows the same discipline as the presentations: income shown as documented, gross and net figures kept separate, expenditure stated apart from income and every estimate labelled. Nothing in the Suite is guaranteed, and views on price and yield are not formal valuations. Where a formal valuation is required, it is commissioned explicitly, with its basis, purpose and limitations stated.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            VIII — INVESTMENT CALCULATIONS
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Calculations</Eyebrow>
              <h2 className={H2}>Investment calculations</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                The Suite provides calculation tools for illustrative working. Inputs are visible, assumptions are stated and outputs are labelled as estimates; transaction tax is entered as an input, with official government calculators referenced for the figure rather than coded rates applied behind the scenes.
              </p>
              <p>
                Calculations are illustrative only, and they are not forecasts. They exist so that a client can test an assumption’s consequence quickly, and they are always subordinate to the documents. Where a calculation and a lease disagree, the lease wins.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            IX — CLIENT COMMUNICATION
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Communication</Eyebrow>
              <h2 className={H2}>Client communication</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                The Suite is also where the conversation continues. Mandate correspondence, reporting as agreed and document exchange run through the client’s engagement, with the rhythm set by the client’s own governance rather than by a calendar.
              </p>
              <p>
                Clients not yet registered begin through the confidential routes:{' '}
                <Link href="/united-kingdom/register-interest" className={LIGHT_LINK}>
                  register interest
                </Link>{' '}
                to establish the relationship, or the{' '}
                <Link href="/united-kingdom/contact" className={LIGHT_LINK}>
                  contact
                </Link>{' '}
                desk for a general enquiry. Verification follows, and access follows verification.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            PULLQUOTE
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-32`}>
            <figure className="max-w-4xl">
              <blockquote
                className={`${SEASONS} text-2xl italic leading-[1.35] text-[#F8F7F4] md:text-3xl lg:text-[2.1rem]`}
              >
                &ldquo;Access follows verification, and verification comes first.&rdquo;
              </blockquote>
            </figure>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            X — ACCESS AND LIMITATIONS (gate)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Access</Eyebrow>
              <h2 className={H2}>Access and limitations</h2>
            </div>
            <div className={`${BODY} mt-8 max-w-3xl space-y-6`}>
              <p>
                Access is arranged, not applied for through this page. Registration begins with a conversation — through the{' '}
                <Link href="/united-kingdom/register-interest" className={LIGHT_LINK}>
                  register-interest
                </Link>{' '}
                route or the{' '}
                <Link href="/united-kingdom/acquisition-mandate" className={LIGHT_LINK}>
                  acquisition mandate
                </Link>{' '}
                — and KYC and AML verification precedes any access to Suite material. The portal at{' '}
                <a
                  href="https://investors.murivest.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={LIGHT_LINK}
                >
                  investors.murivest.com
                </a>{' '}
                is an external site, opened in a new window, and registered clients receive their access arrangements once verification is complete.
              </p>
              <p>
                The limitations are stated once and plainly. Suite material is information for diligence, not advice; formal advice will be explicitly stated with its basis, purpose and limitations. Availability changes as engagements are added, sold or withdrawn, and no income level, yield or outcome is guaranteed. The material serves the mandate; the mandate, and the decisions under it, remain the client’s own.
              </p>
            </div>
            <div className="mt-14 border border-[#E5E2DC] bg-white p-8 lg:p-10 mx-auto max-w-xl">
              <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]">
                The portal
              </p>
              <a
                href="https://investors.murivest.com"
                target="_blank"
                rel="noopener noreferrer"
                className={`${BTN_PRIMARY} mt-8 w-full`}
              >
                Investor Suite portal
              </a>
              <p className="tnr mt-6 text-[12px] leading-[1.8] text-[#5A5A5A]">
                The external client portal at investors.murivest.com — an external site,
                opened in a new window.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            XI — FAQ (details/summary)
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-4">
                <Eyebrow>Questions</Eyebrow>
                <h2 className={H2}>Frequently asked questions</h2>
              </div>
              <div className="lg:col-span-8">
                {[
                  {
                    question: 'Who can access the Investor Suite?',
                    answer: (
                      <>
                        Registered clients of Murivest Group Ltd who have completed KYC and AML verification. Access is arranged through the{' '}
                        <Link href="/united-kingdom/register-interest" className={LIGHT_LINK}>
                          register-interest
                        </Link>{' '}
                        or{' '}
                        <Link href="/united-kingdom/acquisition-mandate" className={LIGHT_LINK}>
                          acquisition-mandate
                        </Link>{' '}
                        routes, and verification precedes any access to off-market material.
                      </>
                    ),
                  },
                  {
                    question: 'Where does the portal sit?',
                    answer: (
                      <>
                        The portal sits at{' '}
                        <a
                          href="https://investors.murivest.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className={LIGHT_LINK}
                        >
                          investors.murivest.com
                        </a>
                        , which is an external site separate from this page. Registered clients receive their access arrangements once verification is complete; this page itself carries no login or account functions.
                      </>
                    ),
                  },
                  {
                    question: 'Is the Investor Suite an investment product?',
                    answer:
                      'No. Murivest Group Ltd does not pool capital, does not operate collective investment schemes and does not offer unlicensed financial products. The Suite is an information and engagement environment for mandate clients, and any acquired asset is owned outright by the client.',
                  },
                  {
                    question: 'Is the material in the Suite financial advice?',
                    answer:
                      'No. Briefs, documents and calculations are information for diligence, and estimates carry their assumptions with them. Formal advice will be explicitly stated with its basis, purpose and limitations, and nothing about future income or outcome is guaranteed.',
                  },
                  {
                    question: 'Does registration commit me to an instruction?',
                    answer:
                      'No. Registration establishes the relationship and begins verification; a mandate follows only where a client chooses to instruct. The register-interest and acquisition-mandate routes exist so that the pace of engagement stays with the client.',
                  },
                ].map((faq) => (
                  <details
                    key={faq.question}
                    className="group border-b border-[#E5E2DC] py-6 first:border-t"
                  >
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
            XII — RELATED PAGES
        ═══════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Related</Eyebrow>
              <h2 className={H2}>Related pages</h2>
            </div>
            <div className="mt-14">
              {RELATED.map((r, i) => (
                <IndexRow
                  key={r.href}
                  n={i + 1}
                  title={r.title}
                  desc={r.desc}
                  href={r.href}
                  last={i === RELATED.length - 1}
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
