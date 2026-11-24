/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — USA ACQUIRE / DISTRESSED PAGE (fully revised)

   Type system (aligned with /usa/acquire):
   - Cinzel 400          → hero ONLY (wordmark + H1).
   - The Seasons         → all headings outside the hero (H2, H3, FAQ questions,
                           CTA statements). "The Seasons" is not on Google
                           Fonts, so .font-seasons resolves it first and falls
                           back to Cormorant Garamond (next/font variable
                           --font-cormorant). TO ACTIVATE THE REAL "THE
                           SEASONS": add one @font-face
                           { font-family: 'The Seasons'; ... } to globals.css
                           (or use next/font/local) — no further edits needed.
   - Times New Roman     → every paragraph (websafe system stack, .font-times).
   - Jost 300/400        → base UI sans on <main>: eyebrows, buttons, breadcrumb,
                           TOC, numerals, links.

   Shared components removed: Section / SectionHeading / CTABanner are no longer
   used; every section is styled inline to the /usa system (self-contained, same
   as the homepage, about and acquire pages). lucide icons replaced by the
   numbered hairline-grid card treatment used across /usa.
─────────────────────────────────────────────────────────────────────────────── */

import { Cinzel, Cormorant_Garamond, Jost } from 'next/font/google';
import type { Metadata } from 'next';
import Link from 'next/link';

/* ─── FONTS ───────────────────────────────────────────────────── */
const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400'],
  display: 'swap',
});

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400'],
  display: 'swap',
});

/* Fallback for "The Seasons" until the licensed font files are registered */
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '600'],
  display: 'swap',
  variable: '--font-cormorant',
});

/* ─── TYPE UTILITIES ──────────────────────────────────────────── */
const TYPE_CSS = `
.font-seasons { font-family: 'The Seasons', var(--font-cormorant), 'Times New Roman', Times, Georgia, serif; }
.font-times { font-family: 'Times New Roman', Times, Georgia, serif; }`;

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/usa/acquire/distressed';
const URL = `${BASE}${PATH}`;
const ORG_ID = `${BASE}/#organization`;
const WEBSITE_ID = `${BASE}/#website`;
const LAST_REVIEWED = '2026-11-21';
const HERO_IMAGE =
  'https://images.pexels.com/photos/12589487/pexels-photo-12589487.jpeg?auto=compress&cs=tinysrgb&w=1920';

const TITLE = 'Distressed Acquisitions — U.S. Commercial Real Estate | Murivest';
const DESCRIPTION =
  'Distressed acquisition advisory for U.S. commercial real estate — non-performing loans, workouts, and recapitalizations — for institutional investors, family offices and private principals, approached with loan-level diligence and creditor-level discipline.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'distressed real estate acquisitions',
    'non-performing loan advisory',
    'NPL real estate USA',
    'REO acquisitions',
    'commercial real estate workouts',
    'recapitalization advisory',
    'distressed asset due diligence',
    'Murivest Group Ltd',
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: 'Murivest Group Ltd',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: HERO_IMAGE,
        alt: 'Murivest USA — distressed acquisition advisory',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [HERO_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    'max-snippet': -1,
    'max-image-preview': 'large',
  },
};

/* ─── DATA ────────────────────────────────────────────────────── */
const CRUMBS = [
  { name: 'Home', path: '/' },
  { name: 'United States', path: '/usa' },
  { name: 'Acquire', path: '/usa/acquire' },
  { name: 'Distressed', path: PATH },
];

const FRAMEWORK = [
  {
    title: 'Loan-Level Diligence',
    desc: 'Distressed value lives in the documents. We analyze the note, collateral, intercreditor terms, and borrower behavior before forming a view on recovery.',
  },
  {
    title: 'Workout & Resolution Pathways',
    desc: 'We assess the full range of outcomes — modification, deed-in-lieu, foreclosure, or recapitalization — and the time and cost each implies.',
  },
  {
    title: 'Hidden Liability Mapping',
    desc: 'Environmental, structural, title, and contingent liabilities are surfaced early. In distressed, what you miss is what erodes the basis.',
  },
  {
    title: 'Creditor-Level Discipline',
    desc: 'We underwrite to a recovery value with explicit margin of safety, treating every assumption as contestable until verified.',
  },
];

const INSTRUMENTS = [
  'Non-performing and sub-performing loans (NPLs / SPLs).',
  'REO and lender-controlled assets.',
  'Discounted payoffs and note acquisitions.',
  'Recapitalizations of over-levered or stalled assets.',
];

