'use client';

/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — SITE FOOTER (fully revised)

   Design system: aligned 1:1 with the revised homepage, About, Advisory pages
   and shared components (CEO profile, Team, InstallAppButton) — the footer is
   self-contained and shares no UI library with them.
   Fonts:   The Seasons italic (brand wordmark line) — licensed display serif
            self-hosted via @font-face with a Georgia → Times fallback stack,
            so nothing breaks before the .woff2 files land in /public/fonts/.
            Times New Roman (description, trust captions, disclaimer).
            Jost 300/400 (eyebrows, labels, links, buttons — the UI layer).
   Palette: #17251D deep footer green · #0B3D2E hover green · #C9A87C gold ·
            #8B7355 bronze · white-alpha text on dark. The off-palette legacy
            tokens (#1B4332, #B8956B, #D6C4AA, #0A0A0A, #1A1A1A) are gone.
   Fixes vs. previous version:
     · InstitutionalTrustSignals import removed — its styling is off-system,
       so the four compliance signals are now an inlined, design-system trust
       band (full-bleed hairline grid across the top of the footer). The old
       component file can be deleted or kept for any other mounts.
     · rounded-full scroll button replaced with a square hairline button.
     · generic font-serif replaced with The Seasons; body copy set in Times.
     · Dead "#" links on the two informational contact cells replaced with
       plain text (the tel/mailto cells remain real links).
     · Dynamic copyright year (the copyrightYear prop is still honoured).
     · a11y: aria-labels on icon-only links, focus-visible rings, decorative
       icons hidden from the accessibility tree, hydration-safe year span.
   Preserved verbatim: firm description, every navigation href and label, the
   contact values, the collaborations list, the full compliance disclaimer,
   the Zoho SalesIQ widget bootstrap and the WhatsAppButton mount.
─────────────────────────────────────────────────────────────────────────────── */

import React, { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Jost } from 'next/font/google';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Landmark,
  Shield,
  TrendingUp,
  ChevronUp,
  ScrollText,
  ShieldCheck,
  CircleOff,
  Scale,
} from 'lucide-react';
import {
  FaLinkedinIn,
  FaInstagram,
  FaXTwitter,
  FaYoutube,
  FaWhatsapp,
} from 'react-icons/fa6';
import WhatsAppButton from '../ui/WhatsAppButton';

/* ─── FONTS ─────────────────────────────────────────────────────────────────── */
const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400'],
  display: 'swap',
});

/* Self-hosted "The Seasons" — activate automatically once the licensed
   .woff2 files are dropped into /public/fonts/ with these exact names. */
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

const SEASONS = 'seasons';

const FOCUS =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B7355] focus-visible:ring-offset-2 focus-visible:ring-offset-[#17251D]';

interface FooterProps {
  copyrightYear?: number;
}

/* ─── CONTENT ───────────────────────────────────────────────────────────────── */
const TRUST_SIGNALS = [
  {
    icon: ScrollText,
    label: 'Written Mandates',
    text: 'Every engagement proceeds under a formal, signed advisory mandate.',
  },
  {
    icon: ShieldCheck,
    label: 'KYC / AML Verified',
    text: 'Counterparty verification is completed before any mandate is accepted.',
  },
  {
    icon: CircleOff,
    label: 'No Pooled Capital',
    text: 'We do not pool investor funds or operate collective investment schemes.',
  },
  {
    icon: Scale,
    label: 'Advisory Only',
    text: 'General information — not tax, legal or investment advice.',
  },
];

const CREDENTIALS = [
  { icon: Landmark, text: 'Global Advisory' },
  { icon: Shield, text: 'Mandate & KYC Process' },
  { icon: TrendingUp, text: 'Institutional Focus' },
];

const SOCIAL_LINKS = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/murivest-realty-group', icon: FaLinkedinIn },
  { name: 'Instagram', href: 'https://www.instagram.com/murivest_group', icon: FaInstagram },
  { name: 'X', href: 'https://twitter.com/murivestrealty', icon: FaXTwitter },
  { name: 'YouTube', href: 'https://www.youtube.com/@murivestrealty', icon: FaYoutube },
  { name: 'WhatsApp', href: 'https://wa.me/254115277610', icon: FaWhatsapp },
];

