import { experience } from "@/app/data/experience";

import Section from "../section";

export default function Experience() {
  return (
    <Section id="experience" title="Work and study">
      <ol className="relative">
        {experience.map((item) => (
          <li
            key={`${item.place}-${item.role}`}
            className="group grid gap-1 sm:grid-cols-[10rem_1fr] sm:gap-8"
          >
            <p className="hidden pt-1 text-sm font-semibold text-muted sm:block">{item.period}</p>
            <div className="relative border-l-2 border-border pb-10 pl-6 group-last:pb-0 sm:pl-8">
              <span
                aria-hidden="true"
                className="absolute top-2 -left-[7px] h-3 w-3 rounded-full bg-orange ring-4 ring-bg"
              />
              <p className="text-sm font-semibold text-muted sm:hidden">{item.period}</p>
              <h3 className="font-display text-xl font-bold tracking-tight">{item.place}</h3>
              <p className="text-muted">{item.role}</p>
              <p className="mt-2 max-w-2xl">{item.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
