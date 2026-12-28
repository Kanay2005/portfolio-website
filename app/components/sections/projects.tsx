import { projects, type Project } from "@/app/data/projects";

import Figure from "../figure";
import TextLink from "../link";
import Section from "../section";

/** The project text with its headline result picked out. */
function Text({ project }: { project: Project }) {
  const { text, highlight } = project;
  const at = highlight ? text.indexOf(highlight) : -1;
  if (!highlight || at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <strong className="font-semibold text-glow">{highlight}</strong>
      {text.slice(at + highlight.length)}
    </>
  );
}

function Title({ project }: { project: Project }) {
  return project.link ? <TextLink href={project.link}>{project.title}</TextLink> : <>{project.title}</>;
}

function Stack({ project }: { project: Project }) {
  if (!project.stack?.length) return null;
  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {project.stack.map((tool) => (
        <li key={tool} className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted">
          {tool}
        </li>
      ))}
    </ul>
  );
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <Section id="projects" label="02" title="Things I've built">
      <div className="grid gap-4 lg:grid-cols-5">
        {featured.map((project, i) => (
          <article
            key={project.title}
            className={`spotlight reveal flex flex-col ${i === 0 ? "lg:col-span-3" : "lg:col-span-2"}`}
          >
            {project.image && (
              <Figure
                src={project.image}
                alt={project.imageAlt ?? ""}
                width={1200}
                height={675}
                fit={project.imageFit}
                effect={project.imageEffect}
                bare
              />
            )}
            <div className="flex flex-1 flex-col p-7 sm:p-8">
              {!project.image && project.stat && (
                <div className="mb-8">
                  <p className="glow-text font-display text-7xl font-extrabold tracking-tight [font-variation-settings:'wdth'_75] sm:text-8xl">
                    {project.stat.value}
                  </p>
                  <p className="mt-1 text-muted">{project.stat.label}</p>
                </div>
              )}
              <p className="font-mono text-sm text-muted">{project.year}</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                <Title project={project} />
              </h3>
              <p className="mt-3 text-white/80">
                <Text project={project} />
              </p>
              <div className="mt-auto">
                <Stack project={project} />
              </div>
            </div>
          </article>
        ))}
      </div>

      <h3 className="mt-14 mb-5 text-lg font-semibold text-muted">More projects</h3>
      <div className="grid gap-4 md:grid-cols-3">
        {rest.map((project) => (
          <article key={project.title} className="spotlight reveal flex flex-col p-7">
            {project.year && <p className="font-mono text-sm text-muted">{project.year}</p>}
            <h4 className={`${project.year ? "mt-1" : ""} text-lg font-semibold tracking-tight`}>
              <Title project={project} />
            </h4>
            <p className="mt-2 text-white/80">
              <Text project={project} />
            </p>
            <div className="mt-auto">
              <Stack project={project} />
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
