
import type { Metadata } from 'next';
import Script from 'next/script';
import Research from '@/components/Research';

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
  title: "Kenya Commercial Real Estate Research & Market Insights 2027",
  description: "Independent research on Kenyan commercial real estate: Nairobi offices, industrial and warehouse property, residential, land and capital markets.",
  author: "Murivest Group Ltd",
  datePublished: "2026-12-27T08:00:00Z",
  slug: "kenya-warehouse-industrial-investment-guide-2027",
  image: "/default-research-image.webp",
};

export const metadata: Metadata = {
  title: researchPost.title + ' | Murivest Group Ltd',
  description: researchPost.description,
  keywords: [
    'Kenya commercial real estate research',
    'commercial real estate Kenya',
    'warehouse for sale Nairobi',
    'warehouse investment Kenya',
    'industrial property Kenya',
    'Nairobi office space',
    'Kenya property market report',
    'Kenya real estate investment',
    'Kenya capital markets',
    'Nairobi apartment investment',
  ],
  alternates: { canonical: 'https://murivest.com/kenya/research' },
  openGraph: {
    title: researchPost.title,
    description: researchPost.description,
    url: 'https://murivest.com/kenya/research',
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
    "mainEntityOfPage": `https://murivest.com/kenya/research/${researchPost.slug}`,
    "url": `https://murivest.com/kenya/research/${researchPost.slug}`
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