import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/request-information';
const PAGE_NAME = 'Request Information';

const FORM_ACTION = '/api/contact'; // Integration point: point this at the existing enquiry endpoint used elsewhere on the site

export const metadata: Metadata = {
  title: 'Request Information | Murivest United Kingdom',
  description: 'Request information from Murivest Group Ltd. What material is available, who is eligible to receive it, and the confidentiality and verification that precede disclosure.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/request-information' },
  openGraph: {
    title: 'Request Information | Murivest United Kingdom',
    description: 'Request information from Murivest Group Ltd. What material is available, who is eligible to receive it, and the confidentiality and verification that precede disclosure.',
    url: 'https://murivest.com/united-kingdom/request-information',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Request Information | Murivest United Kingdom',
    description: 'Request information from Murivest Group Ltd. What material is available, who is eligible to receive it, and the confidentiality and verification that precede disclosure.',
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
      { '@type': 'ListItem', position: 3, name: 'Request information', item: `${SITE_URL}${PAGE_PATH}` },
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
const MATERIAL_ROWS: { k: string; v: string }[] = [
  { k: 'Open site', v: 'Published listings, services, research and guides — no request needed' },
  { k: 'Engagement detail', v: 'The documents behind a published listing and fuller particulars than a listing page carries' },
  { k: 'Confidential material', v: 'Off-market engagements under owner authorisation, investment briefs and reporting to registered clients through the Investor Suite' },
  { k: 'Never available', v: 'An owner’s identity where the owner has not agreed to disclosure, internal pricing, reserve positions, or terms under negotiation' },
];

const MANIFESTO: { title: string; desc: string }[] = [
  {
    title: 'Genuine, named interest',
    desc: 'Eligibility turns on a genuine, named interest, and the desk shares what the interest supports.',
  },
  {
    title: 'Verification precedes disclosure',
    desc: 'Before engagement-level material leaves the desk, KYC and AML verification is completed.',
  },
  {
    title: 'Plain refusals',
    desc: 'Material is not shared for redistribution, resale or the assembly of third-party datasets; requests that ask for protected material receive a plain refusal without ambiguity.',
  },
];

const RELATED: { tag: string; title: string; desc: string; href: string }[] = [
  {
    tag: 'Investor Suite',
    title: 'Investor Suite',
    desc: 'The working environment where verified clients see engagements, documents and briefs.',
    href: '/united-kingdom/investor',
  },
  {
    tag: 'Registration',
    title: 'Register interest',
    desc: 'The confidential first step — registration, verification and the next stages described.',
    href: '/united-kingdom/register-interest',
  },
  {
    tag: 'Invest',
    title: 'Off-market',
    desc: 'Discreet introductions under owner authorisation, with the disclosure controls explained.',
    href: '/united-kingdom/invest/off-market',
  },
  {
    tag: 'Mandate',
    title: 'Acquisition mandate',
    desc: 'How a written requirement becomes an instruction and the search begins.',
    href: '/united-kingdom/acquisition-mandate',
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
];

export default function RequestInformationPage() {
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
              <span className="text-white/80">Request information</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Confidential routes</Eyebrow>
              <h1 className={H1}>Request Information</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Some material is published on this site, and some is held back until a
                verified counterparty asks for it.
              </p>
            </div>
            <div className="hero-reveal-delayed mt-10 flex flex-wrap gap-4">
              <a href="#request-form" className={BTN_ON_DARK}>
                Submit a request
              </a>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            DARK MANIFESTO — disclosure follows verification
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>Before disclosure</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl italic`}>
              Disclosure follows verification, and confidentiality follows disclosure.
            </h2>
            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  This page describes what information is available from Murivest Group
                  Ltd in the United Kingdom, who is eligible to receive it and how the
                  confidentiality and verification steps work before anything beyond
                  the public site is disclosed.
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
            I — WHAT INFORMATION IS AVAILABLE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Availability</Eyebrow>
              <h2 className={H2}>What information is available</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                The open site carries a substantial record already: published listings across the <Link href="/united-kingdom/listings" className={INLINE_LINK}>listings</Link> pages, the service tracks under <Link href="/united-kingdom/services" className={INLINE_LINK}>services</Link>, the <Link href="/united-kingdom/research" className={INLINE_LINK}>research</Link> library and the guides. That material needs no request at all — it is there to be read.
              </p>
              <p>
                Beyond it sit two further layers. The first is engagement detail: the documents behind a published listing — tenancy and lease documentation, service charge schedules, compliance certificates — and fuller particulars than a listing page carries. The second is confidential engagement material: off-market engagements under owner authorisation, investment briefs prepared against a mandate, and reporting to registered clients, which reaches verified clients through the <Link href="/united-kingdom/investor" className={INLINE_LINK}>Investor Suite</Link> rather than through open requests.
              </p>
              <p>
                What is never available by request is anything the disclosure rules protect: an owner’s identity where the owner has not agreed to disclosure, internal pricing, reserve positions, or terms under negotiation. These boundaries are stated openly because they are what make the confidential material safe to share at all.
              </p>
            </div>
            <KVTable rows={MATERIAL_ROWS} className="mt-14" />
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            II — WHO IS ELIGIBLE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Eligibility</Eyebrow>
              <h2 className={H2}>Who is eligible</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                Eligibility turns on a genuine, named interest. Buyers with a live requirement, owners considering a disposal, occupiers reviewing premises, investors and their professional advisers — each may request material connected to that interest, and the desk will share what the interest supports. A request states who is asking, what is sought and what it is for, which is all the desk needs to assess it.
              </p>
              <p>
                Verification precedes disclosure. Before engagement-level material leaves the desk, KYC and AML verification is completed — identity, authority and, where a transaction is in view, source of funds. This is standard across institutional real estate, and it protects every party to the exchange: the owner whose material is shared, the desk that shares it and the recipient who receives it.
              </p>
              <p>
                Some requests are declined, and it is better to say so than to leave it unsaid. Material is not shared for redistribution, resale or the assembly of third-party datasets; requests that do not state a genuine interest, or that ask for material the disclosure rules protect, receive a plain refusal without ambiguity. A declined request is not a closed door — a narrower request or a conversation often finds the legitimate need behind it.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            III — THE NDA AND KYC PROCESS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Process</Eyebrow>
              <h2 className={H2}>The NDA and KYC process</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                Where confidential material is to be shared, two safeguards come first, and their order matters. Verification comes first: the desk must know who it is disclosing to before any document leaves. Confidentiality terms come second: before sensitive material is exchanged, the basis on which it may be used and on which it must be held is agreed between the parties in writing.
              </p>
              <p>
                Those terms are set per engagement rather than published as a standard form, because what needs protecting differs from one exchange to the next. A document pack behind a live listing, an off-market brief and mandate reporting each carry different sensitivities, and the confidentiality terms are calibrated to the material rather than applied from a template. No standard document is published on this site; terms are discussed and agreed during the engagement.
              </p>
              <p>
                What the recipient can expect in every case is the same discipline on the desk’s side: material is shared for the stated purpose only, the fact of an engagement is not published, and the controls do not relax for scale or for speed. The <Link href="/united-kingdom/invest/off-market" className={INLINE_LINK}>off-market</Link> practices described across the invest pages run on exactly these rules.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IV — THE REQUEST FORM
        ═════════════════════════════════════════════════════════ */}
        <section id="request-form" className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-5">
                <Eyebrow>Request</Eyebrow>
                <h2 className={H2}>The request form</h2>
                <div className={`${BODY} mt-8 max-w-xl space-y-6`}>
                  <p>
                    The form below states a request to the desk. The most useful requests are specific: an asset named or a requirement described, the material sought, and the purpose it serves. Specificity is what lets the desk answer quickly, and where the answer is that verification must come first, the reply will say so and set out what it involves.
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
                      <label htmlFor="request-name" className={LABEL_CLASS}>
                        Full name
                      </label>
                      <input
                        type="text"
                        id="request-name"
                        name="name"
                        autoComplete="name"
                        className={FIELD_CLASS}
                      />
                    </div>
                    <div>
                      <label htmlFor="request-email" className={LABEL_CLASS}>
                        Email
                      </label>
                      <input
                        type="email"
                        id="request-email"
                        name="email"
                        autoComplete="email"
                        className={FIELD_CLASS}
                      />
                    </div>
                    <div>
                      <label htmlFor="request-organisation" className={LABEL_CLASS}>
                        Organisation (optional)
                      </label>
                      <input
                        type="text"
                        id="request-organisation"
                        name="organisation"
                        autoComplete="organization"
                        className={FIELD_CLASS}
                      />
                    </div>
                    <div>
                      <label htmlFor="request-message" className={LABEL_CLASS}>
                        Information requested
                      </label>
                      <textarea
                        id="request-message"
                        name="information_requested"
                        rows={8}
                        className={FIELD_CLASS}
                      ></textarea>
                    </div>
                    <button type="submit" className={`${BTN_PRIMARY} w-full`}>
                      Submit request
                    </button>
                  </form>
                  <p className="tnr mt-6 text-[12px] leading-[1.8] text-[#5A5A5A]">
                    This form posts to the site’s enquiry endpoint and is read by the United Kingdom desk. Submitting a request is treated as accepting the confidentiality described on this page: material shared in response is for the requester’s stated purpose only and is held in confidence. KYC and AML verification precedes any disclosure beyond the public site, and requests made for redistribution or resale are declined. Personal data submitted here is handled as described in the <Link href="/united-kingdom/legal/privacy-policy" className={INLINE_LINK}>privacy policy</Link>.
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
                The desk reads each request and replies with one of three answers: the material requested, the conditions under which it can be shared, or a plain statement that it cannot be. Where verification is required first, the reply sets out what it involves for the requester’s circumstances, and the pace from there is the requester’s own.
              </p>
              <p>
                Requests that mature into engagement follow the usual routes: a formed requirement goes through the <Link href="/united-kingdom/acquisition-mandate" className={INLINE_LINK}>acquisition mandate</Link>, a relationship-first approach through <Link href="/united-kingdom/register-interest" className={INLINE_LINK}>register interest</Link>, and a wider conversation through the <Link href="/united-kingdom/contact" className={INLINE_LINK}>contact</Link> desk or a <Link href="/united-kingdom/book-consultation" className={INLINE_LINK}>confidential consultation</Link>. The form on this page remains the right route where the need is for information rather than instruction.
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
