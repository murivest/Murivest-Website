"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Globe,
  Mail,
  Menu,
  X,
} from "lucide-react";

/* ═══════════════════════════════════════════════════════════════
   FONT SYSTEM — USA
   Cinzel is reserved for page HEROES only (per brand rule).
   Header typography:
   - "The Seasons" (display serif) → wordmark + feature card titles
   - Jost (sans) → nav labels, eyebrows, buttons
   - Times New Roman → editorial descriptions, notes
   Fonts are loaded at layout level (Fontshare link / next/font).
   The stacks below degrade gracefully to Georgia / Times.
   ═══════════════════════════════════════════════════════════════ */

const FONT_SEASONS = "font-['The_Seasons',Georgia,'Times_New_Roman',serif]";
const FONT_SANS = "font-['Jost','Avenir_Next','Segoe_UI',system-ui,sans-serif]";
const FONT_TIMES = "font-['Times_New_Roman',Times,Georgia,serif]";

const FOCUS =
  "focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[#C9A87C]";

const EASE: [number, number, number, number] = [0.23, 1, 0.32, 1];

/* ═══════════════════════════════════════════════════════════════
   NAVIGATION IA — USA (v2)
   Old model: 7 dropdowns + a "More" dumping ground (15 items).
   New model: 5 editorial mega menus + 2 direct links.
     Services       → Acquire / Sell / Capital / Advisory / Brokerage
     Sectors        → 10 asset classes, grouped
     Markets        → 11 states, grouped geographically
     Research       → Research / Insights / Resources
     Who We Serve   → Investors / Mandates / Owners / Deal Flow
     1031 Exchange  → direct link
     About          → direct link
   Every route from the old header is preserved; only /usa/more
   (the hub nobody needed) was retired.
   ═══════════════════════════════════════════════════════════════ */

interface NavLink {
  label: string;
  href: string;
  description?: string;
}

interface MegaColumn {
  heading: string;
  href?: string;
  links: NavLink[];
  sub?: {
    heading: string;
    links: NavLink[];
  };
}

interface MegaFeature {
  eyebrow: string;
  title: string;
  body: string;
  href: string;
  cta: string;
}

interface NavItem {
  label: string;
  /** Hub page — surfaced as a "View all" link inside the mega panel. */
  href?: string;
  columns?: MegaColumn[];
  feature?: MegaFeature;
}

/* ── Services ────────────────────────────────────────────────── */

const SERVICES_ITEM: NavItem = {
  label: "Services",
  columns: [
    {
      heading: "Acquire",
      href: "/usa/acquire",
      links: [
        { label: "Off-Market", href: "/usa/acquire/off-market", description: "Quiet, unlisted opportunities" },
        { label: "Stabilized", href: "/usa/acquire/stabilized", description: "Income-producing core assets" },
        { label: "Value-Add", href: "/usa/acquire/value-add", description: "Upside through repositioning" },
        { label: "Opportunistic", href: "/usa/acquire/opportunistic", description: "Ground-up and heavy lift" },
        { label: "Distressed", href: "/usa/acquire/distressed", description: "Special situations & workouts" },
      ],
    },
    {
      heading: "Sell",
      href: "/usa/sell",
      links: [
        { label: "Investment Sales", href: "/usa/sell/investment-sales", description: "Single-asset dispositions" },
        { label: "Portfolio Sales", href: "/usa/sell/portfolio-sales", description: "Programmatic exits" },
        { label: "Disposition Advisory", href: "/usa/sell/disposition", description: "Strategy, timing, process" },
        { label: "Sale-Leaseback", href: "/usa/sale-leaseback", description: "Unlock capital, retain occupancy" },
      ],
    },
    {
      heading: "Capital & Finance",
      href: "/usa/capital",
      links: [
        { label: "Capital Advisory", href: "/usa/capital/capital-advisory", description: "Structured for the asset" },
        { label: "Capital Introductions", href: "/usa/capital/capital-introduction", description: "Mandate-scoped introductions" },
        { label: "Equity", href: "/usa/capital/equity", description: "Common & preferred" },
        { label: "Debt", href: "/usa/capital/debt", description: "Senior, mezzanine, bridge" },
        { label: "Recapitalization", href: "/usa/capital/recapitalization", description: "Recap & restructure" },
      ],
    },
    {
      heading: "Advisory",
      href: "/usa/advisory",
      links: [
        { label: "Acquisition Advisory", href: "/usa/advisory/acquisition", description: "Buy-side representation" },
        { label: "Disposition Advisory", href: "/usa/advisory/disposition", description: "Sell-side counsel" },
        { label: "Portfolio Advisory", href: "/usa/advisory/portfolio", description: "Hold, sell or refinance" },
        { label: "Strategy", href: "/usa/advisory/strategy", description: "Mandate & portfolio design" },
        { label: "Valuation", href: "/usa/advisory/valuation", description: "Independent underwriting view" },
      ],
      sub: {
        heading: "Brokerage",
        links: [
          { label: "Acquisition", href: "/usa/brokerage/acquisition" },
          { label: "Disposition", href: "/usa/brokerage/disposition" },
          { label: "Investment Sales", href: "/usa/brokerage/investment-sales" },
        ],
      },
    },
  ],
  feature: {
    eyebrow: "Deal Flow",
    title: "Submit a Deal",
    body: "Off-market requirement? Send it confidentially — we respond within one business day.",
    href: "/usa/submit-a-deal",
    cta: "Start a submission",
  },
};

