import { site } from "@/app/data/site";

import TextLink from "./link";

export default function Footer() {
  return (
    <footer className="mt-28 border-t border-border pt-12 sm:mt-36">
      <h2 className="font-display text-4xl font-extrabold tracking-tighter sm:text-5xl">Get in touch</h2>
      <p className="mt-6 text-xl">
        The quickest way to reach me is email, at{" "}
        <TextLink href={`mailto:${site.email}`} className="font-semibold">
          {site.email}
        </TextLink>
        .
      </p>
      <p className="mt-12 text-sm text-muted">
        {site.name}, {new Date().getFullYear()}
      </p>
    </footer>
  );
}
