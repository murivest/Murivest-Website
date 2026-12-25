// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Required by @opennextjs/cloudflare
  output: 'standalone',

  // Image optimization
  transpilePackages: ['mapbox-gl', 'react-map-gl'],
  images: {
    formats: ['image/webp', 'image/avif'],
    unoptimized: true,
    qualities: [75, 85, 90, 100],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.sanity.io' },
      { protocol: 'https', hostname: 'upload.wikimedia.org' },
      { protocol: 'https', hostname: 'content.knightfrank.com' },
      { protocol: 'https', hostname: 'streamlinefeed.co.ke' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'nyjbuhvfbjutcfbphchh.supabase.co' },
      { protocol: 'https', hostname: 'properties.avenuevaluers.co.ke' },
      { protocol: 'https', hostname: 'www.pesapal.com' },
      { protocol: 'https', hostname: '*.pexels.com' },
      { protocol: 'https', hostname: 'www.loopnet.com' },
      { protocol: 'https', hostname: 'www.buyrentkenya.com' },
      { protocol: 'https', hostname: '*.co.ke' },
      { protocol: 'https', hostname: '*.gstatic.com' },
      { protocol: 'https', hostname: 'cdn.radioafrica.digital' },
      { protocol: 'https', hostname: '*.ytimg.com' },
      { protocol: 'https', hostname: 'usafactsdata.blob.core.windows.net' },
      { protocol: 'https', hostname: 'ext.same-assets.com' },
      { protocol: 'https', hostname: 'images.ctfassets.net' },
      { protocol: 'https', hostname: '*.businessday.ng' },
      { protocol: 'https', hostname: 'chinaglobalsouth.com' },
      { protocol: 'https', hostname: 'housingfinanceafrica.org' },
      { protocol: 'https', hostname: 'media.licdn.com' },
      { protocol: 'https', hostname: 'www.mwakilishi.com' },
      { protocol: 'https', hostname: 'trendipgroup.co.za' },
      { protocol: 'https', hostname: 'www.policeinvestment.com' },
      { protocol: 'https', hostname: '*.ng' },
      { protocol: 'https', hostname: 'samrack.com' },
      { protocol: 'https', hostname: 'source.unsplash.com' },
      { protocol: 'https', hostname: 'jkbhousing.com' },
      { protocol: 'https', hostname: 'shiftersmovers.com' },
      { protocol: 'https', hostname: 'storage.googleapis.com' },
      { protocol: 'https', hostname: 'usernameproperties.com' },
      { protocol: 'https', hostname: 'www.usernameproperties.com' },
      { protocol: 'https', hostname: 'www.constructionkenya.com' },
      { protocol: 'https', hostname: 'i0.wp.com' },
      { protocol: 'https', hostname: 'c7.alamy.com' },
      { protocol: 'https', hostname: 'i.ibb.co' },
      { protocol: 'https', hostname: 'murivest.com' },
      { protocol: 'https', hostname: 'proxima.co.ke' },
      { protocol: 'https', hostname: 'www.kenyaforum.net' },
      { protocol: 'https', hostname: 'yourhost.io' },
    ],
  },

  // Performance optimizations
  compress: true,

  // Redirects
  async redirects() {
    return [
      // www → non-www canonicalization
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.murivest.com' }],
        destination: 'https://murivest.com/:path*',
        permanent: true,
      },

      // Investor portal now lives on its own subdomain.
      // Preserve every legacy path so old bookmarks/emails keep working.
      {
        source: '/kenya/investor-portal',
        destination: 'https://investors.murivest.com/',
        permanent: true,
      },
      {
        source: '/kenya/investor-portal/:path*',
        destination: 'https://investors.murivest.com/:path*',
        permanent: true,
      },
      {
        source: '/investor-portal',
        destination: 'https://investors.murivest.com/',
        permanent: true,
      },
      {
        source: '/investor-portal/:path*',
        destination: 'https://investors.murivest.com/:path*',
        permanent: true,
      },
      {
        source: '/portal',
        destination: 'https://investors.murivest.com/',
        permanent: true,
      },
      {
        source: '/portal/:path*',
        destination: 'https://investors.murivest.com/:path*',
        permanent: true,
      },

      // Legacy / shortened paths kept alive so old links never 404.
      { source: '/properties', destination: '/kenya/properties', permanent: true },
      { source: '/land', destination: '/land-portfolio', permanent: true },
      { source: '/governance', destination: '/compliance', permanent: true },
      { source: '/sustainability', destination: '/esg-policy', permanent: true },
      { source: '/insights', destination: '/insights-cre', permanent: true },
      { source: '/legal-compliance', destination: '/compliance', permanent: true },
      { source: '/disclaimer', destination: '/terms', permanent: true },
      { source: '/client-portal', destination: 'https://investors.murivest.com/', permanent: true },
      { source: '/dashboard', destination: 'https://investors.murivest.com/', permanent: true },
      { source: '/cim-request', destination: '/kenya/contact', permanent: true },
      { source: '/ke-properties/off-market', destination: '/kenya/properties/off-market', permanent: true },
      { source: '/uae-properties', destination: '/united-arab-emirates/listings', permanent: true },
      { source: '/uk-properties', destination: '/united-kingdom/listings', permanent: true },
      { source: '/us-properties', destination: '/usa/properties', permanent: true },
      { source: '/calculator', destination: '/tools', permanent: true },
      { source: '/privacy-policy', destination: '/privacy', permanent: true },
      { source: '/terms-of-service', destination: '/terms', permanent: true },
      { source: '/investment-disclaimer', destination: '/compliance', permanent: true },
      { source: '/newsletter', destination: '/contact', permanent: true },
      { source: '/kproperty-management', destination: '/kenya/property-management', permanent: true },
      { source: '/kenya-commercial-real-estate', destination: '/kenya/commercial-real-estate', permanent: true },
      { source: '/singapore-properties-for-sale', destination: '/singapore/properties', permanent: true },
      { source: '/uae-commercial-real-estate', destination: '/united-arab-emirates', permanent: true },
      { source: '/uk-commercial-property', destination: '/united-kingdom/listings', permanent: true },
      { source: '/us-commercial-real-estate', destination: '/usa/commercial-real-estate', permanent: true },
      { source: '/saudi-arabia-commercial-property', destination: '/united-arab-emirates', permanent: true },
      { source: '/japan-commercial-real-estate', destination: '/singapore', permanent: true },
      { source: '/canada-commercial-real-estate', destination: '/usa', permanent: true },
      { source: '/office-buildings-for-sale', destination: '/kenya/properties', permanent: true },
      { source: '/industrial-properties-for-sale', destination: '/kenya/properties', permanent: true },
      { source: '/mixed-use-developments', destination: '/kenya/properties', permanent: true },
      { source: '/hospitality-investments', destination: '/kenya/properties', permanent: true },
      { source: '/logistics-warehouses-for-sale', destination: '/kenya/properties', permanent: true },
      { source: '/data-centers-for-sale', destination: '/usa/properties/data-centers', permanent: true },
      { source: '/for-reits', destination: '/kenya/institutional-investors', permanent: true },
      { source: '/for-sovereign-wealth-funds', destination: '/kenya/institutional-investors', permanent: true },
      { source: '/for-pension-funds', destination: '/kenya/institutional-investors', permanent: true },
      { source: '/for-family-offices', destination: '/usa/investors/family-offices', permanent: true },
      { source: '/for-private-equity-real-estate', destination: '/usa/investors/private-equity', permanent: true },
      { source: '/united-arab-emirates/dubai/contact', destination: '/united-arab-emirates/contact', permanent: true },
      { source: '/united-arab-emirates/market-outlook', destination: '/united-arab-emirates/research', permanent: true },
      { source: '/united-arab-emirates/insights/:path*', destination: '/united-arab-emirates/research', permanent: true },
      { source: '/united-kingdom/login', destination: '/united-kingdom/investor', permanent: true },
      { source: '/united-kingdom/investor-enquiry', destination: '/united-kingdom/register-interest', permanent: true },
      { source: '/institutional-investors', destination: '/kenya/institutional-investors', permanent: true },
      { source: '/private-equity-real-estate', destination: '/usa/investors/private-equity', permanent: true },
      { source: '/investment-analysis', destination: '/research', permanent: true },
      { source: '/team', destination: '/people', permanent: true },
      { source: '/legacy-guide', destination: '/kenya/legacy-guide', permanent: true },
      { source: '/2025-legacy-brief', destination: '/kenya/2025-legacy-brief', permanent: true },
    ]
  },

  // Headers for security and performance
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
      {
        source: '/api/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=300, s-maxage=600, stale-while-revalidate=86400',
          },
        ],
      },
    ]
  },

  // Experimental features for performance
  experimental: {
    optimizeCss: false,
    scrollRestoration: true,
    workerThreads: false,
    // Single worker keeps build memory within modest local machines.
    cpus: 1,
  },
};

module.exports = nextConfig;