/* ── Sectors ─────────────────────────────────────────────────── */

const SECTORS_ITEM: NavItem = {
  label: "Sectors",
  href: "/usa/properties",
  columns: [
    {
      heading: "Core",
      links: [
        { label: "Multifamily", href: "/usa/properties/multifamily", description: "Primary sector focus" },
        { label: "Office", href: "/usa/properties/office", description: "CBD & suburban workspace" },
        { label: "Industrial", href: "/usa/properties/industrial", description: "Manufacturing & warehouse" },
        { label: "Logistics", href: "/usa/properties/logistics", description: "Distribution & last-mile" },
      ],
    },
    {
      heading: "Specialty",
      links: [
        { label: "Retail", href: "/usa/properties/retail", description: "Power, grocery & neighborhood" },
        { label: "Hospitality", href: "/usa/properties/hospitality", description: "Full & select service" },
        { label: "Healthcare", href: "/usa/properties/healthcare", description: "Medical office & seniors" },
      ],
    },
    {
      heading: "Alternatives",
      links: [
        { label: "Self-Storage", href: "/usa/properties/self-storage", description: "Fragmented ownership" },
        { label: "Data Centers", href: "/usa/properties/data-centers", description: "Digital infrastructure" },
        { label: "Net Lease", href: "/usa/properties/net-lease", description: "Single-tenant, credit-backed" },
      ],
    },
  ],
  feature: {
    eyebrow: "Primary Focus",
    title: "Multifamily",
    body: "Garden to high-rise — our deepest US coverage, from Sun Belt Class A to workforce housing.",
    href: "/usa/properties/multifamily",
    cta: "Explore Multifamily",
  },
};

/* ── Markets ─────────────────────────────────────────────────── */

const MARKETS_ITEM: NavItem = {
  label: "Markets",
  href: "/usa/markets",
  columns: [
    {
      heading: "Southeast",
      links: [
        { label: "Florida", href: "/usa/markets/florida" },
        { label: "Georgia", href: "/usa/markets/georgia" },
        { label: "North Carolina", href: "/usa/markets/north-carolina" },
        { label: "South Carolina", href: "/usa/markets/south-carolina" },
        { label: "Tennessee", href: "/usa/markets/tennessee" },
      ],
    },
    {
      heading: "Sun Belt & Mountain West",
      links: [
        { label: "Texas", href: "/usa/markets/texas" },
        { label: "Arizona", href: "/usa/markets/arizona" },
        { label: "Nevada", href: "/usa/markets/nevada" },
        { label: "Colorado", href: "/usa/markets/colorado" },
      ],
    },
    {
      heading: "Coastal Gateways",
      links: [
        { label: "California", href: "/usa/markets/california" },
        { label: "New York", href: "/usa/markets/new-york" },
      ],
    },
  ],
  feature: {
    eyebrow: "Coverage",
    title: "National, by mandate",
    body: "Eleven core states today — additional US markets are considered selectively, where the mandate merits it.",
    href: "/usa/markets",
    cta: "View all markets",
  },
};

/* ── Research ────────────────────────────────────────────────── */

