import type { Metadata } from 'next';
import Link from 'next/link';
import { Jost } from '@/lib/fonts';

const jost = Jost({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' });

const SITE_URL = 'https://murivest.com';
const PAGE_PATH = '/united-kingdom/sell/retail-investment';
const PAGE_NAME = 'Selling retail investment property in the United Kingdom';

export const metadata: Metadata = {
  title: 'Selling Retail Investment Property in the United Kingdom | Murivest United Kingdom',
  description: 'Retail investment disposals in the United Kingdom — reading the trade behind the rent, preparing the income record and marketing to qualified buyers.',
  alternates: { canonical: 'https://murivest.com/united-kingdom/sell/retail-investment' },
  openGraph: {
    title: 'Selling Retail Investment Property in the United Kingdom | Murivest United Kingdom',
    description: 'Retail investment disposals in the United Kingdom — reading the trade behind the rent, preparing the income record and marketing to qualified buyers.',
    url: 'https://murivest.com/united-kingdom/sell/retail-investment',
    type: 'website',
    siteName: 'Murivest United Kingdom',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Selling Retail Investment Property in the United Kingdom | Murivest United Kingdom',
    description: 'Retail investment disposals in the United Kingdom — reading the trade behind the rent, preparing the income record and marketing to qualified buyers.',
  },
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', name: 'Murivest Group Ltd', url: SITE_URL, slogan: 'Principal Intelligence in Institutional Real Estate' },
    { '@type': 'WebPage', name: PAGE_NAME, url: `${SITE_URL}${PAGE_PATH}` },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'United Kingdom', item: `${SITE_URL}/united-kingdom` },
      { '@type': 'ListItem', position: 3, name: 'Sell', item: `${SITE_URL}/united-kingdom/sell` },
      { '@type': 'ListItem', position: 4, name: PAGE_NAME, item: `${SITE_URL}${PAGE_PATH}` },
    ] },
    { '@type': 'FAQPage', mainEntity: [
      { '@type': 'Question', name: 'How is retail investment priced when trade is uncertain?', acceptedAnswer: { '@type': 'Answer', text: 'The evidence is read more carefully, not abandoned. Comparables, the covenant record of the tenants in place, the terms certain in the leases and the costs of running the scheme are all examined, and the guidance states which of them it relies on and why. Where trade evidence is shared — turnover rents make some of it contractual — it enters the analysis labelled and dated. The output is a view with its assumptions attached, not a promise; nothing about a retail income is guaranteed.' } },
      { '@type': 'Question', name: 'How are void units handled in a sale?', acceptedAnswer: { '@type': 'Answer', text: 'Openly. Voids are stated in the particulars with the costs they carry, because a buyer will find them in due diligence and price them anyway — the only question is whether they are found early, when the process absorbs it, or late, when it does not. A void unit also changes the buyer pool for a scheme: an investor reads it against the income, while an occupier or a value-add buyer may read the same space as an entry. Positioning decides which audience leads.' } },
      { '@type': 'Question', name: 'What are turnover rents, and how do they affect a sale?', acceptedAnswer: { '@type': 'Answer', text: 'A turnover rent is a lease provision under which part of the rent is calculated from the tenant’s trading figures rather than fixed for the whole term. For a seller it means the income has a contractual link to the trade behind it: stronger trade supports the rent, weaker trade reduces it. Buyers read the trading evidence those leases produce — which is one reason retail records are prepared carefully — and price the lease accordingly. Where a schedule mixes fixed and turnover elements, the two are kept distinct in the analysis.' } },
      { '@type': 'Question', name: 'What slows a retail disposal?', acceptedAnswer: { '@type': 'Answer', text: 'Covenant questions that cannot be closed, leases with breaks falling due inside the buyer’s horizon, voids whose costs have not been stated, and centre or service charge accounts that will not reconcile. Title matters can slow a scheme sale — management transfers, consents and the boundaries between units — and they are examined in preparation rather than in due diligence. None of these prevents a sale; each of them, found late, costs time and price.' } },
    ] },
  ],
};

