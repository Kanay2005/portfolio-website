import type { Metadata } from "next";

import FolderPage from "@/app/components/folder-page";
import Experience from "@/app/components/sections/experience";
import { site } from "@/app/data/site";

export const metadata: Metadata = { title: `Work and study | ${site.name}` };

export default function Page() {
  return (
    <FolderPage slug="work">
      <Experience />
    </FolderPage>
  );
}
