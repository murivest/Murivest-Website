import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "../_components/Hero";
import { Section, Prose } from "../_components/Section";
import { RouteCta } from "../_components/Cta";
import { JsonLd } from "../_components/JsonLd";
import { ROUTES } from "../_lib/site";
import { EMIRATES } from "../_lib/emirates";
import { buildMetadata, webpageSchema, breadcrumbSchema } from "../_lib/seo";

export const metadata: Metadata = buildMetadata("emirates");

export default function EmiratesHubPage() {
  return (
    <article>
      <JsonLd
        data={[webpageSchema(ROUTES.emirates, "The Seven Emirates"), breadcrumbSchema(ROUTES.emirates)]}
      />

      {/* §6.12 — LOCKED HERO */}
      <Hero
        h1="The Seven Emirates."
        subheading="Abu Dhabi, Dubai, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah and Fujairah — each with its own economic, demographic, geographic and commercial real estate profile."
        size="tall"
      />

      <Section className="bg-ivory" eyebrow="Murivest UAE · The Seven Emirates">
        <Prose className="mb-10">
          <p>
            The federation’s commercial geography is not uniform. Each emirate governs its own
            land law, licensing regimes and planning frameworks; each has a distinct economic
            base; and each therefore presents a distinct commercial property proposition. The
            profiles below are structural introductions — economy, land, property,
            infrastructure and considerations — written to the same standard across all seven.
          </p>
        </Prose>
        <div className="grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {EMIRATES.map((e) => (
            <RouteCard
              key={e.slug}
              slug={e.slug}
              arabicName={e.arabicName}
              name={e.name}
              tagline={e.tagline}
            />
          ))}
          <RouteCard
            slug=""
            arabicName=""
            name="The Capital Atlas"
            tagline="Compare the seven Emirates side by side in the geographic intelligence system."
            dark
          />
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <RouteCta label="Land intelligence" route={ROUTES.land} variant="outline" />
          <RouteCta label="Population and demographics" route={ROUTES.demographics} variant="quiet" />
        </div>
      </Section>
    </article>
  );
}

function RouteCard({
  slug,
  arabicName,
  name,
  tagline,
  dark = false,
}: {
  slug: string;
  arabicName: string;
  name: string;
  tagline: string;
  dark?: boolean;
}) {
  return (
    <RouteLink slug={slug} dark={dark}>
      {arabicName && (
        <p lang="ar" dir="rtl" className="font-arabic text-[clamp(15.5px,2.4vw,18px)] text-gold text-right">
          {arabicName}
        </p>
      )}
      <p className={`mt-2 font-display text-[clamp(19px,3.2vw,24px)] ${dark ? "text-champagne" : "text-charcoal"}`}>
        {name}
      </p>
      <div className={`my-3.5 w-10 ${dark ? "rule-champagne" : "rule-gold"}`} aria-hidden="true" />
      <p className={`text-[12.5px] leading-relaxed ${dark ? "text-ivory/70" : "text-grey"}`}>
        {tagline}
      </p>
    </RouteLink>
  );
}

function RouteLink({
  slug,
  dark,
  children,
}: {
  slug: string;
  dark?: boolean;
  children: React.ReactNode;
}) {
  return (
    <CtaLink href={slug ? ROUTES.emirate(slug) : ROUTES.mapIndex} dark={dark}>
      {children}
    </CtaLink>
  );
}

function CtaLink({
  href,
  dark,
  children,
}: {
  href: string;
  dark?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`group p-5 sm:p-7 text-left transition-colors ${
        dark ? "bg-forest hover:bg-charcoal" : "bg-ivory hover:bg-white"
      }`}
    >
      {children}
    </Link>
  );
}
