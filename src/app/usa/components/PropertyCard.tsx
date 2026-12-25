import Link from "next/link";
import { MapPin, Building2, Calendar } from "lucide-react";
import type { PropertyListing } from "../lib/types";
import {
  formatCurrency,
  formatSqft,
  formatCapRate,
  formatRentPSF,
  transactionTypeLabel,
} from "../lib/site";

export default function PropertyCard({ property }: { property: PropertyListing }) {
  const basePath = `/usa/commercial-real-estate/${property.property_type}`;
  const listingPath =
    property.transaction_type === "sale"
      ? `${basePath}/for-sale/${property.slug}`
      : `${basePath}/for-lease/${property.slug}`;

  return (
    <Link
      href={listingPath}
      className="group flex flex-col overflow-hidden border border-[#E5E2DC] bg-white transition-colors duration-500 hover:border-[#8B7355]"
    >
      <div className="relative aspect-[4/3] overflow-hidden border-b border-[#E5E2DC] bg-[#F8F7F4]">
        {property.image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={property.image_url}
            alt={property.title}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#17251D]">
            <Building2 size={36} className="text-[#C9A87C]" />
          </div>
        )}
        <div className="absolute left-0 top-0 bg-[#17251D]/90 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#F8F7F4]">
          {transactionTypeLabel(property.transaction_type)}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.25em] text-[#8B7355]">
          {property.property_type.replace(/_/g, " ")}
        </p>
        <h3 className="font-serif text-xl leading-snug text-[#2C2C2C] transition-colors duration-300 group-hover:text-[#8B7355]">
          {property.title}
        </h3>
        <div className="mt-3 flex items-center gap-1.5 text-[12px] text-[#5A5A5A]">
          <MapPin size={13} className="text-[#8B7355]" />
          <span>
            {property.city}, {property.state}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-[12px] text-[#5A5A5A]">
          {property.building_size_sqft && (
            <span className="flex items-center gap-1.5">
              <Building2 size={13} className="text-[#8B7355]" />
              {formatSqft(property.building_size_sqft)}
            </span>
          )}
          {property.year_built && (
            <span className="flex items-center gap-1.5">
              <Calendar size={13} className="text-[#8B7355]" />
              {property.year_built}
            </span>
          )}
        </div>

        <div className="mt-auto flex items-end justify-between border-t border-[#E5E2DC] pt-5">
          <div>
            {property.transaction_type === "sale" ? (
              <>
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#5A5A5A]/80">
                  Asking Price
                </div>
                <div className="mt-1 font-serif text-xl text-[#0B3D2E]">
                  {formatCurrency(property.asking_price)}
                </div>
                {property.cap_rate != null && (
                  <div className="mt-0.5 text-[11px] text-[#5A5A5A]/80">
                    {formatCapRate(property.cap_rate)} cap
                  </div>
                )}
              </>
            ) : (
              <>
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#5A5A5A]/80">
                  Asking Rent
                </div>
                <div className="mt-1 font-serif text-xl text-[#0B3D2E]">
                  {formatRentPSF(property.asking_rent_psf)}
                </div>
                {property.lease_type && (
                  <div className="mt-0.5 text-[11px] text-[#5A5A5A]/80">
                    {property.lease_type}
                  </div>
                )}
              </>
            )}
          </div>
          <span className="inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#8B7355] transition-colors duration-300 group-hover:text-[#2C2C2C]">
            Details
            <span className="h-[1px] w-5 bg-current transition-all duration-300 group-hover:w-8" />
          </span>
        </div>
      </div>
    </Link>
  );
}
