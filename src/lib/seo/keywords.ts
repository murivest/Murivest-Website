/**
 * Murivest SEO keyword clusters.
 *
 * Informed by Google Trends comparison (warehouse / real estate /
 * commercial real estate / uk apartment):
 * - "warehouse" volume is dominated by consumer searches (chemist warehouse,
 *   warehouse jobs, the warehouse, wacky warehouse) with weak investment intent.
 * - Target qualified commercial queries instead: "warehouse for sale",
 *   "warehouse investment", "industrial property", "logistics real estate".
 * - "uk apartment" is a small but qualified term; pair with "investment",
 *   "buy to let" and "apartment yield".
 */

export const TREND_INSIGHTS = {
  warehouse: 'High volume but mostly consumer/retail/jobs intent. Use only with commercial modifiers (for sale, investment, logistics, industrial).',
  realEstate: 'Broad head term; pair with country/city and investor qualifiers.',
  commercialRealEstate: 'Low relative volume in the sample but highest commercial intent; core B2B keyword.',
  ukApartment: 'Low volume but high intent; build around apartment investment, buy-to-let and yield queries.',
} as const;

export const KEYWORD_CLUSTERS = {
  global: [
    'commercial real estate advisory',
    'institutional real estate advisory',
    'commercial real estate investment',
    'mandate-based real estate advisory',
    'off-market commercial property',
    'commercial property investment',
    'commercial real estate capital markets',
    'real estate investment advisory',
  ],
  kenya: [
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
  ],
  uk: [
    'commercial real estate UK',
    'UK commercial property investment',
    'commercial property for sale UK',
    'UK apartment investment',
    'buy-to-let apartment UK',
    'apartments for sale UK',
    'UK apartment yields',
    'warehouse investment UK',
    'warehouse for sale UK',
    'industrial property investment UK',
    'UK logistics property',
    'off-market commercial property UK',
    'London commercial property investment',
    'UK property investment for overseas buyers',
  ],
  usa: [
    'commercial real estate USA',
    'US commercial property investment',
    'commercial property for sale USA',
    'warehouse investment USA',
    'warehouse for sale USA',
    'industrial real estate USA',
    'logistics real estate USA',
    'multifamily investment USA',
    'US apartment investment',
    '1031 exchange multifamily',
    '1031 exchange apartments',
    'US commercial real estate advisory',
    'family office real estate USA',
    'off-market commercial property USA',
  ],
  uae: [
    'commercial real estate Dubai',
    'commercial real estate UAE',
    'commercial property for sale Dubai',
    'Dubai commercial property investment',
    'warehouse investment Dubai',
    'warehouse for sale Dubai',
    'warehouse for rent Dubai',
    'UAE industrial property',
    'Dubai logistics warehouse',
    'DIFC office investment',
    'Dubai office space investment',
    'off-market commercial property Dubai',
    'UAE real estate advisory',
    'Abu Dhabi commercial property',
  ],
  singapore: [
    'commercial real estate Singapore',
    'Singapore commercial property investment',
    'Singapore office investment',
    'Singapore industrial property',
    'Singapore logistics property',
    'Singapore strata office',
    'Singapore shophouse investment',
    'Singapore real estate advisory',
  ],
} as const;

export type MarketKey = keyof typeof KEYWORD_CLUSTERS;

export function keywordsFor(market: MarketKey): string[] {
  return [...KEYWORD_CLUSTERS[market]];
}
