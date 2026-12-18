import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

/**
 * On phones the heading sticks to the top while its section scrolls, so you
 * always know where you are. On desktop the sidebar nav does that job.
 */
export default function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-16 lg:scroll-mt-24">
      <div className="sticky top-0 z-10 -mx-6 mb-6 bg-bg/85 px-6 py-4 backdrop-blur md:-mx-12 md:px-12 lg:static lg:mx-0 lg:mb-8 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
        <h2
          id={`${id}-heading`}
          className="font-serif text-2xl font-medium tracking-tight"
        >
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}
