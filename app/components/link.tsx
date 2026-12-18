import type { ReactNode } from "react";

/** A plain underlined text link. External links open in a new tab. */
export default function TextLink({ href, children }: { href: string; children: ReactNode }) {
  const external = /^https?:/.test(href);
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="underline decoration-muted/60 decoration-1 underline-offset-[3px] transition-colors hover:decoration-text"
    >
      {children}
    </a>
  );
}
