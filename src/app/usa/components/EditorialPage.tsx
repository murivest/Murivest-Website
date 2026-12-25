import { Cinzel, Jost } from '@/lib/fonts';
import Link from 'next/link';

/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST USA — SHARED EDITORIAL PAGE TEMPLATE
   Matches the /usa/1031-exchange design system exactly:
   dark #17251D hero · ivory #F8F7F4 · hairline #E5E2DC · ink #2C2C2C ·
   bronze #8B7355 · gold #C9A87C · deep green #0B3D2E.
   Cinzel hero wordmark · Jost chrome · Cormorant/serif headings · numbered
   sections · sticky TOC · hairlines · FAQ details · closing CTA.
─────────────────────────────────────────────────────────────────────────────── */

export interface EditorialCrumb {
  name: string;
  path: string;
}

export interface EditorialStat {
  value: string;
  label: string;
}

export interface EditorialCard {
  title: string;
  desc: string;
  tag?: string;
}

export interface EditorialFaq {
  question: string;
  answer: string;
}

export interface EditorialSection {
  id: string;
  /** Optional override; otherwise Roman numeral is generated from position. */
  num?: string;
  eyebrow: string;
  title: string;
  /** Optional italic emphasis appended to the title. */
  titleEm?: string;
  /** Right-column intro copy for the section header. */
  intro?: string;
  /**
   * editorial: split header + prose paragraphs (optional cards/atAGlance)
   * cards:     split header + numbered grid of cards
   * steps:     split header + numbered/step cards grid
   * table:     split header + editorial table exhibit
   * kv:        split header + hairline key/value rows
   * plain:     centred reading column
   * dark:      dark section with cards grid
   * cta:       mid-page dark CTA strip
   */
  variant?: 'editorial' | 'cards' | 'steps' | 'table' | 'kv' | 'plain' | 'dark' | 'cta';
  paragraphs?: string[];
  atAGlance?: string;
  cards?: EditorialCard[];
  rows?: { k: string; v: string }[];
  steps?: { step?: string; title: string; desc: string }[];
  table?: {
    caption?: string;
    sideNote?: string;
    columns: string[];
    rows: string[][];
    note?: string;
    highlightLastRow?: boolean;
  };
  quote?: string;
  /** Dark CTA strip only */
  ctaTitle?: string;
  ctaEm?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export interface EditorialPageProps {
  eyebrow: string;
  title: string;
  titleEm?: string;
  description: string;
  crumbs: EditorialCrumb[];
  stats?: EditorialStat[];
  sections: EditorialSection[];
  faqs?: EditorialFaq[];
  faqsIntro?: string;
  related?: { label: string; href: string }[];
  sources?: { label: string; href: string }[];
  notice?: string;
  reviewed?: string;
  closingTitle?: string;
  closingEm?: string;
  closingDescription?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  jsonLd?: unknown;
  /** Defaults to after the 4th section. Set -1 to disable. */
  midCtaAfter?: number;
  midCtaTitle?: string;
  midCtaEm?: string;
  midCtaLabel?: string;
  midCtaHref?: string;
}

const H2 = 'font-serif text-3xl md:text-4xl lg:text-[2.75rem] text-[#2C2C2C] leading-[1.1]';
const H2_DARK = 'font-serif text-3xl md:text-4xl lg:text-[2.75rem] text-[#F8F7F4] leading-[1.1]';
const BODY = 'text-[14px] leading-[1.9] text-[#5A5A5A] font-light';
const SECTION_PAD = 'max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-24 lg:py-36';
const FOCUS =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B7355] focus-visible:ring-offset-2';
const BTN_DARK = `inline-flex items-center justify-center px-8 py-4 bg-[#F8F7F4] text-[#0B3D2E] text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#C9A87C] transition-colors duration-500 ${FOCUS} focus-visible:ring-offset-[#17251D]`;
const BTN_GHOST = `inline-flex items-center justify-center px-8 py-4 border border-white/40 text-[#F8F7F4] text-[11px] tracking-[0.2em] uppercase font-medium hover:border-[#C9A87C] hover:text-[#C9A87C] transition-colors duration-500 ${FOCUS} focus-visible:ring-offset-[#17251D]`;

