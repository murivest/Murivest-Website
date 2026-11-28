import type { Metadata } from "next";
import { Hero } from "../_components/Hero";
import { Section } from "../_components/Section";
import { CalculatorsLab } from "../_components/Calculators";
import { DisclosureBlock } from "../_components/Disclosures";
import { JsonLd } from "../_components/JsonLd";
import { ROUTES, DISCLOSURES } from "../_lib/site";
import { buildMetadata, webpageSchema, breadcrumbSchema } from "../_lib/seo";

export const metadata: Metadata = buildMetadata("calculators");

export default function CalculatorsPage() {
  return (
    <article>
      <JsonLd
        data={[
          webpageSchema(ROUTES.calculators, "The Financial Laboratory"),
          breadcrumbSchema(ROUTES.calculators),
        ]}
      />

      {/* §6.13 — LOCKED HERO */}
      <Hero
        eyebrow="Murivest UAE · Financial Intelligence"
        h1="The Financial Laboratory."
        subheading="Professional-grade calculators for commercial property returns, yields, debt, development, land value and differential underwriting."
        size="mid"
      />

      <Section className="bg-ivory">
        <CalculatorsLab />
        <p className="mt-10 max-w-[86ch] border-l-2 hairline pl-5 text-[13px] leading-relaxed text-grey italic">
          {DISCLOSURES.calculator}
        </p>
      </Section>
    </article>
  );
}
