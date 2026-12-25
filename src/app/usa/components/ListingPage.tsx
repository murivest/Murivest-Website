import Link from "next/link";
import { Building2 } from "lucide-react";
import PropertyCard from "./PropertyCard";
import { supabase } from "../lib/supabase";
import type { PropertyListing } from "../lib/types";
import { PROPERTY_TYPES, propertyTypeLabel } from "../lib/site";

interface ListingPageData {
  typeSlug: string;
  transactionType: "sale" | "lease";
}

const CTA_DARK =
  "inline-flex items-center justify-center px-8 py-4 bg-[#F8F7F4] text-[#0B3D2E] text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#C9A87C] transition-colors duration-500";

export default async function ListingPage({ typeSlug, transactionType }: ListingPageData) {
  const type = PROPERTY_TYPES.find((p) => p.slug === typeSlug);
  const label = type?.label || propertyTypeLabel(typeSlug);
  const isSale = transactionType === "sale";
  const transactionLabel = isSale ? "For Sale" : "For Lease";

  const { data } = await supabase
    .from("usa_properties")
    .select("*")
    .eq("is_listed", true)
    .eq("property_type", typeSlug)
    .eq("transaction_type", transactionType)
    .order("published_at", { ascending: false });

  const properties = (data || []) as PropertyListing[];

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
                  USA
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
              <li className="flex items-center gap-3">
                <Link
                  href={`/usa/commercial-real-estate/${typeSlug}`}
                  className="text-[#C9A87C] hover:text-white transition-colors duration-300"
                >
                  {label}
                </Link>
                <span aria-hidden="true" className="text-white/30">/</span>
              </li>
              <li>
                <span aria-current="page" className="text-white">{transactionLabel}</span>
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
            {label} · {transactionLabel}
          </p>
          <h1 className="mt-4 max-w-4xl font-serif text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] text-[#F8F7F4]">
            {label} {transactionLabel.toLowerCase()} opportunities in the{" "}
            <em className="italic text-[#C9A87C]">United States.</em>
          </h1>
          <p className="mt-8 max-w-2xl text-[15px] sm:text-[16px] leading-[1.9] text-white/80 font-light">
            {isSale
              ? `Current ${label.toLowerCase()} disposition mandates and acquisition opportunities available through Murivest. Additional off-market opportunities are available to qualified investors on a confidential basis.`
              : `Current ${label.toLowerCase()} leasing opportunities available through Murivest. Contact us for additional lease availabilities and tenant representation coordination.`}
          </p>

          <div className="mt-12 flex flex-col sm:flex-row gap-4">
            <Link href="/usa/contact" className={CTA_DARK}>
              Request a Confidential Briefing
            </Link>
            <Link
              href={`/usa/commercial-real-estate/${typeSlug}`}
              className="inline-flex items-center justify-center px-8 py-4 border border-white/40 text-[#F8F7F4] text-[11px] tracking-[0.2em] uppercase font-medium hover:border-[#C9A87C] hover:text-[#C9A87C] transition-colors duration-500"
            >
              {label} Sector Overview
            </Link>
          </div>
        </div>
      </section>

      {/* LISTINGS */}
      <section className="bg-[#F8F7F4]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-24 lg:py-32">
          {properties.length === 0 ? (
            <div className="border border-[#E5E2DC] bg-white px-6 py-20 text-center">
              <Building2 size={40} className="mx-auto text-[#8B7355]" />
              <p className="mt-6 text-[10px] tracking-[0.35em] uppercase text-[#8B7355] font-medium">
                Current Opportunities
              </p>
              <h2 className="mt-3 font-serif text-3xl md:text-4xl text-[#2C2C2C] leading-[1.15]">
                No public {transactionLabel.toLowerCase()} listings{" "}
                <em className="italic text-[#8B7355]">currently available.</em>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-[14px] leading-[1.9] text-[#5A5A5A] font-light">
                {isSale
                  ? `Murivest's current ${label.toLowerCase()} opportunities are available to qualified investors on a confidential basis. Contact us to discuss active and off-market engagements.`
                  : `Murivest's current ${label.toLowerCase()} lease availabilities are available through our advisory team. Contact us for current and upcoming lease opportunities.`}
              </p>
              <Link
                href="/usa/contact"
                className="mt-8 inline-flex items-center justify-center px-8 py-4 bg-[#0B3D2E] text-[#F8F7F4] text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#8B7355] transition-colors duration-500"
              >
                Inquire About Opportunities
              </Link>
            </div>
          ) : (
            <>
              <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 mb-16">
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="w-8 h-[1px] bg-[#8B7355]" />
                    <p className="text-[10px] tracking-[0.35em] uppercase font-medium text-[#8B7355]">
                      Active Mandate Offerings
                    </p>
                  </div>
                  <h2 className="font-serif text-3xl md:text-4xl lg:text-[2.75rem] text-[#2C2C2C] leading-[1.1]">
                    {properties.length} {label} {transactionLabel.toLowerCase()}{" "}
                    <em className="italic text-[#8B7355]">
                      {properties.length === 1 ? "opportunity" : "opportunities"}.
                    </em>
                  </h2>
                </div>
                <div className="lg:col-span-5 lg:self-end">
                  <p className="text-[14px] leading-[1.9] text-[#5A5A5A] font-light">
                    Information is provided to qualified investors on a confidential basis. All
                    engagements are subject to written scope, KYC/AML verification and
                    confidentiality.
                  </p>
                </div>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {properties.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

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
            Discuss {label.toLowerCase()} {isSale ? "investment sales" : "leasing"}.{" "}
            <em className="italic text-[#C9A87C]">Begin with a confidential briefing.</em>
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-[14px] leading-[1.9] text-white/70 font-light">
            {isSale
              ? "Contact us to access confidential and off-market opportunities aligned with your investment criteria."
              : "Contact us for current lease availabilities and tenant representation coordination."}
          </p>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/usa/contact" className={CTA_DARK}>
              Request a Mandate
            </Link>
            <Link
              href={`/usa/commercial-real-estate/${typeSlug}`}
              className="inline-flex items-center justify-center px-8 py-4 border border-white/40 text-[#F8F7F4] text-[11px] tracking-[0.2em] uppercase font-medium hover:border-[#C9A87C] hover:text-[#C9A87C] transition-colors duration-500"
            >
              Back to {label}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
