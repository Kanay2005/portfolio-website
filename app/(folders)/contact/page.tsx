import FolderPage from "@/app/components/folder-page";
import Contact from "@/app/components/sections/contact";
import { site } from "@/app/data/site";
import { pageMetadata } from "@/app/lib/metadata";

export const metadata = pageMetadata({
  title: `Get in touch | ${site.name}`,
  description: "How to reach Kanay Gupta by email, GitHub or LinkedIn.",
  path: "contact",
});

export default function Page() {
  return (
    <FolderPage slug="contact">
      <Contact />
    </FolderPage>
  );
}
