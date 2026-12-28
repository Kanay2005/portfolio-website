import { experience } from "@/app/data/experience";

import Section from "../section";

export default function Experience() {
  const [lead, ...rest] = experience;

  return (
    <Section id="experience" label="01" title="Work and study">
      <article className="spotlight reveal p-7 sm:p-10">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h3 className="font-display text-3xl font-bold tracking-tight [font-variation-settings:'wdth'_80] sm:text-4xl">
            {lead.place}
          </h3>
          <p className="font-mono text-sm text-muted">{lead.period}</p>
        </div>
        <p className="mt-1 text-accent">{lead.role}</p>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/85">{lead.text}</p>
        {lead.stack && (
          <ul className="mt-6 flex flex-wrap gap-2">
            {lead.stack.map((tool) => (
              <li key={tool} className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted">
                {tool}
              </li>
            ))}
          </ul>
        )}
      </article>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {rest.map((item) => (
          <article key={`${item.place}-${item.role}`} className="spotlight reveal p-7">
            <p className="font-mono text-sm text-muted">{item.period}</p>
            <h3 className="mt-2 text-xl font-semibold tracking-tight">{item.place}</h3>
            <p className="text-accent">{item.role}</p>
            <p className="mt-3 text-white/80">{item.text}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
