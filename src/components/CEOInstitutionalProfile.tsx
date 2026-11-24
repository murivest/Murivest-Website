'use client';

/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — CEO INSTITUTIONAL PROFILE (shared component)

   Design system: aligned 1:1 with the revised USA homepage / About page /
   acquire subpages.
   Fonts:   Cinzel 400 is NOT used here — Cinzel is reserved for page heroes
            only. The component's headings are set in The Seasons (licensed
            display serif, self-hosted via @font-face with a serif fallback),
            body copy in Times New Roman, labels in Jost 300/400.
   Palette: white surface · border #E5E2DC · ink #2C2C2C · muted #5A5A5A ·
            bronze #8B7355 · gold #C9A87C · ivory #F8F7F4.
   Motion:  framer-motion removed. A dependency-free IntersectionObserver
            reveal (CSS transition) replaces whileInView, with a
            prefers-reduced-motion guard.
   Props:   ctaHref / ctaLabel — optional, so the same component serves the
            Kenya pages (default) and the USA pages (pass /usa/contact).
─────────────────────────────────────────────────────────────────────────────── */

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';

/* ─── NON-GOOGLE FONTS + REVEAL MOTION ─────────────────────────
   Duplicates the page-level FONT_CSS block so the component is fully
   self-contained wherever it is mounted (Kenya or USA). Identical duplicate
   @font-face rules are harmless in CSS. Prefer moving this block into
   globals.css once per project. */
const COMPONENT_CSS = `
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
.mr-reveal { opacity: 0; transform: translateY(16px); transition: opacity .8s cubic-bezier(.25,.1,.25,1), transform .8s cubic-bezier(.25,.1,.25,1); }
.mr-reveal.mr-in { opacity: 1; transform: none; }
.mr-delay { transition-delay: .12s; }
@media (prefers-reduced-motion: reduce) {
  .mr-reveal { opacity: 1; transform: none; transition: none; }
}`;

/* ─── REVEAL HOOK (replaces framer-motion whileInView) ────────── */
function useReveal() {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('mr-in');
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          el.classList.add('mr-in');
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

/* ─── COMPONENT ───────────────────────────────────────────────── */
export default function CEOInstitutionalProfile({
  ctaHref = '/kenya/institutional-investors',
  ctaLabel = 'Request Institutional Briefing',
}: {
  ctaHref?: string;
  ctaLabel?: string;
}) {
  const portraitRef = useReveal();
  const contentRef = useReveal();

  return (
    <section className="bg-white text-[#2C2C2C] border-t border-[#E5E2DC]">
      <style dangerouslySetInnerHTML={{ __html: COMPONENT_CSS }} />

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-24 lg:py-36">
        {/* ── HEADER LABEL ─────────────────────────────────────────── */}
        <div className="flex items-center gap-3 mb-16">
          <span className="w-8 h-[1px] bg-[#8B7355]" aria-hidden="true" />
          <p className="text-[10px] tracking-[0.35em] uppercase text-[#8B7355] font-medium">
            Executive Leadership
          </p>
        </div>

        {/* ── LAYOUT ───────────────────────────────────────────────── */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 items-start">
          {/* ── PORTRAIT ─────────────────────────────────────────── */}
          <div ref={portraitRef} className="mr-reveal lg:col-span-4">
            <div className="relative w-full max-w-[320px] aspect-[4/5] border border-[#E5E2DC] bg-[#F8F7F4] overflow-hidden">
              <Image
                src="/ceo.webp"
                alt="Mark Muriithi — Founder and Chief Executive Officer, Murivest Group Ltd"
                fill
                sizes="(min-width: 1024px) 320px, 70vw"
                className="object-cover object-top"
              />
            </div>
            <p className="mt-4 text-[10px] tracking-[0.25em] uppercase text-[#5A5A5A]">
              Nairobi · Advisory Worldwide
            </p>
          </div>

          {/* ── CONTENT ──────────────────────────────────────────── */}
          <div
            ref={contentRef}
            className="mr-reveal mr-delay lg:col-span-8 lg:border-l lg:border-[#E5E2DC] lg:pl-16"
          >
            {/* NAME — The Seasons (Cinzel is reserved for page heroes) */}
            <h2 className="seasons text-4xl md:text-5xl text-[#2C2C2C] leading-[1.1] mb-3">
              Mark Muriithi
            </h2>
            <p className="text-[11px] tracking-[0.3em] uppercase text-[#8B7355] font-medium mb-10">
              Chief Executive Officer · Founder
            </p>

            {/* ── KEY FACTS ─────────────────────────────────────── */}
            <dl className="grid sm:grid-cols-3 gap-8 border-t border-b border-[#E5E2DC] py-8 mb-10">
              <div>
                <dt className="text-[10px] tracking-[0.25em] uppercase text-[#8B7355] font-medium mb-2">
                  Founded
                </dt>
                <dd className="tnr text-[14px] text-[#2C2C2C]">2025</dd>
              </div>
              <div>
                <dt className="text-[10px] tracking-[0.25em] uppercase text-[#8B7355] font-medium mb-2">
                  Mandate
                </dt>
                <dd className="tnr text-[14px] leading-[1.6] text-[#2C2C2C]">
                  Institutional advisory &amp; off-market execution
                </dd>
              </div>
              <div>
                <dt className="text-[10px] tracking-[0.25em] uppercase text-[#8B7355] font-medium mb-2">
                  Market
                </dt>
                <dd className="tnr text-[14px] leading-[1.6] text-[#2C2C2C]">
                  Global commercial real estate services
                </dd>
              </div>
            </dl>

            {/* ── CORE QUOTE — The Seasons italic ───────────────── */}
            <blockquote className="border-l border-[#C9A87C] pl-6 md:pl-8 mb-10">
              <p className="seasons italic text-xl md:text-[1.4rem] leading-[1.5] text-[#2C2C2C]">
                &ldquo;Institutional capital is not deployed for momentum — it
                is allocated for durability. Downside protection precedes
                structure. Structure precedes return.&rdquo;
              </p>
            </blockquote>

            {/* ── BIO — Times New Roman ─────────────────────────── */}
            <div className="space-y-6">
              <p className="tnr text-[14.5px] leading-[1.9] text-[#2C2C2C]">
                Mark Muriithi founded Murivest Group Ltd in 2025 to bridge
                institutional capital and global commercial real estate markets
                through structured advisory, disciplined underwriting and
                off-market execution.
              </p>
              <p className="tnr text-[14px] leading-[1.9] text-[#5A5A5A]">
                His background spans commercial real estate, distribution and
                technology — experience that informs Murivest&rsquo;s approach
                to deal origination, asset positioning and investor execution.
                Earlier roles at Vineyard Properties provided direct exposure to
                transactional real estate markets, while subsequent commercial
                leadership roles strengthened capital markets literacy and
                network depth across East Africa.
              </p>
              <p className="tnr text-[14px] leading-[1.9] text-[#5A5A5A]">
                Murivest is structured to align with institutional expectations:
                underwriting discipline, governance transparency, ESG awareness
                and reporting standards consistent with private capital, family
                offices and institutional-minded investors.
              </p>
            </div>

            {/* ── CTA ───────────────────────────────────────────── */}
            <div className="mt-12">
              <Link
                href={ctaHref}
                className="group inline-flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase font-medium text-[#8B7355] hover:text-[#2C2C2C] transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B7355] focus-visible:ring-offset-2"
              >
                <span>{ctaLabel}</span>
                <span className="w-6 h-[1px] bg-current group-hover:w-10 transition-all duration-300" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}