import type { ReactNode } from "react";

/** A link with a small arrow, highlighted on hover. External links open in a new tab. */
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
      className={`marker-link ${className}`}
    >
      {children}
      <svg viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.500" aria-hidden="true">
        <path d="M1.500 8.500 8.500 1.500M3 1.500h5.500V7" />
      </svg>
      {external && <span className="sr-only"> (opens in new tab)</span>}
    </a>
  );
}
