import type { ReactNode } from "react";

import { projects, type Project } from "@/app/data/projects";

import Entry, { EntryTitle } from "../entry";
import Figure from "../figure";
import TextLink from "../link";
import Section from "../section";

/** The project text with its headline result in bold. */
function Text({ project }: { project: Project }) {
  const { text, highlight } = project;
  const at = highlight ? text.indexOf(highlight) : -1;
  if (!highlight || at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <strong className="font-semibold text-text">{highlight}</strong>
      {text.slice(at + highlight.length)}
    </>
  );
}

function Stack({ project }: { project: Project }) {
  if (!project.stack?.length) return null;
  return <p className="mt-1 text-sm text-muted">{project.stack.join(" · ")}</p>;
}

function Title({
  project,
  children,
}: {
  project: Project;
  children?: ReactNode;
}) {
  return project.link ? (
    <TextLink href={project.link}>{children ?? project.title}</TextLink>
  ) : (
    <>{children ?? project.title}</>
  );
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <Section id="projects" title="Projects">
      <ul className="space-y-16">
        {featured.map((project) => (
          <Entry key={project.title} meta={project.year}>
            <h3 className="text-2xl font-semibold tracking-tight">
              <Title project={project} />
            </h3>
            <Stack project={project} />
            <p className="mt-2 max-w-2xl text-lg">
              <Text project={project} />
            </p>
            {project.image && (
              <div className="mt-6">
                <Figure
                  src={project.image}
                  alt={project.imageAlt ?? ""}
                  width={1200}
                  height={675}
                  fit={project.imageFit}
                  effect={project.imageEffect}
                  wide
                />
              </div>
            )}
          </Entry>
        ))}
      </ul>

      <h3 className="mt-20 mb-6 text-lg font-semibold text-muted sm:ml-[10rem]">
        More projects
      </h3>
      <ul className="space-y-8">
        {rest.map((project) => (
          <Entry key={project.title} meta={project.year}>
            <EntryTitle as="h4">
              <Title project={project} />
            </EntryTitle>
            <Stack project={project} />
            <p className="mt-1 max-w-2xl">
              <Text project={project} />
            </p>
          </Entry>
        ))}
      </ul>
    </Section>
  );
}
