import type { ReactNode } from "react";

type SectionHeadingProps = {
  children?: ReactNode;
  eyebrow: string;
  title: string;
};

export function SectionHeading({ children, eyebrow, title }: SectionHeadingProps) {
  return (
    <div className="max-w-3xl">
      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">{eyebrow}</p>
      <h2 className="mt-3 max-w-3xl text-balance font-display text-2xl font-normal leading-tight text-paper sm:text-3xl lg:text-4xl">
        {title}
      </h2>
      {children ? <div className="mt-4 text-sm leading-7 text-muted">{children}</div> : null}
    </div>
  );
}
