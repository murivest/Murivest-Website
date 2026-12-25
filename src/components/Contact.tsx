'use client';

/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — GLOBAL / COUNTRY CONTACT FORM

   One shared inquiry component for every /contact page (global + country desks).
   - Country of Residence selector (all countries) + Country / Market of Interest.
   - The form auto-selects the country from the current site hostname / route
     (e.g. /usa -> United States, murivest.co.ke/contact -> Kenya,
     /singapore -> Singapore, murivest.ae -> UAE, murivest.co.uk -> UK) and
     still lets the visitor change the selection.
   - Every submission posts to the same /api/contact endpoint and the same
     contact_inquiries table / submit_inquiry RPC.
─────────────────────────────────────────────────────────────────────────────── */

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import {
  COUNTRIES,
  DESK_COUNTRIES,
  detectDefaultCountry,
  getCountryName,
  isDeskCountryCode,
  normalizeCountryCode,
} from '@/lib/countries';

interface ContactProps {
  /** Site/route country code (KE, US, GB, AE, SG, NG). Falls back to detection. */
  defaultCountry?: string;
}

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
@keyframes mrFadeUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
.mr-fade-up { animation: mrFadeUp .7s cubic-bezier(.25,.1,.25,1) both; }
@keyframes mrPopIn { from { opacity: 0; transform: scale(.95); } to { opacity: 1; transform: scale(1); } }
.mr-pop-in { animation: mrPopIn .5s cubic-bezier(.25,.1,.25,1) both; }
@media (prefers-reduced-motion: reduce) {
  .mr-fade-up, .mr-pop-in { animation: none; }
}`;

const INQUIRY_TYPES = [
  'General inquiry',
  'Investment / acquisition',
  'Selling / disposal',
  'Leasing / property management',
  'Research request',
  'Media / press',
  'Careers',
  'Other',
] as const;

const INVESTMENT_RANGES = [
  'Under $50,000',
  '$50,000 – $150,000',
  '$150,000 – $500,000',
  '$500,000 – $1,000,000',
  'Over $1,000,000',
  'Not applicable — general inquiry',
] as const;

const PROPERTY_TYPES = [
  'Residential',
  'Commercial',
  'Land / Development',
  'Mixed-Use',
  'Not sure — seeking guidance',
  'Not applicable — general inquiry',
] as const;

const inputClass =
  'w-full px-4 py-3 bg-transparent border-b border-[#E5E2DC] text-[#2C2C2C] focus:border-[#8B7355] focus:outline-none transition-colors duration-300';

const labelClass = 'block text-[11px] tracking-[0.2em] uppercase text-[#5A5A5A] mb-2';

const FOCUS =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B7355] focus-visible:ring-offset-2';

const Contact = ({ defaultCountry }: ContactProps) => {
  const pathname = usePathname();
  const userChangedCountry = useRef(false);
  const initialCountry = normalizeCountryCode(defaultCountry, 'KE');

  const [submitted, setSubmitted] = useState(false);
  const [reference, setReference] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    subject: 'General inquiry',
    country: initialCountry, // market / desk of interest
    country_of_residence: initialCountry,
    name: '',
    email: '',
    phone: '',
    company: '',
    investment_range: '',
    property_type: '',
    message: '',
    marketing_consent: false,
    website: '', // honeypot — invisible to humans, bots fill it
  });

  // Auto-select the country from the page/site unless the visitor has already
  // chosen one manually. Explicit page props win; otherwise hostname/path is
  // used (covers murivest.co.ke/contact, /usa, /singapore, murivest.ae, etc.).
  useEffect(() => {
    if (userChangedCountry.current) return;
    const detected = defaultCountry && isDeskCountryCode(defaultCountry)
      ? normalizeCountryCode(defaultCountry, 'KE')
      : detectDefaultCountry({
          host: typeof window !== 'undefined' ? window.location.hostname : '',
          pathname,
          fallback: 'KE',
        });
    setFormData((prev) =>
      prev.country === detected && prev.country_of_residence === detected
        ? prev
        : { ...prev, country: detected, country_of_residence: detected }
    );
  }, [defaultCountry, pathname]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          // page_url / referrer are derived server-side from the Referer
          // header for integrity; we still pass the current page for the
          // client-side fallback path.
          page_url: typeof window !== 'undefined' ? window.location.href : '',
        }),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.error || 'Failed to submit form');
      }

      setReference(result.reference || '');
      setSubmitted(true);
    } catch (err) {
      setError('Failed to send your inquiry. Please try again or contact us directly.');
      console.error('Contact form error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    if (name === 'country' || name === 'country_of_residence') {
      userChangedCountry.current = true;
    }
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  return (
    <section className="jost-ui relative overflow-hidden bg-[#F8F7F4] text-[#2C2C2C] antialiased selection:bg-[#8B7355]/20">
      <style dangerouslySetInnerHTML={{ __html: COMPONENT_CSS }} />

      <div className="absolute left-0 top-0 h-px w-full bg-[#E5E2DC]" aria-hidden="true" />

      <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-12 md:py-32 lg:px-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-20">
          {/* Left: Info */}
          <div className="mr-fade-up lg:col-span-5">
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-8 bg-[#8B7355]" aria-hidden="true" />
              <p className="text-[11px] tracking-[0.4em] uppercase text-[#8B7355] font-medium">
                Get in Touch
              </p>
            </div>

            <h2 className="seasons mb-8 text-3xl leading-[1.15] text-[#2C2C2C] md:text-4xl lg:text-5xl">
              Begin Your
              <br />
              <em className="italic text-[#8B7355]">Consultation</em>
            </h2>

            <div className="mb-8 h-px w-16 bg-[#E5E2DC]" aria-hidden="true" />

            <p className="tnr mb-12 text-[14px] leading-[1.85] text-[#5A5A5A]">
              We welcome general inquiries, investment inquiries and institutional mandates from
              clients in every market. All communications are handled with the strictest
              confidentiality.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <MapPin className="mt-0.5 h-5 w-5 text-[#8B7355]" strokeWidth={1} aria-hidden="true" />
                <div>
                  <p className="mb-2 text-[12px] tracking-[0.15em] uppercase text-[#5A5A5A]">Nairobi Office</p>
                  <p className="tnr text-[14px] leading-[1.8] text-[#2C2C2C]">
                    14th Floor, The Lofts<br />Riverside Drive, Parklands<br />Nairobi, Kenya
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="mt-0.5 h-5 w-5 text-[#8B7355]" strokeWidth={1} aria-hidden="true" />
                <div>
                  <p className="mb-2 text-[12px] tracking-[0.15em] uppercase text-[#5A5A5A]">London Office</p>
                  <p className="tnr text-[14px] leading-[1.8] text-[#2C2C2C]">
                    12 Berkeley Square<br />Mayfair, London W1J 6BS<br />United Kingdom
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="mt-0.5 h-5 w-5 text-[#8B7355]" strokeWidth={1} aria-hidden="true" />
                <div>
                  <p className="mb-2 text-[12px] tracking-[0.15em] uppercase text-[#5A5A5A]">Telephone</p>
                  <p className="tnr text-[14px] leading-[1.8] text-[#2C2C2C]">
                    +254 115 277 610 (Nairobi)<br />+44 7864 855742 (London)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="mt-0.5 h-5 w-5 text-[#8B7355]" strokeWidth={1} aria-hidden="true" />
                <div>
                  <p className="mb-2 text-[12px] tracking-[0.15em] uppercase text-[#5A5A5A]">Email</p>
                  <p className="tnr text-[14px] text-[#2C2C2C]">capital@murivest.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="mt-0.5 h-5 w-5 text-[#8B7355]" strokeWidth={1} aria-hidden="true" />
                <div>
                  <p className="mb-2 text-[12px] tracking-[0.15em] uppercase text-[#5A5A5A]">Office Hours</p>
                  <p className="tnr text-[14px] leading-[1.8] text-[#2C2C2C]">
                    Monday – Friday: 08:00 – 18:00 EAT<br />Saturday: By appointment only
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="mr-fade-up lg:col-span-7" style={{ animationDelay: '.12s' }}>
            <div className="border border-[#E5E2DC] bg-white p-6 md:p-10">
              {submitted ? (
                <div className="mr-pop-in py-16 text-center" role="status">
                  <CheckCircle className="mx-auto mb-6 h-16 w-16 text-[#8B7355]" strokeWidth={1} aria-hidden="true" />
                  <h3 className="seasons mb-4 text-2xl text-[#2C2C2C]">Thank You</h3>
                  <p className="tnr mb-4 text-[14px] leading-[1.85] text-[#5A5A5A]">
                    Your inquiry has been received by our {getCountryName(formData.country)} desk.
                    A senior advisor will contact you within 48 hours.
                  </p>
                  {reference && (
                    <p className="text-[13px] tracking-[0.15em] uppercase text-[#8B7355]">
                      Reference: {reference}
                    </p>
                  )}
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Inquiry type — defaults to General inquiry so every country
                      site can receive ordinary non-investment questions too. */}
                  <div>
                    <label htmlFor="subject" className={labelClass}>
                      Inquiry Type *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      {INQUIRY_TYPES.map((type) => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2">
                    {/* Country of residence — visitor's own location. */}
                    <div>
                      <label htmlFor="country_of_residence" className={labelClass}>
                        Country of Residence *
                      </label>
                      <select
                        id="country_of_residence"
                        name="country_of_residence"
                        required
                        value={formData.country_of_residence}
                        onChange={handleChange}
                        className={inputClass}
                      >
                        {COUNTRIES.map((c) => (
                          <option key={c.code} value={c.code}>{c.name}</option>
                        ))}
                      </select>
                    </div>

                    {/* Market / desk the visitor wants to speak with. It defaults
                        to the current country site but remains changeable. */}
                    <div>
                      <label htmlFor="country" className={labelClass}>
                        Country / Market of Interest *
                      </label>
                      <select
                        id="country"
                        name="country"
                        required
                        value={formData.country}
                        onChange={handleChange}
                        className={inputClass}
                      >
                        {DESK_COUNTRIES.map((c) => (
                          <option key={c.code} value={c.code}>{c.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <label htmlFor="name" className={labelClass}>Full Name *</label>
                      <input
                        id="name" type="text" name="name" required
                        value={formData.name} onChange={handleChange}
                        className={inputClass} placeholder="Your name" maxLength={120}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className={labelClass}>Email Address *</label>
                      <input
                        id="email" type="email" name="email" required
                        value={formData.email} onChange={handleChange}
                        className={inputClass} placeholder="your@email.com" maxLength={254}
                      />
                    </div>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <label htmlFor="phone" className={labelClass}>Phone Number</label>
                      <input
                        id="phone" type="tel" name="phone"
                        value={formData.phone} onChange={handleChange}
                        className={inputClass} placeholder="+254 7XX XXX XXX" maxLength={40}
                      />
                    </div>
                    <div>
                      <label htmlFor="company" className={labelClass}>Company / Organization</label>
                      <input
                        id="company" type="text" name="company"
                        value={formData.company} onChange={handleChange}
                        className={inputClass} placeholder="Company name" maxLength={160}
                      />
                    </div>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <label htmlFor="investment_range" className={labelClass}>Investment Range</label>
                      <select
                        id="investment_range" name="investment_range"
                        value={formData.investment_range} onChange={handleChange}
                        className={inputClass}
                      >
                        <option value="">Select a range (optional)</option>
                        {INVESTMENT_RANGES.map((r) => (
                          <option key={r} value={r}>{r}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="property_type" className={labelClass}>Property Type</label>
                      <select
                        id="property_type" name="property_type"
                        value={formData.property_type} onChange={handleChange}
                        className={inputClass}
                      >
                        <option value="">Select a type (optional)</option>
                        {PROPERTY_TYPES.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className={labelClass}>Message</label>
                    <textarea
                      id="message" name="message" rows={4}
                      value={formData.message} onChange={handleChange}
                      className={`${inputClass} resize-none`} maxLength={5000}
                      placeholder="Please describe your inquiry..."
                    />
                  </div>

                  {/* Marketing consent — deliberately separate from the enquiry.
                      Submitting an enquiry must NOT imply marketing opt-in (UK GDPR / PECR). */}
                  <div className="flex items-start gap-3">
                    <input
                      id="marketing_consent"
                      type="checkbox"
                      name="marketing_consent"
                      checked={formData.marketing_consent}
                      onChange={handleChange}
                      className="mt-1 accent-[#8B7355]"
                    />
                    <label htmlFor="marketing_consent" className="text-[12px] leading-relaxed text-[#5A5A5A]">
                      I would also like to receive Murivest research updates and market news by email.
                      You can unsubscribe at any time.
                    </label>
                  </div>

                  {/* Honeypot: hidden from humans, bots fill it and get silently accepted */}
                  <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px' }}>
                    <label htmlFor="website">Website</label>
                    <input
                      id="website" type="text" name="website" tabIndex={-1}
                      autoComplete="off" value={formData.website} onChange={handleChange}
                    />
                  </div>

                  <div className="pt-4">
                    {error && (
                      <div className="mb-4 border border-red-200 bg-red-50 p-3 text-sm text-red-700" role="alert">
                        {error}
                      </div>
                    )}
                    <button
                      type="submit"
                      disabled={isLoading}
                      className={`inline-flex w-full items-center justify-center gap-3 bg-[#0B3D2E] px-10 py-4 text-[12px] tracking-[0.2em] uppercase font-medium text-[#F8F7F4] transition-colors duration-500 hover:bg-[#8B7355] disabled:cursor-not-allowed disabled:opacity-50 md:w-auto ${FOCUS}`}
                    >
                      <span>{isLoading ? 'Sending...' : 'Send Inquiry'}</span>
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <p className="tnr text-[11px] italic text-[#5A5A5A]">
                    * Required fields. All information is held in strict confidence.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 h-px w-full bg-[#E5E2DC]" aria-hidden="true" />
    </section>
  );
};

export default Contact;
