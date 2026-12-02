import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/invest/off-market';
const PAGE_NAME = 'Off-Market Property Investment in the United Kingdom';

export const metadata: Metadata = {
  title: 'Off-Market Property Investment in the United Kingdom | Murivest',
  description: 'How Murivest Group Ltd sources and presents off-market UK property engagements — sourcing, disclosure controls, KYC/AML verification and the Investor Suite.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/invest/off-market' },
  openGraph: {
    title: 'Off-Market Property Investment in the United Kingdom | Murivest',
    description: 'How Murivest Group Ltd sources and presents off-market UK property engagements — sourcing, disclosure controls, KYC/AML verification and the Investor Suite.',
    url: 'https://murivest.com/united-kingdom/invest/off-market',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Off-Market Property Investment in the United Kingdom | Murivest',
    description: 'How Murivest Group Ltd sources and presents off-market UK property engagements — sourcing, disclosure controls, KYC/AML verification and the Investor Suite.',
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
      { '@type': 'Question', name: 'What makes a transaction off-market?', acceptedAnswer: { '@type': 'Answer', text: 'An owner chooses to proceed without a public campaign and authorises a discrete introduction to a qualified counterparty. Murivest Group Ltd presents an engagement off-market only where the owner has explicitly authorised it, and the authorisation is recorded before any approach is made.' } },
      { '@type': 'Question', name: 'Will I see the owner’s name or the confidential pricing?', acceptedAnswer: { '@type': 'Answer', text: 'No. Owner identity is disclosed only when the owner has agreed to be named, and internal pricing, reserve positions and terms under negotiation remain private to the parties. The open site shows only the fact that an authorised engagement exists.' } },
      { '@type': 'Question', name: 'How do I gain access to off-market engagements?', acceptedAnswer: { '@type': 'Answer', text: 'Verification comes first. KYC and AML checks are completed before any introduction, and engagement runs through the acquisition mandate or the register-interest route. Registered clients receive fuller access through the Investor Suite.' } },
      { '@type': 'Question', name: 'Does off-market mean a better price?', acceptedAnswer: { '@type': 'Answer', text: 'Not automatically. A smaller audience can reduce competition, but it also provides fewer comparables and a thinner market test. The same underwriting discipline applies as on the open market, and nothing about outcome is guaranteed.' } },
      { '@type': 'Question', name: 'Who may be introduced off-market?', acceptedAnswer: { '@type': 'Answer', text: 'Verified counterparties only. KYC and AML verification is completed before any introduction, and introductions are made to clients whose mandate matches the engagement — an owner’s authorisation is not a general invitation.' } },
      { '@type': 'Question', name: 'Which jurisdictions does the off-market practice cover?', acceptedAnswer: { '@type': 'Answer', text: 'Murivest Group Ltd provides commercial real estate services across the United Kingdom, and an off-market engagement follows the law of the nation the asset sits in. England, Wales, Scotland and Northern Ireland each maintain their own property law, registration framework and transaction tax regime, so jurisdiction-specific points are confirmed during the engagement.' } },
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

/* ─── PAGE CONTENT ────────────────────────────────────────────── */
const RAIL = [
  {
    title: 'Authorisation first',
    desc: 'Only engagements the owner has explicitly authorised for discrete introduction are presented, and the authorisation is recorded before any approach is made.',
  },
  {
    title: 'Owner identity protected',
    desc: 'Owner identity is not published. An introduction names the owner only when the owner has agreed to be named.',
  },
  {
    title: 'Verified counterparties only',
    desc: 'Introductions are made to verified counterparties only, and verification is completed before disclosure, not after.',
  },
];

const CONTROLS = [
  { k: 'Authorisation', v: 'Only engagements the owner has explicitly authorised for discrete introduction are presented, and the authorisation is recorded before any approach is made.' },
  { k: 'Ownership', v: 'Owner identity is not published. An introduction names the owner only when the owner has agreed to be named.' },
  { k: 'Pricing', v: 'Internal pricing, reserve positions and terms under negotiation remain private to the parties.' },
  { k: 'Publication', v: 'The open site shows the fact of an authorised engagement and its broad category; it does not show the asset’s confidential detail.' },
  { k: 'Counterparties', v: 'Introductions are made to verified counterparties only, and verification is completed before disclosure, not after.' },
  { k: 'Records', v: 'Authorisations, introductions and disclosures are recorded, so the provenance of every presentation can be traced.' },
];

const FAQS: { question: string; answer: React.ReactNode }[] = [
  {
    question: 'What makes a transaction off-market?',
    answer: (
      <>An owner chooses to proceed without a public campaign and authorises a discrete introduction to a qualified counterparty. Murivest Group Ltd presents an engagement off-market only where the owner has explicitly authorised it, and the authorisation is recorded before any approach is made.</>
    ),
  },
  {
    question: 'Will I see the owner’s name or the confidential pricing?',
    answer: (
      <>No. Owner identity is disclosed only when the owner has agreed to be named, and internal pricing, reserve positions and terms under negotiation remain private to the parties. The open site shows only the fact that an authorised engagement exists.</>
    ),
  },
  {
    question: 'Who may be introduced off-market?',
    answer: (
      <>Verified counterparties only. KYC and AML verification is completed before any introduction, and introductions are made to clients whose mandate matches the engagement — an owner’s authorisation is not a general invitation. The{' '}
      <Link href="/united-kingdom/invest/institutional-investors" className={LINK_LIGHT}>institutional investors</Link>{' '}
      page describes qualification for institutions and private clients.</>
    ),
  },
  {
    question: 'How do I gain access to off-market engagements?',
    answer: (
      <>Verification comes first. KYC and AML checks are completed before any introduction, and engagement runs through the{' '}
      <Link href="/united-kingdom/acquisition-mandate" className={LINK_LIGHT}>acquisition mandate</Link>{' '}
      or the{' '}
      <Link href="/united-kingdom/register-interest" className={LINK_LIGHT}>register-interest</Link>{' '}
      route. Registered clients receive fuller access through the{' '}
      <Link href="/united-kingdom/investor" className={LINK_LIGHT}>Investor Suite</Link>.</>
    ),
  },
  {
    question: 'Does off-market mean a better price?',
    answer: (
      <>Not automatically. A smaller audience can reduce competition, but it also provides fewer comparables and a thinner market test. The same underwriting discipline applies as on the open market, and nothing about outcome is guaranteed.</>
    ),
  },
  {
    question: 'Which jurisdictions does the off-market practice cover?',
    answer: (
      <>Murivest Group Ltd provides commercial real estate services across the United Kingdom, and an off-market engagement follows the law of the nation the asset sits in. England, Wales, Scotland and Northern Ireland each maintain their own property law, registration framework and transaction tax regime, so jurisdiction-specific points are confirmed during the engagement.</>
    ),
  },
];

const RELATED: { title: string; desc: string; href: string }[] = [
  {
    title: 'Investor Suite',
    desc: 'Registered access to off-market engagements, documents and investment briefs.',
    href: '/united-kingdom/investor',
  },
  {
    title: 'Institutional investors',
    desc: 'Mandate structures, qualification and engagement for family offices, private banks and institutions.',
    href: '/united-kingdom/invest/institutional-investors',
  },
  {
    title: 'Opportunities',
    desc: 'How live and near-term engagements are presented to registered clients.',
    href: '/united-kingdom/invest/opportunities',
  },
  {
    title: 'Off-market listings',
    desc: 'The public record of authorised off-market engagements, showing the fact and not the detail.',
    href: '/united-kingdom/listings/off-market',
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

export default function OffMarketPage() {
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
              <span className="text-white/80">Off-market</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Invest — Off-market</Eyebrow>
              <h1 className={H1}>Off-Market Property Investment in the United Kingdom</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Off-market property investment is the acquisition of real estate through engagements that never reach the open market — introduced discretely, under the owner’s explicit authorisation, to counterparties whose verification comes first. At Murivest Group Ltd, off-market is a disclosure discipline rather than a marketing label, and the discipline is what this page describes. Nothing confidential is exposed here; what follows is how sourcing, controls, verification and the Investor Suite fit together.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link href="/united-kingdom/register-interest" className={BTN_ON_DARK}>
                  Register interest confidentially
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            DEFINITION (manifesto)
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Definition</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>
              Off-market is a <em className="italic text-[#C9A87C]">disclosure discipline</em>,
              not a private catalogue.
            </h2>

            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#F8F7F4] md:text-2xl`}>
                  What off-market means at Murivest
                </h3>
                <p className="tnr mt-6 text-[14px] leading-[1.95] text-white/75">
                  An off-market engagement at Murivest Group Ltd has one defining feature: the owner has chosen discretion, and has authorised a discrete introduction to a qualified counterparty instead of, or ahead of, a public campaign. The authorisation is recorded before any approach is made, and it defines what may be shown and to whom. Everything else follows from that single act of authorisation — without it there is no off-market engagement, only the idea of one.
                </p>
                <p className="tnr mt-6 text-[14px] leading-[1.95] text-white/75">
                  The term carries no promise about price and no hint of a private catalogue. Off-market simply describes a channel: fewer eyes, a controlled flow of information, and a counterparty invited rather than an audience addressed. The same underwriting discipline applies as on the open market, and the same documents are read before any view is formed.
                </p>
                <p className="tnr mt-6 text-[14px] leading-[1.95] text-white/75">
                  A channel of this kind also asks something of the buyer. Off-market material arrives without the echo of a marketing campaign — no brochure theatre, no competitive noise — and expects analysis in return. Clients who prefer to be sold to find the channel quiet; clients who prefer to read documents find it efficient.
                </p>
                <p className="tnr mt-6 text-[14px] leading-[1.95] text-white/75">
                  For many principals the appeal is quieter than price. A transaction conducted without an audience, an ownership change noticed by the parties rather than by the market, and a family’s position discussed with advisers instead of displayed — these are part of what discretion is for. That aspiration is legitimate, and the process honours it through controls rather than through secrecy for its own sake.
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
            SOURCING
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Sourcing</Eyebrow>
              <h2 className={H2}>How off-market assets are sourced</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Sourcing runs on two routes. The first is owner-initiated: an owner instructs Murivest Group Ltd to introduce the asset discretely, and the engagement is recorded with its authorisation before anyone is approached. The second is search-led: a client mandate defines a written requirement, and the desk works that requirement against owners who have indicated openness to a discreet conversation. In both cases the sequence is the same — authorisation first, introduction second.
                </p>
                <p>
                  What sourcing never does is expose an owner. Requirements are not circulated widely, an owner’s interest is not signalled to the market at large, and a search never becomes a canvass. The value of the channel depends on that restraint, because an owner who fears exposure will simply never open the door.
                </p>
                <p>
                  Timing is part of the restraint as well. An engagement enters the channel when the owner is ready, not when the market is impatient; near-term engagements advance as authorisations and documentation mature, and the{' '}
                  <Link href="/united-kingdom/invest/opportunities" className={LINK_LIGHT}>opportunities</Link>{' '}
                  page explains how such engagements are presented once they are ready to be seen. The pace belongs to the owner, and the discipline protects it.
                </p>
                <p>
                  The public trace of all this is deliberately thin. The{' '}
                  <Link href="/united-kingdom/listings/off-market" className={LINK_LIGHT}>off-market listings</Link>{' '}
                  page publishes only the fact that an authorised engagement exists — a category, a location band and a status — and nothing beyond it. Depth begins where verification begins.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            THE DISCLOSURE CONTROLS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Controls</Eyebrow>
              <h2 className={H2}>The disclosure controls</h2>
              <div className={`${BODY} mt-6`}>
                <p>
                  The controls are the substance of the off-market practice, and they are best described as a set of lines that do not move:
                </p>
              </div>
            </div>

            <KVTable className="mt-14" rows={CONTROLS} />

            <div className={`${BODY} mt-14 max-w-2xl space-y-6`}>
              <p>
                The controls exist for both sides of the table. An owner authorising a discrete introduction is trusting the process with the asset’s most sensitive facts, and a client receiving an introduction is relying on the same process for the accuracy of what is shown. Neither trust is extended to the unverified, which is precisely the point.
              </p>
              <p>
                The controls also answer the question every owner asks first — what the market will see. The answer is nothing beyond the fact of an authorised engagement, and the answer is the same for every engagement, of every size, in every sector. Consistency is what makes the assurance believable.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            KYC AND AML
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Verification</Eyebrow>
              <h2 className={H2}>KYC and AML</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Verification precedes everything. Before any off-market material is discussed, a client completes KYC and AML checks — identity, authority to act, and source of funds — as is standard across institutional real estate. For private clients the source of wealth is examined alongside source of funds. The checks are completed once, not per asset, and they are not abbreviated for anyone.
                </p>
                <p>
                  Verification is also what makes the owner’s authorisation meaningful. An owner asked to admit a discreet counterparty is, in effect, being asked to admit a stranger; the verification regime is what converts that stranger into a known party. Mandate-only engagement follows the same logic: one client, one instruction, no pooled capital, and the client owns any acquired asset outright in its own name or structure.
                </p>
                <p>
                  The verification file is built from primary documents rather than assertions: corporate records for entities, identification for individuals, and banking or transaction evidence for funds. Standards are maintained for the life of the relationship, not only at onboarding, so a material change is re-examined rather than noted. The result is a counterparty an owner can admit with confidence — which is the only kind of counterparty the channel will carry.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            THE INVESTOR SUITE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Access</Eyebrow>
              <h2 className={H2}>The Investor Suite</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Verified clients receive fuller access through the{' '}
                  <Link href="/united-kingdom/investor" className={LINK_LIGHT}>Investor Suite</Link>, where authorised off-market engagements appear alongside their documentation as supplied. The{' '}
                  <Link href="/united-kingdom/invest/opportunities" className={LINK_LIGHT}>opportunities</Link>{' '}
                  page describes how live and near-term material is presented; the Suite is where that material is worked.
                </p>
                <p>
                  Suite access changes the depth of what a client sees, not the rules that govern it. Owner agreement is still required before an identity is named, terms under negotiation are still private, and estimates are still labelled as estimates. Disclosure controls do not relax once a client is inside; they are the reason the client was invited inside at all.
                </p>
                <p>
                  Access is arranged rather than applied for. Registration begins through the{' '}
                  <Link href="/united-kingdom/register-interest" className={LINK_LIGHT}>register-interest</Link>{' '}
                  route or the{' '}
                  <Link href="/united-kingdom/acquisition-mandate" className={LINK_LIGHT}>acquisition mandate</Link>, and KYC and AML verification precedes any access to Suite material. Nothing about the channel is public-facing by design, so the confidential routes are not a formality — they are the door.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            LIMITS AND CONSIDERATIONS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Limits</Eyebrow>
              <h2 className={H2}>Limits and considerations</h2>
              <div className={`${BODY} mt-6 space-y-6`}>
                <p>
                  Discretion cuts both ways, and it is honest to say so. An off-market process attracts fewer eyes, which can reduce competition, but it also provides fewer comparables and a thinner market test; price discovery is weaker precisely because the audience is smaller. The answer is not to pretend otherwise but to underwrite harder — documents first, criteria before price, downside before upside.
                </p>
                <p>
                  The usual exposures remain. Direct property is illiquid, engagements can stall before presentation, estimates can be wrong in either direction, and no income level, yield or outcome is guaranteed. Views on price and yield are views, not formal valuations, and formal advice of any kind is obtained from the appropriate professional and stated with its basis, purpose and limitations.
                </p>
                <p>
                  Jurisdiction matters here as everywhere. England, Wales, Scotland and Northern Ireland each maintain their own property law, land registration and transaction tax regime, and an arrangement that reads one way in one nation may read differently in another. Jurisdiction-specific points are confirmed during transaction work rather than assumed on the page.
                </p>
                <p>
                  None of these limits is a reason to avoid the channel; they are the reasons the discipline exists. A client who reads the documents, sets criteria before price and keeps the downside in view is using the channel as it was designed to be used. The{' '}
                  <Link href="/united-kingdom/invest/strategy" className={LINK_LIGHT}>strategy</Link>{' '}
                  page sets out that discipline in full.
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
