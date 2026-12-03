'use client'

/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — UNITED KINGDOM HEADER
   Country sub-header for the /united-kingdom site. Sits beneath the global
   chrome (sticky top-[56px], 48px bar) and is styled 1:1 with the global
   homepage's design system — the entrance-hall aesthetic, carried into
   navigation. Hairlines and whitespace, never boxes.

   Design system (aligned with the global homepage):
     Fonts:   The Seasons (wordmark, taglines, column numerals) — self-hosted
              via @font-face with a serif fallback stack, byte-identical to
              the homepage's FONT_CSS. Drop the licensed .woff2 files into
              /public/fonts/ and both homepage and header resolve together.
              Jost 300/400/500 (labels, buttons, chrome) via next/font.
              Times New Roman (descriptions, body copy) — system font.
     Palette: deep green #17251D (bar, panels — the hero green) ·
              ivory #F8F7F4 · hairlines white/10–15 on dark · bronze #8B7355 ·
              gold #C9A87C · deep green #0B3D2E (ivory-button ink) ·
              overlay #0A1F15.
     Motifs:  gold-rule eyebrows · Seasons italic taglines · numbered hairline
              link columns (01, 02, …) · extending hairline rules on hover ·
              the rotating "+" of the homepage FAQ · region chip beside the
              Seasons wordmark.
     Motion:  CSS only — no animation library. One keyframe (mrPanelIn) with
              the homepage's cubic-bezier easing, disabled under
              prefers-reduced-motion. framer-motion and lucide-react are
              deliberately not used here.

   Structure:
     · 48px bar — Seasons wordmark + "United Kingdom" chip, eight nav
       sections, Private Office link, Acquire CTA (hairline burger below xl).
     · Full-width dropdown panels — left rail (eyebrow, tagline, description,
       overview rule-link) + numbered link columns separated by hairlines.
     · Mobile — fixed panel at top-[104px] beneath the bar, quiet accordions
       with the rotating "+", full-width CTAs, the city strip and the
       compliance line.

   Every href below resolves to a route built by the UK expansion package.
   ═══════════════════════════════════════════════════════════════════════════ */

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

