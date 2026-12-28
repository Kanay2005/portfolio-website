import type { Metadata } from "next";

import FolderPage from "@/app/components/folder-page";
import Projects from "@/app/components/sections/projects";
import { site } from "@/app/data/site";

export const metadata: Metadata = { title: `Projects | ${site.name}` };

export default function Page() {
  return (
    <FolderPage slug="projects">
      <Projects />
    </FolderPage>
  );
}
