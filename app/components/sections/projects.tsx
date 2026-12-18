import { projects } from "@/app/data/projects";

import AssetImage from "../asset-image";
import TextLink from "../link";
import Section from "../section";

export default function Projects() {
  const featured = projects.filter((project) => project.image);
  const others = projects.filter((project) => !project.image);

  return (
    <Section id="projects" title="Projects">
      <ul className="grid gap-6 sm:grid-cols-2">
        {featured.map((project, i) => (
          <li
            key={project.title}
            className={`group overflow-hidden rounded-3xl bg-surface ${
              i === 0 ? "sm:col-span-2" : ""
            }`}
          >
            <div className={`overflow-hidden ${project.imageFit === "contain" ? "bg-white" : ""}`}>
              <AssetImage
                src={project.image!}
                alt={`Screenshot of ${project.title}`}
                width={1200}
                height={675}
                className={`w-full transition-transform duration-500 group-hover:scale-[1.02] ${
                  i === 0 ? "aspect-[2/1]" : "aspect-[16/10]"
                } ${project.imageFit === "contain" ? "object-contain p-2" : "object-cover"}`}
              />
            </div>
            <div className="p-6 sm:p-8">
              <ProjectTitle {...project} large />
              <p className="mt-2 text-muted">{project.text}</p>
            </div>
          </li>
        ))}
      </ul>

      {others.length > 0 && (
        <ul className="mt-12 divide-y divide-border border-y border-border">
          {others.map((project) => (
            <li key={project.title} className="grid gap-1 py-6 sm:grid-cols-[16rem_1fr] sm:gap-8">
              <ProjectTitle {...project} />
              <p className="text-muted">{project.text}</p>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}

function ProjectTitle({
  title,
  year,
  link,
  large = false,
}: {
  title: string;
  year?: string;
  link?: string;
  large?: boolean;
}) {
  return (
    <h3 className={`font-display font-bold tracking-tight ${large ? "text-2xl" : "text-lg"}`}>
      {link ? <TextLink href={link} colour="blue">{title}</TextLink> : title}
      {year && <span className="ml-2 text-base font-medium text-muted">{year}</span>}
    </h3>
  );
}
