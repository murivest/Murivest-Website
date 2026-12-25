import { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

/** Legacy USA layout primitive — restyled to the 1031-exchange editorial system. */
export function Section({ children, className = "", id }: SectionProps) {
  return (
    <section id={id} className={`px-6 md:px-12 lg:px-16 ${className}`}>
      <div className="mx-auto max-w-[1400px]">{children}</div>
    </section>
  );
}

interface EyebrowProps {
  children: ReactNode;
  className?: string;
}

export function Eyebrow({ children, className = "" }: EyebrowProps) {
  return (
    <span
      className={`inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.35em] text-[#8B7355] before:block before:h-px before:w-8 before:bg-[#8B7355] ${className}`}
    >
      {children}
    </span>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  return (
    <div
      className={`${
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"
      } ${className}`}
    >
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="mt-5 font-serif text-3xl leading-[1.1] text-[#2C2C2C] md:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-[14px] leading-[1.9] text-[#5A5A5A] font-light text-pretty">
          {description}
        </p>
      )}
    </div>
  );
}
