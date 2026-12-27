/** @type {import('next-sitemap').IConfig} */
const fs = require('fs');

// Research articles live in static datasets and are served by the /research/[id]
// routes (no generateStaticParams, so next-sitemap cannot discover them). Read
// their slugs at sitemap-build time and expose every research cluster.
const researchDatasets = [
  { file: 'src/lib/researchData.ts', prefix: '/kenya/research/' },
  { file: 'src/app/research/researchData.ts', prefix: '/research/' },
  { file: 'src/app/usa/research/researchData.ts', prefix: '/usa/research/' },
  { file: 'src/app/united-kingdom/research/researchData.ts', prefix: '/united-kingdom/research/' },
  { file: 'src/app/united-arab-emirates/research/researchData.ts', prefix: '/united-arab-emirates/research/' },
];

function researchKeys(file) {
  try {
    const src = fs.readFileSync(file, 'utf8');
    const start = src.indexOf('export const researchData');
    const body = start >= 0 ? src.slice(start) : src;
    return [...body.matchAll(/^\s{0,4}['"]([a-z0-9]+(?:-[a-z0-9]+)+)['"]\s*:\s*\{/gm)].map((m) => m[1]);
  } catch {
    return [];
  }
}

function allResearchPaths() {
  const seen = new Set();
  const paths = [];
  for (const { file, prefix } of researchDatasets) {
    for (const key of researchKeys(file)) {
      const loc = `${prefix}${key}`;
      if (seen.has(loc)) continue;
      seen.add(loc);
      paths.push({ loc, changefreq: 'monthly', priority: 0.6 });
    }
  }
  return paths;
}

module.exports = {
  siteUrl: process.env.SITE_URL || 'https://murivest.com', // change to your live domain
  generateRobotsTxt: true, // also generates robots.txt
  sitemapSize: 5000,
  // Audit 2026-10-09: keep private/auth/internal and duplicate (non-canonical) URLs out of the sitemap.
  // NOTE: this is sitemap hygiene only; it is NOT access control and does not change robots.txt policy.
  exclude: [
    '/institutional-portal',
    '/admin', '/admin/*', '/admin2', '/admin2/*',
    '/portal', '/portal/*',
    '/studio', '/studio/*',
    '/api/*',
    '/login', '/kenya/login', '/united-kingdom/login',
    '/singapore/investor-portal/dashboard', '/singapore/investor-portal/deals',
    '/singapore/investor-portal/documents', '/singapore/investor-portal/login',
    // duplicates whose canonical points elsewhere
    '/uk-properties/*', '/united-arab-emirates/listings/*',
    '/kenya/faq/*', '/united-kingdom/faq/*',
  ],
  additionalPaths: async () => allResearchPaths(),
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: []
      }
    ]
  },
  transform: async (config, path) => {
    // lastmod intentionally omitted: it was new Date() at build time for every URL (not a real modification date).
    return {
      loc: path, // the URL
      changefreq: 'weekly',
      priority: path === '/' ? 1.0 : 0.7,
    };
  }
};
