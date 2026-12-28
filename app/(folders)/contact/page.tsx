import type { Metadata } from "next";

import FolderPage from "@/app/components/folder-page";
import Contact from "@/app/components/sections/contact";
import { site } from "@/app/data/site";

export const metadata: Metadata = { title: `Get in touch | ${site.name}` };

export default function Page() {
  return (
    <FolderPage slug="contact">
      <Contact />
    </FolderPage>
  );
}
