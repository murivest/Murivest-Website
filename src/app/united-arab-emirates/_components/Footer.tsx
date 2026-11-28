import Link from "next/link";
import {
  ROUTES,
  DICTIONARY_ENTRY,
  PILLARS_POSITIONING_NOTE,
} from "../_lib/site";
import { CorporateDisclosure } from "./Disclosures";

const COLUMNS: {
  heading: string;
  links: { label: string; route?: string; external?: string }[];
}[] = [
  {
    heading: "UAE Intelligence",
    links: [
      { label: "Economy", route: ROUTES.economy },
      { label: "Government", route: ROUTES.government },
      { label: "Demographics", route: ROUTES.demographics },
      { label: "Land", route: ROUTES.land },
      { label: "Capital Atlas", route: ROUTES.mapIndex },
    ],
  },
  {
    heading: "Capital Markets",
    links: [
      { label: "Commercial capital markets", route: ROUTES.capitalMarkets },
      { label: "Assets under mandate", route: ROUTES.properties },
      { label: "Differential Intelligence", route: ROUTES.differential },
      { label: "The Financial Laboratory", route: ROUTES.calculators },
      { label: "The seven Emirates", route: ROUTES.emirates },
    ],
  },
  {
    heading: "Research",
    links: [
      { label: "Institutional research", route: ROUTES.research },
      { label: "Economic Observatory", route: ROUTES.economy },
      { label: "Differential Intelligence", route: ROUTES.differential },
    ],
  },
  {
    heading: "Private Wealth",
    links: [
      { label: "The private wealth ecosystem", route: ROUTES.privateWealth },
      { label: "About Murivest UAE", route: ROUTES.about },
    ],
  },
  {
    heading: "Private Client",
    links: [
      { label: "Confidential engagement", route: ROUTES.privateClient },
      { label: "The Financial Laboratory", route: ROUTES.calculators },
      { label: "Legal and disclosures", route: ROUTES.legal },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto bg-forest text-ivory border-t hairline-ivory" role="contentinfo">
      <div className="mx-auto max-w-[1320px] px-[var(--mvx-gutter)] pt-12 sm:pt-16 pb-8 sm:pb-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 sm:gap-8 pb-8 sm:pb-10 border-b hairline-ivory">
          <div>
            <p className="font-display text-[clamp(17px,4.8vw,26px)] tracking-[0.2em] sm:tracking-[0.32em] text-ivory leading-none">MURIVEST GROUP LTD</p>
            <p className="mt-2.5 sm:mt-3 font-display italic text-[clamp(16px,3.2vw,19px)] text-champagne">The Concierge of Capital.</p>
            <p className="mt-1 sm:mt-1.5 text-[10px] sm:text-[11px] tracking-[0.24em] sm:tracking-[0.3em] uppercase text-gold">
              Capital. Intelligence. Real Assets.
            </p>
          </div>
          <p lang="ar" dir="rtl" className="font-arabic text-champagne/85 text-[15px] sm:text-[17px] text-right md:text-left max-w-[36ch]">
            موريڤست الإمارات — خدمات العقارات التجارية وذكاء اقتصادي عبر الإمارات السبع.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-9 py-9 sm:py-12 md:grid-cols-5">
          {COLUMNS.map((col) => (
            <nav key={col.heading} aria-label={col.heading}>
              <p className="eyebrow mb-4 sm:mb-5">{col.heading}</p>
              <ul className="space-y-2.5 sm:space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.external ? (
                      <a
                        href={l.external}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[12.5px] sm:text-[13.5px] text-ivory/75 hover:text-champagne transition-colors"
                      >
                        {l.label}
                      </a>
                    ) : (
                      <Link
                        href={l.route ?? ROUTES.home}
                        className="text-[12.5px] sm:text-[13.5px] text-ivory/75 hover:text-champagne transition-colors"
                      >
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="border-t hairline-ivory py-8 sm:py-10">
          <p className="eyebrow mb-3 sm:mb-4">Dictionary entry</p>
          <p className="text-[11.5px] sm:text-[12.5px] leading-[1.8] text-champagne/75 max-w-[92ch]">{DICTIONARY_ENTRY}</p>
          <CorporateDisclosure className="mt-8 sm:mt-10" />
          <p className="mt-6 sm:mt-8 text-[11.5px] sm:text-[12.5px] leading-[1.8] text-grey max-w-[92ch]">
            {PILLARS_POSITIONING_NOTE}
          </p>
        </div>

        <div className="border-t hairline-ivory pt-6 sm:pt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="text-[11px] sm:text-[12px] text-ivory/60">
            © {year} Murivest Group Ltd. All rights reserved. Murivest UAE is the United Arab Emirates
            division of Murivest Group Ltd.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link
              href={ROUTES.legal}
              className="text-[10.5px] sm:text-[11px] tracking-[0.18em] uppercase text-gold hover:text-champagne transition-colors"
            >
              Legal and disclosures
            </Link>
            <span className="text-[10.5px] sm:text-[11px] tracking-[0.18em] uppercase text-ivory/50">
              East Africa · United Kingdom · United Arab Emirates
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
