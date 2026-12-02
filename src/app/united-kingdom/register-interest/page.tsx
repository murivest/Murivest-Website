import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/register-interest';
const PAGE_NAME = 'Register Interest';

const FORM_ACTION = '/api/contact'; // Integration point: point this at the existing enquiry endpoint used elsewhere on the site

export const metadata: Metadata = {
  title: 'Register Interest | Murivest United Kingdom',
  description: 'Register interest with Murivest Group Ltd in the United Kingdom. A confidential first step before KYC and AML verification, mandate definition and any engagement.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/register-interest' },
  openGraph: {
    title: 'Register Interest | Murivest United Kingdom',
    description: 'Register interest with Murivest Group Ltd in the United Kingdom. A confidential first step before KYC and AML verification, mandate definition and any engagement.',
    url: 'https://murivest.com/united-kingdom/register-interest',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Register Interest | Murivest United Kingdom',
    description: 'Register interest with Murivest Group Ltd in the United Kingdom. A confidential first step before KYC and AML verification, mandate definition and any engagement.',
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
      { '@type': 'ListItem', position: 3, name: 'Register interest', item: `${SITE_URL}${PAGE_PATH}` },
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
const H2_DARK = `${SEASONS} text-3xl md:text-4xl lg:text-[2.75rem] text-[#F8F7F4] leading-[1.15] tracking-[0.005em]`;
const BODY = 'tnr text-[14px] leading-[1.9] text-[#5A5A5A]';
const FOCUS =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B7355] focus-visible:ring-offset-2';

const BTN_ON_DARK = `inline-flex items-center justify-center px-8 py-4 bg-[#F8F7F4] text-[#0B3D2E] text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#C9A87C] hover:text-[#17251D] transition-colors duration-500 ${FOCUS}`;
const BTN_GHOST_DARK = `inline-flex items-center justify-center px-8 py-4 border border-white/40 text-[#F8F7F4] text-[11px] tracking-[0.2em] uppercase font-medium hover:border-[#C9A87C] hover:text-[#C9A87C] transition-colors duration-500 ${FOCUS}`;
const BTN_PRIMARY = `inline-flex items-center justify-center px-8 py-4 bg-[#0B3D2E] text-[#F8F7F4] text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#8B7355] transition-colors duration-500 shrink-0 ${FOCUS}`;

const H1 = `${SEASONS} text-[2.1rem] leading-[1.12] tracking-[0.005em] text-[#F8F7F4] md:text-5xl lg:text-[3.4rem]`;

const FIELD_CLASS =
  'w-full border-b border-[#E5E2DC] bg-transparent px-1 py-3 text-[14px] text-[#2C2C2C] placeholder:text-[#5A5A5A]/50 focus:border-[#8B7355] focus:outline-none';
const LABEL_CLASS = `${jost.className} mb-2 block text-[10px] font-medium uppercase tracking-[0.25em] text-[#5A5A5A]`;
const INLINE_LINK =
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
const VERIFICATION_ROWS: { k: string; v: string }[] = [
  { k: 'Identity', v: 'Who the client is, verified through documentary evidence' },
  { k: 'Authority', v: 'Who may act and sign for the client — for a company or structure, the chain of authority as well as the individual' },
  { k: 'Source of funds', v: 'Where the capital behind a prospective transaction comes from, examined with the seriousness the question deserves' },
  { k: 'Completed once', v: 'Checks are completed once rather than repeated per engagement, and conducted discreetly' },
];

const MANIFESTO: { title: string; desc: string }[] = [
  {
    title: 'Not a requirement',
    desc: 'Registration does not state a requirement — that is a mandate document, written when the client is ready to instruct.',
  },
  {
    title: 'Not an obligation',
    desc: 'An interest recorded is not a transaction owed.',
  },
  {
    title: 'Verified before access',
    desc: 'Access to the Investor Suite follows verification rather than registration alone.',
  },
];

