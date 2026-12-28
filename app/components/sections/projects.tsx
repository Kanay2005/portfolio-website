import type { CSSProperties } from "react";

import { projects, type Project } from "@/app/data/projects";

import Figure from "../figure";
import TextLink from "../link";
import Section from "../section";

/** The project text with its headline result underlined in red pen. */
function Text({ project }: { project: Project }) {
  const { text, highlight } = project;
  const at = highlight ? text.indexOf(highlight) : -1;
  if (!highlight || at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <strong className="font-semibold underline decoration-red decoration-wavy decoration-2 underline-offset-4">
        {highlight}
      </strong>
      {text.slice(at + highlight.length)}
    </>
  );
}

function Title({ project }: { project: Project }) {
  return project.link ? <TextLink href={project.link}>{project.title}</TextLink> : <>{project.title}</>;
}

function Stamps({ project }: { project: Project }) {
  if (!project.stack?.length) return null;
  return (
    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tools">
      {project.stack.map((tool, i) => (
        <li key={tool} className="stamp" style={{ "--stamp-r": `${[-2, 1.5, -1, 2, -1.5][i % 5]}deg` } as CSSProperties}>
          {tool}
        </li>
      ))}
    </ul>
  );
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  const [main, ...others] = featured;

  return (
    <Section id="projects" number="02" title="Projects">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        {main && (
          <article
            className="drop sheet taped print p-4 pb-6 lg:col-span-7"
            style={{ "--r": "-1.2deg", "--tape-x": "18%", "--tape-r": "-8deg" } as CSSProperties}
          >
            {main.image && (
              <Figure
                src={main.image}
                alt={main.imageAlt ?? ""}
                width={1200}
                height={675}
                fit={main.imageFit}
                effect={main.imageEffect}
              />
            )}
            <div className="px-2 pt-5">
              <p className="font-mono text-xs text-muted">{["Fig. 1", main.year].filter(Boolean).join(" · ")}</p>
              <h3 className="mt-1 text-2xl font-semibold tracking-tight">
                <Title project={main} />
              </h3>
              <p className="mt-2">
                <Text project={main} />
              </p>
              <Stamps project={main} />
            </div>
          </article>
        )}

        {others.map((project) => (
          <article
            key={project.title}
            className="drop sheet index-card print py-[1.85rem] pr-6 pl-14 lg:col-span-5 lg:mt-16"
            style={{ "--r": "1.4deg" } as CSSProperties}
          >
            {project.year && <p className="font-mono text-xs leading-[1.85rem] text-muted">{project.year}</p>}
            <h3 className="text-2xl leading-[1.85rem] font-semibold tracking-tight">
              <Title project={project} />
            </h3>
            {project.stat && (
              <>
                {/* Four ruled lines tall, so the text below stays on the rules. */}
                <p className="flex h-[7.4rem] items-center">
                  <span className="-rotate-3 border-[3px] border-red px-4 py-1 font-display text-6xl leading-none font-extrabold tracking-tight text-red opacity-90 [font-variation-settings:'wdth'_75]">
                    {project.stat.value}
                  </span>
                </p>
                <p className="font-mono text-sm leading-[1.85rem] text-red">{project.stat.label}</p>
              </>
            )}
            <p className="leading-[1.85rem]">
              <Text project={project} />
            </p>
            <Stamps project={project} />
          </article>
        ))}
      </div>

      <h3 className="mt-16 mb-6 font-mono text-sm tracking-widest text-muted uppercase">Also on file</h3>
      <ul className="grid gap-6 md:grid-cols-3">
        {rest.map((project, i) => (
          <li
            key={project.title}
            className="drop sheet print flex flex-col p-6"
            style={{ "--r": `${[0.8, -1, 0.6][i % 3]}deg` } as CSSProperties}
          >
            {/* Always present, so titles line up when a project has no year. */}
            <p className="mb-1 font-mono text-xs text-muted">
              {[`File ${i + 1}`, project.year].filter(Boolean).join(" · ")}
            </p>
            <h4 className="text-lg font-semibold tracking-tight">
              <Title project={project} />
            </h4>
            <p className="mt-2 text-[0.95rem]">
              <Text project={project} />
            </p>
            <div className="mt-auto">
              <Stamps project={project} />
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
