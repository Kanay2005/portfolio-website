"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type CSSProperties, type MouseEvent, type ReactNode, useEffect, useRef, useState } from "react";

import { folders } from "@/app/data/folders";

const OPEN_MS = 480;

/**
 * The home page's stack of folders. Each is a plain link to its page; on a
 * normal click the folder first slides up to the top while the ones in front
 * of it drop away. `items` are the things poking out of each
 * folder and `stickers` the ones stuck to its front.
 */
export default function FolderStack({ items, stickers }: { items: ReactNode[]; stickers: ReactNode[] }) {
  const router = useRouter();
  const [opening, setOpening] = useState<{ index: number; rise: number } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const open = (event: MouseEvent<HTMLAnchorElement>, index: number, href: string) => {
    // Leave new-tab clicks and reduced motion to the browser and Next.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    event.preventDefault();
    if (opening) return;
    setOpening({ index, rise: -event.currentTarget.getBoundingClientRect().top });
    timer.current = setTimeout(() => router.push(href), OPEN_MS);
  };

  return (
    <nav aria-label="Folders" className="folder-stack">
      {folders.map((folder, i) => {
        const href = `/${folder.slug}`;
        const shift = !opening || i < opening.index ? undefined : i === opening.index ? `${opening.rise}px` : "100dvh";
        return (
          <Link
            key={folder.slug}
            href={href}
            draggable={false}
            onClick={(event) => open(event, i, href)}
            className="folder"
            style={
              {
                "--folder": folder.color,
                "--i": i,
                ...(shift && { translate: `0 ${shift}`, transitionDuration: `${OPEN_MS}ms` }),
              } as CSSProperties
            }
          >
            <span className="folder-item" aria-hidden="true">
              {items[i]}
            </span>
            <span className="tab folder-tab">
              <span className="folder-label brush">{folder.label}</span>
            </span>
            <span className="folder-front">
              <span className="folder-summary">
                <span className="marker">{folder.summary}</span>
              </span>
              {stickers[i]}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
