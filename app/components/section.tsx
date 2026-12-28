import type { ReactNode } from "react";

export default function Section({
  id,
  number,
  title,
  children,
}: {
  id: string;
  number: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-8">
      <div className="mb-10 flex items-end gap-4 border-b border-ink/70 pb-3">
        <span className="font-mono text-sm text-red">{number}</span>
        <h2
          id={`${id}-heading`}
          className="font-display text-4xl leading-none font-extrabold tracking-tight [font-variation-settings:'wdth'_75] sm:text-6xl"
        >
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}
