import { experience } from "@/app/data/experience";

import Entry, { EntryTitle } from "../entry";
import Section from "../section";

export default function Experience() {
  return (
    <Section id="experience" title="Work and study">
      <ul className="space-y-10">
        {experience.map((item) => (
          <Entry key={`${item.place}-${item.role}`} meta={item.period}>
            <EntryTitle>{item.place}</EntryTitle>
            <p className="text-muted">{item.role}</p>
            <p className="mt-2 max-w-2xl">{item.text}</p>
          </Entry>
        ))}
      </ul>
    </Section>
  );
}
