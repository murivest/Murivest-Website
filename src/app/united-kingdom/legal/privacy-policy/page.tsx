import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/legal/privacy-policy';
const PAGE_NAME = 'Privacy Policy';

export const metadata: Metadata = {
  title: 'Privacy Policy | Murivest United Kingdom',
  description: 'How Murivest Group Ltd collects, uses and retains personal data in the United Kingdom, and the rights available under UK GDPR and the Data Protection Act 2018.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/legal/privacy-policy' },
  openGraph: {
    title: 'Privacy Policy | Murivest United Kingdom',
    description: 'How Murivest Group Ltd collects, uses and retains personal data in the United Kingdom, and the rights available under UK GDPR and the Data Protection Act 2018.',
    url: 'https://murivest.com/united-kingdom/legal/privacy-policy',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Privacy Policy | Murivest United Kingdom',
    description: 'How Murivest Group Ltd collects, uses and retains personal data in the United Kingdom, and the rights available under UK GDPR and the Data Protection Act 2018.',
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
      { '@type': 'ListItem', position: 4, name: 'Privacy policy', item: `${SITE_URL}${PAGE_PATH}` },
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

export default function PrivacyPolicyPage() {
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
              <span className="text-white/80">Privacy policy</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>Legal — Privacy policy</Eyebrow>
              <h1 className={H1}>Privacy Policy</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                This policy describes how Murivest Group Ltd handles personal data
                supplied through the United Kingdom pages of this site and in the
                course of its engagement. It is written to be read: it states what is
                collected, why, for how long and under which rights, in general terms,
                without legal padding. It sits within the framework of UK data
                protection law and alongside the{' '}
                <Link
                  href="/united-kingdom/legal/cookie-policy"
                  className="text-[#C9A87C] underline decoration-[#C9A87C]/40 underline-offset-4 transition-colors hover:text-[#F8F7F4]"
                >
                  cookie policy
                </Link>
                , which covers browser data separately.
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
            THE POLICY — clauses in original order
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Legal</Eyebrow>
              <h2 className={H2}>The policy</h2>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]">
                Framework
              </p>
              <h3 className={`${SEASONS} mt-3 text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Scope and governing framework
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Murivest Group Ltd is the organisation responsible for personal data
                  processed through this site’s United Kingdom pages and through the
                  engagement that follows an enquiry. The governing framework is the UK
                  General Data Protection Regulation, as it applies in the United
                  Kingdom, together with the Data Protection Act 2018; where the firm’s
                  work brings other obligations into play — anti-money-laundering duties
                  in particular — those obligations are discharged within the same
                  framework.
                </p>
                <p>
                  The policy describes the firm’s handling in general terms rather than
                  as a legal instrument. Where a client’s engagement requires more
                  specific data-processing arrangements, those are agreed in the
                  engagement documentation rather than on this page.
                </p>
                <p className="font-semibold text-[#2C2C2C]">[Pending external counsel review]</p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]">
                Collection
              </p>
              <h3 className={`${SEASONS} mt-3 text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Information collected
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Personal data reaches the desk through a small number of routes, and
                  each is voluntary on the part of the person supplying it. Through the
                  enquiry, registration, consultation, mandate and request forms on this
                  site, the desk receives the identity and contact details a person
                  chooses to give — name, email address, telephone number, organisation
                  where relevant — together with the content of the message itself,
                  which may include country of residence, areas of interest, allocation
                  bands or a statement of requirement.
                </p>
                <p>
                  In the course of an engagement, further information is collected as
                  the work requires it: verification documents supplied for KYC and AML
                  checks, correspondence about the matter in hand, and transaction
                  documentation. Technical information about visits to the site — the
                  kind of data browsers generate as people move between pages — is
                  handled as described in the{' '}
                  <Link href="/united-kingdom/legal/cookie-policy" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    cookie policy
                  </Link>
                  .
                </p>
                <p>
                  The desk does not buy marketing lists, and personal data is not
                  collected from sources other than the person it concerns and the
                  professional advisers a person nominates. An enquiry supplies what the
                  enquiry needs; nothing further is sought at that stage.
                </p>
              </div>
              <KVTable
                className="mt-10 max-w-3xl"
                rows={[
                  { k: 'Forms', v: 'Enquiry, registration, consultation, mandate and request forms on this site' },
                  { k: 'Verification', v: 'Identity, authority and source-of-funds documents supplied during KYC and AML checks' },
                  { k: 'Engagement', v: 'Correspondence, transaction documentation and reporting produced during the work' },
                  { k: 'Browsing', v: 'Technical data generated by browsers, handled under the cookie policy' },
                ]}
              />
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]">
                Use
              </p>
              <h3 className={`${SEASONS} mt-3 text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                How information is used
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Personal data is used for the purpose it was supplied for: to reply to
                  an enquiry, to arrange a consultation, to assess a request for
                  information, to carry out verification where an engagement is in
                  prospect, and to conduct the engagement itself. The legal bases relied
                  on are those identified within the governing framework for each
                  purpose — performance of a prospective or agreed engagement,
                  compliance with legal obligations such as anti-money-laundering
                  duties, and the legitimate operation of the desk — and each is
                  applied to the data that requires it, not to everything held.
                </p>
                <p>
                  Enquiry content is not used to build marketing profiles, and
                  registration does not enrol a person in anything they did not ask for.
                  Where the desk believes a different, related use would serve the
                  person — a listing that fits a recorded interest, for instance — it
                  asks first rather than assuming.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]">
                Retention
              </p>
              <h3 className={`${SEASONS} mt-3 text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Retention
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Personal data is kept no longer than the purpose for which it was
                  supplied requires. Enquiries that do not become engagements are held
                  for a reasonable period and then disposed of; engagement records are
                  held for the life of the engagement and beyond it as the documentation
                  of the transaction requires; and verification records are retained for
                  as long as the applicable anti-money-laundering obligations require,
                  which exceeds the ordinary retention periods and is a legal duty
                  rather than a preference.
                </p>
                <p>
                  The firm does not publish fixed retention periods on this page,
                  because the appropriate period depends on what the record is and what
                  the law at the time requires of it. What can be stated is the
                  principle: disposal happens, and happens deliberately.
                </p>
              </div>
            </div>

            <div className="mt-16 border-l-2 border-[#8B7355] pl-8">
              <blockquote className={`${SEASONS} max-w-2xl text-2xl italic leading-[1.45] text-[#2C2C2C]`}>
                Data is supplied for a purpose, used for that purpose, and disposed of
                when the purpose ends.
              </blockquote>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]">
                Rights
              </p>
              <h3 className={`${SEASONS} mt-3 text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Rights of individuals
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  The governing framework gives individuals rights over their personal
                  data, and the desk treats the exercise of those rights as ordinary
                  correspondence rather than as a confrontation. In summary, and
                  described qualitatively, the rights include:
                </p>
                <ul className="tnr space-y-3 text-[14px] leading-[1.9] text-[#5A5A5A]">
                  {[
                    'Access — to know what personal data the firm holds about a person and how it is being used.',
                    'Correction — to have inaccurate or incomplete personal data brought up to date.',
                    'Erasure — to ask for personal data to be deleted where no obligation requires it to be kept.',
                    'Objection — to object to particular uses of personal data, and to have the objection considered and answered.',
                    'Restriction — to ask for processing to be paused while a question about the data is resolved.',
                    'Portability — to receive personal data a person has supplied through the site’s forms in a portable form, where the framework applies.',
                  ].map((item) => (
                    <li key={item} className="flex gap-4">
                      <span className="mt-[0.85em] h-[1px] w-6 shrink-0 bg-[#C9A87C]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p>
                  Some rights are qualified by the framework itself — obligations to
                  retain verification records, for example, can outweigh a request to
                  erase — and where a limit applies, the reply will say so and why.
                  Rights are exercised by contacting the desk through the{' '}
                  <Link href="/united-kingdom/contact" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    contact
                  </Link>{' '}
                  page; the request is answered by the desk, substantively and without
                  redirection.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]">
                Sharing
              </p>
              <h3 className={`${SEASONS} mt-3 text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Sharing and international transfers
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Personal data is shared only as the purpose requires. Professional
                  advisers engaged on a matter receive what the matter requires;
                  counterparties to a transaction receive what the transaction requires;
                  verification and compliance functions receive what their legal duties
                  require; and service providers who operate systems on the firm’s
                  behalf process data under agreement, for the firm’s purposes and on
                  the firm’s instructions. Beyond those categories, personal data is not
                  sold, not traded and not shared for the recipient’s own use.
                </p>
                <p>
                  Where the firm’s international work means data leaves the United
                  Kingdom, the transfer takes place within the safeguards the governing
                  framework provides for such transfers. The firm’s engagement across
                  East Africa, the United Arab Emirates and other markets makes some
                  movement of data inherent to the work; the point of the safeguards is
                  that the movement is deliberate, documented and protected rather than
                  incidental.
                </p>
                <p>
                  Confidentiality obligations run alongside data obligations and do not
                  conflict with them: material an owner authorises for discrete
                  introduction, a client’s requirement and the terms of a negotiation
                  are handled under the engagement’s confidentiality rules as well as
                  under this policy, and the two are read together rather than
                  separately.
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]">
                Contact
              </p>
              <h3 className={`${SEASONS} mt-3 text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                Changes and how to reach the desk
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  This policy is reviewed as the firm’s practices and the governing
                  framework change, and the version published on this page is the
                  current one. Material changes are published here rather than notified
                  indirectly, and the page itself carries the date of the current
                  version through the copyright line of the site.
                </p>
                <p>
                  Questions about this policy, requests made under the rights described
                  above, and complaints about the handling of personal data are received
                  through the{' '}
                  <Link href="/united-kingdom/contact" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    contact
                  </Link>{' '}
                  desk. A person who remains dissatisfied after raising a matter with
                  the firm may take it to the supervisory authority responsible for data
                  protection in the United Kingdom; the firm’s complaints route is
                  described in general terms on the{' '}
                  <Link href="/united-kingdom/legal/regulatory-disclosures" className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]">
                    regulatory disclosures
                  </Link>{' '}
                  page.
                </p>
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
