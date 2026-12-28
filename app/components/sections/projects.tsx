import type { ReactNode } from "react";

import { type Project, projects } from "@/app/data/projects";

import Figure from "../figure";
import TextLink from "../link";
import Sticker from "../sticker";
import { Blocks, Dial, Receipt } from "../sticker-art";

const stickers: Record<string, ReactNode> = {
  "Tetris bot": <Blocks />,
  LedgerMind: <Receipt />,
  "Calorie tracker": <Dial />,
};

/** The project text with its headline result in bold and marked with highlighter. */
function Text({ project }: { project: Project }) {
  const { text, highlight } = project;
  const at = highlight ? text.indexOf(highlight) : -1;
  if (!highlight || at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <strong className="marker marker-in font-semibold">{highlight}</strong>
      {text.slice(at + highlight.length)}
    </>
  );
}

/** Title, year if there is one, description and tools. */
function Details({ project, large }: { project: Project; large?: boolean }) {
  return (
    <>
      <h2 className={`font-semibold tracking-tight ${large ? "text-2xl sm:text-3xl" : "text-xl"}`}>
        {project.link ? <TextLink href={project.link}>{project.title}</TextLink> : project.title}
      </h2>
      <p className="mt-3">
        <Text project={project} />
      </p>
      <p className="mt-4 font-mono text-xs leading-relaxed text-muted">{[project.year, ...(project.stack ?? [])].filter(Boolean).join(", ")}</p>
    </>
  );
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <>
      <ul className="space-y-14 sm:space-y-20">
        {featured.map((project) => (
          <li key={project.title} className="plays grid gap-x-10 gap-y-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-center">
            {project.image && (
              <Figure
                src={project.image}
                alt={project.imageAlt ?? ""}
                width={1200}
                height={675}
                fit={project.imageFit}
                effect={project.imageEffect}
              />
            )}
            {!project.image && project.stat && (
              <p className="error-bar relative flex flex-col justify-center bg-(--folder) px-6 py-10 sm:px-10 sm:py-14">
                <span className="error-fill" aria-hidden="true" />
                <span className="display relative text-8xl sm:text-[10rem]">{project.stat.value}</span>
                <span className="relative mt-3 font-mono text-sm">{project.stat.label}</span>
              </p>
            )}
            <div>
              <Details project={project} large />
            </div>
          </li>
        ))}
      </ul>
      <ul className="mt-14 grid gap-x-10 gap-y-10 rule pt-10 sm:mt-20 md:grid-cols-3">
        {rest.map((project, i) => (
          <li key={project.title} className="plays">
            {stickers[project.title] && (
              <Sticker tilt={[-2, 2, -3][i % 3]} className="mb-6 w-22">
                {stickers[project.title]}
              </Sticker>
            )}
            <Details project={project} />
          </li>
        ))}
      </ul>
    </>
  );
}
