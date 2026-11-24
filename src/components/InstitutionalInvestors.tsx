/* ─────────────────────────────────────────────────────────────────────────────
   MURIVEST GROUP — THE PRIVATE CLIENT LOUNGE (fully revised)

   Replaces the old "Institutional Investors Portal": the password gate is
   removed entirely (per instruction — admission lives at investors.murivest.com,
   not behind a form on this page), framer-motion is replaced with CSS
   hero-reveal motion, and the content/structure are rebuilt around a new
   context: Murivest's private client practice in the register of a great
   private members' club — quiet rooms, season calendars, the fairways of the
   great golf courses — WITHOUT ever naming the audience or borrowing club
   affiliations. The positioning is carried by language and style alone.

   Sections: Hero · At a Glance · The House · The Desk · The Golf Portfolio
             (eight great courses + fairway-adjacent residences) · mid CTA ·
             The Season · The Other Desks · The Private Workspace (portal +
             PWA install) · Admission · FAQ · Related & Notice · Closing CTA.

   Design system: aligned 1:1 with the revised Global homepage, About page and
   the USA advisory family.
   Fonts:   Cinzel 400 (HERO ONLY — wordmark + H1) via next/font/google.
            The Seasons (all headings outside the hero) — licensed display
            serif by My Creative Land; NOT on Google Fonts or any free CDN,
            so it is self-hosted via @font-face with a serif fallback stack.
            Times New Roman (all paragraphs / body copy) — system font.
            Jost 300/400 (eyebrows, labels, buttons, list chrome).
   Palette: hero #17251D · ivory #F8F7F4 · border #E5E2DC · ink #2C2C2C ·
            muted #5A5A5A · bronze #8B7355 · gold #C9A87C · deep green #0B3D2E.
   Motifs:  hairline gap-px grids · gold-rule eyebrows · hero-reveal motion ·
            Seasons numerals · seasons/calendar index rows · details/summary
            FAQ with rotating tick.
   Compliance: advisory-only · no pooled capital / client funds · written
            mandate · KYC/AML · no club memberships sold · no securities
            offered, no performance displayed · general information, not
            tax/legal/investment advice.
─────────────────────────────────────────────────────────────────────────────── */

import { Cinzel, Jost } from 'next/font/google';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import InstallAppButton from '@/components/InstallAppButton';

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

/* ─── HERO MOTION (same as the homepage; safe if globals.css defines it too) ── */
const HERO_CSS = `
@keyframes mrFadeUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
.hero-reveal { animation: mrFadeUp .9s cubic-bezier(.25,.1,.25,1) .05s both; }
.hero-reveal-delayed { animation: mrFadeUp .9s cubic-bezier(.25,.1,.25,1) .3s both; }
@keyframes mrCue { 0%, 100% { opacity: .35; transform: scaleY(.45); } 50% { opacity: 1; transform: scaleY(1); } }
.mr-cue { animation: mrCue 2.6s ease-in-out infinite; transform-origin: top; }
@media (prefers-reduced-motion: reduce) {
  .hero-reveal, .hero-reveal-delayed, .mr-cue { animation: none; }
}`;

/* ─── SEO ─────────────────────────────────────────────────────── */
const BASE = 'https://murivest.com';
const PATH = '/private-clients';
const URL = `${BASE}${PATH}`;
const ORG_ID = `${BASE}/#organization`;
const WEBSITE_ID = `${BASE}/#website`;
const LAST_REVIEWED = '2026-11-21';
const HERO_IMAGE = `${BASE}/images/hero.jpg`;

const TITLE =
  'The Private Client Lounge | Murivest — By Introduction, Under Mandate';
