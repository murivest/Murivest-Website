import type { ReactNode } from "react";

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`eyebrow ${className}`}>{children}</p>;
}

export function SectionHeading({
  eyebrow,
  title,
  dark = false,
  className = "",
}: {
  eyebrow?: string;
  title: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h2
        className={`font-display text-[length:var(--mvx-h2)] leading-[1.1] ${
          dark ? "text-ivory" : "text-charcoal"
        }`}
      >
        {title}
      </h2>
      <div className="rule-gold mt-4 md:mt-5 w-14 md:w-16" aria-hidden="true" />
    </div>
  );
}

export function Section({
  id,
  eyebrow,
  title,
  children,
  dark = false,
  className = "",
  tight = false,
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  children: ReactNode;
  dark?: boolean;
  className?: string;
  tight?: boolean;
}) {
  return (
    <section
      id={id}
      className={`${dark ? "bg-forest text-ivory" : "bg-ivory text-charcoal"} ${
        tight
          ? "py-[var(--mvx-section-y-tight)]"
          : "py-[var(--mvx-section-y)]"
      } ${className}`}
    >
      <div className="mx-auto max-w-[1180px] px-[var(--mvx-gutter)]">
        {(eyebrow || title) && (
          <SectionHeading eyebrow={eyebrow} title={title ?? ""} dark={dark} className="mb-8 md:mb-14" />
        )}
        {children}
      </div>
    </section>
  );
}

export function Prose({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`prose-murivest text-[14px] sm:text-[15px] leading-[1.85] text-grey max-w-[68ch] ${className}`}>
      {children}
    </div>
  );
}
