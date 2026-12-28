"use client";

import { usePathname } from "next/navigation";
import type { CSSProperties } from "react";

import { folders } from "@/app/data/folders";
import { site } from "@/app/data/site";

import FolderLink from "./folder-link";

/** The row of folder tabs that stays at the top of every page inside a folder. */
export default function FolderNav() {
  const pathname = usePathname().replace(/\/$/, "");
  const open = folders.find((folder) => pathname === `/${folder.slug}`);
  const initials = site.name
    .split(" ")
    .map((word) => word[0])
    .join("");

  return (
    <header className="folder-bar sticky top-0 z-20 bg-desk pt-2">
      <nav aria-label="Folders" className="mx-auto flex max-w-6xl items-end px-3 sm:px-8">
        <FolderLink
          href="/"
          className="mr-1 mb-1.5 grid h-8 shrink-0 place-items-center rounded-full bg-(--open) px-3 font-mono text-xs uppercase transition-colors hover:bg-ink hover:text-sheet sm:mr-4 sm:px-4"
          style={{ "--open": open?.color ?? "var(--sheet)" } as CSSProperties}
        >
          <span className="sm:hidden">{initials}</span>
          <span className="hidden sm:inline">{site.name}</span>
          <span className="sr-only">, back to all folders</span>
        </FolderLink>
        {folders.map((folder, i) => (
          <FolderLink
            key={folder.slug}
            href={`/${folder.slug}`}
            aria-current={folder === open ? "page" : undefined}
            className="tab nav-tab"
            // The open tab is the same white as the page, so the two join up.
            style={{ "--folder": folder === open ? "var(--sheet)" : folder.color } as CSSProperties}
          >
            <span className="brush whitespace-nowrap" style={{ viewTransitionName: `tab-${folder.slug}` }}>
              <span aria-hidden="true" className="hidden md:inline">
                0{i + 1}{" "}
              </span>
              {folder.label}
            </span>
          </FolderLink>
        ))}
      </nav>
    </header>
  );
}
