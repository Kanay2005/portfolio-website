import { site } from "@/app/data/site";
import { withBasePath } from "@/app/lib/base-path";

import CopyEmail from "./copy-email";
import TextLink from "./link";

export default function Footer() {
  return (
    <footer className="mt-28 sm:mt-36">
      <h2 className="mb-8 text-3xl font-semibold tracking-tight sm:text-4xl">
        Get in touch
      </h2>
      <div className="grid gap-1 sm:grid-cols-[8rem_1fr] sm:gap-8">
        <p className="pt-1 text-sm font-semibold text-muted">Email</p>
        <div>
          <p>The quickest way to reach me is email.</p>
          <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-3">
            <TextLink
              href={`mailto:${site.email}`}
              className="text-2xl font-semibold tracking-tight break-all sm:text-3xl"
            >
              {site.email}
            </TextLink>
            <CopyEmail email={site.email} />
          </p>
        </div>
      </div>
      <div className="mt-8 grid gap-1 sm:grid-cols-[8rem_1fr] sm:gap-8">
        <p className="pt-1 text-sm font-semibold text-muted">Elsewhere</p>
        <p className="flex flex-wrap gap-x-6 gap-y-2 font-semibold">
          <TextLink href={withBasePath(site.resume)}>Résumé (PDF)</TextLink>
          <TextLink href={site.github}>GitHub</TextLink>
          <TextLink href={site.linkedin}>LinkedIn</TextLink>
        </p>
      </div>
      <p className="mt-20 text-sm text-muted">
        {site.name}, {new Date().getFullYear()}
      </p>
    </footer>
  );
}
