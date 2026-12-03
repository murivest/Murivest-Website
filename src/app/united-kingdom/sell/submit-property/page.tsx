import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/sell/submit-property';
const PAGE_NAME = 'Submit a Property for Disposal Consideration';
const FORM_ACTION = '/api/contact'; // Integration point: point this at the existing enquiry endpoint used elsewhere on the site

export const metadata: Metadata = {
  title: 'Submit a Property for Disposal Consideration | Murivest United Kingdom',
  description: 'Submit a property for disposal consideration to Murivest Group Ltd. What to provide, how submissions are qualified and how information is protected.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/sell/submit-property' },
  openGraph: {
    title: 'Submit a Property for Disposal Consideration | Murivest United Kingdom',
    description: 'Submit a property for disposal consideration to Murivest Group Ltd. What to provide, how submissions are qualified and how information is protected.',
    url: 'https://murivest.com/united-kingdom/sell/submit-property',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Submit a Property for Disposal Consideration | Murivest United Kingdom',
    description: 'Submit a property for disposal consideration to Murivest Group Ltd. What to provide, how submissions are qualified and how information is protected.',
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
      { '@type': 'ListItem', position: 3, name: 'Sell', item: `${SITE_URL}/united-kingdom/sell` },
      { '@type': 'ListItem', position: 4, name: PAGE_NAME, item: `${SITE_URL}${PAGE_PATH}` },
    ] },
    { '@type': 'FAQPage', mainEntity: [
      { '@type': 'Question', name: 'Is a submission an instruction to sell?', acceptedAnswer: { '@type': 'Answer', text: 'No. A submission opens a conversation on facts rather than on forms: it describes the asset, the tenure and the timing so the team can read the position before anything is discussed in depth. Nothing in a submission obliges either side. An instruction exists only where a mandate is agreed and recorded in writing, and a submission does not begin that process without the owner’s further decision.' } },
      { '@type': 'Question', name: 'What happens to the information provided in the form?', acceptedAnswer: { '@type': 'Answer', text: 'It is received through the site’s existing enquiry endpoint, read by Murivest Group Ltd and used solely to assess the disposal enquiry. Nothing is published from a submission and no asset is marketed without written instruction. Where an engagement follows, KYC and AML verification is completed first, and confidential documents move only under a confidentiality agreement.' } },
      { '@type': 'Question', name: 'Do I need to have documents ready before submitting?', acceptedAnswer: { '@type': 'Answer', text: 'No. The form asks for a description of the asset, its tenure, size, income and timing, and for contact details; supporting documents are discussed during qualification, not requested at the door. Where records are incomplete, the gap is stated as a gap — the closer the record is to complete, the faster qualification moves, but an incomplete record does not prevent a submission.' } },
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
const BTN_PRIMARY = `inline-flex items-center justify-center px-8 py-4 bg-[#0B3D2E] text-[#F8F7F4] text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#8B7355] transition-colors duration-500 shrink-0 ${FOCUS}`;
const BTN_GHOST_DARK = `inline-flex items-center justify-center px-8 py-4 border border-white/40 text-[#F8F7F4] text-[11px] tracking-[0.2em] uppercase font-medium hover:border-[#C9A87C] hover:text-[#C9A87C] transition-colors duration-500 ${FOCUS}`;

const H1 = `${SEASONS} text-[2.1rem] leading-[1.12] tracking-[0.005em] text-[#F8F7F4] md:text-5xl lg:text-[3.4rem]`;

const FIELD_CLASS =
  'w-full border-b border-[#E5E2DC] bg-transparent px-1 py-3 text-[14px] text-[#2C2C2C] placeholder:text-[#5A5A5A]/50 focus:border-[#8B7355] focus:outline-none';
const LABEL_CLASS = `${jost.className} mb-2 block text-[10px] font-medium uppercase tracking-[0.25em] text-[#5A5A5A]`;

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
const PRINCIPLES: { title: string; desc: string }[] = [
  {
    title: 'Uncommitted by design',
    desc: 'A submission is not an instruction, an acceptance or a valuation.',
  },
  {
    title: 'What to provide',
    desc: 'The form asks for what a meaningful first reading requires, and no more.',
  },
  {
    title: 'Qualification',
    desc: 'Qualification is a conversation, not a verdict.',
  },
  {
    title: 'Confidentiality',
    desc: 'A submission is treated as confidential from the moment it arrives.',
  },
];

const WHAT_TO_SUBMIT: { k: string; v: string }[] = [
  {
    k: 'Property address',
    v: 'The property address identifies the asset.',
  },
  {
    k: 'Asset class and tenure',
    v: 'The asset class and tenure describe what it is and what interest is held.',
  },
  {
    k: 'Size',
    v: 'The size states the scale, in square feet or square metres, whichever the records use.',
  },
  {
    k: 'Mandate timeline',
    v: 'The mandate timeline says where the owner stands — an immediate disposal, a decision inside the current quarter or half-year, or an exploratory position that is testing the ground before any decision is made. The timeline is treated without judgement: an exploratory enquiry is read as an enquiry, not as a signal of anything else.',
  },
];

const QUALIFICATION_STEPS: { title: string; desc: string }[] = [
  {
    title: 'Acknowledgement',
    desc: 'The submission is acknowledged through the contact details provided, so the owner knows it has arrived and who is reading it.',
  },
  {
    title: 'Review',
    desc: 'The asset is read against what is stated — class, tenure, size, income and timing — together with an initial check for conflicts before anything is discussed in depth.',
  },
  {
    title: 'Questions',
    desc: 'The questions the form cannot answer are asked: the context behind the timeline, the state of the records, and the constraints that shape the decision.',
  },
  {
    title: 'Mandate discussion',
    desc: 'Where the enquiry is one Murivest Group Ltd can usefully run, the shape of an instruction is discussed — scope, track and the basis of terms, recorded in writing before any work begins.',
  },
  {
    title: 'Verification',
    desc: 'Where an engagement follows, KYC and AML verification is completed first, as it is across institutional real estate; the checks are administrative rather than onerous.',
  },
];

const RELATED: { tag: string; title: string; desc: string; href: string }[] = [
  {
    tag: 'Sell section',
    title: 'Sell section',
    desc: 'The disposal process as a whole, from asset assessment to transaction coordination.',
    href: '/united-kingdom/sell',
  },
  {
    tag: 'Sell section',
    title: 'Commercial property',
    desc: 'The sale process for general commercial assets, from preparation to completion.',
    href: '/united-kingdom/sell/commercial-property',
  },
  {
    tag: 'Sell section',
    title: 'Investment property',
    desc: 'Selling income-producing assets — covenant, income verification and investor marketing.',
    href: '/united-kingdom/sell/investment-property',
  },
  {
    tag: 'Sell section',
    title: 'Confidential consultation',
    desc: 'A private conversation before any instruction, without obligation on either side.',
    href: '/united-kingdom/sell/confidential-consultation',
  },
  {
    tag: 'Services',
    title: 'Disposal advisory service',
    desc: 'The service track behind a disposal instruction, described in the services section.',
    href: '/united-kingdom/services/disposal-advisory',
  },
  {
    tag: 'Engagement',
    title: 'Contact',
    desc: 'The general enquiry route for questions before or instead of a submission.',
    href: '/united-kingdom/contact',
  },
];

const FAQS = [
  {
    question: 'Is a submission an instruction to sell?',
    answer:
      'No. A submission opens a conversation on facts rather than on forms: it describes the asset, the tenure and the timing so the team can read the position before anything is discussed in depth. Nothing in a submission obliges either side. An instruction exists only where a mandate is agreed and recorded in writing, and a submission does not begin that process without the owner’s further decision.',
  },
  {
    question: 'What happens to the information provided in the form?',
    answer:
      'It is received through the site’s existing enquiry endpoint, read by Murivest Group Ltd and used solely to assess the disposal enquiry. Nothing is published from a submission and no asset is marketed without written instruction. Where an engagement follows, KYC and AML verification is completed first, and confidential documents move only under a confidentiality agreement.',
  },
  {
    question: 'Do I need to have documents ready before submitting?',
    answer:
      'No. The form asks for a description of the asset, its tenure, size, income and timing, and for contact details; supporting documents are discussed during qualification, not requested at the door. Where records are incomplete, the gap is stated as a gap — the closer the record is to complete, the faster qualification moves, but an incomplete record does not prevent a submission.',
  },
];

export default function SubmitPropertyPage() {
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
                href="/united-kingdom/sell"
                className="transition-colors duration-300 hover:text-[#C9A87C]"
              >
                Sell
              </Link>
              <span aria-hidden="true" className="h-px w-5 bg-white/25" />
              <span className="text-white/80">Submit property</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Sell</Eyebrow>
              <h1 className={H1}>Submit a Property for Disposal Consideration</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Submitting a property is the first, uncommitted step of a disposal: a short
                description of the asset, its tenure and its timing, read by Murivest Group Ltd
                before anything is published, marketed or instructed.
              </p>
            </div>
            <div className="hero-reveal-delayed mt-10 flex flex-wrap gap-4">
              <a href="#submission" className={BTN_ON_DARK}>
                Go to the submission form
              </a>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            DARK MANIFESTO — owner-side principles
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Before anything is published</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl italic`}>
              A submission is a set of facts, not a formality: what the asset is, what it earns
              and what the owner intends.
            </h2>
            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Nothing in a submission obliges either side; it opens the conversation on
                  facts rather than on forms.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  This page explains what to provide, how submissions are qualified and how the
                  information is handled.
                </p>
              </div>
              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
                  {PRINCIPLES.map((pr) => (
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
            I — WHAT TO SUBMIT
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>The submission</Eyebrow>
              <h2 className={H2}>What to submit</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl`}>
              <p>
                The form asks for what a meaningful first reading requires, and no more.
              </p>
            </div>
            <KVTable rows={WHAT_TO_SUBMIT} className="mt-14" />
            <div className={`${BODY} mt-14 max-w-3xl space-y-6`}>
              <p>
                Two fields are marked optional, and the marking matters. Current income, where
                the asset produces one, gives the reading something to work from — an indicative
                figure is enough, and it is used to understand the asset, not to form a view of
                price. Asking price expectation is welcome for the same reason: expectations are
                discussed openly during qualification, where they can be tested against
                evidence, rather than judged at the door. Leaving either field blank does not
                weaken a submission; it simply moves those questions to the conversation that
                follows.
              </p>
              <p>
                The contact details allow the submission to be acknowledged and the message
                field carries the context only the owner can give: why the disposal is in view,
                what the timing depends on, what is already prepared. Which jurisdiction: tenure
                regimes and transaction taxes differ across England, Wales, Scotland and
                Northern Ireland, so the tenure stated in the submission is confirmed against
                title during qualification, and the jurisdiction that governs the asset is
                established before anything further happens.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            II — SUBMISSION FORM
        ═════════════════════════════════════════════════════════ */}
        <section id="submission" className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-5">
                <Eyebrow>The form</Eyebrow>
                <h2 className={H2}>Submission form</h2>
                <div className={`${BODY} mt-8 max-w-xl space-y-6`}>
                  <p>
                    Complete the fields below. Fields marked optional may be left blank without
                    weakening the submission.
                  </p>
                </div>
              </div>
              <div className="lg:col-span-7">
                <div className="border border-[#E5E2DC] bg-white p-8 lg:p-10">
                  <p className={`${jost.className} text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]`}>
                    The submission
                  </p>
                  <form action={FORM_ACTION} method="POST" className="mt-8 space-y-7">
                    <div>
                      <label htmlFor="property-address" className={LABEL_CLASS}>
                        Property address
                      </label>
                      <input
                        type="text"
                        id="property-address"
                        name="property_address"
                        placeholder="Street address, town or city, postcode"
                        required
                        className={FIELD_CLASS}
                      />
                    </div>
                    <div>
                      <label htmlFor="asset-class" className={LABEL_CLASS}>
                        Asset class
                      </label>
                      <select id="asset-class" name="asset_class" className={FIELD_CLASS}>
                        <option value="">Select</option>
                        <option value="Office">Office</option>
                        <option value="Retail">Retail</option>
                        <option value="Industrial">Industrial</option>
                        <option value="Hotel">Hotel</option>
                        <option value="Mixed-Use">Mixed-Use</option>
                        <option value="Residential">Residential</option>
                        <option value="Development Land">Development Land</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="tenure" className={LABEL_CLASS}>
                        Tenure
                      </label>
                      <select id="tenure" name="tenure" className={FIELD_CLASS}>
                        <option value="">Select</option>
                        <option value="Freehold">Freehold</option>
                        <option value="Leasehold">Leasehold</option>
                        <option value="Virtual Freehold">Virtual Freehold</option>
                        <option value="Commonhold">Commonhold</option>
                        <option value="To be confirmed">To be confirmed</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="size" className={LABEL_CLASS}>
                        Size (sq ft or sq m)
                      </label>
                      <input
                        type="text"
                        id="size"
                        name="size"
                        placeholder="e.g. 24,500 sq ft"
                        className={FIELD_CLASS}
                      />
                    </div>
                    <div>
                      <label htmlFor="current-income" className={LABEL_CLASS}>
                        Current income (optional)
                      </label>
                      <input
                        type="text"
                        id="current-income"
                        name="current_income"
                        placeholder="e.g. passing rent per annum, if contracted"
                        className={FIELD_CLASS}
                      />
                    </div>
                    <div>
                      <label htmlFor="price-expectation" className={LABEL_CLASS}>
                        Asking price expectation (optional)
                      </label>
                      <input
                        type="text"
                        id="price-expectation"
                        name="price_expectation"
                        placeholder="e.g. expectation, or leave blank"
                        className={FIELD_CLASS}
                      />
                    </div>
                    <div>
                      <label htmlFor="mandate-timeline" className={LABEL_CLASS}>
                        Mandate timeline
                      </label>
                      <select id="mandate-timeline" name="mandate_timeline" className={FIELD_CLASS}>
                        <option value="">Select</option>
                        <option value="Immediate">Immediate</option>
                        <option value="This quarter">This quarter</option>
                        <option value="This half-year">This half-year</option>
                        <option value="Exploratory">Exploratory</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="contact-name" className={LABEL_CLASS}>
                        Contact name
                      </label>
                      <input
                        type="text"
                        id="contact-name"
                        name="contact_name"
                        required
                        className={FIELD_CLASS}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className={LABEL_CLASS}>
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        className={FIELD_CLASS}
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className={LABEL_CLASS}>
                        Phone
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        className={FIELD_CLASS}
                      />
                    </div>
                    <div>
                      <label htmlFor="message" className={LABEL_CLASS}>
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={6}
                        placeholder="Context the owner can give: why the disposal is in view, what the timing depends on, what is already prepared"
                        className={FIELD_CLASS}
                      ></textarea>
                    </div>
                    <button type="submit" className={`${BTN_PRIMARY} w-full`}>
                      Submit a property for consideration
                    </button>
                  </form>
                  <p className="tnr mt-6 text-[12px] leading-[1.8] text-[#5A5A5A]">
                    This form posts to /api/contact — the existing enquiry endpoint used by the
                    enquiry forms elsewhere on this site — and no new backend is created by this
                    page. Submissions are read by Murivest Group Ltd, used solely to assess the
                    disposal enquiry, and are subject to KYC and AML verification before any
                    engagement begins. A submission is not an instruction, an acceptance or a
                    valuation: no view of price is formed from it, nothing is published from it,
                    and the tenure and jurisdiction stated here are confirmed against title
                    during qualification.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            III — HOW SUBMISSIONS ARE QUALIFIED
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Qualification</Eyebrow>
              <h2 className={H2}>How submissions are qualified</h2>
              <p className={`${BODY} mt-6`}>
                Qualification is the process between a submission and a decision, and it runs in
                a sequence the owner can follow.
              </p>
            </div>
            <div className="mt-14">
              {QUALIFICATION_STEPS.map((s, i) => (
                <IndexRow
                  key={s.title}
                  n={i + 1}
                  title={s.title}
                  desc={s.desc}
                  last={i === QUALIFICATION_STEPS.length - 1}
                />
              ))}
            </div>
            <div className={`${BODY} mt-14 max-w-2xl`}>
              <p>
                Qualification is a conversation, not a verdict. Some submissions become
                mandates; some become confidential consultations that help an owner decide; and
                some end where the honest answer is that Murivest Group Ltd is not the right fit
                for the asset in view. What every submission receives is a plain answer either
                way, and the plain answer is part of the service rather than a substitute for
                it.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IV — HOW INFORMATION IS HANDLED
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Confidentiality</Eyebrow>
              <h2 className={H2}>How information is handled</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                A submission is treated as confidential from the moment it arrives. It is used
                to assess the enquiry and for nothing else: no asset is published, no listing
                created and no approach made to any party without written instruction from the
                owner. The details provided through the form are read by the team assessing the
                enquiry, and the discipline around them is the one described across this section
                — disclosure is deliberate, decided in advance and matched to the owner’s
                objectives.
              </p>
              <p>
                Where a submission develops into a deeper conversation, the instruments change
                with it. Confidential documents — leases, accounts, title papers — move only
                under a confidentiality agreement, which sets what may be shared, with whom and
                for what purpose. Where an engagement follows, KYC and AML verification is
                completed; the same standard Murivest Group Ltd applies to its own clients
                applies to the counterparties a disposal will later meet, and the checks run in
                both directions because the protections are mutual.
              </p>
              <p>
                Nothing in this page promises absolute silence, because no honest process could.
                What it offers is the standard the rest of this section describes: control over
                what is disclosed, to whom and when, beginning before the first conversation and
                continuing through any engagement that follows.
              </p>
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
                Where a submission becomes an instruction, the process continues as the{' '}
                <Link
                  href="/united-kingdom/sell"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  sell section
                </Link>{' '}
                describes it: asset assessment, positioning, market analysis and controlled
                marketing, with each stage completing before the next begins. The asset-class
                pages —{' '}
                <Link
                  href="/united-kingdom/sell/commercial-property"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  commercial property
                </Link>
                ,{' '}
                <Link
                  href="/united-kingdom/sell/investment-property"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  investment property
                </Link>
                ,{' '}
                <Link
                  href="/united-kingdom/sell/office-building"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  office building
                </Link>
                ,{' '}
                <Link
                  href="/united-kingdom/sell/retail-investment"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  retail investment
                </Link>{' '}
                and{' '}
                <Link
                  href="/united-kingdom/sell/industrial-property"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  industrial property
                </Link>{' '}
                — describe how the process adapts to each kind of asset.
              </p>
              <p>
                Where an owner prefers to talk before submitting anything in writing, the{' '}
                <Link
                  href="/united-kingdom/sell/confidential-consultation"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  confidential consultation
                </Link>{' '}
                route exists for exactly that: a private conversation before any instruction,
                without obligation on either side. Owners weighing the disposal service itself
                may read the{' '}
                <Link
                  href="/united-kingdom/services/disposal-advisory"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  disposal advisory service
                </Link>{' '}
                page, and general questions are answered through the{' '}
                <Link
                  href="/united-kingdom/contact"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  contact page
                </Link>
                .
              </p>
              <p>
                Whichever route is taken, the sequence is the same at its core: the asset is
                read on evidence, the owner’s objectives are stated plainly, and the work
                proceeds only where an instruction, recorded in writing, authorises it. A
                submission that leads nowhere costs the owner a few minutes; one that leads to a
                well-run disposal begins here.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VI — FAQ
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-4">
                <Eyebrow>Questions</Eyebrow>
                <h2 className={H2}>Frequently asked questions</h2>
              </div>
              <div className="lg:col-span-8">
                {FAQS.map((faq) => (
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

        {/* ═════════════════════════════════════════════════════════
            RELATED PAGES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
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