const FONT_AND_MOTION_CSS = `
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
@keyframes mrFadeUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
.hero-reveal { animation: mrFadeUp .9s cubic-bezier(.25,.1,.25,1) .05s both; }
.hero-reveal-delayed { animation: mrFadeUp .9s cubic-bezier(.25,.1,.25,1) .3s both; }
@media (prefers-reduced-motion: reduce) { .hero-reveal, .hero-reveal-delayed { animation: none; } }
`;

function toRoman(n: number): string {
  const map: [number, string][] = [
    [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'],
    [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I'],
  ];
  let num = n;
  let out = '';
  for (const [v, s] of map) {
    while (num >= v) {
      out += s;
      num -= v;
    }
  }
  return out || 'I';
}

function Eyebrow({
  children,
  dark = false,
  num,
}: {
  children: React.ReactNode;
  dark?: boolean;
  num?: string;
}) {
  return (
    <div className="flex items-center gap-3 mb-6">
      {num && (
        <span
          className={`font-serif text-[15px] leading-none ${
            dark ? 'text-[#C9A87C]' : 'text-[#8B7355]'
          }`}
        >
          {num}
        </span>
      )}
      <span className={`w-8 h-[1px] ${dark ? 'bg-[#C9A87C]' : 'bg-[#8B7355]'}`} />
      <p
        className={`text-[10px] tracking-[0.35em] uppercase font-medium ${
          dark ? 'text-[#C9A87C]' : 'text-[#8B7355]'
        }`}
      >
        {children}
      </p>
    </div>
  );
}

function TextLink({
  href,
  children,
  dark = false,
}: {
  href: string;
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase font-medium transition-colors duration-300 ${
        dark ? 'text-[#C9A87C] hover:text-white' : 'text-[#8B7355] hover:text-[#2C2C2C]'
      }`}
    >
      <span>{children}</span>
      <span className="w-6 h-[1px] bg-current group-hover:w-10 transition-all duration-300" />
    </Link>
  );
}

function SectionHeader({
  section,
  dark = false,
}: {
  section: EditorialSection;
  dark?: boolean;
}) {
  return (
    <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-16">
      <div className="lg:col-span-7">
        <Eyebrow num={section.num} dark={dark}>
          {section.eyebrow}
        </Eyebrow>
        <h2 className={dark ? H2_DARK : H2}>
          {section.title}
          {section.titleEm ? (
            <>
              {' '}
              <em className="italic text-[#C9A87C]">{section.titleEm}</em>
            </>
          ) : null}
        </h2>
      </div>
      {section.intro ? (
        <div className="lg:col-span-5 lg:self-end">
          <p className={dark ? 'text-[14px] leading-[1.9] text-white/70 font-light' : BODY}>
            {section.intro}
          </p>
        </div>
      ) : null}
    </div>
  );
}

function SectionBody({ section }: { section: EditorialSection }) {
  const variant = section.variant || 'editorial';
  const num = section.num || '';

  if (variant === 'cta') {
    return (
      <section className="bg-[#17251D] text-white">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-16 lg:py-20 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <p className="max-w-2xl font-serif text-2xl md:text-3xl leading-[1.3] text-[#F8F7F4]">
            {section.ctaTitle || section.title}
            {section.ctaEm ? <span className="text-[#C9A87C]"> {section.ctaEm}</span> : null}
          </p>
          <Link href={section.ctaHref || '/usa/contact'} className={`${BTN_DARK} shrink-0`}>
            {section.ctaLabel || 'Request a Confidential Briefing'}
          </Link>
        </div>
      </section>
    );
  }

  if (variant === 'dark') {
    return (
      <section id={section.id} className={`scroll-mt-24 bg-[#17251D] text-white`}>
        <div className={SECTION_PAD}>
          <SectionHeader section={section} dark />
          {section.paragraphs?.length ? (
            <div className="max-w-3xl mb-12 space-y-5">
              {section.paragraphs.map((p) => (
                <p key={p} className="text-[14px] leading-[1.9] text-white/70 font-light">
                  {p}
                </p>
              ))}
            </div>
          ) : null}
          {section.cards?.length ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10">
              {section.cards.map((c, i) => (
                <article
                  key={c.title}
                  className="group bg-[#17251D] p-8 lg:p-10 hover:bg-[#0B3D2E]/60 transition-colors duration-500"
                >
                  <p className="text-[11px] tracking-[0.2em] text-[#C9A87C] font-medium mb-4">
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <h3 className="text-[15px] font-semibold tracking-wide text-[#F8F7F4] mb-3">
                    {c.title}
                  </h3>
                  <p className="text-[13px] leading-[1.75] text-white/70 font-light">{c.desc}</p>
                </article>
              ))}
            </div>
          ) : null}
          {section.rows?.length ? (
            <dl className="border-t border-white/10">
              {section.rows.map((r) => (
                <div
                  key={r.k}
                  className="grid md:grid-cols-12 gap-2 md:gap-8 py-6 border-b border-white/10"
                >
                  <dt className="md:col-span-4 font-serif text-xl text-[#F8F7F4]">{r.k}</dt>
                  <dd className="md:col-span-8 text-[13px] leading-[1.75] text-white/65 font-light md:self-center">
                    {r.v}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
          {section.quote ? (
            <div className="mt-14 border-t border-white/10 pt-10 max-w-3xl">
              <p className="font-serif text-2xl md:text-[1.75rem] leading-[1.4] text-[#F8F7F4] italic">
                &ldquo;{section.quote}&rdquo;
              </p>
            </div>
          ) : null}
        </div>
      </section>
    );
  }

  if (variant === 'cards' || variant === 'steps') {
    const isSteps = variant === 'steps';
    const items = isSteps
      ? (section.steps || []).map((s) => ({ title: s.title, desc: s.desc, tag: s.step }))
      : section.cards || [];
    return (
      <section id={section.id} className="scroll-mt-24 bg-white border-t border-[#E5E2DC]">
        <div className={SECTION_PAD}>
          <SectionHeader section={section} />
          <div
            className={`grid gap-px bg-[#E5E2DC] border border-[#E5E2DC] ${
              isSteps ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {items.map((c, i) => (
              <article
                key={`${c.title}-${i}`}
                className="group bg-[#F8F7F4] p-8 lg:p-10 hover:bg-white transition-colors duration-500"
              >
                {isSteps && c.tag ? (
                  <p className="font-serif text-4xl text-[#8B7355] mb-6">{c.tag}</p>
                ) : (
                  <p className="text-[11px] tracking-[0.2em] text-[#8B7355] font-medium mb-4">
                    {String(i + 1).padStart(2, '0')}
                  </p>
                )}
                {c.tag && !isSteps ? (
                  <p className="text-[10px] tracking-[0.25em] uppercase text-[#8B7355] font-medium mb-3">
                    {c.tag}
                  </p>
                ) : null}
                <h3 className="text-[15px] font-semibold tracking-wide text-[#2C2C2C] mb-3 group-hover:text-[#8B7355] transition-colors duration-300">
                  {c.title}
                </h3>
                <p className="text-[13px] leading-[1.75] text-[#5A5A5A] font-light">{c.desc}</p>
              </article>
            ))}
          </div>
          {section.quote ? (
            <div className="mt-20 border-y border-[#E5E2DC] py-10 text-center">
              <p className="mx-auto max-w-3xl font-serif text-2xl md:text-[1.75rem] leading-[1.4] text-[#2C2C2C] italic">
                &ldquo;{section.quote}&rdquo;
              </p>
            </div>
          ) : null}
        </div>
      </section>
    );
  }

  if (variant === 'table' && section.table) {
    const t = section.table;
    return (
      <section id={section.id} className="scroll-mt-24 bg-[#F8F7F4] border-t border-[#E5E2DC]">
        <div className={SECTION_PAD}>
          <SectionHeader section={section} />
          <figure className="border border-[#E5E2DC] bg-white">
            <figcaption className="flex items-center justify-between gap-4 border-b border-[#E5E2DC] px-6 md:px-10 py-5">
              <span className="text-[10px] tracking-[0.35em] uppercase text-[#8B7355] font-medium">
                {t.caption || section.title}
              </span>
              {t.sideNote ? (
                <span className="text-[11px] italic text-[#5A5A5A]/80 font-light hidden sm:block">
                  {t.sideNote}
                </span>
              ) : null}
            </figcaption>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E5E2DC]">
                    {t.columns.map((col, i) => (
                      <th
                        key={col}
                        scope="col"
                        className={`px-6 md:px-10 py-4 text-[10px] tracking-[0.25em] uppercase font-medium ${
                          i === 0
                            ? 'text-[#5A5A5A]'
                            : i === t.columns.length - 1
                              ? 'text-[#8B7355] text-right'
                              : 'text-[#5A5A5A] text-right'
                        }`}
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {t.rows.map((row, ri) => {
                    const last = ri === t.rows.length - 1;
                    return (
                      <tr
                        key={ri}
                        className={`border-b border-[#E5E2DC] ${
                          last && t.highlightLastRow !== false ? 'bg-[#F8F7F4]' : ''
                        }`}
                      >
                        {row.map((cell, ci) => {
                          const isFirst = ci === 0;
                          return isFirst ? (
                            <th
                              key={ci}
                              scope="row"
                              className="px-6 md:px-10 py-4 text-[13px] text-[#2C2C2C] font-light text-left"
                            >
                              {cell}
                            </th>
                          ) : (
                            <td
                              key={ci}
                              className={`px-6 md:px-10 py-4 text-[14px] tabular-nums text-right ${
                                last && ci === row.length - 1
                                  ? 'text-[#0B3D2E] font-medium'
                                  : 'text-[#2C2C2C] font-light'
                              }`}
                            >
                              {cell}
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            {t.note ? (
              <p className="px-6 md:px-10 py-5 text-[11px] leading-[1.7] text-[#5A5A5A]/80 font-light border-t border-[#E5E2DC]">
                {t.note}
              </p>
            ) : null}
          </figure>
        </div>
      </section>
    );
  }

  if (variant === 'kv') {
    return (
      <section id={section.id} className="scroll-mt-24 bg-[#F8F7F4] border-t border-[#E5E2DC]">
        <div className={SECTION_PAD}>
          <SectionHeader section={section} />
          <dl className="border-t border-[#E5E2DC]">
            {(section.rows || []).map((r) => (
              <div
                key={r.k}
                className="grid md:grid-cols-12 gap-2 md:gap-8 py-6 border-b border-[#E5E2DC]"
              >
                <dt className="md:col-span-4 font-serif text-xl text-[#2C2C2C]">{r.k}</dt>
                <dd className="md:col-span-8 text-[13px] leading-[1.75] text-[#5A5A5A] font-light md:self-center">
                  {r.v}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    );
  }

  if (variant === 'plain') {
    return (
      <section id={section.id} className="scroll-mt-24 bg-[#F8F7F4] border-t border-[#E5E2DC]">
        <div className={SECTION_PAD}>
          <div className="max-w-3xl">
            <Eyebrow num={num}>{section.eyebrow}</Eyebrow>
            <h2 className={H2}>{section.title}</h2>
            <div className="mt-10 space-y-6">
              {(section.paragraphs || []).map((p) => (
                <p key={p} className="text-[15px] leading-[1.95] text-[#2C2C2C] font-light">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // default editorial: left heading / right prose + optional at-a-glance box + cards
  return (
    <section id={section.id} className="scroll-mt-24 bg-[#F8F7F4] border-t border-[#E5E2DC] first:border-t-0">
      <div className={SECTION_PAD}>
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
          <div className="lg:col-span-4">
            <Eyebrow num={num}>{section.eyebrow}</Eyebrow>
            <h2 className={H2}>
              {section.title}
              {section.titleEm ? (
                <>
                  {' '}
                  <em className="italic text-[#8B7355]">{section.titleEm}</em>
                </>
              ) : null}
            </h2>
            <div className="w-16 h-[1px] bg-[#E5E2DC] mt-8 hidden lg:block" />
          </div>
          <div className="lg:col-span-8 lg:border-l lg:border-[#E5E2DC] lg:pl-16">
            {section.paragraphs?.length ? (
              <div className="space-y-6">
                {section.paragraphs.map((p, i) => (
                  <p
                    key={p}
                    className={
                      i === 0
                        ? 'text-[16px] leading-[1.9] text-[#2C2C2C] font-light'
                        : BODY
                    }
                  >
                    {p}
                  </p>
                ))}
              </div>
            ) : null}
            {section.atAGlance ? (
              <div className="mt-10 border border-[#E5E2DC] bg-white">
                <div className="flex items-center gap-3 px-8 pt-6">
                  <span className="w-8 h-[1px] bg-[#C9A87C]" />
                  <p className="text-[10px] tracking-[0.35em] uppercase text-[#8B7355] font-medium">
                    At a glance
                  </p>
                </div>
                <p className="px-8 pb-8 pt-4 text-[14px] leading-[1.9] text-[#2C2C2C] font-light">
                  {section.atAGlance}
                </p>
              </div>
            ) : null}
            {section.quote ? (
              <div className="mt-10 border-y border-[#E5E2DC] py-8">
                <p className="font-serif text-2xl leading-[1.4] text-[#2C2C2C] italic">
                  &ldquo;{section.quote}&rdquo;
                </p>
              </div>
            ) : null}
          </div>
        </div>
        {section.cards?.length ? (
          <div className="mt-20 grid md:grid-cols-3 gap-px bg-[#E5E2DC] border border-[#E5E2DC]">
            {section.cards.map((b) => (
              <article
                key={b.title}
                className="group bg-white p-8 lg:p-10 hover:bg-[#F8F7F4] transition-colors duration-500"
              >
                <h3 className="text-[15px] font-semibold tracking-wide text-[#2C2C2C] mb-4 group-hover:text-[#8B7355] transition-colors duration-300">
                  {b.title}
                </h3>
                <p className="text-[13px] leading-[1.75] text-[#5A5A5A] font-light">{b.desc}</p>
              </article>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export default function EditorialPage({
  eyebrow,
  title,
  titleEm,
  description,
  crumbs,
  stats,
  sections,
  faqs,
  faqsIntro,
  related,
  sources,
  notice,
  reviewed,
  closingTitle,
  closingEm,
  closingDescription,
  primaryLabel = 'Request a Mandate',
  primaryHref = '/usa/contact',
  secondaryLabel,
  secondaryHref,
  jsonLd,
  midCtaAfter = 3,
  midCtaTitle = 'The best mandates are designed before the transaction is signed.',
  midCtaEm = 'Begin the conversation now.',
  midCtaLabel = 'Request a Confidential Briefing',
  midCtaHref = '/usa/contact',
}: EditorialPageProps) {
  const cinzel = Cinzel({ subsets: ['latin'], weight: ['400'], display: 'swap' });
  const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

  const toc = sections
    .map((s, i) => ({ id: s.id, num: s.num || toRoman(i + 1), label: s.eyebrow }))
    .filter((s) => s.id);

  const faqNum = toRoman(sections.length + 1);
  const hasFooterBlock = Boolean(related?.length || sources?.length || notice);

  return (
    <main className="bg-[#F8F7F4] text-[#2C2C2C] antialiased selection:bg-[#8B7355]/20">
      <style dangerouslySetInnerHTML={{ __html: FONT_AND_MOTION_CSS }} />
      {jsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
      ) : null}

      {/* HERO */}
      <section className="relative w-full overflow-hidden bg-[#17251D] text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_80%_0%,rgba(201,168,124,0.14),transparent_60%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0B3D2E]/40 via-transparent to-black/30"
        />
        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 pt-16 pb-20 lg:pt-24 lg:pb-28">
          <nav aria-label="Breadcrumb" className="mb-16 lg:mb-24">
            <ol className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] tracking-[0.25em] uppercase">
              {crumbs.map((c, i) => {
                const last = i === crumbs.length - 1;
                return (
                  <li key={c.path} className="flex items-center gap-3">
                    {last ? (
                      <span aria-current="page" className="text-white">
                        {c.name}
                      </span>
                    ) : (
                      <>
                        <Link
                          href={c.path}
                          className="text-[#C9A87C] hover:text-white transition-colors duration-300"
                        >
                          {c.name}
                        </Link>
                        <span aria-hidden="true" className="text-white/30">
                          /
                        </span>
                      </>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>

          <p
            className={`${cinzel.className} text-sm sm:text-base uppercase tracking-[0.3em] text-[#C9A87C]`}
          >
            Murivest
            <span className={`${jost.className} ml-4 text-[10px] font-light tracking-[0.5em]`}>
              United States
            </span>
          </p>
          <div className="mt-3 h-px w-16 bg-[#C9A87C]/60" />

          <p
            className={`${jost.className} mt-10 text-[10px] tracking-[0.35em] uppercase text-[#C9A87C] font-medium`}
          >
            {eyebrow}
          </p>
          <h1 className="mt-4 max-w-4xl font-serif text-4xl sm:text-5xl lg:text-[4rem] leading-[1.08] text-[#F8F7F4]">
            {title}{' '}
            {titleEm ? <em className="italic text-[#C9A87C]">{titleEm}</em> : null}
          </h1>
          <p className="mt-8 max-w-2xl text-[15px] sm:text-[16px] leading-[1.9] text-white/80 font-light">
            {description}
          </p>

          <div className="mt-12 flex flex-col sm:flex-row gap-4">
            <Link href={primaryHref} className={BTN_DARK}>
              {primaryLabel}
            </Link>
            {toc.length > 0 ? (
              <a href={`#${toc[0].id}`} className={BTN_GHOST}>
                Explore This Page
              </a>
            ) : null}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-[10px] tracking-[0.3em] uppercase text-white/50 font-light">
            <span>Mandate-only engagements</span>
            <span aria-hidden="true" className="text-[#C9A87C]">
              ·
            </span>
            <span>KYC/AML verified</span>
            <span aria-hidden="true" className="text-[#C9A87C]">
              ·
            </span>
            <span>Adviser-coordinated</span>
          </div>

          {stats?.length ? (
            <dl
              aria-label="Key facts"
              className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 border-t border-white/10 pt-10"
            >
              {stats.map((f) => (
                <div key={f.label}>
                  <dt className="font-serif text-3xl md:text-4xl text-[#F8F7F4] mb-2">
                    {f.value}
                  </dt>
                  <dd className="text-[10px] tracking-[0.2em] uppercase text-white/60 font-medium leading-relaxed">
                    {f.label}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </section>

      {/* STICKY TOC */}
      {toc.length > 0 ? (
        <nav
          aria-label="On this page"
          className="sticky top-0 z-40 bg-[#F8F7F4]/95 backdrop-blur-sm border-b border-[#E5E2DC]"
        >
          <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 overflow-x-auto">
            <ul className="flex gap-6 lg:gap-8 py-5 whitespace-nowrap">
              {toc.map((t) => (
                <li key={t.id}>
                  <a
                    href={`#${t.id}`}
                    className="group inline-flex items-baseline gap-2 text-[11px] tracking-[0.2em] uppercase text-[#5A5A5A] hover:text-[#8B7355] transition-colors duration-300"
                  >
                    <span className="font-serif text-[12px] text-[#8B7355]/80 group-hover:text-[#C9A87C]">
                      {t.num}
                    </span>
                    <span>{t.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      ) : null}

      {/* SECTIONS */}
      {sections.map((s, i) => (
        <div key={s.id || i}>
          <SectionBody section={{ ...s, num: s.num || toRoman(i + 1) }} />
          {midCtaAfter >= 0 && i === midCtaAfter && i < sections.length - 1 ? (
            <section className="bg-[#17251D] text-white">
              <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-16 lg:py-20 flex flex-col md:flex-row md:items-center justify-between gap-8">
                <p className="max-w-2xl font-serif text-2xl md:text-3xl leading-[1.3] text-[#F8F7F4]">
                  {midCtaTitle}{' '}
                  <span className="text-[#C9A87C]">{midCtaEm}</span>
                </p>
                <Link href={midCtaHref} className={`${BTN_DARK} shrink-0`}>
                  {midCtaLabel}
                </Link>
              </div>
            </section>
          ) : null}
        </div>
      ))}

      {/* FAQ */}
      {faqs?.length ? (
        <section id="faq" className="scroll-mt-24 bg-white border-t border-[#E5E2DC]">
          <div className={SECTION_PAD}>
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-24">
              <div className="lg:col-span-4">
                <Eyebrow num={faqNum}>Institutional Enquiries</Eyebrow>
                <h2 className="font-serif text-3xl md:text-4xl text-[#2C2C2C] leading-[1.1] mb-6">
                  Frequently Asked Questions
                </h2>
                <p className="text-[14px] leading-[1.8] text-[#5A5A5A] font-light">
                  {faqsIntro ||
                    'Direct answers to the questions principals and their advisers ask first — the questions we would ask if we were you.'}
                </p>
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#8B7355] font-medium mt-6">
                  {faqs.length} questions{reviewed ? ` · reviewed ${reviewed}` : ''}
                </p>
              </div>
              <div className="lg:col-span-8">
                {faqs.map((faq) => (
                  <details key={faq.question} className="group border-b border-[#E5E2DC] py-6">
                    <summary
                      className={`list-none flex cursor-pointer items-start justify-between gap-4 [&::-webkit-details-marker]:hidden ${FOCUS}`}
                    >
                      <span className="text-[14px] md:text-[15px] text-[#2C2C2C] font-medium leading-relaxed group-hover:text-[#8B7355] transition-colors duration-300">
                        {faq.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-[#8B7355] text-lg leading-none mt-0.5 font-light group-open:rotate-45 transition-transform duration-300"
                      >
                        +
                      </span>
                    </summary>
                    <p className="text-[14px] leading-[1.8] text-[#5A5A5A] font-light mt-4 max-w-2xl">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* RELATED / SOURCES / NOTICE */}
      {hasFooterBlock ? (
        <section className="bg-[#F8F7F4] border-t border-[#E5E2DC]">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-16 lg:py-24">
            <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
              {related?.length ? (
                <div>
                  <p className="text-[10px] tracking-[0.35em] uppercase text-[#8B7355] font-medium mb-6">
                    Continue Reading
                  </p>
                  <ul className="space-y-4">
                    {related.map((r) => (
                      <li key={r.href}>
                        <TextLink href={r.href}>{r.label}</TextLink>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {sources?.length ? (
                <div>
                  <p className="text-[10px] tracking-[0.35em] uppercase text-[#8B7355] font-medium mb-6">
                    Primary Sources
                  </p>
                  <ul className="space-y-4">
                    {sources.map((s) => (
                      <li key={s.href}>
                        <a
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[13px] leading-[1.6] text-[#2C2C2C] font-light underline decoration-[#8B7355]/50 underline-offset-4 hover:text-[#8B7355] transition-colors duration-300"
                        >
                          {s.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div>
                <p className="text-[10px] tracking-[0.35em] uppercase text-[#8B7355] font-medium mb-6">
                  Important Notice
                </p>
                <p className="text-[12px] leading-[1.8] text-[#5A5A5A] font-light">
                  {notice ||
                    'This page is general information and is not tax, legal or investment advice. Murivest provides mandate-based commercial real estate advisory and sourcing, working alongside the investor’s own advisers and licensed US professionals. All engagements are subject to written scope, KYC/AML verification and confidentiality.'}
                </p>
                {reviewed ? (
                  <p className="text-[11px] text-[#5A5A5A]/70 mt-4 italic">
                    Last reviewed <time dateTime={reviewed}>{reviewed}</time>.
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* CLOSING CTA */}
      <section className="bg-[#17251D] text-white">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-24 lg:py-32 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="w-8 h-[1px] bg-[#C9A87C]" />
            <p className="text-[10px] tracking-[0.35em] uppercase text-[#C9A87C] font-medium">
              Engage Murivest
            </p>
            <span className="w-8 h-[1px] bg-[#C9A87C]" />
          </div>
          <h2 className="mx-auto max-w-3xl font-serif text-3xl md:text-4xl lg:text-[2.75rem] text-[#F8F7F4] leading-[1.15]">
            {closingTitle || 'Your requirement is a decision.'}{' '}
            <em className="italic text-[#C9A87C]">
              {closingEm || 'Begin with a confidential briefing.'}
            </em>
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-[14px] leading-[1.9] text-white/70 font-light">
            {closingDescription ||
              'Begin with a confidential consultation. We will map the opportunity set, the mandate parameters and the execution path before any commitment is made.'}
          </p>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href={primaryHref} className={BTN_DARK}>
              {primaryLabel}
            </Link>
            {secondaryLabel && secondaryHref ? (
              <Link href={secondaryHref} className={BTN_GHOST}>
                {secondaryLabel}
              </Link>
            ) : null}
          </div>
        </div>
      </section>
    </main>
  );
}
