/**
 * Shared country helpers for the multi-country Murivest contact form.
 *
 * - COUNTRIES: full country-of-residence option list (ISO 3166-1 alpha-2).
 * - DESK_COUNTRIES: markets the Murivest desks currently service.
 * - detect helpers: infer the default country from the hostname (e.g.
 *   murivest.co.ke) and/or the route path (e.g. /usa, /kenya, /singapore).
 */

export interface CountryOption {
  code: string;
  name: string;
}

export const COUNTRIES: CountryOption[] = [
  { code: 'AF', name: 'Afghanistan' },
  { code: 'AL', name: 'Albania' },
  { code: 'DZ', name: 'Algeria' },
  { code: 'AD', name: 'Andorra' },
  { code: 'AO', name: 'Angola' },
  { code: 'AG', name: 'Antigua and Barbuda' },
  { code: 'AR', name: 'Argentina' },
  { code: 'AM', name: 'Armenia' },
  { code: 'AU', name: 'Australia' },
  { code: 'AT', name: 'Austria' },
  { code: 'AZ', name: 'Azerbaijan' },
  { code: 'BS', name: 'Bahamas' },
  { code: 'BH', name: 'Bahrain' },
  { code: 'BD', name: 'Bangladesh' },
  { code: 'BB', name: 'Barbados' },
  { code: 'BY', name: 'Belarus' },
  { code: 'BE', name: 'Belgium' },
  { code: 'BZ', name: 'Belize' },
  { code: 'BJ', name: 'Benin' },
  { code: 'BT', name: 'Bhutan' },
  { code: 'BO', name: 'Bolivia' },
  { code: 'BA', name: 'Bosnia and Herzegovina' },
  { code: 'BW', name: 'Botswana' },
  { code: 'BR', name: 'Brazil' },
  { code: 'BN', name: 'Brunei' },
  { code: 'BG', name: 'Bulgaria' },
  { code: 'BF', name: 'Burkina Faso' },
  { code: 'BI', name: 'Burundi' },
  { code: 'CV', name: 'Cabo Verde' },
  { code: 'KH', name: 'Cambodia' },
  { code: 'CM', name: 'Cameroon' },
  { code: 'CA', name: 'Canada' },
  { code: 'CF', name: 'Central African Republic' },
  { code: 'TD', name: 'Chad' },
  { code: 'CL', name: 'Chile' },
  { code: 'CN', name: 'China' },
  { code: 'CO', name: 'Colombia' },
  { code: 'KM', name: 'Comoros' },
  { code: 'CG', name: 'Congo' },
  { code: 'CD', name: 'Democratic Republic of the Congo' },
  { code: 'CR', name: 'Costa Rica' },
  { code: 'CI', name: "Côte d'Ivoire" },
  { code: 'HR', name: 'Croatia' },
  { code: 'CU', name: 'Cuba' },
  { code: 'CY', name: 'Cyprus' },
  { code: 'CZ', name: 'Czechia' },
  { code: 'DK', name: 'Denmark' },
  { code: 'DJ', name: 'Djibouti' },
  { code: 'DM', name: 'Dominica' },
  { code: 'DO', name: 'Dominican Republic' },
  { code: 'EC', name: 'Ecuador' },
  { code: 'EG', name: 'Egypt' },
  { code: 'SV', name: 'El Salvador' },
  { code: 'GQ', name: 'Equatorial Guinea' },
  { code: 'ER', name: 'Eritrea' },
  { code: 'EE', name: 'Estonia' },
  { code: 'SZ', name: 'Eswatini' },
  { code: 'ET', name: 'Ethiopia' },
  { code: 'FJ', name: 'Fiji' },
  { code: 'FI', name: 'Finland' },
  { code: 'FR', name: 'France' },
  { code: 'GA', name: 'Gabon' },
  { code: 'GM', name: 'Gambia' },
  { code: 'GE', name: 'Georgia' },
  { code: 'DE', name: 'Germany' },
  { code: 'GH', name: 'Ghana' },
  { code: 'GR', name: 'Greece' },
  { code: 'GD', name: 'Grenada' },
  { code: 'GT', name: 'Guatemala' },
  { code: 'GN', name: 'Guinea' },
  { code: 'GW', name: 'Guinea-Bissau' },
  { code: 'GY', name: 'Guyana' },
  { code: 'HT', name: 'Haiti' },
  { code: 'HN', name: 'Honduras' },
  { code: 'HK', name: 'Hong Kong' },
  { code: 'HU', name: 'Hungary' },
  { code: 'IS', name: 'Iceland' },
  { code: 'IN', name: 'India' },
  { code: 'ID', name: 'Indonesia' },
  { code: 'IR', name: 'Iran' },
  { code: 'IQ', name: 'Iraq' },
  { code: 'IE', name: 'Ireland' },
  { code: 'IL', name: 'Israel' },
  { code: 'IT', name: 'Italy' },
  { code: 'JM', name: 'Jamaica' },
  { code: 'JP', name: 'Japan' },
  { code: 'JO', name: 'Jordan' },
  { code: 'KZ', name: 'Kazakhstan' },
  { code: 'KE', name: 'Kenya' },
  { code: 'KI', name: 'Kiribati' },
  { code: 'XK', name: 'Kosovo' },
  { code: 'KW', name: 'Kuwait' },
  { code: 'KG', name: 'Kyrgyzstan' },
  { code: 'LA', name: 'Laos' },
  { code: 'LV', name: 'Latvia' },
  { code: 'LB', name: 'Lebanon' },
  { code: 'LS', name: 'Lesotho' },
  { code: 'LR', name: 'Liberia' },
  { code: 'LY', name: 'Libya' },
  { code: 'LI', name: 'Liechtenstein' },
  { code: 'LT', name: 'Lithuania' },
  { code: 'LU', name: 'Luxembourg' },
  { code: 'MO', name: 'Macao' },
  { code: 'MG', name: 'Madagascar' },
  { code: 'MW', name: 'Malawi' },
  { code: 'MY', name: 'Malaysia' },
  { code: 'MV', name: 'Maldives' },
  { code: 'ML', name: 'Mali' },
  { code: 'MT', name: 'Malta' },
  { code: 'MH', name: 'Marshall Islands' },
  { code: 'MR', name: 'Mauritania' },
  { code: 'MU', name: 'Mauritius' },
  { code: 'MX', name: 'Mexico' },
  { code: 'FM', name: 'Micronesia' },
  { code: 'MD', name: 'Moldova' },
  { code: 'MC', name: 'Monaco' },
  { code: 'MN', name: 'Mongolia' },
  { code: 'ME', name: 'Montenegro' },
  { code: 'MA', name: 'Morocco' },
  { code: 'MZ', name: 'Mozambique' },
  { code: 'MM', name: 'Myanmar' },
  { code: 'NA', name: 'Namibia' },
  { code: 'NR', name: 'Nauru' },
  { code: 'NP', name: 'Nepal' },
  { code: 'NL', name: 'Netherlands' },
  { code: 'NZ', name: 'New Zealand' },
  { code: 'NI', name: 'Nicaragua' },
  { code: 'NE', name: 'Niger' },
  { code: 'NG', name: 'Nigeria' },
  { code: 'KP', name: 'North Korea' },
  { code: 'MK', name: 'North Macedonia' },
  { code: 'NO', name: 'Norway' },
  { code: 'OM', name: 'Oman' },
  { code: 'PK', name: 'Pakistan' },
  { code: 'PW', name: 'Palau' },
  { code: 'PS', name: 'Palestine' },
  { code: 'PA', name: 'Panama' },
  { code: 'PG', name: 'Papua New Guinea' },
  { code: 'PY', name: 'Paraguay' },
  { code: 'PE', name: 'Peru' },
  { code: 'PH', name: 'Philippines' },
  { code: 'PL', name: 'Poland' },
  { code: 'PT', name: 'Portugal' },
  { code: 'PR', name: 'Puerto Rico' },
  { code: 'QA', name: 'Qatar' },
  { code: 'RO', name: 'Romania' },
  { code: 'RU', name: 'Russia' },
  { code: 'RW', name: 'Rwanda' },
  { code: 'KN', name: 'Saint Kitts and Nevis' },
  { code: 'LC', name: 'Saint Lucia' },
  { code: 'VC', name: 'Saint Vincent and the Grenadines' },
  { code: 'WS', name: 'Samoa' },
  { code: 'SM', name: 'San Marino' },
  { code: 'ST', name: 'Sao Tome and Principe' },
  { code: 'SA', name: 'Saudi Arabia' },
  { code: 'SN', name: 'Senegal' },
  { code: 'RS', name: 'Serbia' },
  { code: 'SC', name: 'Seychelles' },
  { code: 'SL', name: 'Sierra Leone' },
  { code: 'SG', name: 'Singapore' },
  { code: 'SK', name: 'Slovakia' },
  { code: 'SI', name: 'Slovenia' },
  { code: 'SB', name: 'Solomon Islands' },
  { code: 'SO', name: 'Somalia' },
  { code: 'ZA', name: 'South Africa' },
  { code: 'KR', name: 'South Korea' },
  { code: 'SS', name: 'South Sudan' },
  { code: 'ES', name: 'Spain' },
  { code: 'LK', name: 'Sri Lanka' },
  { code: 'SD', name: 'Sudan' },
  { code: 'SR', name: 'Suriname' },
  { code: 'SE', name: 'Sweden' },
  { code: 'CH', name: 'Switzerland' },
  { code: 'SY', name: 'Syria' },
  { code: 'TW', name: 'Taiwan' },
  { code: 'TJ', name: 'Tajikistan' },
  { code: 'TZ', name: 'Tanzania' },
  { code: 'TH', name: 'Thailand' },
  { code: 'TL', name: 'Timor-Leste' },
  { code: 'TG', name: 'Togo' },
  { code: 'TO', name: 'Tonga' },
  { code: 'TT', name: 'Trinidad and Tobago' },
  { code: 'TN', name: 'Tunisia' },
  { code: 'TR', name: 'Türkiye' },
  { code: 'TM', name: 'Turkmenistan' },
  { code: 'TV', name: 'Tuvalu' },
  { code: 'UG', name: 'Uganda' },
  { code: 'UA', name: 'Ukraine' },
  { code: 'AE', name: 'United Arab Emirates' },
  { code: 'GB', name: 'United Kingdom' },
  { code: 'US', name: 'United States' },
  { code: 'UY', name: 'Uruguay' },
  { code: 'UZ', name: 'Uzbekistan' },
  { code: 'VU', name: 'Vanuatu' },
  { code: 'VA', name: 'Vatican City' },
  { code: 'VE', name: 'Venezuela' },
  { code: 'VN', name: 'Vietnam' },
  { code: 'YE', name: 'Yemen' },
  { code: 'ZM', name: 'Zambia' },
  { code: 'ZW', name: 'Zimbabwe' },
];

