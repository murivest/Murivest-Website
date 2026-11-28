import Link from "next/link";
import { ROUTES } from "../_lib/site";

/* Locked CTA labels are rendered verbatim — never paraphrased.
   All internal CTAs resolve under /united-arab-emirates/…

   Institutional Merge button grammar:
   · primary pill   — solid forest, cream text, radius 9999px
   · secondary      — 1.5px forest stroke, 5px radius
   · champagne      — dark-surface variant, pill, champagne stroke
   · quiet          — ghost, no border, hover tint */

const BASE =
  "inline-flex min-h-[44px] items-center justify-center gap-2.5 px-[clamp(20px,3.4vw,30px)] py-[clamp(11px,1.5vw,13px)] text-[clamp(10.5px,0.9vw,12px)] font-medium tracking-[0.16em] sm:tracking-[0.18em] uppercase transition-colors duration-200";

const STYLES = {
  solid: "mvx-btn-primary",
  outline: "mvx-btn-secondary",
  champagne:
    "inline-flex min-h-[44px] items-center justify-center gap-2.5 px-[clamp(20px,3.4vw,30px)] py-[clamp(11px,1.5vw,13px)] text-[clamp(10.5px,0.9vw,12px)] font-medium tracking-[0.16em] sm:tracking-[0.18em] uppercase border border-champagne text-champagne rounded-[var(--mvx-r-pill)] transition-colors duration-200 hover:bg-champagne hover:text-forest",
  quiet: "mvx-btn-ghost px-0! py-0! min-h-0!",
} as const;

type Variant = "solid" | "outline" | "champagne" | "quiet";

export function PrivateAccessCta({
  variant = "solid",
  className = "",
}: {
  variant?: Variant;
  className?: string;
}) {
  return (
    <Link href={ROUTES.privateClient} className={`${BASE} ${STYLES[variant]} ${className}`}>
      Request Private Access
    </Link>
  );
}

export function RouteCta({
  label,
  route,
  anchor,
  variant = "solid",
  className = "",
}: {
  label: string;
  route: string;
  anchor?: string;
  variant?: Variant;
  className?: string;
}) {
  const href = anchor ? `${route}#${anchor}` : route;
  return (
    <Link href={href} className={`${BASE} ${STYLES[variant]} ${className}`}>
      {label}
      {variant === "quiet" && <span aria-hidden="true">&nbsp;&rarr;</span>}
    </Link>
  );
}

export function ExternalCta({
  label,
  href,
  variant = "outline",
  className = "",
}: {
  label: string;
  href: string;
  variant?: Variant;
  className?: string;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${BASE} ${STYLES[variant]} ${className}`}>
      {label}
    </a>
  );
}
