import type { CSSProperties } from "react";

import { site } from "@/app/data/site";
import { withBasePath } from "@/app/lib/base-path";

import CopyEmail from "./copy-email";
import TextLink from "./link";
import { RegMark } from "./marks";

export default function Footer() {
  return (
    <footer id="contact" className="mt-28 scroll-mt-8 sm:mt-36">
      <div className="mb-10 flex items-end gap-4 border-b border-ink/70 pb-3">
        <span className="font-mono text-sm text-red">04</span>
        <h2 className="font-display text-4xl leading-none font-extrabold tracking-tight [font-variation-settings:'wdth'_75] sm:text-6xl">
          Get in touch
        </h2>
      </div>

      {/* A postcard: message on the left, address and stamp on the right. */}
      <div
        className="drop sheet print grid gap-8 p-7 sm:p-10 md:grid-cols-2"
        style={{ "--r": "0.6deg" } as CSSProperties}
      >
        <div className="md:border-r md:border-dashed md:border-rule md:pr-10">
          <p className="font-display text-3xl font-bold tracking-tight [font-variation-settings:'wdth'_80]">
            The quickest way to reach me is email.
          </p>
          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
            <TextLink href={withBasePath(site.resume)}>Résumé (PDF)</TextLink>
            <TextLink href={site.github}>GitHub</TextLink>
            <TextLink href={site.linkedin}>LinkedIn</TextLink>
          </p>
        </div>
        <div className="relative">
          {/* Postage stamp: a tiny sphere, after the ray tracer. */}
          <div
            aria-hidden="true"
            className="ticket absolute top-0 right-0 grid h-20 w-16 place-items-center border border-rule rotate-6"
          >
            <span className="h-9 w-9 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff,#f2c66d_35%,#c23a22_75%,#5a1d12)]" />
          </div>
          <p className="font-mono text-xs tracking-widest text-muted uppercase">To</p>
          <p className="mt-10 border-b border-rule pb-1">
            <TextLink href={`mailto:${site.email}`} className="text-xl font-semibold break-all sm:text-2xl">
              {site.email}
            </TextLink>
          </p>
          <p className="mt-6 border-b border-rule pb-1 font-mono text-sm text-muted">Sydney, Australia</p>
          <div className="mt-6">
            <CopyEmail email={site.email} />
          </div>
        </div>
      </div>

      <div className="mt-16 flex items-center justify-between border-t border-ink/70 pt-3 font-mono text-xs text-muted uppercase">
        <span>
          {site.name}, {new Date().getFullYear()}
        </span>
        <RegMark />
      </div>
    </footer>
  );
}
