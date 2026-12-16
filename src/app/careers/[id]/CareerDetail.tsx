'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Clock,
  MapPin,
  Mic,
  Send,
  TrendingUp,
  Upload,
} from 'lucide-react';

import SanityPortableText from '@/components/SanityPortableText';
import type { Career } from '@/lib/career';

interface CareerDetailProps {
  career: Career;
}

const EMPTY_FORM = {
  name: '',
  email: '',
  phone: '',
  location: '',
  currentRole: '',
  experience: '',
  linkedin: '',
  message: '',
};

/* The Murivest Interview Accelerator is the only screening step. Every
   applicant must complete it immediately after submitting an application. */
const INTERVIEW_ACCELERATOR_URL =
  'https://operations.murivest.com/interview-accelerator';

export default function CareerDetail({ career }: CareerDetailProps) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [submittedPosition, setSubmittedPosition] = useState('');
  const [error, setError] = useState('');
  const [fileName, setFileName] = useState('');
  const [formData, setFormData] = useState(EMPTY_FORM);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  /* ── Submission logic is unchanged: POST to /api/careers/apply ── */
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

    // Position is now fixed to this detail page's role.
    formDataFull.set('position', career.title);

    try {
      const res = await fetch('/api/careers/apply', {
        method: 'POST',
        body: formDataFull,
      });

      const data = (await res.json()) as { error?: string };

      if (res.ok) {
        setSuccess(true);
        setSubmittedPosition(career.title);
        setFormData(EMPTY_FORM);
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

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-16 md:py-24">
        {/* Back link */}
        <Link
          href="/careers"
          className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[#8B7355] hover:text-[#2C2C2C] transition-colors mb-12"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to all opportunities
        </Link>

        {/* Header */}
        <div className="mb-12 pb-12 border-b border-[#E5E2DC]">
          <p className="text-[11px] tracking-[0.4em] uppercase text-[#8B7355] font-medium mb-4">
            Murivest Careers
          </p>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif leading-[1.1] mb-6 text-[#2C2C2C]">
            {career.title}
          </h1>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {career.employmentType && (
              <span className="flex items-center gap-2 text-[12px] tracking-[0.15em] uppercase text-[#5A5A5A]">
                <Clock className="w-4 h-4 text-[#8B7355]" strokeWidth={1.2} />
                {career.employmentType}
              </span>
            )}
            {career.location && (
              <span className="flex items-center gap-2 text-[12px] tracking-[0.15em] uppercase text-[#5A5A5A]">
                <MapPin className="w-4 h-4 text-[#8B7355]" strokeWidth={1.2} />
                {career.location}
              </span>
            )}
          </div>
        </div>

        {/* Two-column layout */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* ── LEFT: JOB DETAILS ── */}
          <div className="lg:col-span-7 space-y-10">
            {career.summary && (
              <p className="text-[16px] leading-[1.8] text-[#2C2C2C] font-light">
                {career.summary}
              </p>
            )}

            {career.compensation && (
              <div className="p-6 border border-[#E5E2DC] bg-white">
                <p className="text-[11px] tracking-[0.15em] uppercase text-[#5A5A5A] mb-2">
                  Compensation
                </p>
                <p className="text-[18px] text-[#2C2C2C] font-light">
                  {career.compensation}
                </p>
                {career.compensationNotes && (
                  <p className="text-[13px] text-[#777] font-light mt-2 leading-relaxed">
                    {career.compensationNotes}
                  </p>
                )}
              </div>
            )}

            {career.responsibilities &&
              career.responsibilities.length > 0 && (
                <div>
                  <p className="text-[11px] tracking-[0.15em] uppercase text-[#5A5A5A] mb-4">
                    Core Responsibilities
                  </p>
                  <ul className="space-y-3">
                    {career.responsibilities.map((item, idx) => (
                      <li
                        key={idx}
                        className="text-[15px] text-[#5A5A5A] font-light flex items-start gap-3"
                      >
                        <span className="text-[#8B7355] mt-[3px]">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

            {career.earningOpportunities && (
              <div>
                <p className="text-[11px] tracking-[0.15em] uppercase text-[#5A5A5A] mb-4">
                  Earning Opportunities
                </p>
                <div className="p-6 bg-[#FAF8F4] border border-[#E5E2DC]">
                  <div className="flex gap-3">
                    <TrendingUp
                      className="w-5 h-5 text-[#8B7355] shrink-0 mt-1"
                      strokeWidth={1.2}
                    />
                    <p className="text-[15px] leading-[1.8] text-[#5A5A5A] font-light">
                      {career.earningOpportunities}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <SanityPortableText value={career.aboutTheRole} />

            {career.requirements && career.requirements.length > 0 && (
              <div>
                <p className="text-[11px] tracking-[0.15em] uppercase text-[#5A5A5A] mb-4">
                  What We Are Looking For
                </p>
                <ul className="space-y-3">
                  {career.requirements.map((item, idx) => (
                    <li
                      key={idx}
                      className="text-[15px] text-[#5A5A5A] font-light flex items-start gap-3"
                    >
                      <span className="text-[#8B7355] mt-[3px]">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* ── RIGHT: APPLICATION FORM ── */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24 border border-[#E5E2DC] bg-white p-6 md:p-8">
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
                    Application Submitted
                  </h3>
                  <p className="text-[14px] leading-[1.8] text-[#5A5A5A] font-light">
                    Thank you for your interest in joining Murivest. Your
                    application for the{' '}
                    <span className="italic text-[#8B7355]">
                      {submittedPosition}
                    </span>{' '}
                    opportunity has been received.
                  </p>

                  {/* ── REQUIRED STEP: Interview Accelerator ── */}
                  <div className="mt-8 p-6 bg-[#FAF8F4] border border-[#8B7355]/50 text-left">
                    <p className="text-[11px] tracking-[0.25em] uppercase text-[#8B7355] mb-2">
                      Required Final Step
                    </p>
                    <h4 className="text-xl font-serif text-[#2C2C2C] mb-3">
                      Complete Your Interview
                    </h4>
                    <p className="text-[14px] leading-[1.8] text-[#5A5A5A] font-light mb-6">
                      Your application is not complete until you finish the{' '}
                      <span className="text-[#2C2C2C] font-normal">
                        Murivest Interview Accelerator
                      </span>
                      . The interview is our only screening method — it is how
                      we assess every candidate for this role. Please start it
                      now.
                    </p>
                    <a
                      href={INTERVIEW_ACCELERATOR_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-3 px-10 py-4 bg-[#0B3D2E] text-[#F8F7F4] text-[12px] tracking-[0.2em] uppercase font-medium hover:bg-[#8B7355] transition-colors duration-500"
                    >
                      <Mic className="w-4 h-4" />
                      <span>Start Your Interview</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="mb-6">
                    <p className="text-[11px] tracking-[0.25em] uppercase text-[#8B7355] mb-3">
                      Join Murivest
                    </p>
                    <h3 className="text-2xl font-serif text-[#2C2C2C] mb-2">
                      Apply For This Role
                    </h3>
                    <p className="text-[13px] text-[#6A6A6A] font-light">
                      Applying for:{' '}
                      <span className="italic text-[#8B7355]">
                        {career.title}
                      </span>
                    </p>
                  </div>

                  {/* Position is fixed — hidden field keeps the same POST contract */}
                  <input type="hidden" name="position" value={career.title} />

                  {/* Full Name */}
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

                  {/* Email */}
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

                  {/* Phone + Location */}
                  <div className="grid grid-cols-1 gap-5">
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
                        placeholder="+254 115 277 610"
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

                  {/* Current role + Experience */}
                  <div className="grid grid-cols-1 gap-5">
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
                        placeholder="e.g. Sales Assistant"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] tracking-[0.2em] uppercase text-[#5A5A5A] mb-2">
                        Relevant Experience *
                      </label>
                      <select
                        name="experience"
                        required
                        value={formData.experience}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-transparent border-b border-[#E5E2DC] text-[#2C2C2C] font-light focus:border-[#8B7355] focus:outline-none transition-colors duration-300"
                      >
                        <option value="">Select</option>
                        <option value="No Experience">No Experience</option>
                        <option value="0-1 Years">0–1 Years</option>
                        <option value="1-3 Years">1–3 Years</option>
                        <option value="3-5 Years">3–5 Years</option>
                        <option value="5-10 Years">5–10 Years</option>
                        <option value="10+ Years">10+ Years</option>
                      </select>
                    </div>
                  </div>

                  {/* LinkedIn */}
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

                  {/* Motivation */}
                  <div>
                    <label className="block text-[11px] tracking-[0.2em] uppercase text-[#5A5A5A] mb-2">
                      Why Do You Want To Join Murivest? *
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-transparent border-b border-[#E5E2DC] text-[#2C2C2C] font-light focus:border-[#8B7355] focus:outline-none transition-colors duration-300 resize-none"
                      placeholder="Tell us about your motivation, relevant experience and how you believe you can contribute..."
                    />
                  </div>

                  {/* CV Upload */}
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

                  {/* Error */}
                  {error && (
                    <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-2">
                      <AlertCircle className="w-4 h-4" />
                      <span>{error}</span>
                    </div>
                  )}

                  {/* Interview notice — the only screening step */}
                  <div className="p-4 bg-[#FAF8F4] border border-[#8B7355]/40 flex items-start gap-3">
                    <Mic className="w-4 h-4 text-[#8B7355] shrink-0 mt-[2px]" strokeWidth={1.5} />
                    <p className="text-[13px] leading-relaxed text-[#5A5A5A] font-light">
                      <span className="text-[#2C2C2C] font-normal">
                        After you submit
                      </span>
                      , you will complete the Murivest Interview Accelerator.
                      The interview is our only screening method — applications
                      without a completed interview are not considered.
                    </p>
                  </div>

                  {/* Submit */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full inline-flex items-center justify-center gap-3 px-10 py-4 bg-[#0B3D2E] text-[#F8F7F4] text-[12px] tracking-[0.2em] uppercase font-medium hover:bg-[#8B7355] transition-colors duration-500 disabled:opacity-50 disabled:cursor-not-allowed"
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
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-px bg-[#E5E2DC]" />
    </section>
  );
}