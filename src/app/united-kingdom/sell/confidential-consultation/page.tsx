import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/sell/confidential-consultation';
const PAGE_NAME = 'Confidential Consultation';
const FORM_ACTION = '/api/contact'; // Integration point: point this at the existing enquiry endpoint used elsewhere on the site

export const metadata: Metadata = {
  title: 'Confidential Consultation | Murivest United Kingdom',
  description: 'A confidential consultation on selling property with Murivest Group Ltd — what it involves, who attends, what to have ready and the steps that follow.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/sell/confidential-consultation' },
  openGraph: {
    title: 'Confidential Consultation | Murivest United Kingdom',
    description: 'A confidential consultation on selling property with Murivest Group Ltd — what it involves, who attends, what to have ready and the steps that follow.',
    url: 'https://murivest.com/united-kingdom/sell/confidential-consultation',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Confidential Consultation | Murivest United Kingdom',
    description: 'A confidential consultation on selling property with Murivest Group Ltd — what it involves, who attends, what to have ready and the steps that follow.',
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
const PRINCIPLES: { title: string; desc: string }[] = [
  {
    title: 'No valuation',
    desc: 'It does not produce a valuation — views on price belong to the pricing guidance process, built on evidence and stated with assumptions, and a first conversation produces none of them.',
  },
  {
    title: 'No commitment',
    desc: 'It does not commit the owner: nothing discussed becomes an instruction, and nothing happens to the asset without a mandate recorded in writing.',
  },
  {
    title: 'No publicity',
    desc: 'It does not create publicity — the conversation is not recorded in any market-facing form, and the fact of it stays between the parties.',
  },
];

const WHAT_TO_BRING: { k: string; v: string }[] = [
  {
    k: 'Title documents',
    v: 'The title documents evidencing the interest held.',
  },
  {
    k: 'Lease schedule',
    v: 'The lease or tenancy schedule with its terms and breaks.',
  },
  {
    k: 'Income statements',
    v: 'The income statements behind the rent.',
  },
  {
    k: 'Service charge',
    v: 'The service charge accounts.',
  },
  {
    k: 'Compliance',
    v: 'Any compliance certificates and reports the asset carries.',
  },
];

const RELATED: { tag: string; title: string; desc: string; href: string }[] = [
  {
    tag: 'Sell section',
    title: 'Submit property',
    desc: 'The formal first step: submit an asset for disposal consideration.',
    href: '/united-kingdom/sell/submit-property',
  },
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
    tag: 'Services',
    title: 'Disposal advisory service',
    desc: 'The service track behind a disposal instruction, described in the services section.',
    href: '/united-kingdom/services/disposal-advisory',
  },
  {
    tag: 'Engagement',
    title: 'Contact',
    desc: 'The general enquiry route for questions that do not need a meeting.',
    href: '/united-kingdom/contact',
  },
  {
    tag: 'Engagement',
    title: 'Frequently asked questions',
    desc: 'Site-wide answers on engagements, verification and how Murivest works.',
    href: '/united-kingdom/faq',
  },
  {
    tag: 'Legal',
    title: 'Regulatory disclosures',
    desc: 'The boundaries of the engagement — mandate-only, KYC/AML verified, no pooled capital.',
    href: '/united-kingdom/legal/regulatory-disclosures',
  },
];

const FAQS = [
  {
    question: 'Is the consultation really confidential?',
    answer:
      'The conversation is held between the owner’s party and a single engagement lead, it is not recorded in any market-facing form, and the fact of it stays between the parties. As the conversation deepens, confidential documents move only under a confidentiality agreement that sets what may be shared, with whom and for what purpose. What no process can promise is absolute silence in perpetuity; what this one offers is control — disclosure that is deliberate, decided in advance and matched to the owner’s objectives.',
  },
  {
    question: 'Will I receive a valuation?',
    answer:
      'No informal valuation is given in a consultation, and none should be expected from one. The conversation describes what a disposal would involve and what evidence it would need. Views on price belong to the pricing guidance process, built on comparables and stated with their assumptions; where a formal valuation is required, it is obtained from the appropriate professional and stated explicitly with its basis, purpose and limitations.',
  },
  {
    question: 'What if I decide not to proceed?',
    answer:
      'Then the consultation ends and nothing follows. Nothing discussed becomes an instruction, no documents are retained in any market-facing form, and the owner owes nothing. Many consultations are used precisely for this: understanding what preparation a future disposal would need, and returning when the records are in order. The absence of obligation is not a courtesy at the edges of the process — it is the design of it.',
  },
];