const STYLE_BLOCK = `
  :root {
    --charcoal: #2C2C2C;
    --ivory: #F8F7F4;
    --brass: #8B7355;
    --grey: #5A5A5A;
    --hairline: #E5E2DC;
    --white: #FFFFFF;
  }
  .m-charcoal { color: var(--charcoal); }
  .bg-[#0B3D2E] { background-color: var(--charcoal); }
  .m-brass { color: var(--brass); }
  .m-brass-bg { background-color: var(--brass); }
  .m-ivory { color: var(--ivory); }
  .m-ivory-bg { background-color: var(--ivory); }
  .m-cream-dark-bg { background-color: #F5F4F0; }
  .m-grey { color: var(--grey); }
  .m-hairline { border-color: var(--hairline); }
  .font-serif {
    font-family: 'Playfair Display', 'Cormorant Garamond', 'Libre Baskerville', Georgia, 'Times New Roman', serif;
  }
  .font-sans {
    font-family: 'Montserrat', 'Inter', 'Helvetica Neue', Arial, sans-serif;
  }

  .eyebrow {
    font-family: 'Montserrat', 'Inter', 'Helvetica Neue', Arial, sans-serif;
    font-size: 0.75rem;
    font-weight: 500;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--brass);
    margin-bottom: 1rem;
    display: block;
  }

  .hover-lift {
    transition: box-shadow 0.4s ease, transform 0.4s ease, border-color 0.4s ease;
  }
  .hover-lift:hover {
    box-shadow: 0 16px 48px rgba(44, 44, 44, 0.06);
    transform: translateY(-3px);
    border-color: var(--brass);
  }

  .market-cell {
    transition: background-color 0.3s ease;
  }
  .market-cell:hover {
    background-color: rgba(255, 255, 255, 0.04);
  }

  .investor-cell {
    transition: background-color 0.3s ease, border-color 0.3s ease;
  }
  .investor-cell:hover {
    background-color: rgba(248, 247, 244, 0.04);
    border-color: rgba(139, 115, 85, 0.4);
  }

  .link-hover {
    transition: color 0.3s ease;
  }
  .link-hover:hover {
    color: var(--brass);
  }

  .footer-link {
    color: rgba(248, 247, 244, 0.6);
    transition: color 0.3s ease;
    text-decoration: none;
    font-size: 0.8rem;
  }
  .footer-link:hover {
    color: var(--ivory);
  }

  .leadership-card {
    transition: transform 0.4s ease, box-shadow 0.4s ease, border-color 0.4s ease;
  }
  .leadership-card:hover {
    transform: translateY(-3px);
    box-shadow: 0 16px 48px rgba(44, 44, 44, 0.06);
    border-color: var(--brass);
  }
`;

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

const HERO_CSS = `
@keyframes mrFadeUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
.hero-reveal { animation: mrFadeUp .9s cubic-bezier(.25,.1,.25,1) .05s both; }
.hero-reveal-delayed { animation: mrFadeUp .9s cubic-bezier(.25,.1,.25,1) .3s both; }
@keyframes mrCue { 0%, 100% { opacity: .35; transform: scaleY(.45); } 50% { opacity: 1; transform: scaleY(1); } }
.mr-cue { animation: mrCue 2.6s ease-in-out infinite; transform-origin: top; }
@media (prefers-reduced-motion: reduce) {
  .hero-reveal, .hero-reveal-delayed, .mr-cue { animation: none; }
}
details > summary::-webkit-details-marker { display: none; }
`;

/* ─── SHARED STYLES ───────────────────────────────────────────── */
const SEASONS = 'seasons';

const SECTION_PAD = 'mx-auto max-w-[1400px] px-6 md:px-12 lg:px-16';
const H2 = `${SEASONS} text-3xl md:text-4xl lg:text-[2.75rem] text-[#2C2C2C] leading-[1.15] tracking-[0.005em]`;
const H2_DARK = `${SEASONS} text-3xl md:text-4xl lg:text-[2.75rem] text-[#F8F7F4] leading-[1.15] tracking-[0.005em]`;
const BODY = 'tnr text-[14px] leading-[1.9] text-[#5A5A5A]';
const FOCUS =
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B7355] focus-visible:ring-offset-2';

