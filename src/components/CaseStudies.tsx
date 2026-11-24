'use client';

/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — CASE STUDIES / SELECTED MANDATES (fully revised)

   Design system: aligned 1:1 with the revised USA homepage / Advisory hub /
   shared components (CEOInstitutionalProfile).
   Fonts:   Cinzel is NOT used here — reserved for page heroes that load it via
            next/font at page level. Headings set in The Seasons (self-hosted
            @font-face with serif fallback), body copy in Times New Roman,
            labels/chrome in Jost with a system fallback stack.
   Palette: dark section #17251D · border #E5E2DC · ink #2C2C2C ·
            muted #5A5A5A · bronze #8B7355 · gold #C9A87C · ivory #F8F7F4.
   Motion:  framer-motion removed. A dependency-free IntersectionObserver
            reveal (mr-reveal) replaces whileInView, with a
            prefers-reduced-motion guard.
   Fix vs. previous version: the dead `href="#"` per-card link is replaced by
            a governance-aligned link — case documentation is provided under
            NDA, not published publicly (see Engagement Model standard).
   Props:   studies — optional override array; defaults preserved.
─────────────────────────────────────────────────────────────────────────────── */

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, TrendingUp, Building } from 'lucide-react';

/* ─── REVEAL HOOK (same pattern as CEOInstitutionalProfile) ───── */
function useReveal(threshold = 0.15) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, inView } = useReveal();
  return (
    <div
      ref={ref}
      className={`mr-reveal ${inView ? 'mr-in' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
    >
      {children}
    </div>
  );
}

/* ─── COMPONENT CSS (self-contained, safe to duplicate) ───────── */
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
.jost-ui { font-family: 'Jost', 'Avenir Next', 'Century Gothic', system-ui, sans-serif; }
.mr-reveal { opacity: 0; transform: translateY(16px); transition: opacity .8s cubic-bezier(.25,.1,.25,1), transform .8s cubic-bezier(.25,.1,.25,1); }
.mr-reveal.mr-in { opacity: 1; transform: none; }
@media (prefers-reduced-motion: reduce) {
  .mr-reveal { opacity: 1; transform: none; transition: none; }
}
`;

/* ─── DATA ────────────────────────────────────────────────────── */
interface CaseStudy {
  id: string;
  title: string;
  location: string;
  type: string;
  value: string;
  return_: string;
  description: string;
  image: string;
}

interface CaseStudiesProps {
  studies?: CaseStudy[];
}

const defaultStudies: CaseStudy[] = [
  {
    id: '1',
    title: 'Absa Towers',
    location: 'Nairobi CBD',
    type: 'Grade-A Office',
    value: '$15.2M',
    return_: '18.5% IRR',
    description: "Strategic acquisition of a landmark commercial tower in Nairobi's central business district, delivering consistent income through blue-chip tenancy.",
    image: '/kenya-night.webp',
  },
  {
    id: '2',
    title: 'Buffalo Mall',
    location: 'Eldoret',
    type: 'Retail Portfolio',
    value: '$12.1M',
    return_: '16.2% IRR',
    description: "Regional retail destination serving Kenya's agricultural heartland, anchored by national retailers and local franchises.",
    image: '/murivest_ceo_office.webp',
  },
  {
    id: '3',
    title: 'Industrial Complex',
    location: 'Nairobi Industrial Area',
    type: 'Logistics',
    value: '$6.8M',
    return_: '21.3% IRR',
    description: "Modern warehousing and distribution facility positioned to serve East Africa's growing logistics demand.",
    image: '/kenya-night.webp',
  },
];

const FOCUS =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A87C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#17251D]';

/* ─── COMPONENT ───────────────────────────────────────────────── */
const CaseStudies = ({ studies = [] }: CaseStudiesProps) => {
  const displayStudies = studies.length > 0 ? studies : defaultStudies;

  return (
    <section className="jost-ui relative overflow-hidden bg-[#17251D] text-[#F8F7F4]">
      <style dangerouslySetInnerHTML={{ __html: COMPONENT_CSS }} />

      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-5" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-br from-[#C9A87C]/20 via-transparent to-[#C9A87C]/10" />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-6 py-20 md:px-12 md:py-32 lg:px-16">
        {/* Section header */}
        <Reveal>
          <div className="mb-16 flex flex-col gap-6 md:mb-24 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-8 bg-[#C9A87C]" aria-hidden="true" />
                <p className="text-[11px] tracking-[0.4em] uppercase text-[#C9A87C] font-medium">
                  Portfolio Highlights
                </p>
              </div>

              <h2 className="seasons text-3xl leading-[1.15] text-[#F8F7F4] md:text-4xl lg:text-5xl">
                Selected <em className="italic text-[#C9A87C]">Mandates</em>
              </h2>
            </div>

            <p className="tnr max-w-md text-[14px] leading-[1.85] text-white/60">
              A representative selection of advisory engagements demonstrating our approach to institutional real estate investment.
            </p>
          </div>
        </Reveal>

        {/* Case studies grid */}
        <div className="space-y-8 md:space-y-12">
          {displayStudies.map((study, index) => (
            <Reveal key={study.id} delay={Math.min(index * 0.15, 0.3)}>
              <article className="group">
                <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-12">
                  {/* Image */}
                  <div className={`lg:col-span-5 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={study.image}
                        alt={study.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 40vw"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#17251D]/40 to-transparent"
                        aria-hidden="true"
                      />

                      {/* Type badge */}
                      <div className="absolute left-4 top-4">
                        <span className="bg-[#17251D]/80 px-3 py-1 text-[10px] tracking-[0.2em] uppercase text-[#C9A87C] font-medium backdrop-blur-sm">
                          {study.type}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`lg:col-span-7 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <div className="border-b border-white/10 pb-8">
                      {/* Location */}
                      <div className="mb-4 flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-[#C9A87C]" strokeWidth={1} aria-hidden="true" />
                        <span className="text-[11px] tracking-[0.2em] uppercase text-white/60">
                          {study.location}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="seasons mb-4 text-2xl leading-[1.25] text-[#F8F7F4] transition-colors duration-500 group-hover:text-[#C9A87C] md:text-3xl lg:text-4xl">
                        {study.title}
                      </h3>

                      {/* Description */}
                      <p className="tnr mb-6 text-[14px] leading-[1.85] text-white/60">
                        {study.description}
                      </p>

                      {/* Stats */}
                      <div className="mb-6 flex flex-wrap gap-8">
                        <div className="flex items-center gap-3">
                          <Building className="h-4 w-4 text-[#C9A87C]" strokeWidth={1} aria-hidden="true" />
                          <div>
                            <p className="text-[10px] tracking-[0.15em] uppercase text-white/40">
                              Asset Value
                            </p>
                            <p className="seasons text-lg text-[#F8F7F4]">{study.value}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <TrendingUp className="h-4 w-4 text-[#C9A87C]" strokeWidth={1} aria-hidden="true" />
                          <div>
                            <p className="text-[10px] tracking-[0.15em] uppercase text-white/40">
                              Target Return
                            </p>
                            <p className="seasons text-lg text-[#C9A87C]">{study.return_}</p>
                          </div>
                        </div>
                      </div>

                      {/* Link — documentation under NDA, per governance standard */}
                      <Link
                        href="/contact"
                        className={`group/link inline-flex items-center gap-3 text-[12px] tracking-[0.2em] uppercase text-[#C9A87C] font-medium hover:text-[#F8F7F4] transition-colors duration-500 ${FOCUS}`}
                      >
                        <span>Request Case Documentation</span>
                        <span className="h-px w-6 bg-current transition-all duration-300 group-hover/link:w-10" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Bottom CTA */}
        <Reveal delay={0.2}>
          <div className="mt-16 text-center md:mt-24">
            <Link
              href="/kenya/institutional-investors"
              className={`inline-flex items-center gap-3 border border-[#C9A87C] px-8 py-4 text-[12px] tracking-[0.2em] uppercase text-[#F8F7F4] font-medium transition-all duration-500 hover:bg-[#C9A87C] hover:text-[#17251D] ${FOCUS}`}
            >
              <span>View Full Portfolio</span>
            </Link>
            <p className="tnr mt-6 text-[12px] italic text-white/50">
              Projected figures are targets, not realised performance. Full documentation is available under NDA.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default CaseStudies;