import { ArrowUpRight } from "lucide-react";

import { projects, type Project } from "@/app/data/projects";

import AssetImage from "../asset-image";
import Section from "../section";
import { TagList } from "../tag";

function ProjectTitle({ project }: { project: Project }) {
  if (!project.link) return <>{project.title}</>;
  return (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-baseline gap-1 hover:text-accent"
    >
      {project.title}
      <ArrowUpRight
        className="h-4 w-4 shrink-0 self-center transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        aria-hidden="true"
      />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const archive = projects.filter((p) => !p.featured);

  return (
    <Section id="projects" title="Projects">
      <ul className="space-y-12">
        {featured.map((project) => (
          <li key={project.title} className="grid gap-4 sm:grid-cols-[200px_1fr] sm:gap-6">
            {project.image && (
              <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-border sm:order-none">
                <AssetImage
                  src={project.image}
                  alt={`Screenshot of ${project.title}`}
                  fill
                  sizes="(min-width: 640px) 200px, 100vw"
                  className="object-cover"
                />
              </div>
            )}
            <div>
              <h3 className="font-medium">
                <ProjectTitle project={project} />
              </h3>
              {project.context && (
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.08em] text-muted">
                  {project.context}
                </p>
              )}
              <p className="mt-2 text-sm text-muted">{project.description}</p>
              {project.metric && (
                <p className="mt-2 text-sm font-semibold">{project.metric}</p>
              )}
              <TagList tags={project.tags} label="Built with" />
            </div>
          </li>
        ))}
      </ul>

      <h3 className="mt-16 font-mono text-xs uppercase tracking-[0.14em] text-muted">
        More projects
      </h3>
      <ul className="mt-4 divide-y divide-border border-y border-border">
        {archive.map((project) => (
          <li
            key={project.title}
            className="grid gap-1 py-4 text-sm sm:grid-cols-[3.5rem_10rem_1fr] sm:gap-4"
          >
            <span className="font-mono text-xs text-muted sm:pt-0.5">{project.year ?? ""}</span>
            <span className="font-medium">
              <ProjectTitle project={project} />
            </span>
            <span className="text-muted">
              {project.description}{" "}
              <span className="font-mono text-[11px]">· {project.tags.join(", ")}</span>
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
