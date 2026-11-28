"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { SEARCH_INDEX, ROUTES } from "../_lib/site";
import { ARTICLES } from "../_lib/research/articles";

export function SearchOverlay() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const openOverlay = () => {
    setQuery("");
    setOpen(true);
  };

  useEffect(() => {
    const handler = () => openOverlay();
    window.addEventListener("murivest:search", handler);
    return () => window.removeEventListener("murivest:search", handler);
  }, []);

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 60);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    /* Full corpus: routes + all 100 research articles */
    const corpus = [
      ...SEARCH_INDEX,
      ...ARTICLES.map((a) => ({
        label: a.title,
        route: `${ROUTES.research}/${a.slug}`,
        group: a.category,
        note: a.description,
      })),
    ];
    if (!q) return SEARCH_INDEX.slice(0, 8);
    return corpus
      .filter(
        (r) =>
          r.label.toLowerCase().includes(q) ||
          r.group.toLowerCase().includes(q) ||
          r.note.toLowerCase().includes(q)
      )
      .slice(0, 24);
  }, [query]);

  const go = (route: string) => {
    setOpen(false);
    router.push(route);
  };

  return (
    <div
      className={`fixed inset-0 z-[70] transition-opacity duration-200 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      role="dialog"
      aria-modal="true"
      aria-label="Search intelligence"
    >
      <div className="absolute inset-0 bg-charcoal/70" onClick={() => setOpen(false)} />
      <div className="absolute inset-x-0 top-0 bg-ivory border-b hairline">
        <div className="mx-auto max-w-[880px] px-[var(--mvx-gutter)] py-6 sm:py-10">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <p className="eyebrow">Search Intelligence</p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="mvx-tap flex items-center justify-center -mr-2 text-grey hover:text-charcoal transition-colors"
              aria-label="Close search"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Emirates, districts, asset classes, research, tools"
            className="w-full bg-transparent border-b hairline-strong pb-3 md:pb-4 font-display text-[clamp(20px,5.5vw,34px)] text-charcoal placeholder:text-grey/60 focus:outline-none"
            aria-label="Search query"
          />
          <ul className="mt-4 sm:mt-6 max-h-[46vh] overflow-y-auto divide-y hairline-grey">
            {results.map((r) =>
              r.route.startsWith("http") ? (
                <li key={r.label}>
                  <a
                    href={r.route}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-wrap items-baseline justify-between gap-x-3 py-3.5 sm:py-4 group"
                  >
                    <span>
                      <span className="font-display text-[17px] sm:text-[20px] text-charcoal group-hover:text-gold transition-colors">
                        {r.label}
                      </span>
                      <span className="ml-2 sm:ml-3 text-[11.5px] sm:text-[12px] text-grey">{r.note}</span>
                    </span>
                    <span className="text-[9.5px] sm:text-[10px] tracking-[0.22em] uppercase text-grey">{r.group}</span>
                  </a>
                </li>
              ) : (
                <li key={r.label}>
                  <button
                    type="button"
                    onClick={() => go(r.route)}
                    className="flex w-full flex-wrap items-baseline justify-between gap-x-3 py-3.5 sm:py-4 group text-left"
                  >
                    <span>
                      <span className="font-display text-[17px] sm:text-[20px] text-charcoal group-hover:text-gold transition-colors">
                        {r.label}
                      </span>
                      <span className="ml-2 sm:ml-3 text-[11.5px] sm:text-[12px] text-grey">{r.note}</span>
                    </span>
                    <span className="text-[9.5px] sm:text-[10px] tracking-[0.22em] uppercase text-grey">{r.group}</span>
                  </button>
                </li>
              )
            )}
            {results.length === 0 && (
              <li className="py-6 text-[13.5px] sm:text-[14px] text-grey">
                No matching intelligence. Try &ldquo;DIFC&rdquo;, &ldquo;land&rdquo;, &ldquo;yields&rdquo; or
                &ldquo;private client&rdquo;.
              </li>
            )}
          </ul>
          <div className="mt-5 sm:mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[12px]">
            <button
              type="button"
              onClick={() => go(ROUTES.privateClient)}
              className="link-gold"
            >
              Private client →
            </button>
            <button
              type="button"
              onClick={() => go(ROUTES.differential)}
              className="link-gold"
            >
              Differential Intelligence →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
