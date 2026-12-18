import { experience } from "@/app/data/experience";

import Section from "../section";

export default function Experience() {
  return (
    <Section id="experience" title="Work and study">
      <ul className="space-y-7">
        {experience.map((item) => (
          <li key={`${item.place}-${item.role}`}>
            <h3>
              <span className="font-medium">{item.place}</span>
              <span className="text-muted">, {item.role}</span>
            </h3>
            <p className="font-sans text-sm text-muted">{item.period}</p>
            <p className="mt-2">{item.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
