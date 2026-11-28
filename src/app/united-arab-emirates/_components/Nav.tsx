"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS, ROUTES, PRIVATE_ACCESS_NOTICE } from "../_lib/site";

function Wordmark() {
  return (
    <Link href={ROUTES.home} className="group text-left" aria-label="Murivest UAE home">
      <span className="block font-display text-[17px] sm:text-[19px] md:text-[21px] tracking-[0.26em] sm:tracking-[0.3em] text-ivory leading-none whitespace-nowrap">
        MURIVEST
      </span>
      <span className="mt-1 sm:mt-1.5 block text-[7.5px] sm:text-[9px] tracking-[0.3em] sm:tracking-[0.4em] text-gold uppercase leading-none whitespace-nowrap font-body">
        UAE · The Concierge of Capital
      </span>
    </Link>
  );
}

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [langNotice, setLangNotice] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (route?: string) => {
    if (!route) return false;
    if (route === ROUTES.home) return pathname === ROUTES.home;
    return pathname.startsWith(route);
  };

  return (
    <div className="sticky top-0 z-50">
      {/* Utility bar */}
      <div className="hidden md:block border-b hairline-ivory bg-charcoal">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between px-10 py-2">
          <p className="text-[10.5px] tracking-[0.22em] uppercase text-champagne/70">
            United Arab Emirates · Private Capital Markets
          </p>
          <nav aria-label="Utility navigation" className="flex items-center gap-7">
            <span className="text-[10.5px] tracking-[0.22em] uppercase text-champagne/70">
              EN&nbsp;&nbsp;|&nbsp;&nbsp;
              <button
                type="button"
                onClick={() => setLangNotice((v) => !v)}
                className="text-champagne/70 hover:text-gold transition-colors"
              >
                العربية
              </button>
            </span>
            <Link
              href={ROUTES.privateClient}
              className="text-[10.5px] tracking-[0.22em] uppercase text-champagne/70 hover:text-gold transition-colors"
            >
              Private Access
            </Link>
          </nav>
        </div>
        {langNotice && (
          <div className="mx-auto max-w-[1320px] px-10 pb-3">
            <div className="rounded-[var(--mvx-r-standard)] border hairline-ivory bg-forest px-5 py-3">
              <p lang="ar" dir="rtl" className="font-arabic text-champagne text-right text-[14px]">
                {PRIVATE_ACCESS_NOTICE.arabic}
              </p>
              <p className="text-ivory/70 text-[12px] mt-1">{PRIVATE_ACCESS_NOTICE.english}</p>
            </div>
          </div>
        )}
      </div>

      {/* Primary bar */}
      <div
        className="bg-forest border-b hairline-ivory"
        onMouseLeave={() => setOpen(null)}
      >
        <div className="mx-auto flex max-w-[1320px] items-center justify-between px-5 sm:px-6 md:px-10 h-14 sm:h-[62px] md:h-[72px]">
          <Wordmark />

          {/* Desktop nav — soft pill active states */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1.5">
            {NAV_ITEMS.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpen(item.columns.length > 1 ? item.label : null)}
              >
                <Link
                  href={item.route ?? ROUTES.home}
                  onClick={() => setOpen(null)}
                  data-active={isActive(item.route)}
                  className={`mvx-nav-pill text-[10.5px] tracking-[0.16em] uppercase whitespace-nowrap ${
                    isActive(item.route) ? "text-champagne" : "text-ivory/85"
                  }`}
                >
                  {item.label}
                  {item.columns.length > 1 && (
                    <span className="ml-1.5 text-gold text-[9px]" aria-hidden="true">
                      ▾
                    </span>
                  )}
                </Link>
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("murivest:search"))}
              className="mvx-nav-pill hidden md:inline-flex items-center gap-2 text-[11px] tracking-[0.16em] uppercase text-gold hover:text-champagne"
              aria-label="Search intelligence"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.8-3.8" />
              </svg>
              <span className="hidden 2xl:inline">Search</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="mvx-tap lg:hidden flex items-center justify-center -mr-2 text-ivory hover:text-gold transition-colors"
              aria-label="Open navigation"
              aria-expanded={mobileOpen}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mega menu — floating soft panel */}
        {open && (
          <div
            className="absolute left-0 right-0 top-full px-[var(--mvx-gutter)]"
            onMouseEnter={() => setOpen(open)}
          >
            <div className="mx-auto max-w-[1320px] mt-3">
              <div className="mvx-panel overflow-hidden">
                <div
                  className="grid gap-10 p-8 md:p-10"
                  style={{
                    gridTemplateColumns: `repeat(${Math.min(
                      NAV_ITEMS.find((n) => n.label === open)?.columns.length ?? 1,
                      2
                    )}, minmax(280px, 1fr))`,
                  }}
                >
                  {(NAV_ITEMS.find((n) => n.label === open)?.columns ?? []).map((col) => (
                    <div key={col.heading}>
                      <p className="eyebrow mb-5">{col.heading}</p>
                      <ul className="space-y-4">
                        {col.links.map((l) => (
                          <li key={l.label}>
                            {l.external ? (
                              <a href={l.external} target="_blank" rel="noopener noreferrer" className="group block">
                                <span className="font-body text-[15.5px] font-medium text-charcoal group-hover:text-forest transition-colors">
                                  {l.label}
                                </span>
                                {l.note && <span className="mt-0.5 block text-[12px] text-grey">{l.note}</span>}
                              </a>
                            ) : (
                              <Link href={l.route ?? ROUTES.home} onClick={() => setOpen(null)} className="group block">
                                <span
                                  data-active={isActive(l.route)}
                                  className={`font-body text-[15.5px] font-medium transition-colors ${
                                    isActive(l.route) ? "text-gold" : "text-charcoal group-hover:text-forest"
                                  }`}
                                >
                                  {l.label}
                                </span>
                                {l.note && <span className="mt-0.5 block text-[12px] text-grey">{l.note}</span>}
                              </Link>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Mobile navigation sheet */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[60] bg-forest overflow-y-auto lg:hidden"
        >
            <div className="flex items-center justify-between px-5 sm:px-6 h-14 sm:h-[62px] border-b hairline-ivory sticky top-0 bg-forest">
              <Wordmark />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="mvx-tap flex items-center justify-center -mr-2 text-ivory hover:text-gold transition-colors"
                aria-label="Close navigation"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            </div>
            <div className="px-5 sm:px-6 py-6 sm:py-8">
              {NAV_ITEMS.map((item) => (
                <div key={item.label} className="border-b hairline-ivory py-3.5 sm:py-4">
                  <button
                    type="button"
                    onClick={() => {
                      if (item.columns.length > 1) {
                        setExpanded(expanded === item.label ? null : item.label);
                      } else {
                        setMobileOpen(false);
                      }
                    }}
                    className="flex min-h-[52px] w-full items-center justify-between"
                  >
                    <span className="font-body text-[19px] sm:text-[21px] font-medium text-ivory">{item.label}</span>
                    <span className="text-gold text-[14px] w-6 text-center" aria-hidden="true">
                      {item.columns.length > 1 ? (expanded === item.label ? "−" : "+") : "→"}
                    </span>
                  </button>
                  {expanded === item.label && (
                    <ul className="space-y-1 pb-2 overflow-hidden">
                        {item.columns.flatMap((c) => c.links).map((l) => (
                          <li key={l.label}>
                            {l.external ? (
                              <a href={l.external} target="_blank" rel="noopener noreferrer" className="flex min-h-[44px] items-center text-[13.5px] text-champagne">
                                {l.label} <span className="text-grey text-[11px] ml-2">({l.note ?? "external"})</span>
                              </a>
                            ) : (
                              <Link
                                href={l.route ?? ROUTES.home}
                                onClick={() => setMobileOpen(false)}
                                className="flex min-h-[44px] items-center text-[13.5px] text-champagne hover:text-gold transition-colors"
                              >
                                {l.label}
                              </Link>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                </div>
              ))}
              <div className="mt-6 sm:mt-8 flex flex-col gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    window.dispatchEvent(new CustomEvent("murivest:search"));
                  }}
                  className="mvx-btn-secondary w-full border-ivory/30! text-ivory!"
                >
                  Search Intelligence
                </button>
                <Link
                  href={ROUTES.privateClient}
                  onClick={() => setMobileOpen(false)}
                  className="mvx-btn-primary w-full"
                >
                  Private Access
                </Link>
              </div>
            </div>
          </div>
        )}
    </div>
  );
}