/** Markets currently handled by a Murivest desk. `XX` is the general/other desk. */
export const DESK_COUNTRIES: CountryOption[] = [
  { code: 'KE', name: 'Kenya' },
  { code: 'GB', name: 'United Kingdom' },
  { code: 'US', name: 'United States' },
  { code: 'AE', name: 'United Arab Emirates' },
  { code: 'SG', name: 'Singapore' },
  { code: 'NG', name: 'Nigeria' },
  { code: 'XX', name: 'Other / International' },
];

const DESK_CODE_SET = new Set(DESK_COUNTRIES.map((c) => c.code));
const COUNTRY_NAME_MAP = new Map<string, string>(
  [...COUNTRIES, ...DESK_COUNTRIES].map((c) => [c.code, c.name])
);

export function isDeskCountryCode(code: string | null | undefined): boolean {
  return !!code && DESK_CODE_SET.has(code.toUpperCase());
}

export function normalizeCountryCode(value: string | null | undefined, fallback = 'KE'): string {
  const code = (value || '').trim().toUpperCase();
  return /^[A-Z]{2}$/.test(code) && COUNTRY_NAME_MAP.has(code) ? code : fallback;
}

export function getCountryName(code: string | null | undefined): string {
  const upper = (code || '').trim().toUpperCase();
  return COUNTRY_NAME_MAP.get(upper) || 'International';
}

