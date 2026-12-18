import { site } from "@/app/data/site";

export default function Footer() {
  return (
    <footer className="mt-24 max-w-md border-t border-border pt-8 text-sm text-muted">
      <p>
        Say hello at{" "}
        <a href={`mailto:${site.email}`} className="text-text underline decoration-border underline-offset-4 hover:decoration-accent">
          {site.email}
        </a>
        .
      </p>
      <p className="mt-2">
        Built with Next.js and Tailwind CSS, set in Newsreader and Geist, hosted on GitHub Pages.
      </p>
    </footer>
  );
}
