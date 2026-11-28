import type { Metadata } from "next";
import { Hero } from "../_components/Hero";
import { Section } from "../_components/Section";
import { CapitalAtlas } from "../_components/Atlas";
import { JsonLd } from "../_components/JsonLd";
import { RouteCta } from "../_components/Cta";
import { ROUTES } from "../_lib/site";
import { buildMetadata, webpageSchema, breadcrumbSchema, datasetSchema } from "../_lib/seo";
import heroImage from "../_assets/hero-difc.jpg";

export const metadata: Metadata = buildMetadata("mapIndex");

export default function MapIndexPage() {
  return (
    <article>
      <JsonLd
        data={[
          webpageSchema(ROUTES.mapIndex, "The UAE Atlas — Murivest UAE Capital Atlas"),
          breadcrumbSchema(ROUTES.mapIndex),
          datasetSchema(
            "Murivest UAE Capital Atlas",
            "Interactive geographic intelligence across the seven Emirates — cities, districts, economic zones, ports, airports, infrastructure corridors and investment locations, with per-location intelligence panels and verified data-gap status.",
            "2026"
          ),
        ]}
      />

      {/* §6.6 — LOCKED HERO */}
      <Hero
        eyebrow="Pillar Two · Geographic Intelligence"
        h1="The UAE Capital Atlas."
        subheading="A geographic intelligence system for institutional capital, connecting all seven Emirates, cities, districts, infrastructure and investment locations."
        size="mid"
        signatureLabel="Murivest UAE · Geographic Intelligence"
        image={heroImage}
        imageAlt="Dubai International Financial Centre and the UAE capital skyline"
      >
        <RouteCta label="Explore the Emirates" route={ROUTES.emirates} variant="champagne" />
        <RouteCta label="View commercial intelligence" route={ROUTES.capitalMarkets} variant="quiet" />
      </Hero>

      <Section className="bg-ivory">
        <CapitalAtlas />
      </Section>
    </article>
  );
}