/**
 * Route-prefix -> country map for the shared murivest.com host:
 *   murivest.com/kenya                 -> KE
 *   murivest.com/singapore             -> SG
 *   murivest.com/united-arab-emirates  -> AE
 *   murivest.com/united-kingdom        -> GB
 *   murivest.com/usa                   -> US
 *   murivest.com (root / other paths)  -> fallback KE / global
 */
export const SITE_PATH_COUNTRY_MAP: Record<string, string> = {
  '/kenya': 'KE',
  '/singapore': 'SG',
  '/united-arab-emirates': 'AE',
  '/united-kingdom': 'GB',
  '/usa': 'US',
  '/nigeria': 'NG',
  '/uk': 'GB',
  '/uae': 'AE',
  '/us': 'US',
  '/contact/nairobi': 'KE',
  '/contact/dubai': 'AE',
};

const HOST_COUNTRY_MAP: Record<string, string> = {
  'murivest.co.ke': 'KE',
  'www.murivest.co.ke': 'KE',
  'murivest.sg': 'SG',
  'www.murivest.sg': 'SG',
  'murivest.ae': 'AE',
  'www.murivest.ae': 'AE',
  'murivest.co.uk': 'GB',
  'www.murivest.co.uk': 'GB',
};

/** Infer the default country from a hostname. Returns null when unknown. */
export function countryFromHost(hostname: string | null | undefined): string | null {
  const host = (hostname || '').split(':')[0].trim().toLowerCase();
  if (!host) return null;
  if (HOST_COUNTRY_MAP[host]) return HOST_COUNTRY_MAP[host];
  // Generic murivest.com has no single country; the route path decides
  // (/usa -> US, /kenya -> KE, /united-kingdom -> GB, etc.).
  if (host === 'murivest.com' || host.endsWith('.murivest.com')) return null;
  if (host.endsWith('.co.ke')) return 'KE';
  if (host.endsWith('.sg')) return 'SG';
  if (host.endsWith('.ae')) return 'AE';
  if (host.endsWith('.co.uk')) return 'GB';
  return null;
}