const DESCRIPTION =
  'Murivest private client advisory — off-market trophy assets, family office counsel, succession properties, lifestyle-linked real estate and the calendar of private capital. By introduction, under written mandate.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'private client real estate advisory',
    'family office real estate advisory',
    'off-market trophy assets',
    'off-market real estate for family offices',
    'succession and estate properties',
    'lifestyle-linked real estate',
    'best golf courses in the world',
    'golf course homes and fairway residences',
    'private golf club communities real estate',
    'vineyard and estate advisory',
    'equestrian estate advisory',
    'citizenship by investment real estate',
    'marina berth and waterfront real estate',
    'discreet real estate advisory',
    'Murivest private clients',
    'Murivest Group Ltd',
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: 'Murivest Group Ltd',
    locale: 'en_KE',
    type: 'website',
    images: [
      {
        url: HERO_IMAGE,
        alt: 'The Murivest Private Client Lounge — advisory by introduction, under written mandate',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [HERO_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    'max-snippet': -1,
    'max-image-preview': 'large',
  },
};

/* ─── DATA ────────────────────────────────────────────────────── */
const KEY_FACTS = [
  { value: 'By Introduction', label: 'Admission follows a mandate, not a fee' },
  { value: 'One Desk', label: 'A single advisory desk, a few mandates at a time' },
  { value: 'Global', label: 'Nairobi · London · by correspondence' },
  { value: 'Advisory-Only', label: 'No pooled capital · no client funds · KYC/AML' },
];

const MANIFESTO = [
  'Every firm serves the market. The Lounge serves the individual behind it. It is how Murivest describes the private standard of its practice — one desk, a few mandates at a time, and counsel that begins with your objectives rather than our inventory. There is no form to fill in and nothing to subscribe to: admission is the written mandate itself, and the mandate is the only credential the desk recognises.',
  'The name borrows from the rooms our clients already know — the clubhouse, the gallery, the table at the far end of the dining room. What we keep from those rooms is the etiquette: nothing is advertised, nothing is rushed, and no one is introduced to anyone until introductions have been earned. What we add is the underwriting — institutional discipline applied to private decisions, at every size.',
];

const HOUSE_RULES = [
  {
    title: 'Discretion',
    desc: 'Engagements are confidential by design. Names, positions and objectives are never circulated.',
  },
  {
    title: 'Introduction',
    desc: 'The desk is reached by referral, by a note from a professional adviser, or by written request. It is never reached by advertising.',
  },
  {
    title: 'Mandate',
    desc: 'Every relationship begins with written instruction and ends with documented delivery. Scope, fees and term are agreed before work begins.',
  },
];

/* Six rows of the desk — what the lounge actually arranges. */
const DESK = [
  {
    title: 'Off-Market Acquisition',
    desc: 'Trophy assets surfaced quietly and briefed to mandates before they reach the wider market — negotiated away from the listing boards, on the buyer’s side of the table alone.',
  },
  {
    title: 'Quiet Disposition',
    desc: 'A sale no one knows is happening until it closes. Controlled outreach, staged disclosure and executed NDAs — positioning done properly before a single buyer is contacted.',
  },
  {
    title: 'Family Office Counsel',
    desc: 'Real estate as the balance sheet’s longest arm — portfolio review, sequencing and allocation across generations, delivered under one written mandate.',
  },
  {
    title: 'Succession & Estate Properties',
    desc: 'Inheritance transitions, family compounds and legacy assets — valued, restructured and transferred without publicity, alongside your counsel and trustees.',
  },
  {
    title: 'Lifestyle-Linked Assets',
    desc: 'Vineyards, equestrian estates, alpine chalets and waterfront holdings — bought with the same underwriting discipline as an office tower, because the arithmetic is the same.',
  },
  {
    title: 'Residency-Linked Property',
    desc: 'Property inside citizenship- and residency-by-investment programs. We underwrite the asset; licensed advisers carry the law and the filing.',
  },
];

/* Eight courses — public, documented facts; framed honestly (no affiliations). */
const GOLF_COURSES = [
  {
    club: 'Augusta National Golf Club',
    where: 'Augusta, Georgia',
    note: 'Home of the Masters. Opened 1933; admission by invitation, to this day.',
  },
  {
    club: 'The Royal and Ancient Golf Club',
    where: 'St Andrews, Scotland',
    note: 'The home of golf since 1754. The Old Course belongs to the town; the clubhouse belongs to history.',
  },
  {
    club: 'Pine Valley Golf Club',
    where: 'Clementon, New Jersey',
    note: 'Founded 1913. Routinely called the most demanding course ever built.',
  },
  {
    club: 'Cypress Point Club',
    where: 'Pebble Beach, California',
    note: 'Alister MacKenzie, 1928. Seventeen holes of forest and dune — and the sixteenth hanging over the Pacific.',
  },
  {
    club: 'Muirfield',
    where: 'Gullane, Scotland',
    note: 'Home of the Honourable Company of Edinburgh Golfers, formed 1744 — the game’s oldest club.',
  },
  {
    club: 'Royal County Down',
    where: 'Newcastle, Northern Ireland',
    note: 'Founded 1891 beneath the Mountains of Mourne; the dunes as nature left them.',
  },
  {
    club: 'Royal Melbourne Golf Club',
    where: 'Melbourne, Australia',
    note: 'Founded 1891; MacKenzie’s sandbelt masterpiece of 1926.',
  },
  {
    club: 'Sunningdale Golf Club',
    where: 'Berkshire, England',
    note: 'Founded 1900; the Old Course running through pine and heather.',
  },
];

const GOLF_BEYOND =
  'Beyond the eight: Shinnecock Hills, National Golf Links of America, Merion, Oakmont, Turnberry — the list of greats is longer than any itinerary.';

/* Fairway-adjacent residences — communities that exist and trade. */
const FAIRWAY_RESIDENCES = [
  {
    label: 'Pebble Beach',
    where: 'California',
    desc: 'The lodges and homes along 17-Mile Drive, with two of MacKenzie’s greatest walks between them.',
  },
  {
    label: 'Isleworth',
    where: 'Windermere, Florida',
    desc: 'The Orlando enclave known to tour players and principals alike; gatehouses, lakes and championship fairways.',
  },
  {
    label: 'The Bear’s Club',
    where: 'Jupiter, Florida',
    desc: 'A Jack Nicklaus-designed community in the densest stretch of championship golf in America.',
  },
  {
    label: 'Albany',
    where: 'New Providence, The Bahamas',
    desc: 'Golf, marina and racquet inside one enclosure on the island’s north shore.',
  },
  {
    label: 'Jumeirah Golf Estates',
    where: 'Dubai',
    desc: 'The Earth and Fire courses, and the season finale played on them each November.',
  },
  {
    label: 'Fancourt',
    where: 'George, South Africa',
    desc: 'The Links, a Gary Player design, and the estates along the Garden Route behind it.',
  },
];

/* The calendar of private capital — documented, public fixtures. */
const SEASON = [
  {
    when: 'January',
    where: 'St Barths & Palm Beach',
    note: 'The Caribbean week and the Florida season open the year; the northern winter moves south.',
  },
  {
    when: 'February – March',
    where: 'Aspen & Courchevel',
    note: 'The alpine season. Chalets trade quietly between winters, never during them.',
  },
  {
    when: 'May',
    where: 'Monaco',
    note: 'Grand Prix fortnight. The Côte d’Azur shows its waterfront to the world, and viewings are held around the noise.',
  },
  {
    when: 'June',
    where: 'Royal Ascot & Art Basel',
    note: 'Berkshire and Basel in the same fortnight — the racecourse in the morning, the booth in the afternoon.',
  },
  {
    when: 'July',
    where: 'London',
    note: 'Mayfair and Belgravia before the schools break. The city season peaks, and the best houses are shown to those already in town.',
  },
  {
    when: 'August',
    where: 'Monterey Car Week',
    note: 'Pebble Beach and the Concours d’Elegance — the week the fairways fill, and the week we hold viewings along them.',
  },
  {
    when: 'September',
    where: 'Monaco Yacht Show & Lake Como',
    note: 'Berths, refits and villas on the water, in the same fortnight.',
  },
  {
    when: 'December',
    where: 'St Moritz & the Indian Ocean',
    note: 'The winter opens: chalets in the Engadin, islands in the Maldives and the Seychelles.',
  },
];

/* The other desks — the searches that begin somewhere other than a building. */
const OTHER_DESKS = [
  {
    label: 'Private Aviation',
    desc: 'The first question is flight time, not floor plan. We brief the search around the properties; operators and brokers carry the aircraft.',
  },
  {
    label: 'Yachts & Marina Berths',
    desc: 'A berth is real estate with water. We advise on the berth, the residence above it and the yard nearby.',
  },
  {
    label: 'Art, Wine & the Freeport',
    desc: 'Collecting needs storage. Geneva, Luxembourg and Singapore — we advise on the premises; specialists advise on the collection.',
  },
  {
    label: 'Citizenship & Residency',
    desc: 'Property inside investment-migration programs, underwritten as property. The law and the filing belong to licensed advisers.',
  },
  {
    label: 'Vineyards & Estates',
    desc: 'Bordeaux, Tuscany, Napa, Iberia. Working land with a house attached — bought with a farm’s arithmetic, not a villa’s.',
  },
  {
    label: 'Equestrian & Polo',
    desc: 'Wellington for the winter season; Smith’s Lawn for Sundays. The stables, the paddocks and the house behind them.',
  },
];

/* The Private Workspace — rows preserved verbatim from the homepage. */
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
    desc: 'A direct, documented line to the advisory desk. No queues, no intermediaries.',
  },
  {
    title: 'The Private Archive',
    desc: 'Executed mandates, valuations and reporting held in one authenticated place.',
  },
];

