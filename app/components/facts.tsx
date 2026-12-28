import { site } from "@/app/data/site";

/** The three headline facts, set large, just under the hero. */
export default function Facts() {
  return (
    <ul className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3">
      {site.facts.map((fact) => (
        <li key={fact.value} className="reveal bg-panel px-6 py-7 sm:px-8 sm:py-9">
          <p className="glow-text font-display text-5xl font-extrabold tracking-tight [font-variation-settings:'wdth'_75] sm:text-6xl">
            {fact.value}
          </p>
          <p className="mt-2 text-muted">{fact.label}</p>
        </li>
      ))}
    </ul>
  );
}