const ADVISORY_LINKS = [
  { to: '/kenya/commercial-real-estate', label: 'Commercial Advisory' },
  { to: '/kenya/process', label: 'Our Process' },
  { to: '/legal-compliance', label: 'Compliance Framework' },
  { to: '/kenya/representative-transactions', label: 'Track Record' },
  { to: '/about', label: 'Murivest Group' },
  { to: '/contact', label: 'Contact Advisory' },
];

const INTELLIGENCE_LINKS = [
  { to: '/kenya/case-study-legacy', label: 'Case Study' },
  { to: '/kenya/kenya-economic-outlook', label: 'Kenya Economic Outlook' },
  { to: '/kenya/regulatory-updates', label: 'Regulatory Updates' },
  { to: '/kenya/reit-opportunities', label: 'REIT Opportunities' },
  { to: '/kenya/sector-performance', label: 'Sector Analysis' },
  { to: '/research', label: 'Research Archive' },
];

const POLICY_LINKS = [
  { to: '/legal-compliance', label: 'Compliance Framework' },
  { to: '/terms', label: 'Terms of Engagement' },
  { to: '/privacy', label: 'Privacy Policy' },
  { to: '/kenya/governance-compliance', label: 'Governance & Compliance' },
];

const LINK_COLUMNS = [
  { heading: 'Advisory Services', links: ADVISORY_LINKS },
  { heading: 'Market Intelligence', links: INTELLIGENCE_LINKS },
  { heading: 'Disclosures & Policies', links: POLICY_LINKS },
];

const CONTACT_CELLS: {
  icon: typeof Phone;
  label: string;
  value: string;
  href?: string;
}[] = [
  {
    icon: Phone,
    label: 'Private Line',
    value: '+254 115 277 610',
    href: 'tel:+254115277610',
  },
  {
    icon: Mail,
    label: 'Investment Desk',
    value: 'capital@murivest.com',
    href: 'mailto:capital@murivest.com',
  },
  {
    icon: MapPin,
    label: 'Nairobi HQ',
    value: 'Westlands Business District',
  },
  {
    icon: Clock,
    label: 'Operating Hours',
    value: 'Mon–Fri: 8:00 – 18:00 EAT',
  },
];

const PARTNERS = ['KAREA', 'NSE', 'CBK', 'KNBS', 'AfDB', 'World Bank Kenya', 'EABC', 'KEPSA'];