const ADMISSION = [
  {
    title: 'The Introduction',
    desc: 'By an existing client, a professional adviser, or a written request. Every request is read by the desk; none is answered by a form.',
  },
  {
    title: 'The Conversation',
    desc: 'A first meeting without paperwork — your objectives, constraints and horizon, underwritten before anything of ours is proposed. KYC/AML completed on all parties.',
  },
  {
    title: 'The Mandate',
    desc: 'Scope, fees and term agreed in writing. The Private Workspace follows: your desk, your briefings, your archive.',
  },
];

const FAQS = [
  {
    question: 'Is Murivest a members’ club?',
    answer:
      'No. Murivest is an advisory firm. The Lounge is our name for the standard of service offered to private clients — one desk, few mandates, and counsel under written mandate. There is no membership card, no dues and no gate; there is a mandate.',
  },
  {
    question: 'How is admission granted?',
    answer:
      'By introduction from an existing client or professional adviser, or by written request reviewed by the desk. KYC/AML is completed on all parties before engagement. Admission itself carries no fee; the engagement is scoped and priced in the mandate.',
  },
  {
    question: 'Is there a minimum engagement size?',
    answer:
      'There is no published minimum. The desk takes a small number of mandates at a time, and suitability is decided in conversation and in writing — not by a tariff.',
  },
  {
    question: 'Do you arrange golf club memberships?',
    answer:
      'No. The great clubs are joined the way they intend: nomination, sponsorship and waiting lists, earned on the course and in the game. Murivest sells no memberships and no introductions. We advise on the residences that line the fairways, and we time viewings around the calendar.',
  },
  {
    question: 'Are investment returns or track records shown here?',
    answer:
      'No. Murivest does not pool capital or offer securities, so there is no fund performance to display. Any figures that matter are the assets’ own — appraisals, rents, exits — documented inside a mandate, not on a page.',
  },
  {
    question: 'Does Murivest hold client funds?',
    answer:
      'No. Murivest is purely advisory: no pooled capital, no client funds held, no outcome guarantees. Clients transact through their own vehicles, with their own counsel and appropriately licensed professionals.',
  },
];

const RELATED = [
  { label: 'About the Firm', href: '/about' },
  { label: 'Commercial Real Estate Services', href: '/kenya/commercial-real-estate' },
  { label: 'Advisory Services', href: '/usa/advisory' },
  { label: 'Contact the Desk', href: '/contact' },
];

/* ─── SHARED STYLES ───────────────────────────────────────────── */
const SEASONS = 'seasons'; // The Seasons display serif — see FONT_CSS above

