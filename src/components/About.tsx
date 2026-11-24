'use client';

/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — GLOBAL ABOUT PAGE (fully revised)

   Design system: aligned 1:1 with the revised USA homepage / Advisory hub /
   acquire subpages and the shared CEOInstitutionalProfile component.
   Fonts:   Cinzel is NOT used here — it is reserved for page heroes that load
            it via next/font at the page level. This component's headings are
            set in The Seasons (licensed display serif, self-hosted via
            @font-face with a serif fallback), body copy in Times New Roman,
            labels/chrome in Jost with a system fallback stack.
   Palette: ivory #F8F7F4 · hero & dark section #17251D · border #E5E2DC ·
            ink #2C2C2C · muted #5A5A5A · bronze #8B7355 · gold #C9A87C ·
            deep green #0B3D2E.
   Motion:  dependency-free IntersectionObserver reveal (mr-reveal) with a
            prefers-reduced-motion guard; parallax hero retained.
   Compliance: advisory-only · no pooled capital · mandate-only access ·
            KYC/AML · fiduciary standards.
─────────────────────────────────────────────────────────────────────────────── */

import React, { useEffect, useRef, useState } from 'react';
import { ReactNode } from 'react';
import Link from 'next/link';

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
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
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

@keyframes heroFadeIn {
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
}
.hero-fade { animation: heroFadeIn 1.1s cubic-bezier(.25,.1,.25,1) .05s both; }

@media (prefers-reduced-motion: reduce) {
  .mr-reveal { opacity: 1; transform: none; transition: none; }
  .hero-fade { animation: none; }
}

.grain-overlay {
  position: fixed; inset: 0; pointer-events: none; z-index: 0; opacity: 0.025;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
}

.image-frame { position: relative; overflow: hidden; }
.image-frame::after {
  content: ''; position: absolute; inset: 0;
  background: linear-gradient(to bottom, transparent 55%, rgba(23,37,29,0.35) 100%);
  pointer-events: none;
}

.link-rule {
  display: inline-flex; align-items: center; gap: 0.6rem;
  font-family: 'Jost', 'Avenir Next', 'Century Gothic', system-ui, sans-serif;
  font-size: 0.65rem; letter-spacing: 0.22em; text-transform: uppercase;
  font-weight: 500; cursor: pointer; border: none; background: none;
  padding: 0; text-decoration: none;
}
.link-rule:hover .arrow-box { background: #8B7355; color: #F8F7F4; }
.arrow-box {
  width: 28px; height: 28px; border: 1px solid currentColor;
  display: flex; align-items: center; justify-content: center;
  font-size: 0.75rem; transition: background 0.3s, color 0.3s;
}
`;

/* ─── DATA ────────────────────────────────────────────────────── */
const GOVERNANCE = [
  {
    label: 'Fiduciary Standard',
    title: 'Conduct of Engagements',
    body: 'All engagements are conducted under fiduciary standards, with formal scope documentation, KYC/AML verification, and transparent fee structures. Murivest acts in the interests of the principals it serves and does not pool capital or operate collective investment schemes.',
  },
  {
    label: 'Reporting Standard',
    title: 'Transparency by Default',
    body: 'Transaction case studies and performance documentation are prepared on a mandate basis. Projected performance is never presented as realised performance. Every figure presented to capital partners is clearly categorised and reconciled to source.',
  },
  {
    label: 'Engagement Model',
    title: 'Mandate-Only Access',
    body: 'All capital partner introductions and deal presentations are conducted under executed NDA and following our standard KYC verification process. Murivest does not publish live deal terms or pipeline specifics on public-facing platforms.',
  },
];

const MARKET_STATS = [
  { figure: '8.2%', label: 'Prime Office Net Yield, CBD' },
  { figure: '9.1%', label: 'Logistics Parks Net Yield' },
  { figure: '4.1%', label: 'Prime Office Vacancy Rate' },
  { figure: 'Q2 2026', label: 'Mandate Window Open' },
];

/* ─── LOCAL PRIMITIVES ────────────────────────────────────────── */
function SectionHeading({
  number,
  eyebrow,
  title,
  dark = false,
}: {
  number: string;
  eyebrow: string;
  title: ReactNode;
  dark?: boolean;
}) {
  return (
    <div className="flex items-start gap-6 lg:gap-12 mb-16">
      <span
        className={`seasons text-[2.5rem] lg:text-[5rem] font-light leading-none text-[#C9A87C]/60 select-none shrink-0`}
        aria-hidden="true"
      >
        {number}
      </span>
      <div>
        <span
          className={`jost-ui block text-[0.6rem] tracking-[0.3em] uppercase font-medium mb-4 ${
            dark ? 'text-[#C9A87C]' : 'text-[#8B7355]'
          }`}
        >
          {eyebrow}
        </span>
        <h2
          className={`seasons text-3xl md:text-4xl lg:text-[3.2rem] font-light leading-[1.2] ${
            dark ? 'text-[#F8F7F4]' : 'text-[#2C2C2C]'
          }`}
        >
          {title}
        </h2>
      </div>
    </div>
  );
}

