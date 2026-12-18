import { site } from "@/app/data/site";

import TextLink from "./link";

export default function Footer() {
  return (
    <footer className="mt-28 sm:mt-36">
      <h2 className="mb-10 font-display text-4xl font-extrabold tracking-tighter sm:text-5xl">
        Get in touch
      </h2>
      <div className="grid gap-1 sm:grid-cols-[8rem_1fr] sm:gap-8">
        <p className="pt-1 text-sm font-semibold text-muted">Email</p>
        <p>
          The quickest way to reach me is email, at{" "}
          <TextLink href={`mailto:${site.email}`} className="font-semibold">
            {site.email}
          </TextLink>
          .
        </p>
      </div>
      <p className="mt-20 text-sm text-muted">
        {site.name}, {new Date().getFullYear()}
      </p>
    </footer>
  );
}
