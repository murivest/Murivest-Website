'use client';

/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — TEAM SECTION (shared component, fully revised)

   Design system: aligned 1:1 with the revised global pages (About, Contact,
   Global homepage) and the shared CEOInstitutionalProfile component.
   Fonts:   Cinzel is NOT used here — reserved for page heroes that load it
            via next/font at page level. Headings and names are set in
            The Seasons (licensed display serif, self-hosted via @font-face
            with a Georgia → Times fallback), bios and body copy in Times
            New Roman, labels/chrome in Jost with a system fallback stack.
   Palette: ivory #F8F7F4 · hairline #E5E2DC · ink #2C2C2C · muted #5A5A5A ·
            bronze #8B7355 · gold #C9A87C · hero dark #17251D.
   Layout:  editorial hairline grid (gap-px on #E5E2DC). The first member is
            featured across two columns — two full rows on desktop — with a
            horizontal portrait and inline contact links; remaining members
            fill the grid as standard portrait cards with hover-revealed
            contact links. Works for any member count passed via props.
   Motion:  framer-motion removed. A dependency-free IntersectionObserver
            reveal (mr-reveal) replaces whileInView, with a
            prefers-reduced-motion guard — same pattern as About.tsx and
            CEOInstitutionalProfile.tsx.
   Data:    defaultMembers preserved VERBATIM from the previous revision
            (names, titles, bios, portraits, LinkedIn URLs, emails). The
            members prop overrides the defaults when provided.
─────────────────────────────────────────────────────────────────────────────── */

import React, { ReactNode, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Linkedin, Mail, Phone } from 'lucide-react';

/* ─── Types ───────────────────────────────────────────────────────────── */
export interface TeamMember {
  id: string;
  name: string;
  title: string;
  bio: string;
  image: string;
  linkedin?: string;
  email?: string;
  phone?: string;
}

interface TeamProps {
  members?: TeamMember[];
}

/* ─── Default roster (preserved verbatim) ─────────────────────────────── */
const defaultMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Mark Muriithi',
    title: 'Managing Director',
    bio: 'Over two decades of experience in East African commercial real estate. Former Managing Director at a leading property consultancy, with $500M+ in executed transactions.',
    image: '/ceo.webp',
    linkedin: 'https://www.linkedin.com/in/mark-muriithi-343365215/',
    email: 'md@murivest.com',
  },
  {
    id: '2',
    name: 'Moonyoi Ntagusa',
    title: 'Associate Capital Analyst',
    bio: 'Advises private investors and institutional clients on commercial real estate acquisitions, capital structuring, and investment opportunities across key African markets.',
    image: '/images/team/Moonyoi_Ntagusa.png',
    linkedin: 'https://www.linkedin.com/in/moonyoi-ntagusa-6bb3a2171',
    email: 'moonyoi@murivest.com',
  },
  {
    id: '3',
    name: 'Albright Lukhale',
    title: 'Executive Secretary',
    bio: 'MSc Real Estate, University of Reading. RICS Member with 12+ years managing institutional portfolios exceeding $200M across East Africa.',
    image: '/p2/profile-placeholder.svg',
    linkedin: '#',
    email: 'albright@murivest.com',
  },
  {
    id: '4',
    name: 'Julie Maina',
    title: 'Head of Marketing',
    bio: 'MBA, BM. Former Marketing Director with deep network Global commercial real estate markets.',
    image: '/p2/profile-placeholder.svg',
    linkedin: '#',
    email: 'julie@murivest.com',
  },
  {
    id: '5',
    name: 'Susan Namikoye',
    title: 'Associate Capital Analyst',
    bio: 'A professional at Murivest Group Ltd, Bachelor of Social Work at Kibabii University. She holds a Certificate in Computer Applications with Distinction and brings experience in client relations, stakeholder communication, documentation and programme support through her involvement with the Kenya Red Cross Society. Her capabilities include information management, analytical documentation, research support and professional communication.',
    image: '/p2/profile-placeholder.svg',
    linkedin: '#',
    email: 'susan@murivest.com',
},
];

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
}`;

/* ─── REVEAL (replaces framer-motion whileInView) ─────────────── */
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

/* ─── CONTACT LINKS ───────────────────────────────────────────── */
const SOCIAL_CLS =
  'flex h-10 w-10 items-center justify-center border border-[#E5E2DC] bg-[#F8F7F4]/95 text-[#2C2C2C] ' +
  'transition-colors duration-300 hover:border-[#8B7355] hover:bg-[#8B7355] hover:text-[#F8F7F4] ' +
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B7355]';

function SocialLinks({ member, className = '' }: { member: TeamMember; className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {member.linkedin && (
        <a
          href={member.linkedin}
          aria-label={`${member.name} on LinkedIn`}
          className={SOCIAL_CLS}
          {...(member.linkedin.startsWith('http')
            ? { target: '_blank', rel: 'noopener noreferrer' }
            : {})}
        >
          <Linkedin className="h-4 w-4" strokeWidth={1.25} aria-hidden="true" />
        </a>
      )}
      {member.email && (
        <a href={`mailto:${member.email}`} aria-label={`Email ${member.name}`} className={SOCIAL_CLS}>
          <Mail className="h-4 w-4" strokeWidth={1.25} aria-hidden="true" />
        </a>
      )}
      {member.phone && (
        <a href={`tel:${member.phone}`} aria-label={`Call ${member.name}`} className={SOCIAL_CLS}>
          <Phone className="h-4 w-4" strokeWidth={1.25} aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

/* ─── COMPONENT ───────────────────────────────────────────────── */
export default function Team({ members = [] }: TeamProps) {
  const displayMembers = members.length > 0 ? members : defaultMembers;
  const featured = displayMembers[0];
  const rest = displayMembers.slice(1);

  return (
    <section className="jost-ui relative overflow-hidden bg-[#F8F7F4] text-[#2C2C2C]">
      <style dangerouslySetInnerHTML={{ __html: COMPONENT_CSS }} />

      <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-12 lg:px-16 lg:py-36">
        {/* ── SECTION HEADER ───────────────────────────────────────── */}
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-8 bg-[#8B7355]" aria-hidden="true" />
            <p className="text-[11px] font-medium uppercase tracking-[0.4em] text-[#8B7355]">
              Our People
            </p>
          </div>
          <h2 className="seasons mt-8 max-w-3xl text-3xl leading-[1.15] tracking-[0.005em] text-[#2C2C2C] md:text-4xl lg:text-[2.75rem]">
            The <em className="italic text-[#8B7355]">Investment Authority</em>
          </h2>
          <p className="tnr mt-6 max-w-2xl text-[14px] leading-[1.9] text-[#5A5A5A]">
            A team of seasoned professionals with deep expertise in East African
            real estate and international Capital Analyst.
          </p>
        </Reveal>

        {/* ── HAIRLINE GRID — first member featured ────────────────── */}
        <Reveal delay={0.1} className="mt-16">
          <div className="grid grid-cols-1 gap-px border border-[#E5E2DC] bg-[#E5E2DC] sm:grid-cols-2 lg:grid-cols-4">
            {/* Featured — first member */}
            <Reveal className="sm:col-span-2 lg:row-span-2">
              <article className="group flex h-full flex-col bg-[#F8F7F4] lg:flex-row">
                <div className="relative aspect-[4/3] shrink-0 overflow-hidden bg-[#E5E2DC] sm:aspect-auto sm:w-[42%] sm:self-stretch">
                  <Image
                    src={featured.image}
                    alt={`${featured.name} — ${featured.title}, Murivest Group Ltd`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#17251D]/45 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 md:p-10">
                  <h3 className="seasons text-2xl leading-tight text-[#2C2C2C] md:text-[1.75rem]">
                    {featured.name}
                  </h3>
                  <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.25em] text-[#8B7355]">
                    {featured.title}
                  </p>
                  <div className="mt-5 h-px w-8 bg-[#C9A87C]" aria-hidden="true" />
                  <p className="tnr mt-5 flex-1 text-[14px] leading-[1.9] text-[#5A5A5A]">
                    {featured.bio}
                  </p>
                  <SocialLinks member={featured} className="mt-8" />
                </div>
              </article>
            </Reveal>

            {/* Standard portrait cards */}
            {rest.map((member, index) => (
              <Reveal key={member.id} delay={Math.min(index * 0.08, 0.32)}>
                <article className="group flex h-full flex-col bg-[#F8F7F4]">
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#E5E2DC]">
                    <Image
                      src={member.image}
                      alt={`${member.name} — ${member.title}, Murivest Group Ltd`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#17251D]/55 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute bottom-4 left-4 right-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100">
                      <SocialLinks member={member} />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="seasons text-xl leading-snug text-[#2C2C2C] transition-colors duration-500 group-hover:text-[#8B7355]">
                      {member.name}
                    </h3>
                    <p className="mt-2 text-[10px] font-medium uppercase tracking-[0.22em] text-[#8B7355]">
                      {member.title}
                    </p>
                    <p className="tnr mt-4 text-[13px] leading-[1.8] text-[#5A5A5A]">
                      {member.bio}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}