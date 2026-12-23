import type { ReactNode } from "react";

/**
 * The one row layout every section uses: a narrow column for the date, venue
 * or year, and the content beside it. Keeps a single left edge for text.
 */
export default function Entry({
  meta,
  children,
}: {
  meta?: ReactNode;
  children: ReactNode;
}) {
  return (
    <li className="grid gap-1 sm:grid-cols-[8rem_1fr] sm:gap-8">
      <p
        className={`pt-1 text-sm font-semibold text-muted ${meta ? "" : "hidden sm:block"}`}
      >
        {meta}
      </p>
      <div>{children}</div>
    </li>
  );
}

export function EntryTitle({
  children,
  as: Tag = "h3",
}: {
  children: ReactNode;
  as?: "h3" | "h4";
}) {
  return <Tag className="text-lg font-semibold tracking-tight">{children}</Tag>;
}
