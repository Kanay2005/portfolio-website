import { projects } from "@/app/data/projects";

import Entry, { EntryTitle } from "../entry";
import Figure from "../figure";
import TextLink from "../link";
import Section from "../section";

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <ul className="space-y-10">
        {projects.map((project) => (
          <Entry key={project.title} meta={project.year}>
            <EntryTitle>
              {project.link ? <TextLink href={project.link}>{project.title}</TextLink> : project.title}
            </EntryTitle>
            <p className="mt-1 max-w-2xl">{project.text}</p>
            {project.image && (
              <Figure
                src={project.image}
                alt={`Screenshot of ${project.title}`}
                width={1200}
                height={675}
                fit={project.imageFit}
                effect={project.imageEffect}
              />
            )}
          </Entry>
        ))}
      </ul>
    </Section>
  );
}