const SECTION_PAD = 'mx-auto max-w-[1400px] px-6 md:px-12 lg:px-16';
const PAD_Y = 'py-24 lg:py-36';
const H2 = `${SEASONS} text-3xl md:text-4xl lg:text-[2.75rem] text-[#2C2C2C] leading-[1.15] tracking-[0.005em]`;
const H2_DARK = `${SEASONS} text-3xl md:text-4xl lg:text-[2.75rem] text-[#F8F7F4] leading-[1.15] tracking-[0.005em]`;
const CARD_TITLE = `${SEASONS} text-[1.3rem] lg:text-[1.4rem] leading-[1.3] mb-3`;
const BODY = 'tnr text-[14px] leading-[1.9] text-[#5A5A5A]';
const FOCUS =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B7355] focus-visible:ring-offset-2';

const BTN_ON_DARK = `inline-flex items-center justify-center px-8 py-4 bg-[#F8F7F4] text-[#0B3D2E] text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#C9A87C] hover:text-[#17251D] transition-colors duration-500 ${FOCUS}`;
const BTN_GHOST_DARK = `inline-flex items-center justify-center px-8 py-4 border border-white/40 text-[#F8F7F4] text-[11px] tracking-[0.2em] uppercase font-medium hover:border-[#C9A87C] hover:text-[#C9A87C] transition-colors duration-500 ${FOCUS}`;
const BTN_PRIMARY = `inline-flex items-center justify-center px-8 py-4 bg-[#0B3D2E] text-[#F8F7F4] text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#8B7355] transition-colors duration-500 ${FOCUS} focus-visible:ring-offset-[#F8F7F4]`;

