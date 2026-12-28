"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { CSSProperties } from "react";

import { folders } from "@/app/data/folders";
import { site } from "@/app/data/site";

/** The row of folder tabs that stays at the top of every page inside a folder. */
export default function FolderNav() {
  const pathname = usePathname();
  const initials = site.name
    .split(" ")
    .map((word) => word[0])
    .join("");

  return (
    <header className="sticky top-0 z-20 bg-desk pt-2">
      <nav aria-label="Folders" className="mx-auto flex max-w-6xl items-end px-3 sm:px-8">
        <Link
          href="/"
          aria-label={`${site.name}, back to all folders`}
          className="mr-1 mb-1.5 grid h-9 shrink-0 place-items-center rounded-full bg-ink px-3 text-sm font-bold text-sheet hover:bg-blue sm:mr-4 sm:px-4"
        >
          <span className="sm:hidden">{initials}</span>
          <span className="hidden sm:inline">{site.name}</span>
        </Link>
        {folders.map((folder) => {
          const active = pathname.replace(/\/$/, "") === `/${folder.slug}`;
          return (
            <Link
              key={folder.slug}
              href={`/${folder.slug}`}
              aria-current={active ? "page" : undefined}
              className="tab nav-tab"
              style={{ "--folder": folder.color } as CSSProperties}
            >
              <span className="brush">{folder.label}</span>
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