const RESEARCH_ITEM: NavItem = {
  label: "Research",
  href: "/usa/research",
  columns: [
    {
      heading: "Research",
      href: "/usa/research",
      links: [
        { label: "Market Reports", href: "/usa/research/market-reports", description: "Metro-level fundamentals" },
        { label: "Investment Theses", href: "/usa/research/investment-theses", description: "Where we see asymmetry" },
        { label: "Sector Research", href: "/usa/research/sector-research", description: "Deep dives by asset class" },
        { label: "Market Outlook", href: "/usa/research/market-outlook", description: "The quarterly house view" },
        { label: "Intelligence", href: "/usa/research/intelligence", description: "Off-market signals" },
      ],
    },
    {
      heading: "Insights",
      href: "/usa/insights",
      links: [
        { label: "Articles", href: "/usa/insights/articles", description: "Long-form perspectives" },
        { label: "Analysis", href: "/usa/insights/analysis", description: "Data-led essays" },
        { label: "Commentary", href: "/usa/insights/commentary", description: "Timely market takes" },
      ],
    },
    {
      heading: "Resources",
      href: "/usa/resources",
      links: [
        { label: "Guides", href: "/usa/resources/guides", description: "Step-by-step playbooks" },
        { label: "Glossary", href: "/usa/resources/glossary", description: "Terms, plainly defined" },
        { label: "Calculators", href: "/usa/resources/calculators", description: "Run the numbers" },
        { label: "Checklists", href: "/usa/resources/checklists", description: "Diligence, organised" },
      ],
    },
  ],
  feature: {
    eyebrow: "House View",
    title: "US Market Outlook",
    body: "The quarterly read on capital flows, pricing and the sectors we underwrite.",
    href: "/usa/research/market-outlook",
    cta: "Read the outlook",
  },
};

/* ── Who We Serve ────────────────────────────────────────────── */

const CLIENTS_ITEM: NavItem = {
  label: "Who We Serve",
  columns: [
    {
      heading: "Capital Partners",
      href: "/usa/investors",
      links: [
        { label: "Family Offices", href: "/usa/investors/family-offices", description: "Direct, discreet mandates" },
        { label: "Private Equity", href: "/usa/investors/private-equity", description: "Portfolio velocity" },
        { label: "Institutional Investors", href: "/usa/investors/institutional", description: "Core to opportunistic" },
        { label: "High Net Worth", href: "/usa/investors/high-net-worth", description: "Scaling into real assets" },
        { label: "UHNW Investors", href: "/usa/investors/ultra-high-net-worth", description: "Complex, cross-border" },
        { label: "International", href: "/usa/investors/international", description: "US entry and exit" },
        { label: "Developers", href: "/usa/investors/developers", description: "Developer-side mandates" },
      ],
    },
    {
      heading: "Mandates",
      href: "/usa/invest",
      links: [
        { label: "Investment Strategies", href: "/usa/invest/strategies", description: "How we invest" },
        { label: "Investment Criteria", href: "/usa/invest/criteria", description: "What we underwrite" },
        { label: "Mandates", href: "/usa/invest/mandates", description: "Engagement models" },
        { label: "Opportunities", href: "/usa/invest/opportunities", description: "Current focus areas" },
      ],
    },
    {
      heading: "Owners & Developers",
      href: "/usa/owners",
      links: [
        { label: "Developers", href: "/usa/developers", description: "Sites, land & joint ventures" },
        { label: "Asset Sales", href: "/usa/owners/asset-sales", description: "Single-asset exits" },
        { label: "Portfolio Sales", href: "/usa/owners/portfolio-sales", description: "Programmatic exits" },
        { label: "Recapitalization", href: "/usa/owners/recapitalization", description: "New capital stacks" },
        { label: "Development Sites", href: "/usa/developers/development-sites", description: "Entitled & pre-development" },
        { label: "Land", href: "/usa/developers/land", description: "Strategic positions" },
        { label: "Joint Ventures", href: "/usa/developers/joint-ventures", description: "Co-investment structures" },
      ],
    },
    {
      heading: "Deal Flow",
      href: "/usa/deals",
      links: [
        { label: "Featured Deals", href: "/usa/deals/featured", description: "Live mandates" },
        { label: "Off-Market Deals", href: "/usa/deals/off-market", description: "Never publicly listed" },
        { label: "Institutional Deals", href: "/usa/deals/institutional", description: "Screened for scale" },
        { label: "Private Deals", href: "/usa/deals/private", description: "Qualified investors only" },
        { label: "Portfolio", href: "/usa/portfolio", description: "Selected track record" },
        { label: "Submit a Deal", href: "/usa/submit-a-deal", description: "Send your requirement" },
      ],
    },
  ],
  feature: {
    eyebrow: "How We Engage",
    title: "Mandate first",
    body: "Advisory only. No pooled capital. Every engagement begins with a signed mandate and KYC/AML.",
    href: "/usa/about",
    cta: "Our principles",
  },
};

const DIRECT_ITEMS: NavItem[] = [
  { label: "1031 Exchange", href: "/usa/1031-exchange" },
  { label: "About", href: "/usa/about" },
];