const BTN_ON_DARK = `inline-flex items-center justify-center px-8 py-4 bg-[#F8F7F4] text-[#0B3D2E] text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#C9A87C] hover:text-[#17251D] transition-colors duration-500 ${FOCUS}`;
const BTN_GHOST_DARK = `inline-flex items-center justify-center px-8 py-4 border border-white/40 text-[#F8F7F4] text-[11px] tracking-[0.2em] uppercase font-medium hover:border-[#C9A87C] hover:text-[#C9A87C] transition-colors duration-500 ${FOCUS}`;

const H1 = `${SEASONS} text-[2.1rem] leading-[1.12] tracking-[0.005em] text-[#F8F7F4] md:text-5xl lg:text-[3.4rem]`;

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

function CellCard({
  tag,
  title,
  desc,
  href,
}: {
  tag: string;
  title: string;
  desc: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className={`group block bg-white p-8 transition-colors duration-500 hover:bg-[#F8F7F4] lg:p-10 ${FOCUS}`}
    >
      <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]">
        {tag}
      </p>
      <h3
        className={`${SEASONS} mt-4 mb-4 text-[1.15rem] leading-[1.3] text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8B7355]`}
      >
        {title}
      </h3>
      <p className="tnr mb-6 text-[13px] leading-[1.8] text-[#5A5A5A]">{desc}</p>
      <span className="group/link inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.2em] text-[#8B7355]/80 transition-colors duration-300 hover:text-[#8B7355]">
        <span>Read More</span>
        <span className="h-[1px] w-4 bg-current transition-all duration-300 group-hover/link:w-8" />
      </span>
    </Link>
  );
}

/* ─── PAGE CONTENT ────────────────────────────────────────────── */
const PRINCIPLES: { title: string; desc: string }[] = [
  {
    title: 'Trade first',
    desc: 'Retail rent is an outcome of the trade behind it — a shop pays its rent out of what it sells.',
  },
  {
    title: 'Terms certain',
    desc: 'Retail leases are read for their terms certain and their flexibility.',
  },
  {
    title: 'Covenant on evidence',
    desc: 'A familiar name is not a covenant until the documents support it.',
  },
  {
    title: 'Costs with the income',
    desc: 'In centres and parades these costs are inseparable from the income, because the buyer inherits both at completion.',
  },
];

const RELATED: { tag: string; title: string; desc: string; href: string }[] = [
  {
    tag: 'Sell section',
    title: 'Commercial property',
    desc: 'The sale process for general commercial assets, from preparation to completion.',
    href: '/united-kingdom/sell/commercial-property',
  },
  {
    tag: 'Sell section',
    title: 'Investment property',
    desc: 'Selling income-producing assets — covenant, income verification and investor marketing.',
    href: '/united-kingdom/sell/investment-property',
  },
  {
    tag: 'Sell section',
    title: 'Office building',
    desc: 'Office disposals, led by specification, occupancy and the lease schedule.',
    href: '/united-kingdom/sell/office-building',
  },
  {
    tag: 'Sectors',
    title: 'Retail sector',
    desc: 'The retail building types of the United Kingdom, described in detail.',
    href: '/united-kingdom/sectors/retail',
  },
  {
    tag: 'Rent',
    title: 'Renting retail',
    desc: 'The occupier’s side of the retail market — units, terms and trading premises.',
    href: '/united-kingdom/rent/retail',
  },
  {
    tag: 'Invest',
    title: 'Retail investment',
    desc: 'How retail income is analysed from the buyer’s side of the transaction.',
    href: '/united-kingdom/invest/retail-investment',
  },
  {
    tag: 'Sell section',
    title: 'Submit property',
    desc: 'The first, uncommitted step: submit an asset for disposal consideration.',
    href: '/united-kingdom/sell/submit-property',
  },
  {
    tag: 'Sell section',
    title: 'Confidential consultation',
    desc: 'A private conversation before any instruction, without obligation on either side.',
    href: '/united-kingdom/sell/confidential-consultation',
  },
];