export default function ConfidentialConsultationPage() {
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
              <span className="text-white/80">Confidential consultation</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Sell</Eyebrow>
              <h1 className={H1}>Confidential Consultation</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                A confidential consultation is a private conversation with Murivest Group Ltd
                about a property an owner is considering selling — held before any instruction,
                without obligation on either side.
              </p>
            </div>
            <div className="hero-reveal-delayed mt-10 flex flex-wrap gap-4">
              <a href="#consultation-request" className={BTN_ON_DARK}>
                Request a consultation
              </a>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            DARK MANIFESTO — owner-side principles
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Private, by design</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl italic`}>
              Discretion is not silence; it is control over what is disclosed, to whom, and
              when.
            </h2>
            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  Nothing is published, nothing is marketed, and nothing discussed forms a
                  valuation.
                </p>
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  The purpose is to establish, in confidence, what the asset is and what a
                  disposal would involve.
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
            I — WHAT A CONFIDENTIAL CONSULTATION INVOLVES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>The conversation</Eyebrow>
              <h2 className={H2}>What a confidential consultation involves</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                A confidential consultation is a structured conversation, not a pitch. It covers
                the asset — what it is, the interest held, the income it produces and the
                condition it stands in; the ownership — who holds it, in what structure and with
                what constraints; and the objective — what the owner wants a disposal to achieve
                and over what horizon. Murivest Group Ltd reads that position and describes what
                a disposal would involve: the stages, the preparation the records will need and
                the decisions that sit with the owner at each point.
              </p>
              <p>
                Three things the consultation does not do are stated as plainly as what it does.
                It does not produce a valuation — views on price belong to the pricing guidance
                process, built on evidence and stated with assumptions, and a first conversation
                produces none of them. It does not commit the owner: nothing discussed becomes
                an instruction, and nothing happens to the asset without a mandate recorded in
                writing. And it does not create publicity — the conversation is not recorded in
                any market-facing form, and the fact of it stays between the parties.
              </p>
              <p>
                What the consultation gives the owner is an honest reading, early. Most owners
                carry questions they cannot ask in public — whether the asset would sell at all
                in the current market, what preparation it would need, what the process would
                expose. A consultation is where those questions are asked and answered on the
                record, before any decision is made rather than after one.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            II — WHO ATTENDS, AND HOW IT IS ARRANGED
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Attendance</Eyebrow>
              <h2 className={H2}>Who attends, and how it is arranged</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                On the owner’s side, attendance is a matter of choice rather than protocol. Some
                owners attend alone; some bring a solicitor, an accountant or a family member
                whose view they trust; trustees and directors bring their advisers as their
                governance requires. The conversation is the owner’s, and whoever the owner
                needs present is welcome — the only request is that the person attending can
                speak to the ownership and the objective, so the conversation works from facts
                rather than from summaries.
              </p>
              <p>
                On Murivest Group Ltd’s side, a single engagement lead attends — one person,
                senior enough to speak for the firm, and the same person who would carry the
                instruction if one followed. Continuity is deliberate: the conversation is
                confidential, and keeping it to one counterpart is part of keeping it quiet.
              </p>
            </div>
            <div className="mt-14 max-w-xl border border-[#E5E2DC] bg-white p-8 lg:p-10">
              <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]">
                Engagement lead — United Kingdom
              </p>
              <p className={`${SEASONS} mt-4 mb-4 text-[1.15rem] leading-[1.3] text-[#2C2C2C]`}>
                Mark Muriithi
              </p>
              <p className="tnr text-[13px] leading-[1.8] text-[#5A5A5A]">
                An engagement lead is appointed to each consultation. Profiles are published as
                appointments are confirmed.
              </p>
            </div>
            <div className={`${BODY} mt-14 max-w-3xl space-y-6`}>
              <p>
                Arrangements follow the owner’s preference rather than the firm’s convenience. A
                consultation can be held at the owner’s premises, at Murivest Group Ltd’s
                offices, or remotely by whatever channel the owner is comfortable with; it can
                be scheduled outside business hours where discretion requires it, and it can
                begin with a short call before any meeting is arranged at all. The substance is
                unchanged by the setting — the same reading, the same honesty, the same absence
                of obligation.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            III — DOCUMENTATION, AND WHAT TO HAVE READY
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Preparation</Eyebrow>
              <h2 className={H2}>Documentation, and what to have ready</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                No documents are required for a first consultation, and an owner should not
                delay one in order to prepare them. The conversation works from what the owner
                knows: the asset, the interest held, the income as it is currently understood
                and the timing in view. Where the records are incomplete, that is a finding
                rather than a failing — knowing what is missing is part of knowing what a
                disposal would need.
              </p>
              <p>
                For owners who prefer to bring material, a short list answers most questions the
                conversation will raise:
              </p>
            </div>
            <KVTable rows={WHAT_TO_BRING} className="mt-14" />
            <div className={`${BODY} mt-14 max-w-3xl space-y-6`}>
              <p>
                Anything sensitive can wait — documents move only where an owner chooses to
                share them, and under a confidentiality agreement once the conversation deepens.
                Nothing brought to a consultation is circulated or recorded in any market-facing
                form.
              </p>
              <p>
                Which jurisdiction: England, Wales, Scotland and Northern Ireland each carry
                their own property law, tenure regime and transaction tax framework, and the
                jurisdiction that governs the asset shapes what a disposal would involve — the
                documentation, the process and the taxes around it. The consultation establishes
                which law applies to the asset in question early, so that what follows rests on
                the right framework rather than on a general description.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IV — NEXT STEPS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Afterwards</Eyebrow>
              <h2 className={H2}>Next steps</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                A consultation ends with options rather than a conclusion, and the options are
                the owner’s. Where the conversation points toward a sale, the natural next step
                is a formal submission — the{' '}
                <Link
                  href="/united-kingdom/sell/submit-property"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  submit property
                </Link>{' '}
                page describes what to provide — after which the process runs as the{' '}
                <Link
                  href="/united-kingdom/sell"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  sell section
                </Link>{' '}
                sets out: assessment, positioning, marketing under control, and transaction
                coordination to completion. Where the owner wants the service itself described
                first, the{' '}
                <Link
                  href="/united-kingdom/services/disposal-advisory"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  disposal advisory service
                </Link>{' '}
                page sets out the track in the services section.
              </p>
              <p>
                Where the honest reading is that a disposal is not, for now, the right move, the
                consultation ends there — and that is a legitimate outcome, not a failed one.
                Several owners use the consultation to understand what preparation would make a
                future disposal stronger, and return when the records are in order. Nothing is
                owed in the interim, and nothing is arranged to remind anyone otherwise.
              </p>
              <p>
                Questions that do not need a meeting — general enquiries about the process, the
                sections or the service — are answered through the{' '}
                <Link
                  href="/united-kingdom/contact"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  contact page
                </Link>
                . For everything else, the request below begins the same way every consultation
                does: privately, without obligation, and on the facts.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            V — REQUESTING A CONSULTATION
        ═════════════════════════════════════════════════════════ */}
        <section
          id="consultation-request"
          className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]"
        >
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-5">
                <Eyebrow>The request</Eyebrow>
                <h2 className={H2}>Requesting a consultation</h2>
                <div className={`${BODY} mt-8 max-w-xl space-y-6`}>
                  <p>
                    The request asks for the minimum needed to arrange a conversation, and
                    nothing more.
                  </p>
                </div>
              </div>
              <div className="lg:col-span-7">
                <div className="border border-[#E5E2DC] bg-white p-8 lg:p-10">
                  <p className={`${jost.className} text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]`}>
                    The request
                  </p>
                  <form action={FORM_ACTION} method="POST" className="mt-8 space-y-7">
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
                        Phone (optional)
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
                        Message (optional)
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={6}
                        placeholder="Whatever context the owner chooses to give — an asset, an objective, a timing"
                        className={FIELD_CLASS}
                      ></textarea>
                    </div>
                    <button type="submit" className={`${BTN_PRIMARY} w-full`}>
                      Request a consultation
                    </button>
                  </form>
                  <p className="tnr mt-6 text-[12px] leading-[1.8] text-[#5A5A5A]">
                    This form posts to /api/contact — the existing enquiry endpoint used by the
                    enquiry forms elsewhere on this site — and no new backend is created by this
                    page. Requests are read by Murivest Group Ltd and used solely to arrange the
                    consultation; no asset is published and no approach is made without written
                    instruction. Where an engagement follows, KYC and AML verification is
                    completed first. A request is not an instruction, and a consultation is not
                    a valuation; formal advice will be explicitly stated with its basis, purpose
                    and limitations.
                  </p>
                </div>
              </div>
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