const ADJACENT = [
  {
    label: 'Opportunistic',
    desc: 'Complex, time-sensitive or structurally mispriced situations that demand conviction and speed of execution.',
    href: '/usa/acquire/opportunistic',
  },
  {
    label: 'Recapitalization',
    desc: 'Often the most capital-efficient route to control, structured with our capital practice.',
    href: '/usa/capital/recapitalization',
  },
  {
    label: 'Debt Financing',
    desc: 'Debt structured alongside specialist lenders and tested against the underwriting.',
    href: '/usa/capital/debt',
  },
];

const FAQS = [
  {
    question: 'What counts as a distressed acquisition?',
    answer:
      'Distress at the asset or the capital structure: non-performing and sub-performing loans, REO and lender-controlled assets, discounted payoffs and note acquisitions, and recapitalizations of over-levered or stalled assets. In each case, value is underwritten from recovery, not from the listed price.',
  },
  {
    question: 'How is distressed value underwritten?',
    answer:
      'From the documents up: the note, the collateral, intercreditor terms and borrower behavior establish a recovery value, which is then underwritten with an explicit margin of safety. Every assumption is treated as contestable until verified.',
  },
  {
    question: 'What liabilities do you screen for?',
    answer:
      'Environmental, structural, title and contingent liabilities are surfaced early, alongside entangled ownership and overly optimistic timelines to resolution. In distressed situations, what is missed is what erodes the basis.',
  },
  {
    question: 'Is Murivest a licensed US real estate broker?',
    answer:
      'No. Murivest provides advisory services. Where a licence is required to market, negotiate or close a transaction, an appropriately licensed US real estate professional performs that function alongside Murivest and the investor\'s own counsel.',
  },
  {
    question: 'How does Murivest charge for a distressed mandate?',
    answer:
      'Every engagement begins with a written mandate that documents scope, responsibilities and fees before any work starts.',
  },
];

const RELATED = [
  { label: 'All Acquisition Strategies', href: '/usa/acquire' },
  { label: 'Recapitalization Advisory', href: '/usa/capital/recapitalization' },
  { label: 'Capital Advisory', href: '/usa/capital' },
  { label: 'About Murivest USA', href: '/usa/about' },
];

const TOC = [
  { id: 'framework', label: 'Framework' },
  { id: 'avoid', label: 'What We Avoid' },
  { id: 'adjacent', label: 'Adjacent Strategies' },
  { id: 'faq', label: 'FAQ' },
];

/* ─── SHARED STYLES ───────────────────────────────────────────── */
const H2 = 'font-seasons text-3xl md:text-4xl lg:text-[2.75rem] text-[#2C2C2C] leading-[1.1]';
const H2_DARK =
  'font-seasons text-3xl md:text-4xl lg:text-[2.75rem] text-[#F8F7F4] leading-[1.1]';
const H3_CARD = 'font-seasons text-[17px] tracking-[0.01em] mb-3 transition-colors duration-300';
const BODY = 'font-times text-[14px] leading-[1.9] text-[#5A5A5A]';
const SECTION_PAD = 'max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-24 lg:py-36';
const FOCUS =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B7355] focus-visible:ring-offset-2';
const BTN_DARK = `inline-flex items-center justify-center px-8 py-4 bg-[#F8F7F4] text-[#0B3D2E] text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#C9A87C] transition-colors duration-500 ${FOCUS} focus-visible:ring-offset-[#17251D]`;
const BTN_GHOST = `inline-flex items-center justify-center px-8 py-4 border border-white/40 text-[#F8F7F4] text-[11px] tracking-[0.2em] uppercase font-medium hover:border-[#C9A87C] hover:text-[#C9A87C] transition-colors duration-500 ${FOCUS} focus-visible:ring-offset-[#17251D]`;

/* ─── LOCAL PRIMITIVES ────────────────────────────────────────── */
function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span className={`w-8 h-[1px] ${dark ? 'bg-[#C9A87C]' : 'bg-[#8B7355]'}`} />
      <p
        className={`text-[10px] tracking-[0.35em] uppercase font-medium ${
          dark ? 'text-[#C9A87C]' : 'text-[#8B7355]'
        }`}
      >
        {children}
      </p>
    </div>
  );
}

