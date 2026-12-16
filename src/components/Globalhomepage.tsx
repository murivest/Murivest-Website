/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — GLOBAL HOMEPAGE (private-office grade, revised)

   Brief: minimalistic and luxurious — a first impression for significant
   private capital. The page reads like the entrance hall of a private office
   — cinematic hero, a quiet manifesto, the Investor Suite entrance, a
   numbered practice index, and the concierge close. Every section is
   separated by hairlines and whitespace, never boxes.

   THIS FILE IS SELF-CONTAINED ("one page, independent"):
   • No new component imports beyond the two shared components this page
     already used (CEOInstitutionalProfile, InstallAppButton) and @/lib/fonts.
   • Zero new npm dependencies REQUIRED — every interaction below runs on
     CSS plus one inline vanilla-JS behavior layer (MV_JS, bottom of file).
   • The optional premium layer (Lenis smooth scroll, react-three-fiber 3D,
     cmdk palette) is documented in INSTALL COMMANDS below; the page
     degrades gracefully and stays fully functional without any of it.

   INSTALL COMMANDS
   ────────────────
   Required for this page:  (none)

   Optional — smooth scroll (add a small client wrapper in app/layout.tsx;
   this page auto-detects window.__lenis and routes all anchor + dot-nav
   scrolling through it):
     npm install lenis
     // layout snippet:
     // 'use client' wrapper component:
     //   useEffect(() => {
     //     if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
     //     const lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
     //     (window as any).__lenis = lenis;
     //     const raf = (t: number) => { lenis.raf(t); requestAnimationFrame(raf); };
     //     requestAnimationFrame(raf);
     //     return () => lenis.destroy();
     //   }, []);

   Optional — full WebGL 3D layer (hero colonnade, practice massing model,
   closing material study). These need separate 'use client' scene files —
   request the "3D add-on" and they will be generated to match this file:
     npm install three @react-three/fiber @react-three/drei @types/three

   Optional — motion and search upgrades used by the multi-file variant:
     npm install gsap split-type cmdk fuse.js
     npm install clsx tailwind-merge
     npm install -D tailwindcss-animate

   Design system: aligned 1:1 with the revised USA homepage, About page,
   services hub, Leadership page and acquire subpages.
   Fonts:   Cinzel 400 (HERO ONLY — wordmark) via next/font/google.
            The Seasons (all headings outside the hero) — licensed display
            serif by My Creative Land; NOT on Google Fonts or any free CDN,
            so it is self-hosted via @font-face with a serif fallback stack.
            Times New Roman (all paragraphs / body copy) — system font.
            Jost 300/400 (eyebrows, labels, buttons, FAQ chrome).
   Palette: hero #17251D · ivory #F8F7F4 · white cards · border #E5E2DC ·
            ink #2C2C2C · muted #5A5A5A · bronze #8B7355 · gold #C9A87C ·
            deep green #0B3D2E.
   Motifs:  gold-rule eyebrows · hairline gap-px grids · hero-reveal motion ·
            Seasons wordmark + region chip · details/summary FAQ.

   REVISION LAYER (quiet luxury, modernly delivered):
     • Wordmark hover — letter-spacing 0.1em → 0.14em over 600ms; a 1px gold
       rule draws beneath it from centre outward (§5.1).
     • Hero cue — the gold line now grows from 0 to full height on a 2.6s
       loop, easing in-out (§5.1).
     • Film grain (3%), warm colour grade and vignette over the hero (§3.1
       post-processing, implemented as static CSS passes — zero GPU cost).
     • Reveal on scroll — sections fade up 18px over 900ms, Intersection-
       Observer threshold 0.15, once-only, 80ms child stagger (§4.1).
     • Word-by-word manifesto reveal, scrubbed to scroll position (§5.2).
     • Manifesto parallax — principles column drifts up 20px (§5.2); phone
       mock-up drifts ~3% of its height (§4.7); Investor Suite concentric
       circles rotate on opposite 60s cycles (§4.7).
     • Custom bronze cursor — 6px dot, 32px outlined ring expanding on
       interactive elements, I-beam state over text; off on touch/reduced
       motion (§4.2).
     • Magnetic CTAs (25% pull) and ≤2° cursor tilt on service rows,
       research cards and commitment tiles (§4.3, §4.6).
     • ⌘K / Ctrl+K / "/" command palette — full-screen #17251D overlay,
       fuzzy matching over every route, service, research article and FAQ
       question, keyboard-first, 240ms fade-out (§4.4).
     • Research card titles reveal word-by-word on hover (§5.6); commitment
       flanks pulse on a 2s cycle; bronze inner border on tile hover (§5.7).
     • Correspondence — underline grows from the cursor position on focus;
       submit morphs into "Thank you — we will be in touch" with a bronze
       check for 4s; native POST fallback without JS (§5.8).
     • Dot navigation on the right edge, desktop only, aria-hidden (§4.1).
     • One marquee strip — positioning words between The Practice and
       Leadership; 40s loop, pauses on hover, static on reduced motion.
     • Closing — gold rule draws in on reveal; CSS material study (bronze
       orb with a slow sheen — the static tier of §3.3); disclosure line
       corrected (§5.10).

   Compliance: mandate-only · non-pooled · KYC/AML-verified · fiduciary
   standards. Entity: Murivest Group Ltd. Nature: international commercial
   real estate services and investment firm — brokerage · property and asset
   management · investment property services for Grade A income-producing
   commercial assets, across East Africa, the United Kingdom, the United
   Arab Emirates and other international markets.
─────────────────────────────────────────────────────────────────────────── */

import { Cinzel, Jost } from '@/lib/fonts';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import CEOInstitutionalProfile from '@/components/CEOInstitutionalProfile';
import InstallAppButton from '@/components/InstallAppButton';

