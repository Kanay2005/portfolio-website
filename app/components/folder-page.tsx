import type { CSSProperties, ReactNode } from "react";

import { type Folder, folders } from "@/app/data/folders";
import { site } from "@/app/data/site";

import FolderLink from "./folder-link";
import Typed from "./typed";

/** The page inside a folder: a strip of its card stock, then a sheet of paper. */
export default function FolderPage({ slug, children }: { slug: Folder["slug"]; children: ReactNode }) {
  const index = folders.findIndex((folder) => folder.slug === slug);
  const folder = folders[index];
  const next = folders[(index + 1) % folders.length];

  return (
    <div className="folder-sheet flex flex-1 flex-col bg-sheet" style={{ "--folder": folder.color } as CSSProperties}>
      <div className="guides mx-auto flex w-full max-w-6xl flex-1 flex-col px-5 sm:px-8">
        <main id="content" className="flex-1 pt-12 pb-16 sm:pt-20 sm:pb-24">
          <h1 className="display text-4xl sm:text-6xl">
            <span className="title-brush" style={{ "--letters": folder.title.length } as CSSProperties}>
              <Typed>{folder.title}</Typed>
            </span>
          </h1>
          <div className="mt-12 sm:mt-20">{children}</div>
        </main>
        <footer className="rule flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-6 font-mono text-xs sm:text-sm">
          <span>
            {site.name}, {new Date().getFullYear()}
          </span>
          <FolderLink href={`/${next.slug}`} className="py-1.5">
            Next: <span className="brush">{next.label}</span>
          </FolderLink>
        </footer>
      </div>
    </div>
  );
}
