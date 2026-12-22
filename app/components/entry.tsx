import type { ReactNode } from "react";

/**
 * The one row layout every section uses: a narrow column for the date, venue
 * or year, and the content beside it. Keeps a single left edge for text.
 * Each row fades up as it scrolls into view.
 */
export default function Entry({ meta, children }: { meta?: ReactNode; children: ReactNode }) {
  return (
    <li className="reveal grid gap-1 sm:grid-cols-[8rem_1fr] sm:gap-8">
      <p className={`pt-1 text-sm font-semibold text-muted ${meta ? "" : "hidden sm:block"}`}>{meta}</p>
      <div>{children}</div>
    </li>
  );
}

export function EntryTitle({ children }: { children: ReactNode }) {
  return <h3 className="font-display text-xl font-bold tracking-tight">{children}</h3>;
}
