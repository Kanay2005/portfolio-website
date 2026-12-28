import type { Metadata } from "next";

import FolderPage from "@/app/components/folder-page";
import Research from "@/app/components/sections/research";
import { site } from "@/app/data/site";

export const metadata: Metadata = { title: `Research | ${site.name}` };

export default function Page() {
  return (
    <FolderPage slug="research">
      <Research />
    </FolderPage>
  );
}
