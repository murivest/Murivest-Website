import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  MapPin,
  Building2,
  Calendar,
  Ruler,
  TrendingUp,
  ArrowRight,
  Lock,
} from "lucide-react";
import InquiryForm from "./InquiryForm";
import { supabase } from "../lib/supabase";
import type { PropertyListing } from "../lib/types";
import {
  SITE,
  propertyTypeLabel,
  transactionTypeLabel,
  formatCurrency,
  formatSqft,
  formatCapRate,
  formatRentPSF,
} from "../lib/site";

interface PropertyDetailPageProps {
  typeSlug: string;
  transactionType: "sale" | "lease";
  slug: string;
}

export async function generatePropertyMetadata({
  typeSlug,
  transactionType,
  slug,
}: PropertyDetailPageProps): Promise<Metadata> {
  const { data } = await supabase
    .from("usa_properties")
    .select("title, description, city, state")
    .eq("slug", slug)
    .eq("property_type", typeSlug)
    .eq("transaction_type", transactionType)
    .eq("is_listed", true)
    .maybeSingle();

  if (!data) return { title: "Property not found" };

  const title = `${data.title} — ${transactionTypeLabel(transactionType)} | Murivest`;
  const description = data.description.slice(0, 160);
  const canonical = `https://${SITE.domain}/usa/commercial-real-estate/${typeSlug}/${transactionType === "sale" ? "for-sale" : "for-lease"}/${slug}`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "Murivest Group Ltd",
      locale: "en_US",
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function PropertyDetailPage({
  typeSlug,
  transactionType,
  slug,
}: PropertyDetailPageProps) {
  const { data } = await supabase
    .from("usa_properties")
    .select("*")
    .eq("slug", slug)
    .eq("property_type", typeSlug)
    .eq("transaction_type", transactionType)
    .eq("is_listed", true)
    .maybeSingle();

  const property = data as PropertyListing | null;

  if (!property) notFound();

  const label = propertyTypeLabel(typeSlug);
  const isSale = transactionType === "sale";
  const basePath = `/usa/commercial-real-estate/${typeSlug}`;
  const listingPath = isSale ? `${basePath}/for-sale` : `${basePath}/for-lease`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: property.title,
    description: property.description,
    url: `https://${SITE.domain}${listingPath}/${property.slug}`,
    category: label,
  };

  return (
    <main className="bg-[#F8F7F4] text-[#2C2C2C] antialiased selection:bg-[#8B7355]/20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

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
        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 pt-16 pb-16 lg:pt-20 lg:pb-20">
          <nav aria-label="Breadcrumb" className="mb-12">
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
                  href={basePath}
                  className="text-[#C9A87C] hover:text-white transition-colors duration-300"
                >
                  {label}
                </Link>
                <span aria-hidden="true" className="text-white/30">/</span>
              </li>
              <li className="flex items-center gap-3">
                <Link
                  href={listingPath}
                  className="text-[#C9A87C] hover:text-white transition-colors duration-300"
                >
                  {transactionTypeLabel(transactionType)}
                </Link>
                <span aria-hidden="true" className="text-white/30">/</span>
              </li>
              <li>
                <span aria-current="page" className="text-white">{property.title}</span>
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
            {label} · {transactionTypeLabel(transactionType)}
          </p>
          <h1 className="mt-4 max-w-4xl font-serif text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] text-[#F8F7F4]">
            {property.title}
          </h1>
          <div className="mt-6 flex items-center gap-2 text-[14px] text-white/75 font-light">
            <MapPin size={16} className="text-[#C9A87C]" />
            <span>
              {property.address_line ? `${property.address_line}, ` : ""}
              {property.city}, {property.state}
              {property.msa ? ` — ${property.msa} MSA` : ""}
            </span>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-[10px] tracking-[0.3em] uppercase text-white/50 font-light">
            <span>Confidential opportunity</span>
            <span aria-hidden="true" className="text-[#C9A87C]">·</span>
            <span>KYC/AML verified enquiries</span>
            <span aria-hidden="true" className="text-[#C9A87C]">·</span>
            <span>Adviser-coordinated</span>
          </div>
        </div>
      </section>

      {/* IMAGE */}
      <section className="bg-[#F8F7F4] px-6 md:px-12 lg:px-16">
        <div className="max-w-[1400px] mx-auto">
          <div className="relative aspect-[21/9] overflow-hidden border border-[#E5E2DC] bg-[#17251D]">
            {property.image_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={property.image_url}
                alt={property.title}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <Building2 size={56} className="text-[#C9A87C]" />
              </div>
            )}
            <div className="absolute left-0 top-0 bg-[#17251D]/90 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#F8F7F4]">
              {transactionTypeLabel(transactionType)}
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="bg-[#F8F7F4]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-20 lg:py-28">
          <div className="grid gap-16 lg:grid-cols-12 lg:items-start">
            {/* Main content */}
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-[1px] bg-[#8B7355]" />
                <p className="text-[10px] tracking-[0.35em] uppercase font-medium text-[#8B7355]">
                  Key Facts
                </p>
              </div>
              <div className="grid gap-px bg-[#E5E2DC] border border-[#E5E2DC] sm:grid-cols-2 lg:grid-cols-3">
                {isSale ? (
                  <>
                    <FactCard
                      icon={TrendingUp}
                      label="Asking Price"
                      value={formatCurrency(property.asking_price)}
                    />
                    {property.cap_rate != null && (
                      <FactCard
                        icon={TrendingUp}
                        label="Cap Rate"
                        value={formatCapRate(property.cap_rate)}
                      />
                    )}
                  </>
                ) : (
                  <>
                    <FactCard
                      icon={TrendingUp}
                      label="Asking Rent"
                      value={formatRentPSF(property.asking_rent_psf)}
                    />
                    {property.lease_type && (
                      <FactCard icon={Building2} label="Lease Type" value={property.lease_type} />
                    )}
                  </>
                )}
                {property.building_size_sqft && (
                  <FactCard
                    icon={Ruler}
                    label="Building Size"
                    value={formatSqft(property.building_size_sqft)}
                  />
                )}
                {property.land_size_acres && (
                  <FactCard
                    icon={Ruler}
                    label="Land Area"
                    value={`${property.land_size_acres} acres`}
                  />
                )}
                {property.year_built && (
                  <FactCard
                    icon={Calendar}
                    label="Year Built"
                    value={String(property.year_built)}
                  />
                )}
                {property.year_renovated && (
                  <FactCard
                    icon={Calendar}
                    label="Renovated"
                    value={String(property.year_renovated)}
                  />
                )}
                {property.occupancy != null && (
                  <FactCard
                    icon={Building2}
                    label="Occupancy"
                    value={`${property.occupancy}%`}
                  />
                )}
              </div>

              <div className="mt-14">
                <div className="flex items-center gap-3 mb-6">
                  <span className="w-8 h-[1px] bg-[#8B7355]" />
                  <p className="text-[10px] tracking-[0.35em] uppercase font-medium text-[#8B7355]">
                    Property Overview
                  </p>
                </div>
                <h2 className="font-serif text-3xl md:text-4xl text-[#2C2C2C] leading-[1.1]">
                  About this <em className="italic text-[#8B7355]">opportunity.</em>
                </h2>
                <p className="mt-6 whitespace-pre-line text-[15px] leading-[1.95] text-[#2C2C2C] font-light">
                  {property.description}
                </p>
              </div>

              {property.highlights && property.highlights.length > 0 && (
                <div className="mt-14">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="w-8 h-[1px] bg-[#8B7355]" />
                    <p className="text-[10px] tracking-[0.35em] uppercase font-medium text-[#8B7355]">
                      Key Highlights
                    </p>
                  </div>
                  <ul className="grid gap-px bg-[#E5E2DC] border border-[#E5E2DC] sm:grid-cols-2">
                    {property.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-3 bg-white p-6 text-[13px] leading-[1.75] text-[#5A5A5A] font-light"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#8B7355]" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {property.gallery_urls && property.gallery_urls.length > 0 && (
                <div className="mt-14">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="w-8 h-[1px] bg-[#8B7355]" />
                    <p className="text-[10px] tracking-[0.35em] uppercase font-medium text-[#8B7355]">
                      Gallery
                    </p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {property.gallery_urls.map((url, idx) => (
                      <div
                        key={idx}
                        className="aspect-[4/3] overflow-hidden border border-[#E5E2DC] bg-[#F8F7F4]"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={url}
                          alt={`${property.title} — image ${idx + 1}`}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar — inquiry form */}
            <div className="lg:col-span-4">
              <div className="sticky top-24 border border-[#E5E2DC] bg-white p-8">
                <p className="text-[10px] tracking-[0.35em] uppercase text-[#8B7355] font-medium">
                  Confidential Enquiry
                </p>
                <h2 className="mt-3 font-serif text-2xl text-[#2C2C2C] leading-[1.2]">
                  Inquire about this property
                </h2>
                <p className="mt-3 text-[13px] leading-[1.8] text-[#5A5A5A] font-light">
                  Contact our team to request full property details, financials and a confidential
                  discussion.
                </p>
                <div className="mt-4 flex items-center gap-2 border-y border-[#E5E2DC] py-3 text-[10px] uppercase tracking-[0.2em] text-[#8B7355]">
                  <Lock size={13} />
                  <span>Confidential — qualified investors only</span>
                </div>
                <div className="mt-6">
                  <InquiryForm
                    defaultType="property_inquiry"
                    propertyRef={property.slug}
                    variant="inline"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="bg-[#17251D] text-white">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 py-24 lg:py-28 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="w-8 h-[1px] bg-[#C9A87C]" />
            <p className="text-[10px] tracking-[0.35em] uppercase text-[#C9A87C] font-medium">
              Engage Murivest
            </p>
            <span className="w-8 h-[1px] bg-[#C9A87C]" />
          </div>
          <h2 className="mx-auto max-w-3xl font-serif text-3xl md:text-4xl lg:text-[2.75rem] text-[#F8F7F4] leading-[1.15]">
            Explore more opportunities.{" "}
            <em className="italic text-[#C9A87C]">Begin with a confidential briefing.</em>
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-[14px] leading-[1.9] text-white/70 font-light">
            Access our view of active and off-market US commercial real estate opportunities, or
            return to the {label.toLowerCase()} sector overview.
          </p>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/usa/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-[#F8F7F4] text-[#0B3D2E] text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#C9A87C] transition-colors duration-500"
            >
              Request a Mandate
            </Link>
            <Link
              href={listingPath}
              className="inline-flex items-center justify-center px-8 py-4 border border-white/40 text-[#F8F7F4] text-[11px] tracking-[0.2em] uppercase font-medium hover:border-[#C9A87C] hover:text-[#C9A87C] transition-colors duration-500"
            >
              More {label} {transactionTypeLabel(transactionType)}
            </Link>
            <Link
              href="/usa/commercial-real-estate"
              className="inline-flex items-center justify-center gap-2 text-[11px] tracking-[0.2em] uppercase font-medium text-[#C9A87C] hover:text-white transition-colors duration-300"
            >
              All Property Types
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function FactCard({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Building2;
  label: string;
  value: string;
}) {
  return (
    <div className="bg-white p-6">
      <div className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#5A5A5A]/80">
        <Icon size={14} className="text-[#8B7355]" />
        {label}
      </div>
      <div className="mt-2 font-serif text-xl text-[#0B3D2E]">{value}</div>
    </div>
  );
}
