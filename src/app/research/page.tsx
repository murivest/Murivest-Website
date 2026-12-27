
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
  title: "Global Commercial Real Estate Research & Market Insights 2027",
  description: "Independent research on global commercial real estate: UK apartments, US industrial and logistics, UAE warehouses, Kenya commercial property and capital markets.",
  author: "Murivest Group Ltd",
  datePublished: "2026-12-27T08:00:00Z",
  slug: "global-commercial-real-estate-2026",
  image: "/default-research-image.webp",
};

export const metadata: Metadata = {
  title: researchPost.title + ' | Murivest Group Ltd',
  description: researchPost.description,
  keywords: [
    'global commercial real estate research',
    'commercial real estate investment',
    'UK apartment investment',
    'warehouse investment USA',
    'warehouse investment Dubai',
    'warehouse for sale Nairobi',
    'industrial real estate research',
    'commercial property market analysis',
    'institutional real estate research',
  ],
  alternates: { canonical: 'https://murivest.com/research' },
  openGraph: {
    title: researchPost.title,
    description: researchPost.description,
    url: 'https://murivest.com/research',
    images: [
      {
        url: researchPost.image || '/default-research-image.webp',
        width: 1200,
        height: 630,
        alt: researchPost.title
      }
    ],
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: researchPost.title,
    description: researchPost.description,
    images: [researchPost.image || '/default-research-image.webp'],
  },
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
    "mainEntityOfPage": `https://murivest.com/research/${researchPost.slug}`,
    "url": `https://murivest.com/research/${researchPost.slug}`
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