import Image from "next/image";
import type { StaticImageData } from "next/image";
import type { ReactNode } from "react";

export function Hero({
  eyebrow,
  h1,
  h1Arabic,
  subheading,
  lead,
  image,
  imageAlt = "",
  positionNote,
  signatureLabel,
  size = "tall",
  children,
}: {
  eyebrow?: string;
  h1: string;
  h1Arabic?: string;
  subheading: string;
  lead?: string;
  image?: StaticImageData;
  imageAlt?: string;
  positionNote?: string;
  signatureLabel?: string;
  size?: "full" | "tall" | "mid";
  children?: ReactNode;
}) {
  const heights = {
    full: "mvx-hero-full",
    tall: "mvx-hero-tall",
    mid: "mvx-hero-mid",
  } as const;

  return (
    <header className={`relative ${heights[size]} flex items-end bg-forest`}>
      {image && (
        <div className="absolute inset-0">
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority={size !== "mid"}
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 hero-overlay" aria-hidden="true" />
        </div>
      )}
      <div className="relative mx-auto w-full max-w-[1180px] px-[var(--mvx-gutter)] pb-10 sm:pb-14 md:pb-20 pt-24 sm:pt-32 md:pt-44">
        {eyebrow && <p className="eyebrow mb-4 md:mb-6">{eyebrow}</p>}
        <h1 className="h1-display text-ivory text-[length:var(--mvx-h1)] max-w-[16ch]">
          {h1}
        </h1>
        {h1Arabic && (
          <p
            lang="ar"
            dir="rtl"
            className="font-arabic text-champagne text-[clamp(23px,5.2vw,40px)] leading-[1.5] mt-4 md:mt-5 text-right max-w-[24ch] ml-auto"
          >
            {h1Arabic}
          </p>
        )}
        <div className="rule-gold my-5 md:my-7 w-16 md:w-20" aria-hidden="true" />
        <p className="text-champagne text-[length:var(--mvx-lede)] leading-[1.6] font-body italic max-w-[52ch]">
          {subheading}
        </p>
        {lead && (
          <p className="text-ivory/85 text-[13.5px] sm:text-[15px] leading-[1.8] max-w-[62ch] mt-3 md:mt-4">{lead}</p>
        )}
        {positionNote && (
          <p className="mt-4 md:mt-5 max-w-[70ch] border-l-2 hairline pl-3.5 sm:pl-4 text-[12px] sm:text-[13px] leading-relaxed text-champagne/85 italic">
            {positionNote}
          </p>
        )}
        {signatureLabel && (
          <p className="mt-5 md:mt-6 inline-flex items-center gap-2.5 sm:gap-3 border hairline-ivory px-3.5 sm:px-4 py-2 text-[10px] sm:text-[11px] uppercase tracking-[0.24em] sm:tracking-[0.3em] text-champagne">
            {signatureLabel}
          </p>
        )}
        {children && <div className="mt-6 md:mt-9 flex flex-wrap gap-3 md:gap-4">{children}</div>}
      </div>
    </header>
  );
}
