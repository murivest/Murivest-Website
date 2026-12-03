'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Briefcase, Laptop } from 'lucide-react';

import type { Career } from '@/lib/career';

interface CareersPageProps {
  careers: Career[];
}

export default function CareersPage({ careers = [] }: CareersPageProps) {
  const hasOpenPositions = careers.length > 0;

  return (
    <section className="relative bg-[#F8F7F4] text-[#2C2C2C] overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-[#E5E2DC]" />

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-20 md:py-32">
        {/* ── HERO / CAREER INFORMATION ── */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-[1px] bg-[#8B7355]" />
              <p className="text-[11px] tracking-[0.4em] uppercase text-[#8B7355] font-medium">
                Murivest Careers
              </p>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif leading-[1.1] mb-8 text-[#2C2C2C]">
              Build Your Career In
              <br />
              <span className="italic text-[#8B7355] font-light">
                Institutional Real Estate
              </span>
            </h2>

            <div className="w-16 h-[1px] bg-[#E5E2DC] mb-8" />

            <p className="text-[15px] leading-[1.8] text-[#5A5A5A] font-light mb-6">
              Murivest is building a modern commercial real estate services and
              investment platform focused on connecting property owners,
              businesses, investors, developers, family offices, diaspora
              capital and institutional stakeholders across Kenya.
            </p>

            <p className="text-[15px] leading-[1.8] text-[#5A5A5A] font-light">
              We are looking for disciplined, commercially minded individuals
              who can operate independently in a remote environment and
              contribute directly to the growth of the business.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Remote work */}
            <div className="flex items-start gap-4 p-5 border border-[#E5E2DC] bg-white">
              <Laptop
                className="w-5 h-5 text-[#8B7355] mt-1 shrink-0"
                strokeWidth={1.2}
              />
              <div>
                <p className="text-[11px] tracking-[0.15em] uppercase text-[#5A5A5A] mb-2">
                  Work Arrangement
                </p>
                <p className="text-[15px] text-[#2C2C2C] font-light">
                  Remote-based only
                </p>
                <p className="text-[13px] text-[#777] font-light mt-1 leading-relaxed">
                  Every role is designed for independent remote execution using
                  email, WhatsApp, online platforms and Murivest's internal
                  systems.
                </p>
              </div>
            </div>

            {/* General requirements */}
            <div className="p-5 border border-[#E5E2DC] bg-white">
              <p className="text-[11px] tracking-[0.15em] uppercase text-[#5A5A5A] mb-4">
                Who We Are Looking For
              </p>
              <ul className="space-y-3">
                {[
                  'Strong written and verbal communication',
                  'Reliable and responsive when working remotely',
                  'Organized and able to manage follow-ups',
                  'Comfortable using WhatsApp, email and online platforms',
                  'Interest in commercial real estate and business',
                  'Ability to work independently with limited supervision',
                  'Professional approach to clients and property owners',
                  'Sales, administration, finance or property experience is an advantage',
                ].map((req, idx) => (
                  <li
                    key={idx}
                    className="text-[14px] text-[#5A5A5A] font-light flex items-start gap-2"
                  >
                    <span className="text-[#8B7355]">•</span>
                    {req}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* ── OPEN OPPORTUNITIES (CARDS) ── */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <Briefcase className="w-5 h-5 text-[#8B7355]" strokeWidth={1.2} />
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#8B7355] font-medium">
              Open Opportunities
            </p>
            {hasOpenPositions && (
              <span className="text-[12px] text-[#777] font-light">
                ({careers.length})
              </span>
            )}
          </div>

          {!hasOpenPositions ? (
            /* EMPTY STATE */
            <div className="text-center py-20 px-6 border border-[#E5E2DC] bg-white">
              <div className="w-16 h-16 rounded-full border border-[#E5E2DC] bg-[#FAF8F4] flex items-center justify-center mx-auto mb-8">
                <Briefcase className="w-7 h-7 text-[#8B7355]" strokeWidth={1} />
              </div>
              <p className="text-[11px] tracking-[0.25em] uppercase text-[#8B7355] mb-3">
                Murivest Recruitment
              </p>
              <h3 className="text-3xl font-serif text-[#2C2C2C] mb-5">
                No Open Opportunities
                <br />
                Right Now
              </h3>
              <div className="w-16 h-[1px] bg-[#E5E2DC] mx-auto mb-6" />
              <p className="text-[15px] leading-[1.8] text-[#5A5A5A] font-light max-w-md mx-auto">
                All available positions have been filled for the moment. New
                opportunities are published here as soon as they open — please
                check back soon.
              </p>
            </div>
          ) : (
            /* CARD GRID */
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {careers.map((career, index) => (
                <motion.div
                  key={career._id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="h-full"
                >
                  <Link
                    href={`/career/${career._id}`}
                    className="group flex flex-col h-full p-6 border border-[#E5E2DC] bg-white hover:border-[#8B7355] transition-colors duration-500"
                  >
                    <p className="text-[11px] tracking-[0.2em] uppercase text-[#8B7355] font-medium mb-3">
                      Opportunity {String(index + 1).padStart(2, '0')}
                    </p>

                    <h3 className="text-xl md:text-2xl font-serif text-[#2C2C2C] group-hover:text-[#8B7355] transition-colors duration-300 mb-3">
                      {career.title}
                    </h3>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-4">
                      {career.employmentType && (
                        <span className="text-[11px] tracking-[0.15em] uppercase text-[#5A5A5A]">
                          {career.employmentType}
                        </span>
                      )}
                      {career.employmentType && career.location && (
                        <span className="text-[#CFC3B4]">•</span>
                      )}
                      {career.location && (
                        <span className="text-[12px] text-[#777] font-light">
                          {career.location}
                        </span>
                      )}
                    </div>

                    {career.summary && (
                      <p className="text-[14px] leading-[1.7] text-[#5A5A5A] font-light mb-6 line-clamp-4">
                        {career.summary}
                      </p>
                    )}

                    {career.compensation && (
                      <p className="text-[12px] text-[#8B7355] mb-4">
                        {career.compensation}
                      </p>
                    )}

                    <div className="flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[#8B7355] font-medium mt-auto pt-4 border-t border-[#E5E2DC]">
                      <span>View Role</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-px bg-[#E5E2DC]" />
    </section>
  );
}