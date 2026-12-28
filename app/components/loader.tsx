"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

import { pageArrived } from "@/app/lib/page-transition";

import { Breath, Page, Postmark, Rays } from "./sticker-art";

/**
 * A few labels flicking past while the first page settles. It lives in the
 * root layout, so it shows on a full load and never between pages. It also
 * marks lines and highlights as seen, which is their cue to draw themselves.
 */
export default function Loader() {
  const pathname = usePathname();
  const first = useRef(pathname);

  useEffect(() => {
    // Later pages start their entrances straight away (--load in globals.css).
    if (pathname !== first.current) document.documentElement.dataset.loaded = "";
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.setAttribute("data-seen", "");
        observer.unobserve(target);
      }
    });
    document.querySelectorAll(".rule, .marker-in").forEach((element) => observer.observe(element));
    pageArrived();
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <div className="loader" aria-hidden="true">
      {[<Breath key="a" />, <Rays key="b" />, <Page key="c" />, <Postmark key="d" />].map((art, i) => (
        <span key={i} className="label-paper">
          {art}
        </span>
      ))}
    </div>
  );
}
