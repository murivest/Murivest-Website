export interface MenuItem {
  label: string;
  href: string;
}

export interface MenuData {
  [key: string]: MenuItem[];
}

export const MENU_DATA: MenuData = {
  properties: [
    {label: 'KE Commercial Properties', href:'/kenya/properties'},
    {label: 'KE Land Parcels', href:'/land-portfolio'},
    {label: 'UK Commercial Properties', href:'/united-kingdom/listings'},
    {label: 'US Commercial Properties', href:'/usa/properties'},
  ],

  invest: [
    { label: 'Institutional Investors', href: '/kenya/institutional-investors' },
    { label: 'Private Equity Real Estate', href: '/usa/investors/private-equity' },
    { label: 'Investment Analysis', href: '/research' },
    { label: 'Exit Strategy Planning', href: '/kenya/exit-strategy-planning' },
    { label: 'Capital Structuring', href: '/kenya/strategic-land-banking' },
    { label: 'Trust Structures', href: '/kenya/trust-structures' },
    { label: 'Wealth Management', href: '/kenya/wealth-management' },
    { label: 'East Africa Industrial Advisory', href: '/kenya/commercial-real-estate' },
  ],

  insights: [
    { label: 'Market Intelligence', href: '/kenya/market-insights' },
    { label: 'Quarterly Market Reports', href: '/kenya/quarterly-market-reports' },
    { label: 'Research', href: '/research' },
    { label: 'Sector Performance', href: '/kenya/sector-performance' },
    { label: 'Risk Analysis', href: '/kenya/research' },
    { label: 'research', href: '/research' },
    { label: 'Videos', href: '/videos' },
  ],

  company: [
    { label: 'About Murivest', href: '/about' },
    { label: 'Leadership', href: '/leadership' },
    { label: 'Legacy & Guide', href: '/kenya/legacy-guide' },
    { label: 'Murivest Foundation', href: '/foundation' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Contact', href: '/contact' },
  ],
};
