import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/acquisition-mandate';
const PAGE_NAME = 'Submit an Acquisition Mandate';

const FORM_ACTION = '/api/contact'; // Integration point: point this at the existing enquiry endpoint used elsewhere on the site

export const metadata: Metadata = {
  title: 'Submit an Acquisition Mandate | Murivest United Kingdom',
  description: 'Submit an acquisition mandate to Murivest Group Ltd. What a mandate contains, the information required, qualification and the next steps before a search begins.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/acquisition-mandate' },
  openGraph: {
    title: 'Submit an Acquisition Mandate | Murivest United Kingdom',
    description: 'Submit an acquisition mandate to Murivest Group Ltd. What a mandate contains, the information required, qualification and the next steps before a search begins.',
    url: 'https://murivest.com/united-kingdom/acquisition-mandate',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Submit an Acquisition Mandate | Murivest United Kingdom',
    description: 'Submit an acquisition mandate to Murivest Group Ltd. What a mandate contains, the information required, qualification and the next steps before a search begins.',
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
      { '@type': 'ListItem', position: 3, name: 'Acquisition mandate', item: `${SITE_URL}${PAGE_PATH}` },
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
const MANDATE_ROWS: { k: string; v: string }[] = [
  { k: 'Mandate type', v: 'Single asset acquisition, portfolio acquisition, off-market sourcing, development opportunity' },
  { k: 'Asset class', v: 'Office, retail, industrial, hotel, mixed-use, residential, development land' },
  { k: 'Location', v: 'Stated as precisely as the client intends — a city, a district or a wider region' },
  { k: 'Budget range', v: 'From under £1 million to above £100 million, in five bands; confidential to the desk' },
  { k: 'Income requirement', v: 'Stated where the mandate is income-driven; omitted where it is not' },
  { k: 'Timeline', v: 'Immediate, this quarter, this half-year, or exploratory' },
  { k: 'Brief', v: 'Anything the structured fields cannot carry, in the client’s own words' },
];

const MANIFESTO: { title: string; desc: string }[] = [
  {
    title: 'Written instruction',
    desc: 'A mandate is the engagement document that turns a requirement into work.',
  },
  {
    title: 'No pooled capital',
    desc: 'There is no fund behind it and no pooled vehicle; the client owns any acquired asset outright in its own name or structure.',
  },
  {
    title: 'Worked on its own terms',
    desc: 'There is no competition between clients for the same instruction, and no ambiguity about whose interest is served.',
  },
];

const RELATED: { tag: string; title: string; desc: string; href: string }[] = [
  {
    tag: 'Services',
    title: 'Acquisition advisory',
    desc: 'The buying service the mandate instructs — sourcing, analysis, negotiation and due diligence.',
    href: '/united-kingdom/services/acquisition-advisory',
  },
  {
    tag: 'Services',
    title: 'Off-market sourcing',
    desc: 'Discreet introductions under owner authorisation, with the disclosure controls explained.',
    href: '/united-kingdom/services/off-market-sourcing',
  },
  {
    tag: 'Registration',
    title: 'Register interest',
    desc: 'The confidential first step where the requirement is still being formed.',
    href: '/united-kingdom/register-interest',
  },
  {
    tag: 'Invest',
    title: 'Strategy',
    desc: 'Differential Underwriting and the criteria against which candidates are compared.',
    href: '/united-kingdom/invest/strategy',
  },
  {
    tag: 'Consultation',
    title: 'Book consultation',
    desc: 'A confidential consultation in person, by video call or by telephone.',
    href: '/united-kingdom/book-consultation',
  },
  {
    tag: 'Legal',
    title: 'Regulatory disclosures',
    desc: 'What the firm does, what it does not do, and the boundaries of engagement.',
    href: '/united-kingdom/legal/regulatory-disclosures',
  },
];

export default function AcquisitionMandatePage() {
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
              <span className="text-white/80">Acquisition mandate</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Confidential routes</Eyebrow>
              <h1 className={H1}>Submit an Acquisition Mandate</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                An acquisition mandate is a written instruction: one client, one
                requirement, one search.
              </p>
            </div>
            <div className="hero-reveal-delayed mt-10 flex flex-wrap gap-4">
              <a href="#mandate-form" className={BTN_ON_DARK}>
                Submit a mandate
              </a>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            DARK MANIFESTO — the writing is the work
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Before the search</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl italic`}>
              A mandate is a written instruction, and the writing is the work.
            </h2>
            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  It states what is sought — asset class, location, budget, income
                  profile and timetable — and puts the resources of Murivest Group Ltd
                  behind finding it, across England, Wales, Scotland and Northern
                  Ireland. This page explains what a mandate contains, what information
                  is required, and how a submission becomes a working instruction.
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
            I — WHAT A MANDATE IS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Definition</Eyebrow>
              <h2 className={H2}>What a mandate is</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                A mandate is the engagement document that turns a requirement into work. It is written, it is named to a single client, and it governs how the search is conducted: the criteria against which assets are compared, the scope of the search, the confidentiality that wraps it and the reporting the client receives. Nothing in the practice runs without one, because nothing should run without written criteria.
              </p>
              <p>
                The mandate model has consequences worth stating. There is no fund behind it and no pooled vehicle, because Murivest Group Ltd does not pool capital or operate collective investment schemes; the client owns any acquired asset outright in its own name or structure. There is no competition between clients for the same instruction, because each mandate is worked on its own terms. And there is no ambiguity about whose interest is served, because the instruction names it.
              </p>
              <p>
                The service behind the mandate is described on the <Link href="/united-kingdom/services/acquisition-advisory" className={INLINE_LINK}>acquisition advisory</Link> page — sourcing, analysis, negotiation and due diligence through to exchange. Investors who are still forming their requirement may prefer to <Link href="/united-kingdom/register-interest" className={INLINE_LINK}>register interest</Link> first and let the mandate follow.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            II — WHAT THE MANDATE REQUIRES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Information</Eyebrow>
              <h2 className={H2}>What the mandate requires</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                A mandate is only as good as the information behind it, and the information required is deliberately structural. The type of instruction shapes the search — a single asset, a portfolio assembled lot by lot, an off-market sourcing exercise, or a development opportunity — and the asset class sets the market the desk works in. Location can be a city, a district or a wider region, stated as precisely as the client intends.
              </p>
              <p>
                The budget range frames what the search should surface, and it is treated as confidential to the desk. The income requirement, where the mandate is income-driven, states what the rent must do; where it does not apply, it is left out without embarrassment. The timetable — immediate, this quarter, this half-year or exploratory — sets the pace, and an exploratory mandate is treated with the same seriousness as an urgent one, simply at a different speed.
              </p>
              <p>
                A short brief completes the picture: anything the structured fields cannot carry, in the client’s own words — a covenant preference, an aversion, a financing constraint, a name that should never be approached. The brief is often the most useful field on the form.
              </p>
            </div>
            <KVTable rows={MANDATE_ROWS} className="mt-14" />
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            III — THE QUALIFICATION PROCESS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Qualification</Eyebrow>
              <h2 className={H2}>The qualification process</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                A submission is read by the desk before anything else happens to it, and the first reply is a conversation, not a contract. Where the requirement is clear and the desk is the right executor, qualification follows: KYC and AML verification covering identity, authority to act and source of funds, completed before the search begins and before any confidential material is exchanged.
              </p>
              <p>
                Alongside verification, the mandate itself is defined. The requirement is written down and agreed — the criteria, the scope, the exclusivity and the reporting rhythm — because a mandate that is vague at definition is vague at sourcing, and the difference surfaces later as wasted inspections and misaligned offers. Definition is where the desk pushes back, when it should: a budget and a market that do not meet are better discovered in writing than in six months of searching.
              </p>
              <p>
                Only then does the search begin, against the managed listings dataset, the open market and any off-market engagements owners have authorised for discrete introduction. Every candidate is compared against the written criteria through Differential Underwriting, the discipline described on the <Link href="/united-kingdom/invest/strategy" className={INLINE_LINK}>strategy</Link> page, so that what reaches the client is tested against the mandate rather than against momentum.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IV — THE MANDATE FORM
        ═════════════════════════════════════════════════════════ */}
        <section id="mandate-form" className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-5">
                <Eyebrow>Submission</Eyebrow>
                <h2 className={H2}>The mandate form</h2>
                <div className={`${BODY} mt-8 max-w-xl space-y-6`}>
                  <p>
                    The form below is the submission stage, and it begins the qualification conversation described above. It is not the mandate itself; the mandate document is agreed in writing between the parties before any search starts. The fields mirror the information set out in section II, and the brief carries everything the fields cannot.
                  </p>
                </div>
              </div>
              <div className="lg:col-span-7">
                <div className="border border-[#E5E2DC] bg-white p-8 lg:p-10">
                  <p className={`${jost.className} text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]`}>
                    The mandate
                  </p>
                  <form action={FORM_ACTION} method="POST" className="mt-8 space-y-7">
                    <div>
                      <label htmlFor="mandate-type" className={LABEL_CLASS}>
                        Mandate type
                      </label>
                      <select id="mandate-type" name="mandate_type" className={FIELD_CLASS}>
                        <option value="">Select a mandate type</option>
                        <option value="Single asset acquisition">Single asset acquisition</option>
                        <option value="Portfolio acquisition">Portfolio acquisition</option>
                        <option value="Off-market sourcing">Off-market sourcing</option>
                        <option value="Development opportunity">Development opportunity</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="mandate-asset-class" className={LABEL_CLASS}>
                        Target asset class
                      </label>
                      <select id="mandate-asset-class" name="asset_class" className={FIELD_CLASS}>
                        <option value="">Select an asset class</option>
                        <option value="Office">Office</option>
                        <option value="Retail">Retail</option>
                        <option value="Industrial">Industrial</option>
                        <option value="Hotel">Hotel</option>
                        <option value="Mixed-Use">Mixed-Use</option>
                        <option value="Residential">Residential</option>
                        <option value="Development Land">Development Land</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="mandate-location" className={LABEL_CLASS}>
                        Target location
                      </label>
                      <input
                        type="text"
                        id="mandate-location"
                        name="target_location"
                        className={FIELD_CLASS}
                      />
                    </div>
                    <div>
                      <label htmlFor="mandate-budget" className={LABEL_CLASS}>
                        Budget range
                      </label>
                      <select id="mandate-budget" name="budget_range" className={FIELD_CLASS}>
                        <option value="">Select a budget range</option>
                        <option value="Under £1 million">Under £1 million</option>
                        <option value="£1–5 million">£1–5 million</option>
                        <option value="£5–20 million">£5–20 million</option>
                        <option value="£20–100 million">£20–100 million</option>
                        <option value="Above £100 million">Above £100 million</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="mandate-income" className={LABEL_CLASS}>
                        Income requirement (optional)
                      </label>
                      <input
                        type="text"
                        id="mandate-income"
                        name="income_requirement"
                        className={FIELD_CLASS}
                      />
                    </div>
                    <div>
                      <label htmlFor="mandate-timeline" className={LABEL_CLASS}>
                        Timeline
                      </label>
                      <select id="mandate-timeline" name="timeline" className={FIELD_CLASS}>
                        <option value="">Select a timeline</option>
                        <option value="Immediate">Immediate</option>
                        <option value="This quarter">This quarter</option>
                        <option value="This half-year">This half-year</option>
                        <option value="Exploratory">Exploratory</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="mandate-name" className={LABEL_CLASS}>
                        Full name
                      </label>
                      <input
                        type="text"
                        id="mandate-name"
                        name="name"
                        autoComplete="name"
                        className={FIELD_CLASS}
                      />
                    </div>
                    <div>
                      <label htmlFor="mandate-email" className={LABEL_CLASS}>
                        Email
                      </label>
                      <input
                        type="email"
                        id="mandate-email"
                        name="email"
                        autoComplete="email"
                        className={FIELD_CLASS}
                      />
                    </div>
                    <div>
                      <label htmlFor="mandate-phone" className={LABEL_CLASS}>
                        Phone
                      </label>
                      <input
                        type="tel"
                        id="mandate-phone"
                        name="phone"
                        autoComplete="tel"
                        className={FIELD_CLASS}
                      />
                    </div>
                    <div>
                      <label htmlFor="mandate-organisation" className={LABEL_CLASS}>
                        Organisation (optional)
                      </label>
                      <input
                        type="text"
                        id="mandate-organisation"
                        name="organisation"
                        autoComplete="organization"
                        className={FIELD_CLASS}
                      />
                    </div>
                    <div>
                      <label htmlFor="mandate-brief" className={LABEL_CLASS}>
                        Brief
                      </label>
                      <textarea
                        id="mandate-brief"
                        name="brief"
                        rows={8}
                        className={FIELD_CLASS}
                      ></textarea>
                    </div>
                    <button type="submit" className={`${BTN_PRIMARY} w-full`}>
                      Submit mandate
                    </button>
                  </form>
                  <p className="tnr mt-6 text-[12px] leading-[1.8] text-[#5A5A5A]">
                    This form posts to the site’s enquiry endpoint and is read by the United Kingdom desk. A submission is not an acceptance: the mandate document is agreed in writing between the parties before any search begins. Any engagement that follows is subject to KYC and AML verification and to mandate definition as described above. Murivest Group Ltd does not pool capital, and engagements are conducted by mandate only. Details submitted here are handled as described in the <Link href="/united-kingdom/legal/privacy-policy" className={INLINE_LINK}>privacy policy</Link>.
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
              <Eyebrow>After submission</Eyebrow>
              <h2 className={H2}>Next steps</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                The reply to a submission comes from the desk, and it opens the conversation rather than closing it: the requirement is tested, the timetable is discussed and the scope is agreed before anything is signed. Where verification is needed, it is arranged at this point, discreetly and once. Where the desk is not the right executor for a submission, the reply says so plainly.
              </p>
              <p>
                Clients who would rather talk before writing may use the <Link href="/united-kingdom/book-consultation" className={INLINE_LINK}>consultation</Link> route or the <Link href="/united-kingdom/contact" className={INLINE_LINK}>contact</Link> desk; both are legitimate starting points, and the mandate can be drafted after them. The boundaries that govern whatever follows — mandate-only engagement, no pooled capital, no regulated financial advice — are stated on the <Link href="/united-kingdom/legal/regulatory-disclosures" className={INLINE_LINK}>regulatory disclosures</Link> page.
              </p>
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
