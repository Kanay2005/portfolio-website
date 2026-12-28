import { experience } from "./experience";
import { projects } from "./projects";
import { papers } from "./research";
import { site } from "./site";

export interface Folder {
  slug: "work" | "projects" | "research" | "contact";
  /** Short name on the tab. */
  label: string;
  /** Heading of the page inside. */
  title: string;
  /** CSS colour of the card stock. */
  color: string;
  /** What's inside, written on the front of the folder. */
  summary: string;
}

/** One folder per page, in the order they are stacked on the home page. */
export const folders: Folder[] = [
  {
    slug: "work",
    label: "Work",
    title: "Work and study",
    color: "var(--green)",
    summary: experience.map((item) => item.place).join(", "),
  },
  {
    slug: "projects",
    label: "Projects",
    title: "Projects",
    color: "var(--marigold)",
    summary: projects
      .filter((project) => project.featured)
      .map((project) => project.title)
      .join(", "),
  },
  {
    slug: "research",
    label: "Research",
    title: "Research",
    color: "var(--lilac)",
    summary: papers.map((paper) => [paper.venue, paper.note].filter(Boolean).join(", ")).join("; "),
  },
  {
    slug: "contact",
    label: "Contact",
    title: "Get in touch",
    color: "var(--coral)",
    summary: site.email,
  },
];