function TextLinkDark({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="link-rule text-[#C9A87C] hover:text-[#F8F7F4] transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A87C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#17251D]"
    >
      <span>{children}</span>
      <span className="arrow-box border-[#C9A87C]/50" aria-hidden="true">
        ↗
      </span>
    </Link>
  );
}

/* ─── COMPONENT ───────────────────────────────────────────────── */
export default function About() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="jost-ui relative bg-[#F8F7F4] text-[#2C2C2C] antialiased selection:bg-[#8B7355]/20">
      <style dangerouslySetInnerHTML={{ __html: COMPONENT_CSS }} />

      <div className="grain-overlay" aria-hidden="true" />

      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#17251D] pt-32">
        {/* Parallax background */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            transform: `translateY(${scrollY * 0.12}px)`,
            height: 'calc(100% + 80px)',
            marginTop: '-40px',
            transition: 'transform 0.05s linear',
          }}
        >
          <img
            src="/murivest_secretary.webp"
            alt="Murivest Group Ltd Office"
            className="h-full w-full object-cover object-top"
          />
        </div>

        {/* Dark gradient */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[1] bg-gradient-to-b from-[#17251D]/10 to-[#17251D]/75"
        />

        {/* Hero text */}
        <div className="relative z-[2] mx-auto w-full max-w-[1300px] px-6 pb-24 md:px-12 lg:px-20">
          <div className="hero-fade">
            <div className="flex items-center gap-6 mb-8">
              <span className="h-px w-8 bg-[#C9A87C]" aria-hidden="true" />
              <span className="jost-ui text-[0.58rem] tracking-[0.35em] uppercase font-medium text-[#C9A87C]">
                About the Firm · East Africa · United Kingdom · International Markets
              </span>
            </div>

            <h1 className="seasons max-w-[820px] text-4xl sm:text-5xl lg:text-[4.5rem] font-light leading-[1.12] text-[#F8F7F4]">
              Connecting Capital to Grade A Commercial{' '}
              <em className="italic text-[#C9A87C]">Real Estate.</em>
            </h1>

            <div className="mt-8 h-px w-12 bg-[#8B7355]" aria-hidden="true" />

            <p className="tnr mt-8 max-w-[560px] text-[15px] leading-[1.9] text-white/75">
              An international commercial real estate services and investment firm. Brokerage, property and asset management, and investment property services in Grade A income-producing commercial assets across East Africa, the United Kingdom, and other international markets.
            </p>

            <div className="mt-12">
              <Link
                href="/contact"
                className="link-rule text-[#F8F7F4] hover:text-[#C9A87C] transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A87C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#17251D]"
              >
                Request a Private Briefing
                <span className="arrow-box border-white/50" aria-hidden="true">
                  ↗
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 right-6 hidden flex-col items-center gap-3 z-[3] md:right-12 lg:right-20 lg:flex">
          <span className="jost-ui text-[0.52rem] tracking-[0.3em] uppercase text-[#C9A87C]/70 [writing-mode:vertical-rl]">
            Scroll
          </span>
          <div className="h-10 w-px bg-[#C9A87C]/50" aria-hidden="true" />
        </div>

        {/* Location caption */}
        <div className="absolute bottom-10 left-6 z-[3] hidden md:left-12 md:block lg:left-20">
          <span className="jost-ui text-[0.55rem] tracking-[0.28em] uppercase text-[#C9A87C]/60">
            Nairobi · London · International
          </span>
        </div>
      </section>

      {/* ── ISSUE HEADER ─────────────────────────────────────────── */}
      <div className="px-6 md:px-12 lg:px-20">
        <div className="flex flex-col items-center gap-2 border-t-[3px] border-[#17251D] border-b border-[#E5E2DC] py-5 text-center md:flex-row md:justify-between">
          <span className="jost-ui text-[0.58rem] tracking-[0.3em] uppercase font-medium text-[#2C2C2C]">
            The Firm
          </span>
          <span className="seasons text-[0.95rem] italic text-[#8B7355]">
            Services · Philosophy · Markets · Governance
          </span>
          <span className="jost-ui text-[0.58rem] tracking-[0.3em] uppercase font-medium text-[#2C2C2C]">
            Murivest Group Ltd
          </span>
        </div>
      </div>

      {/* ── § I — THE FIRM ───────────────────────────────────────── */}
      <section className="mx-auto max-w-[1300px] px-6 py-24 md:px-12 lg:px-20 lg:py-28">
        <Reveal>
          <SectionHeading
            number="I"
            eyebrow="Commercial Real Estate Services & Investment"
            title="The Firm"
          />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="grid gap-12 border-t border-[#C9A87C]/50 pt-12 lg:grid-cols-2 lg:gap-16">
            <div className="tnr space-y-6 text-[15px] leading-[1.9] text-[#2C2C2C]">
              <p>
                Murivest Group Ltd is an international commercial real estate services and investment firm operating across East Africa, the United Kingdom, and other international markets. The Company provides brokerage, property and asset management, and investment property services in respect of Grade A income-producing commercial assets.
              </p>
              <p>
                Murivest connects institutional firms, institutional investors, and retail investors to those assets on a direct, non-pooled, mandate-only basis. The Company does not pool capital, operate collective investment schemes, or offer unlicensed financial products.
              </p>
            </div>
            <div className="tnr space-y-6 text-[15px] leading-[1.9] text-[#2C2C2C]">
              <p>
                Every engagement is subject to formal scope documentation, KYC/AML verification, and transparent fee structures, and is conducted under fiduciary standards across Kenya, the United Kingdom, and other relevant jurisdictions.
              </p>
              <p>
                The firm operates across the principal commercial property sectors — office, industrial, retail, hospitality, mixed-use, and land — within its target markets, prioritising risk-adjusted performance over transaction volume.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── § II — PHILOSOPHY ────────────────────────────────────── */}
      <section className="mx-auto max-w-[1300px] border-t border-[#E5E2DC] px-6 py-24 md:px-12 lg:px-20 lg:py-28">
        <Reveal>
          <SectionHeading
            number="II"
            eyebrow="Investment Orientation"
            title="Underwriting Philosophy"
          />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="border-y border-[#C9A87C]/50 py-12 mb-14">
            <p className="seasons max-w-[860px] border-l-[3px] border-[#8B7355] pl-6 text-2xl md:text-[2.2rem] italic font-light leading-[1.45] text-[#2C2C2C] md:pl-10">
              &ldquo;The gap between institutional standards and East African execution is not permanent. It is the opportunity.&rdquo;
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="tnr text-[15px] leading-[1.9] text-[#2C2C2C]">
              <p>
                Commercial real estate in emerging markets rewards discipline above all else. The premiums are real. So are the structural risks. Our evaluation framework is built around downside protection first — lease quality, tenant covenant strength, capital expenditure planning, and exit strategy clarity before any acquisition is advanced.
              </p>
            </div>
            <div className="tnr text-[15px] leading-[1.9] text-[#2C2C2C]">
              <p>
                We do not chase yield. We underwrite it. Every asset we connect to capital partners is reviewed against a conservative stress scenario, a realistic hold period, and a defined realisation pathway. We are aligned with the long-term capital partners we seek — patient, measured, and oriented toward durable value rather than transaction velocity.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── FULL-WIDTH IMAGE BREAK ───────────────────────────────── */}
      <Reveal className="px-6 md:px-12 lg:px-20">
        <div className="relative">
          <div className="image-frame h-[280px] lg:h-[480px]">
            <img
              src="/kenya-night.webp"
              alt="Nairobi Metropolitan Area"
              className="h-full w-full object-cover"
              style={{ objectPosition: 'center 60%' }}
            />
          </div>
          <div className="absolute bottom-8 right-8 z-[3] text-right">
            <span className="jost-ui text-[0.55rem] tracking-[0.25em] uppercase font-medium text-white/55">
              Nairobi · East Africa · Primary Operational Market
            </span>
          </div>
        </div>
      </Reveal>

      {/* ── § III — GOVERNANCE (dark) ────────────────────────────── */}
      <section className="bg-[#17251D] px-6 py-24 md:px-12 lg:px-20 lg:py-32">
        <div className="mx-auto max-w-[1300px]">
          <Reveal>
            <SectionHeading
              dark
              number="III"
              eyebrow="Governance & Transparency"
              title={
                <>
                  Structured Growth. <em className="italic">Measured Discipline.</em>
                </>
              }
            />
          </Reveal>

          <div className="grid gap-12 border-t border-white/10 pt-12 md:grid-cols-2 lg:grid-cols-3">
            {GOVERNANCE.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.15}>
                <div className="border-t border-[#C9A87C]/25 pt-10">
                  <span className="jost-ui block text-[0.55rem] tracking-[0.3em] uppercase font-medium text-[#C9A87C] mb-5">
                    {item.label}
                  </span>
                  <h3 className="seasons text-2xl font-light leading-[1.3] text-[#F8F7F4] mb-5">
                    {item.title}
                  </h3>
                  <p className="tnr text-[14px] leading-[1.85] text-white/60">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── § IV — MARKET FOCUS ──────────────────────────────────── */}
      <section className="mx-auto max-w-[1300px] border-t border-[#E5E2DC] px-6 py-24 md:px-12 lg:px-20 lg:py-32">
        <Reveal>
          <SectionHeading
            number="IV"
            eyebrow="Market Focus"
            title={
              <>
                East Africa. United Kingdom.{' '}
                <em className="italic">International Markets.</em>
              </>
            }
          />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="grid gap-12 border-t border-[#C9A87C]/50 pt-12 mb-14 lg:grid-cols-2 lg:gap-16">
            <div className="tnr text-[15px] leading-[1.9] text-[#2C2C2C]">
              <p>
                Murivest&apos;s primary operational market is East Africa, anchored in Nairobi. The Company maintains sourcing relationships across Westlands, Upper Hill, Karen, and the Industrial Area — the city&apos;s four principal commercial corridors — where infrastructure expansion, sustained foreign direct investment, and a maturing institutional tenant base have created conditions for disciplined long-term investment.
              </p>
            </div>
            <div className="tnr text-[15px] leading-[1.9] text-[#2C2C2C]">
              <p>
                In the United Kingdom, Murivest operates from London, supporting cross-border acquisitions, disposals, and asset management for clients with interests across both regions. The Company&apos;s international practice extends to other markets in which it holds property interests or renders services to qualified clients, connecting that capital to Grade A income-producing assets on a direct, non-pooled basis.
              </p>
            </div>
          </div>
        </Reveal>

        {/* 4-column market stats */}
        <Reveal delay={0.2}>
          <span className="jost-ui block text-[0.55rem] tracking-[0.3em] uppercase font-medium text-[#8B7355] mb-6">
            Nairobi · Selected Market Indicators
          </span>
          <div className="grid grid-cols-2 gap-y-10 border-t border-[#C9A87C]/50 pt-10 lg:grid-cols-4 lg:gap-y-0">
            {MARKET_STATS.map((s, i) => (
              <div
                key={s.label}
                className={`pr-6 ${i > 0 ? 'lg:pl-6' : ''} ${
                  i < 3 ? 'lg:border-r lg:border-[#C9A87C]/50' : ''
                }`}
              >
                <p className="seasons text-[1.8rem] lg:text-[2.4rem] leading-none text-[#2C2C2C] mb-2">
                  {s.figure}
                </p>
                <p className="jost-ui text-[0.58rem] tracking-[0.18em] uppercase font-medium text-[#8B7355]">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ── EDITORIAL DIVIDER ────────────────────────────────────── */}
      <div className="px-6 md:px-12 lg:px-20">
        <div className="flex flex-col items-center gap-3 border-y border-[#C9A87C]/50 py-10 text-center md:flex-row md:justify-between">
          <span className="seasons text-[1.05rem] italic text-[#2C2C2C]">
            Murivest Group Ltd. — Nairobi · London
          </span>
          <span className="jost-ui text-[0.58rem] tracking-[0.3em] uppercase font-medium text-[#8B7355]">
            Engagements by Mandate Only
          </span>
          <span className="seasons text-[1.05rem] italic text-[#2C2C2C]">
            East Africa · United Kingdom · International
          </span>
        </div>
      </div>

      {/* ── § V — CLOSING CTA ────────────────────────────────────── */}
      <section className="mx-auto max-w-[900px] px-6 py-24 text-center md:px-12 lg:py-40">
        <Reveal>
          <span className="jost-ui block text-[0.6rem] tracking-[0.3em] uppercase font-medium text-[#8B7355] mb-10">
            § V — Long-Term Alignment
          </span>

          <h2 className="seasons text-3xl sm:text-4xl lg:text-[3.5rem] font-light leading-[1.2] text-[#2C2C2C] mb-12">
            Capital Partners Who Value
            <br />
            <em className="italic">Process Over Promises.</em>
          </h2>

          <div className="mx-auto mb-12 h-px w-12 bg-[#8B7355]" aria-hidden="true" />

          <p className="tnr mx-auto mb-16 max-w-[620px] text-[15px] leading-[1.9] text-[#2C2C2C]">
            Murivest is structured for principals who understand that the highest-quality real estate relationships are formed before the deal — through alignment of standards, expectations, and long-horizon thinking. We are not the right firm for every mandate. We intend to be exactly right for a few.
          </p>

          <Link
            href="/contact"
            className="link-rule justify-center text-[#2C2C2C] hover:text-[#8B7355] transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B7355] focus-visible:ring-offset-2"
          >
            Request Private Investor Briefing
            <span className="arrow-box" aria-hidden="true">
              ↗
            </span>
          </Link>
        </Reveal>
      </section>
    </div>
  );
}