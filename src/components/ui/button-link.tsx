import type { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonLinkProps = {
  children: ReactNode;
  disabled?: boolean;
  href: string;
  variant?: "primary" | "secondary";
} & AnchorHTMLAttributes<HTMLAnchorElement>;

const baseClass =
  "inline-flex min-h-10 items-center justify-center border px-4 py-2 text-center text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 ease-editorial";

const variants = {
  primary: "border-paper bg-paper text-ink hover:border-muted hover:bg-muted",
  secondary: "border-line text-paper hover:border-paper hover:bg-paper hover:text-ink"
};

export function ButtonLink({
  children,
  className = "",
  disabled = false,
  href,
  rel,
  target,
  variant = "primary",
  ...props
}: ButtonLinkProps) {
  const classes = `${baseClass} ${variants[variant]} ${className}`;

  if (disabled || !href) {
    return (
      <span aria-disabled="true" className={`${classes} cursor-not-allowed opacity-50`}>
        {children}
      </span>
    );
  }

  const isExternal = href.startsWith("http");
  const opensNewTab = isExternal || target === "_blank";

  return (
    <a
      className={classes}
      href={href}
      rel={opensNewTab ? rel ?? "noreferrer" : rel}
      target={isExternal ? target ?? "_blank" : target}
      {...props}
    >
      {children}
    </a>
  );
}
