import FolderPage from "@/app/components/folder-page";
import Research from "@/app/components/sections/research";
import { site } from "@/app/data/site";
import { pageMetadata } from "@/app/lib/metadata";

export const metadata = pageMetadata({
  title: `Research | ${site.name}`,
  description: "A first-author ALTA 2026 paper on getting language models to explain satirical news.",
  path: "research",
});

export default function Page() {
  return (
    <FolderPage slug="research">
      <Research />
    </FolderPage>
  );
}
