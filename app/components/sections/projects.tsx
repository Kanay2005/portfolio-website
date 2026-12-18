import { projects } from "@/app/data/projects";

import AssetImage from "../asset-image";
import TextLink from "../link";
import Section from "../section";

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <ul className="space-y-8">
        {projects.map((project) => (
          <li key={project.title} className={project.image ? "sm:flex sm:gap-6" : undefined}>
            {project.image && (
              <AssetImage
                src={project.image}
                alt={`Screenshot of ${project.title}`}
                width={320}
                height={200}
                className="mb-3 aspect-[16/10] w-full rounded border border-border object-cover sm:mb-0 sm:w-40 sm:shrink-0"
              />
            )}
            <div>
              <h3 className="font-medium">
                {project.link ? <TextLink href={project.link}>{project.title}</TextLink> : project.title}
                {project.year && <span className="font-normal text-muted">, {project.year}</span>}
              </h3>
              <p className="mt-1">{project.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
