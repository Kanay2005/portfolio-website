import FolderPage from "@/app/components/folder-page";
import Projects from "@/app/components/sections/projects";
import { site } from "@/app/data/site";
import { pageMetadata } from "@/app/lib/metadata";

export const metadata = pageMetadata({
  title: `Projects | ${site.name}`,
  description: "A path tracer in Rust, a fine-tuned model that reads job ads for SEEK, a Tetris bot and more.",
  path: "projects",
});

export default function Page() {
  return (
    <FolderPage slug="projects">
      <Projects />
    </FolderPage>
  );
}