const NEXT_STAGES: { title: string; desc: string }[] = [
  {
    title: 'Verification',
    desc: 'KYC and AML checks completed once, discreetly, before any disclosure beyond the public site.',
  },
  {
    title: 'Mandate definition',
    desc: 'The requirement written down and agreed — sector, location, budget and income profile — before sourcing begins.',
  },
  {
    title: 'Search and reporting',
    desc: 'The mandate worked against its criteria, with reporting arranged to the client’s own rhythm.',
  },
];

const RELATED: { tag: string; title: string; desc: string; href: string }[] = [
  {
    tag: 'Mandate',
    title: 'Acquisition mandate',
    desc: 'How a written requirement becomes an instruction and the search begins.',
    href: '/united-kingdom/acquisition-mandate',
  },
  {
    tag: 'Information',
    title: 'Request information',
    desc: 'What material is available, who is eligible and how disclosure works.',
    href: '/united-kingdom/request-information',
  },
  {
    tag: 'Investor Suite',
    title: 'Investor Suite',
    desc: 'The working environment for registered and verified clients of the desk.',
    href: '/united-kingdom/investor',
  },
  {
    tag: 'Consultation',
    title: 'Book consultation',
    desc: 'A confidential consultation in person, by video call or by telephone.',
    href: '/united-kingdom/book-consultation',
  },
  {
    tag: 'Contact',
    title: 'Contact',
    desc: 'General enquiries to the United Kingdom desk, before or after verification.',
    href: '/united-kingdom/contact',
  },
  {
    tag: 'Legal',
    title: 'Regulatory disclosures',
    desc: 'What the firm does, what it does not do, and the boundaries of engagement.',
    href: '/united-kingdom/legal/regulatory-disclosures',
  },
  {
    tag: 'Questions',
    title: 'Frequently asked questions',
    desc: 'The questions the desk answers most often, grouped and answered directly.',
    href: '/united-kingdom/faq',
  },
];

