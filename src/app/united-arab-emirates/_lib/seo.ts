import type { Metadata } from "next";
import {
  BASE,
  META,
  ORGANIZATION_SCHEMA,
  DICTIONARY_ENTRY,
  type RouteKey,
} from "./site";
import { EMIRATE_BY_SLUG } from "./emirates";

export const SITE_URL = "https://murivest.com";

/* Locked §10 meta applied through generateMetadata on every page */
export function buildMetadata(routeKey: Exclude<RouteKey, "emirate">): Metadata {
  const meta = META[routeKey];
  const path = routeKey === "home" ? BASE : `${BASE}/${pathFor(routeKey)}`;
  return {
    metadataBase: new URL(SITE_URL),
    title: meta.title,
    description: meta.description,
    alternates: { canonical: path, languages: { "en-AE": path } },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: `${SITE_URL}${path}`,
      siteName: "Murivest UAE",
      type: "website",
      locale: "en_AE",
    },
    twitter: {
      card: "summary",
      title: meta.title,
      description: meta.description,
    },
  };
}

export function buildEmirateMetadata(slug: string): Metadata {
  const emirate = EMIRATE_BY_SLUG[slug];
  const meta = META.emirate(emirate ? emirate.name : "Emirate");
  const path = `${BASE}/emirates/${slug}`;
  return {
    metadataBase: new URL(SITE_URL),
    title: meta.title,
    description: meta.description,
    alternates: { canonical: path, languages: { "en-AE": path } },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: `${SITE_URL}${path}`,
      siteName: "Murivest UAE",
      type: "website",
      locale: "en_AE",
    },
    twitter: {
      card: "summary",
      title: meta.title,
      description: meta.description,
    },
  };
}

function pathFor(routeKey: Exclude<RouteKey, "emirate">): string {
  const map: Record<string, string> = {
    economy: "economy",
    government: "government",
    demographics: "demographics",
    land: "land",
    mapIndex: "map-index",
    capitalMarkets: "capital-markets",
    differential: "differential-intelligence",
    privateWealth: "private-wealth",
    privateClient: "private-client",
    research: "research",
    emirates: "emirates",
    calculators: "calculators",
    properties: "properties",
    about: "about",
    legal: "legal",
    transaction: "transaction-intelligence",
    conditions: "conditions-of-sale",
    regulatoryDirectory: "regulatory-directory",
  };
  return map[routeKey] ?? "";
}

/* ————— Structured data builders ————— */

export function organizationSchema() {
  return ORGANIZATION_SCHEMA;
}

export function definedTermSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    name: "Murivest UAE",
    description: DICTIONARY_ENTRY,
    inDefinedTermSet: {
      "@type": "DefinedTermSet",
      name: "Murivest UAE dictionary",
      url: `${SITE_URL}${BASE}`,
    },
  };
}

export function webpageSchema(path: string, name: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name,
    url: `${SITE_URL}${path}`,
    inLanguage: "en-AE",
    isPartOf: {
      "@type": "WebSite",
      name: "Murivest UAE",
      url: `${SITE_URL}${BASE}`,
    },
    publisher: { "@type": "Organization", name: "Murivest Group Ltd" },
  };
}

export function breadcrumbSchema(path: string) {
  const segments: { name: string; path: string }[] = [
    { name: "Murivest UAE", path: BASE },
  ];
  const rest = path.slice(BASE.length).replace(/^\//, "");
  const map: Record<string, string> = {
    economy: "Economic intelligence",
    government: "Government and national strategy",
    demographics: "Population and demographics",
    land: "Land intelligence",
    "map-index": "The UAE Atlas",
    "capital-markets": "Commercial capital markets",
    "differential-intelligence": "Differential Underwriting",
    "private-wealth": "Private wealth intelligence",
    "private-client": "Private client",
    research: "Institutional research",
    emirates: "The seven Emirates",
    calculators: "The Financial Laboratory",
    properties: "Assets under mandate",
    about: "About Murivest UAE",
    legal: "Legal and disclosures",
    "transaction-intelligence": "Transaction intelligence",
    "conditions-of-sale": "Conditions of sale and costs",
    "regulatory-directory": "Regulatory directory",
  };
  if (rest.startsWith("emirates/")) {
    segments.push({ name: "The seven Emirates", path: `${BASE}/emirates` });
    const slug = rest.slice("emirates/".length);
    const e = EMIRATE_BY_SLUG[slug];
    segments.push({ name: e ? e.name : slug, path: `${BASE}/emirates/${slug}` });
  } else if (rest.startsWith("properties/")) {
    segments.push({ name: "Assets under mandate", path: `${BASE}/properties` });
  } else if (rest) {
    segments.push({ name: map[rest] ?? rest, path: `${BASE}/${rest}` });
  }
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: segments.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: s.name,
      item: `${SITE_URL}${s.path}`,
    })),
  };
}

export function datasetSchema(name: string, description: string, temporal: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name,
    description,
    creator: {
      "@type": "Organization",
      name: "Murivest Group Ltd",
      alternateName: "Murivest UAE",
    },
    temporalCoverage: temporal,
    spatialCoverage: "United Arab Emirates",
    license: `${SITE_URL}${BASE}/legal`,
    isAccessibleForFree: true,
  };
}

/* RealEstateListing — used only on genuine mandate asset pages */
export function realEstateListingSchema(opts: {
  name: string;
  description?: string;
  path: string;
  imageUrl?: string;
  price?: number;
  currency?: string;
  datePosted?: string;
}) {
  const listing: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: opts.name,
    url: `${SITE_URL}${opts.path}`,
    ...(opts.description ? { description: opts.description } : {}),
    ...(opts.imageUrl ? { image: [opts.imageUrl] } : {}),
    ...(opts.datePosted ? { datePosted: opts.datePosted } : {}),
    offers: {
      "@type": "Offer",
      ...(typeof opts.price === "number" && opts.price > 0
        ? {
            price: opts.price,
            priceCurrency: opts.currency ?? "AED",
          }
        : { priceCurrency: opts.currency ?? "AED", priceSpecification: { "@type": "PriceSpecification", valueAddedTaxIncluded: false } }),
      availability: "https://schema.org/InStock",
      seller: { "@type": "Organization", name: "Murivest Group Ltd", alternateName: "Murivest UAE" },
    },
  };
  return listing;
}