function TextLink({
  href,
  children,
  dark = false,
}: {
  href: string;
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase font-medium transition-colors duration-300 ${
        dark ? 'text-[#C9A87C] hover:text-white' : 'text-[#8B7355] hover:text-[#2C2C2C]'
      }`}
    >
      <span>{children}</span>
      <span className="w-6 h-[1px] bg-current group-hover:w-10 transition-all duration-300" />
    </Link>
  );
}

function SectionHead({
  eyebrow,
  title,
  intro,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  dark?: boolean;
}) {
  return (
    <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-16">
      <div className="lg:col-span-7">
        <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
        <h2 className={dark ? H2_DARK : H2}>{title}</h2>
      </div>
      <div className="lg:col-span-5 lg:self-end">
        <p className={dark ? 'font-times text-[14px] leading-[1.9] text-white/70' : BODY}>{intro}</p>
      </div>
    </div>
  );
}

/* ─── STRUCTURED DATA ─────────────────────────────────────────── */
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': ORG_ID,
      name: 'Murivest Group Ltd',
      alternateName: ['Murivest', 'Murivest USA'],
      url: BASE,
      logo: `${BASE}/logo.png`,
      foundingDate: '2025',
      address: { '@type': 'PostalAddress', addressLocality: 'Nairobi', addressCountry: 'KE' },
      founder: { '@type': 'Person', name: 'Mark Muriithi', jobTitle: 'Founder and Chief Executive Officer' },
      areaServed: { '@type': 'Country', name: 'United States' },
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: BASE,
      name: 'Murivest Group Ltd',
      publisher: { '@id': ORG_ID },
      inLanguage: 'en-US',
    },
    {
      '@type': 'WebPage',
      '@id': `${URL}#webpage`,
      url: URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: 'en-US',
      dateModified: LAST_REVIEWED,
      isPartOf: { '@id': WEBSITE_ID },
      publisher: { '@id': ORG_ID },
      breadcrumb: { '@id': `${URL}#breadcrumb` },
      about: { '@id': `${URL}#service` },
      mainEntity: { '@id': `${URL}#service` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${URL}#breadcrumb`,
      itemListElement: CRUMBS.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        item: `${BASE}${c.path === '/' ? '' : c.path}`,
      })),
    },
    {
      '@type': 'Service',
      '@id': `${URL}#service`,
      name: 'Distressed Acquisition Advisory',
      serviceType: 'Distressed buy-side advisory',
      description: DESCRIPTION,
      provider: { '@id': ORG_ID },
      areaServed: { '@type': 'Country', name: 'United States' },
      audience: {
        '@type': 'Audience',
        audienceType: 'Institutional investors, family offices and ultra-high-net-worth individuals',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Distressed evaluation framework',
        itemListElement: FRAMEWORK.map((f) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: f.title, description: f.desc },
        })),
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${URL}#faq`,
      mainEntity: FAQS.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
  ],
};