export default function RegisterInterestPage() {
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
              <span className="text-white/80">Register interest</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Confidential routes</Eyebrow>
              <h1 className={H1}>Register Interest</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Registering interest is the confidential first step in a relationship
                with Murivest Group Ltd in the United Kingdom.
              </p>
            </div>
            <div className="hero-reveal-delayed mt-10 flex flex-wrap gap-4">
              <a href="#registration-form" className={BTN_ON_DARK}>
                Register interest
              </a>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            DARK MANIFESTO — interest stated, requirement withheld
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Before any engagement</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl italic`}>
              Registration states an interest; the mandate, when it comes, states a
              requirement.
            </h2>
            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  It records who the client is and what areas of the market are of
                  interest, opens a private channel with the United Kingdom desk, and
                  begins the verification that precedes any engagement — without
                  publishing a requirement, committing capital or creating any
                  obligation on either side.
                </p>
              </div>
              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {MANIFESTO.map((pr) => (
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
            I — WHAT REGISTRATION PROVIDES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Purpose</Eyebrow>
              <h2 className={H2}>What registration provides</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                Registration gives the desk three things: a name behind an interest, an indication of the areas that interest covers, and permission to begin a private conversation. In return it gives the client a single point of contact on the desk, an audience for questions that do not belong on a public site, and a route into the material that verification unlocks — off-market engagements, documents behind listings and investment briefs prepared against a mandate.
              </p>
              <p>
                What registration deliberately does not do is state a requirement. A requirement — sector, location, budget, income profile, timetable — is a mandate document, written when the client is ready to instruct. Registration comes before it, and some registrants never convert: an interest recorded is not a transaction owed. Those who already hold a formed requirement may prefer the <Link href="/united-kingdom/acquisition-mandate" className={INLINE_LINK}>acquisition mandate</Link> route instead, and the desk will say so if that is the better fit.
              </p>
              <p>
                Registered clients, once verified, also work through the <Link href="/united-kingdom/investor" className={INLINE_LINK}>Investor Suite</Link>, where live engagements and mandate material are presented. Access there follows verification rather than registration alone.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            II — THE KYC AND AML PROCESS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Verification</Eyebrow>
              <h2 className={H2}>The KYC and AML process</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                Verification follows the standards applied across institutional real estate, and it precedes any disclosure beyond the public site. The checks cover three things: identity — who the client is, verified through documentary evidence; authority — who may act and sign for the client, which for a company or structure means confirming the chain of authority as well as the individual; and source of funds — where the capital behind a prospective transaction comes from, examined with the seriousness the question deserves.
              </p>
              <p>
                The checks are completed once rather than repeated per engagement, and they are conducted discreetly: documents are requested directly, handled confidentially and used for the purpose they are supplied for. For private clients of substantial means, source of wealth is examined alongside source of funds. Nothing about the process is onerous for its own sake; each element exists because the stage after it — disclosure, introduction, mandate — depends on it.
              </p>
              <p>
                Verification is also what makes the rest of the practice safe to operate. Owners authorise discrete introductions only because the counterparties are known; the desk discusses requirements openly only because the counterparties are known. It is the gate, and it is not waived.
              </p>
            </div>
            <KVTable rows={VERIFICATION_ROWS} className="mt-14" />
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            III — CONFIDENTIALITY
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Confidentiality</Eyebrow>
              <h2 className={H2}>Confidentiality</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                A registration tells the desk something private: who is looking, and where. That fact belongs to the client. The fact of a registration, the areas recorded and the conversations that follow are held within the desk, are not shared with the market and are not published in any form. The client’s side of the discipline is the mirror of it: material the desk shares in confidence stays in confidence, which is what allows owners to authorise discrete introductions in the first place.
              </p>
              <p>
                The boundaries of the firm also belong in this section, stated rather than assumed. Murivest Group Ltd does not pool capital, does not operate collective investment schemes and does not offer unlicensed financial products; engagements are by mandate only, and any asset acquired is owned outright by the client’s own structure. The <Link href="/united-kingdom/legal/regulatory-disclosures" className={INLINE_LINK}>regulatory disclosures</Link> page states the position in full, and the handling of personal data supplied here is described in the <Link href="/united-kingdom/legal/privacy-policy" className={INLINE_LINK}>privacy policy</Link>.
              </p>
              <p>
                Confidentiality is also why the allocation band in the form below is asked for orientation rather than proof. Nothing on this page verifies a client’s position, and nothing needs to at this stage; verification, when it comes, covers the questions that matter and leaves the rest where they belong.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IV — THE REGISTRATION FORM
        ═════════════════════════════════════════════════════════ */}
        <section id="registration-form" className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-5">
                <Eyebrow>Registration</Eyebrow>
                <h2 className={H2}>The registration form</h2>
                <div className={`${BODY} mt-8 max-w-xl space-y-6`}>
                  <p>
                    The form below records an interest — no more, and no less. The identity fields let the desk reply to a person; the interest fields tell the desk where to focus the first conversation. The allocation band is indicative and used for orientation only; nothing about it is verified at this stage, and nothing about it commits the client to anything.
                  </p>
                </div>
              </div>
              <div className="lg:col-span-7">
                <div className="border border-[#E5E2DC] bg-white p-8 lg:p-10">
                  <p className={`${jost.className} text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]`}>
                    The registration
                  </p>
                  <form action={FORM_ACTION} method="POST" className="mt-8 space-y-7">
                    <div>
                      <label htmlFor="register-name" className={LABEL_CLASS}>
                        Full name
                      </label>
                      <input
                        type="text"
                        id="register-name"
                        name="name"
                        autoComplete="name"
                        className={FIELD_CLASS}
                      />
                    </div>
                    <div>
                      <label htmlFor="register-email" className={LABEL_CLASS}>
                        Email
                      </label>
                      <input
                        type="email"
                        id="register-email"
                        name="email"
                        autoComplete="email"
                        className={FIELD_CLASS}
                      />
                    </div>
                    <div>
                      <label htmlFor="register-phone" className={LABEL_CLASS}>
                        Phone
                      </label>
                      <input
                        type="tel"
                        id="register-phone"
                        name="phone"
                        autoComplete="tel"
                        className={FIELD_CLASS}
                      />
                    </div>
                    <div>
                      <label htmlFor="register-country" className={LABEL_CLASS}>
                        Country of residence
                      </label>
                      <input
                        type="text"
                        id="register-country"
                        name="country_of_residence"
                        autoComplete="country-name"
                        className={FIELD_CLASS}
                      />
                    </div>
                    <div>
                      <label htmlFor="register-interest-type" className={LABEL_CLASS}>
                        Buyer or seller interest
                      </label>
                      <select id="register-interest-type" name="interest_type" className={FIELD_CLASS}>
                        <option value="">Select an interest</option>
                        <option value="Buying">Buying</option>
                        <option value="Selling">Selling</option>
                        <option value="Buying and selling">Buying and selling</option>
                        <option value="Not yet determined">Not yet determined</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="register-areas" className={LABEL_CLASS}>
                        Areas of interest
                      </label>
                      <select id="register-areas" name="areas_of_interest" className={FIELD_CLASS}>
                        <option value="">Select an area</option>
                        <option value="Commercial income">Commercial income</option>
                        <option value="Residential investment">Residential investment</option>
                        <option value="Development">Development</option>
                        <option value="Off-market">Off-market</option>
                        <option value="A combination of areas">A combination of areas</option>
                        <option value="Not yet determined">Not yet determined</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="register-band" className={LABEL_CLASS}>
                        Estimated allocation band
                      </label>
                      <select id="register-band" name="allocation_band" className={FIELD_CLASS}>
                        <option value="">Select a band</option>
                        <option value="Under £1 million">Under £1 million</option>
                        <option value="£1–5 million">£1–5 million</option>
                        <option value="£5–20 million">£5–20 million</option>
                        <option value="Above £20 million">Above £20 million</option>
                        <option value="Prefer not to say">Prefer not to say</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="register-message" className={LABEL_CLASS}>
                        Message (optional)
                      </label>
                      <textarea
                        id="register-message"
                        name="message"
                        rows={8}
                        className={FIELD_CLASS}
                      ></textarea>
                    </div>
                    <button type="submit" className={`${BTN_PRIMARY} w-full`}>
                      Submit registration
                    </button>
                  </form>
                  <p className="tnr mt-6 text-[12px] leading-[1.8] text-[#5A5A5A]">
                    This form posts to the site’s enquiry endpoint and is read by the United Kingdom desk. Registration is not an offer and not an acceptance of one; it creates no obligation on either side. Murivest Group Ltd does not pool capital, and any engagement that follows registration is conducted by mandate only, subject to KYC and AML verification completed before work begins. Personal data submitted here is handled as described in the <Link href="/united-kingdom/legal/privacy-policy" className={INLINE_LINK}>privacy policy</Link>.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            V — NEXT STEPS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Next steps</Eyebrow>
              <h2 className={H2}>Next steps</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                A registration is read by the desk, and the first reply comes from the person who will carry the matter forward. The reply asks the questions needed to understand the interest properly and sets out what verification would involve for the client’s circumstances. Nothing in the first exchange publishes the client’s interest anywhere, and nothing in it commits either side.
              </p>
              <p>
                From there, the sequence is the client’s to pace: verification, then mandate definition where the interest matures into an instruction, then the search itself. Clients who prefer a wider conversation first may use the <Link href="/united-kingdom/contact" className={INLINE_LINK}>contact</Link> desk or book a confidential consultation through the <Link href="/united-kingdom/book-consultation" className={INLINE_LINK}>consultation</Link> page; both routes reach the same desk. Where a requirement is already formed, the <Link href="/united-kingdom/acquisition-mandate" className={INLINE_LINK}>acquisition mandate</Link> route takes it directly to instruction.
              </p>
              <p>
                Where registration matures into work, the stages from here are the ones described across this site:
              </p>
            </div>
            <div className="mt-14">
              {NEXT_STAGES.map((s, i) => (
                <IndexRow
                  key={s.title}
                  n={i + 1}
                  title={s.title}
                  desc={s.desc}
                  last={i === NEXT_STAGES.length - 1}
                />
              ))}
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
            <div className="mt-14 grid gap-px border border-[#E5E2DC] bg-[#E5E2DC] sm:grid-cols-2 lg:grid-cols-4">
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
