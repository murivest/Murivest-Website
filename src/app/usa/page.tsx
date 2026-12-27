/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — USA HOMEPAGE (fully revised)

   Design system: investors.murivest.com — the Differential Underwriting Studio.
   Fonts:   Playfair Display (font-display) + Inter (body) — identical to the
            investors portal.
   Palette: forest-deep #0e2a1c · forest/primary #1b4332 · gold #b8956b ·
            gold-deep #96744f · ivory #faf9f6 · ink #1c2b23 ·
            muted-foreground #6d7a6f · border #e3ded2 · muted #efeadf ·
            secondary #f0ede6 · card #ffffff
   Motifs:  rounded-[16px] cards with shadow-card · rounded-[9999px] pill CTAs
            (press-scale) · gold-rule · eyebrow labels · gold left-border bullet
            lists · hairline gap-px grids on dark · details/summary FAQ with the
            rotating gold tick.

   Integration notes (for the murivest.com codebase):
   - `Section`, `SectionHeading`, `Eyebrow` and `CTABanner` are no longer used;
     every section is styled inline to the investors system so the page is
     visually identical without touching shared components.
   - Optional: to make these tokens available site-wide in tailwind.config.ts —
       colors: { forest: '#1b4332', 'forest-deep': '#0e2a1c', gold: '#b8956b',
                'gold-deep': '#96744f', ivory: '#faf9f6' }
   - `hero-reveal*` classes are defined in the inline <style> below; safe even
     if globals.css already defines them (same intent).
─────────────────────────────────────────────────────────────────────────────── */

import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  Building2,
  Factory,
  Warehouse,
  Home,
  Store,
  Server,
  Search,
  TrendingUp,
  Handshake,
  ShieldCheck,
  LineChart,
  FileText,
  Landmark,
  Briefcase,
} from "lucide-react";
import { SITE, PROPERTY_TYPES } from "./lib/site";
import { supabase } from "./lib/supabase";
import type { PropertyListing, InsightArticle } from "./lib/types";
import PropertyCard from "./components/PropertyCard";
import { Playfair_Display, Inter, Cinzel, Jost } from '@/lib/fonts';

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


/* ─── FONTS · identical pairing to investors.murivest.com ──────────────────── */
const display = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});
const body = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

/* ─── SEO / GEO ────────────────────────────────────────────────────────────── */
const HERO_IMAGE =
  "https://images.pexels.com/photos/12589487/pexels-photo-12589487.jpeg?auto=compress&cs=tinysrgb&w=1920";
const URL = `https://${SITE.domain}/usa`;

