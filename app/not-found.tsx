import type { Metadata } from "next";

import FolderLink from "./components/folder-link";
import FolderNav from "./components/folder-nav";
import { site } from "./data/site";

export const metadata: Metadata = { title: `Page not found | ${site.name}` };

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col">
      <FolderNav />
      <main id="content" className="flex-1 border-t border-ink bg-sheet">
        <div className="mx-auto max-w-6xl px-5 pt-12 sm:px-8 sm:pt-20">
          <h1 className="display text-4xl sm:text-6xl">Page not found</h1>
          <p className="mt-6">
            There&apos;s nothing at this address.{" "}
            <FolderLink href="/" className="font-semibold underline underline-offset-4">
              Go to the home page
            </FolderLink>
          </p>
        </div>
      </main>
    </div>
  );
}