/* ─── FONTS (local, system fallback) ───────────────────────────── */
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
@font-face {
  font-family: 'Jost';
  src: local('Arial'), local('Helvetica'), local('sans-serif');
  font-weight: 300;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'Jost';
  src: local('Arial'), local('Helvetica'), local('sans-serif');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'Jost';
  src: local('Arial'), local('Helvetica'), local('sans-serif');
  font-weight: 500;
  font-style: normal;
  font-display: swap;
}
.seasons { font-family: 'The Seasons', Georgia, 'Times New Roman', serif; }
.tnr { font-family: 'Times New Roman', Times, Georgia, serif; }
.font-jost { font-family: 'Jost', Arial, Helvetica, sans-serif; }
`;

/* ─── MOTION (homepage easing, CSS only) ──────────────────────── */
const MOTION_CSS = `
@keyframes mrPanelIn { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: translateY(0); } }
.mr-panel { animation: mrPanelIn .3s cubic-bezier(.25,.1,.25,1) both; }
@media (prefers-reduced-motion: reduce) { .mr-panel { animation: none; } }
`;

/* ─── SHARED TOKENS ───────────────────────────────────────────── */
const PAD = 'mx-auto max-w-[1400px] px-6 md:px-12 lg:px-16';
const FOCUS =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A87C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#17251D]';

/* ─── TYPES ───────────────────────────────────────────────────── */
type DropdownItem = { label: string; href: string; sub?: string };
type DropdownColumn = { heading: string; items: DropdownItem[] };
type NavSection = {
  label: string;
  href: string;
  tagline: string;
  description: string;
  columns: DropdownColumn[];
};

/* ═══════════════════════════════════════════════════════════════
   NAVIGATION CONFIGURATION — United Kingdom
   Every href below is a route built by the UK expansion package.
   ═══════════════════════════════════════════════════════════════ */
const UK_NAV: NavSection[] = [
  {
    label: 'Buy',
    href: '/united-kingdom/buy',
    tagline: 'The register.',
    description:
      'The current register and the routes into it — residential, commercial, new-build and land, presented for private and institutional buyers.',
    columns: [
      {
        heading: 'The register',
        items: [
          { label: 'All listings', href: '/united-kingdom/listings', sub: 'The full managed dataset' },
          { label: 'For sale', href: '/united-kingdom/listings/for-sale' },
          { label: 'To let', href: '/united-kingdom/listings/to-let' },
          { label: 'Recently added', href: '/united-kingdom/listings/recently-added', sub: 'Latest additions to the dataset' },
          { label: 'Auctions', href: '/united-kingdom/listings/auctions' },
          { label: 'Off-market', href: '/united-kingdom/listings/off-market', sub: 'Authorised access only' },
        ],
      },
      {
        heading: 'Residential',
        items: [
          { label: 'Residential property', href: '/united-kingdom/buy/residential-property' },
          { label: 'Apartments', href: '/united-kingdom/buy/apartments' },
          { label: 'New-build apartments', href: '/united-kingdom/buy/new-build-apartments' },
          { label: 'Luxury property', href: '/united-kingdom/buy/luxury-property' },
          { label: 'First-time buyers', href: '/united-kingdom/buy/first-time-buyers' },
        ],
      },
      {
        heading: 'Commercial & land',
        items: [
          { label: 'Commercial property', href: '/united-kingdom/buy/commercial-property' },
          { label: 'Investment property', href: '/united-kingdom/buy/investment-property' },
          { label: 'Buy-to-let', href: '/united-kingdom/buy/buy-to-let' },
          { label: 'Development land', href: '/united-kingdom/buy/development-land' },
          { label: 'All developments', href: '/united-kingdom/developments', sub: 'Schemes with full configurations' },
          { label: 'Apartments for sale', href: '/united-kingdom/apartments-for-sale' },
        ],
      },
    ],
  },
  {
    label: 'Rent',
    href: '/united-kingdom/rent',
    tagline: 'Space, quietly found.',
    description:
      'Occupier-led search across office, retail, industrial and residential space — let on documented terms.',
    columns: [
      {
        heading: 'Commercial',
        items: [
          { label: 'Offices', href: '/united-kingdom/rent/offices' },
          { label: 'Retail', href: '/united-kingdom/rent/retail' },
          { label: 'Industrial', href: '/united-kingdom/rent/industrial' },
          { label: 'Warehouses', href: '/united-kingdom/rent/warehouses' },
          { label: 'Commercial property', href: '/united-kingdom/rent/commercial-property' },
          { label: 'Commercial property to let', href: '/united-kingdom/commercial-property-to-let' },
        ],
      },
      {
        heading: 'Residential',
        items: [
          { label: 'Residential property', href: '/united-kingdom/rent/residential-property' },
          { label: 'Apartments', href: '/united-kingdom/rent/apartments' },
          { label: 'To-let register', href: '/united-kingdom/listings/to-let', sub: 'The full availability list' },
        ],
      },
    ],
  },
  {
    label: 'Invest',
    href: '/united-kingdom/invest',
    tagline: 'Yield, underwritten.',
    description:
      'Acquisition strategy, allocation and cross-border counsel — mandate-based engagements for private and institutional capital.',
    columns: [
      {
        heading: 'Routes to market',
        items: [
          { label: 'Investment opportunities', href: '/united-kingdom/listings', sub: 'Published UK availability' },
          { label: 'Acquisition mandate', href: '/united-kingdom/acquisition-mandate', sub: 'Mandated acquisition search' },
          { label: 'Off-market', href: '/united-kingdom/invest/off-market', sub: 'Discreet, authorised introductions' },
          { label: 'Institutional investors', href: '/united-kingdom/invest/institutional-investors', sub: 'Core capital engagement' },
          { label: 'Strategy', href: '/united-kingdom/invest/strategy' },
          { label: 'Opportunities', href: '/united-kingdom/invest/opportunities' },
        ],
      },
      {
        heading: 'Asset classes',
        items: [
          { label: 'Office investment', href: '/united-kingdom/invest/office-investment' },
          { label: 'Retail investment', href: '/united-kingdom/invest/retail-investment' },
          { label: 'Industrial investment', href: '/united-kingdom/invest/industrial-investment' },
          { label: 'Residential investment', href: '/united-kingdom/invest/residential-investment' },
          { label: 'Buy-to-let', href: '/united-kingdom/invest/buy-to-let' },
          { label: 'All sectors', href: '/united-kingdom/sectors', sub: 'Sector coverage across the UK' },
        ],
      },
      {
        heading: 'Analysis & cross-border',
        items: [
          { label: 'Investment analysis', href: '/united-kingdom/invest/investment-analysis' },
          { label: 'Commercial property', href: '/united-kingdom/invest/commercial-property' },
          { label: 'International buyers', href: '/united-kingdom/international-buyers', sub: 'Guidance for overseas purchasers' },
          { label: 'Buying property in the UK', href: '/united-kingdom/international-buyers/buying-property-in-the-uk' },
          { label: 'International capital', href: '/united-kingdom/services/international-capital', sub: 'Cross-border engagement' },
        ],
      },
    ],
  },
  {
    label: 'Sell',
    href: '/united-kingdom/sell',
    tagline: 'The discreet exit.',
    description:
      'Disposition counsel for single assets and portfolios — confidential consultation and a structured, documented process.',
    columns: [
      {
        heading: 'By asset',
        items: [
          { label: 'Investment property', href: '/united-kingdom/sell/investment-property' },
          { label: 'Commercial property', href: '/united-kingdom/sell/commercial-property' },
          { label: 'Office building', href: '/united-kingdom/sell/office-building' },
          { label: 'Industrial property', href: '/united-kingdom/sell/industrial-property' },
          { label: 'Retail investment', href: '/united-kingdom/sell/retail-investment' },
        ],
      },
      {
        heading: 'The process',
        items: [
          { label: 'Submit property', href: '/united-kingdom/sell/submit-property' },
          { label: 'Confidential consultation', href: '/united-kingdom/sell/confidential-consultation' },
          { label: 'Disposal advisory', href: '/united-kingdom/services/disposal-advisory', sub: 'Structured disposals' },
          { label: 'Auction advisory', href: '/united-kingdom/services/auction-advisory' },
          { label: 'Portfolio advisory', href: '/united-kingdom/services/portfolio-advisory', sub: 'Multi-asset portfolios' },
        ],
      },
    ],
  },
  {
    label: 'Locations',
    href: '/united-kingdom/locations',
    tagline: 'Address by address.',
    description:
      'London’s prime districts and the UK’s principal regional cities, each with a market page of its own.',
    columns: [
      {
        heading: 'Principal markets',
        items: [
          { label: 'London', href: '/united-kingdom/locations/london', sub: 'City hub and district pages' },
          { label: 'Manchester', href: '/united-kingdom/locations/manchester' },
          { label: 'Birmingham', href: '/united-kingdom/locations/birmingham' },
          { label: 'Leeds', href: '/united-kingdom/locations/leeds' },
        ],
      },
      {
        heading: 'London districts',
        items: [
          { label: 'Mayfair', href: '/united-kingdom/locations/london/mayfair' },
          { label: 'Chelsea', href: '/united-kingdom/locations/london/chelsea' },
          { label: 'Knightsbridge', href: '/united-kingdom/locations/london/knightsbridge' },
          { label: 'West End', href: '/united-kingdom/locations/london/west-end' },
          { label: 'Docklands', href: '/united-kingdom/locations/london/docklands' },
          { label: 'Canary Wharf', href: '/united-kingdom/locations/london/canary-wharf' },
          { label: 'Stratford', href: '/united-kingdom/locations/london/stratford' },
        ],
      },
      {
        heading: 'Further coverage',
        items: [
          { label: 'Bristol', href: '/united-kingdom/locations/bristol' },
          { label: 'Liverpool', href: '/united-kingdom/locations/liverpool' },
          { label: 'Edinburgh', href: '/united-kingdom/locations/edinburgh' },
          { label: 'Glasgow', href: '/united-kingdom/locations/glasgow' },
        ],
      },
    ],
  },
  {
    label: 'Services',
    href: '/united-kingdom/services',
    tagline: 'The practice.',
    description:
      'Advisory and specialist engagement under written mandate — advisory-only, KYC/AML verified.',
    columns: [
      {
        heading: 'Advisory',
        items: [
          { label: 'Acquisition advisory', href: '/united-kingdom/services/acquisition-advisory', sub: 'Search, negotiation, execution' },
          { label: 'Investment advisory', href: '/united-kingdom/services/investment-advisory' },
          { label: 'Disposal advisory', href: '/united-kingdom/services/disposal-advisory', sub: 'Structured disposals' },
          { label: 'Portfolio advisory', href: '/united-kingdom/services/portfolio-advisory', sub: 'Multi-asset portfolios' },
          { label: 'Occupier advisory', href: '/united-kingdom/services/occupier-advisory', sub: 'Occupier representation' },
        ],
      },
      {
        heading: 'Specialist',
        items: [
          { label: 'Off-market sourcing', href: '/united-kingdom/services/off-market-sourcing' },
          { label: 'Auction advisory', href: '/united-kingdom/services/auction-advisory' },
          { label: 'International capital', href: '/united-kingdom/services/international-capital', sub: 'Cross-border engagement' },
        ],
      },
    ],
  },
  {
    label: 'Research',
    href: '/united-kingdom/research',
    tagline: 'Intelligence before capital.',
    description:
      'Primary market intelligence and practical guides — drawn from ground data, not third-party aggregates.',
    columns: [
      {
        heading: 'Intelligence',
        items: [
          { label: 'Market reports', href: '/united-kingdom/research/market-reports' },
          { label: 'Economics', href: '/united-kingdom/research/economics', sub: 'Context for property decisions' },
          { label: 'Case studies', href: '/united-kingdom/research/case-studies' },
          { label: 'Investment', href: '/united-kingdom/research/investment' },
          { label: 'Market outlook', href: '/united-kingdom/market-outlook', sub: 'Directional view by market' },
        ],
      },
      {
        heading: 'By sector',
        items: [
          { label: 'Commercial property', href: '/united-kingdom/research/commercial-property' },
          { label: 'Offices', href: '/united-kingdom/research/offices' },
          { label: 'Industrial', href: '/united-kingdom/research/industrial' },
          { label: 'Residential', href: '/united-kingdom/research/residential' },
          { label: 'Retail', href: '/united-kingdom/research/retail' },
        ],
      },
      {
        heading: 'Guides — buying',
        items: [
          { label: 'The buying process', href: '/united-kingdom/property-guides/buying-process' },
          { label: 'Stamp duty', href: '/united-kingdom/property-guides/stamp-duty' },
          { label: 'Mortgage guide', href: '/united-kingdom/property-guides/mortgage-guide' },
          { label: 'Buying off-plan', href: '/united-kingdom/property-guides/buying-off-plan' },
          { label: 'Leasehold vs freehold', href: '/united-kingdom/property-guides/leasehold-vs-freehold' },
        ],
      },
      {
        heading: 'Guides — costs & risk',
        items: [
          { label: 'Rental yields', href: '/united-kingdom/property-guides/rental-yields' },
          { label: 'Ownership costs', href: '/united-kingdom/property-guides/property-ownership-costs' },
          { label: 'Hidden property costs', href: '/united-kingdom/property-guides/hidden-property-costs' },
          { label: 'Off-plan risks', href: '/united-kingdom/property-guides/off-plan-property-risks' },
          { label: 'Developer due diligence', href: '/united-kingdom/property-guides/property-developer-due-diligence' },
        ],
      },
    ],
  },
  {
    label: 'About',
    href: '/united-kingdom/about',
    tagline: 'The firm behind the desk.',
    description:
      'The firm, its governance and the private office — engagements open with a written mandate.',
    columns: [
      {
        heading: 'The firm',
        items: [
          { label: 'Murivest Group UK', href: '/united-kingdom/about', sub: 'Heritage and philosophy' },
          { label: 'Why Murivest', href: '/united-kingdom/about/why-murivest' },
          { label: 'Our approach', href: '/united-kingdom/about/our-approach' },
          { label: 'How we work', href: '/united-kingdom/about/how-we-work', sub: 'The mandate process' },
          { label: 'Investment philosophy', href: '/united-kingdom/about/investment-philosophy' },
          { label: 'Leadership', href: '/united-kingdom/about/our-team' },
        ],
      },
      {
        heading: 'Engagement',
        items: [
          { label: 'Contact', href: '/united-kingdom/contact', sub: 'Private office enquiry' },
          { label: 'Book consultation', href: '/united-kingdom/book-consultation' },
          { label: 'Register interest', href: '/united-kingdom/register-interest', sub: 'Discreet requirement registration' },
          { label: 'Request information', href: '/united-kingdom/request-information' },
          { label: 'Investor suite', href: '/united-kingdom/investor', sub: 'Verified client access' },
          { label: 'Frequently asked questions', href: '/united-kingdom/faq' },
        ],
      },
      {
        heading: 'Governance',
        items: [
          { label: 'Regulatory disclosures', href: '/united-kingdom/legal/regulatory-disclosures' },
          { label: 'Privacy policy', href: '/united-kingdom/legal/privacy-policy' },
          { label: 'Cookie policy', href: '/united-kingdom/legal/cookie-policy' },
          { label: 'Terms of use', href: '/united-kingdom/legal/terms' },
        ],
      },
    ],
  },
];

/* ─── HELPERS ─────────────────────────────────────────────────── */

const slug = (s: string) => s.toLowerCase().replace(/[^a-z]+/g, '-');

/* Current-section detection: a section lights up when the active
   path equals its hub or one of its items, or sits beneath one. */
const isCurrentSection = (pathname: string, section: NavSection): boolean => {
  const hrefs = [section.href, ...section.columns.flatMap((c) => c.items.map((i) => i.href))];
  return hrefs.some((href) => pathname === href || pathname.startsWith(`${href}/`));
};

/* Panel grid columns follow the section's column count. */
const panelGrid = (n: number) =>
  n >= 4 ? 'sm:grid-cols-2 xl:grid-cols-4' : n === 3 ? 'sm:grid-cols-2 xl:grid-cols-3' : 'sm:grid-cols-2';
const railSpan = (n: number) => (n >= 3 ? 'lg:col-span-3' : 'lg:col-span-4');
const bodySpan = (n: number) => (n >= 3 ? 'lg:col-span-9' : 'lg:col-span-8');

/* ═══════════════════════════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════════════════════════ */
export default function UKHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null); // desktop dropdown, by section label
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedMobile, setExpandedMobile] = useState<string | null>(null);
  const rootRef = useRef<HTMLElement | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const closeAll = useCallback(() => {
    setOpen(null);
    setMobileOpen(false);
    setExpandedMobile(null);
  }, []);

  const clearPendingClose = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  /* 160ms grace on mouse-out so the pointer can travel bar → panel. */
  const scheduleClose = useCallback(() => {
    clearPendingClose();
    closeTimer.current = setTimeout(() => setOpen(null), 160);
  }, [clearPendingClose]);

  const openSection = useCallback(
    (label: string) => {
      clearPendingClose();
      setOpen(label);
    },
    [clearPendingClose],
  );

  /* Close everything whenever the route changes (covers in-app
     navigation, browser back and forward). */
  useEffect(() => {
    closeAll();
  }, [pathname, closeAll]);

  /* Escape closes whichever layer is open. */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAll();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [closeAll]);

  /* Press outside the header closes the desktop dropdown. */
  useEffect(() => {
    if (open === null) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open]);

  /* Timer cleanup on unmount. */
  useEffect(() => clearPendingClose, [clearPendingClose]);

  return (
    <>
      <header ref={rootRef} className={`font-jost sticky top-[56px] z-40`}>
        <style dangerouslySetInnerHTML={{ __html: FONT_CSS }} />
        <style dangerouslySetInnerHTML={{ __html: MOTION_CSS }} />

        {/* Scrim — beneath the bar and panels, above the page. */}
        {open !== null && (
          <div
            aria-hidden="true"
            onClick={closeAll}
            className="fixed inset-0 -z-10 bg-[#0A1F15]/35"
          />
        )}

        <div className="relative">
          {/* ═══ THE BAR — 48px, the hero green, hairline base ═══ */}
          <div className="border-b border-white/15 bg-[#17251D]">
            <div className={`${PAD} flex h-12 items-center justify-between gap-6`}>
              {/* Identity — Seasons wordmark + region chip */}
              <Link
                href="/united-kingdom"
                aria-label="Murivest United Kingdom — home"
                className={`group flex shrink-0 items-center gap-3 ${FOCUS}`}
              >
                <span className="seasons text-[19px] leading-none text-[#F8F7F4] transition-colors duration-300 group-hover:text-[#C9A87C]">
                  Murivest
                </span>
                <span className="hidden h-4 w-px bg-white/20 md:block" aria-hidden="true" />
                <span className="hidden border border-[#C9A87C]/40 px-2.5 py-[3px] text-[8px] font-medium uppercase tracking-[0.3em] text-[#C9A87C] md:inline-block">
                  United Kingdom
                </span>
              </Link>

              {/* Desktop nav */}
              <nav
                aria-label="United Kingdom primary"
                className="hidden h-full items-stretch xl:flex"
              >
                {UK_NAV.map((section) => {
                  const active = open === section.label;
                  const current = isCurrentSection(pathname ?? '', section);
                  return (
                    <div
                      key={section.label}
                      className="group relative flex h-full items-stretch"
                      onMouseEnter={() => openSection(section.label)}
                      onMouseLeave={scheduleClose}
                    >
                      <button
                        type="button"
                        onClick={() => (active ? setOpen(null) : openSection(section.label))}
                        aria-expanded={active}
                        aria-haspopup="true"
                        aria-controls={`uk-panel-${slug(section.label)}`}
                        className={`relative flex items-center gap-1.5 whitespace-nowrap px-2.5 text-[10px] uppercase tracking-[0.2em] transition-colors duration-300 ${
                          active || current
                            ? 'text-[#C9A87C]'
                            : 'text-[#F8F7F4]/70 hover:text-[#F8F7F4]'
                        } ${FOCUS}`}
                      >
                        {section.label}
                        <svg
                          viewBox="0 0 10 6"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1"
                          aria-hidden="true"
                          className={`mt-[1px] h-[5px] w-[9px] transition-transform duration-300 ${active ? 'rotate-180' : ''}`}
                        >
                          <path d="m1 1 4 4 4-4" />
                        </svg>
                        <span
                          aria-hidden="true"
                          className={`absolute inset-x-2.5 bottom-0 h-px origin-left bg-[#C9A87C] transition-transform duration-500 ${
                            active || current ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                          }`}
                        />
                      </button>
                    </div>
                  );
                })}
              </nav>

              {/* Actions */}
              <div className="flex shrink-0 items-center gap-5">
                <Link
                  href="/united-kingdom/contact"
                  className={`hidden items-center whitespace-nowrap text-[10px] uppercase tracking-[0.2em] text-[#F8F7F4]/60 transition-colors duration-300 hover:text-[#C9A87C] md:inline-flex ${FOCUS}`}
                >
                  Private Office
                </Link>
                <Link
                  href="/united-kingdom/acquisition-mandate"
                  className={`hidden items-center whitespace-nowrap bg-[#F8F7F4] px-5 py-2 text-[9px] font-medium uppercase tracking-[0.22em] text-[#0B3D2E] transition-colors duration-500 hover:bg-[#C9A87C] hover:text-[#17251D] sm:inline-flex ${FOCUS}`}
                >
                  Acquire
                </Link>

                {/* Mobile toggle — two hairlines, morphing to an X */}
                <button
                  type="button"
                  onClick={() => setMobileOpen((o) => !o)}
                  aria-expanded={mobileOpen}
                  aria-controls="uk-mobile-panel"
                  aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
                  className={`p-2 -mr-2 text-[#F8F7F4] xl:hidden ${FOCUS}`}
                  style={{ minWidth: 44, minHeight: 44 }}
                >
                  <span className="relative mx-auto block h-[10px] w-[22px]">
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-0 h-px w-full bg-current transition-transform duration-300 ${
                        mobileOpen ? 'translate-y-[5px] rotate-45' : ''
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-0 left-0 h-px w-full bg-current transition-transform duration-300 ${
                        mobileOpen ? '-translate-y-[4px] rotate-45' : ''
                      }`}
                    />
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* ═══ DROPDOWN PANELS — full-width, seamless with the bar ═══ */}
          {UK_NAV.map((section) =>
            open === section.label ? (
              <div
                key={section.label}
                id={`uk-panel-${slug(section.label)}`}
                className="mr-panel absolute left-0 top-full hidden w-full border-b border-white/10 bg-[#17251D] xl:block"
                onMouseEnter={clearPendingClose}
                onMouseLeave={scheduleClose}
              >
                <div className={`${PAD} grid gap-x-16 gap-y-10 py-10 lg:grid-cols-12`}>
                  {/* Left rail */}
                  <div className={railSpan(section.columns.length)}>
                    <div className="flex items-center gap-3">
                      <span className="h-px w-8 bg-[#C9A87C]" aria-hidden="true" />
                      <p className="text-[9px] font-medium uppercase tracking-[0.35em] text-[#C9A87C]">
                        {section.label}
                      </p>
                    </div>
                    <p className="seasons mt-5 text-[22px] italic leading-[1.25] text-[#F8F7F4]">
                      {section.tagline}
                    </p>
                    <p className="tnr mt-4 text-[13px] leading-[1.85] text-white/55">
                      {section.description}
                    </p>
                    <Link
                      href={section.href}
                      onClick={() => setOpen(null)}
                      className={`group mt-6 inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.22em] text-[#C9A87C] transition-colors duration-300 hover:text-[#F8F7F4] ${FOCUS}`}
                    >
                      Overview
                      <span
                        aria-hidden="true"
                        className="h-px w-6 bg-current transition-all duration-300 group-hover:w-10"
                      />
                    </Link>
                  </div>

                  {/* Numbered hairline columns */}
                  <div
                    className={`grid gap-x-8 gap-y-8 sm:grid-cols-2 ${bodySpan(section.columns.length)} ${panelGrid(section.columns.length)}`}
                  >
                    {section.columns.map((column) => (
                      <div key={column.heading}>
                        <p className="mb-1 text-[9px] font-medium uppercase tracking-[0.3em] text-[#C9A87C]/80">
                          {column.heading}
                        </p>
                        <div className="divide-y divide-white/10">
                          {column.items.map((item, ii) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => setOpen(null)}
                              className={`group flex gap-3 py-3 ${FOCUS}`}
                            >
                              <span
                                aria-hidden="true"
                                className="seasons w-6 shrink-0 text-[12px] leading-5 text-[#8B7355]"
                              >
                                {String(ii + 1).padStart(2, '0')}
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="flex items-baseline justify-between gap-3">
                                  <span className="text-[11px] font-medium uppercase leading-[1.5] tracking-[0.18em] text-[#F8F7F4]/85 transition-colors duration-300 group-hover:text-[#C9A87C]">
                                    {item.label}
                                  </span>
                                  <span
                                    aria-hidden="true"
                                    className="h-px w-4 shrink-0 bg-[#C9A87C] opacity-0 transition-all duration-300 group-hover:w-8 group-hover:opacity-100"
                                  />
                                </span>
                                {item.sub && (
                                  <span className="tnr mt-1 block text-[12px] leading-[1.65] text-white/40">
                                    {item.sub}
                                  </span>
                                )}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : null,
          )}
        </div>
      </header>

      {/* ═══ MOBILE — overlay + fixed panel beneath the bar ═══ */}
      {mobileOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={closeAll}
            className="fixed inset-0 z-[55] bg-[#0A1F15]/60 xl:hidden"
            style={{ WebkitBackdropFilter: 'blur(4px)', backdropFilter: 'blur(4px)' }}
          />
          <div
            id="uk-mobile-panel"
            className="fixed inset-x-0 top-[104px] z-[56] max-h-[calc(100vh-104px)] overflow-y-auto overscroll-contain border-b border-white/10 bg-[#17251D] xl:hidden"
          >
            <div className={`${PAD} py-2`}>
              {UK_NAV.map((section) => {
                const isOpen = expandedMobile === section.label;
                const id = `uk-mobile-${slug(section.label)}`;
                return (
                  <div key={section.label} className="border-b border-white/10 last:border-b-0">
                    <button
                      type="button"
                      onClick={() => setExpandedMobile(isOpen ? null : section.label)}
                      aria-expanded={isOpen}
                      aria-controls={id}
                      className={`flex w-full items-center justify-between gap-4 py-4 text-left ${FOCUS}`}
                      style={{ minHeight: 48 }}
                    >
                      <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#F8F7F4]/90">
                        {section.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`text-lg font-light leading-none text-[#C9A87C] transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}
                      >
                        +
                      </span>
                    </button>

                    {/* CSS height animation — grid rows, no library */}
                    <div
                      id={id}
                      className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.25,.1,.25,1)] ${
                        isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                      }`}
                    >
                      <div className="min-h-0 overflow-hidden">
                        <div className="pb-5">
                          <Link
                            href={section.href}
                            onClick={closeAll}
                            className={`flex items-center gap-3 py-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#C9A87C] ${FOCUS}`}
                          >
                            Overview
                            <span aria-hidden="true" className="h-px w-6 bg-current" />
                          </Link>
                          {section.columns.map((column) => (
                            <div key={column.heading}>
                              <p className="pb-1 pt-4 text-[9px] font-medium uppercase tracking-[0.3em] text-[#C9A87C]/80">
                                {column.heading}
                              </p>
                              {column.items.map((item) => (
                                <Link
                                  key={item.href}
                                  href={item.href}
                                  onClick={closeAll}
                                  className={`group block border-b border-white/5 py-2.5 last:border-b-0 ${FOCUS}`}
                                >
                                  <span className="block text-[12px] font-medium uppercase tracking-[0.16em] text-[#F8F7F4]/85 transition-colors duration-300 group-hover:text-[#C9A87C]">
                                    {item.label}
                                  </span>
                                  {item.sub && (
                                    <span className="tnr mt-0.5 block text-[12px] leading-[1.6] text-white/40">
                                      {item.sub}
                                    </span>
                                  )}
                                </Link>
                              ))}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Close — the desk, the cities, the compliance line */}
            <div className={`${PAD} border-t border-white/10 py-6`}>
              <div className="flex flex-col gap-3">
                <Link
                  href="/united-kingdom/acquisition-mandate"
                  onClick={closeAll}
                  className={`flex min-h-12 items-center justify-center bg-[#F8F7F4] px-6 py-3.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#0B3D2E] transition-colors duration-500 hover:bg-[#C9A87C] hover:text-[#17251D] ${FOCUS}`}
                >
                  Start an Acquisition Mandate
                </Link>
                <Link
                  href="/united-kingdom/contact"
                  onClick={closeAll}
                  className={`flex min-h-12 items-center justify-center border border-white/40 px-6 py-3.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#F8F7F4] transition-colors duration-500 hover:border-[#C9A87C] hover:text-[#C9A87C] ${FOCUS}`}
                >
                  Contact Private Office
                </Link>
              </div>
              <p className="mt-6 text-center text-[9px] font-light uppercase tracking-[0.25em] text-white/40">
                London · Manchester · Birmingham · Leeds · Edinburgh · Glasgow · Bristol
              </p>
              <p className="mt-3 text-center text-[8px] font-light uppercase tracking-[0.3em] text-white/25">
                Advisory-only · Mandate-based · KYC/AML verified
              </p>
            </div>
          </div>
        </>
      )}
    </>
  );
}