export function TagList({ tags, label }: { tags: string[]; label: string }) {
  return (
    <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={label}>
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full border border-border px-2.5 py-0.5 font-mono text-[11px] text-muted"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}
