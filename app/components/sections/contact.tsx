import { site } from "@/app/data/site";
import { withBasePath } from "@/app/lib/base-path";

import CopyEmail from "../copy-email";
import TextLink from "../link";
import { Postage } from "../marks";

/** A postcard: message on the left, address and stamp on the right. */
export default function Contact() {
  return (
    <div className="postcard grid gap-8 border border-ink p-6 sm:p-10 md:grid-cols-2">
      <div className="border-b border-dashed border-rule pb-8 md:border-r md:border-b-0 md:pr-10 md:pb-0">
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
        <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
          <TextLink href={withBasePath(site.resume)}>Résumé (PDF)</TextLink>
          <TextLink href={site.github}>GitHub</TextLink>
          <TextLink href={site.linkedin}>LinkedIn</TextLink>
        </p>
      </div>
      <div>
        <div className="flex items-start justify-between">
          <p className="font-mono text-sm text-muted">To</p>
          <Postage className="rotate-6" />
        </div>
        <p className="mt-6 border-b border-rule pb-2">
          <TextLink href={`mailto:${site.email}`} className="text-xl font-semibold break-all sm:text-2xl">
            {site.email}
          </TextLink>
        </p>
        <p className="mt-5 border-b border-rule pb-2 font-mono text-sm text-muted">Sydney, Australia</p>
        <div className="mt-6">
          <CopyEmail email={site.email} />
        </div>
      </div>
    </div>
  );
}
