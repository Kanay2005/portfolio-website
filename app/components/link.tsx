import type { ReactNode } from "react";

/** An underlined link in the accent colour. External links open in a new tab. */
export default function TextLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  const external = /^https?:/.test(href);
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`underline decoration-accent/70 decoration-2 underline-offset-4 transition-all duration-200 hover:text-accent hover:decoration-accent hover:decoration-3 focus-visible:decoration-3 ${className}`}
    >
      {children}
      {external && <span className="sr-only"> (opens in new tab)</span>}
    </a>
  );
}
