import { site } from "@/app/data/site";

import TextLink from "./link";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-border pt-6 font-sans text-sm text-muted">
      <p>
        You can reach me at <TextLink href={`mailto:${site.email}`}>{site.email}</TextLink>.
      </p>
    </footer>
  );
}
