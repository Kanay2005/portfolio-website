import { site } from "@/app/data/site";
import { withBasePath } from "@/app/lib/base-path";

import CopyEmail from "../copy-email";
import TextLink from "../link";
import { Postage } from "../marks";

/** A postcard: message on the left, address and stamp on the right. */
export default function Contact() {
  return (
    <div className="postcard grid gap-8 border-2 border-ink p-6 sm:p-10 md:grid-cols-2">
      <div className="border-b-2 border-dashed border-rule pb-8 md:border-r-2 md:border-b-0 md:pr-10 md:pb-0">
        <p className="text-2xl leading-snug font-semibold tracking-tight sm:text-3xl">The quickest way to reach me is email.</p>
        <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
          <TextLink href={withBasePath(site.resume)}>Résumé (PDF)</TextLink>
          <TextLink href={site.github}>GitHub</TextLink>
          <TextLink href={site.linkedin}>LinkedIn</TextLink>
        </p>
      </div>
      <div>
        <div className="flex items-start justify-between">
          <p className="text-muted">To</p>
          <Postage className="rotate-6" />
        </div>
        <p className="mt-6 border-b border-rule pb-2">
          <TextLink href={`mailto:${site.email}`} className="text-xl font-semibold break-all sm:text-2xl">
            {site.email}
          </TextLink>
        </p>
        <p className="mt-5 border-b border-rule pb-2 text-muted">Sydney, Australia</p>
        <div className="mt-6">
          <CopyEmail email={site.email} />
        </div>
      </div>
    </div>
  );
}
