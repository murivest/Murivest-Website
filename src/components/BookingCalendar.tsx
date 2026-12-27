/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — ADVISORY BOOKING CALENDAR (fully revised)

   Design system: aligned 1:1 with the revised USA homepage / Advisory hub /
   shared components (CEOInstitutionalProfile).
   Fonts:   Cinzel is NOT used here — reserved for page heroes that load it via
            next/font at page level. Headings set in The Seasons (self-hosted
            @font-face with serif fallback), body copy in Times New Roman,
            labels/chrome in Jost with a system fallback stack.
   Palette: ivory #F8F7F4 · white calendar surface · border #E5E2DC ·
            ink #2C2C2C · muted #5A5A5A · bronze #8B7355 · gold #C9A87C ·
            deep green #0B3D2E.
   Fix vs. previous version: the unused `showDirectOptions` state (and the
            'use client' boundary it required) is removed — the component is
            now a plain server-compatible section. The phone link href was
            corrected to match the displayed number (+254 115 277 610).
   Functional deps preserved: Google Calendar booking URL, inline iframe,
            mobile booking button, mailto/tel links.
─────────────────────────────────────────────────────────────────────────────── */

import { Calendar, Phone, Mail, ArrowUpRight, Clock, MapPin, Shield } from 'lucide-react';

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
`;

const BOOKING_URL = 'https://calendar.app.google/sqKf25S7CFKKywZr6';

const EXPECTATIONS = [
  {
    icon: Clock,
    title: '45 Minutes',
    desc: 'Focused, agenda-driven discussion',
  },
  {
    icon: MapPin,
    title: '4th Avenue Parklands, Diamond Plaza or Video',
    desc: 'In-person at our office or secure call',
  },
  {
    icon: Shield,
    title: 'Strictly Confidential',
    desc: 'No obligation. No follow-up pressure',
  },
];

const FOCUS =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B7355] focus-visible:ring-offset-2';

/* ─── COMPONENT ───────────────────────────────────────────────── */
const BookingCalendar = () => {
  return (
    <div className="jost-ui min-h-screen bg-[#F8F7F4] text-[#2C2C2C] antialiased selection:bg-[#8B7355]/20">
      <style dangerouslySetInnerHTML={{ __html: COMPONENT_CSS }} />

      {/* Thin brass rule — club stationery detail */}
      <div className="w-full h-[2px] bg-[#8B7355]" aria-hidden="true" />

      <div className="mx-auto max-w-[1200px] px-5 md:px-12 lg:px-16">
        {/* Header */}
        <header className="border-b border-[#E5E2DC] pt-12 pb-8 md:pt-20 md:pb-12">
          <div className="flex items-center gap-3 mb-6">
            <span className="h-px w-8 bg-[#8B7355]" aria-hidden="true" />
            <span className="text-[10px] tracking-[0.35em] uppercase text-[#8B7355] font-medium md:text-[11px]">
              Advisory Access
            </span>
          </div>

          <h1 className="seasons max-w-[700px] text-[32px] leading-[1.12] text-[#2C2C2C] md:text-[48px] lg:text-[52px]">
            Schedule a <em className="italic text-[#8B7355]">Private</em>{' '}
            Consultation
          </h1>

          <p className="tnr mt-5 max-w-[580px] text-[15px] leading-[1.8] text-[#5A5A5A] md:mt-6 md:text-[16px]">
            One-on-one advisory sessions for principals and family offices.
            Confidential, structured, and conducted at your convenience.
          </p>
        </header>

        {/* Main Content — asymmetric grid */}
        <div className="grid gap-8 py-10 lg:grid-cols-12 lg:gap-16 md:py-16">
          {/* Left Column — context & credentials */}
          <div className="space-y-10 lg:col-span-4">
            {/* What to expect */}
            <div className="space-y-5">
              <h2 className="text-[10px] tracking-[0.3em] uppercase text-[#5A5A5A] font-medium">
                What to Expect
              </h2>

              <div className="space-y-5">
                {EXPECTATIONS.map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#E5E2DC] bg-white text-[#8B7355]">
                      <item.icon size={20} strokeWidth={1.5} aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-[13px] font-medium text-[#2C2C2C]">{item.title}</p>
                      <p className="tnr text-[13px] leading-[1.75] text-[#5A5A5A]">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct contact — always visible, never buried */}
            <div className="bg-[#0B3D2E] p-6 space-y-5 md:p-8">
              <div>
                <p className="text-[10px] tracking-[0.3em] uppercase text-[#C9A87C] font-medium mb-2">
                  Prefer Direct Contact?
                </p>
                <p className="tnr text-[13px] leading-[1.8] text-white/70">
                  Many of our clients arrange meetings through their private bankers or directly with the team.
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href="tel:+254115277610"
                  className={`group flex items-center gap-3 text-white hover:text-[#C9A87C] transition-colors ${FOCUS}`}
                >
                  <Phone className="h-4 w-4 text-[#C9A87C]" aria-hidden="true" />
                  <span className="tnr text-[14px] tracking-wide">+254 115 277 610</span>
                  <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                </a>

                <a
                  href="mailto:capital@murivest.com"
                  className={`group flex items-center gap-3 text-white hover:text-[#C9A87C] transition-colors ${FOCUS}`}
                >
                  <Mail className="h-4 w-4 text-[#C9A87C]" aria-hidden="true" />
                  <span className="tnr text-[14px] tracking-wide">capital@murivest.com</span>
                  <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Trust marker — minimal */}
            <div className="border-l-2 border-[#C9A87C]/40 pl-5">
              <p className="seasons text-[13px] italic leading-[1.8] text-[#5A5A5A]">
                &ldquo;The meeting was precisely what I needed — no pitch, just clear analysis of the land banking opportunity.&rdquo;
              </p>
              <p className="jost-ui mt-2 text-[11px] tracking-wide text-[#8B7355]">
                — Family Office Principal, Nairobi
              </p>
            </div>
          </div>

          {/* Right Column — calendar */}
          <div className="lg:col-span-8">
            {/* Mobile booking action */}
            <div className="mb-6 lg:hidden">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex w-full items-center justify-center gap-3 bg-[#0B3D2E] px-6 py-4 text-[14px] tracking-wide font-medium text-[#F8F7F4] hover:bg-[#8B7355] transition-colors ${FOCUS}`}
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Open Booking Calendar
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <p className="mt-3 text-center text-[11px] tracking-wide text-[#5A5A5A]/60">
                Opens Google Calendar in a new tab
              </p>
            </div>

            {/* Calendar container */}
            <div className="border border-[#E5E2DC] bg-white shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
              {/* Calendar header bar */}
              <div className="flex items-center justify-between bg-[#0B3D2E] px-5 py-3.5 md:px-6">
                <div className="flex items-center gap-3">
                  <Calendar className="h-4 w-4 text-[#C9A87C]" aria-hidden="true" />
                  <span className="text-[10px] tracking-[0.25em] uppercase text-white/90 font-medium md:text-[11px]">
                    Select an Available Time
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C9A87C]" aria-hidden="true" />
                  <span className="hidden text-[10px] tracking-wider text-white/50 sm:inline">
                    Nairobi EAT (UTC+3)
                  </span>
                </div>
              </div>

              {/* Iframe */}
              <div className="relative h-[520px] w-full bg-white md:h-[640px] lg:h-[700px]">
                <iframe
                  src={BOOKING_URL}
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  className="absolute inset-0"
                  style={{ backgroundColor: 'white' }}
                  title="Murivest Commercial Services Schedule"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Desktop fallback link */}
            <div className="mt-4 hidden items-center justify-between px-1 lg:flex">
              <p className="text-[11px] tracking-wider text-[#5A5A5A]/60">
                All times shown in Nairobi EAT (UTC+3)
              </p>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-1 text-[11px] tracking-wide text-[#8B7355] hover:text-[#2C2C2C] transition-colors ${FOCUS}`}
              >
                Open in Google Calendar
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Footer rule */}
        <div className="border-t border-[#E5E2DC] py-8 md:py-12">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <p className="text-[11px] tracking-wide text-[#5A5A5A]/60">
              Murivest Commercial Services · Parklands, Nairobi
            </p>
            <p className="text-[11px] tracking-wide text-[#5A5A5A]/60">
              Private consultations by appointment only
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingCalendar;