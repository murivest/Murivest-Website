// ─────────────────────────────────────────────────────────────────────────────
// SCHEMA REGISTRATION + DESK STRUCTURE SNIPPETS (master prompt §6.12, §9.4-9.5)
// Add to the existing Sanity Studio schema index. Do NOT remove existing entries.
// ─────────────────────────────────────────────────────────────────────────────

// 1) schemas/index.ts (or schema.ts) — append these imports and add to the schema array:
//
// import ukProperty from './ukProperty';                     // existing — revised in place, name unchanged
// import ukDevelopment from './ukDevelopment';
// import ukApartmentConfiguration from './ukApartmentConfiguration';
// import ukApartmentUnit from './ukApartmentUnit';
// import ukLocation from './ukLocation';
// import ukSector from './ukSector';
// import ukService from './ukService';
// import ukMarketOutlook from './ukMarketOutlook';
// import ukResearch from './ukResearch';
// import ukContentPage from './ukContentPage';
// import ukFAQ from './ukFAQ';
//
// export const schemaTypes = [
//   ...yourExistingTypes,   // keep every existing type exactly as-is
//   ukProperty,             // already present in your project — replace old import with this revised file
//   ukDevelopment,
//   ukApartmentConfiguration,
//   ukApartmentUnit,
//   ukLocation,
//   ukSector,
//   ukService,
//   ukMarketOutlook,
//   ukResearch,
//   ukContentPage,
//   ukFAQ,
// ];

// 2) Studio desk structure (sanity.config.ts structure option or deskStructure.ts).
//    Preserve any existing structure items and merge these groups in:
//
// import { StructureBuilder } from 'sanity/desk';
//
// export const deskStructure = (S: StructureBuilder) =>
//   S.list()
//     .title('Content')
//     .items([
//       ...yourExistingItems, // keep existing items
//       S.listItem()
//         .title('Properties')
//         .child(
//           S.list()
//             .title('Properties')
//             .items([
//               S.documentTypeListItem('ukProperty').title('UK Properties'),
//               S.documentTypeListItem('ukDevelopment').title('Developments'),
//               S.documentTypeListItem('ukApartmentConfiguration').title('Apartment Configurations'),
//               S.documentTypeListItem('ukApartmentUnit').title('Apartment Units'),
//             ])
//         ),
//       S.listItem()
//         .title('Markets')
//         .child(
//           S.list()
//             .title('Markets')
//             .items([
//               S.documentTypeListItem('ukLocation').title('Locations'),
//               S.documentTypeListItem('ukSector').title('Sectors'),
//               S.documentTypeListItem('ukMarketOutlook').title('Market Outlook'),
//             ])
//         ),
//       S.listItem()
//         .title('Publications')
//         .child(
//           S.list()
//             .title('Publications')
//             .items([
//               S.documentTypeListItem('ukResearch').title('Research'),
//               S.documentTypeListItem('ukFAQ').title('FAQs'),
//               S.documentTypeListItem('ukContentPage').title('Content Pages'),
//             ])
//         ),
//       S.listItem()
//         .title('Services')
//         .child(S.documentTypeList('ukService').title('Services')),
//     ]);

export {};