/* ─── MAIN PAGE ───────────────────────────────────────────────── */
export default function DistressedPage() {
  return (
    <main
      className={`${jost.className} ${cormorant.variable} bg-[#F8F7F4] text-[#2C2C2C] antialiased selection:bg-[#8B7355]/20`}
    >
      {/* TYPE UTILITIES */}
      <style dangerouslySetInnerHTML={{ __html: TYPE_CSS }} />

      {/* SCHEMA.ORG */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />

      {/* ═══════════════════════════════════════════════════════════
          HERO — the only section set in Cinzel
      ═══════════════════════════════════════════════════════════ */}
      <section className="relative w-full overflow-hidden bg-[#17251D] text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0B3D2E]/40 via-transparent to-black/30"
        />
        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 pt-16 pb-24 lg:pt-24 lg:pb-32">
          <nav aria-label="Breadcrumb" className="mb-16 lg:mb-24">
            <ol className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] tracking-[0.25em] uppercase">
              {CRUMBS.map((c, i) => {
                const last = i === CRUMBS.length - 1;
                return (
                  <li key={c.path} className="flex items-center gap-3">
                    {last ? (
                      <span aria-current="page" className="text-white">
                        {c.name}
                      </span>
                    ) : (
                      <>
                        <Link
                          href={c.path}
                          className="text-[#C9A87C] hover:text-white transition-colors duration-300"
                        >
                          {c.name}
                        </Link>
                        <span aria-hidden="true" className="text-white/30">/</span>
                      </>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>

          <p className={`${cinzel.className} text-sm sm:text-base uppercase tracking-[0.3em] text-[#C9A87C]`}>
            Murivest
            <span className={`${jost.className} ml-4 text-[10px] font-light tracking-[0.5em]`}>
              United States
            </span>
          </p>
          <div className="mt-3 h-px w-16 bg-[#C9A87C]/60" />

          <h1
            className={`${cinzel.className} mt-10 max-w-4xl text-3xl sm:text-5xl lg:text-[3.75rem] leading-[1.15] tracking-[0.01em] text-[#F8F7F4]`}
          >
            Distressed acquisitions underwritten with creditor-level discipline
          </h1>
          <p className="font-times mt-8 max-w-2xl text-[15px] sm:text-[16px] leading-[1.9] text-white/80">
            Distressed real estate — non-performing loans, workouts, and recapitalizations —
            rewards investors who understand recovery value rather than listed price. Murivest
            approaches every distressed mandate with loan-level diligence and a clear-eyed view of
            the liabilities others overlook.
          </p>

          <div className="mt-12 flex flex-col gap-4 sm:flex-row">
            <Link href="/usa/contact" className={BTN_DARK}>
              Discuss a Distressed Mandate
            </Link>
            <Link href="/usa/acquire" className={BTN_GHOST}>
              All Acquisition Strategies
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          ON THIS PAGE
      ═══════════════════════════════════════════════════════════ */}
      <nav aria-label="On this page" className="bg-white border-b border-[#E5E2DC]">
        <div className="max-w-[1400px] mx-auto overflow-x-auto px-6 md:px-12 lg:px-16">
          <ul className="flex gap-8 py-5 whitespace-nowrap">
            {TOC.map((t) => (
              <li key={t.id}>
                <a
                  href={`#${t.id}`}
                  className="text-[11px] tracking-[0.2em] uppercase text-[#5A5A5A] hover:text-[#8B7355] transition-colors duration-300"
                >
                  {t.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* ═══════════════════════════════════════════════════════════
          FRAMEWORK
      ═══════════════════════════════════════════════════════════ */}
      <section id="framework" className="scroll-mt-24 bg-[#F8F7F4]">
        <div className={SECTION_PAD}>
          <SectionHead
            eyebrow="Our Framework"
            title="Recovery value is earned through diligence."
            intro="In distressed situations, the listed price is a starting point, not a conclusion. We build the view from the documents up — collateral, covenants, and counterparty behavior."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#E5E2DC] border border-[#E5E2DC]">
            {FRAMEWORK.map((item, i) => (
              <article
                key={item.title}
                className="group bg-white p-8 lg:p-10 hover:bg-[#F8F7F4] transition-colors duration-500"
              >
                <p className="text-[11px] tracking-[0.2em] text-[#8B7355] font-medium mb-4">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className={`${H3_CARD} text-[#2C2C2C] group-hover:text-[#8B7355]`}>
                  {item.title}
                </h3>
                <p className="font-times text-[13px] leading-[1.8] text-[#5A5A5A]">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          WHAT WE AVOID + INSTRUMENTS
      ═══════════════════════════════════════════════════════════ */}
      <section id="avoid" className="scroll-mt-24 bg-white border-t border-[#E5E2DC]">
        <div className={SECTION_PAD}>
          <div className="grid gap-16 lg:grid-cols-2 lg:gap-24 lg:items-center">
            <div>
              <Eyebrow>What We Avoid</Eyebrow>
              <h2 className={H2}>Distressed is not a synonym for cheap.</h2>
              <p className={`${BODY} mt-8`}>
                The risk in distressed acquisition is not the discount — it is the unknown.
                Capital is lost on unresolved title, undisclosed environmental conditions,
                entangled ownership, and overly optimistic timelines to resolution. We treat every
                assumption as contestable until verified, and we walk away from deals where the
                margin of safety cannot be demonstrated.
              </p>
              <p className={`${BODY} mt-4`}>
                Where a recapitalization is the cleaner path than a foreclosure, we coordinate with
                our capital practice to structure it — often the most capital-efficient route to
                control.
              </p>
              <div className="mt-10">
                <TextLink href="/usa/capital/recapitalization">Explore Recapitalization</TextLink>
              </div>
            </div>

            <div className="border border-[#E5E2DC] bg-[#F8F7F4] p-8 lg:p-10">
              <h3 className="font-seasons text-xl text-[#2C2C2C]">
                Distressed instruments we evaluate
              </h3>
              <ul className="mt-6 space-y-4">
                {INSTRUMENTS.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B7355]"
                    />
                    <span className="font-times text-[14px] leading-[1.8] text-[#5A5A5A]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          ADJACENT STRATEGIES
      ═══════════════════════════════════════════════════════════ */}
      <section id="adjacent" className="scroll-mt-24 bg-[#F8F7F4] border-t border-[#E5E2DC]">
        <div className={SECTION_PAD}>
          <SectionHead
            eyebrow="Adjacent Strategies"
            title="Distressed often overlaps with opportunistic and recapitalization."
            intro="The line between these mandates is frequently structural. We help define the right framing for your capital."
          />
          <div className="grid gap-px bg-[#E5E2DC] border border-[#E5E2DC] sm:grid-cols-2 lg:grid-cols-3">
            {ADJACENT.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-center justify-between gap-4 p-8 bg-white hover:bg-[#F8F7F4] transition-colors duration-500"
              >
                <span>
                  <span className="block font-seasons text-2xl text-[#2C2C2C] group-hover:text-[#8B7355] transition-colors duration-300">
                    {item.label}
                  </span>
                  <span className="font-times mt-2 block text-[13px] leading-[1.7] text-[#5A5A5A]">
                    {item.desc}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="w-6 h-[1px] shrink-0 bg-[#8B7355] group-hover:w-10 transition-all duration-300"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          FAQ
      ═══════════════════════════════════════════════════════════ */}
      <section id="faq" className="scroll-mt-24 bg-white">
        <div className={SECTION_PAD}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24">
            <div className="lg:col-span-4">
              <Eyebrow>Institutional Enquiries</Eyebrow>
              <h2 className="font-seasons text-3xl md:text-4xl text-[#2C2C2C] leading-[1.1] mb-6">
                Distressed Acquisitions: Frequently Asked Questions
              </h2>
              <p className="font-times text-[14px] leading-[1.8] text-[#5A5A5A]">
                Direct answers on how a distressed mandate works and what we do not do.
              </p>
            </div>
            <div className="lg:col-span-8">
              {FAQS.map((faq) => (
                <details key={faq.question} className="group border-b border-[#E5E2DC] py-6">
                  <summary
                    className={`list-none flex cursor-pointer items-start justify-between gap-4 [&::-webkit-details-marker]:hidden ${FOCUS}`}
                  >
                    <span className="font-seasons text-[16px] text-[#2C2C2C] leading-relaxed group-hover:text-[#8B7355] transition-colors duration-300">
                      {faq.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-[#8B7355] text-lg leading-none mt-0.5 font-light group-open:rotate-45 transition-transform duration-300"
                    >
                      +
                    </span>
                  </summary>
                  <p className="font-times text-[14px] leading-[1.8] text-[#5A5A5A] mt-4 max-w-2xl">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          RELATED & NOTICE
      ═══════════════════════════════════════════════════════════ */}
      <section className="bg-[#F8F7F4] border-t border-[#E5E2DC]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-16 lg:py-24">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-24">
            <div>
              <p className="text-[10px] tracking-[0.35em] uppercase text-[#8B7355] font-medium mb-6">
                Continue Reading
              </p>
              <ul className="space-y-4">
                {RELATED.map((r) => (
                  <li key={r.href}>
                    <TextLink href={r.href}>{r.label}</TextLink>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.35em] uppercase text-[#8B7355] font-medium mb-6">
                Important Notice
              </p>
              <p className="font-times text-[12px] leading-[1.8] text-[#5A5A5A]">
                Murivest provides advisory services and is not a tax adviser, securities broker,
                mortgage broker, appraiser or licensed US real estate broker. It works alongside the
                investor&rsquo;s own advisers and appropriately licensed US professionals, who
                perform any function that requires a licence. This page is general information and
                not tax, legal or investment advice. Past or described strategies do not guarantee
                any outcome or the availability of any opportunity.
              </p>
              <p className="font-times text-[11px] text-[#5A5A5A]/70 mt-4 italic">
                Last reviewed <time dateTime={LAST_REVIEWED}>21 November 2026</time>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          CLOSING CTA
      ═══════════════════════════════════════════════════════════ */}
      <section className="bg-[#17251D] text-white">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-24 lg:py-32 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="w-8 h-[1px] bg-[#C9A87C]" />
            <p className="text-[10px] tracking-[0.35em] uppercase text-[#C9A87C] font-medium">
              Engage Murivest
            </p>
            <span className="w-8 h-[1px] bg-[#C9A87C]" />
          </div>
          <h2 className="font-seasons mx-auto max-w-3xl text-3xl md:text-4xl lg:text-[2.75rem] text-[#F8F7F4] leading-[1.15]">
            Underwrite distressed with creditor-level rigor.
          </h2>
          <p className="font-times mx-auto mt-8 max-w-2xl text-[14px] leading-[1.9] text-white/70">
            If your mandate targets recovery value, we will diligence the note, the collateral, and
            the path to resolution.
          </p>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/usa/contact" className={BTN_DARK}>
              Discuss a Distressed Mandate
            </Link>
            <Link href="/usa/capital/recapitalization" className={BTN_GHOST}>
              Explore Recapitalization
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}