const FAQS = [
  {
    question: 'How is retail investment priced when trade is uncertain?',
    answer:
      'The evidence is read more carefully, not abandoned. Comparables, the covenant record of the tenants in place, the terms certain in the leases and the costs of running the scheme are all examined, and the guidance states which of them it relies on and why. Where trade evidence is shared — turnover rents make some of it contractual — it enters the analysis labelled and dated. The output is a view with its assumptions attached, not a promise; nothing about a retail income is guaranteed.',
  },
  {
    question: 'How are void units handled in a sale?',
    answer:
      'Openly. Voids are stated in the particulars with the costs they carry, because a buyer will find them in due diligence and price them anyway — the only question is whether they are found early, when the process absorbs it, or late, when it does not. A void unit also changes the buyer pool for a scheme: an investor reads it against the income, while an occupier or a value-add buyer may read the same space as an entry. Positioning decides which audience leads.',
  },
  {
    question: 'What are turnover rents, and how do they affect a sale?',
    answer:
      'A turnover rent is a lease provision under which part of the rent is calculated from the tenant’s trading figures rather than fixed for the whole term. For a seller it means the income has a contractual link to the trade behind it: stronger trade supports the rent, weaker trade reduces it. Buyers read the trading evidence those leases produce — which is one reason retail records are prepared carefully — and price the lease accordingly. Where a schedule mixes fixed and turnover elements, the two are kept distinct in the analysis.',
  },
  {
    question: 'What slows a retail disposal?',
    answer:
      'Covenant questions that cannot be closed, leases with breaks falling due inside the buyer’s horizon, voids whose costs have not been stated, and centre or service charge accounts that will not reconcile. Title matters can slow a scheme sale — management transfers, consents and the boundaries between units — and they are examined in preparation rather than in due diligence. None of these prevents a sale; each of them, found late, costs time and price.',
  },
];

