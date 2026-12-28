import type { Metadata } from "next";

import { site } from "@/app/data/site";

/** Title, description and link preview for one page. `path` is "" for home. */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  // Absolute on purpose: site.url already includes the GitHub Pages path prefix,
  // so resolving a relative path against metadataBase would repeat it.
  const url = `${site.url}/${path ? `${path}/` : ""}`;
  const image = { url: `${site.url}${site.previewImage}`, width: 1200, height: 630, alt: `${site.name}'s portfolio, a stack of folders` };
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", title, description, url, siteName: site.name, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