/** Infer the default country from a route pathname. Returns null when unknown. */
export function countryFromPath(pathname: string | null | undefined): string | null {
  const raw = (pathname || '').trim().toLowerCase();
  if (!raw) return null;
  // Normalise trailing slashes so /usa/ and /usa behave identically.
  const path = raw.length > 1 ? raw.replace(/\/+$/, '') : raw;
  for (const [prefix, code] of Object.entries(SITE_PATH_COUNTRY_MAP)) {
    if (path === prefix || path.startsWith(`${prefix}/`)) return code;
  }
  return null;
}

/** Infer the default country from a full URL (hostname takes priority over path). */
export function detectCountryFromUrl(url: string | null | undefined, fallback = 'KE'): string {
  if (!url) return fallback;
  try {
    const parsed = new URL(url, 'https://murivest.com');
    return countryFromHost(parsed.hostname) || countryFromPath(parsed.pathname) || fallback;
  } catch {
    return countryFromPath(url) || fallback;
  }
}

/** Client-side resolver used by the contact form. */
export function detectDefaultCountry(input: {
  host?: string | null;
  pathname?: string | null;
  fallback?: string;
}): string {
  const fallback = normalizeCountryCode(input.fallback, 'KE');
  const fromHost = countryFromHost(input.host);
  const fromPath = countryFromPath(input.pathname);
  const detected = fromHost || fromPath || fallback;
  return DESK_CODE_SET.has(detected) ? detected : fallback;
}
