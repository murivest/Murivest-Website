import Link from "next/link";
import { Building2 } from "lucide-react";
import PropertyCard from "./PropertyCard";
import { supabase } from "../lib/supabase";
import type { PropertyListing } from "../lib/types";

interface PropertyTypePageProps {
  type: {
    slug: string;
    label: string;
    description: string;
    transactionTypes: readonly string[];
  };
  sectorDetails: {
    marketContext: string;
    keyDrivers: string[];
    advisoryScope: string[];
  };
  heroImage: string;
}

const CTA_DARK =
  "inline-flex items-center justify-center px-8 py-4 bg-[#F8F7F4] text-[#0B3D2E] text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#C9A87C] transition-colors duration-500";

export default function PropertyTypePage({
  type,
  sectorDetails,
}: PropertyTypePageProps) {
  const slug = type.slug;

  return (
    <main className="bg-[#F8F7F4] text-[#2C2C2C] antialiased selection:bg-[#8B7355]/20">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#17251D] text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_80%_0%,rgba(201,168,124,0.14),transparent_60%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0B3D2E]/40 via-transparent to-black/30"
        />
        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 pt-16 pb-20 lg:pt-24 lg:pb-28">
          <nav aria-label="Breadcrumb" className="mb-16">
            <ol className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] tracking-[0.25em] uppercase">
              <li className="flex items-center gap-3">
                <Link href="/usa" className="text-[#C9A87C] hover:text-white transition-colors duration-300">
                  United States
                </Link>
                <span aria-hidden="true" className="text-white/30">/</span>
              </li>
              <li className="flex items-center gap-3">
                <Link
                  href="/usa/commercial-real-estate"
                  className="text-[#C9A87C] hover:text-white transition-colors duration-300"
                >
                  Commercial Real Estate
                </Link>
                <span aria-hidden="true" className="text-white/30">/</span>
              </li>
              <li>
                <span aria-current="page" className="text-white">{type.label}</span>
              </li>
            </ol>
          </nav>

          <p className="font-cinzel text-sm sm:text-base uppercase tracking-[0.3em] text-[#C9A87C]">
            Murivest
            <span className="font-jost ml-4 text-[10px] font-light tracking-[0.5em]">
              United States
            </span>
          </p>
          <div className="mt-3 h-px w-16 bg-[#C9A87C]/60" />

          <p className="font-jost mt-10 text-[10px] tracking-[0.35em] uppercase text-[#C9A87C] font-medium">
            {type.label} · US Commercial Real Estate
          </p>
          <h1 className="mt-4 max-w-4xl font-serif text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] text-[#F8F7F4]">
            {type.label} advisory and{" "}
            <em className="italic text-[#C9A87C]">mandate sourcing.</em>
          </h1>
          <p className="mt-8 max-w-2xl text-[15px] sm:text-[16px] leading-[1.9] text-white/80 font-light">
            {type.description}
          </p>

          <div className="mt-12 flex flex-col sm:flex-row gap-4">
            {type.transactionTypes.includes("sale") && (
              <Link href={`/usa/commercial-real-estate/${slug}/for-sale`} className={CTA_DARK}>
                {type.label} For Sale
              </Link>
            )}
            {type.transactionTypes.includes("lease") && (
              <Link
                href={`/usa/commercial-real-estate/${slug}/for-lease`}
                className="inline-flex items-center justify-center px-8 py-4 border border-white/40 text-[#F8F7F4] text-[11px] tracking-[0.2em] uppercase font-medium hover:border-[#C9A87C] hover:text-[#C9A87C] transition-colors duration-500"
              >
                {type.label} For Lease
              </Link>
            )}
            <Link
              href="/usa/contact"
              className="inline-flex items-center justify-center px-8 py-4 border border-white/40 text-[#F8F7F4] text-[11px] tracking-[0.2em] uppercase font-medium hover:border-[#C9A87C] hover:text-[#C9A87C] transition-colors duration-500"
            >
              Request a Mandate
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-[10px] tracking-[0.3em] uppercase text-white/50 font-light">
            <span>Mandate-only engagements</span>
            <span aria-hidden="true" className="text-[#C9A87C]">·</span>
            <span>KYC/AML verified</span>
            <span aria-hidden="true" className="text-[#C9A87C]">·</span>
            <span>Adviser-coordinated</span>
          </div>
        </div>
      </section>

      {/* MARKET CONTEXT */}
      <section id="market-context" className="scroll-mt-24 bg-[#F8F7F4]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-24 lg:py-32">
          <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3 mb-6">
                <span className="font-serif text-[15px] leading-none text-[#8B7355]">I</span>
                <span className="w-8 h-[1px] bg-[#8B7355]" />
                <p className="text-[10px] tracking-[0.35em] uppercase font-medium text-[#8B7355]">
                  Market Context
                </p>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-[2.75rem] text-[#2C2C2C] leading-[1.1]">
                {type.label} market{" "}
                <em className="italic text-[#8B7355]">dynamics.</em>
              </h2>
              <div className="w-16 h-[1px] bg-[#E5E2DC] mt-8 hidden lg:block" />
            </div>
            <div className="lg:col-span-8 lg:border-l lg:border-[#E5E2DC] lg:pl-16">
              <p className="text-[16px] leading-[1.9] text-[#2C2C2C] font-light">
                {sectorDetails.marketContext}
              </p>
              <div className="mt-10 border border-[#E5E2DC] bg-white">
                <div className="flex items-center gap-3 px-8 pt-6">
                  <span className="w-8 h-[1px] bg-[#C9A87C]" />
                  <p className="text-[10px] tracking-[0.35em] uppercase text-[#8B7355] font-medium">
                    At a glance
                  </p>
                </div>
                <p className="px-8 pb-8 pt-4 text-[14px] leading-[1.9] text-[#2C2C2C] font-light">
                  Murivest provides mandate-based {type.label.toLowerCase()} advisory and sourcing,
                  working alongside your own advisers, lenders and licensed US brokers. Engagements
                  require written scope, KYC/AML verification and confidentiality.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DRIVERS */}
      <section className="bg-white border-t border-[#E5E2DC]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-24 lg:py-32">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-16">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-6">
                <span className="font-serif text-[15px] leading-none text-[#8B7355]">II</span>
                <span className="w-8 h-[1px] bg-[#8B7355]" />
                <p className="text-[10px] tracking-[0.35em] uppercase font-medium text-[#8B7355]">
                  Demand Drivers
                </p>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-[2.75rem] text-[#2C2C2C] leading-[1.1]">
                What is shaping{" "}
                <em className="italic text-[#8B7355]">{type.label.toLowerCase()} demand.</em>
              </h2>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className="text-[14px] leading-[1.9] text-[#5A5A5A] font-light">
                Sector performance is decided by a small number of structural forces. These are the
                drivers we test in every {type.label.toLowerCase()} mandate.
              </p>
            </div>
          </div>
          <div className="grid gap-px bg-[#E5E2DC] border border-[#E5E2DC] sm:grid-cols-2 lg:grid-cols-3">
            {sectorDetails.keyDrivers.map((driver, i) => (
              <article
                key={driver}
                className="group bg-[#F8F7F4] p-8 lg:p-10 hover:bg-white transition-colors duration-500"
              >
                <p className="text-[11px] tracking-[0.2em] text-[#8B7355] font-medium mb-4">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="text-[15px] font-semibold tracking-wide text-[#2C2C2C] leading-relaxed">
                  {driver}
                </h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ADVISORY SCOPE */}
      <section className="bg-[#F8F7F4] border-t border-[#E5E2DC]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-24 lg:py-32">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-16">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-6">
                <span className="font-serif text-[15px] leading-none text-[#8B7355]">III</span>
                <span className="w-8 h-[1px] bg-[#8B7355]" />
                <p className="text-[10px] tracking-[0.35em] uppercase font-medium text-[#8B7355]">
                  Advisory Scope
                </p>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-[2.75rem] text-[#2C2C2C] leading-[1.1]">
                Where Murivest is{" "}
                <em className="italic text-[#8B7355]">engaged.</em>
              </h2>
            </div>
            <div className="lg:col-span-5 lg:self-end">
              <p className="text-[14px] leading-[1.9] text-[#5A5A5A] font-light">
                Every scope is documented in writing and tailored to the asset, market and strategy.
                We act as adviser and coordinator — never as principal, operator or broker of record.
              </p>
            </div>
          </div>
          <div className="border-t border-[#E5E2DC]">
            {sectorDetails.advisoryScope.map((scope, i) => (
              <div
                key={scope}
                className="grid md:grid-cols-12 gap-2 md:gap-8 py-6 border-b border-[#E5E2DC]"
              >
                <div className="md:col-span-4 flex items-baseline gap-4">
                  <span className="text-[11px] tracking-[0.2em] text-[#8B7355] font-medium">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-serif text-xl text-[#2C2C2C]">{scope}</span>
                </div>
                <p className="md:col-span-8 text-[13px] leading-[1.75] text-[#5A5A5A] font-light md:self-center">
                  Coordinated with your counsel, lenders and licensed US professionals under a
                  written mandate, with confidentiality and KYC/AML verification throughout.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PropertyTypeListings typeSlug={slug} label={type.label} />

      {/* CLOSING CTA */}
      <section className="bg-[#17251D] text-white">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-24 lg:py-32 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="w-8 h-[1px] bg-[#C9A87C]" />
            <p className="text-[10px] tracking-[0.35em] uppercase text-[#C9A87C] font-medium">
              Engage Murivest
            </p>
            <span className="w-8 h-[1px] bg-[#C9A87C]" />
          </div>
          <h2 className="mx-auto max-w-3xl font-serif text-3xl md:text-4xl lg:text-[2.75rem] text-[#F8F7F4] leading-[1.15]">
            Define your {type.label.toLowerCase()} mandate.{" "}
            <em className="italic text-[#C9A87C]">Begin with a confidential briefing.</em>
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-[14px] leading-[1.9] text-white/70 font-light">
            Whether acquiring, disposing, financing or leasing, we will map the opportunity set and
            the diligence path before any commitment is made.
          </p>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/usa/contact" className={CTA_DARK}>
              Request a Mandate
            </Link>
            <Link
              href="/usa/properties"
              className="inline-flex items-center justify-center px-8 py-4 border border-white/40 text-[#F8F7F4] text-[11px] tracking-[0.2em] uppercase font-medium hover:border-[#C9A87C] hover:text-[#C9A87C] transition-colors duration-500"
            >
              All Property Sectors
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

async function PropertyTypeListings({
  typeSlug,
  label,
}: {
  typeSlug: string;
  label: string;
}) {
  const { data } = await supabase
    .from("usa_properties")
    .select("*")
    .eq("is_listed", true)
    .eq("property_type", typeSlug)
    .order("published_at", { ascending: false })
    .limit(6);

  const properties = (data || []) as PropertyListing[];

  if (properties.length === 0) {
    return (
      <section className="bg-white border-t border-[#E5E2DC]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-24 lg:py-32">
          <div className="flex items-center gap-3 mb-6">
            <span className="font-serif text-[15px] leading-none text-[#8B7355]">IV</span>
            <span className="w-8 h-[1px] bg-[#8B7355]" />
            <p className="text-[10px] tracking-[0.35em] uppercase font-medium text-[#8B7355]">
              Current Opportunities
            </p>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl text-[#2C2C2C] leading-[1.1]">
            Active mandate{" "}
            <em className="italic text-[#8B7355]">offerings.</em>
          </h2>
          <div className="mt-10 flex items-center justify-center border border-[#E5E2DC] bg-[#F8F7F4] py-16 px-6">
            <div className="text-center max-w-md">
              <Building2 size={36} className="mx-auto text-[#8B7355]" />
              <p className="mt-4 text-[14px] leading-[1.8] text-[#5A5A5A] font-light">
                No public {label.toLowerCase()} listings are currently available. Opportunities are
                presented to qualified investors on a confidential basis — contact us for active
                and off-market mandates.
              </p>
              <Link
                href="/usa/contact"
                className="mt-6 inline-flex items-center justify-center px-6 py-3 bg-[#0B3D2E] text-[#F8F7F4] text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#8B7355] transition-colors duration-500"
              >
                Inquire About Opportunities
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white border-t border-[#E5E2DC]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-24 lg:py-32">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-16">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-6">
              <span className="font-serif text-[15px] leading-none text-[#8B7355]">IV</span>
              <span className="w-8 h-[1px] bg-[#8B7355]" />
              <p className="text-[10px] tracking-[0.35em] uppercase font-medium text-[#8B7355]">
                Current Opportunities
              </p>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-[2.75rem] text-[#2C2C2C] leading-[1.1]">
              Active mandate{" "}
              <em className="italic text-[#8B7355]">offerings.</em>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:self-end">
            <p className="text-[14px] leading-[1.9] text-[#5A5A5A] font-light">
              A sample of current {label.toLowerCase()} engagements. Additional opportunities are
              available to qualified investors on a confidential basis.
            </p>
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </section>
  );
}
