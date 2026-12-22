import type { ReactNode } from "react";

const colours = {
  orange: "decoration-orange hover:text-orange",
  blue: "decoration-blue hover:text-blue",
  green: "decoration-green hover:text-green",
  pink: "decoration-pink hover:text-pink",
} as const;

export type LinkColour = keyof typeof colours;

/** An underlined link with a coloured underline. External links open in a new tab. */
export default function TextLink({
  href,
  children,
  colour = "orange",
  className = "",
}: {
  href: string;
  children: ReactNode;
  colour?: LinkColour;
  className?: string;
}) {
  const external = /^https?:/.test(href);
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`underline decoration-2 underline-offset-4 transition-all duration-200 hover:decoration-3 focus-visible:decoration-3 ${colours[colour]} ${className}`}
    >
      {children}
    </a>
  );
}
