import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

import { type Folder, folders } from "@/app/data/folders";
import { site } from "@/app/data/site";

import Name from "./name";

/** An open folder: its card stock behind, and a sheet of paper with the page on it. */
export default function FolderPage({ slug, children }: { slug: Folder["slug"]; children: ReactNode }) {
  const index = folders.findIndex((folder) => folder.slug === slug);
  const folder = folders[index];
  const next = folders[(index + 1) % folders.length];

  return (
    <div className="flex flex-1 flex-col bg-(--folder) px-3 pt-3 sm:px-8 sm:pt-8" style={{ "--folder": folder.color } as CSSProperties}>
      <main id="content" className="page-in punched mx-auto w-full max-w-6xl flex-1 bg-sheet px-5 pt-10 pb-16 sm:px-12 sm:pt-16 sm:pb-24">
        <Name className="text-5xl sm:text-8xl">{folder.title}</Name>
        <div className="mt-10 sm:mt-16">{children}</div>
      </main>
      <footer className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 py-6 text-sm">
        <span>
          {site.name}, {new Date().getFullYear()}
        </span>
        <Link href={`/${next.slug}`} className="py-1.5 font-semibold">
          Next folder: <span className="brush brush-shown">{next.label}</span>
        </Link>
      </footer>
    </div>
  );
}