export default function SellRetailInvestmentPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <style>{STYLE_BLOCK}</style>
      <style>{FONT_CSS}</style>
      <style>{HERO_CSS}</style>
      <main className="m-ivory-bg">
        {/* ═════════════════════════════════════════════════════════
            PAGE HERO
        ═════════════════════════════════════════════════════════ */}
        <section className="relative overflow-hidden bg-[#17251D]">
          <div
            className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/30"
            aria-hidden="true"
          />
          <div className={`${SECTION_PAD} relative py-20 lg:py-28`}>
            <nav
              aria-label="Breadcrumb"
              className={`${jost.className} mb-10 flex flex-wrap items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-white/50`}
            >
              <Link
                href="/united-kingdom"
                className="transition-colors duration-300 hover:text-[#C9A87C]"
              >
                United Kingdom
              </Link>
              <span aria-hidden="true" className="h-px w-5 bg-white/25" />
              <Link
                href="/united-kingdom/sell"
                className="transition-colors duration-300 hover:text-[#C9A87C]"
              >
                Sell
              </Link>
              <span aria-hidden="true" className="h-px w-5 bg-white/25" />
              <span className="text-white/80">Retail investment</span>
            </nav>
            <div className="hero-reveal max-w-3xl">
              <Eyebrow light>United Kingdom — Sell</Eyebrow>
              <h1 className={H1}>Selling retail investment property in the United Kingdom</h1>
              <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
              <p className="tnr mt-6 max-w-2xl text-[15px] leading-[1.9] text-white/70">
                Selling retail investment property means selling rent that follows trade:
                high-street units, shopping centres, retail parks and standalone trading
                premises, priced on the durability of the businesses behind the leases. Buyers
                read the trade and the terms before they read the price.
              </p>
            </div>
            <div className="hero-reveal-delayed mt-10 flex flex-wrap gap-4">
              <Link href="/united-kingdom/sell/submit-property" className={BTN_ON_DARK}>
                Submit a property for consideration
              </Link>
              <Link href="/united-kingdom/sectors/retail" className={BTN_GHOST_DARK}>
                Explore the retail sector
              </Link>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            DARK MANIFESTO — owner-side principles
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-white/10 bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <Eyebrow light>The trade behind the rent</Eyebrow>
            <h2 className={`${H2_DARK} max-w-4xl italic`}>
              In retail, rent is an outcome of trade: the documents record it, and the buyer
              reads both.
            </h2>
            <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-24">
              <div className="lg:col-span-7">
                <p className="tnr text-[14px] leading-[1.95] text-white/75">
                  This page describes how retail disposals are prepared, how pricing guidance is
                  formed from evidence, and how the process is run to completion.
                </p>
              </div>
              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-16">
                <div className="divide-y divide-white/10">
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

        {/* ═════════════════════════════════════════════════════════
            I — RETAIL STOCK AND THE TRADE BEHIND THE RENT
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>The stock</Eyebrow>
              <h2 className={H2}>Retail stock and the trade behind the rent</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                Retail investment covers a wider range of assets than the phrase suggests:
                single high-street units let to one trader, multi-let parades and shopping
                centres, out-of-town retail parks, and standalone trading premises of every
                kind. What unites them is the character of the income. Retail rent is an outcome
                of the trade behind it — a shop pays its rent out of what it sells — so the
                durability of the income is never separate from the durability of the businesses
                that produce it. The{' '}
                <Link
                  href="/united-kingdom/sectors/retail"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  retail sector page
                </Link>{' '}
                describes the building types in detail.
              </p>
              <p>
                That character shapes the disposal. Where a single strong covenant underwrites
                the rent, the income reads like a bond and the buyer pool prices it accordingly.
                Where a centre or parade depends on many smaller traders, the income is a
                portfolio of businesses in different conditions, and the unit mix, the lease
                terms and the management regime are the substance of the sale. Sellers range
                from private holders of a single unit to institutions and funds rotating larger
                schemes, and the process scales to each without changing its discipline.
              </p>
              <p>
                The aspiration behind a retail disposal is frequently generational: a holding
                assembled over years of ownership, to be realised at a moment that suits the
                owner rather than the market, and realised cleanly. Wealth that sits in trading
                premises is wealth that depends on the trade; converting it into capital that
                can be diversified is a legitimate end in itself. The process serves that end by
                making the income legible to the buyers who can carry it forward — and by
                stating honestly where it cannot be made legible.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            II — WHAT A BUYER READS BEFORE THE PRICE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>The reading</Eyebrow>
              <h2 className={H2}>What a buyer reads before the price</h2>
            </div>
            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                The leases
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Retail leases are read for their terms certain and their flexibility: the
                  unexpired term on each unit, the breaks and their clustering, the review
                  pattern, and the provisions that shape trade — exclusivity clauses, user
                  restrictions and, where present, turnover rents that tie part of the rent to
                  trading figures. In a multi-let scheme the aggregate matters as much as the
                  parts: how many leases are producing income today, when each ends, and how
                  exposed the schedule is to a single date.
                </p>
              </div>
            </div>
            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                The covenants
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  Covenant in retail is read on evidence — the financial standing of each
                  trader, its payment record on this asset, its stake in the premises — and,
                  where leases make trade evidence contractual, the trading figures themselves.
                  A familiar name is not a covenant until the documents support it, and a
                  lesser-known trader with a solid record on the ledger can out-carry a headline
                  brand whose lease is short and break-heavy. The analysis states what the
                  evidence shows rather than what the names suggest.
                </p>
              </div>
            </div>
            <div className="mt-16 border-t border-[#E5E2DC] pt-10">
              <h3 className={`${SEASONS} text-xl leading-[1.3] text-[#2C2C2C] md:text-2xl`}>
                The scheme and its costs
              </h3>
              <div className={`${BODY} mt-5 max-w-3xl space-y-6`}>
                <p>
                  The running of the asset completes the read. Service charge structure and
                  recovery; the management regime and its cost; void units and what they cost
                  while empty; the common parts and the works programme ahead. In centres and
                  parades these costs are inseparable from the income, because the buyer
                  inherits both at completion — and the particulars state both, reconciled and
                  current.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            III — PRICING GUIDANCE FORMED FROM EVIDENCE
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Pricing</Eyebrow>
              <h2 className={H2}>Pricing guidance formed from evidence</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                Pricing guidance for retail investment begins with comparables — what similar
                units, parades and schemes, with similar covenants and lease terms, have
                achieved — and reads them against the income the leases actually produce and the
                costs that income carries. Unit-level evidence matters in multi-let assets: the
                buyer of a centre buys a schedule of trades, terms and rents, and the guidance
                reflects that schedule rather than an average across it. Where turnover rents
                make trade evidence contractual, the trading figures enter the analysis labelled
                and dated.
              </p>
              <p>
                The assumptions are stated with the view: what the purchaser’s costs are assumed
                to be, which differ by jurisdiction; what voids and works the view allows for;
                what it presumes about covenant stability over the buyer’s horizon. Gross and
                net figures are kept separate, and estimated or reversionary rents — what a unit
                could achieve on re-letting — are labelled as estimates and never presented as
                contracted rent. The guidance is a view with its basis visible, not a promise
                with its basis hidden.
              </p>
              <p>
                Murivest Group Ltd provides pricing guidance, not valuations. Where a formal
                valuation is required — for reporting, for lending, for the governance of the
                holding — it is obtained from the appropriate professional and stated explicitly
                with its basis, purpose and limitations. Views on price and yield are not formal
                valuations and must not be relied upon as such, and nothing about the price a
                retail asset will achieve is guaranteed, because the trade behind the rent is
                the market’s to determine.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            IV — MARKETING, CONFIDENTIALITY AND BUYER QUALIFICATION
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Exposure</Eyebrow>
              <h2 className={H2}>Marketing, confidentiality and buyer qualification</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                Retail buyer pools are distinct, and the marketing is aimed at the one the
                evidence supports. Private investors and family holdings buy single units and
                short schedules; institutions and funds buy centres and parks against mandates;
                occupiers and value-add buyers read voids and repositioning opportunities the
                income-focused pool would discount. The information memorandum is built for the
                audience chosen: a unit sale leads on the covenant and the term certain; a
                scheme sale leads on the schedule, the unit mix and the management structure.
              </p>
              <p>
                Confidentiality matters in retail more than sellers expect. Individual rents,
                tenant negotiations and the trading evidence some leases make contractual are
                sensitive to the businesses that produce them, and they are released under
                confidentiality agreements to parties who have been identified and verified.
                Tenants are told what the leases require them to be told, at the time the plan
                sets, and not before — because a trading tenancy disturbed without reason is a
                weakness the buyer will see and price.
              </p>
              <p>
                Buyers are qualified before offers are invited: capacity to fund and the source
                of funds evidenced, KYC and AML checks completed where an engagement advances,
                and the decision chain behind each offer understood. Retail disposals attract
                wide enquiry, and qualification is what keeps the process attached to parties
                who can transact rather than to parties who collect particulars.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            V — RISKS
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Risks</Eyebrow>
              <h2 className={H2}>Risks and what can slow a disposal</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                Retail carries risks worth naming without euphemism. The trade behind the rent
                can weaken, and with it the covenant; leases can be short or break-heavy, so the
                schedule can look different after a single date; void units carry costs while
                producing nothing, and in centres the management and running costs continue
                regardless. The structural change in how the public shops is real, and it is
                discussed in the market’s own words — qualitatively, with sources — rather than
                asserted in a sale narrative. Buyers price all of this whether or not the
                particulars mention it, so the particulars mention it first, with the record to
                support them.
              </p>
              <p>
                The disposal risks are ordinary and manageable. An expectation set above the
                evidence narrows the buyer pool and eventually invites the question every stale
                asset earns. Covenant questions that cannot be closed, centre accounts that will
                not reconcile, title matters in a scheme — management transfers, consents,
                boundaries between units — each slows the process while it is resolved.
                Buyer-side failures, from withdrawn financing to stalled approvals, are filtered
                through qualification rather than absorbed mid-process.
              </p>
              <p>
                None of this prevents a sale; found early, each item is a line in the plan, and
                found late, each is a discount. No outcome is promised by the process, and the
                honest framing is the one this section holds throughout: the trade, the leases
                and the record decide what a retail asset is worth to a buyer, and the
                preparation decides whether they are read at their best.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VI — TRANSACTION STAGES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Stages</Eyebrow>
              <h2 className={H2}>Transaction stages</h2>
            </div>
            <div className={`${BODY} mt-10 max-w-3xl space-y-6`}>
              <p>
                The stages follow the sequence set out on the{' '}
                <Link
                  href="/united-kingdom/sell"
                  className="text-[#8B7355] underline decoration-[#C9A87C]/60 underline-offset-4 transition-colors hover:text-[#2C2C2C]"
                >
                  sell section page
                </Link>
                : instruction, preparation, launch, qualification, offers, heads of terms, due
                diligence, exchange and completion. In a retail disposal the weight falls on the
                parts the trade touches. Preparation reconciles the income record, the service
                charge accounts and the covenant evidence, and states the voids plainly. Due
                diligence works through the leases unit by unit — terms certain, breaks,
                exclusivity and user provisions, turnover clauses and their reporting — together
                with the title matters a scheme sale carries.
              </p>
              <p>
                Tenant and management matters are handled inside the stages: notices the leases
                require, consents obtained, and the transfer of management at completion
                documented so the buyer inherits statements, deposits and compliance records
                that match the memorandum. A scheme completion is a working business changing
                hands, and the documents should read that way.
              </p>
              <p>
                The taxes around the transaction follow the discipline applied across this
                section: the purchaser’s transaction tax differs by jurisdiction, the seller’s
                own taxes depend on the holder’s circumstances, and both are addressed with the
                appropriate professional advice early enough to be planned for. No rates are
                asserted here. Jurisdiction is confirmed rather than assumed — England, Wales,
                Scotland and Northern Ireland each carry their own property law, registration
                and transaction tax framework — and the law that governs the asset shapes the
                stages above.
              </p>
            </div>
          </div>
        </section>

        {/* ═════════════════════════════════════════════════════════
            VII — FAQ
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-white text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-4">
                <Eyebrow>Questions</Eyebrow>
                <h2 className={H2}>Frequently asked questions</h2>
              </div>
              <div className="lg:col-span-8">
                {FAQS.map((faq) => (
                  <details
                    key={faq.question}
                    className="group border-b border-[#E5E2DC] py-6 first:border-t"
                  >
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

        {/* ═════════════════════════════════════════════════════════
            RELATED PAGES
        ═════════════════════════════════════════════════════════ */}
        <section className="border-t border-[#E5E2DC] bg-[#F8F7F4] text-[#2C2C2C]">
          <div className={`${SECTION_PAD} py-24 lg:py-36`}>
            <div className="max-w-2xl">
              <Eyebrow>Related</Eyebrow>
              <h2 className={H2}>Related pages</h2>
            </div>
            <div className="mt-14 grid gap-px border border-[#E5E2DC] bg-[#E5E2DC] sm:grid-cols-2 lg:grid-cols-4">
              {RELATED.map((r) => (
                <CellCard key={r.href} tag={r.tag} title={r.title} desc={r.desc} href={r.href} />
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            CLOSING — slogan, desk routes, compliance.
        ═══════════════════════════════════════════════════════════ */}
        <section className="bg-[#17251D] text-[#F8F7F4]">
          <div className={`${SECTION_PAD} py-24 lg:py-32`}>
            <div className="flex flex-col gap-12 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <Eyebrow light>Murivest Group Ltd — United Kingdom desk</Eyebrow>
                <p
                  className={`${SEASONS} text-3xl italic leading-[1.2] text-[#F8F7F4] md:text-4xl lg:text-[2.75rem]`}
                >
                  Principal Intelligence in Institutional Real Estate.
                </p>
                <div className="mt-6 h-px w-16 bg-[#C9A87C]/60" aria-hidden="true" />
                <p className="tnr mt-6 max-w-xl text-[14px] leading-[1.9] text-white/70">
                  Engagements open with a stated requirement or asset, followed by a
                  written mandate. Advisory-only: Murivest does not pool capital,
                  operates no collective investment schemes, and verifies every
                  counterparty through KYC/AML before work begins.
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row lg:items-end">
                <Link href="/united-kingdom/contact" className={BTN_ON_DARK}>
                  Contact the United Kingdom desk
                </Link>
                <Link href="/united-kingdom/listings" className={BTN_GHOST_DARK}>
                  Browse UK listings
                </Link>
              </div>
            </div>

            <div className="mt-16 grid gap-10 border-t border-white/10 pt-12 sm:grid-cols-3">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#C9A87C]">
                  United Kingdom
                </p>
                <ul className="mt-4 space-y-2.5">
                  {[
                    { label: 'About', href: '/united-kingdom/about' },
                    { label: 'Services', href: '/united-kingdom/services' },
                    { label: 'Listings', href: '/united-kingdom/listings' },
                    { label: 'Locations', href: '/united-kingdom/locations' },
                    { label: 'Sectors', href: '/united-kingdom/sectors' },
                    { label: 'Research', href: '/united-kingdom/research' },
                  ].map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="text-[11px] uppercase tracking-[0.2em] text-white/55 transition-colors duration-300 hover:text-[#C9A87C]"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#C9A87C]">
                  Engagement
                </p>
                <ul className="mt-4 space-y-2.5">
                  {[
                    { label: 'Invest', href: '/united-kingdom/invest' },
                    { label: 'Sell', href: '/united-kingdom/sell' },
                    { label: 'Contact', href: '/united-kingdom/contact' },
                    { label: 'Book consultation', href: '/united-kingdom/book-consultation' },
                    { label: 'Frequently asked questions', href: '/united-kingdom/faq' },
                    { label: 'Regulatory disclosures', href: '/united-kingdom/legal/regulatory-disclosures' },
                  ].map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="text-[11px] uppercase tracking-[0.2em] text-white/55 transition-colors duration-300 hover:text-[#C9A87C]"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#C9A87C]">
                  The desk
                </p>
                <p className="tnr mt-4 text-[13px] leading-[1.9] text-white/55">
                  Commercial real estate services across East Africa, the United
                  Kingdom, the United Arab Emirates and international markets.
                </p>
                <p className="mt-4 text-[10px] uppercase tracking-[0.3em] text-white/40">
                  London · United Kingdom
                </p>
              </div>
            </div>

            <div className="mt-16 border-t border-white/10 pt-8">
              <p className="tnr max-w-4xl text-[12px] leading-[1.9] text-white/50">
                <strong className="text-white/75">Murivest Group Ltd</strong> provides
                commercial real estate services — brokerage, property and asset
                management, and investment property services — across East Africa, the
                United Kingdom, the United Arab Emirates and international markets.
                Murivest does not pool capital, operate collective investment schemes,
                or offer unlicensed financial products. All engagements are by mandate
                only and subject to KYC/AML verification.
              </p>
              <p className="tnr mt-4 max-w-4xl border-l-2 border-[#C9A87C]/50 pl-4 text-[11px] leading-[1.8] text-white/40">
                Views on price and yield are not formal valuations and must not be
                relied upon as such. Formal advice will be explicitly stated with its
                basis, purpose and limitations.
              </p>
              <p className="mt-6 text-[10px] uppercase tracking-[0.3em] text-white/35">
                Advisory-only engagement · No pooled capital · Written mandate ·
                KYC/AML verified · Not tax, legal or investment advice
              </p>
              <p className="mt-4 text-[10px] uppercase tracking-[0.3em] text-white/35">
                © {new Date().getFullYear()} Murivest Group Ltd. All rights reserved.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
