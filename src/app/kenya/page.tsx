import type { Metadata } from 'next'
import Hero from '@/components/sections/Hero'
import TaxIntelligenceSection from '@/components/sections/TaxIntelligenceSection'
import CoreInvestmentStrategies from '@/components/sections/CoreInvestmentStrategies'
import ResearchPreview from '@/components/sections/ResearchPreview'
import InstitutionalEngagementModel from '@/components/sections/InstitutionalEngagementModel'
import ESGFrameworkSection from '@/components/sections/ESGFrameworkSection'
import CEOInstitutionalProfile from '@/components/CEOInstitutionalProfile'
import UserJourneySegmentation from '@/components/sections/UserJourneySegmentation'
import InvestorBriefTeaser from '@/components/sections/InvestorBriefTeaser'

export const metadata: Metadata = {
  // 1. STRATEGIC TITLE (Max 60 chars recommended for SEO)
  title: 'Murivest Group Ltd | Institutional Real Estate Advisory Kenya',

  // 2. AUTHORITATIVE DESCRIPTION
  description: 'Murivest Group Ltd — international commercial real estate services and investment firm across East Africa, the UK and global markets. Brokerage, asset management, investment property services.',

  // 3. TARGETED KEYWORDS (Curated for High-Net-Worth intent)
  keywords: [
    'commercial real estate Kenya',
    'commercial property for sale Nairobi',
    'warehouse for sale Nairobi',
    'warehouse investment Kenya',
    'industrial property Kenya',
    'logistics property Nairobi',
    'office space Nairobi',
    'office space for lease Nairobi',
    'commercial land for sale Kenya',
    'Nairobi apartment investment',
    'commercial property investment Kenya',
    'real estate advisory Kenya',
    'off-market commercial property Kenya',
    'capital markets advisory Kenya',
    'Murivest Group Ltd',
  ],

  // 4. OPEN GRAPH (Social Sharing)
  openGraph: {
    title: 'Murivest Group Ltd | commercial real estate services',
    description: 'Murivest Group Ltd — international commercial real estate services and investment firm across East Africa, the UK and global markets. Brokerage, asset management, investment property services.',
    url: 'https://murivest.com',
    siteName: 'Murivest Group Ltd',
    images: [
      {
        url: '/logo.webp',
        width: 1200,
        height: 630,
        alt: 'Murivest Group Ltd - commercial real estate services',
      },
    ],
    locale: 'en_GB',
    type: 'website',
  },

  // 5. TWITTER CARD
  twitter: {
    card: 'summary_large_image',
    title: 'Murivest Group Ltd | commercial real estate services',
    description: 'Murivest Group Ltd — international commercial real estate services and investment firm across East Africa, the UK and global markets. Brokerage, asset management, investment property services.',
    images: ['/logo.webp'],
  },

  // 6. CANONICAL & ROBOTS
  alternates: {
    canonical: 'https://murivest.com',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function HomePage() {
  return (
    <>
      {/* <IntroVideoModal/> */}
      <Hero />
      <InvestorBriefTeaser />
      <InstitutionalEngagementModel />
      <CoreInvestmentStrategies />
      <TaxIntelligenceSection />
      <ResearchPreview />
      <UserJourneySegmentation />
      <ESGFrameworkSection />
      <CEOInstitutionalProfile />
    </>
  )
}
