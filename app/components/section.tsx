import type { ReactNode } from "react";

export default function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-12">
      <h2
        id={`${id}-heading`}
        className="mb-8 text-3xl font-semibold tracking-tight sm:text-4xl"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}
