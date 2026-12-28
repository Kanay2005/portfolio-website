import { site } from "@/app/data/site";
import { withBasePath } from "@/app/lib/base-path";

import CopyEmail from "./copy-email";
import TextLink from "./link";

export default function Footer() {
  return (
    <footer className="relative mt-32 overflow-hidden border-t border-border sm:mt-44">
      {/* A warm glow, like the lit sphere in the scene above. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-glow/15 blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-32">
        <p className="font-mono text-xs tracking-widest text-accent uppercase">04</p>
        <h2 className="mt-3 font-display text-5xl font-extrabold tracking-tight [font-variation-settings:'wdth'_75] sm:text-8xl">
          Get in touch
        </h2>
        <p className="mt-6 max-w-xl text-lg text-white/80">The quickest way to reach me is email.</p>
        <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          <TextLink
            href={`mailto:${site.email}`}
            className="text-2xl font-semibold tracking-tight break-all sm:text-4xl"
          >
            {site.email}
          </TextLink>
          <CopyEmail email={site.email} />
        </p>
        <p className="mt-10 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
          <TextLink href={withBasePath(site.resume)}>Résumé (PDF)</TextLink>
          <TextLink href={site.github}>GitHub</TextLink>
          <TextLink href={site.linkedin}>LinkedIn</TextLink>
        </p>
        <p className="mt-20 text-sm text-muted">
          {site.name}, {new Date().getFullYear()}. The scene at the top is path traced live in your browser.
        </p>
      </div>
    </footer>
  );
}
