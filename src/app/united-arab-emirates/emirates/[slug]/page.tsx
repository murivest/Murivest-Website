import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Hero } from "../../_components/Hero";
import { Section, SectionHeading, Prose } from "../../_components/Section";
import { RouteCta } from "../../_components/Cta";
import { DisclosureBlock } from "../../_components/Disclosures";
import { JsonLd } from "../../_components/JsonLd";
import { ROUTES } from "../../_lib/site";
import { EMIRATE_BY_SLUG, EMIRATES } from "../../_lib/emirates";
import { EMIRATE_REGULATIONS } from "../../_lib/regulatory";
import { REVIEW_DATE } from "../../_lib/site";
import { buildEmirateMetadata, webpageSchema, breadcrumbSchema } from "../../_lib/seo";

export function generateStaticParams() {
  return EMIRATES.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return buildEmirateMetadata(slug);
}

export default async function EmiratePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const emirate = EMIRATE_BY_SLUG[slug];
  if (!emirate) notFound();

  const path = ROUTES.emirate(slug);

  return (
    <article>
      <JsonLd
        data={[
          webpageSchema(path, `${emirate.name} — The Seven Emirates`),
          breadcrumbSchema(path),
        ]}
      />

      {/* Emirate hero — English and Arabic introduction */}
      <Hero
        eyebrow={`Murivest UAE · The Seven Emirates · ${emirate.name}`}
        h1={emirate.name}
        h1Arabic={emirate.arabicName}
        subheading={emirate.tagline}
        image={emirate.image}
        imageAlt={`${emirate.name}, United Arab Emirates — architectural and geographic view`}
        size="tall"
      >
        <RouteCta label="Explore UAE Intelligence" route={ROUTES.home} anchor="pillars" variant="champagne" />
        <RouteCta label="Open the Capital Atlas" route={ROUTES.mapIndex} variant="outline" />
      </Hero>

      {/* Introduction + facts */}
      <Section className="bg-ivory" eyebrow={`Introduction · ${emirate.name}`}>
        <div className="grid gap-12 md:grid-cols-[1.2fr_0.8fr]">
          <div>
            {emirate.introEn.map((p, i) => (
              <p key={i} className="mb-5 text-[14px] sm:text-[15px] leading-[1.85] text-grey max-w-[70ch]">
                {p}
              </p>
            ))}
            <p
              lang="ar"
              dir="rtl"
              className="font-arabic text-[clamp(15px,2.2vw,17px)] leading-[2] text-charcoal/85 border-r-2 border-gold pr-5 text-right max-w-[62ch] ml-auto"
            >
              {emirate.introAr}
            </p>
          </div>
          <aside className="mvx-card p-5 sm:p-7 self-start">
            <p className="eyebrow mb-4">Profile facts</p>
            <dl className="divide-y hairline-grey">
              {emirate.facts.map((f) => (
                <div key={f.label} className="py-3.5">
                  <dt className="text-[11px] tracking-[0.16em] uppercase text-grey">{f.label}</dt>
                  <dd className="mt-1 text-[14px] text-charcoal">{f.value}</dd>
                  {f.note && (
                    <dd className="mt-1.5 text-[11.5px] leading-relaxed text-grey italic">{f.note}</dd>
                  )}
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </Section>

      {/* Districts + jurisdiction */}
      <Section className="bg-tint" eyebrow={`Commercial geography · ${emirate.name}`} title="Districts and jurisdiction">
        <div className="grid gap-10 lg:grid-cols-[0.55fr_0.45fr]">
          <div>
            <p className="eyebrow">Commercial districts and zones</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {emirate.districts.map((d) => (
                <span
                  key={d}
                  className="inline-block border hairline-grey bg-white px-3 py-1.5 text-[12px] text-charcoal/80"
                >
                  {d}
                </span>
              ))}
            </div>
            <p className="mt-4 max-w-[64ch] text-[12px] italic leading-relaxed text-grey/85">
              District framing is structural. Area designation, ownership eligibility and permitted
              use are set at parcel level by the emirate&rsquo;s authorities and must be verified per
              asset — the register below shows where.
            </p>
          </div>
          <div className="mvx-card p-5 sm:p-7 self-start">
            <p className="eyebrow">Ownership and regulation — {emirate.name}</p>
            {(() => {
              const reg = EMIRATE_REGULATIONS.find((r) => r.slug === slug);
              if (!reg) return null;
              return (
                <>
                  <p className="mt-3 text-[13px] leading-[1.8] text-grey">{reg.ownershipChannel}</p>
                  <p className="mt-4 text-[10.5px] tracking-[0.2em] uppercase text-charcoal/55">
                    Authorities of record
                  </p>
                  <ul className="mt-2 divide-y hairline-grey">
                    {reg.authorities.map((a) => (
                      <li key={a.name} className="flex flex-wrap items-baseline justify-between gap-x-3 py-2.5">
                        <span className="text-[13px] font-medium text-charcoal">{a.name}</span>
                        <span className="text-[11px] text-grey/75">{a.role}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t hairline-grey pt-4">
                    <RouteCta label="Regulatory directory" route={ROUTES.regulatoryDirectory} variant="outline" />
                    <span className="text-[11px] tracking-[0.14em] uppercase text-charcoal/45">
                      Reviewed {REVIEW_DATE}
                    </span>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      </Section>

      {/* Economy + Land */}
      <Section dark className="bg-forest">
        <div className="grid gap-14 md:grid-cols-2">
          <div>
            <SectionHeading eyebrow={emirate.economy.heading} title="The economic engine" dark />
            <Prose className="mt-6 text-ivory/75">
              {emirate.economy.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </Prose>
          </div>
          <div>
            <SectionHeading eyebrow={emirate.land.heading} title="Land and geography" dark />
            <Prose className="mt-6 text-ivory/75">
              {emirate.land.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </Prose>
          </div>
        </div>
      </Section>

      {/* Property + Infrastructure */}
      <Section className="bg-ivory">
        <div className="grid gap-14 md:grid-cols-2">
          <div>
            <SectionHeading eyebrow={emirate.property.heading} title="Commercial property profile" />
            <Prose className="mt-6">
              {emirate.property.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </Prose>
          </div>
          <div>
            <SectionHeading
              eyebrow={emirate.infrastructure.heading}
              title="Infrastructure and connectivity"
            />
            <Prose className="mt-6">
              {emirate.infrastructure.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </Prose>
          </div>
        </div>
      </Section>

      {/* Considerations */}
      <Section dark className="bg-charcoal">
        <div className="grid gap-12 md:grid-cols-[1.15fr_0.85fr] items-start">
          <div>
            <SectionHeading eyebrow={emirate.considerations.heading} title="Considerations for capital" dark />
            <Prose className="mt-6 text-ivory/75">
              {emirate.considerations.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </Prose>
            <div className="mt-8 flex flex-wrap gap-4">
              <RouteCta label="Confidential engagement" route={ROUTES.privateClient} variant="champagne" />
              <RouteCta label="The Capital Atlas" route={ROUTES.mapIndex} variant="quiet" />
            </div>
          </div>
          <div className="relative min-h-[240px] border hairline-ivory">
            <Image
              src={emirate.image}
              alt={`${emirate.name} — landscape and architecture`}
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-forest/25" aria-hidden="true" />
          </div>
        </div>
      </Section>

      <Section className="bg-ivory" tight>
        <DisclosureBlock kind="methodology" />
      </Section>
    </article>
  );
}
