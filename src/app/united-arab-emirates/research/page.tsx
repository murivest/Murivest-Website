
import type { Metadata } from 'next';
import Script from 'next/script';
import Research from './Research';

interface researchPost {
  title: string;
  description: string;
  author: string;
  datePublished: string; // ISO format
  slug: string;
  image?: string;
}

// Example: this could come from a CMS or static props
const researchPost: researchPost = {
  title: "UAE Warehouse and Logistics Investment Guide 2027",
  description: "Independent analysis of Dubai and UAE warehouse investment, logistics demand, free zones and commercial real estate risks.",
  author: "Murivest Group Ltd",
  datePublished: "2026-12-27T08:00:00Z",
  slug: "uae-warehouse-logistics-investment-guide-2027",
  image: "/research-images/dubai-global-allocation-2026.webp",
};

export const metadata: Metadata = {
  title: 'UAE Commercial Real Estate Research | Dubai & Abu Dhabi | Murivest',
  description: 'Independent research on UAE commercial real estate: Dubai offices, logistics and warehouses, Abu Dhabi, industrial property, cap rates and the GCC outlook.',
  keywords: [
    'UAE commercial real estate research',
    'Dubai commercial property research',
    'Dubai office rents',
    'UAE logistics property',
    'warehouse investment Dubai',
    'UAE industrial property',
    'Abu Dhabi commercial real estate',
    'UAE cap rates',
    'GCC real estate outlook',
    'Dubai warehouse for sale',
  ],
  alternates: { canonical: 'https://murivest.com/united-arab-emirates/research' },
  openGraph: {
    title: 'UAE Commercial Real Estate Research | Murivest',
    description: 'Independent, dated analysis of UAE commercial real estate, Dubai offices, logistics and GCC capital markets.',
    url: 'https://murivest.com/united-arab-emirates/research',
    type: 'website',
    siteName: 'Murivest UAE',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'UAE Commercial Real Estate Research | Murivest',
    description: 'Independent analysis of UAE commercial real estate, Dubai offices, logistics and GCC capital markets.',
  },
  robots: { index: true, follow: true },
};

export default function researchPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": researchPost.title,
    "description": researchPost.description,
    "author": {
      "@type": "Organization",
      "name": researchPost.author
    },
    "publisher": {
      "@type": "Organization",
      "name": "Murivest Group Ltd",
      "logo": {
        "@type": "ImageObject",
        "url": "/logo.webp"
      }
    },
    "datePublished": researchPost.datePublished,
    "image": researchPost.image || "/image.webp",
    "mainEntityOfPage": `https://murivest.com/united-arab-emirates/research/${researchPost.slug}`,
    "url": `https://murivest.com/united-arab-emirates/research/${researchPost.slug}`
  };

  return (
    <>
      {/* JSON-LD Structured Data for SEO */}
      <Script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* @ts-expect-error Suppress prop type error if Research does not declare 'post' */}
      <Research post={researchPost} />
    </>
  );
}