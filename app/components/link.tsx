import type { ReactNode } from "react";

/** An underlined link in ballpoint blue. External links open in a new tab. */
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
      className={`marker marker-link underline decoration-blue decoration-2 underline-offset-4 ${className}`}
    >
      {children}
      {external && <span className="sr-only"> (opens in new tab)</span>}
    </a>
  );
}