const NAV: NavItem[] = [
  SERVICES_ITEM,
  SECTORS_ITEM,
  MARKETS_ITEM,
  RESEARCH_ITEM,
  CLIENTS_ITEM,
  ...DIRECT_ITEMS,
];

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/* ──────────────────────────────────────────────────────────────
   MEGA COLUMN (editorial hairline lists + Times descriptions)
   ────────────────────────────────────────────────────────────── */

function MegaColumn({
  col,
  onNavigate,
}: {
  col: MegaColumn;
  onNavigate: () => void;
}) {
  return (
    <div className="min-w-0">
      {/* Column heading */}
      <div className="flex items-center justify-between gap-2 border-b border-[#17251D]/10 pb-2.5">
        {col.href ? (
          <Link
            href={col.href}
            onClick={onNavigate}
            className={`group/head inline-flex items-center gap-1.5 ${FOCUS}`}
          >
            <span className="text-[9px] uppercase tracking-[0.28em] text-[#8B7355] transition-colors group-hover/head:text-[#0B3D2E]">
              {col.heading}
            </span>
            <ArrowUpRight
              size={10}
              strokeWidth={1.5}
              className="text-[#C9A87C] opacity-0 transition-opacity group-hover/head:opacity-100"
            />
          </Link>
        ) : (
          <span className="text-[9px] uppercase tracking-[0.28em] text-[#8B7355]">
            {col.heading}
          </span>
        )}
      </div>

      {/* Primary links */}
      <ul className="mt-2">
        {col.links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              onClick={onNavigate}
              className={`group/link block py-[7px] ${FOCUS}`}
            >
              <span className="flex items-baseline justify-between gap-3">
                <span className="text-[12.5px] leading-snug text-[#2C2C2C] transition-colors group-hover/link:text-[#0B3D2E]">
                  {l.label}
                </span>
                <ArrowUpRight
                  size={11}
                  strokeWidth={1.5}
                  className="mt-0.5 shrink-0 text-[#C9A87C] opacity-0 transition-all duration-200 group-hover/link:translate-x-0.5 group-hover/link:opacity-100"
                />
              </span>
              {l.description && (
                <span
                  className={`${FONT_TIMES} mt-0.5 block text-[11px] italic leading-snug text-[#6F6A62]`}
                >
                  {l.description}
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>

      {/* Optional sub-group (e.g. Brokerage inside Advisory) */}
      {col.sub && (
        <div className="mt-3">
          <div className="flex items-center gap-2.5">
            <span className="text-[8px] uppercase tracking-[0.26em] text-[#5A5A5A]">
              {col.sub.heading}
            </span>
            <span className="h-px flex-1 bg-[#E5E2DC]" />
          </div>
          <ul className="mt-1.5">
            {col.sub.links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={onNavigate}
                  className={`group/link flex items-center justify-between gap-3 py-[6px] ${FOCUS}`}
                >
                  <span className="text-[11.5px] text-[#5A5A5A] transition-colors group-hover/link:text-[#0B3D2E]">
                    {l.label}
                  </span>
                  <ArrowUpRight
                    size={10}
                    strokeWidth={1.5}
                    className="shrink-0 text-[#C9A87C] opacity-0 transition-opacity group-hover/link:opacity-100"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────
   MEGA FEATURE CARD (dark ink panel, The Seasons title)
   ────────────────────────────────────────────────────────────── */

function MegaFeature({
  feature,
  onNavigate,
}: {
  feature: MegaFeature;
  onNavigate: () => void;
}) {
  return (
    <aside className="hidden w-[264px] shrink-0 flex-col justify-between bg-[#17251D] p-6 lg:flex xl:p-7">
      <div>
        <p className="text-[8.5px] uppercase tracking-[0.3em] text-[#C9A87C]">
          {feature.eyebrow}
        </p>
        <h3
          className={`${FONT_SEASONS} mt-3 text-[19px] leading-snug text-[#F8F7F4]`}
        >
          {feature.title}
        </h3>
        <p className={`${FONT_TIMES} mt-3 text-[12px] leading-relaxed text-[#F8F7F4]/60`}>
          {feature.body}
        </p>
      </div>
      <Link
        href={feature.href}
        onClick={onNavigate}
        className={`mt-6 inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.22em] text-[#C9A87C] transition-colors hover:text-[#F8F7F4] ${FOCUS}`}
      >
        {feature.cta}
        <ArrowRight size={11} strokeWidth={1.5} />
      </Link>
    </aside>
  );
}

/* ──────────────────────────────────────────────────────────────
   MOBILE ACCORDION SECTION
   ────────────────────────────────────────────────────────────── */

function MobileSection({
  item,
  isOpen,
  onToggle,
  onNavigate,
}: {
  item: NavItem;
  isOpen: boolean;
  onToggle: () => void;
  onNavigate: () => void;
}) {
  const reduce = useReducedMotion();

  return (
    <div className="border-b border-[#17251D]/10">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className={`flex min-h-[48px] w-full items-center justify-between py-3.5 text-left ${FOCUS}`}
      >
        <span className="text-[11px] uppercase tracking-[0.2em] text-[#2C2C2C]">
          {item.label}
        </span>
        <ChevronDown
          size={13}
          strokeWidth={1.5}
          className={`text-[#8B7355] transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.25, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="space-y-5 pb-5 pr-2">
              {item.columns!.map((col) => (
                <div key={col.heading}>
                  {col.href ? (
                    <Link
                      href={col.href}
                      onClick={onNavigate}
                      className={`group/col inline-flex items-center gap-1.5 ${FOCUS}`}
                    >
                      <span className="text-[8.5px] uppercase tracking-[0.28em] text-[#8B7355] transition-colors group-hover/col:text-[#0B3D2E]">
                        {col.heading}
                      </span>
                      <ArrowUpRight
                        size={9}
                        strokeWidth={1.5}
                        className="text-[#C9A87C]"
                      />
                    </Link>
                  ) : (
                    <p className="text-[8.5px] uppercase tracking-[0.28em] text-[#8B7355]">
                      {col.heading}
                    </p>
                  )}
                  <ul className="mt-1">
                    {col.links.map((l) => (
                      <li key={l.href}>
                        <Link
                          href={l.href}
                          onClick={onNavigate}
                          className={`flex min-h-[40px] items-center justify-between gap-3 border-b border-[#17251D]/[0.05] py-2 last:border-b-0 ${FOCUS}`}
                        >
                          <span className="text-[13px] text-[#2C2C2C]">{l.label}</span>
                          <ArrowUpRight
                            size={11}
                            strokeWidth={1.5}
                            className="shrink-0 text-[#C9A87C]/80"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  {col.sub && (
                    <div className="mt-2">
                      <p className="text-[8px] uppercase tracking-[0.26em] text-[#5A5A5A]">
                        {col.sub.heading}
                      </p>
                      <ul className="mt-1">
                        {col.sub.links.map((l) => (
                          <li key={l.href}>
                            <Link
                              href={l.href}
                              onClick={onNavigate}
                              className={`flex min-h-[36px] items-center justify-between gap-3 py-1.5 ${FOCUS}`}
                            >
                              <span className="text-[12px] text-[#5A5A5A]">{l.label}</span>
                              <ArrowUpRight
                                size={10}
                                strokeWidth={1.5}
                                className="shrink-0 text-[#C9A87C]/80"
                              />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}

              {/* Hub overview link */}
              {item.href && (
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  className={`inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.2em] text-[#8B7355] transition-colors hover:text-[#17251D] ${FOCUS}`}
                >
                  View all {item.label}
                  <ArrowUpRight size={10} strokeWidth={1.5} />
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   MAIN HEADER
   ────────────────────────────────────────────────────────────── */

export default function UsaHeader() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedMobile, setExpandedMobile] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const reduce = useReducedMotion();
  const pathname = usePathname() ?? "";

  const closeNow = useCallback(() => setOpenMenu(null), []);

  const closeAllMobile = useCallback(() => {
    setMobileOpen(false);
    setExpandedMobile(null);
  }, []);

  /* Hover opens and persists. Click on the trigger toggles closed. */
  const openMega = useCallback((label: string) => setOpenMenu(label), []);
  const toggleMega = useCallback((label: string) => {
    setOpenMenu((prev) => (prev === label ? null : label));
  }, []);

  /* Condense on scroll */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Escape closes everything */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeNow();
        setMobileOpen(false);
        setExpandedMobile(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeNow]);

  /* Route change closes everything */
  useEffect(() => {
    closeNow();
    setMobileOpen(false);
    setExpandedMobile(null);
  }, [pathname, closeNow]);

  /* Lock body scroll behind the mobile drawer */
  useEffect(() => {
    document.documentElement.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [mobileOpen]);

  const openItem = NAV.find((n) => n.label === openMenu) ?? null;

  const isSectionActive = (item: NavItem) => {
    const targets: string[] = [];
    if (item.href) targets.push(item.href);
    item.columns?.forEach((c) => {
      if (c.href) targets.push(c.href);
      c.links.forEach((l) => targets.push(l.href));
      c.sub?.links.forEach((l) => targets.push(l.href));
    });
    return targets.some((h) => pathname === h || pathname.startsWith(`${h}/`));
  };

  return (
    <header className={`sticky top-0 z-40 ${FONT_SANS} antialiased`}>
      {/* ── UTILITY BAR — compliance + global contact ── */}
      <div
        className={`hidden overflow-hidden bg-[#17251D] transition-all duration-300 md:block ${
          scrolled ? "max-h-0" : "max-h-10"
        }`}
      >
        <div className="mx-auto flex h-9 max-w-[1400px] items-center justify-between border-b border-[#C9A87C]/25 px-6 lg:px-10 xl:px-12">
          <p className="text-[8.5px] uppercase tracking-[0.24em] text-[#F8F7F4]/50">
            Independent advisory
            <span className="mx-1.5 text-[#C9A87C]">·</span>
            No pooled capital
            <span className="mx-1.5 text-[#C9A87C]">·</span>
            By mandate only
          </p>
          <div className="flex items-center gap-5">
            <a
              href="mailto:capital@murivest.com"
              className={`inline-flex items-center gap-1.5 text-[9px] uppercase tracking-[0.14em] text-[#F8F7F4]/60 transition-colors hover:text-[#C9A87C] ${FOCUS}`}
            >
              <Mail size={11} strokeWidth={1.5} />
              capital@murivest.com
            </a>
            <span className="h-3 w-px bg-[#F8F7F4]/20" />
            <a
              href="https://murivest.com"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 text-[9px] uppercase tracking-[0.14em] text-[#F8F7F4]/60 transition-colors hover:text-[#C9A87C] ${FOCUS}`}
            >
              <Globe size={11} strokeWidth={1.5} />
              Global — murivest.com
            </a>
          </div>
        </div>
      </div>

      {/* ── MAIN BAR ── */}
      <div
        className={`border-b border-[#E5E2DC] bg-[#F8F7F4]/95 backdrop-blur-sm transition-all duration-300 ${
          scrolled ? "shadow-[0_10px_30px_-18px_rgba(23,37,29,0.35)]" : ""
        }`}
      >
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10 xl:px-12">
          <div
            className={`flex items-center justify-between transition-all duration-300 ${
              scrolled ? "h-[56px]" : "h-[68px]"
            }`}
          >
            {/* Wordmark */}
            <Link
              href="/usa"
              aria-label="Murivest USA — home"
              className={`group flex shrink-0 items-center gap-3 ${FOCUS}`}
            >
              <span
                className={`${FONT_SEASONS} text-[18px] leading-none tracking-[0.14em] text-[#17251D] transition-colors duration-300 group-hover:text-[#0B3D2E]`}
              >
                MURIVEST
              </span>
              <span className="flex flex-col gap-[5px] pt-[2px]">
                <span className="block h-px w-7 bg-[#C9A87C]" />
                <span className="text-[8px] uppercase leading-none tracking-[0.42em] text-[#8B7355]">
                  USA
                </span>
              </span>
            </Link>

            {/* Desktop navigation */}
            <nav
              aria-label="Murivest USA primary"
              className="hidden h-full items-stretch lg:flex"
            >
              {NAV.map((item) => {
                const active = openMenu === item.label;
                const sectionActive = isSectionActive(item);
                const hasMega = Boolean(item.columns);

                const triggerCls = `relative flex h-full items-center gap-1.5 px-3 text-[9.5px] uppercase tracking-[0.16em] transition-colors duration-300 xl:px-4 xl:text-[10px] ${
                  active
                    ? "text-[#8B7355]"
                    : sectionActive
                      ? "text-[#17251D]"
                      : "text-[#2C2C2C] hover:text-[#8B7355]"
                } ${FOCUS}`;

                return (
                  <div
                    key={item.label}
                    className="relative flex h-full items-center"
                    onMouseEnter={
                      hasMega ? () => openMega(item.label) : undefined
                    }
                  >
                    {hasMega ? (
                      /* Hover opens; click toggles the panel open/closed */
                      <button
                        type="button"
                        aria-haspopup="true"
                        aria-expanded={active}
                        aria-controls={`mega-${slugify(item.label)}`}
                        onClick={() => toggleMega(item.label)}
                        className={triggerCls}
                      >
                        {item.label}
                        <ChevronDown
                          size={9}
                          strokeWidth={1.5}
                          className={`transition-transform duration-300 ${
                            active ? "rotate-180 text-[#C9A87C]" : "text-[#8B7355]/70"
                          }`}
                        />
                        <span
                          className={`absolute inset-x-3 bottom-0 h-[2px] origin-left bg-[#C9A87C] transition-transform duration-300 xl:inset-x-4 ${
                            active ? "scale-x-100" : "scale-x-0"
                          }`}
                        />
                      </button>
                    ) : (
                      /* Direct link */
                      <Link
                        href={item.href!}
                        aria-current={
                          pathname === item.href ? "page" : undefined
                        }
                        className={triggerCls}
                      >
                        {item.label}
                        <span
                          className={`absolute inset-x-3 bottom-0 h-[2px] origin-left bg-[#C9A87C] transition-transform duration-300 xl:inset-x-4 ${
                            sectionActive ? "scale-x-100" : "scale-x-0"
                          }`}
                        />
                      </Link>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Actions */}
            <div className="flex shrink-0 items-center gap-2 xl:gap-3">
              <Link
                href="/usa/contact"
                className={`hidden px-2 text-[9px] uppercase tracking-[0.18em] text-[#5A5A5A] transition-colors hover:text-[#17251D] lg:inline-flex lg:items-center ${FOCUS}`}
              >
                Contact
              </Link>
              <Link
                href="/usa/submit-a-deal"
                className={`hidden items-center gap-1.5 border border-[#17251D]/20 px-3.5 py-2 text-[9px] uppercase tracking-[0.18em] text-[#17251D] transition-colors hover:border-[#C9A87C] hover:text-[#8B7355] xl:inline-flex ${FOCUS}`}
              >
                Submit a Deal
                <ArrowUpRight size={10} strokeWidth={1.5} />
              </Link>
              <Link
                href="/usa/contact"
                className={`hidden items-center bg-[#17251D] px-4 py-2.5 text-[9px] uppercase tracking-[0.2em] text-[#F8F7F4] transition-colors hover:bg-[#0B3D2E] sm:inline-flex sm:items-center ${FOCUS}`}
              >
                Request a Mandate
              </Link>
              <button
                type="button"
                onClick={() => {
                  setOpenMenu(null);
                  setMobileOpen((o) => !o);
                }}
                aria-expanded={mobileOpen}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                className={`flex min-h-[44px] min-w-[44px] items-center justify-center text-[#17251D] lg:hidden ${FOCUS}`}
              >
                {mobileOpen ? (
                  <X size={20} strokeWidth={1.5} />
                ) : (
                  <Menu size={20} strokeWidth={1.5} />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── DESKTOP MEGA PANEL ── */}
      <AnimatePresence>
        {openItem && openItem.columns && (
          <motion.div
            key={openItem.label}
            id={`mega-${slugify(openItem.label)}`}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: reduce ? 0 : 0.22, ease: EASE }}
            className="absolute inset-x-0 top-full z-40 hidden lg:block"
            onMouseEnter={() => openMega(openItem.label)}
          >
            <div className="border-t border-[#C9A87C]/40 bg-[#F8F7F4] shadow-[0_36px_70px_-30px_rgba(23,37,29,0.35)]">
              <div className="mx-auto max-w-[1400px] px-6 py-9 lg:px-10 xl:px-12">
                <div className="flex items-start gap-10">
                  <div
                    className="grid flex-1 gap-x-10"
                    style={{
                      gridTemplateColumns: `repeat(${openItem.columns.length}, minmax(0, 1fr))`,
                    }}
                  >
                    {openItem.columns.map((col) => (
                      <MegaColumn
                        key={col.heading}
                        col={col}
                        onNavigate={closeNow}
                      />
                    ))}
                  </div>
                  {openItem.feature && (
                    <MegaFeature
                      feature={openItem.feature}
                      onNavigate={closeNow}
                    />
                  )}
                </div>

                {/* Hub overview link — keeps hub pages reachable now that
                    the trigger itself toggles the panel instead of navigating */}
                {openItem.href && (
                  <div className="mt-7 border-t border-[#E5E2DC] pt-4">
                    <Link
                      href={openItem.href}
                      onClick={closeNow}
                      className={`group inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.2em] text-[#8B7355] transition-colors hover:text-[#17251D] ${FOCUS}`}
                    >
                      View all {openItem.label}
                      <ArrowUpRight
                        size={11}
                        strokeWidth={1.5}
                        className="text-[#C9A87C] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── DESKTOP SCRIM ── */}
      <AnimatePresence>
        {openItem && openItem.columns && (
          <motion.div
            key="mega-scrim"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.2 }}
            className="fixed inset-0 z-30 hidden bg-[#17251D]/[0.22] lg:block"
            onClick={closeNow}
          />
        )}
      </AnimatePresence>

      {/* ── MOBILE DRAWER ── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="mobile-scrim"
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.2 }}
              className="fixed inset-0 z-[60] bg-[#0B1712]/55 lg:hidden"
              style={{
                WebkitBackdropFilter: "blur(3px)",
                backdropFilter: "blur(3px)",
              }}
              onClick={closeAllMobile}
            />
            <motion.aside
              key="mobile-panel"
              role="dialog"
              aria-modal="true"
              aria-label="Murivest USA navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: reduce ? 0 : 0.32, ease: EASE }}
              className="fixed inset-y-0 right-0 z-[70] flex w-full max-w-[430px] flex-col bg-[#F8F7F4] lg:hidden"
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between border-b border-[#E5E2DC] px-5 py-3.5">
                <Link
                  href="/usa"
                  onClick={closeAllMobile}
                  aria-label="Murivest USA — home"
                  className={`group flex items-center gap-2.5 ${FOCUS}`}
                >
                  <span
                    className={`${FONT_SEASONS} text-[15px] tracking-[0.14em] text-[#17251D]`}
                  >
                    MURIVEST
                  </span>
                  <span className="flex flex-col gap-[4px] pt-[1px]">
                    <span className="block h-px w-6 bg-[#C9A87C]" />
                    <span className="text-[7.5px] uppercase leading-none tracking-[0.4em] text-[#8B7355]">
                      USA
                    </span>
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={closeAllMobile}
                  aria-label="Close menu"
                  className={`-mr-2 flex min-h-[44px] min-w-[44px] items-center justify-center text-[#17251D] ${FOCUS}`}
                >
                  <X size={20} strokeWidth={1.5} />
                </button>
              </div>

              {/* Drawer nav */}
              <nav
                aria-label="Murivest USA mobile"
                className="flex-1 overflow-y-auto px-5 py-2"
              >
                {NAV.map((item) =>
                  item.columns ? (
                    <MobileSection
                      key={item.label}
                      item={item}
                      isOpen={expandedMobile === item.label}
                      onToggle={() =>
                        setExpandedMobile((prev) =>
                          prev === item.label ? null : item.label
                        )
                      }
                      onNavigate={closeAllMobile}
                    />
                  ) : (
                    <div
                      key={item.label}
                      className="border-b border-[#17251D]/10"
                    >
                      <Link
                        href={item.href!}
                        onClick={closeAllMobile}
                        aria-current={
                          pathname === item.href ? "page" : undefined
                        }
                        className={`flex min-h-[48px] items-center justify-between py-3.5 ${FOCUS}`}
                      >
                        <span className="text-[11px] uppercase tracking-[0.2em] text-[#2C2C2C]">
                          {item.label}
                        </span>
                        <ArrowUpRight
                          size={12}
                          strokeWidth={1.5}
                          className="text-[#8B7355]"
                        />
                      </Link>
                    </div>
                  )
                )}
              </nav>

              {/* Drawer footer */}
              <div className="space-y-3 border-t border-[#E5E2DC] bg-[#F1EFE9]/70 px-5 py-5">
                <Link
                  href="/usa/submit-a-deal"
                  onClick={closeAllMobile}
                  className={`group flex items-center justify-between gap-3 border border-[#C9A87C]/50 bg-white/60 p-4 ${FOCUS}`}
                >
                  <span>
                    <span className="block text-[8px] uppercase tracking-[0.3em] text-[#8B7355]">
                      Deal Flow
                    </span>
                    <span
                      className={`${FONT_SEASONS} mt-1 block text-[15px] text-[#17251D]`}
                    >
                      Submit a Deal
                    </span>
                  </span>
                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.5}
                    className="text-[#C9A87C] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>

                <Link
                  href="/usa/contact"
                  onClick={closeAllMobile}
                  className={`flex min-h-[48px] w-full items-center justify-center bg-[#17251D] text-[10px] uppercase tracking-[0.22em] text-[#F8F7F4] transition-colors hover:bg-[#0B3D2E] ${FOCUS}`}
                >
                  Request a Mandate
                </Link>
                <Link
                  href="/usa/contact"
                  onClick={closeAllMobile}
                  className={`flex min-h-[48px] w-full items-center justify-center gap-2 border border-[#17251D]/25 text-[10px] uppercase tracking-[0.22em] text-[#17251D] transition-colors hover:border-[#C9A87C] hover:text-[#8B7355] ${FOCUS}`}
                >
                  <Mail size={12} strokeWidth={1.5} />
                  Contact Us
                </Link>
                <a
                  href="mailto:capital@murivest.com"
                  className={`flex min-h-[36px] items-center justify-center gap-2 text-[9px] uppercase tracking-[0.2em] text-[#5A5A5A] transition-colors hover:text-[#17251D] ${FOCUS}`}
                >
                  capital@murivest.com
                </a>
                <p className="pt-1 text-center text-[8px] uppercase tracking-[0.24em] text-[#5A5A5A]/80">
                  Independent advisory · No pooled capital
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}