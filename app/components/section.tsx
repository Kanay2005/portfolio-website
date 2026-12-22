import type { ReactNode } from "react";

import RiseWords from "./rise-words";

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
        className="scroll-rise mb-10 font-display text-4xl font-extrabold tracking-tighter sm:text-5xl"
      >
        <RiseWords text={title} />
      </h2>
      {children}
    </section>
  );
}
