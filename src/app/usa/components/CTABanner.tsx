import Link from "next/link";

interface CTABannerProps {
  title: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

const FOCUS =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B7355] focus-visible:ring-offset-2";

/** Restyled to the 1031-exchange editorial system. */
export default function CTABanner({
  title,
  description,
  primaryLabel = "Request a Mandate",
  primaryHref = "/usa/contact",
  secondaryLabel,
  secondaryHref,
}: CTABannerProps) {
  return (
    <section className="bg-[#17251D] text-white">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12 lg:px-16 py-20 lg:py-28">
        <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-[#C9A87C]" />
              <p className="text-[10px] font-medium uppercase tracking-[0.35em] text-[#C9A87C]">
                Engage Murivest
              </p>
            </div>
            <h2 className="font-serif text-3xl leading-[1.15] text-[#F8F7F4] md:text-4xl lg:text-[2.75rem]">
              {title}
            </h2>
            {description && (
              <p className="mt-6 max-w-xl text-[14px] leading-[1.9] text-white/70 font-light">
                {description}
              </p>
            )}
          </div>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              href={primaryHref}
              className={`inline-flex items-center justify-center bg-[#F8F7F4] px-8 py-4 text-[11px] font-medium uppercase tracking-[0.2em] text-[#0B3D2E] transition-colors duration-500 hover:bg-[#C9A87C] ${FOCUS} focus-visible:ring-offset-[#17251D]`}
            >
              {primaryLabel}
            </Link>
            {secondaryLabel && secondaryHref && (
              <Link
                href={secondaryHref}
                className={`inline-flex items-center justify-center border border-white/40 px-8 py-4 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F8F7F4] transition-colors duration-500 hover:border-[#C9A87C] hover:text-[#C9A87C] ${FOCUS} focus-visible:ring-offset-[#17251D]`}
              >
                {secondaryLabel}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
