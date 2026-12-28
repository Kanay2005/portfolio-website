import FolderPage from "@/app/components/folder-page";
import Experience from "@/app/components/sections/experience";
import { site } from "@/app/data/site";
import { pageMetadata } from "@/app/lib/metadata";

export const metadata = pageMetadata({
  title: `Work and study | ${site.name}`,
  description: "Software engineering at ResMed, Advanced Computer Science (Honours) at UNSW and maths tutoring at Cluey Learning.",
  path: "work",
});

export default function Page() {
  return (
    <FolderPage slug="work">
      <Experience />
    </FolderPage>
  );
}
