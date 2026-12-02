import type { StructureResolver } from 'sanity/structure'
import {
  Building2,
  TreePine,
  Star,
  Briefcase,
  Clock,
  FileText,
  Users,
  Settings,
  TrendingUp,
  Shield,
  Globe,
  Newspaper,
  BarChart3,
  LayoutDashboard,
  Home,
  Layers,
  MapPin,
  BookOpen,
  Search,
  FileStack,
  Handshake,
  Percent,
  ListChecks,
  Map,
} from 'lucide-react'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Murivest Group')
    .items([

      // ═══════════════════════════════════════════════════════════════
      // DASHBOARD
      // ═══════════════════════════════════════════════════════════════
      S.listItem()
        .title('Dashboard')
        .icon(LayoutDashboard)
        .child(
          S.list()
            .title('Dashboard')
            .items([
              S.listItem()
                .title('Recently Updated')
                .icon(Clock)
                .child(
                  S.documentList()
                    .title('Recently Updated')
                    .filter(
                      '_type in ["property","propertylet","ukProperty","ukDevelopment","ukApartmentConfiguration","ukApartmentUnit","ukLocation","ukSector","ukMarketOutlook","ukResearch","ukService","ukContentPage","ukFAQ","usProperty","uaeProperty","sgProperty","land","career","post","insight"] && _updatedAt > now() - 7*24*60*60'
                    )
                    .defaultOrdering([{ field: '_updatedAt', direction: 'desc' }])
                ),
              S.listItem()
                .title('Featured All-Markets')
                .icon(Star)
                .child(
                  S.documentList()
                    .title('Global Featured Listings')
                    .filter('featured == true')
                ),
              S.listItem()
                .title('Drafts Awaiting Publication')
                .icon(FileStack)
                .child(
                  S.documentList()
                    .title('Drafts')
                    .filter(
                      '_type in ["ukProperty","ukDevelopment","ukApartmentConfiguration","ukApartmentUnit","ukResearch","ukMarketOutlook","ukService","ukContentPage","ukFAQ","ukSector","ukLocation"] && publicationStatus == "draft"'
                    )
                    .defaultOrdering([{ field: '_updatedAt', direction: 'desc' }])
                ),
            ])
        ),

      S.divider(),

      // ═══════════════════════════════════════════════════════════════
      // UNITED KINGDOM — FULL SECTION
      // ═══════════════════════════════════════════════════════════════
      S.listItem()
        .title('United Kingdom')
        .icon(Home)
        .child(
          S.list()
            .title('United Kingdom')
            .items([

              // ── Properties ──────────────────────────────────────
              S.listItem()
                .title('Properties')
                .icon(Building2)
                .child(
                  S.list()
                    .title('UK Properties')
                    .items([
                      S.documentTypeListItem('ukProperty').title('All UK Properties'),
                      S.divider(),
                      S.documentTypeListItem('ukDevelopment').title('Developments'),
                      S.documentTypeListItem('ukApartmentConfiguration').title('Apartment Configurations'),
                      S.documentTypeListItem('ukApartmentUnit').title('Apartment Units'),
                      S.divider(),
                      S.listItem()
                        .title('By Status')
                        .icon(ListChecks)
                        .child(
                          S.list()
                            .title('UK Properties by Status')
                            .items([
                              S.listItem()
                                .title('For Sale')
                                .child(
                                  S.documentList()
                                    .title('For Sale')
                                    .filter('_type == "ukProperty" && listingType == "for-sale"')
                                ),
                              S.listItem()
                                .title('To Let')
                                .child(
                                  S.documentList()
                                    .title('To Let')
                                    .filter('_type == "ukProperty" && listingType == "for-lease"')
                                ),
                              S.listItem()
                                .title('Investment')
                                .child(
                                  S.documentList()
                                    .title('Investment')
                                    .filter('_type == "ukProperty" && propertyUse == "investment"')
                                ),
                              S.listItem()
                                .title('Off-Market')
                                .child(
                                  S.documentList()
                                    .title('Off-Market')
                                    .filter('_type == "ukProperty" && listingCategory == "off-market"')
                                ),
                              S.listItem()
                                .title('Auction')
                                .child(
                                  S.documentList()
                                    .title('Auction')
                                    .filter('_type == "ukProperty" && listingCategory == "auction"')
                                ),
                            ])
                        ),
                      S.listItem()
                        .title('By Asset Type')
                        .icon(Shield)
                        .child(
                          S.list()
                            .title('UK Properties by Asset Type')
                            .items([
                              ['Office', '🏢'],
                              ['Retail', '🛍️'],
                              ['Industrial', '🏭'],
                              ['Mixed-Use', '🏘️'],
                              ['Hotel', '🏨'],
                              ['Residential', '🏠'],
                            ].map(([type, icon]) =>
                              S.listItem()
                                .title(type as string)
                                .icon(() => icon)
                                .child(
                                  S.documentList()
                                    .title(`${type} — UK`)
                                    .filter('_type == "ukProperty" && assetType == $type')
                                    .params({ type: (type as string).toLowerCase() })
                                )
                            ))
                        ),
                    ])
                ),

              S.divider(),

              // ── Markets ─────────────────────────────────────────
              S.listItem()
                .title('Markets')
                .icon(Map)
                .child(
                  S.list()
                    .title('UK Markets')
                    .items([
                      S.documentTypeListItem('ukLocation').title('Locations'),
                      S.documentTypeListItem('ukSector').title('Sectors'),
                      S.documentTypeListItem('ukMarketOutlook').title('Market Outlook'),
                    ])
                ),

              S.divider(),

              // ── Publications ────────────────────────────────────
              S.listItem()
                .title('Publications')
                .icon(BookOpen)
                .child(
                  S.list()
                    .title('UK Publications')
                    .items([
                      S.documentTypeListItem('ukResearch').title('Research'),
                      S.documentTypeListItem('ukFAQ').title('FAQs'),
                      S.documentTypeListItem('ukContentPage').title('Content Pages'),
                    ])
                ),

              S.divider(),

              // ── Services ────────────────────────────────────────
              S.listItem()
                .title('Services')
                .icon(Handshake)
                .child(
                  S.list()
                    .title('Commercial Real Estate Services')
                    .items([
                      S.documentTypeListItem('ukService').title('All Services'),
                      S.divider(),
                      S.listItem()
                        .title('By Category')
                        .icon(Layers)
                        .child(
                          S.list()
                            .title('Services by Category')
                            .items([
                              ['acquisition-advisory', 'Acquisition Services'],
                              ['disposal-advisory', 'Disposal Services'],
                              ['investment-advisory', 'Investment Property Services'],
                              ['off-market-sourcing', 'Off-Market Sourcing'],
                              ['portfolio-advisory', 'Portfolio Services'],
                              ['occupier-advisory', 'Occupier Services'],
                              ['auction-advisory', 'Auction Services'],
                              ['international-capital', 'International Capital'],
                            ].map(([value, label]) =>
                              S.listItem()
                                .title(label as string)
                                .child(
                                  S.documentList()
                                    .title(label as string)
                                    .filter('_type == "ukService" && serviceCategory == $value')
                                    .params({ value })
                                )
                            ))
                        ),
                    ])
                ),
            ])
        ),

      S.divider(),

      // ═══════════════════════════════════════════════════════════════
      // KENYA COMMERCIAL REAL ESTATE
      // ═══════════════════════════════════════════════════════════════
      S.listItem()
        .title('Kenya Commercial Real Estate')
        .icon(Building2)
        .child(
          S.list()
            .title('Kenya — Commercial Properties')
            .items([
              S.documentTypeListItem('property')
                .title('All Properties')
                .icon(Building2),
              S.documentTypeListItem('propertylet')
                .title('Properties To Let')
                .icon(Building2),

              S.divider(),

              S.listItem()
                .title('By Asset Class')
                .icon(Shield)
                .child(
                  S.list()
                    .title('Kenya — Asset Class')
                    .items([
                      ['Commercial Office', '🏢'],
                      ['Retail', '🛍️'],
                      ['Industrial', '🏭'],
                      ['Mixed Use', '🏘️'],
                      ['Hospitality', '🏨'],
                      ['Healthcare', '🏥'],
                    ].map(([type, icon]) =>
                      S.listItem()
                        .title(type as string)
                        .icon(() => icon)
                        .child(
                          S.documentList()
                            .title(`${type} Properties — Kenya`)
                            .filter('_type == "property" && propertyType == $type')
                            .params({ type })
                        )
                    ))
                ),
            ])
        ),

      // ═══════════════════════════════════════════════════════════════
      // INTERNATIONAL PROPERTIES
      // ═══════════════════════════════════════════════════════════════
      S.listItem()
        .title('International Properties')
        .icon(Globe)
        .child(
          S.list()
            .title('Global Markets')
            .items([
              S.documentTypeListItem('usProperty')
                .title('US Portfolio')
                .icon(() => '🇺🇸'),
              S.documentTypeListItem('uaeProperty')
                .title('UAE Portfolio')
                .icon(() => '🇦🇪'),
              S.documentTypeListItem('sgProperty')
                .title('Singapore Portfolio')
                .icon(() => '🇸🇬'),
            ])
        ),

      S.divider(),

      // ═══════════════════════════════════════════════════════════════
      // LAND BANKING
      // ═══════════════════════════════════════════════════════════════
      S.listItem()
        .title('Land Banking')
        .icon(TreePine)
        .child(
          S.list()
            .title('Land Parcels')
            .items([
              S.documentTypeListItem('land')
                .title('All Land Parcels')
                .icon(TreePine),
              S.listItem()
                .title('Investment Analysis')
                .icon(TrendingUp)
                .child(
                  S.list()
                    .title('Land Analysis')
                    .items([
                      S.listItem()
                        .title('High IRR Targets')
                        .icon(Percent)
                        .child(
                          S.documentList()
                            .title('High Return Opportunities')
                            .filter('_type == "land" && investmentMetrics.targetIRR match "*2*"')
                        ),
                    ])
                ),
            ])
        ),

      S.divider(),

      // ═══════════════════════════════════════════════════════════════
      // CAREERS
      // ═══════════════════════════════════════════════════════════════
      S.listItem()
        .title('Careers')
        .icon(Briefcase)
        .child(
          S.list()
            .title('Job Openings')
            .items([
              S.documentTypeListItem('career')
                .title('All Job Openings')
                .icon(Briefcase),
            ])
        ),

      // ═══════════════════════════════════════════════════════════════
      // INSIGHTS & MEDIA
      // ═══════════════════════════════════════════════════════════════
      S.listItem()
        .title('Insights & Media')
        .icon(Newspaper)
        .child(
          S.list()
            .title('Editorial Content')
            .items([
              S.documentTypeListItem('post')
                .title('Research Posts')
                .icon(FileText),
              S.documentTypeListItem('insight')
                .title('Market Insights')
                .icon(BarChart3),
              S.divider(),
              S.listItem()
                .title('Media Assets')
                .icon(() => '📷')
                .child(
                  S.documentList()
                    .title('All Images')
                    .filter('_type == "sanity.imageAsset"')
                ),
            ])
        ),

      S.divider(),

      // ═══════════════════════════════════════════════════════════════
      // SETTINGS
      // ═══════════════════════════════════════════════════════════════
      S.listItem()
        .title('Settings')
        .icon(Settings)
        .child(
          S.list()
            .title('Configuration')
            .items([
              S.documentTypeListItem('broker')
                .title('Brokers & Advisors')
                .icon(Users),
              S.divider(),
              S.listItem()
                .title('Site Configuration')
                .icon(Settings)
                .child(
                  S.editor()
                    .id('siteSettings')
                    .schemaType('siteSettings')
                    .documentId('siteSettings')
                ),
            ])
        ),
    ])