import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/invest/institutional-investors';
const PAGE_NAME = 'Institutional Investors';

export const metadata: Metadata = {
  title: 'Institutional Investors | Murivest United Kingdom',
  description: 'Mandate structures, engagement, qualification and confidentiality for family offices, private banks, institutions and international capital allocators.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/invest/institutional-investors' },
  openGraph: {
    title: 'Institutional Investors | Murivest United Kingdom',
    description: 'Mandate structures, engagement, qualification and confidentiality for family offices, private banks, institutions and international capital allocators.',
    url: 'https://murivest.com/united-kingdom/invest/institutional-investors',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Institutional Investors | Murivest United Kingdom',
    description: 'Mandate structures, engagement, qualification and confidentiality for family offices, private banks, institutions and international capital allocators.',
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
      { '@type': 'ListItem', position: 3, name: 'Invest', item: `${SITE_URL}/united-kingdom/invest` },
      { '@type': 'ListItem', position: 4, name: PAGE_NAME, item: `${SITE_URL}${PAGE_PATH}` },
    ] },
    { '@type': 'FAQPage', mainEntity: [
      { '@type': 'Question', name: 'What does mandate-only mean for an institution?', acceptedAnswer: { '@type': 'Answer', text: 'Murivest Group Ltd acts on a named instruction for a named client — one mandate at a time, with no pooled vehicle and no shared capital. The institution owns any acquired asset outright in its own name or structure, and the engagement runs to the institution’s own governance rhythm.' } },
      { '@type': 'Question', name: 'How is confidentiality maintained at institutional scale?', acceptedAnswer: { '@type': 'Answer', text: 'Owner identities are disclosed only with the owner’s agreement; internal pricing and terms under negotiation stay private to the parties; and a client’s requirement and negotiating posture are not shared with the market. Off-market introductions run only under recorded owner authorisation.' } },
      { '@type': 'Question', name: 'Who can use the confidential routes?', acceptedAnswer: { '@type': 'Answer', text: 'Family offices, private banks, private capital, institutional investment companies, private clients and international allocators may use the register-interest and acquisition-mandate routes. KYC and AML verification follows, and verification precedes access to off-market material.' } },
      { '@type': 'Question', name: 'Who leads the engagement?', acceptedAnswer: { '@type': 'Answer', text: 'An engagement lead is designated for institutional work on the United Kingdom desk. Profiles are published as appointments are confirmed; in the meantime, the desk receives enquiries through the contact and register-interest routes.' } },
      { '@type': 'Question', name: 'Does Murivest Group Ltd manage pooled capital for institutions?', acceptedAnswer: { '@type': 'Answer', text: 'No. The firm does not pool capital, does not operate collective investment schemes and does not offer unlicensed financial products. Engagements are mandate-only, subject to KYC and AML verification, and built around direct ownership.' } },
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
const H1 = `${SEASONS} text-[2.1rem] leading-[1.12] tracking-[0.005em] text-[#F8F7F4] md:text-5xl lg:text-[3.4rem]`;
const FOCUS =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B7355] focus-visible:ring-offset-2';

const BTN_ON_DARK = `inline-flex items-center justify-center px-8 py-4 bg-[#F8F7F4] text-[#0B3D2E] text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#C9A87C] hover:text-[#17251D] transition-colors duration-500 ${FOCUS}`;
const BTN_GHOST_DARK = `inline-flex items-center justify-center px-8 py-4 border border-white/40 text-[#F8F7F4] text-[11px] tracking-[0.2em] uppercase font-medium hover:border-[#C9A87C] hover:text-[#C9A87C] transition-colors duration-500 ${FOCUS}`;

const LINK_LIGHT =
  'text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]';
const LINK_DARK =
  'text-[#C9A87C] underline decoration-[#C9A87C]/50 underline-offset-4 transition-colors hover:text-[#F8F7F4]';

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
  desc: React.ReactNode;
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
const RAIL = [
  {
    title: 'Mandate-only',
    desc: 'The engagement is mandate-only — one client, one instruction, no pooled vehicles and no shared capital.',
  },
  {
    title: 'Verification precedes disclosure',
    desc: 'A written requirement precedes any search. Verification precedes any disclosure. Confidentiality governs both sides of the table.',
  },
  {
    title: 'Commercial real estate services',
    desc: 'The services are commercial real estate services — representation, analysis and transaction management — rather than regulated financial advice; where formal advice of any kind is required, it is obtained from the appropriate professional and stated with its basis, purpose and limitations.',
  },
];

const SEQUENCE: { title: string; desc: React.ReactNode }[] = [
  {
    title: 'Introduction',
    desc: (
      <>A discussion of requirement and expectations, through the{' '}
      <Link href="/united-kingdom/acquisition-mandate" className={LINK_LIGHT}>acquisition mandate</Link>, the{' '}
      <Link href="/united-kingdom/register-interest" className={LINK_LIGHT}>register-interest</Link>{' '}
      route or the{' '}
      <Link href="/united-kingdom/contact" className={LINK_LIGHT}>contact</Link>{' '}
      desk.</>
    ),
  },
  {
    title: 'Mandate definition',
    desc: 'The requirement is written down: sector, location, size, income profile, expenditure tolerance and financing parameters, with the criteria agreed before sourcing begins.',
  },
  {
    title: 'Qualification',
    desc: 'KYC and AML verification: identity, authority to act and source of funds, completed before any disclosure beyond the public site.',
  },
  {
    title: 'Instruction and reporting',
    desc: 'The mandate proceeds on mandate-only terms, with reporting arranged to the client’s governance rhythm rather than to a product calendar.',
  },
];

const FAQS: { question: string; answer: React.ReactNode }[] = [
  {
    question: 'What does mandate-only mean for an institution?',
    answer: (
      <>Murivest Group Ltd acts on a named instruction for a named client — one mandate at a time, with no pooled vehicle and no shared capital. The institution owns any acquired asset outright in its own name or structure, and the engagement runs to the institution’s own governance rhythm.</>
    ),
  },
  {
    question: 'How is confidentiality maintained at institutional scale?',
    answer: (
      <>Owner identities are disclosed only with the owner’s agreement; internal pricing and terms under negotiation stay private to the parties; and a client’s requirement and negotiating posture are not shared with the market. Off-market introductions run only under recorded owner authorisation.</>
    ),
  },
  {
    question: 'Who can use the confidential routes?',
    answer: (
      <>Family offices, private banks, private capital, institutional investment companies, private clients and international allocators may use the{' '}
      <Link href="/united-kingdom/register-interest" className={LINK_LIGHT}>register-interest</Link>{' '}
      and{' '}
      <Link href="/united-kingdom/acquisition-mandate" className={LINK_LIGHT}>acquisition-mandate</Link>{' '}
      routes. KYC and AML verification follows, and verification precedes access to off-market material.</>
    ),
  },
  {
    question: 'Who leads the engagement?',
    answer: (
      <>An engagement lead is designated for institutional work on the United Kingdom desk. Profiles are published as appointments are confirmed; in the meantime, the desk receives enquiries through the contact and register-interest routes.</>
    ),
  },
  {
    question: 'Does Murivest Group Ltd manage pooled capital for institutions?',
    answer: (
      <>No. The firm does not pool capital, does not operate collective investment schemes and does not offer unlicensed financial products. Engagements are mandate-only, subject to KYC and AML verification, and built around direct ownership.</>
    ),
  },
];

const RELATED: { title: string; desc: string; href: string }[] = [
  {
    title: 'Services',
    desc: 'The service tracks behind the mandates — acquisition, management and disposal.',
    href: '/united-kingdom/services',
  },
  {
    title: 'Research',
    desc: 'Sourced and dated market context for committee papers and portfolio reviews.',
    href: '/united-kingdom/research',
  },
  {
    title: 'Off-market',
    desc: 'Discreet introductions under owner authorisation, with the disclosure controls explained.',
    href: '/united-kingdom/invest/off-market',
  },
  {
    title: 'Investor Suite',
    desc: 'Registered access to off-market engagements, documents and investment briefs.',
    href: '/united-kingdom/investor',
  },
  {
    title: 'Strategy',
    desc: 'Differential Underwriting, scenario analysis, downside protection and exit planning.',
    href: '/united-kingdom/invest/strategy',
  },
  {
    title: 'Acquisition mandate',
    desc: 'How a written requirement becomes an instruction and the search begins.',
    href: '/united-kingdom/acquisition-mandate',
  },
  {
    title: 'Contact',
    desc: 'General enquiries to the United Kingdom desk, before or after verification.',
    href: '/united-kingdom/contact',
  },
];

export default function InstitutionalInvestorsPage() {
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
                href="/united-kingdom/invest"
                className="transition-colors duration-300 hover:text-[#C9A87C]"
              >
                Invest
              </Link>
              <span aria-hidden="true" className="h-px w-5 bg-white/25" />
              <span className="text-white/80">Institutional investors</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Invest — Institutional investors</Eyebrow>
              <h1 className={H1}>Institutional Investors</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Institutional investors allocate capital to real estate on a professional basis — through a family office, a private bank, an investment company or a cross-border allocator — and expect an engagement built to that standard. Murivest Group Ltd acts for such allocators across the United Kingdom on mandate-only terms, with verification before access and confidentiality throughout. This page describes who the practice acts for, how engagement begins and what each stage requires.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link href="/united-kingdom/acquisition-mandate" className={BTN_ON_DARK}>
                  Discuss an acquisition mandate
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            AUDIENCE (manifesto)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Audience</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>
              Principal Intelligence in{' '}
              <em className="italic text-[#C9A87C]">Institutional</em> Real Estate.
            </h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#F8F7F4] md:text-2xl`}>
                  Who this page is for
                </h3>
                <p className="tnr mt-6 text-[14px] leading-[1.95] text-white/75">
                  The term institutional investor covers more than institutions proper. It includes family offices and private capital, private banks acting alongside client mandates, institutional investment companies holding property on their own account, private clients of substantial means, and allocators based outside the United Kingdom deploying into it. What they share is not size but approach: capital allocated on a professional basis, against criteria, with governance behind it.
                </p>
                <p className="tnr mt-6 text-[14px] leading-[1.95] text-white/75">
                  They also share a set of expectations this practice is built around. A written requirement precedes any search. Verification precedes any disclosure. Confidentiality governs both sides of the table. And the engagement is mandate-only — one client, one instruction, no pooled vehicles and no shared capital.
                </p>
                <p className="tnr mt-6 text-[14px] leading-[1.95] text-white/75">
                  Two boundaries are stated at the outset. Murivest Group Ltd does not pool capital, does not operate collective investment schemes and does not offer unlicensed financial products. And the services are commercial real estate services — representation, analysis and transaction management — rather than regulated financial advice; where formal advice of any kind is required, it is obtained from the appropriate professional and stated with its basis, purpose and limitations.
                </p>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {RAIL.map((pr) => (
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
            FAMILY OFFICES AND PRIVATE CAPITAL
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Family offices</Eyebrow>
              <h2 className={H2}>Family offices and private capital</h2>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Family offices
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  A family office invests across generations, and its property decisions carry a weight that a fund quarter does not. The engagement reflects that: reporting arranged for principals rather than for a market, documentation kept in a form that survives succession, and discretion treated as a feature of the mandate rather than an add-on. Where the aspiration is a store of value that passes to the next generation with its papers in order, the process is built to serve exactly that.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Private capital
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Private capital — principals and private vehicles allocating directly rather than through pooled funds — fits the mandate model naturally. There is no product to be sold and no vehicle to be joined; the allocator defines the requirement, the desk works it, and the asset is owned outright by the allocator’s own structure. The engagement is direct, and so is the accountability on both sides.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            PRIVATE BANKS, HNWIS AND UHNWIS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Private clients</Eyebrow>
              <h2 className={H2}>Private banks, HNWIs and UHNWIs</h2>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Private banks
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Private banks arrive with their own governance, their own compliance and their own clients behind them. The desk works alongside that structure rather than around it: verification completed to the bank’s standard, reporting aligned to the bank’s rhythm, and the boundaries of each party’s role kept explicit throughout. Where the bank advises and Murivest represents, the line between the two is written down rather than assumed.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Private clients — HNWIs and UHNWIs
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  For private clients of substantial means, the confidential routes exist for a reason. A requirement can be discussed without it becoming public, verification includes source of wealth alongside source of funds, and the engagement proceeds at the client’s pace. Clients who prefer to establish the relationship before publishing a requirement may{' '}
                  <Link href="/united-kingdom/register-interest" className={LINK_LIGHT}>register interest</Link>{' '}
                  and take the conversation from there.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            INVESTMENT COMPANIES AND INTERNATIONAL ALLOCATORS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Institutions</Eyebrow>
              <h2 className={H2}>Investment companies and international allocators</h2>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Institutional investment companies
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Companies that hold property as investments bring corporate process: boards, signatories, audit trails and reporting cycles. The engagement accommodates them. Authority is verified at the level of the entity rather than the individual, documentation is maintained to survive an audit, and the pace of the mandate follows the client’s governance rather than a product calendar.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                International capital allocators
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Allocators based outside the United Kingdom add questions the domestic investor does not face: unfamiliar legal systems, currency exposure, the mechanics of capital repatriation and the obligations that attach to ownership from abroad. Those questions are engaged directly and answered in the transaction work, because England, Wales, Scotland and Northern Ireland each maintain their own property law, registration framework and transaction tax regime. Jurisdiction-specific points are confirmed during the engagement rather than assumed on the page.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            ENGAGEMENT AND MANDATE DEFINITION
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Engagement</Eyebrow>
              <h2 className={H2}>Engagement and mandate definition</h2>
              <div className={`${BODY} mt-6`}>
                <p>
                  Engagement begins with a conversation, not a commitment. Where the conversation matures into work, it follows a sequence that is the same for a family office and an investment company:
                </p>
              </div>
            </div>

            <div className="mt-16">
              {SEQUENCE.map((s, i) => (
                <IndexRow
                  key={s.title}
                  n={i + 1}
                  title={s.title}
                  desc={s.desc}
                  last={i === SEQUENCE.length - 1}
                />
              ))}
            </div>

            <div className={`${BODY} mt-14 max-w-2xl space-y-6`}>
              <p>
                The sequence is not bureaucratic decoration. Each stage exists because the stage after it depends on it: sourcing without a written requirement drifts, disclosure without verification is unsafe, and reporting without an agreed rhythm decays into silence. Institutional engagement is built for the long run, and the sequence is what makes that possible.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            QUALIFICATION AND VERIFICATION
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Verification</Eyebrow>
              <h2 className={H2}>Qualification and verification</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Verification is completed before any material beyond the public site is discussed. For institutions, it covers the entity — structure, authority, signatories — as well as the individuals acting for it, alongside source of funds. For private clients, source of wealth is examined with the same seriousness. The checks follow the standards applied across institutional real estate, and they are completed once rather than repeated per engagement.
                </p>
                <p>
                  Verification is also the gate to the deeper channels. Off-market introductions run only to verified counterparties, because an owner authorising a discrete introduction is trusting the process with sensitive facts; fuller access through the{' '}
                  <Link href="/united-kingdom/investor" className={LINK_LIGHT}>Investor Suite</Link>{' '}
                  follows the same rule. Nothing in the practice is offered to the unverified, which is what makes what is offered worth receiving.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            CONFIDENTIALITY
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Confidentiality</Eyebrow>
              <h2 className={H2}>Confidentiality</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Confidentiality binds both sides. Owner identities are disclosed only with the owner’s agreement; internal pricing, reserve positions and terms under negotiation remain private to the parties; and nothing authorised for discrete introduction is published openly. The client’s side is protected by the same discipline — a requirement, a financing position and a negotiating posture are the client’s own, and are not shared with the market.
                </p>
                <p>
                  The disclosure controls behind these standards are set out on the{' '}
                  <Link href="/united-kingdom/invest/off-market" className={LINK_LIGHT}>off-market</Link>{' '}
                  page. The short version: authorisation is recorded before introduction, publication shows the fact of an engagement and not its confidential detail, and the controls do not relax for scale. An institution receives the same lines as a private client, drawn in the same place.
                </p>
                <p>
                  Confidentiality is also why the firm’s structure matters. Mandate-only engagement means no pooled vehicle holds one client’s position alongside another’s, and no fund document requires disclosure beyond what the client chooses. What an allocator does, holds and intends is the allocator’s business; the desk’s business is the mandate.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            INVESTMENT CRITERIA
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Criteria</Eyebrow>
              <h2 className={H2}>Investment criteria</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Institutional capital arrives with criteria of its own, and the practice’s discipline is designed to meet them. Differential Underwriting compares each candidate against criteria set before the search begins — covenant, income durability, expenditure profile, occupancy exposure, exit liquidity and jurisdiction — rather than against headline market pricing. The approach is described on the{' '}
                  <Link href="/united-kingdom/invest/strategy" className={LINK_LIGHT}>strategy</Link>{' '}
                  page, and it applies without modification at institutional scale.
                </p>
                <p>
                  Where market context is needed, it comes from the{' '}
                  <Link href="/united-kingdom/research" className={LINK_LIGHT}>research</Link>{' '}
                  pages, sourced and dated as recorded. Views are stated as views, assumptions travel with their estimates, and nothing in the analysis is presented as certain. Criteria decide, and the evidence behind them is available for examination — which is what an investment committee, a board or a family principal is entitled to expect.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            THE ENGAGEMENT LEAD
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Engagement lead</Eyebrow>
              <h2 className={H2}>The engagement lead</h2>
              <div className={`${BODY} mt-6`}>
                <p>
                  Institutional engagements are led personally. The desk designates an engagement lead for institutional work in the United Kingdom, and that individual carries the mandate from definition through verification, transaction work and reporting:
                </p>
              </div>
            </div>

            <div className="mt-14 max-w-2xl border border-[#E5E2DC] bg-white p-8 lg:p-10">
              <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]">
                Engagement lead — United Kingdom investment desk
              </p>
              <h3 className={`${SEASONS} mt-4 mb-4 text-[1.15rem] leading-[1.3] text-[#2C2C2C]`}>
                Mark Muriithi
              </h3>
              <p className="tnr text-[13px] leading-[1.8] text-[#5A5A5A]">
                Leads institutional engagement across the United Kingdom investment practice — mandate definition, qualification, confidentiality and reporting. Profiles are published as appointments are confirmed. In the meantime, enquiries are received by the United Kingdom desk through the{' '}
                <Link href="/united-kingdom/contact" className={LINK_LIGHT}>contact</Link>{' '}
                and{' '}
                <Link href="/united-kingdom/register-interest" className={LINK_LIGHT}>register-interest</Link>{' '}
                routes.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            CONSIDERATIONS FOR INSTITUTIONAL ALLOCATORS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Considerations</Eyebrow>
              <h2 className={H2}>Considerations for institutional allocators</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  The mandate model has consequences institutions should weigh openly. Direct ownership brings the obligations of ownership with it: management, compliance, expenditure and the documentation burden sit with the owner, with no pooled vehicle to dilute them. Engagements are accepted individually, so the pace of work follows the client’s own process rather than a product calendar. None of this is a limitation concealed; it is the structure stated plainly.
                </p>
                <p>
                  The usual exposures of the asset class remain. Direct property is illiquid, estimates can be wrong in either direction, and regulatory and fiscal frameworks can change between exchange and exit. No income level, yield or outcome is guaranteed, and views on price and yield are not formal valuations. Formal advice of any kind is obtained from the appropriate professional and stated with its basis, purpose and limitations.
                </p>
                <p>
                  For allocators weighing their first instruction, the honest summary is this: the practice offers representation, analysis and verified access, on terms that keep the allocator’s capital, identity and intentions their own. What it does not offer is pooling, products or promises — and the{' '}
                  <Link href="/united-kingdom/legal/regulatory-disclosures" className={LINK_LIGHT}>regulatory disclosures</Link>{' '}
                  page states the boundaries in full.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            FAQ
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-4">
                <Eyebrow>Questions</Eyebrow>
                <h2 className={`${H2} mb-6`}>Frequently asked questions</h2>
              </div>

              <div className="lg:col-span-8">
                {FAQS.map((faq) => (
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
                    <div className="tnr mt-4 max-w-2xl text-[14px] leading-[1.85] text-[#5A5A5A]">
                      {faq.answer}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            RELATED PAGES (numbered index)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Related</Eyebrow>
              <h2 className={H2}>Related pages</h2>
            </div>

            <div className="mt-16">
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
