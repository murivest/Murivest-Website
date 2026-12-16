'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle,
  Mic,
  Send,
  Upload,
  AlertCircle,
  Wallet,
  ExternalLink,
} from 'lucide-react';

/* The Murivest Interview Accelerator is the only screening step. */
const INTERVIEW_ACCELERATOR_URL =
  'https://operations.murivest.com/interview-accelerator';

export default function CareersPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [fileName, setFileName] = useState('');
  const [interviewDone, setInterviewDone] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    currentRole: '',
    experience: '',
    tech: '',
    linkedin: '',
    message: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError('');

    const form = e.currentTarget;
    const formDataFull = new FormData(form);

    const file = formDataFull.get('cv') as File;
    if (file && file.size > 5 * 1024 * 1024) {
      setError('File size must be less than 5 MB.');
      setLoading(false);
      return;
    }

    // Append the interview completion flag
    formDataFull.append('interviewCompleted', String(interviewDone));

    try {
      const res = await fetch('/api/careers/apply', {
        method: 'POST',
        body: formDataFull,
      });

      const data = await res.json();

      if (res.ok) {
        setSuccess(true);
        setFormData({
          name: '',
          email: '',
          phone: '',
          location: '',
          currentRole: '',
          experience: '',
          tech: '',
          linkedin: '',
          message: '',
        });
        setFileName('');
      } else {
        setError(data.error || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      console.error(err);
      setError('Network error – please check your connection.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="relative bg-[#F8F7F4] text-[#2C2C2C] overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-[#E5E2DC]" />

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-20 md:py-32">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          {/* ──────────────────────────────────────────────────────
              LEFT: ROLE DETAILS
          ────────────────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-[1px] bg-[#8B7355]" />
              <p className="text-[11px] tracking-[0.4em] uppercase text-[#8B7355] font-medium">
                Murivest Careers
              </p>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif leading-[1.1] mb-8 text-[#2C2C2C]">
              Build A Career In
              <br />
              <span className="italic text-[#8B7355] font-light">
                Institutional Real Estate
              </span>
            </h2>

            <div className="w-16 h-[1px] bg-[#E5E2DC] mb-8" />

            <div className="mb-10">
              <p className="text-[11px] tracking-[0.25em] uppercase text-[#8B7355] mb-4">
                About Murivest
              </p>
              <p className="text-[15px] leading-[1.8] text-[#5A5A5A] font-light">
                Murivest Group Ltd is an international commercial real estate
                services and investment firm. We work across East Africa, the
                United Kingdom, the UAE and other markets. We connect investors
                to Grade A income-producing commercial property. All work is
                mandate-only, non-pooled and KYC/AML verified.
              </p>
            </div>

            <div className="mb-10">
              <p className="text-[11px] tracking-[0.25em] uppercase text-[#8B7355] mb-2">
                Position
              </p>
              <p className="text-[22px] text-[#2C2C2C] font-serif leading-tight">
                Associate Capital Analyst
              </p>
              <p className="text-[13px] text-[#5A5A5A] font-light mt-2 italic">
                Murivest Group Ltd · Remote (Kenya) · Part-time, commission-based
              </p>
            </div>

            <div className="mb-10 pb-10 border-b border-[#E5E2DC]">
              <p className="text-[11px] tracking-[0.25em] uppercase text-[#8B7355] mb-4">
                Pay
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Wallet className="w-4 h-4 text-[#8B7355] shrink-0 mt-1" strokeWidth={1.5} />
                  <div>
                    <p className="text-[15px] text-[#2C2C2C] font-light">
                      Commission only
                    </p>
                    <p className="text-[13px] text-[#5A5A5A] font-light mt-1">
                      No retainer at this level. You earn when a deal closes.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Wallet className="w-4 h-4 text-[#8B7355] shrink-0 mt-1" strokeWidth={1.5} />
                  <div>
                    <p className="text-[15px] text-[#2C2C2C] font-light">
                      Commission on successful transactions
                    </p>
                    <p className="text-[13px] text-[#5A5A5A] font-light mt-1">
                      Structured per the Murivest career ladder. Full commission schedule provided in your onboarding pack.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-10 pb-10 border-b border-[#E5E2DC]">
              <p className="text-[11px] tracking-[0.25em] uppercase text-[#8B7355] mb-4">
                What you will do
              </p>
              <ul className="space-y-3">
                {[
                  'Publish commercial property listings on our website and internal system.',
                  'Answer Jiji, WhatsApp, phone and email enquiries the same day.',
                  'Follow up on every lead until it closes or is marked cold.',
                  'Record every call, enquiry, viewing and client detail in our system.',
                  'Publish articles and social posts every working day.',
                  'Check that prices, sizes and availability are correct before publishing.',
                ].map((outcome, idx) => (
                  <li
                    key={idx}
                    className="text-[14px] text-[#5A5A5A] font-light flex items-start gap-2 leading-relaxed"
                  >
                    <span className="text-[#8B7355] shrink-0">•</span>
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[11px] tracking-[0.25em] uppercase text-[#8B7355] mb-4">
                What we expect
              </p>
              <ul className="space-y-3">
                {[
                  'You reply fast. Same-day response is the rule.',
                  'You log everything. If it is not in the system, it did not happen.',
                  'You never invent prices or availability.',
                  'You work without being chased.',
                  'You check facts before you act.',
                  'You put the firm’s interest first because your growth depends on it.',
                ].map((item, idx) => (
                  <li
                    key={idx}
                    className="text-[14px] text-[#5A5A5A] font-light flex items-start gap-2 leading-relaxed"
                  >
                    <span className="text-[#8B7355] shrink-0">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* ──────────────────────────────────────────────────────
              RIGHT: INTERVIEW FIRST → APPLICATION SECOND
          ────────────────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            {/* ═══════════════════════════════════════════════════
                STEP 1 — INTERVIEW (PRIMARY ACTION)
            ═══════════════════════════════════════════════════ */}
            <div className="border-2 border-[#2C2C2C] bg-[#2C2C2C] text-[#F8F7F4] p-8 md:p-10">
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-flex items-center justify-center w-8 h-8 border border-[#C9A87C] text-[#C9A87C] text-[12px] font-medium">
                  1
                </span>
                <p className="text-[11px] tracking-[0.25em] uppercase text-[#C9A87C]">
                  Start Here
                </p>
              </div>

              <h3 className="text-2xl md:text-3xl font-serif leading-tight mb-4">
                Complete Your
                <br />
                <span className="italic text-[#C9A87C] font-light">
                  Interview Accelerator
                </span>
              </h3>

              <p className="text-[14px] leading-[1.8] text-[#F8F7F4]/75 font-light mb-6">
                The Murivest Interview Accelerator is the{' '}
                <span className="text-[#F8F7F4] font-normal">
                  only screening step
                </span>
                . No CV screen. No panel interview. No aptitude test. The
                accelerator evaluates every candidate on the same standard.
              </p>

              <a
                href={INTERVIEW_ACCELERATOR_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#F8F7F4] text-[#2C2C2C] text-[12px] tracking-[0.2em] uppercase font-medium hover:bg-[#C9A87C] transition-colors duration-500"
              >
                <Mic className="w-4 h-4" />
                <span>Start Your Interview</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <p className="text-[12px] leading-relaxed text-[#F8F7F4]/60 font-light mt-4">
                The interview opens in a new tab. Complete it, then return here
                to submit your application details below.
              </p>
            </div>

            {/* ═══════════════════════════════════════════════════
                STEP 2 — APPLICATION DETAILS
            ═══════════════════════════════════════════════════ */}
            <div className="border border-[#E5E2DC] bg-white p-6 md:p-10">
              {success ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <CheckCircle
                    className="w-16 h-16 text-[#8B7355] mx-auto mb-6"
                    strokeWidth={1}
                  />
                  <h3 className="text-2xl font-serif mb-4 text-[#2C2C2C]">
                    Application Received
                  </h3>
                  <p className="text-[15px] leading-[1.8] text-[#5A5A5A] font-light mb-6">
                    Thank you for your interest in joining Murivest. Your
                    application has been received.
                  </p>

                  {!interviewDone && (
                    <div className="mt-8 p-6 bg-[#FAF8F4] border border-[#8B7355]/50 text-left">
                      <p className="text-[11px] tracking-[0.25em] uppercase text-[#8B7355] mb-2">
                        One More Step
                      </p>
                      <h4 className="text-lg font-serif text-[#2C2C2C] mb-3">
                        Complete Your Interview
                      </h4>
                      <p className="text-[14px] leading-[1.8] text-[#5A5A5A] font-light mb-5">
                        We noticed you marked the interview as not yet
                        completed. Applications without a completed interview
                        are not considered.
                      </p>
                      <a
                        href={INTERVIEW_ACCELERATOR_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-3 px-8 py-3 bg-[#2C2C2C] text-[#F8F7F4] text-[12px] tracking-[0.2em] uppercase font-medium hover:bg-[#8B7355] transition-colors duration-500"
                      >
                        <Mic className="w-4 h-4" />
                        <span>Start Your Interview</span>
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    </div>
                  )}

                  {interviewDone && (
                    <p className="text-[14px] leading-[1.8] text-[#5A5A5A] font-light italic">
                      We will review your interview and application together.
                      You will hear from us if there is a fit.
                    </p>
                  )}
                </motion.div>
              ) : (
                <>
                  <div className="flex items-center gap-3 mb-6">
                    <span className="inline-flex items-center justify-center w-8 h-8 border border-[#8B7355] text-[#8B7355] text-[12px] font-medium">
                      2
                    </span>
                    <div>
                      <p className="text-[11px] tracking-[0.25em] uppercase text-[#8B7355]">
                        Then
                      </p>
                      <h3 className="text-[20px] font-serif text-[#2C2C2C]">
                        Application Details
                      </h3>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-[11px] tracking-[0.2em] uppercase text-[#5A5A5A] mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-transparent border-b border-[#E5E2DC] text-[#2C2C2C] font-light focus:border-[#8B7355] focus:outline-none transition-colors duration-300"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] tracking-[0.2em] uppercase text-[#5A5A5A] mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-transparent border-b border-[#E5E2DC] text-[#2C2C2C] font-light focus:border-[#8B7355] focus:outline-none transition-colors duration-300"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-[11px] tracking-[0.2em] uppercase text-[#5A5A5A] mb-2">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-transparent border-b border-[#E5E2DC] text-[#2C2C2C] font-light focus:border-[#8B7355] focus:outline-none transition-colors duration-300"
                          placeholder="+254 XXX XXX XXX"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] tracking-[0.2em] uppercase text-[#5A5A5A] mb-2">
                          Current Location *
                        </label>
                        <input
                          type="text"
                          name="location"
                          required
                          value={formData.location}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-transparent border-b border-[#E5E2DC] text-[#2C2C2C] font-light focus:border-[#8B7355] focus:outline-none transition-colors duration-300"
                          placeholder="City, Country"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-[11px] tracking-[0.2em] uppercase text-[#5A5A5A] mb-2">
                          Current Role
                        </label>
                        <input
                          type="text"
                          name="currentRole"
                          value={formData.currentRole}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-transparent border-b border-[#E5E2DC] text-[#2C2C2C] font-light focus:border-[#8B7355] focus:outline-none transition-colors duration-300"
                          placeholder="e.g., Sales Manager"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] tracking-[0.2em] uppercase text-[#5A5A5A] mb-2">
                          Years of Sales Experience *
                        </label>
                        <select
                          name="experience"
                          required
                          value={formData.experience}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-transparent border-b border-[#E5E2DC] text-[#2C2C2C] font-light focus:border-[#8B7355] focus:outline-none transition-colors duration-300"
                        >
                          <option value="">Select</option>
                          <option value="0-1 Years">0–1 Years</option>
                          <option value="1-3 Years">1–3 Years</option>
                          <option value="3-5 Years">3–5 Years</option>
                          <option value="5-10 Years">5–10 Years</option>
                          <option value="10+ Years">10+ Years</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] tracking-[0.2em] uppercase text-[#5A5A5A] mb-2">
                        LinkedIn Profile (Optional)
                      </label>
                      <input
                        type="url"
                        name="linkedin"
                        value={formData.linkedin}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-transparent border-b border-[#E5E2DC] text-[#2C2C2C] font-light focus:border-[#8B7355] focus:outline-none transition-colors duration-300"
                        placeholder="https://linkedin.com/in/..."
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] tracking-[0.2em] uppercase text-[#5A5A5A] mb-2">
                        Do you have a laptop and reliable internet? *
                      </label>
                      <select
                        name="tech"
                        required
                        value={formData.tech}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-transparent border-b border-[#E5E2DC] text-[#2C2C2C] font-light focus:border-[#8B7355] focus:outline-none transition-colors duration-300"
                      >
                        <option value="">Select</option>
                        <option value="Yes - both">Yes — both</option>
                        <option value="Laptop only">Laptop only (will arrange internet)</option>
                        <option value="No">No</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] tracking-[0.2em] uppercase text-[#5A5A5A] mb-2">
                        Why Do You Want To Join Murivest? *
                      </label>
                      <textarea
                        name="message"
                        required
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-transparent border-b border-[#E5E2DC] text-[#2C2C2C] font-light focus:border-[#8B7355] focus:outline-none transition-colors duration-300 resize-none"
                        placeholder="Tell us about your motivation..."
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] tracking-[0.2em] uppercase text-[#5A5A5A] mb-2">
                        Upload CV / Resume *
                      </label>
                      <div className="relative">
                        <input
                          type="file"
                          name="cv"
                          required
                          accept=".pdf,.doc,.docx"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) setFileName(file.name);
                          }}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                        />
                        <div className="border border-dashed border-[#CFC3B4] bg-[#FAF8F4] p-6 flex flex-col items-center justify-center text-center transition-all duration-300 hover:border-[#8B7355]">
                          <Upload
                            className="w-8 h-8 text-[#8B7355] mb-3"
                            strokeWidth={1}
                          />
                          <p className="text-sm text-[#5B5752] mb-1">
                            {fileName ? fileName : 'Click or drag to upload CV'}
                          </p>
                          <p className="text-[11px] text-[#9B8F7E]">
                            PDF, DOC, DOCX • Max 5MB
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Interview completion checkbox */}
                    <label className="flex items-start gap-3 cursor-pointer p-4 bg-[#FAF8F4] border border-[#8B7355]/30 hover:border-[#8B7355]/60 transition-colors">
                      <input
                        type="checkbox"
                        checked={interviewDone}
                        onChange={(e) => setInterviewDone(e.target.checked)}
                        className="mt-1 w-4 h-4 accent-[#8B7355] shrink-0"
                      />
                      <span className="text-[13px] leading-relaxed text-[#5A5A5A] font-light">
                        <span className="text-[#2C2C2C] font-normal">
                          I have completed the Murivest Interview Accelerator.
                        </span>{' '}
                        I understand that applications without a completed
                        interview are not considered.
                      </span>
                    </label>

                    {error && (
                      <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-2">
                        <AlertCircle className="w-4 h-4" />
                        <span>{error}</span>
                      </div>
                    )}

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full md:w-auto inline-flex items-center justify-center gap-3 px-10 py-4 bg-[#2C2C2C] text-[#F8F7F4] text-[12px] tracking-[0.2em] uppercase font-medium hover:bg-[#8B7355] transition-colors duration-500 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <span>
                          {loading ? 'Submitting...' : 'Submit Application'}
                        </span>
                        <Send className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-[11px] text-[#5A5A5A] italic">
                      * Required fields. All information is held in strict
                      confidence.
                    </p>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-px bg-[#E5E2DC]" />
    </section>
  );
}