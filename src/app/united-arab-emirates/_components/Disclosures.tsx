import { DISCLOSURES, CORPORATE_DISCLOSURE, REVIEW_DATE } from "../_lib/site";

export function DisclosureBlock({
  kind,
  className = "",
}: {
  kind: "taxLegal" | "assetClassPage" | "privateClientForm" | "calculator" | "methodology";
  className?: string;
}) {
  const text = DISCLOSURES[kind];
  return (
    <aside className={`border-l-2 hairline pl-5 py-1 ${className}`} aria-label="Mandatory disclosure">
      <p className="text-[12.5px] leading-relaxed text-grey italic">{text}</p>
      {kind === "methodology" && (
        <p className="mt-2 text-[12px] text-grey">Last reviewed {REVIEW_DATE}.</p>
      )}
    </aside>
  );
}

export function CorporateDisclosure({ className = "" }: { className?: string }) {
  return (
    <div className={className} aria-label="Corporate disclosure">
      <p className="eyebrow mb-3">Corporate disclosure</p>
      <p className="text-[12px] leading-relaxed text-champagne/80">{CORPORATE_DISCLOSURE}</p>
    </div>
  );
}
