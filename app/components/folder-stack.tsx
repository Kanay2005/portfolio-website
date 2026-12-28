import type { CSSProperties, ReactNode } from "react";

import { folders } from "@/app/data/folders";

import FolderLink from "./folder-link";

/**
 * The home page's stack of folders, each a link to its page. `items` are the
 * things poking out of each folder and `stickers` the labels on its front.
 */
export default function FolderStack({ items, stickers }: { items: ReactNode[]; stickers: ReactNode[] }) {
  return (
    <nav aria-label="Folders" className="folder-stack">
      {folders.map((folder, i) => (
        <FolderLink
          key={folder.slug}
          href={`/${folder.slug}`}
          className="folder"
          style={{ "--folder": folder.color, "--i": i } as CSSProperties}
        >
          <span className="folder-item" aria-hidden="true">
            {items[i]}
          </span>
          <span className="tab folder-tab">
            <span className="folder-label" style={{ viewTransitionName: `tab-${folder.slug}` }}>
              <span aria-hidden="true">0{i + 1} </span>
              <span className="brush">{folder.label}</span>
            </span>
          </span>
          <span className="folder-front">
            <span className="folder-summary">
              <span className="marker">{folder.summary}</span>
            </span>
            {stickers[i]}
          </span>
        </FolderLink>
      ))}
    </nav>
  );
}
