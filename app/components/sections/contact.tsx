import { site } from "@/app/data/site";
import { withBasePath } from "@/app/lib/base-path";

import CopyEmail from "../copy-email";
import TextLink from "../link";

export default function Contact() {
  return (
    <div>
      <p className="text-2xl leading-snug font-semibold tracking-tight sm:text-3xl">
        The quickest way to reach me is{" "}
        <span className="relative mx-1 inline-block">
          email
          {/* Boxed in by hand. */}
          <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="hand-box" aria-hidden="true">
            <path pathLength="1" d="M8 5C38 2 70 3 96 6 98 16 97 27 95 35 66 38 32 37 4 35 2 25 3 13 6 2" />
          </svg>
        </span>
        .
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
        <TextLink href={`mailto:${site.email}`} className="text-2xl font-semibold break-all sm:text-4xl">
          {site.email}
        </TextLink>
        <CopyEmail email={site.email} />
      </div>
      <p className="mt-12 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
        <TextLink href={withBasePath(site.resume)}>Résumé (PDF)</TextLink>
        <TextLink href={site.github}>GitHub</TextLink>
        <TextLink href={site.linkedin}>LinkedIn</TextLink>
      </p>
    </div>
  );
}
