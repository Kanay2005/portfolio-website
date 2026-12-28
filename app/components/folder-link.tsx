"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";

import { withPageTransition } from "@/app/lib/page-transition";

/** A link between the site's own pages, with the page transition. */
export default function FolderLink({ href, ...props }: ComponentProps<typeof Link> & { href: string }) {
  const router = useRouter();
  const click = (event: MouseEvent<HTMLAnchorElement>) => {
    // Leave new-tab clicks, and drags a sticker has cancelled, alone.
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    withPageTransition(() => router.push(href));
  };
  return <Link href={href} onClick={click} draggable={false} {...props} />;
}