const TITLE = "U.S. Commercial Real Estate Advisory | Murivest Group";
const DESCRIPTION =
  "Mandate-only U.S. commercial real estate advisory — acquisition, disposition, leasing, capital markets and market intelligence across office, industrial, logistics, multifamily, retail and data centres. Engaged direct by institutions, family offices and private clients under fiduciary standards.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "US commercial real estate advisory",
    "commercial real estate services USA",
    "investment sales advisory USA",
    "capital markets advisory",
    "leasing advisory",
    "mandate-only real estate brokerage",
    "institutional real estate advisory",
    "family office real estate USA",
    "high net worth real estate advisory",
    "Grade A income-producing commercial assets",
    "office investment USA",
    "industrial and logistics investment USA",
    "multifamily investment USA",
    "retail investment USA",
    "data center investment USA",
    "warehouse investment USA",
    "warehouse for sale USA",
    "US industrial real estate",
    "US logistics real estate",
    "US apartment investment",
    "1031 exchange apartments",
    "commercial property for sale USA",
    "Murivest Group Ltd",
  ],
  alternates: { canonical: URL },
  openGraph: {
    type: "website",
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "Murivest Group Ltd",
    images: [{ url: HERO_IMAGE, alt: "Grade A commercial real estate in a U.S. city" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [HERO_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-image-preview": "large",
  },
};

/* ─── DATA ─────────────────────────────────────────────────────────────────── */
const SECTOR_ICONS: Record<string, typeof Building2> = {
  office: Building2,
  industrial: Factory,
  logistics: Warehouse,
  multifamily: Home,
  retail: Store,
  "data-centers": Server,
};

const SERVICES = [
  {
    icon: Search,
    title: "Investment Sales & Brokerage",
    description:
      "The introduction of purchasers, vendors, lessors and lessees of commercial real property, with the negotiation and facilitation of acquisitions, disposals and leasehold transactions — conducted confidentially within a documented mandate.",
  },
  {
    icon: Handshake,
    title: "Leasing Advisory",
    description:
      "Tenant and landlord representation across office, industrial and retail assets — pricing strategy, mandate-scoped marketing, and negotiation of terms through execution.",
  },
  {
    icon: TrendingUp,
    title: "Capital Markets Advisory",
    description:
      "Debt and equity Capital Analyst for acquisitions, refinancings and development projects — sourced and negotiated within mandate scope and agreed counterparty parameters.",
  },
  {
    icon: Building2,
    title: "Property & Asset Management",
    description:
      "The operational, administrative and financial management of commercial assets on behalf of owners and investors — lease administration, reporting and performance oversight.",
  },
  {
    icon: LineChart,
    title: "Investment Property Services",
    description:
      "Counsel, analysis and transaction support across the holding period: the acquisition, management and disposal of income-producing property, including asset selection and investment structuring support.",
  },
  {
    icon: FileText,
    title: "Market Intelligence",
    description:
      "Market and sector analysis that informs assignment-specific underwriting — occupancy, yield and cap-rate context for the submarkets in scope. Published research is released when verified material is available.",
  },
];

const PROCESS_STEPS = [
  {
    number: "01",
    title: "Mandate Engagement",
    description:
      "We begin with a consultation to understand your investment objectives, portfolio strategy, and the outcome you seek — whether acquiring, disposing, financing, or leasing.",
  },
  {
    number: "02",
    title: "Strategy & Underwriting",
    description:
      "Market analysis, asset-level underwriting, and positioning are scoped to the assignment and available evidence.",
  },
  {
    number: "03",
    title: "Targeted Marketing",
    description:
      "Where included in the mandate, outreach is directed to relevant investors, tenants, or capital sources, with confidentiality requirements agreed in advance.",
  },
  {
    number: "04",
    title: "Execution & Closing",
    description:
      "For transaction mandates, Murivest can coordinate the agreed process from letter of intent through due diligence and closing.",
  },
];

const WHO_WE_SERVE = [
  {
    icon: Landmark,
    title: "Institutional Investors",
    description:
      "Pension funds, endowments, insurance companies and registered investment advisers evaluating acquisition, disposition or portfolio strategy support — engaged under fiduciary standards with institutional-grade documentation.",
  },
  {
    icon: Building2,
    title: "Private Capital & Family Offices",
    description:
      "Private investors and family offices pursuing direct ownership of Grade A income-producing assets — with the underwriting depth and discretion normally reserved for institutional programmes.",
  },
  {
    icon: Briefcase,
    title: "Private Clients & Executives",
    description:
      "Founders, principals and senior executives — from millionaires to billionaires — seeking confidential, direct, non-pooled access to U.S. commercial property, with every assumption and every fee on the table before any commitment.",
  },
  {
    icon: Factory,
    title: "Operating Partners & Sponsors",
    description:
      "Developers and operating partners evaluating capital, disposition or leasing requirements for their projects — engaged mandate-by-mandate, never on speculative terms.",
  },
];

const STANDARDS = [
  "Mandate-only — every engagement proceeds under formally documented scope",
  "Direct, non-pooled asset engagement — no collective investment schemes, no unlicensed financial products",
  "Fiduciary standards with applicable KYC/AML verification on every client",
  "Transparent fee structures agreed before any engagement begins",
  "Confidentiality and data-protection policies consistent with applicable law in Kenya, the United Kingdom and other relevant jurisdictions",
];

const BUYER_JOURNEYS = [
  {
    icon: Search,
    title: "Acquire",
    description: "Evaluate an acquisition mandate and define the investment brief.",
    label: "Explore acquisition advisory",
    href: "/usa/advisory/acquisition",
  },
  {
    icon: Building2,
    title: "Sell",
    description: "Discuss asset positioning, buyer strategy, and a disposition mandate.",
    label: "Discuss a disposition mandate",
    href: "/usa/advisory/disposition",
  },
  {
    icon: Handshake,
    title: "Lease",
    description: "Share tenant or landlord requirements for a leasing discussion.",
    label: "Discuss leasing requirements",
    href: "/usa/contact?inquiry=leasing",
  },
  {
    icon: TrendingUp,
    title: "Capital",
    description: "Consider debt, equity, capital introduction, or recapitalization needs.",
    label: "Discuss capital requirements",
    href: "/usa/capital",
  },
  {
    icon: LineChart,
    title: "Research",
    description: "Review available U.S. market research and the analytical approach.",
    label: "Explore U.S. market intelligence",
    href: "/usa/research",
  },
];

const FAQ_ITEMS = [
  {
    question: "What does “mandate-only” mean in practice?",
    answer:
      "Every Murivest engagement proceeds under a formally documented mandate: scope, representation, deliverables and compensation are set out in writing before work begins. We do not sell allocations of a pool, and we do not act outside the written scope of the assignment.",
  },
  {
    question: "Does Murivest pool capital or operate a fund?",
    answer:
      "No. Murivest Group Ltd does not pool capital, operate collective investment schemes, or offer unlicensed financial products. Clients acquire, hold and dispose of assets directly — in their own name or structure — with Murivest acting as adviser and, where mandated, transaction manager.",
  },
  {
    question: "Who can engage the U.S. desk?",
    answer:
      "Institutional firms and institutional investors, family offices and private capital, high-net-worth private clients and senior executives, property owners, corporate occupiers, and developers or sponsors. Every client relationship begins with KYC/AML verification and formal scope documentation.",
  },
  {
    question: "Which U.S. sectors and services does Murivest cover?",
    answer:
      "Office, industrial, logistics, multifamily, retail and data centres across selected U.S. markets. Services span investment sales and brokerage, leasing advisory, capital markets advisory, property and asset management, investment property services and market intelligence — each scoped to the mandate.",
  },
  {
    question: "How are fees structured?",
    answer:
      "Fees are transparent and documented: agreed in writing before any engagement begins and tied to the scope of the mandate. Where a discrete deliverable is commissioned — for example a market intelligence brief — pricing is presented per scope before you commit.",
  },
  {
    question: "How is confidential information protected?",
    answer:
      "Engagements are verification-gated under applicable KYC/AML requirements. Confidentiality and data-protection policies are maintained consistent with applicable law in Kenya, the United Kingdom and other relevant jurisdictions, and material is shared on a need-to-know basis under agreed confidentiality terms.",
  },
];

/* ─── STYLE PRIMITIVES · investors.murivest.com ────────────────────────────── */
const DISPLAY = display.className;
const BODY = body.className;

const EYEBROW = "text-[10px] font-medium uppercase tracking-[0.22em] text-[#6d7a6f]";
const EYEBROW_GOLD = "inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.24em] text-[#b8956b]";

const H2_LIGHT = `${DISPLAY} text-3xl leading-[1.15] text-[#1b4332] lg:text-4xl`;
const H2_DARK = `${DISPLAY} text-3xl leading-[1.15] text-[#faf9f6] lg:text-4xl`;
const H3 = `${DISPLAY} text-xl leading-[1.3] text-[#1b4332]`;
const H3_DARK = `${DISPLAY} text-xl leading-[1.3] text-[#faf9f6]`;
const CARD =
  "group rounded-[16px] border border-[#e3ded2] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08)] transition-colors duration-300 hover:border-[#b8956b]/50";

const BTN_BASE =
  "inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] transition-all duration-200 active:scale-[0.98]";
const BTN_GOLD = `${BTN_BASE} rounded-[9999px] bg-[#b8956b] text-[#0e2a1c] hover:bg-[#96744f] hover:text-[#faf9f6]`;
const BTN_GHOST_DARK = `${BTN_BASE} rounded-[9999px] border border-[#faf9f6]/40 text-[#faf9f6] hover:border-[#b8956b] hover:text-[#b8956b]`;
const BTN_GHOST_LIGHT = `${BTN_BASE} rounded-[9999px] border border-[#e3ded2] text-[#1b4332] hover:border-[#b8956b] hover:text-[#96744f]`;

const HERO_CSS = `
@keyframes mrFadeUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
.hero-reveal { animation: mrFadeUp .9s cubic-bezier(.25,.1,.25,1) .05s both; }
.hero-reveal-delayed { animation: mrFadeUp .9s cubic-bezier(.25,.1,.25,1) .3s both; }
.hero-reveal-2 { animation: mrFadeUp .9s cubic-bezier(.25,.1,.25,1) .55s both; }
.hero-reveal-3 { animation: mrFadeUp .9s cubic-bezier(.25,.1,.25,1) .75s both; }
@media (prefers-reduced-motion: reduce) {
  .hero-reveal, .hero-reveal-delayed, .hero-reveal-2, .hero-reveal-3 { animation: none; }
}`;

/* ─── PAGE ─────────────────────────────────────────────────────────────────── */
export default async function USAPage() {
  const [{ data: propertyData }, { data: insightData }] = await Promise.all([
    supabase.from("property_listings").select("*").limit(3),
    supabase
      .from("insight_articles")
      .select("*")
      .order("published_at", { ascending: false })
      .limit(3),
  ]);
  const featuredProperties = (propertyData ?? []) as PropertyListing[];
  const recentInsights = (insightData ?? []) as InsightArticle[];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `https://${SITE.domain}/#organization`,
        name: SITE.name,
        url: `https://${SITE.domain}/`,
        description: SITE.description,
        areaServed: ["United States", "Kenya", "United Kingdom"],
        knowsAbout: PROPERTY_TYPES.map((p) => p.label),
      },
      {
        "@type": "WebSite",
        "@id": `https://${SITE.domain}/#website`,
        name: SITE.name,
        url: `https://${SITE.domain}/`,
        publisher: { "@id": `https://${SITE.domain}/#organization` },
      },
      {
        "@type": "WebPage",
        "@id": `${URL}#webpage`,
        url: URL,
        name: TITLE,
        description: DESCRIPTION,
        isPartOf: { "@id": `https://${SITE.domain}/#website` },
        about: { "@id": `https://${SITE.domain}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `https://${SITE.domain}/` },
          { "@type": "ListItem", position: 2, name: "United States", item: URL },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };

  return (
    <div className={`${BODY} bg-[#faf9f6] text-[#1c2b23] antialiased`}>
      <style dangerouslySetInnerHTML={{ __html: HERO_CSS }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ─── Hero · brand reveal over the architectural film ─── */}
      <section className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#0e2a1c]">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover object-center"
          aria-label="Murivest luxury architectural background video"
        >
          <source src="/images/herous.mp4" type="video/mp4" />
        </video>

        {/* Forest-tinted overlay — deep enough for the gold system to read */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0e2a1c]/75 via-[#0e2a1c]/45 to-[#0e2a1c]/85" />

        <div className="relative z-10 flex w-full flex-col items-center px-6 pb-28 pt-[8svh] text-center text-[#faf9f6]">
           {/* Wordmark */}
        <div className="hero-reveal inline-flex flex-col items-center drop-shadow-[0_1px_8px_rgba(0,0,0,0.25)]">
          <h1
            className={`${cinzel.className} pl-[0.1em] text-[1.9rem] font-normal uppercase leading-none tracking-[0.1em] sm:text-4xl md:text-5xl lg:text-[3.5rem]`}
          >
            Murivest
          </h1>

          {/* Underline matches wordmark width */}
          <div className="mt-2 h-px w-full bg-white/90" />

          <p
            className={`${jost.className} mt-2 pl-[0.5em] text-[9px] font-light uppercase tracking-[0.5em] sm:text-[10px] md:text-xs`}
          >
            Group
          </p>
        </div>

        {/* Presents / Country */}
        <div className="hero-reveal-delayed mt-20 sm:mt-24 md:mt-28 drop-shadow-[0_1px_6px_rgba(0,0,0,0.25)]">
          <p
            className={`${jost.className} pl-[0.9em] text-sm font-light uppercase tracking-[0.9em] text-white/90 sm:text-base md:text-lg`}
          >
            Presents
          </p>
          <p
            className={`${jost.className} mt-4 pl-[0.5em] text-xs font-normal uppercase tracking-[0.5em] sm:text-sm md:text-base`}
          >
            USA
          </p>
        </div>
          

          {/* Assurance trio — the investors hero pattern */}
          <ul className="hero-reveal-3 mt-12 grid max-w-4xl gap-3 text-left sm:grid-cols-3">
            {[
              "Grade A income-producing assets — engaged direct, non-pooled, mandate-only",
              "Fiduciary standards · KYC/AML verified · NDA-gated confidential material",
              "Transparent, documented fee structures agreed before any engagement begins",
            ].map((line) => (
              <li
                key={line}
                className="flex items-start gap-2.5 border-l border-[#b8956b]/40 pl-3 text-[11px] leading-relaxed text-[#faf9f6]/65"
              >
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#b8956b]/80"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                {line}
              </li>
            ))}
          </ul>

          <p className="mt-8 text-[11px] uppercase tracking-[0.14em] text-[#faf9f6]/45">
            Mandate-only · KYC/AML verified · Confidential by design
          </p>
        </div>

        {/* Tagline */}
        <div className="absolute bottom-8 left-0 right-0 z-10 text-center">
          <p className="pl-[0.35em] text-[10px] font-light uppercase tracking-[0.35em] text-[#faf9f6]/70">
            The Concierge of Capital
          </p>
        </div>
      </section>

      {/* ─── Sector strip ─── */}
      <section className="border-b border-[#e3ded2] bg-[#faf9f6]">
        <div className="mx-auto max-w-6xl px-6 py-10 lg:px-10 lg:py-12">
          <div className="flex flex-col items-center gap-5 text-center">
            <span className="text-[13px] text-[#6d7a6f]">
              Advisory across selected U.S. commercial real estate assignments
            </span>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[10px] font-medium uppercase tracking-[0.22em] text-[#96744f]">
              <span>Office</span>
              <span className="text-[#e3ded2]">/</span>
              <span>Industrial</span>
              <span className="text-[#e3ded2]">/</span>
              <span>Logistics</span>
              <span className="text-[#e3ded2]">/</span>
              <span>Multifamily</span>
              <span className="text-[#e3ded2]">/</span>
              <span>Retail</span>
              <span className="text-[#e3ded2]">/</span>
              <span>Data Centers</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── The Firm ─── */}
      <section className="bg-[#faf9f6] py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
            <div>
              <div className={EYEBROW_GOLD}>
                <span className="h-px w-8 bg-[#b8956b]/60" aria-hidden="true" />
                The Firm
              </div>
              <h2 className={`${H2_LIGHT} mt-5 max-w-2xl`}>
                An international commercial real estate services and investment firm — mandate-led,
                fiduciary, direct.
              </h2>
              <div className="mt-8 space-y-5 text-[15px] leading-[1.85] text-[#6d7a6f]">
                <p>
                  Murivest Group Ltd is an international commercial real estate services and
                  investment firm operating across East Africa, the United Kingdom, the United
                  States and other international markets. The firm provides brokerage, property and
                  asset management, and investment property services in respect of Grade A
                  income-producing commercial assets — connecting institutional firms,
                  institutional investors and private clients to such assets on a direct,
                  non-pooled, mandate-only basis.
                </p>
                <p>
                  In the United States, Murivest advises on the acquisition, disposition, financing
                  and leasing of commercial property for principals, family offices and
                  institutional investors. Every engagement is mandate-only: scope, representation
                  and compensation are set out in writing for each assignment, and work can include
                  underwriting, market analysis, targeted outreach and coordinated execution from
                  letter of intent through closing.
                </p>
                <p>
                  Engagements are conducted under fiduciary standards and applicable KYC/AML
                  requirements. The firm does not pool capital, operate collective investment
                  schemes, or offer unlicensed financial products — and relevant compensation and
                  conflicts are identified for each specific engagement.
                </p>
              </div>
              <div className="mt-8 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#96744f]">
                <ShieldCheck size={16} strokeWidth={1.5} aria-hidden="true" />
                <span>Mandate-defined. Fiduciary-standard. KYC/AML verified.</span>
              </div>
            </div>

            <div>
              {/* Hairline stat grid — the landing “basis of every engagement” pattern */}
              <div className="grid gap-px border border-[#e3ded2] bg-[#e3ded2] sm:grid-cols-2">
                {[
                  { stat: "Mandate-Only", label: "Scope, representation and fees documented in writing" },
                  { stat: "Non-Pooled", label: "Direct asset engagement — no collective schemes" },
                  { stat: "Fiduciary", label: "Client interests central to every mandate" },
                  { stat: "KYC/AML", label: "Verification before confidential material is shared" },
                ].map((item) => (
                  <div key={item.stat} className="bg-white p-7">
                    <div className={`${DISPLAY} text-2xl text-[#1b4332]`}>{item.stat}</div>
                    <div className="mt-2 text-[10px] font-medium uppercase leading-relaxed tracking-[0.14em] text-[#6d7a6f]">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* At-a-glance definition — GEO summary block */}
              <div className="mt-6 rounded-[16px] border border-[#e3ded2] bg-white p-7 shadow-[0_1px_3px_rgba(0,0,0,0.08)]">
                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#b8956b]">
                  At a glance
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#6d7a6f]">
                  Murivest Group Ltd — brokerage, property and asset management, and investment
                  property services for Grade A income-producing commercial assets across East
                  Africa, the United Kingdom, the United States and other international markets —
                  engaged on a direct, non-pooled, mandate-only basis under fiduciary standards and
                  applicable KYC/AML requirements.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Services ─── */}
      <section className="border-y border-[#e3ded2] bg-[#f0ede6]/60 py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <div className={EYEBROW_GOLD}>
              <span className="h-px w-8 bg-[#b8956b]/60" aria-hidden="true" />
              What We Do
            </div>
            <h2 className={`${H2_LIGHT} mt-5`}>
              Commercial real estate services across the asset lifecycle
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#6d7a6f]">
              From the first introduction to the final closing statement — acquisition,
              disposition, financing, management and leasing support is scoped to each client&apos;s
              objectives and agreed mandate.
            </p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, i) => (
              <article key={service.title} className={`${CARD} p-8`}>
                <div className="mb-6 flex items-center justify-between">
                  <p className="text-[10px] font-medium tracking-[0.22em] text-[#b8956b]">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#b8956b]/40 text-[#b8956b]">
                    <service.icon size={17} strokeWidth={1.5} aria-hidden="true" />
                  </div>
                </div>
                <h3 className={H3}>{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#6d7a6f]">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Property types ─── */}
      <section className="bg-[#faf9f6] py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <div className={EYEBROW_GOLD}>
              <span className="h-px w-8 bg-[#b8956b]/60" aria-hidden="true" />
              Property Types
            </div>
            <h2 className={`${H2_LIGHT} mt-5`}>
              Sector-specific expertise across U.S. commercial real estate
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#6d7a6f]">
              Each property type demands distinct market knowledge, underwriting frameworks and
              counterparty relationships. Murivest maintains dedicated coverage across all major
              U.S. CRE sectors.
            </p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PROPERTY_TYPES.map((type) => {
              const Icon = SECTOR_ICONS[type.slug] || Building2;
              return (
                <Link
                  key={type.slug}
                  href={`/usa/commercial-real-estate/${type.slug}`}
                  className={CARD}
                >
                  <div className="flex h-full flex-col p-8">
                    <div className="mb-6 flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#b8956b]/40 text-[#b8956b]">
                        <Icon size={17} strokeWidth={1.5} aria-hidden="true" />
                      </div>
                      <ArrowRight
                        size={16}
                        className="text-[#b8956b] transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className={H3}>{type.label}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-[#6d7a6f]">
                      {type.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {type.transactionTypes.map((tt) => (
                        <span
                          key={tt}
                          className="rounded-[5px] border border-[#e3ded2] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.1em] text-[#6d7a6f]"
                        >
                          {tt === "sale" ? "For Sale" : "For Lease"}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Who we serve · forest panel ─── */}
      <section className="bg-[#1b4332] py-20 text-[#faf9f6] lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.24em] text-[#b8956b]">
              <span className="h-px w-8 bg-[#b8956b]/60" aria-hidden="true" />
              Who We Serve
            </div>
            <h2 className={H2_DARK}>
              Built for investors who expect institutional-quality execution
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#faf9f6]/70">
              Murivest serves a focused client base across the institutional and private capital
              spectrum — from pension capital to private balance sheets, from first mandate to
              standing relationship.
            </p>
          </div>
          <div className="mt-12 grid gap-px border border-[#faf9f6]/15 bg-[#faf9f6]/15 md:grid-cols-2 lg:grid-cols-4">
            {WHO_WE_SERVE.map((item) => (
              <article key={item.title} className="bg-[#1b4332] p-8">
                <item.icon
                  className="mb-5 h-7 w-7 text-[#b8956b]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <h3 className={H3_DARK}>{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#faf9f6]/70">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Standards of engagement · deep forest panel ─── */}
      <section className="bg-[#0e2a1c] py-20 text-[#faf9f6] lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
            <div>
              <div className="mb-3 inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.24em] text-[#b8956b]">
                <span className="h-px w-8 bg-[#b8956b]/60" aria-hidden="true" />
                Standards of Engagement
              </div>
              <h2 className={H2_DARK}>The basis of every engagement — in plain words.</h2>
              <p className="mt-5 text-[15px] leading-[1.85] text-[#faf9f6]/70">
                Trust in private capital is built as much on refusals as on promises. These five
                commitments describe how Murivest is organised — structurally, not aspirationally —
                and they apply to every U.S. mandate exactly as they apply in Nairobi, London and
                beyond.
              </p>
              <p className="mt-5 border-t border-[#faf9f6]/15 pt-5 text-[11px] leading-relaxed text-[#faf9f6]/45">
                Murivest reserves the right to monitor communications through its internal and
                external networks, consistent with applicable law. Nothing on this page constitutes
                investment advice, a valuation, or an offer of finance.
              </p>
            </div>

            <div className="rounded-[16px] border border-[#b8956b]/40 bg-[#b8956b]/5 p-6 sm:p-8">
              <ul className="grid gap-4">
                {STANDARDS.map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-3 border-l border-[#b8956b]/40 pl-4 text-sm leading-relaxed text-[#faf9f6]/80"
                  >
                    <span
                      className="mt-2.5 h-1 w-1 flex-shrink-0 rounded-full bg-[#b8956b]"
                      aria-hidden="true"
                    />
                    {line}
                  </li>
                ))}
              </ul>
              <div className="mt-8 border-t border-[#b8956b]/25 pt-6">
                <Link
                  href="/usa/contact"
                  className="group inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#b8956b] transition-colors hover:text-[#faf9f6]"
                >
                  <span>Begin a mandate conversation</span>
                  <span
                    className="h-px w-6 bg-current transition-all duration-300 group-hover:w-10"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Process ─── */}
      <section className="bg-[#faf9f6] py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <div className={EYEBROW_GOLD}>
              <span className="h-px w-8 bg-[#b8956b]/60" aria-hidden="true" />
              How Mandates Work
            </div>
            <h2 className={`${H2_LIGHT} mt-5`}>A disciplined, transparent engagement model</h2>
            <p className="mt-4 text-sm leading-relaxed text-[#6d7a6f]">
              Every Murivest engagement follows a structured process designed to protect client
              interests and maximize outcomes — from initial consultation through closing.
            </p>
          </div>
          <div className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step) => (
              <div key={step.number} className="border-t border-[#e3ded2] pt-8">
                <p className="text-[10px] font-medium tracking-[0.22em] text-[#b8956b]">
                  {step.number}
                </p>
                <h3 className={`${H3} mt-4 text-lg`}>{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#6d7a6f]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Entry points ─── */}
      <section className="border-y border-[#e3ded2] bg-[#f0ede6]/60 py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <div className={EYEBROW_GOLD}>
              <span className="h-px w-8 bg-[#b8956b]/60" aria-hidden="true" />
              How to Engage
            </div>
            <h2 className={`${H2_LIGHT} mt-5`}>Start where your mandate starts</h2>
            <p className="mt-4 text-sm leading-relaxed text-[#6d7a6f]">
              Each path opens a scoped conversation — acquire, dispose, lease, capital or research.
            </p>
          </div>
          <div className="mt-12 grid gap-px border border-[#e3ded2] bg-[#e3ded2] sm:grid-cols-2 lg:grid-cols-5">
            {BUYER_JOURNEYS.map((j) => (
              <Link
                key={j.title}
                href={j.href}
                className="group flex flex-col bg-white p-7 transition-colors duration-300 hover:bg-[#f4ecdd]"
              >
                <j.icon
                  className="text-[#b8956b]"
                  size={20}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <h3 className={`${H3} mt-5 text-lg`}>{j.title}</h3>
                <p className="mt-2 flex-1 text-[13px] leading-relaxed text-[#6d7a6f]">
                  {j.description}
                </p>
                <span className="mt-5 inline-flex items-baseline gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#96744f] transition-colors group-hover:text-[#b8956b]">
                  {j.label}
                  <ArrowRight
                    size={13}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Featured properties ─── */}
      {featuredProperties.length > 0 && (
        <section className="bg-white py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-6 lg:px-10">
            <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <div className={EYEBROW_GOLD}>
                  <span className="h-px w-8 bg-[#b8956b]/60" aria-hidden="true" />
                  Current Opportunities
                </div>
                <h2 className={`${H2_LIGHT} mt-5`}>Selected mandate offerings</h2>
                <p className="mt-4 text-sm leading-relaxed text-[#6d7a6f]">
                  A sample of active engagements. Additional opportunities are available to
                  qualified investors on a confidential basis.
                </p>
              </div>
              <Link
                href="/usa/commercial-real-estate"
                className="group hidden shrink-0 items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#96744f] transition-colors hover:text-[#b8956b] sm:flex"
              >
                <span>View all property types</span>
                <span
                  className="h-px w-6 bg-current transition-all duration-300 group-hover:w-10"
                  aria-hidden="true"
                />
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {featuredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── Insights ─── */}
      {recentInsights.length > 0 && (
        <section className="border-t border-[#e3ded2] bg-[#faf9f6] py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-6 lg:px-10">
            <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <div className={EYEBROW_GOLD}>
                  <span className="h-px w-8 bg-[#b8956b]/60" aria-hidden="true" />
                  Market Intelligence
                </div>
                <h2 className={`${H2_LIGHT} mt-5`}>Murivest Research</h2>
                <p className="mt-4 text-sm leading-relaxed text-[#6d7a6f]">
                  Proprietary analysis of U.S. commercial real estate market conditions, cap rate
                  trends and sector dynamics.
                </p>
              </div>
              <Link
                href="/usa/insights"
                className="group hidden shrink-0 items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#96744f] transition-colors hover:text-[#b8956b] sm:flex"
              >
                <span>All insights</span>
                <span
                  className="h-px w-6 bg-current transition-all duration-300 group-hover:w-10"
                  aria-hidden="true"
                />
              </Link>
            </div>
            <div className="grid gap-6 md:grid-cols-3 lg:gap-8">
              {recentInsights.map((article) => (
                <Link
                  key={article.id}
                  href={`/usa/insights#${article.slug}`}
                  className={`${CARD} flex flex-col p-8`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#b8956b]">
                      {article.category.replace(/_/g, " ")}
                    </span>
                    {article.sector && (
                      <>
                        <span className="h-px w-3 bg-[#e3ded2]" aria-hidden="true" />
                        <span className="text-[11px] text-[#6d7a6f]/70">{article.sector}</span>
                      </>
                    )}
                  </div>
                  <h3 className={`${DISPLAY} mt-4 text-[19px] leading-[1.35] text-[#1b4332] transition-colors duration-300 group-hover:text-[#96744f]`}>
                    {article.title}
                  </h3>
                  <p className="mt-3 flex-1 text-[13px] leading-relaxed text-[#6d7a6f]">
                    {article.summary}
                  </p>
                  <div className="mt-5 flex items-center gap-2 text-[11px] text-[#6d7a6f]/70">
                    <FileText size={13} aria-hidden="true" />
                    <span className="tabular-nums">
                      {new Date(article.published_at).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── FAQ · the investors accordion ─── */}
      <section className="bg-[#faf9f6] py-20 lg:py-24">
        <div className="mx-auto max-w-3xl px-6 lg:px-10">
          <div className="mb-12 text-center">
            <div className={`${EYEBROW} mb-3`}>Questions, answered up front</div>
            <h2 className={H2_LIGHT}>What a serious principal asks first.</h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#6d7a6f]">
              Raised here deliberately — before you raise them. If an answer is thinner than you
              would like, press on it in your first conversation with the desk.
            </p>
          </div>
          <div className="divide-y divide-[#e3ded2] overflow-hidden rounded-[16px] border border-[#e3ded2] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08)]">
            {FAQ_ITEMS.map((item) => (
              <details
                key={item.question}
                className="group px-6 py-5 [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-sm font-semibold text-[#1b4332]">
                  {item.question}
                  <span
                    className="mt-2 h-px w-6 flex-shrink-0 bg-[#b8956b] transition-transform duration-300 group-open:rotate-45"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-[#6d7a6f]">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA banner ─── */}
      <section className="bg-[#0e2a1c] py-20 text-center text-[#faf9f6] lg:py-28">
        <div className="mx-auto max-w-3xl px-6 lg:px-10">
          <div className="mb-4 inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.24em] text-[#b8956b]">
            <span className="h-px w-8 bg-[#b8956b]/60" aria-hidden="true" />
            Private Consultation
          </div>
          <h2 className={`${H2_DARK} mx-auto max-w-2xl`}>
            Engage Murivest on your next U.S. commercial real estate mandate
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#faf9f6]/70">
            Whether you are acquiring, disposing, financing, or leasing, our team is ready to
            advise. Start with a confidential consultation.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link href="/usa/contact" className={BTN_GOLD}>
              Request a Mandate
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/usa/investment-sales" className={BTN_GHOST_DARK}>
              View Investment Sales
            </Link>
          </div>
          <p className="mt-8 text-[11px] uppercase tracking-[0.14em] text-[#faf9f6]/45">
            Every engagement is mandate-only and subject to KYC/AML verification
          </p>
        </div>
      </section>
    </div>
  );
}