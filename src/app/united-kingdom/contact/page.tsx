import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/contact';
const PAGE_NAME = 'Contact Murivest United Kingdom';

const FORM_ACTION = '/api/contact'; // Integration point: point this at the existing enquiry endpoint used elsewhere on the site

export const metadata: Metadata = {
  title: 'Contact Murivest United Kingdom | Murivest Group Ltd',
  description: 'Contact the Murivest Group Ltd United Kingdom desk in London. General enquiries, consultations, registration and mandate conversations, handled confidentially.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/contact' },
  openGraph: {
    title: 'Contact Murivest United Kingdom | Murivest Group Ltd',
    description: 'Contact the Murivest Group Ltd United Kingdom desk in London. General enquiries, consultations, registration and mandate conversations, handled confidentially.',
    url: 'https://murivest.com/united-kingdom/contact',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Murivest United Kingdom | Murivest Group Ltd',
    description: 'Contact the Murivest Group Ltd United Kingdom desk in London. General enquiries, consultations, registration and mandate conversations, handled confidentially.',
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
      { '@type': 'ListItem', position: 3, name: 'Contact', item: `${SITE_URL}${PAGE_PATH}` },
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
const DESK_ROWS: { k: string; v: string }[] = [
  { k: 'Desk', v: 'United Kingdom desk — London' },
  { k: 'Office address', v: 'Confirmed office details are published on the main site' },
  { k: 'Coverage', v: 'England, Wales, Scotland and Northern Ireland' },
  { k: 'Meetings', v: 'Arranged at confirmation, in person or remotely' },
];

const MANIFESTO: { title: string; desc: string }[] = [
  {
    title: 'One desk, one reply',
    desc: 'Enquiries reach the desk itself rather than a general inbox, and the reply comes from the person who will carry the matter forward.',
  },
  {
    title: 'Verification before disclosure',
    desc: 'Any engagement that follows begins with KYC and AML verification — identity, authority and source of funds.',
  },
  {
    title: 'Mandate-only engagement',
    desc: 'Nothing in the early exchange commits either party; engagements are accepted by mandate, deliberately.',
  },
];

const ENQUIRY_STAGES: { title: string; desc: string }[] = [
  {
    title: 'Receipt',
    desc: 'The enquiry is read by the desk and acknowledged, with any immediate questions asked in the first reply.',
  },
  {
    title: 'Understanding the requirement',
    desc: 'A short conversation settles what is sought, the jurisdiction it sits in and the constraints around it.',
  },
  {
    title: 'Verification',
    desc: 'Where an engagement is in view, KYC and AML verification is completed before any disclosure beyond the public site.',
  },
  {
    title: 'Mandate definition',
    desc: 'The requirement is written down and agreed, and only then does the work of the mandate begin.',
  },
];

const RELATED: { tag: string; title: string; desc: string; href: string }[] = [
  {
    tag: 'Consultation',
    title: 'Book consultation',
    desc: 'A confidential consultation in person, by video call or by telephone.',
    href: '/united-kingdom/book-consultation',
  },
  {
    tag: 'Information',
    title: 'Request information',
    desc: 'What material is available, who is eligible and how disclosure works.',
    href: '/united-kingdom/request-information',
  },
  {
    tag: 'Registration',
    title: 'Register interest',
    desc: 'The confidential first step for clients establishing a relationship with the desk.',
    href: '/united-kingdom/register-interest',
  },
  {
    tag: 'Questions',
    title: 'Frequently asked questions',
    desc: 'The questions the desk answers most often, grouped and answered directly.',
    href: '/united-kingdom/faq',
  },
  {
    tag: 'Mandate',
    title: 'Acquisition mandate',
    desc: 'How a written requirement becomes an instruction and the search begins.',
    href: '/united-kingdom/acquisition-mandate',
  },
  {
    tag: 'Legal',
    title: 'Regulatory disclosures',
    desc: 'What the firm does, what it does not do, and the boundaries of engagement.',
    href: '/united-kingdom/legal/regulatory-disclosures',
  },
  {
    tag: 'Investor Suite',
    title: 'Investor Suite',
    desc: 'The working environment for registered and verified clients of the desk.',
    href: '/united-kingdom/investor',
  },
];

export default function ContactPage() {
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
              <span className="text-white/80">Contact</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Contact</Eyebrow>
              <h1 className={H1}>Contact Murivest United Kingdom</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Contact is the start of every engagement with Murivest Group Ltd in the
                United Kingdom — a conversation before any commitment, received by the
                desk and answered by the desk.
              </p>
            </div>
            <div className="hero-reveal-delayed mt-10 flex flex-wrap gap-4">
              <a href="#enquiry-form" className={BTN_ON_DARK}>
                Send an enquiry
              </a>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            DARK MANIFESTO — conversation before commitment
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>The United Kingdom desk</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl italic`}>
              A conversation before a commitment, and verification before disclosure.
            </h2>
            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  This page sets out where the desk sits, the channels through which it
                  can be reached, and what follows an enquiry. For a general question,
                  the enquiry form below is the direct route.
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
            I — THE UNITED KINGDOM DESK
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>The desk</Eyebrow>
              <h2 className={H2}>The United Kingdom desk</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                Murivest Group Ltd maintains a United Kingdom desk in London, from which the firm’s commercial real estate services — brokerage, property and asset management, and investment property services — are delivered across England, Wales, Scotland and Northern Ireland. The desk receives enquiries, arranges consultations and carries engagements from first conversation through verification to mandate.
              </p>
              <p>
                The desk’s confirmed office details are published on the main site rather than duplicated here, and full postal and visiting details are shared directly once a consultation or meeting is confirmed. Until then, the desk is reached through the channels set out below, all of which arrive at the same place.
              </p>
              <p>
                The desk serves a wide register of clients: private individuals buying a home or an investment, commercial occupiers taking or surrendering space, investors and portfolio holders, and institutions and family offices working at mandate scale. The conversation is the same in each case — what is sought, stated plainly, and worked from there.
              </p>
            </div>
            <KVTable rows={DESK_ROWS} className="mt-14" />
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            II — HOW TO REACH THE DESK
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Channels</Eyebrow>
              <h2 className={H2}>How to reach the desk</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                There are four ways to begin, and the right one depends on what is already formed. A general enquiry — a question, a property, a first conversation — arrives through the enquiry form below. A consultation with a defined subject can be booked directly through the <Link href="/united-kingdom/book-consultation" className={INLINE_LINK}>consultation</Link> page, which also lets the client choose the format. Where the relationship should come before the requirement, the <Link href="/united-kingdom/register-interest" className={INLINE_LINK}>register-interest</Link> route opens it confidentially.
              </p>
              <p>
                Where the interest is in specific material — documents, briefs or detail beyond the public site — the <Link href="/united-kingdom/request-information" className={INLINE_LINK}>request-information</Link> route states what is sought and the desk confirms what can be shared and on what basis. Registered and verified clients additionally work through the <Link href="/united-kingdom/investor" className={INLINE_LINK}>Investor Suite</Link>, the working environment for engagements once access has been arranged.
              </p>
              <p>
                Whichever route is taken, the enquiry reaches the desk itself rather than a general inbox, and the reply comes from the person who will carry the matter forward.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            III — THE ENQUIRY FORM
        ═════════════════════════════════════════════════════════ */}
        <section id="enquiry-form" className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-5">
                <Eyebrow>Enquiry</Eyebrow>
                <h2 className={H2}>The enquiry form</h2>
                <div className={`${BODY} mt-8 max-w-xl space-y-6`}>
                  <p>
                    The form below is the direct route to the desk. A name, an email address and a line about the subject are enough to begin; the enquiry-type selector simply helps the desk route the matter to the right person first time. Anything sensitive can be left for the conversation itself — the form is a beginning, not a disclosure exercise.
                  </p>
                </div>
              </div>
              <div className="lg:col-span-7">
                <div className="border border-[#E5E2DC] bg-white p-8 lg:p-10">
                  <p className={`${jost.className} text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]`}>
                    The enquiry
                  </p>
                  <form action={FORM_ACTION} method="POST" className="mt-8 space-y-7">
                    <div>
                      <label htmlFor="contact-name" className={LABEL_CLASS}>
                        Full name
                      </label>
                      <input
                        type="text"
                        id="contact-name"
                        name="name"
                        autoComplete="name"
                        className={FIELD_CLASS}
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className={LABEL_CLASS}>
                        Email
                      </label>
                      <input
                        type="email"
                        id="contact-email"
                        name="email"
                        autoComplete="email"
                        className={FIELD_CLASS}
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className={LABEL_CLASS}>
                        Phone (optional)
                      </label>
                      <input
                        type="tel"
                        id="contact-phone"
                        name="phone"
                        autoComplete="tel"
                        className={FIELD_CLASS}
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-type" className={LABEL_CLASS}>
                        Enquiry type
                      </label>
                      <select id="contact-type" name="enquiry_type" className={FIELD_CLASS}>
                        <option value="">Select an enquiry type</option>
                        <option value="General enquiry">General enquiry</option>
                        <option value="Buying">Buying</option>
                        <option value="Renting or leasing">Renting or leasing</option>
                        <option value="Selling">Selling</option>
                        <option value="Investment">Investment</option>
                        <option value="Research request">Research request</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="contact-message" className={LABEL_CLASS}>
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={8}
                        className={FIELD_CLASS}
                      ></textarea>
                    </div>
                    <button type="submit" className={`${BTN_PRIMARY} w-full`}>
                      Submit enquiry
                    </button>
                  </form>
                  <p className="tnr mt-6 text-[12px] leading-[1.8] text-[#5A5A5A]">
                    This form posts to the site’s enquiry endpoint and is read by the United Kingdom desk. Enquiries are answered by the desk in the order received; matters that need research or internal review may take longer, and no fixed response time is stated or promised. Any engagement that follows begins with KYC and AML verification — identity, authority and source of funds — completed before work begins. Details of how enquiry information is handled are set out in the <Link href="/united-kingdom/legal/privacy-policy" className={INLINE_LINK}>privacy policy</Link>, and the boundaries of engagement are stated on the <Link href="/united-kingdom/legal/regulatory-disclosures" className={INLINE_LINK}>regulatory disclosures</Link> page.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IV — WHAT TO EXPECT AFTER AN ENQUIRY
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Expectations</Eyebrow>
              <h2 className={H2}>What to expect after an enquiry</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                The first reply comes from the desk, and it does two things: it confirms the enquiry has been read by a person, and it asks the questions needed to understand the matter properly. Where the subject points to a service track — acquisition, disposal, management or a research request — the reply will name the person who handles it and the material that would move things forward.
              </p>
              <p>
                If the conversation matures into work, the sequence is the one described across this site: a written requirement, KYC and AML verification, then mandate definition. Verification comes before any disclosure beyond the public site, which protects both sides and is standard across institutional real estate. Nothing in the early exchange commits either party; engagements are accepted by mandate, deliberately.
              </p>
              <p>
                Where an enquiry falls outside what the desk does — matters requiring regulated financial advice, for instance, or pooled-vehicle participation the firm does not offer — the reply will say so plainly and, where possible, point to the kind of professional who does handle it. The regulatory disclosures page states these boundaries in advance.
              </p>
              <p>
                For orientation before the first reply arrives, the sequence below is what a normal enquiry follows from receipt to, where it goes that far, instruction:
              </p>
            </div>
            <div className="mt-14">
              {ENQUIRY_STAGES.map((s, i) => (
                <IndexRow
                  key={s.title}
                  n={i + 1}
                  title={s.title}
                  desc={s.desc}
                  last={i === ENQUIRY_STAGES.length - 1}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            V — CONFIDENTIALITY AND DATA
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Confidentiality</Eyebrow>
              <h2 className={H2}>Confidentiality and data</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                An enquiry tells the desk something private: that a client is considering a transaction, and what shape it takes. That fact is treated as the client’s own. Enquiry content is used to respond and, where an engagement follows, to carry the matter forward — it is not shared with the market, added to any circulation list, or published in any form. The same discipline governs the engagement itself, and it does not relax for scale.
              </p>
              <p>
                Personal data supplied through the form is handled under the framework described in the <Link href="/united-kingdom/legal/privacy-policy" className={INLINE_LINK}>privacy policy</Link>: collected for the purpose of responding, retained no longer than necessary, and processed under UK GDPR and the Data Protection Act 2018. The rights described there — access, correction, erasure and objection — are exercised through the desk.
              </p>
              <p>
                Verification is part of confidentiality rather than an exception to it. KYC and AML checks exist so the desk knows who it is speaking with before anything confidential is exchanged, which is what allows owners to authorise discrete introductions and clients to state requirements openly.
              </p>
              <p>
                Confidentiality also shapes what the desk asks for. An enquiry does not need a full financial position attached to it, and none is requested at this stage; what is needed is enough to route the matter and begin the conversation properly.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VI — THE ENGAGEMENT LEAD
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Engagement lead</Eyebrow>
              <h2 className={H2}>The engagement lead</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl`}>
              <p>
                Enquiries to the United Kingdom desk are received by the engagement lead, who carries a matter from first reply through verification, mandate definition and, where instructed, the engagement itself:
              </p>
            </div>
            <div className="mt-14 max-w-2xl border border-[#E5E2DC] bg-white p-8 lg:p-10">
              <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]">
                Engagement lead — United Kingdom desk
              </p>
              <h3 className={`${SEASONS} mt-4 mb-4 text-[1.15rem] leading-[1.3] text-[#2C2C2C]`}>
                [Name]
              </h3>
              <p className="tnr text-[13px] leading-[1.8] text-[#5A5A5A]">
                Receives enquiries and leads engagement across the United Kingdom desk — first response, qualification, mandate definition and reporting. Profiles are published as appointments are confirmed. In the meantime, the desk receives enquiries through this page, the <Link href="/united-kingdom/register-interest" className={INLINE_LINK}>register-interest</Link> route and the <Link href="/united-kingdom/book-consultation" className={INLINE_LINK}>consultation</Link> page.
              </p>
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