/* ─── COMPONENT ─────────────────────────────────────────────────────────────── */
const Footer: React.FC<FooterProps> = ({ copyrightYear }) => {
  const year = copyrightYear ?? new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      (window as any).$zoho = (window as any).$zoho || {};
      (window as any).$zoho.salesiq = (window as any).$zoho.salesiq || { ready: function() {} };

      const scriptId = 'zsiqscript';
      const scriptSrc = 'https://salesiq.zohopublic.com/widget?wc=siq8d0a379949e0072835c3186d3b3e2f2368fd652bd8160a511e2f63a1bdc4a5e4';

      if (!document.getElementById(scriptId)) {
        const script = document.createElement('script');
        script.id = scriptId;
        script.src = scriptSrc;
        script.defer = true;
        document.body.appendChild(script);
      }
    }
  }, []);

  return (
    <footer className={`${jost.className} relative bg-[#17251D] text-white antialiased selection:bg-[#8B7355]/20`}>
      <style dangerouslySetInnerHTML={{ __html: FONT_CSS }} />
      <WhatsAppButton />

      {/* Top accent hairline */}
      <div aria-hidden="true" className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A87C]/40 to-transparent" />

      {/* Institutional trust band — inlined replacement for InstitutionalTrustSignals */}
      <section aria-label="Institutional trust signals" className="border-b border-white/10">
        <div className="grid grid-cols-1 gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_SIGNALS.map((signal) => (
            <div
              key={signal.label}
              className="bg-[#17251D] px-6 py-7 transition-colors duration-500 hover:bg-[#0B3D2E]/60 md:px-8 lg:px-10 lg:py-9"
            >
              <div className="mb-3 flex items-center gap-3">
                <signal.icon size={15} strokeWidth={1.5} aria-hidden="true" className="text-[#C9A87C]" />
                <p className="text-[11px] font-light uppercase tracking-[0.25em] text-white">{signal.label}</p>
              </div>
              <p className="tnr max-w-xs text-[12.5px] leading-[1.7] text-white/60">{signal.text}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-[1400px] px-5 py-14 md:px-8 lg:px-16 lg:py-20">

        {/* Letterhead grid — brand + navigation */}
        <div className="mb-14 grid grid-cols-1 gap-12 border-b border-white/10 pb-14 lg:grid-cols-12 lg:gap-16">

          {/* Brand column */}
          <div className="lg:col-span-4">
            <div className="mb-6">
              <Image
                src="/logo.webp"
                alt="Murivest Group Ltd"
                width={140}
                height={44}
                className="h-12 w-auto brightness-110"
              />
            </div>
            <h3 className={`${SEASONS} italic text-2xl text-white`}>
              Murivest Group Ltd
            </h3>
            <p className="mt-1.5 text-[10px] uppercase tracking-[0.35em] text-[#C9A87C]">
              The Concierge of Capital
            </p>
            <p className="tnr mt-6 max-w-sm text-[13.5px] font-light leading-[1.9] text-white/70">
              An Institutional commercial real estate services firm. We originate and structure mandate-based engagements for institutional capital in East African commercial property markets.
            </p>

            {/* Credentials — gold-rule inset */}
            <div className="mt-8 space-y-3 border-l border-[#C9A87C]/30 pl-5">
              {CREDENTIALS.map((item) => (
                <div key={item.text} className="flex items-center gap-3 text-[11px] tracking-wide text-white/70">
                  <item.icon size={14} strokeWidth={1.5} aria-hidden="true" className="text-[#C9A87C]" />
                  {item.text}
                </div>
              ))}
            </div>

            {/* Social links — square hairline, gold on hover */}
            <div className="mt-8 flex flex-wrap items-center gap-2">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className={`h-9 w-9 flex items-center justify-center border border-white/15 text-white/70 transition-all duration-300 hover:border-[#C9A87C] hover:bg-[#0B3D2E]/60 hover:text-[#C9A87C] ${FOCUS}`}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigation columns */}
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 md:gap-12 lg:col-span-8 lg:gap-16">
            {LINK_COLUMNS.map((column) => (
              <nav key={column.heading} aria-label={column.heading}>
                <h4 className="mb-8 border-b border-white/15 pb-3 text-[10px] font-medium uppercase tracking-[0.3em] text-[#C9A87C]">
                  {column.heading}
                </h4>
                <ul className="space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.to}
                        className="group flex items-center text-[13px] font-light text-white/75 transition-colors duration-300 hover:text-white"
                      >
                        <span aria-hidden="true" className="mr-3 h-px w-2 bg-[#C9A87C] opacity-0 transition-all duration-300 group-hover:mr-4 group-hover:opacity-100" />
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {/* Contact strip — hairline cells; dead "#" links now plain text */}
        <div className="mb-14 grid grid-cols-1 gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {CONTACT_CELLS.map((cell) => (
            <div
              key={cell.label}
              className="bg-[#17251D] p-6 transition-colors duration-500 hover:bg-[#0B3D2E]/60 md:p-8"
            >
              <div className="mb-3 flex items-center gap-2.5">
                <cell.icon size={13} strokeWidth={1.5} aria-hidden="true" className="text-[#C9A87C]" />
                <p className="text-[9px] uppercase tracking-[0.25em] text-[#C9A87C]">{cell.label}</p>
              </div>
              {cell.href ? (
                <a
                  href={cell.href}
                  className="text-[13.5px] font-light text-white/85 transition-colors duration-300 hover:text-[#C9A87C]"
                >
                  {cell.value}
                </a>
              ) : (
                <p className="text-[13.5px] font-light text-white/85">{cell.value}</p>
              )}
            </div>
          ))}
        </div>

        {/* Professional collaborations — letterhead rule motif */}
        <div className="mb-14">
          <div className="mb-8 flex items-center gap-6">
            <span aria-hidden="true" className="hidden h-px flex-1 bg-gradient-to-r from-transparent to-[#C9A87C]/30 sm:block" />
            <h5 className="whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.4em] text-[#C9A87C]">
              Professional Collaborations
            </h5>
            <span aria-hidden="true" className="hidden h-px flex-1 bg-gradient-to-l from-transparent to-[#C9A87C]/30 sm:block" />
          </div>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
            {PARTNERS.map((partner) => (
              <span
                key={partner}
                className="cursor-default text-[11px] uppercase tracking-[0.2em] text-white/55 transition-colors duration-300 hover:text-[#C9A87C]"
              >
                {partner}
              </span>
            ))}
          </div>
          <p className="tnr mt-5 text-center text-[11px] italic text-[#8B7355]">
            Details available upon request for qualified institutional partners
          </p>
        </div>

        {/* Compliance disclaimer — preserved verbatim */}
        <div className="mb-14 border border-white/15 p-6 md:p-8">
          <p className="tnr mx-auto max-w-4xl text-center text-[12px] leading-[1.9] text-white/70">
            <strong className="text-white">Important Notice:</strong> Murivest Group Ltd is an independent real estate advisory firm. We do not act as a licensed investment advisor and do not offer regulated financial products or collective investment schemes. We do not pool capital from multiple investors. All advisory engagements are mandate-based, subject to formal documentation, comprehensive KYC/AML verification, and explicit scope definition. No investment decisions should be made based on information contained in our materials without independent verification, professional legal counsel, and comprehensive due diligence. Past advisory outcomes do not guarantee future results. All investments carry inherent risks, including potential capital loss.
          </p>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 lg:flex-row">

          {/* Locations */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-[10px] uppercase tracking-[0.2em] text-white/70 lg:gap-6">
            <span>Nairobi, Kenya</span>
            <span aria-hidden="true" className="text-[#C9A87C]/40">•</span>
            <span>East Africa</span>
            <span aria-hidden="true" className="text-[#C9A87C]/40">•</span>
            <span>International Clients</span>
          </div>

          <p className="text-[9px] uppercase tracking-[0.2em] text-white/50">
            Murivest Group Ltd © <span suppressHydrationWarning>{year}</span> | All Rights Reserved
          </p>

          {/* Legal links */}
          <nav aria-label="Legal" className="flex flex-wrap items-center justify-center gap-4 text-[9px] uppercase tracking-[0.2em] lg:gap-5">
            <Link href="/legal-compliance" className="text-white/70 transition-colors duration-300 hover:text-[#C9A87C]">
              Compliance
            </Link>
            <span aria-hidden="true" className="h-3 w-px bg-white/20" />
            <Link href="/privacy" className="text-white/70 transition-colors duration-300 hover:text-[#C9A87C]">
              Privacy
            </Link>
            <span aria-hidden="true" className="h-3 w-px bg-white/20" />
            <Link href="/terms" className="text-white/70 transition-colors duration-300 hover:text-[#C9A87C]">
              Terms of Service
            </Link>
          </nav>
        </div>
      </div>

      {/* Scroll to top — square hairline, gold chevron */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className={`group absolute bottom-6 right-5 flex h-11 w-11 items-center justify-center border border-white/20 bg-[#17251D] transition-all duration-300 hover:border-[#C9A87C] hover:bg-[#0B3D2E]/60 md:right-8 ${FOCUS}`}
      >
        <ChevronUp size={16} strokeWidth={1.5} aria-hidden="true" className="text-[#C9A87C] transition-transform duration-300 group-hover:-translate-y-0.5" />
      </button>
    </footer>
  );
};

export default Footer;