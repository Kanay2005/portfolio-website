import { site } from "@/app/data/site";
import { withBasePath } from "@/app/lib/base-path";

import CopyEmail from "./copy-email";
import TextLink from "./link";
import RiseWords from "./rise-words";

export default function Footer() {
  return (
    <footer className="mt-28 sm:mt-36">
      <h2
        className="scroll-rise mb-10 font-display text-4xl font-extrabold tracking-tighter sm:text-5xl"
      >
        <RiseWords text="Get in touch" />
      </h2>
      <div className="reveal grid gap-1 sm:grid-cols-[8rem_1fr] sm:gap-8">
        <p className="pt-1 text-sm font-semibold text-muted">Email</p>
        <div>
          <p>The quickest way to reach me is email.</p>
          <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-3">
            <TextLink
              href={`mailto:${site.email}`}
              className="font-display text-2xl font-bold tracking-tight break-all sm:text-3xl"
            >
              {site.email}
            </TextLink>
            <CopyEmail email={site.email} />
          </p>
        </div>
      </div>
      <div className="reveal mt-8 grid gap-1 sm:grid-cols-[8rem_1fr] sm:gap-8">
        <p className="pt-1 text-sm font-semibold text-muted">Elsewhere</p>
        <p className="flex flex-wrap gap-x-6 gap-y-2 font-semibold">
          <TextLink href={withBasePath(site.resume)} colour="blue">
            Résumé
          </TextLink>
          <TextLink href={site.github} colour="green">
            GitHub
          </TextLink>
          <TextLink href={site.linkedin} colour="pink">
            LinkedIn
          </TextLink>
        </p>
      </div>
      <p className="mt-20 text-sm text-muted">
        {site.name}, {new Date().getFullYear()}
      </p>
    </footer>
  );
}