/* ─── LOCAL PRIMITIVES ────────────────────────────────────────── */
function Eyebrow({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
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

function TextLink({
  href,
  children,
  dark = false,
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  dark?: boolean;
  external?: boolean;
}) {
  const cls = `group inline-flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase font-medium transition-colors duration-300 ${
    dark
      ? 'text-[#C9A87C] hover:text-white'
      : 'text-[#8B7355] hover:text-[#2C2C2C]'
  }`;
  const arrow = (
    <span className="w-6 h-[1px] bg-current transition-all duration-300 group-hover:w-10" />
  );
  if (external) {
    return (
      <a href={href} className={cls}>
        <span>{children}</span>
        {arrow}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      <span>{children}</span>
      {arrow}
    </Link>
  );
}

/* ─── STRUCTURED DATA ─────────────────────────────────────────── */
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': ORG_ID,
      name: 'Murivest Group Ltd',
      alternateName: ['Murivest', 'Murivest Private Clients'],
      url: BASE,
      logo: `${BASE}/logo.png`,
      slogan: 'The Concierge of Capital',
      foundingDate: '2025',
      description: DESCRIPTION,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Nairobi',
        addressCountry: 'KE',
      },
      founder: {
        '@type': 'Person',
        name: 'Mark Muriithi',
        jobTitle: 'Founder and Chief Executive Officer',
      },
      areaServed: { '@type': 'Country', name: 'United States' },
      knowsAbout: [
        'Private client real estate advisory',
        'Family office real estate counsel',
        'Off-market trophy asset acquisition',
        'Succession and estate properties',
        'Lifestyle-linked real estate — golf, vineyard, equestrian, alpine and waterfront',
        'Citizenship- and residency-linked property programs',
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'Advisory Enquiries',
        email: 'capital@murivest.com',
        availableLanguage: ['English'],
      },
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: BASE,
      name: 'Murivest Group Ltd',
      publisher: { '@id': ORG_ID },
      inLanguage: 'en-KE',
    },
    {
      '@type': 'WebPage',
      '@id': `${URL}#webpage`,
      url: URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: 'en-KE',
      dateModified: LAST_REVIEWED,
      isPartOf: { '@id': WEBSITE_ID },
      publisher: { '@id': ORG_ID },
      mainEntity: { '@id': `${URL}#service` },
    },
    {
      '@type': 'Service',
      '@id': `${URL}#service`,
      name: 'Private Client Advisory — The Private Client Lounge',
      serviceType:
        'Private client real estate advisory for principals and family offices, by introduction and under written mandate',
      description:
        'Off-market trophy assets, quiet dispositions, family office counsel, succession and estate properties, lifestyle-linked real estate and residency-linked property — delivered advisory-only under written mandate.',
      url: URL,
      provider: { '@id': ORG_ID },
      areaServed: { '@type': 'Country', name: 'United States' },
      audience: {
        '@type': 'Audience',
        audienceType: 'Principals, family offices and their advisers',
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${URL}#faq`,
      mainEntity: FAQS.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
  ],
};

/* ─── MAIN PAGE ───────────────────────────────────────────────── */
export default function PrivateClientLounge() {
  return (
    <main
      className={`${jost.className} bg-[#F8F7F4] text-[#2C2C2C] antialiased selection:bg-[#8B7355]/20`}
    >
      {/* NON-GOOGLE FONTS + HERO MOTION */}
      <style dangerouslySetInnerHTML={{ __html: HERO_CSS }} />
      <style dangerouslySetInnerHTML={{ __html: FONT_CSS }} />

      {/* SCHEMA.ORG */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
        }}
      />

      {/* ═══════════════════════════════════════════════════════════
          HERO — Cinzel wordmark + H1, the only Cinzel use.
          A title card, not a gate: no password, no form.
      ═══════════════════════════════════════════════════════════ */}
      <section className="relative flex min-h-[92svh] w-full flex-col overflow-hidden bg-[#17251D]">
        <Image
          src="/images/hero.jpg"
          alt="The quiet rooms of the Murivest Private Client Lounge"
          fill
          priority
          quality={85}
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#17251D]/85 via-[#17251D]/55 to-[#17251D]/95" />

        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pt-[8svh] text-center text-white">
          <div className="hero-reveal inline-flex flex-col items-center drop-shadow-[0_1px_8px_rgba(0,0,0,0.25)]">
            <p
              className={`${cinzel.className} pl-[0.1em] text-sm font-normal uppercase leading-none tracking-[0.1em] sm:text-base`}
            >
              Murivest
            </p>
            <div className="mt-2 h-px w-40 bg-[#C9A87C]/80" />
            <p
              className={`${jost.className} mt-2 pl-[0.5em] text-[9px] font-light uppercase tracking-[0.5em] text-white/80 sm:text-[10px]`}
            >
              Private Clients
            </p>
          </div>

          <h1
            className={`${cinzel.className} hero-reveal mt-16 max-w-3xl text-3xl leading-[1.2] tracking-[0.01em] text-[#F8F7F4] sm:text-4xl md:text-5xl lg:text-[3.25rem]`}
          >
            The Private Client Lounge.
          </h1>

          <p
            className={`${SEASONS} italic hero-reveal mt-6 text-lg text-[#C9A87C] sm:text-xl md:text-2xl`}
          >
            By introduction. By appointment. Under mandate.
          </p>

          <p className="hero-reveal-delayed tnr mt-7 max-w-2xl text-[15px] leading-[1.9] text-white/80">
            The private standard of the Murivest practice: off-market trophy
            assets, family office counsel and lifestyle-linked real estate,
            arranged by a single desk for a few mandates at a time. There is no
            form below and nothing to subscribe to — admission is the written
            mandate itself.
          </p>

          <div className="hero-reveal-delayed mt-10 flex flex-col gap-4 sm:flex-row">
            <Link href="/contact" className={BTN_ON_DARK}>
              Request an Introduction
            </Link>
            <a
              href="https://investors.murivest.com"
              className={BTN_GHOST_DARK}
            >
              Enter the Workspace
            </a>
          </div>

          <p className="hero-reveal-delayed mt-8 text-[10px] tracking-[0.3em] uppercase text-white/50">
            Advisory-only · Written mandate · No pooled capital · KYC/AML verified
          </p>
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
          AT A GLANCE
      ═══════════════════════════════════════════════════════════ */}
      <section
        aria-label="The Private Client Lounge at a glance"
        className="border-b border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]"
      >
        <div className={`${SECTION_PAD} py-16 lg:py-20`}>
          <dl className="grid grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-12">
            {KEY_FACTS.map((f) => (
              <div
                key={f.label}
                className="text-center lg:border-l lg:border-[#E5E2DC] lg:pl-8 lg:text-left lg:first:border-l-0 lg:first:pl-0"
              >
                <dt className={`${SEASONS} mb-2 text-2xl leading-[1.3] text-[#2C2C2C] sm:text-[1.7rem] md:text-3xl`}>
                  {f.value}
                </dt>
                <dd className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#5A5A5A]">
                  {f.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          THE HOUSE — manifesto + house rules
      ═══════════════════════════════════════════════════════════ */}
      <section className="bg-[#17251D] text-[#F8F7F4]">
        <div className={`${SECTION_PAD} ${PAD_Y}`}>
          <Eyebrow light>The House</Eyebrow>
          <h2 className={`${H2_DARK} max-w-4xl`}>
            The quiet room off the{' '}
            <em className="italic text-[#C9A87C]">lobby</em>.
          </h2>

          <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
            <div className="lg:col-span-7">
              {MANIFESTO.map((p, i) => (
                <p key={i} className="tnr mb-6 text-[14px] leading-[1.95] text-white/75">
                  {p}
                </p>
              ))}
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
              <div className="divide-y divide-white/10">
                {HOUSE_RULES.map((r) => (
                  <div key={r.title} className="py-6 first:pt-0 last:pb-0">
                    <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#C9A87C]">
                      {r.title}
                    </p>
                    <p className="tnr mt-3 text-[13px] leading-[1.85] text-white/60">
                      {r.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          THE DESK — what the lounge arranges (numbered index)
      ═══════════════════════════════════════════════════════════ */}
      <section id="desk" className="scroll-mt-24 border-b border-[#E5E2DC] bg-white text-[#2C2C2C]">
        <div className={`${SECTION_PAD} ${PAD_Y}`}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-16">
            <div className="lg:col-span-7">
              <Eyebrow>The Desk</Eyebrow>
              <h2 className={H2}>Six instructions the desk answers.</h2>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className={BODY}>
                Every instruction is one of six kinds. Each begins with the same
                question — what outcome, by when, and who else is at the table —
                and each is answered under one written mandate.
              </p>
            </div>
          </div>

          <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#E5E2DC] border border-[#E5E2DC]">
            {DESK.map((d, i) => (
              <li key={d.title} className="bg-[#F8F7F4] p-8 lg:p-10">
                <p className={`${SEASONS} text-4xl text-[#8B7355] mb-6`}>
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className={`${CARD_TITLE} text-[#2C2C2C]`}>{d.title}</h3>
                <p className="tnr text-[13.5px] leading-[1.8] text-[#5A5A5A]">
                  {d.desc}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          THE GOLF PORTFOLIO — eight great courses + fairway residences
      ═══════════════════════════════════════════════════════════ */}
      <section id="golf" className="scroll-mt-24 border-b border-[#E5E2DC] bg-[#F8F7F4]">
        <div className={`${SECTION_PAD} ${PAD_Y}`}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24">
            <div className="lg:col-span-4">
              <Eyebrow>The Golf Portfolio</Eyebrow>
              <h2 className={H2}>Eight courses. One game.</h2>
              <p className={`${BODY} mt-8`}>
                Golf is where much of private capital actually talks — four
                hours, no telephones, and a result nobody can edit. The courses
                below are the game’s recognized rooms, and the real estate
                beside them is the part we advise on.
              </p>
              <p className="tnr mt-4 text-[14px] leading-[1.9] text-[#5A5A5A]">
                {GOLF_BEYOND}
              </p>
              <div className="mt-8 hidden lg:block w-16 h-[1px] bg-[#E5E2DC]" />
            </div>

            <div className="lg:col-span-8">
              {GOLF_COURSES.map((g, i) => (
                <div
                  key={g.club}
                  className="group grid gap-2 border-t border-[#E5E2DC] py-8 sm:grid-cols-12 sm:gap-8 first:border-t-0 first:pt-0"
                >
                  <p className={`${SEASONS} text-[15px] text-[#8B7355] sm:col-span-1`}>
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <div className="sm:col-span-5">
                    <h3
                      className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8B7355] md:text-2xl`}
                    >
                      {g.club}
                    </h3>
                    <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]">
                      {g.where}
                    </p>
                  </div>
                  <p className="tnr text-[14px] leading-[1.8] text-[#5A5A5A] sm:col-span-6">
                    {g.note}
                  </p>
                </div>
              ))}

              {/* Honest note on membership */}
              <div className="mt-12 border border-[#E5E2DC] bg-white p-8 lg:p-10">
                <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-[#8B7355]">
                  On Membership
                </p>
                <p className="tnr mt-4 max-w-3xl text-[14px] leading-[1.9] text-[#5A5A5A]">
                  The great clubs are joined the way they intend — nomination,
                  sponsorship, waiting lists, and a game played well over years.
                  Murivest sells no memberships and brokers no introductions to
                  them. What we advise on is the ground beside the course: the
                  residences, the estates and the viewings timed between the
                  season’s fixtures.
                </p>
              </div>
            </div>
          </div>

          {/* Fairway-adjacent residences */}
          <div className="mt-20 border-t border-[#E5E2DC] pt-16">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-24">
              <div className="lg:col-span-4">
                <Eyebrow>Fairway Residences</Eyebrow>
                <h3 className={`${H2} !text-3xl`}>
                  Homes that trade by the&nbsp;course.
                </h3>
                <p className={`${BODY} mt-8`}>
                  Six communities where the house and the course trade
                  together. Each is underwritten like any other asset — title,
                  community covenants, exit — before the fairway ever enters the
                  conversation.
                </p>
              </div>
              <div className="lg:col-span-8">
                {FAIRWAY_RESIDENCES.map((r) => (
                  <div
                    key={r.label}
                    className="grid gap-2 border-t border-[#E5E2DC] py-7 sm:grid-cols-12 sm:gap-8 first:border-t-0 first:pt-0"
                  >
                    <div className="sm:col-span-5">
                      <p
                        className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}
                      >
                        {r.label}
                      </p>
                      <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]">
                        {r.where}
                      </p>
                    </div>
                    <p className="tnr text-[14px] leading-[1.8] text-[#5A5A5A] sm:col-span-7">
                      {r.desc}
                    </p>
                  </div>
                ))}
                <div className="border-t border-[#E5E2DC] pt-8">
                  <TextLink href="/contact">Bring a Course to the Desk</TextLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          MID-PAGE CTA
      ═══════════════════════════════════════════════════════════ */}
      <section className="bg-[#17251D] text-white">
        <div className={`${SECTION_PAD} flex flex-col justify-between gap-8 py-16 lg:items-center lg:py-20 md:flex-row`}>
          <p className={`${SEASONS} max-w-2xl text-2xl leading-[1.4] text-[#F8F7F4] md:text-3xl`}>
            The game is the network.{' '}
            <span className="text-[#C9A87C]">The ground beside it is the asset.</span>
          </p>
          <Link href="/contact" className={`${BTN_ON_DARK} shrink-0`}>
            Request an Introduction
          </Link>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          THE SEASON — the calendar private capital keeps
      ═══════════════════════════════════════════════════════════ */}
      <section id="season" className="scroll-mt-24 border-b border-[#E5E2DC] bg-white">
        <div className={`${SECTION_PAD} ${PAD_Y}`}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-16">
            <div className="lg:col-span-7">
              <Eyebrow>The Season</Eyebrow>
              <h2 className={H2}>The calendar private capital keeps.</h2>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className={BODY}>
                The searches arrive by season — a villa before Basel, a view
                around Monaco in May, a compound near Aspen by December. We read
                the same calendar, and we position viewings, quiet meetings and
                briefings around it.
              </p>
            </div>
          </div>

          <ol className="grid gap-px border border-[#E5E2DC] bg-[#E5E2DC] md:grid-cols-2">
            {SEASON.map((s) => (
              <li key={s.when} className="bg-[#F8F7F4] p-8 lg:p-10">
                <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#8B7355]">
                  {s.when}
                </p>
                <h3 className={`${SEASONS} mt-3 text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                  {s.where}
                </h3>
                <p className="tnr mt-3 text-[13.5px] leading-[1.8] text-[#5A5A5A]">
                  {s.note}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          THE OTHER DESKS — searches beyond real estate
      ═══════════════════════════════════════════════════════════ */}
      <section id="desks" className="scroll-mt-24 border-b border-[#E5E2DC] bg-[#F8F7F4]">
        <div className={`${SECTION_PAD} ${PAD_Y}`}>
          <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
            <div className="lg:col-span-4">
              <Eyebrow>The Other Desks</Eyebrow>
              <h2 className={H2}>
                The searches rarely begin with a building.
              </h2>
              <p className={`${BODY} mt-8`}>
                Flight time before floor plan; a berth before a marina; storage
                before a collection; a passport before a portfolio. We answer
                the property side of each search and coordinate the rest with
                vetted specialists — one desk, one accountable instruction.
              </p>
              <div className="mt-8 hidden lg:block w-16 h-[1px] bg-[#E5E2DC]" />
            </div>

            <div className="lg:col-span-8">
              {OTHER_DESKS.map((d) => (
                <div
                  key={d.label}
                  className="group flex flex-col gap-2 border-t border-[#E5E2DC] py-8 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8 first:border-t-0 first:pt-0"
                >
                  <h3 className="sm:max-w-xs">
                    <span
                      className={`${SEASONS} text-2xl text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8B7355]`}
                    >
                      {d.label}
                    </span>
                  </h3>
                  <p className="tnr text-[14px] leading-[1.75] text-[#5A5A5A] sm:max-w-md">
                    {d.desc}
                  </p>
                </div>
              ))}
              <div className="border-t border-[#E5E2DC] pt-8">
                <TextLink href="/contact">Ask the Desk Something Else</TextLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          THE PRIVATE WORKSPACE — investors.murivest.com + PWA install
      ═══════════════════════════════════════════════════════════ */}
      <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
        <div className={`${SECTION_PAD} ${PAD_Y}`}>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <Eyebrow>investors.murivest.com</Eyebrow>
              <h2 className={H2}>The Private Workspace.</h2>
            </div>
            <p className={`${BODY} max-w-md lg:pb-2 lg:text-right`}>
              A dedicated digital office for the firm&apos;s private clients —
              held to the same discretion as the advisory itself.
            </p>
          </div>

          {/* Entrance panel */}
          <div className="mt-14 border border-[#17251D]/40 bg-[#17251D] text-[#F8F7F4]">
            <div className="grid lg:grid-cols-12">
              {/* Left — what is inside */}
              <div className="p-8 md:p-12 lg:col-span-7 lg:border-r lg:border-white/10 lg:p-14">
                <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-[#C9A87C]">
                  Inside the Workspace
                </p>
                <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
                  {WORKSPACE_ROWS.map((row) => (
                    <div key={row.title} className="grid gap-2 py-6 sm:grid-cols-12 sm:gap-6">
                      <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#F8F7F4] sm:col-span-5">
                        {row.title}
                      </p>
                      <p className="tnr text-[13px] leading-[1.8] text-white/60 sm:col-span-7">
                        {row.desc}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="mt-8 text-[10px] uppercase tracking-[0.3em] text-white/40">
                  Advisory-only engagement · No pooled capital · Written mandate · KYC/AML verified
                </p>
              </div>

              {/* Right — the entrance */}
              <div className="flex flex-col p-8 md:p-12 lg:col-span-5 lg:p-14">
                <div>
                  <p className={`${SEASONS} text-lg tracking-[0.18em] text-[#F8F7F4]`}>
                    MURIVEST
                  </p>
                  <div className="mt-1 h-px w-full bg-[#C9A87C]/60" aria-hidden="true" />
                  <p className="mt-2 text-[8px] font-light uppercase tracking-[0.5em] text-white/50">
                    Private Clients
                  </p>
                </div>

                <p className="tnr mt-8 text-[14px] leading-[1.9] text-white/70">
                  Enter with your client credentials, or request admission on
                  behalf of a principal or family office.
                </p>

                <div className="mt-8 flex flex-col gap-4">
                  <a href="https://investors.murivest.com" className={BTN_ON_DARK}>
                    Enter the Workspace
                  </a>
                  <a href="https://investors.murivest.com/register" className={BTN_GHOST_DARK}>
                    Request Admission
                  </a>
                </div>

                {/* The Private Investor application — PWA install */}
                <div className="mt-12 border-t border-white/10 pt-8">
                  <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-white/70">
                    The Private Investor Application
                  </p>
                  <div className="mt-4">
                    <InstallAppButton tone="dark" />
                  </div>
                  <p className="tnr mt-4 text-[12px] leading-[1.8] text-white/50">
                    Install the private application on this phone or desktop — a
                    full-screen workspace whose desk notifications reach you even
                    when it is closed. On iPhone, the button opens Add to Home
                    Screen instructions.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-8 text-[10px] uppercase tracking-[0.3em] text-[#5A5A5A]">
            Admission follows a written mandate · Accounts for principals, family offices and their nominated representatives
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          ADMISSION — three steps
      ═══════════════════════════════════════════════════════════ */}
      <section id="admission" className="scroll-mt-24 border-t border-[#E5E2DC] bg-white">
        <div className={`${SECTION_PAD} ${PAD_Y}`}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-16">
            <div className="lg:col-span-7">
              <Eyebrow>Admission</Eyebrow>
              <h2 className={H2}>Three steps. No gate.</h2>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className={BODY}>
                Nothing on this page is locked, because nothing on this page is
                the service. The service begins when the mandate does.
              </p>
            </div>
          </div>

          <div className="grid gap-px border border-[#E5E2DC] bg-[#E5E2DC] lg:grid-cols-3">
            {ADMISSION.map((a, i) => (
              <article key={a.title} className="bg-[#F8F7F4] p-8 lg:p-10">
                <p className={`${SEASONS} text-4xl text-[#8B7355] mb-6`}>
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className={`${CARD_TITLE} text-[#2C2C2C]`}>{a.title}</h3>
                <p className="tnr text-[13.5px] leading-[1.8] text-[#5A5A5A]">
                  {a.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          FAQ
      ═══════════════════════════════════════════════════════════ */}
      <section id="faq" className="scroll-mt-24 border-t border-[#E5E2DC] bg-[#F8F7F4]">
        <div className={`${SECTION_PAD} ${PAD_Y}`}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24">
            <div className="lg:col-span-4">
              <Eyebrow>Lounge Enquiries</Eyebrow>
              <h2 className={`${H2} mb-6`}>
                The private client practice: frequently asked questions
              </h2>
              <p className="tnr text-[14px] leading-[1.8] text-[#5A5A5A]">
                What the Lounge is, how admission works and where the service
                ends.
              </p>
            </div>

            <div className="lg:col-span-8">
              {FAQS.map((faq) => (
                <details key={faq.question} className="group border-b border-[#E5E2DC] py-6">
                  <summary
                    className={`list-none flex cursor-pointer items-start justify-between gap-4 [&::-webkit-details-marker]:hidden ${FOCUS}`}
                  >
                    <span
                      className={`${SEASONS} text-[17px] md:text-[18px] text-[#2C2C2C] leading-snug transition-colors duration-300 group-hover:text-[#8B7355]`}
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
          RELATED & NOTICE
      ═══════════════════════════════════════════════════════════ */}
      <section className="border-t border-[#E5E2DC] bg-white">
        <div className={`${SECTION_PAD} py-16 lg:py-24`}>
          <div className="grid gap-12 md:grid-cols-2 lg:gap-24">
            <div>
              <p className="mb-6 text-[10px] font-medium uppercase tracking-[0.35em] text-[#8B7355]">
                Continue Reading
              </p>
              <ul className="space-y-4">
                {RELATED.map((r) => (
                  <li key={r.href}>
                    <TextLink href={r.href}>{r.label}</TextLink>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-6 text-[10px] font-medium uppercase tracking-[0.35em] text-[#8B7355]">
                Important Notice
              </p>
              <p className="tnr text-[12px] leading-[1.8] text-[#5A5A5A]">
                Murivest provides advisory services only. It is not a tax
                adviser, law firm, immigration adviser, securities broker or
                licensed real estate broker, and it sells no club memberships
                or introductions to them; golf clubs, residences and specialist
                services described on this page are named for context, and any
                transaction is executed by appropriately licensed professionals
                and institutions. Private client engagements proceed under
                written mandate with KYC/AML completed on all parties; Murivest
                does not pool capital, hold client funds, offer securities or
                display performance data. Club admissions, residency approvals
                and transaction outcomes depend on third parties and market
                conditions, and no outcome is guaranteed. This page is general
                information and not tax, legal or investment advice.
              </p>
              <p className="tnr mt-4 text-[11px] italic text-[#5A5A5A]/70">
                Last reviewed <time dateTime={LAST_REVIEWED}>21 November 2026</time>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          CLOSING CTA
      ═══════════════════════════════════════════════════════════ */}
      <section className="bg-[#17251D] text-white">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-24 lg:py-32 text-center">
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-[1px] w-8 bg-[#C9A87C]" />
            <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-[#C9A87C]">
              The Investor Suite
            </p>
            <span className="h-[1px] w-8 bg-[#C9A87C]" />
          </div>
          <h2
            className={`${SEASONS} mx-auto max-w-3xl text-3xl leading-[1.2] text-[#F8F7F4] md:text-4xl lg:text-[2.75rem]`}
          >
            Write to the desk. We will read it ourselves.
          </h2>
          <p className="tnr mx-auto mt-8 max-w-2xl text-[14px] leading-[1.9] text-white/70">
            A referral from an existing client, a note from your adviser, or a
            letter of your own — every request is read by the desk, and every
            reply comes from it. Then, if the fit is right, the mandate: in
            writing, scoped properly, and quiet from the first line.
          </p>
          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/contact" className={BTN_ON_DARK}>
              Request an Introduction
            </Link>
            <a href="https://investors.murivest.com" className={BTN_GHOST_DARK}>
              Enter the Investor Suite
            </a>
          </div>
          <p className="mt-10 text-[10px] uppercase tracking-[0.35em] text-white/40">
            Murivest — The Concierge of Capital
          </p>
        </div>
      </section>
    </main>
  );
}