export const metadata: Metadata = {
  title: 'Murivest Group Ltd | Global Commercial Real Estate Services',
  description:
    'Murivest Group Ltd is an international commercial real estate services and investment firm operating across East Africa, the United Kingdom, the United Arab Emirates and other international markets. Mandate-only, non-pooled, KYC/AML-verified engagement for Grade A income-producing commercial assets.',
  keywords: [
    'commercial real estate services Kenya',
    'Nairobi commercial property',
    'office space Nairobi',
    'industrial property Kenya',
    'commercial property brokerage Kenya',
    'investment property services',
    'capital markets real estate',
    'East Africa real estate',
    'Murivest Group Ltd',
    'Mark Muriithi',
    'commercial property underwriting',
    'exit strategy planning',
    'private client real estate services',
    'family office real estate services',
  ],
  openGraph: {
    title: 'Murivest Group Ltd | Global Commercial Real Estate Services',
    description:
      'Murivest Group Ltd is an international commercial real estate services and investment firm operating across East Africa, the United Kingdom, the United Arab Emirates and other international markets. Mandate-only, non-pooled, KYC/AML-verified engagement for Grade A income-producing commercial assets.',
    url: 'https://murivest.com',
    siteName: 'Murivest Group Ltd',
    locale: 'en_KE',
    type: 'website',
    images: [
      {
        url: 'https://murivest.com/images/hero.jpg',
        alt: "Luxury architectural setting representing Murivest's global presence",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Murivest Group Ltd | Global Commercial Real Estate Services',
    description:
      'Murivest Group Ltd is an international commercial real estate services and investment firm. Mandate-only, non-pooled, KYC/AML-verified engagement for Grade A income-producing commercial assets.',
  },
  alternates: { canonical: 'https://murivest.com' },
  robots: {
    index: true,
    follow: true,
    'max-snippet': -1,
    'max-image-preview': 'large',
  },
};

/* ─── FONTS (Google-hosted) ───────────────────────────────────── */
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

/* ─── NON-GOOGLE FONTS ──────────────────────────────────────────
   "The Seasons" (My Creative Land) is a licensed commercial font — it is not
   available from Google Fonts or any free webfont CDN. Drop your licensed
   .woff2 files into /public/fonts/ using the exact filenames below and the
   @font-face rules activate automatically. Until then, headings fall back to
   an equivalent serif stack (Georgia → Times), so nothing ever breaks. */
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

/* ─── HERO MOTION (safe if globals.css defines it too) ────────── */
const HERO_CSS = `
@keyframes mrFadeUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
.hero-reveal { animation: mrFadeUp .9s cubic-bezier(.25,.1,.25,1) .05s both; }
.hero-reveal-delayed { animation: mrFadeUp .9s cubic-bezier(.25,.1,.25,1) .3s both; }
/* §5.1 — the cue now grows from 0 to full height over a 2.6s loop, ease-in-out */
@keyframes mrCue { 0% { opacity: .35; transform: scaleY(0); } 55% { opacity: 1; transform: scaleY(1); } 100% { opacity: .35; transform: scaleY(0); } }
.mr-cue { animation: mrCue 2.6s ease-in-out infinite; transform-origin: top; }
@media (prefers-reduced-motion: reduce) {
  .hero-reveal, .hero-reveal-delayed, .mr-cue { animation: none; }
  .mr-cue { transform: scaleY(1); opacity: .8; }
}
details > summary::-webkit-details-marker { display: none; }
`;

/* ─── MODERN LAYER CSS (§3.1 post-processing, §4 interactions) ─────────────── */
const PAGE_CSS = `
/* Skip to content (§4.8) */
.mv-skip { position: fixed; top: -80px; left: 16px; z-index: 300; background: #0B3D2E; color: #F8F7F4;
  padding: 12px 20px; font-size: 11px; letter-spacing: .2em; text-transform: uppercase; transition: top .3s; }
.mv-skip:focus { top: 16px; }
:focus-visible { outline: 2px solid #8B7355; outline-offset: 2px; }

/* Hero post-processing — film grain, warm grade, vignette (§3.1, static passes) */
.mv-grain { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E");
  background-size: 300px 300px; opacity: .035; }
.mv-vignette { background: radial-gradient(ellipse at center, transparent 52%, rgba(10,16,12,.42) 100%); }
.mv-grade { background: linear-gradient(118deg, rgba(201,168,124,.10) 0%, transparent 38%, rgba(23,37,29,.16) 100%); }

/* Reveal on scroll (§4.1) — hidden state only when scripting is enabled,
   so no-JS visitors and crawlers always see full content. */
@media (scripting: enabled) and (prefers-reduced-motion: no-preference) {
  .mv-r { transition: opacity .9s cubic-bezier(.25,.1,.25,1), transform .9s cubic-bezier(.25,.1,.25,1); }
  .mv-r:not(.mv-stagger):not(.mv-in) { opacity: 0; transform: translateY(18px); }
  .mv-stagger > * { transition: opacity .9s cubic-bezier(.25,.1,.25,1), transform .9s cubic-bezier(.25,.1,.25,1); }
  .mv-stagger.mv-r:not(.mv-in) > * { opacity: 0; transform: translateY(18px); }
  .mv-stagger.mv-r > *:nth-child(2) { transition-delay: 80ms; }
  .mv-stagger.mv-r > *:nth-child(3) { transition-delay: 160ms; }
  .mv-stagger.mv-r > *:nth-child(4) { transition-delay: 240ms; }
  .mv-stagger.mv-r > *:nth-child(5) { transition-delay: 320ms; }
  .mv-stagger.mv-r > *:nth-child(6) { transition-delay: 400ms; }
  .mv-stagger.mv-r > *:nth-child(7) { transition-delay: 480ms; }
  .mv-stagger.mv-r > *:nth-child(8) { transition-delay: 560ms; }
  .mv-r:not(.mv-in) .mv-rule-x { transform: scaleX(0); }
}
.mv-rule-x { transition: transform 1.1s cubic-bezier(.25,.1,.25,1) .2s; }

/* Word-by-word manifesto scrub (§5.2). Words are server-rendered inline spans;
   JS only drives one custom property, so SEO copy and DOM stay intact. */
.mv-w { display: inline; }
@media (scripting: enabled) and (prefers-reduced-motion: no-preference) {
  .mv-w-live .mv-w {
    opacity: calc(.15 + .85 * clamp(0, var(--mv-wp, 0) * (var(--mv-wn, 1) - 1) - var(--wi, 0), 0, 1));
  }
}

/* Research titles — one word at a time on hover (§5.6) */
.mv-hw { display: inline-block; transition: color .45s cubic-bezier(.25,.1,.25,1), transform .45s cubic-bezier(.25,.1,.25,1);
  transition-delay: calc(var(--wi, 0) * 45ms); }
.group:hover .mv-hw { color: #8B7355; transform: translateY(-1px); }

/* CTA arrow micro-interaction (§4.3) */
.mv-cta-arrow { display: inline-block; transition: transform .3s cubic-bezier(.25,.1,.25,1); }
a:hover .mv-cta-arrow, button:hover .mv-cta-arrow { transform: translateX(4px); }

/* Commitment flanks — slow pulse (§5.7) */
@keyframes mvPulse { 0%, 100% { opacity: .45; } 50% { opacity: 1; } }
.mv-pulse { animation: mvPulse 2s ease-in-out infinite; }

/* Investor Suite concentric circles — opposite 60s rotations (§4.7) */
@keyframes mvSpin { to { transform: translate(-50%, -50%) rotate(360deg); } }
@keyframes mvSpinRev { to { transform: translate(-50%, -50%) rotate(-360deg); } }
.mv-ring-a { animation: mvSpin 60s linear infinite; }
.mv-ring-b { animation: mvSpinRev 60s linear infinite; }
.mv-ring-a::after, .mv-ring-b::after { content: ''; position: absolute; top: -3px; left: 50%; width: 5px; height: 5px;
  border-radius: 50%; background: #B8956B; transform: translateX(-50%); }

/* Closing material study — bronze orb, slow sheen (§3.3 static tier) */
.mv-orb { position: relative; width: min(320px, 100%); max-width: 480px; aspect-ratio: 1; border-radius: 50%;
  background: radial-gradient(circle at 32% 28%, #C9A87C 0%, #8B7355 34%, #17251D 86%);
  box-shadow: 0 30px 80px rgba(0,0,0,.35); }
.mv-orb-sheen { position: absolute; inset: 6%; border-radius: 50%; mix-blend-mode: screen;
  background: conic-gradient(from 0deg, rgba(201,168,124,.32), transparent 16%, transparent 84%, rgba(201,168,124,.32));
  animation: mvOrbSheen 60s linear infinite; }
@keyframes mvOrbSheen { to { transform: rotate(360deg); } }

/* Correspondence field — underline grows from cursor position (§5.8) */
.mv-field-line { position: absolute; left: 0; bottom: 0; height: 1px; width: 100%; background: #8B7355;
  transform: scaleX(0); transform-origin: var(--mv-x, 50%); transition: transform .3s cubic-bezier(.25,.1,.25,1); }
.mv-field:focus-within .mv-field-line { transform: scaleX(1); }
.mv-btn--sent { background: #17251D !important; color: #F8F7F4 !important; }

/* Marquee strip — single instance, 40s loop, pause on hover */
@keyframes mvMarquee { to { transform: translateX(-50%); } }
.mv-marquee { overflow: hidden; }
.mv-marquee-track { display: flex; width: max-content; animation: mvMarquee 40s linear infinite; }
.mv-marquee:hover .mv-marquee-track { animation-play-state: paused; }
.mv-marquee-seg { padding-right: 5rem; font-size: 10px; letter-spacing: .35em; text-transform: uppercase;
  color: #8B7355; white-space: nowrap; }

/* Dot navigation (§4.1) — right edge, desktop only, decorative */
.mv-dots { position: fixed; right: 22px; top: 50%; transform: translateY(-50%); z-index: 60;
  display: none; flex-direction: column; gap: 14px; }
@media (min-width: 1024px) { .mv-dots { display: flex; } }
.mv-dot { position: relative; width: 4px; height: 4px; border-radius: 50%; background: #8B7355;
  cursor: pointer; transition: width .3s, height .3s, opacity .3s; opacity: .55; }
.mv-dot:hover { opacity: 1; }
.mv-dot--active { width: 6px; height: 6px; opacity: 1; }
.mv-dot-label { position: absolute; right: 16px; top: 50%; transform: translateY(-50%); font-size: 9px;
  letter-spacing: .25em; text-transform: uppercase; color: #8B7355; white-space: nowrap; opacity: 0;
  transition: opacity .3s; pointer-events: none; }
.mv-dot:hover .mv-dot-label { opacity: 1; }

/* Custom bronze cursor (§4.2) */
.mv-cursor-dot { position: fixed; top: 0; left: 0; width: 6px; height: 6px; border-radius: 50%;
  background: #8B7355; pointer-events: none; z-index: 99999; mix-blend-mode: difference;
  transition: opacity .3s; }
.mv-cursor-ring { position: fixed; top: 0; left: 0; width: 32px; height: 32px; border-radius: 50%;
  border: 1px solid #8B7355; background: rgba(248,247,244,.08); pointer-events: none; z-index: 99998;
  opacity: 0; transition: width .3s, height .3s, opacity .3s, background-color .3s, border-color .3s; }
.mv-cursor-ring--active { width: 48px; height: 48px; opacity: .6; }
.mv-cursor-ring--text { width: 2px; height: 22px; border-radius: 1px; background: #8B7355;
  border-color: transparent; opacity: .85; }
.mv-cursor-dot--hide { opacity: 0; }
html.mv-cursor-active, html.mv-cursor-active a, html.mv-cursor-active button,
html.mv-cursor-active summary, html.mv-cursor-active [role='button'] { cursor: none; }
html.mv-cursor-active p, html.mv-cursor-active h1, html.mv-cursor-active h2, html.mv-cursor-active h3,
html.mv-cursor-active h4, html.mv-cursor-active h5, html.mv-cursor-active h6,
html.mv-cursor-active li, html.mv-cursor-active input, html.mv-cursor-active textarea { cursor: text; }
@media (pointer: coarse) { .mv-cursor-dot, .mv-cursor-ring { display: none; } }

/* Command palette (§4.4) */
html.mv-lock { overflow: hidden; }
.mv-palette { position: fixed; inset: 0; z-index: 200; background: rgba(23,37,29,.95);
  opacity: 0; transition: opacity .24s ease; }
.mv-palette.mv-open { opacity: 1; }
.mv-palette-inner { width: 100%; max-width: 640px; margin: 0 auto; padding: 18vh 24px 24px; }
.mv-palette-input { width: 100%; background: transparent; border: none; border-bottom: 1px solid rgba(248,247,244,.25);
  color: #F8F7F4; font-family: 'The Seasons', Georgia, 'Times New Roman', serif; font-size: 19px;
  padding: 14px 4px; outline: none; }
.mv-palette-input::placeholder { color: rgba(248,247,244,.4); }
.mv-pl { margin-top: 18px; max-height: 52vh; overflow-y: auto; }
.mv-pi { display: flex; width: 100%; align-items: baseline; justify-content: space-between; gap: 16px;
  background: none; border: none; border-bottom: 1px solid rgba(248,247,244,.08); padding: 14px 4px;
  color: #F8F7F4; cursor: pointer; text-align: left; }
.mv-pi-title { font-family: 'The Seasons', Georgia, 'Times New Roman', serif; font-size: 16px; color: #F8F7F4; }
.mv-pi-crumb { font-size: 9px; text-transform: uppercase; letter-spacing: .3em; color: rgba(248,247,244,.45);
  white-space: nowrap; }
.mv-pi-arrow { color: #C9A87C; opacity: 0; transition: opacity .2s; }
.mv-pi:hover .mv-pi-arrow, .mv-pi.mv-active .mv-pi-arrow { opacity: 1; }
.mv-pi.mv-active .mv-pi-title { color: #C9A87C; }
.mv-pe { padding: 22px 4px; color: rgba(248,247,244,.5); font-size: 12px; }
.mv-palette-hint { margin-top: 14px; font-size: 9px; letter-spacing: .25em; text-transform: uppercase;
  color: rgba(248,247,244,.35); }
html.mv-palette-open, html.mv-palette-open * { cursor: auto; }
html.mv-palette-open .mv-cursor-dot, html.mv-palette-open .mv-cursor-ring { opacity: 0 !important; }

/* Reduced motion — the whole layer goes static (§4.1, §4.8) */
@media (prefers-reduced-motion: reduce) {
  .mv-marquee-track { animation: none !important; width: 100%; flex-wrap: wrap; justify-content: center; }
  .mv-marquee-seg { white-space: normal; padding: 0 1rem; }
  .mv-marquee-seg[aria-hidden='true'] { display: none; }
  .mv-ring-a, .mv-ring-b, .mv-orb-sheen, .mv-pulse { animation: none !important; }
}
`;

/* ─── BEHAVIOR LAYER — one idempotent inline script ──────────────────────────
   Implements §4.1–§4.8 without any npm dependency or client component:
   reveal, word scrub, magnetic CTAs, tilt, parallax, anchor scrolling,
   bronze cursor, dot navigation, subscribe-form morph, ⌘K palette.
   Class/attribute additions land before hydration and are never re-rendered
   by the server component, so React hydration is unaffected. Node-creating
   features (cursor, dots, palette) wait for `load`, i.e. post-hydration. */
const MV_JS = `
(function () {
  if (window.__mvInit) return;
  window.__mvInit = true;
  var d = document, w = window;
  var reduce = w.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var coarse = w.matchMedia('(pointer: coarse)').matches;
  function all(s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); }

  /* 1 — Reveal on scroll (§4.1): threshold .15, once-only, stays revealed */
  var revealEls = all('.mv-r');
  if (!reduce && 'IntersectionObserver' in w) {
    revealEls.forEach(function (el) {
      if (el.getBoundingClientRect().top < w.innerHeight * 0.9) { el.classList.add('mv-in'); return; }
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { el.classList.add('mv-in'); io.disconnect(); }
        });
      }, { threshold: 0.15 });
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) { el.classList.add('mv-in'); });
  }

  /* 2 — Word-by-word manifesto scrub (§5.2): one custom property drives all words */
  if (!reduce && !coarse && w.innerWidth >= 1024) {
    all('[data-words]').forEach(function (el) {
      el.classList.add('mv-w-live');
      var update = function () {
        var r = el.getBoundingClientRect();
        var vh = w.innerHeight;
        var p = (vh * 0.85 - r.top) / (vh * 0.6 + r.height * 0.4);
        p = Math.max(0, Math.min(1, p));
        el.style.setProperty('--mv-wp', p.toFixed(4));
      };
      var ticking = false;
      w.addEventListener('scroll', function () {
        if (!ticking) { ticking = true; requestAnimationFrame(function () { update(); ticking = false; }); }
      }, { passive: true });
      update();
    });
  }

  /* 3 — Magnetic CTAs (§4.3) + 3D tilt ≤2° per axis (§4.6) + parallax (§4.7) */
  if (!reduce && !coarse) {
    all('[data-magnetic]').forEach(function (el) {
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        el.style.transition = 'transform 0.15s ease-out';
        el.style.transform = 'translate(' + ((e.clientX - (r.left + r.width / 2)) * 0.25).toFixed(1) + 'px,' + ((e.clientY - (r.top + r.height / 2)) * 0.25).toFixed(1) + 'px)';
      });
      el.addEventListener('mouseleave', function () {
        el.style.transition = 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)';
        el.style.transform = 'translate(0, 0)';
      });
    });
    all('[data-tilt]').forEach(function (el) {
      var max = parseFloat(el.getAttribute('data-tilt')) || 2;
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transition = 'transform 0.15s ease-out';
        el.style.transform = 'perspective(1000px) rotateX(' + (-py * 2 * max).toFixed(2) + 'deg) rotateY(' + (px * 2 * max).toFixed(2) + 'deg)';
      });
      el.addEventListener('mouseleave', function () {
        el.style.transition = 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)';
        el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
      });
    });
    var pEls = all('[data-parallax]');
    if (pEls.length) {
      var pTicking = false;
      var pTick = function () {
        var vh = w.innerHeight;
        pEls.forEach(function (el) {
          var amt = parseFloat(el.getAttribute('data-parallax')) || 0;
          var r = el.getBoundingClientRect();
          if (r.bottom < -120 || r.top > vh + 120) return;
          var p = Math.max(0, Math.min(1, (vh - r.top) / (vh + r.height)));
          el.style.transform = 'translate3d(0,' + (amt * p).toFixed(1) + 'px,0)';
        });
        pTicking = false;
      };
      w.addEventListener('scroll', function () {
        if (!pTicking) { pTicking = true; requestAnimationFrame(pTick); }
      }, { passive: true });
      pTick();
    }
  }

  /* 4 — Anchor scrolling, routed through Lenis when present (§4.1) */
  d.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a) return;
    var href = a.getAttribute('href');
    if (!href || href === '#') return;
    var t = d.getElementById(href.slice(1));
    if (!t) return;
    e.preventDefault();
    if (w.__lenis) { w.__lenis.scrollTo(t, { duration: 1.2 }); }
    else { t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); }
  });

  /* 5 — Custom bronze cursor (§4.2): dot, expanding ring, I-beam over text */
  w.addEventListener('load', function () {
    if (coarse || reduce) return;
    var dot = d.createElement('div');
    var ring = d.createElement('div');
    dot.className = 'mv-cursor-dot';
    ring.className = 'mv-cursor-ring';
    d.body.appendChild(dot);
    d.body.appendChild(ring);
    d.documentElement.classList.add('mv-cursor-active');
    var mx = -100, my = -100, rx = -100, ry = -100;
    d.addEventListener('mousemove', function (e) {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = 'translate(' + (mx - 3) + 'px,' + (my - 3) + 'px)';
    }, { passive: true });
    (function loop() {
      rx += (mx - rx) * 0.15;
      ry += (my - ry) * 0.15;
      ring.style.transform = 'translate(' + (rx - 16) + 'px,' + (ry - 16) + 'px)';
      requestAnimationFrame(loop);
    })();
    d.addEventListener('mouseover', function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      var inter = t.closest('a, button, [role="button"], summary, input, textarea, select, label');
      var texty = !inter && t.closest('p, h1, h2, h3, h4, h5, h6, li, blockquote');
      ring.classList.toggle('mv-cursor-ring--active', !!inter);
      ring.classList.toggle('mv-cursor-ring--text', !!texty);
      dot.classList.toggle('mv-cursor-dot--hide', !!texty || !!inter);
    }, { passive: true });
    d.documentElement.addEventListener('mouseleave', function () { dot.style.opacity = '0'; ring.style.opacity = '0'; });
    d.documentElement.addEventListener('mouseenter', function () { dot.style.opacity = ''; ring.style.opacity = ''; });
  });

  /* 6 — Dot navigation (§4.1): right edge, desktop only, decorative */
  w.addEventListener('load', function () {
    if (coarse) return;
    var sections = [
      ['home', 'Home'], ['office', 'Office'], ['investor-suite', 'Investor Suite'],
      ['practice', 'Practice'], ['research', 'Research'], ['commitment', 'Commitment'],
      ['correspondence', 'Correspondence'], ['faq', 'FAQ'], ['closing', 'Closing']
    ].filter(function (s) { return d.getElementById(s[0]); });
    if (!sections.length) return;
    var aside = d.createElement('aside');
    aside.className = 'mv-dots';
    aside.setAttribute('aria-hidden', 'true');
    sections.forEach(function (s) {
      var b = d.createElement('div');
      b.className = 'mv-dot';
      b.setAttribute('data-target', s[0]);
      b.innerHTML = '<span class="mv-dot-label">' + s[1] + '</span>';
      aside.appendChild(b);
    });
    d.body.appendChild(aside);
    aside.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.mv-dot') : null;
      if (!b) return;
      var t = d.getElementById(b.getAttribute('data-target'));
      if (!t) return;
      if (w.__lenis) { w.__lenis.scrollTo(t, { duration: 1.2 }); }
      else { t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); }
    });
    if ('IntersectionObserver' in w) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          all('.mv-dot', aside).forEach(function (b) {
            b.classList.toggle('mv-dot--active', b.getAttribute('data-target') === en.target.id);
          });
        });
      }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });
      sections.forEach(function (s) { io.observe(d.getElementById(s[0])); });
    }
  });

  /* 7 — Correspondence form (§5.8): origin-aware underline + thank-you morph.
     Falls back to the native POST when JS is unavailable. */
  all('form[data-mv-subscribe]').forEach(function (form) {
    var field = form.querySelector('.mv-field');
    if (field) {
      var setX = function (e) {
        var r = field.getBoundingClientRect();
        var x = e.clientX ? e.clientX - r.left : r.width / 2;
        field.style.setProperty('--mv-x', Math.max(0, Math.min(r.width, x)) + 'px');
      };
      field.addEventListener('pointerdown', setX);
      field.addEventListener('focusin', setX);
    }
    form.addEventListener('submit', function (e) {
      var btn = form.querySelector('button[type="submit"]');
      if (!btn || btn.getAttribute('data-busy') || reduce) return;
      e.preventDefault();
      var data = new FormData(form);
      try { fetch(form.getAttribute('action') || '/api/subscribe', { method: 'POST', body: data }).catch(function () {}); } catch (err) {}
      btn.setAttribute('data-busy', '1');
      var original = btn.innerHTML;
      btn.innerHTML = '<svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" fill="none" stroke="#C9A87C" stroke-width="1.6" style="margin-right:8px"><path d="M2.5 8.5l3.5 3.5 7.5-8" /></svg><span>Thank you — we will be in touch</span>';
      btn.classList.add('mv-btn--sent');
      var input = form.querySelector('input[type="email"]');
      if (input) input.value = '';
      setTimeout(function () {
        btn.innerHTML = original;
        btn.classList.remove('mv-btn--sent');
        btn.removeAttribute('data-busy');
      }, 4000);
    });
  });

  /* 8 — Command palette (§4.4): ⌘K / Ctrl+K / "/" — full-screen overlay,
     fuzzy matching, keyboard-first, focus held, 240ms fade-out. */
  var paletteIndex = [];
  var overlay = null, lastFocus = null, activeIdx = 0, current = [];
  function loadIndex() {
    if (paletteIndex.length) return;
    var island = d.getElementById('mv-search-index');
    if (!island) return;
    try { paletteIndex = JSON.parse(island.textContent || '[]'); } catch (err) { paletteIndex = []; }
  }
  function fuzzy(q, s) {
    q = q.toLowerCase(); s = (s || '').toLowerCase();
    var idx = s.indexOf(q);
    if (idx > -1) return 100 - idx;
    var qi = 0, i;
    for (i = 0; i < s.length && qi < q.length; i++) { if (s.charAt(i) === q.charAt(qi)) qi++; }
    return qi === q.length ? 50 - Math.max(0, s.length - q.length) * 0.05 : -1;
  }
  function runSearch(q) {
    if (!q || !q.trim()) return paletteIndex.slice(0, 8);
    return paletteIndex
      .map(function (item) {
        var s = fuzzy(q, item.title + ' ' + (item.crumb || '') + ' ' + (item.keywords || ''));
        return s >= 0 ? { item: item, score: s } : null;
      })
      .filter(Boolean)
      .sort(function (a, b) { return b.score - a.score; })
      .slice(0, 8)
      .map(function (x) { return x.item; });
  }
  function render(q) {
    current = runSearch(q);
    activeIdx = 0;
    var list = overlay.querySelector('.mv-pl');
    if (!current.length) {
      list.innerHTML = '<p class="mv-pe">No results. Write to capital@murivest.com for a confidential introduction.</p>';
      return;
    }
    list.innerHTML = current.map(function (item, i) {
      return '<button type="button" class="mv-pi' + (i === 0 ? ' mv-active' : '') + '" aria-selected="' + (i === 0 ? 'true' : 'false') + '" data-i="' + i + '">' +
        '<span class="mv-pi-title">' + item.title + '</span>' +
        '<span class="mv-pi-crumb">' + (item.crumb || '') + '</span>' +
        '<span class="mv-pi-arrow" aria-hidden="true">&#8594;</span></button>';
    }).join('');
  }
  function move(dir) {
    if (!current.length) return;
    activeIdx = (activeIdx + dir + current.length) % current.length;
    all('.mv-pi', overlay).forEach(function (el, i) {
      el.classList.toggle('mv-active', i === activeIdx);
      el.setAttribute('aria-selected', i === activeIdx ? 'true' : 'false');
      if (i === activeIdx) el.scrollIntoView({ block: 'nearest' });
    });
  }
  function go(i) {
    var item = current[i];
    if (!item) return;
    closePalette();
    if (item.href.indexOf('http') === 0) { w.open(item.href, '_blank', 'noopener'); }
    else { w.location.assign(item.href); }
  }
  function openPalette() {
    if (overlay) return;
    loadIndex();
    lastFocus = d.activeElement;
    overlay = d.createElement('div');
    overlay.className = 'mv-palette';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Murivest site search');
    overlay.innerHTML =
      '<div class="mv-palette-inner">' +
      '<input type="text" class="mv-palette-input" placeholder="Search pages, research, services" aria-label="Search Murivest" />' +
      '<div class="mv-pl" data-lenis-prevent></div>' +
      '<p class="mv-palette-hint">&#8593;&#8595; navigate &#183; Enter open &#183; Esc close</p>' +
      '</div>';
    d.body.appendChild(overlay);
    d.documentElement.classList.add('mv-lock', 'mv-palette-open');
    var input = overlay.querySelector('.mv-palette-input');
    render('');
    requestAnimationFrame(function () {
      overlay.classList.add('mv-open');
      input.focus();
    });
    input.addEventListener('input', function () { render(input.value); });
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) { closePalette(); return; }
      var b = e.target.closest ? e.target.closest('.mv-pi') : null;
      if (b) { go(parseInt(b.getAttribute('data-i'), 10) || 0); }
    });
    overlay.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
      else if (e.key === 'Enter') { e.preventDefault(); go(activeIdx); }
      else if (e.key === 'Tab') { e.preventDefault(); }
      else if (e.key === 'Escape') { e.preventDefault(); closePalette(); }
    });
  }
  function closePalette() {
    if (!overlay || overlay.getAttribute('data-closing')) return;
    overlay.setAttribute('data-closing', '1');
    overlay.classList.remove('mv-open');
    d.documentElement.classList.remove('mv-lock', 'mv-palette-open');
    var ref = overlay;
    overlay = null;
    setTimeout(function () { ref.remove(); }, 240);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function isTyping(t) {
    return t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable);
  }
  d.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && String(e.key).toLowerCase() === 'k') {
      e.preventDefault();
      if (overlay) { closePalette(); } else { openPalette(); }
    } else if (e.key === '/' && !isTyping(e.target) && !overlay) {
      e.preventDefault();
      openPalette();
    } else if (e.key === 'Escape' && overlay) {
      closePalette();
    }
  });
})();
`;

/* ─── DATA (structure preserved verbatim from the previous revision;
       strings scrubbed to the locked brand vocabulary of §1) ─────────────── */
const SERVICES = [
  {
    title: 'Commercial Real Estate Services',
    desc: 'End-to-end representation for office, industrial, and mixed-use assets. Site selection, lease structuring, and transaction execution aligned with institutional underwriting standards.',
    href: '/kenya/commercial-real-estate',
  },
  {
    title: 'Investment Property Services',
    desc: 'Acquisition and disposition counsel for commercial property portfolios. Discreet mandate-only engagements with confidentiality and pricing discipline on every transaction.',
    href: '/kenya/process',
  },
  {
    title: 'Exit Strategy & Risk Engineering',
    desc: 'Structured exit planning, lease reversion analysis, and counterparty risk mitigation. We engineer de-risking pathways before capital is deployed, not after.',
    href: '/kenya/exit-strategy-planning',
  },
  {
    title: 'Market Intelligence',
    desc: 'Primary research from Nairobi ground data. Market theses, sector analysis, and allocation briefings drawn from on-the-ground due diligence, not third-party aggregates.',
    href: '/kenya/research',
  },
];

const INSIGHTS = [
  {
    category: 'Investment and Wealth',
    date: 'July 2026',
    title: 'Where are Institutions deploying their capital for investments & income in 2026?',
    subtitle: 'Global de-dollarization is not an academic debate. It is a capital flow reality reshaping commercial real estate pricing in selected African markets.',
    href: '/research/global-macro-allocation-commercial-real-estate-dedollarization-2026',
    image: '/research-images/global-macro-allocation-commercial-real-estate-dedollarization-2026.webp',
  },
  {
    href: '/united-kingdom/research/industrial-property-investment-uk-growth-corridors-2026',
    title: 'Where to Buy UK Industrial Property in 2026?',
    subtitle: "Infrastructure-led analysis of the UK's premier logistics corridors, examining motorway networks, port connectivity, and land constraints to identify optimal industrial deployment locations.",
    image: '/research-images/industrial-property-investment-uk-growth-corridors-2026.webp',
    category: 'Asset Class Intelligence',
    date: 'June 2026',
  },
  {
    href: '/usa/research/us-investors-rotating-into-uk-property-2026',
    title: 'Why American Capital Is Rotating Into UK Real Estate',
    subtitle: 'US investors are increasingly allocating capital into UK residential and commercial property as taxes, insurance costs, and market fragmentation reshape global investment strategy.',
    image: '/research-images/us-investors-uk-property-2026.webp',
    category: 'USA Capital Markets',
    date: 'May 2026',
  },
];

const COMMITMENTS = [
  {
    title: 'Our Story',
    desc: 'We bring the diverse knowledge of our people, clients, and partners to realize potential in every market we serve.',
    href: '/about',
  },
  {
    title: 'Governance',
    desc: 'Formal scope documentation, KYC/AML verification, and transparent fee structures on every mandate. Upholding the highest standards in the way we do business.',
    href: '/governance',
  },
  {
    title: 'Sustainability',
    desc: 'Minimizing the environmental impact of the built environment is both a responsibility and an opportunity. ESG-integrated analysis and property services.',
    href: '/sustainability',
  },
  {
    title: 'Culture',
    desc: 'An inclusive culture is a thriving culture. We are committed to our people feeling valued, heard, and empowered to lead.',
    href: '/careers',
  },
];

const FAQS = [
  {
    question: 'What distinguishes Murivest from global commercial real estate services firms?',
    answer:
      'Murivest maintains a dedicated on-the-ground presence in Kenya and East Africa with a mandate-based commercial real estate services model. We do not operate a franchised network. Every professional is a direct employee, and every mandate is underwritten to institutional standards.',
  },
  {
    question: "Who are Murivest's typical clients?",
    answer:
      'We represent private capital, family offices, and institutional-minded investors on commercial property acquisitions, dispositions, and strategy Globally. Our relationships are mandate-only, confidential, and typically initiated through direct referral.',
  },
  {
    question: 'What asset classes does Murivest cover?',
    answer:
      'Our coverage spans Grade A income-producing office, industrial and logistics, retail and mixed-use, and hospitality Globally. We maintain specialist knowledge for each sector rather than broad, shallow coverage.',
  },
  {
    question: 'How does Murivest verify counterparty compliance?',
    answer:
      'All engagements require KYC and AML verification, source-of-funds review, and formal scope documentation before commencement. Murivest maintains full professional indemnity coverage.',
  },
  {
    question: 'Does Murivest pool capital or operate collective investment schemes?',
    answer:
      'No. Murivest does not operate collective investment schemes, pool investor capital, or offer regulated financial products. All engagements are conducted under written mandate to fiduciary standards.',
  },
];

const ABOUT_PARAGRAPHS = [
  `Murivest Group Ltd was established in 2025 in Nairobi, Kenya by Mark Muriithi to address a structural gap in East African commercial real estate markets. Institutional-grade representation—disciplined underwriting, title risk mitigation, exit planning, and off-market execution—remains scarce in frontier markets. Most operators function as brokers or developers, leaving investors without the rigorous mandate architecture expected in mature markets.`,
  `Murivest bridges this divide by combining structured commercial real estate services, disciplined underwriting, and off-market execution for Grade A income-producing assets across East Africa, the United Kingdom, the United Arab Emirates and other international markets. Services span brokerage, property and asset management, and investment property services, delivered under a mandate-only, non-pooled, KYC/AML-verified operating model held to fiduciary standards. We do not pool capital or operate collective investment schemes. Our model is built on transparency, verifiable ground data, and alignment with institutional expectations—governance, reporting, and risk engineering that withstands scrutiny from private capital, family offices, and institutional-minded investors.`,
];

/* Preserved verbatim from the previous revision — not rendered on this page,
   retained for parity with the brief's data contract. */
const TRUST_METRICS = [
  { value: '8–15%', label: 'Targeted Risk-Adjusted Returns' },
  { value: 'Decades', label: 'Leadership Experience' },
  { value: 'Institutional Real Estate', label: 'Focus' },
  { value: 'Global', label: 'Coverage' },
];

const WORKSPACE_ROWS = [
  {
    title: 'Mandate Progress',
    desc: 'Live status of every open instruction — origination, underwriting, execution.',
  },
  {
    title: 'Off-Market Briefings',
    desc: 'Opportunities circulated to clients under mandate before they reach the wider market.',
  },
  {
    title: 'Desk Correspondence',
    desc: 'A direct, documented line to the deal desk. No queues, no intermediaries.',
  },
  {
    title: 'The Private Archive',
    desc: 'Executed mandates, valuations and reporting held in one authenticated place.',
  },
];

const PRINCIPLES = [
  {
    title: 'Discretion',
    desc: 'Engagements are confidential by design. Names, positions and objectives are never circulated.',
  },
  {
    title: 'Mandate',
    desc: 'Every engagement begins with written instruction and ends with documented delivery.',
  },
  {
    title: 'Underwriting',
    desc: 'Institutional discipline — title, counterparty, exit — applied to every transaction, at every size.',
  },
];

const GEOGRAPHY = [
  { city: 'Nairobi', region: 'East Africa · Headquarters', coords: '1.2921° S, 36.8219° E' },
  { city: 'London', region: 'United Kingdom', coords: '51.5074° N, 0.1278° W' },
  { city: 'Global', region: 'International Mandates', coords: 'Served by correspondence' },
];

const MARQUEE_WORDS =
  'Discreet · Strategic · Institutional · Exceptional · Mandate-only · Non-pooled · KYC/AML-verified · Nairobi · London · International Markets';

/* ─── COMMAND PALETTE INDEX (§4.4) — serialized into a JSON island ────────── */
const SEARCH_ITEMS: { title: string; crumb: string; href: string; keywords: string }[] = [
  { title: 'Home', crumb: 'Page', href: '/', keywords: 'murivest group concierge of capital global commercial real estate' },
  { title: 'The Office — Quiet counsel for private capital', crumb: 'Manifesto', href: '/#office', keywords: 'about the firm discretion mandate underwriting principles story' },
  { title: 'Investor Suite', crumb: 'Private Client Platform', href: '/#investor-suite', keywords: 'investors portal private access install app device' },
  { title: 'The Practice — Commercial Real Estate Services', crumb: 'Services', href: '/#practice', keywords: 'services disciplines brokerage property asset management exit risk market' },
  { title: 'Research & Intelligence', crumb: 'Research', href: '/#research', keywords: 'insights market reports intelligence' },
  { title: 'Our Commitment', crumb: 'Principles', href: '/#commitment', keywords: 'governance sustainability culture story' },
  { title: 'Correspondence', crumb: 'Newsletter', href: '/#correspondence', keywords: 'subscribe quarterly intelligence email updates inbox' },
  { title: 'Frequently Asked Questions', crumb: 'FAQ', href: '/#faq', keywords: 'questions clients asset classes compliance verification' },
  { title: 'Request a Private Briefing', crumb: 'Contact', href: '/contact', keywords: 'contact email phone enquiries nairobi briefing' },
  ...SERVICES.map((s) => ({ title: s.title, crumb: 'Service', href: s.href, keywords: s.desc.slice(0, 120) })),
  ...INSIGHTS.map((i) => ({ title: i.title, crumb: 'Research · ' + i.date, href: i.href, keywords: i.subtitle.slice(0, 120) })),
  { title: 'Investor Suite — Enter', crumb: 'External · investors.murivest.com', href: 'https://investors.murivest.com', keywords: 'login credentials sign in platform' },
  { title: 'Request Investor Access', crumb: 'External · Registration', href: 'https://investors.murivest.com/register', keywords: 'admission private client principal nominated representative' },
  { title: 'Our Story', crumb: 'Page', href: '/about', keywords: 'established nairobi mark muriithi kenya' },
  { title: 'Governance', crumb: 'Page', href: '/governance', keywords: 'kyc aml scope documentation fees standards' },
  { title: 'Sustainability', crumb: 'Page', href: '/sustainability', keywords: 'esg environmental built environment responsibility' },
  { title: 'Culture', crumb: 'Careers', href: '/careers', keywords: 'people inclusive valued heard empowered lead' },
  ...FAQS.map((f) => ({ title: f.question, crumb: 'FAQ', href: '/#faq', keywords: f.answer.slice(0, 120) })),
];

/* ─── LQIP PLACEHOLDERS (§4.5) — tiny inline blurDataURLs.
       For per-image LQIP, generate real placeholders with plaiceholder and
       swap them in here. The blurred placeholder is the loading state. */
const HERO_BLUR =
  'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAPABgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDm9tG2n0UjLmQzbRT6KA5kf//Z';
const CARD_BLUR =
  'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAPABgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDq80ZpmaM0hj80UzNFAH//2Q==';

/* ─── SHARED STYLES ───────────────────────────────────────────── */
const SEASONS = 'seasons'; // The Seasons display serif — see FONT_CSS above

const SECTION_PAD = 'mx-auto max-w-[1400px] px-6 md:px-12 lg:px-16';
const H2 = `${SEASONS} text-3xl md:text-4xl lg:text-[2.75rem] text-[#2C2C2C] leading-[1.15] tracking-[0.005em]`;
const H2_DARK = `${SEASONS} text-3xl md:text-4xl lg:text-[2.75rem] text-[#F8F7F4] leading-[1.15] tracking-[0.005em]`;
const BODY = 'tnr text-[14px] leading-[1.9] text-[#5A5A5A]';
const FOCUS =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B7355] focus-visible:ring-offset-2';

const BTN_ON_DARK = `inline-flex items-center justify-center px-8 py-4 bg-[#F8F7F4] text-[#0B3D2E] text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#C9A87C] hover:text-[#17251D] transition-colors duration-500 ${FOCUS}`;
const BTN_GHOST_DARK = `inline-flex items-center justify-center px-8 py-4 border border-white/40 text-[#F8F7F4] text-[11px] tracking-[0.2em] uppercase font-medium hover:border-[#C9A87C] hover:text-[#C9A87C] transition-colors duration-500 ${FOCUS}`;
const BTN_PRIMARY = `inline-flex items-center justify-center px-8 py-4 bg-[#0B3D2E] text-[#F8F7F4] text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#8B7355] transition-colors duration-500 shrink-0 ${FOCUS}`;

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

/* Server-rendered word spans — research titles cascade one word at a time
   on hover (§5.6). No JS; punctuation and wrapping are preserved. */
function HoverWords({ text }: { text: string }) {
  const words = text.split(' ');
  return (
    <>
      {words.map((word, i) => (
        <span key={i} className="mv-hw" style={{ '--wi': i } as React.CSSProperties}>
          {word}
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </>
  );
}

/* Server-rendered word spans for the manifesto scrub (§5.2). The paragraph
   carries --mv-wn (word count); the inline script drives --mv-wp 0→1. */
function ScrubWords({ text }: { text: string }) {
  const words = text.split(' ');
  return (
    <>
      {words.map((word, i) => (
        <span key={i} className="mv-w" style={{ '--wi': i } as React.CSSProperties}>
          {word}
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </>
  );
}

/* ─── MAIN PAGE ───────────────────────────────────────────────── */

export default function GlobalHomePage() {
  return (
    <main
      id="main"
      className={`${jost.className} bg-[#F8F7F4] text-[#2C2C2C] antialiased selection:bg-[#8B7355]/20`}
    >
      {/* NON-GOOGLE FONTS + HERO MOTION + MODERN LAYER */}
      <style dangerouslySetInnerHTML={{ __html: FONT_CSS }} />
      <style dangerouslySetInnerHTML={{ __html: HERO_CSS }} />
      <style dangerouslySetInnerHTML={{ __html: PAGE_CSS }} />

      {/* Skip to content — first Tab stop (§4.8) */}
      <a href="#main" className={`mv-skip ${FOCUS}`}>
        Skip to content
      </a>

      {/* SCHEMA.ORG */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'WebSite',
                '@id': 'https://murivest.com/#website',
                url: 'https://murivest.com',
                name: 'Murivest Group Ltd',
                publisher: { '@id': 'https://murivest.com/#organization' },
                inLanguage: 'en-KE',
              },
              {
                '@type': 'Organization',
                '@id': 'https://murivest.com/#organization',
                name: 'Murivest Group Ltd',
                alternateName: 'Murivest',
                url: 'https://murivest.com',
                logo: 'https://murivest.com/logo.png',
                foundingDate: '2025',
                slogan: 'The Concierge of Capital.',
                founder: {
                  '@type': 'Person',
                  name: 'Mark Muriithi',
                  jobTitle: 'Managing Director',
                },
                address: {
                  '@type': 'PostalAddress',
                  addressLocality: 'Nairobi',
                  addressCountry: 'KE',
                },
                foundingLocation: {
                  '@type': 'City',
                  name: 'Nairobi',
                  containedInCountry: {
                    '@type': 'Country',
                    name: 'Kenya',
                  },
                },
                description:
                  'International commercial real estate services and investment firm established 2025, Nairobi. Services: brokerage, property and asset management, investment property services for Grade A income-producing commercial assets. Mandate-only engagement · No pooled capital · Written mandate · KYC/AML verified · General information and not tax, legal or investment advice.',
                contactPoint: {
                  '@type': 'ContactPoint',
                  contactType: 'Enquiries',
                  email: 'capital@murivest.com',
                  telephone: '+254-115-277-610',
                  areaServed: ['KE', 'RW', 'UG', 'TZ'],
                  availableLanguage: ['English'],
                },
              },
              {
                '@type': 'WebPage',
                '@id': 'https://murivest.com/#webpage',
                url: 'https://murivest.com',
                name: 'Murivest Group Ltd | Global Commercial Real Estate Services',
                isPartOf: { '@id': 'https://murivest.com/#website' },
                publisher: { '@id': 'https://murivest.com/#organization' },
                inLanguage: 'en-KE',
              },
              {
                '@type': 'FAQPage',
                '@id': 'https://murivest.com/#faq',
                mainEntity: FAQS.map((f) => ({
                  '@type': 'Question',
                  name: f.question,
                  acceptedAnswer: { '@type': 'Answer', text: f.answer },
                })),
              },
            ],
          }).replace(/</g, '\\u003c'),
        }}
      />

      {/* Command palette search index (§4.4) — data island, read on demand */}
      <script
        type="application/json"
        id="mv-search-index"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(SEARCH_ITEMS).replace(/</g, '\\u003c'),
        }}
      />

      {/* ═══════════════════════════════════════════════════════════
          HERO — Cinzel wordmark, the only Cinzel use.
          Reads like the title card of a private film: wordmark, rule,
          "Presents", the slogan, and a bottom strip of coordinates.
          §3.1 post-processing (grain, warm grade, vignette) applied as
          static CSS passes; the wordmark carries the hover (§5.1).
      ═══════════════════════════════════════════════════════════ */}
      <section id="home" className="relative flex min-h-[100svh] w-full flex-col overflow-hidden bg-[#17251D]">
        <Image
          src="/images/hero.jpg"
          alt="Luxury architectural setting representing Murivest's global presence"
          fill
          priority
          quality={85}
          sizes="100vw"
          placeholder="blur"
          blurDataURL={HERO_BLUR}
          className="object-cover object-center"
        />

        <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b from-black/10 via-black/5 to-black/20" aria-hidden="true" />
        <div className="mv-grain pointer-events-none absolute inset-0 z-[3]" aria-hidden="true" />
        <div className="mv-grade pointer-events-none absolute inset-0 z-[3]" aria-hidden="true" />
        <div className="mv-vignette pointer-events-none absolute inset-0 z-[3]" aria-hidden="true" />

        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pt-[8svh] text-center text-white">
          <div className="hero-reveal group inline-flex flex-col items-center drop-shadow-[0_1px_8px_rgba(0,0,0,0.25)]">
            <h1
              className={`${cinzel.className} pl-[0.1em] text-[1.9rem] font-normal uppercase leading-none tracking-[0.1em] transition-[letter-spacing] duration-[600ms] ease-out group-hover:tracking-[0.14em] sm:text-4xl md:text-5xl lg:text-[3.5rem]`}
            >
              Murivest
            </h1>

            {/* Gold rule draws from centre outward on hover (§4.3, §5.1) */}
            <div className="relative mt-2 h-px w-full bg-white/90">
              <span
                className="absolute inset-0 origin-center scale-x-0 bg-[#C9A87C] transition-transform duration-[600ms] ease-out group-hover:scale-x-100"
                aria-hidden="true"
              />
            </div>

            <p
              className={`${jost.className} mt-2 pl-[0.5em] text-[9px] font-light uppercase tracking-[0.5em] sm:text-[10px] md:text-xs`}
            >
              Group
            </p>
          </div>

          <div className="hero-reveal-delayed mt-20 drop-shadow-[0_1px_6px_rgba(0,0,0,0.25)] sm:mt-24 md:mt-28">
            <p
              className={`${jost.className} pl-[0.9em] text-sm font-light uppercase tracking-[0.9em] text-white/90 sm:text-base md:text-lg`}
            >
              Presents
            </p>
            <p
              className={`${jost.className} mt-4 pl-[0.5em] text-xs font-normal uppercase tracking-[0.5em] sm:text-sm md:text-base`}
            >
              Global Commercial Real Estate Services
            </p>
            <p
              className={`${SEASONS} mt-10 text-lg italic text-white/85 sm:text-xl md:text-2xl`}
            >
              The Concierge of Capital.
            </p>
          </div>
        </div>

        {/* Bottom strip — coordinates, establishment, invitation */}
        <div className="relative z-10 w-full border-t border-white/15">
          <div
            className={`${SECTION_PAD} flex items-center justify-between gap-6 py-5 text-[9px] font-light uppercase tracking-[0.35em] text-white/55`}
          >
            <span>By introduction</span>
            <span className="hidden md:inline">Est. MMXXV — Nairobi</span>
            <span className="hidden sm:inline">1.2921° S, 36.8219° E</span>
            <span className="flex items-center gap-3 text-white/70">
              Enter
              <span className="mr-cue block h-6 w-[1px] bg-[#C9A87C]/80" aria-hidden="true" />
            </span>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          THE OFFICE — quiet manifesto (§5.2). Word-by-word reveal on
          the paragraphs; the principles column drifts up 20px.
      ═══════════════════════════════════════════════════════════ */}
      <section id="office" className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
        <div className={`${SECTION_PAD} py-24 lg:py-36`}>
          <div className="mv-r">
            <Eyebrow light>The Office</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl`}>
              Quiet counsel for <em className="italic text-[#C9A87C]">private</em> capital.
            </h2>
          </div>

          <div className="mv-r mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
            <div className="lg:col-span-7">
              {ABOUT_PARAGRAPHS.map((p, i) => (
                <p
                  key={i}
                  data-words
                  suppressHydrationWarning
                  style={{ '--mv-wn': p.split(' ').length } as React.CSSProperties}
                  className="tnr mb-6 text-[14px] leading-[1.95] text-white/75"
                >
                  <ScrubWords text={p} />
                </p>
              ))}
            </div>

            <div
              data-parallax="-20"
              suppressHydrationWarning
              className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16"
            >
              <div className="mv-stagger mv-r divide-y divide-white/10">
                {PRINCIPLES.map((pr) => (
                  <div key={pr.title} className="py-6 first:pt-0 last:pb-0">
                    <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#C9A87C]">
                      {pr.title}
                    </p>
                    <p className="tnr mt-3 text-[13px] leading-[1.85] text-white/60">
                      {pr.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          MURIVEST INVESTOR SUITE (§5.3 — preserved; circles now rotate
          on opposite 60s cycles, phone mock-up drifts on scroll)
          investors.murivest.com
      ============================================================ */}

      <section
        id="investor-suite"
        className="overflow-hidden border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#17251D]"
      >
        <div className={`${SECTION_PAD} py-24 lg:py-32`}>

          {/* INTRODUCTION */}
          <div className="mv-r grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Eyebrow>THE MURIVEST PRIVATE CLIENT EXPERIENCE</Eyebrow>

              <h2 className={`${H2} mt-5`}>
                Introducing Investor Suite.
              </h2>

              <p className={`${BODY} mt-6 max-w-xl`}>
                A dedicated digital environment for principals, private
                investors and family offices to access curated real estate
                opportunities, institutional investment intelligence and
                confidential portfolio information.
              </p>
            </div>

            <div className="lg:col-span-5 lg:pb-2 lg:text-right">
              <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#A47E50]">
                Private access · Institutional intelligence
              </p>

              <p className="tnr mt-3 text-sm leading-7 text-[#66665F]">
                Your relationship with Murivest, extended into a
                secure and dedicated digital experience.
              </p>
            </div>
          </div>

          {/* PRODUCT SHOWCASE */}
          <div className="relative mt-14 overflow-hidden border border-[#E5E0D6] bg-[#F1EFE9]">

            <div className="grid lg:grid-cols-12">

              {/* LEFT: PLATFORM DESCRIPTION */}
              <div className="relative z-10 flex flex-col justify-center px-8 py-12 md:px-14 lg:col-span-6 lg:px-16 lg:py-20">

                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-[#B8956B]" />
                  <span className="text-[9px] font-medium uppercase tracking-[0.35em] text-[#94754F]">
                    Your private investment environment
                  </span>
                </div>

                <h3 className="mt-8 font-serif text-4xl leading-[1.12] tracking-tight text-[#17251D] md:text-5xl">
                  Real estate intelligence.
                  <span className="block italic text-[#A9855C]">
                    Within your reach.
                  </span>
                </h3>

                <p className="tnr mt-7 max-w-lg text-[14px] leading-[2] text-[#66665F]">
                  Investor Suite brings your investment relationship
                  into one dedicated environment. Discover opportunities,
                  review investment propositions, track mandates and
                  access the information relevant to your capital.
                </p>

                {/* PLATFORM CAPABILITIES */}
                <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8">

                  {[
                    {
                      number: '01',
                      title: 'Private Opportunities',
                      desc: 'Curated and confidential property briefs.',
                    },
                    {
                      number: '02',
                      title: 'Investment Studio',
                      desc: 'Financial modelling and investment analysis.',
                    },
                    {
                      number: '03',
                      title: 'Portfolio Oversight',
                      desc: 'Track your investments and interests.',
                    },
                    {
                      number: '04',
                      title: 'Mandate Management',
                      desc: 'Define criteria and investment instructions.',
                    },
                  ].map((item) => (
                    <div key={item.number} className="border-t border-[#DCD6CA] pt-4">
                      <span className="text-[9px] tracking-[0.2em] text-[#B8956B]">
                        {item.number}
                      </span>

                      <h4 className="mt-2 font-serif text-base text-[#17251D]">
                        {item.title}
                      </h4>

                      <p className="mt-2 text-[11px] leading-6 text-[#77766E]">
                        {item.desc}
                      </p>
                    </div>
                  ))}

                </div>

                <div className="mt-12 flex flex-wrap items-center gap-5">
                  <a
                    href="https://investors.murivest.com"
                    data-magnetic
                    suppressHydrationWarning
                    className="inline-flex min-h-12 items-center justify-center gap-4 bg-[#17251D] px-7 py-4 text-[9px] font-medium uppercase tracking-[0.22em] text-white transition-colors hover:bg-[#294735]"
                  >
                    Explore Investor Suite
                    <span className="mv-cta-arrow" aria-hidden="true">↗</span>
                  </a>

                  <span className="text-[9px] uppercase tracking-[0.2em] text-[#77766E]">
                    investors.murivest.com
                  </span>
                </div>

              </div>

              {/* RIGHT: IPHONE PRODUCT PREVIEW — circles rotate on opposite
                  60s cycles; the phone drifts ~3% of section height (§4.7) */}
              <div className="relative flex min-h-[480px] items-center justify-center overflow-hidden bg-[#EAE7DF] px-6 pt-10 lg:col-span-6 lg:min-h-[700px]">

                {/* Decorative background */}
                <div
                  className="mv-ring-a absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#B8956B]/20"
                  aria-hidden="true"
                />

                <div
                  className="mv-ring-b absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#B8956B]/20"
                  aria-hidden="true"
                />

                <div
                  data-parallax="-24"
                  suppressHydrationWarning
                  className="relative z-10 w-full max-w-[460px]"
                >
                  <Image
                    src="/investor-suite.png"
                    alt="Murivest Investor Suite displayed on a premium smartphone"
                    width={1170}
                    height={1400}
                    priority
                    placeholder="blur"
                    blurDataURL={CARD_BLUR}
                    className="h-auto w-full object-contain drop-shadow-2xl"
                    sizes="(max-width: 1024px) 90vw, 460px"
                  />
                </div>

                {/* Floating label */}
                <div className="absolute bottom-8 left-6 z-20 border border-[#D8CDBB] bg-[#F8F7F4]/95 px-5 py-3 backdrop-blur-sm md:bottom-12 md:left-10">
                  <p className="text-[8px] uppercase tracking-[0.3em] text-[#A47E50]">
                    The Murivest platform
                  </p>
                  <p className="mt-1 font-serif text-sm text-[#17251D]">
                    Your capital. Your perspective.
                  </p>
                </div>

              </div>
            </div>
          </div>

          {/* PRIVATE ACCESS PANEL */}
          <div className="mt-8 border border-[#17251D]/20 bg-[#17251D] text-[#F8F7F4]">

            <div className="grid lg:grid-cols-12">

              {/* LEFT: PRIVATE ACCESS */}
              <div className="p-8 md:p-12 lg:col-span-7 lg:p-14">

                <p className="text-[9px] font-medium uppercase tracking-[0.35em] text-[#C9A87C]">
                  Private Client Access
                </p>

                <h3 className="mt-6 font-serif text-3xl leading-tight md:text-4xl">
                  An extension of your
                  <span className="block italic text-[#C9A87C]">
                    Murivest relationship.
                  </span>
                </h3>

                <p className="tnr mt-6 max-w-lg text-[13px] leading-[2] text-white/60">
                  Enter Investor Suite using your existing credentials,
                  or request admission for consideration as a private
                  client, principal or nominated representative.
                </p>

                {/* ACCESS ACTIONS */}
                <div className="mt-9 flex flex-col gap-4 sm:flex-row">

                  <a
                    href="https://investors.murivest.com"
                    data-magnetic
                    suppressHydrationWarning
                    className={BTN_ON_DARK}
                  >
                    Enter Investor Suite
                  </a>

                  <a
                    href="https://investors.murivest.com/register"
                    data-magnetic
                    suppressHydrationWarning
                    className={BTN_GHOST_DARK}
                  >
                    Request Investor Access
                  </a>

                </div>

                <p className="mt-9 text-[9px] uppercase leading-6 tracking-[0.2em] text-white/35">
                  Admission subject to verification · Written mandates ·
                  Confidential client engagement
                </p>

              </div>

              {/* RIGHT: INSTALL APPLICATION */}
              <div className="flex flex-col justify-center border-t border-white/10 p-8 md:p-12 lg:col-span-5 lg:border-l lg:border-t-0 lg:p-14">

                <div className="flex h-12 w-12 items-center justify-center border border-[#C9A87C]/50 text-[#C9A87C]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <rect x="5" y="2" width="14" height="20" rx="2" />
                    <path d="M9 18h6" />
                  </svg>
                </div>

                <p className="mt-7 text-[9px] font-medium uppercase tracking-[0.3em] text-[#C9A87C]">
                  Take Investor Suite With You
                </p>

                <h4 className="mt-3 font-serif text-2xl">
                  Your private office.
                  <span className="block italic text-white/65">
                    On your device.
                  </span>
                </h4>

                <p className="tnr mt-5 text-[13px] leading-[1.9] text-white/55">
                  Install the Murivest Investor Suite application on
                  your phone or desktop for convenient, app-like access
                  to your private investment environment.
                </p>

                {/* EXISTING PWA INSTALL COMPONENT */}
                <div className="mt-8">
                  <InstallAppButton tone="dark" />
                </div>

                <p className="mt-5 text-[10px] leading-6 text-white/35">
                  Installation options depend on your device and browser.
                  On iPhone, follow the Add to Home Screen instructions.
                </p>

              </div>
            </div>
          </div>

          {/* FOOTNOTE */}
          <div className="mt-7 flex flex-col justify-between gap-3 border-t border-[#E5E2DC] pt-6 sm:flex-row sm:items-center">

            <p className="text-[9px] uppercase tracking-[0.25em] text-[#77766E]">
              MURIVEST GROUP LTD
            </p>

            <p className="text-[9px] uppercase tracking-[0.2em] text-[#A47E50]">
              Discreet · Strategic · Institutional · Exceptional
            </p>

          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          THE PRACTICE — a numbered hairline index, not a card grid
          (§5.4). Rows tilt ≤2° toward the cursor (§4.6).
      ═══════════════════════════════════════════════════════════ */}
      <section id="practice" className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
        <div className={`${SECTION_PAD} py-24 lg:py-36`}>
          <div className="mv-r max-w-2xl">
            <Eyebrow>Commercial Real Estate Services</Eyebrow>
            <h2 className={H2}>Four disciplines. One standard of care.</h2>
          </div>

          <div className="mt-16">
            {SERVICES.map((s, i) => (
              <Link
                key={s.title}
                href={s.href}
                data-tilt="2"
                suppressHydrationWarning
                className={`group grid grid-cols-1 gap-3 border-t border-[#E5E2DC] py-10 transition-colors duration-300 hover:bg-[#F8F7F4]/60 lg:grid-cols-12 lg:items-baseline lg:gap-8 lg:px-4 ${
                  i === SERVICES.length - 1 ? 'border-b' : ''
                } ${FOCUS}`}
              >
                <p
                  className={`${SEASONS} text-[15px] text-[#8B7355] lg:col-span-1`}
                >
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3
                  className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8B7355] md:text-2xl lg:col-span-4`}
                >
                  {s.title}
                </h3>
                <p className="tnr text-[13.5px] leading-[1.8] text-[#5A5A5A] lg:col-span-5">
                  {s.desc}
                </p>
                <span className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#8B7355] lg:col-span-2 lg:justify-end">
                  <span className="hidden lg:inline">Learn More</span>
                  <span className="w-6 h-[1px] bg-current transition-all duration-300 group-hover:w-10" />
                </span>
              </Link>
            ))}
          </div>

          {/* Geography — coverage stated like a private bank */}
          <div className="mt-20 border-t border-[#E5E2DC] pt-12">
            <div className="grid gap-10 sm:grid-cols-3">
              {GEOGRAPHY.map((g) => (
                <div key={g.city}>
                  <p className={`${SEASONS} text-xl text-[#2C2C2C]`}>{g.city}</p>
                  <p className="mt-2 text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]">
                    {g.region}
                  </p>
                  <p className="tnr mt-2 text-[12px] italic text-[#5A5A5A]/80">
                    {g.coords}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          MARQUEE — the single positioning strip (between The Practice
          and Leadership). 40s loop, pauses on hover, static on reduced
          motion. Content duplicated once and animated -50%.
      ═══════════════════════════════════════════════════════════ */}
      <section aria-label="Murivest positioning" className="border-t border-[#E5E2DC] bg-white">
        <div className="mv-marquee py-5">
          <div className="mv-marquee-track">
            <span className="mv-marquee-seg">{MARQUEE_WORDS}</span>
            <span className="mv-marquee-seg" aria-hidden="true">
              {MARQUEE_WORDS}
            </span>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          LEADERSHIP (§5.5 — untouched; separate component)
      ═══════════════════════════════════════════════════════════ */}
      <CEOInstitutionalProfile />

      {/* ═══════════════════════════════════════════════════════════
          RESEARCH & INTELLIGENCE (§5.6) — LQIP placeholders, tilt,
          titles cascade one word at a time on hover.
      ═══════════════════════════════════════════════════════════ */}
      <section id="research" className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
        <div className={`${SECTION_PAD} py-24 lg:py-36`}>
          <div className="mv-r mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Eyebrow>Research &amp; Intelligence</Eyebrow>
              <h2 className={H2}>Global Commercial Real Estate Research</h2>
            </div>
            <Link
              href="/research"
              className={`group inline-flex shrink-0 items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#8B7355] transition-colors duration-300 hover:text-[#2C2C2C] ${FOCUS}`}
            >
              <span>Explore All Research</span>
              <span className="w-6 h-[1px] bg-current transition-all duration-300 group-hover:w-10" />
            </Link>
          </div>

          <div className="mv-stagger mv-r grid gap-8 md:grid-cols-3 lg:gap-10">
            {INSIGHTS.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                data-tilt="2"
                suppressHydrationWarning
                className="group block"
              >
                <div className="relative mb-6 aspect-[16/10] overflow-hidden border border-[#E5E2DC]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    placeholder="blur"
                    blurDataURL={CARD_BLUR}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mb-3 flex items-center gap-3">
                  <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#8B7355]">
                    {item.category}
                  </span>
                  <span className="h-[1px] w-3 bg-[#E5E2DC]" aria-hidden="true" />
                  <span className="text-[11px] text-[#5A5A5A]/70">{item.date}</span>
                </div>
                <h3
                  className={`${SEASONS} mb-3 text-[19px] leading-[1.35] text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8B7355]`}
                >
                  <HoverWords text={item.title} />
                </h3>
                <p className="tnr text-[13px] leading-[1.7] text-[#5A5A5A]">
                  {item.subtitle}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          OUR COMMITMENT (§5.7) — flanks pulse on a 2s cycle; tiles
          gain a bronze inner border on hover and a ≤2° tilt.
      ═══════════════════════════════════════════════════════════ */}
      <section id="commitment" className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
        <div className={`${SECTION_PAD} py-24 lg:py-36`}>
          <div className="mv-r mb-16 text-center">
            <div className="mb-6 flex items-center justify-center gap-3">
              <span className="mv-pulse h-[1px] w-8 bg-[#8B7355]" aria-hidden="true" />
              <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-[#8B7355]">
                Our Commitment
              </p>
              <span className="mv-pulse h-[1px] w-8 bg-[#8B7355]" aria-hidden="true" />
            </div>
            <h2 className={H2}>Principles That Govern Our Practice</h2>
          </div>

          <div className="mv-stagger mv-r grid gap-px border border-[#E5E2DC] bg-[#E5E2DC] sm:grid-cols-2 lg:grid-cols-4">
            {COMMITMENTS.map((c) => (
              <div
                key={c.title}
                data-tilt="2"
                suppressHydrationWarning
                className="group bg-white p-8 transition-all duration-500 hover:bg-[#F8F7F4] hover:shadow-[inset_0_0_0_1px_rgba(139,115,85,0.55)] lg:p-10"
              >
                <h3
                  className={`${SEASONS} mb-4 text-[1.15rem] leading-[1.3] text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8B7355]`}
                >
                  {c.title}
                </h3>
                <p className="tnr mb-6 text-[13px] leading-[1.8] text-[#5A5A5A]">
                  {c.desc}
                </p>
                <Link
                  href={c.href}
                  className={`group/link inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.2em] text-[#8B7355]/80 transition-colors duration-300 hover:text-[#8B7355] ${FOCUS}`}
                >
                  <span>Read More</span>
                  <span className="h-[1px] w-4 bg-current transition-all duration-300 group-hover/link:w-8" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          CORRESPONDENCE (§5.8) — underline grows from the cursor
          position on focus; submit morphs to a thank-you state for 4s;
          native POST fallback without JS.
      ═══════════════════════════════════════════════════════════ */}
      <section id="correspondence" className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
        <div className={`${SECTION_PAD} py-24 lg:py-32`}>
          <div className="mv-r grid items-center gap-12 lg:grid-cols-12 lg:gap-24">
            <div className="lg:col-span-5">
              <Eyebrow>Correspondence</Eyebrow>
              <h2 className={`${H2} mb-6`}>
                Quarterly intelligence, quietly delivered.
              </h2>
              <p className={BODY}>
                Quarterly market intelligence, sector theses, and allocation strategy
                briefings delivered directly to institutional inboxes.
              </p>
            </div>

            <div className="lg:col-span-7">
              <form
                className="flex flex-col gap-6 sm:flex-row sm:items-end sm:gap-8"
                action="/api/subscribe"
                method="POST"
                data-mv-subscribe
              >
                <div className="mv-field relative flex-1">
                  <input
                    type="email"
                    name="email"
                    placeholder="Institutional email address"
                    aria-label="Institutional email address"
                    required
                    className="tnr w-full border-b border-[#E5E2DC] bg-transparent px-1 py-4 text-[14px] text-[#2C2C2C] placeholder:text-[#5A5A5A]/50 focus:outline-none"
                  />
                  <span className="mv-field-line" aria-hidden="true" />
                </div>
                <button type="submit" aria-live="polite" className={BTN_PRIMARY}>
                  Subscribe
                </button>
              </form>
              <p className="tnr mt-4 text-[11px] italic text-[#5A5A5A]/70">
                By subscribing, you agree to receive institutional research communications.
                You may unsubscribe at any time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          FAQ (§5.9) — structure preserved; Q1 and Q5 restated to the
          brand vocabulary; the + rotates to × on open (as before).
      ═══════════════════════════════════════════════════════════ */}
      <section id="faq" className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
        <div className={`${SECTION_PAD} py-24 lg:py-36`}>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-24">
            <div className="mv-r lg:col-span-4">
              <Eyebrow>Institutional Enquiries</Eyebrow>
              <h2 className={`${H2} mb-6`}>Frequently Asked Questions</h2>
              <p className={BODY}>
                Answers to common questions from private capital, family offices, and institutional allocators.
              </p>
            </div>

            <div className="mv-r lg:col-span-8">
              {FAQS.map((faq) => (
                <details key={faq.question} className="group border-b border-[#E5E2DC] py-6">
                  <summary
                    className={`flex list-none cursor-pointer items-start justify-between gap-4 [&::-webkit-details-marker]:hidden ${FOCUS}`}
                  >
                    <span
                      className={`${SEASONS} text-[17px] leading-snug text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8B7355] md:text-[18px]`}
                    >
                      {faq.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="mt-0.5 text-lg font-light leading-none text-[#8B7355] transition-transform duration-300 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="tnr mt-4 max-w-2xl text-[14px] leading-[1.85] text-[#5A5A5A]">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          CLOSING (§5.10) — gold rule draws in on reveal, CSS material
          study to the right of the slogan, magnetic CTAs with the
          arrow micro-interaction, and the corrected disclosure line.
      ═══════════════════════════════════════════════════════════ */}
      <section id="closing" className="bg-[#17251D] text-[#F8F7F4]">
        <div className={`${SECTION_PAD} py-24 lg:py-32`}>
          <div className="mv-r grid gap-16 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <Eyebrow light>Murivest Group Ltd</Eyebrow>
              <p className={`${SEASONS} text-3xl italic leading-[1.2] text-[#F8F7F4] md:text-4xl lg:text-[2.75rem]`}>
                The Concierge of Capital.
              </p>
              <div className="mv-rule-x mt-6 h-px w-16 origin-left bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-xl text-[14px] leading-[1.9] text-white/70">
                Engagements open with a confidential discussion of objectives,
                followed by a written mandate. Mandate-only: Murivest does not pool
                capital and verifies every counterparty through KYC/AML.
              </p>
            </div>

            <div className="flex flex-col gap-12 lg:col-span-5">
              {/* Material study — static tier of §3.3 (slow bronze sheen).
                  The WebGL sphere upgrade is documented at the top of this
                  file; it renders the identical composition. */}
              <div className="hidden justify-center lg:flex" aria-hidden="true">
                <div className="mv-orb">
                  <div className="mv-orb-sheen" />
                </div>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row lg:justify-end">
                <Link href="/contact" data-magnetic suppressHydrationWarning className={BTN_ON_DARK}>
                  Request a Private Briefing
                  <span className="mv-cta-arrow ml-3" aria-hidden="true">→</span>
                </Link>
                <a
                  href="https://investors.murivest.com"
                  data-magnetic
                  suppressHydrationWarning
                  className={BTN_GHOST_DARK}
                >
                  Enter the Workspace
                  <span className="mv-cta-arrow ml-3" aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-16 border-t border-white/10 pt-8">
            <p className="text-[10px] uppercase tracking-[0.3em] text-white/50">
              capital@murivest.com · +254 115 277 610 · Nairobi · East Africa · United Kingdom · International Markets
            </p>
            <p className="mt-4 text-[10px] uppercase tracking-[0.3em] text-white/40">
              Mandate-only engagement · No pooled capital · Written mandate · KYC/AML verified · General information and not tax, legal or investment advice
            </p>
            <p className="mt-4 text-[10px] uppercase tracking-[0.3em] text-white/40">
              Last reviewed 2026-12-07
            </p>
          </div>
        </div>
      </section>

      {/* BEHAVIOR LAYER — one idempotent inline script (see MV_JS above) */}
      <script dangerouslySetInnerHTML={{ __html: MV_JS }} />
    </main>
  );
}