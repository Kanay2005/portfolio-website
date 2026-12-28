import type { ReactNode } from "react";

export default function Section({
  id,
  label,
  title,
  children,
}: {
  id: string;
  /** A small line above the title, like a chapter number. */
  label: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-12">
      <p className="font-mono text-xs tracking-widest text-accent uppercase">{label}</p>
      <h2
        id={`${id}-heading`}
        className="mt-3 mb-10 font-display text-4xl font-extrabold tracking-tight [font-variation-settings:'wdth'_75] sm:text-6xl"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}
