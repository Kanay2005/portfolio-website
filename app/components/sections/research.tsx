import { ArrowUpRight } from "lucide-react";

import { papers, researchNote } from "@/app/data/research";

import AssetImage from "../asset-image";
import Section from "../section";

export default function Research() {
  return (
    <Section id="research" title="Research">
      <ul className="space-y-6">
        {papers.map((paper) => (
          <li
            key={paper.title}
            className="grid gap-5 rounded-lg bg-surface p-5 sm:grid-cols-[160px_1fr] sm:p-6"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-md border border-border bg-white">
              <AssetImage
                src={paper.image}
                alt={paper.imageAlt}
                fill
                sizes="(min-width: 640px) 160px, 100vw"
                className="object-contain p-1"
              />
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.1em] text-accent">
                {paper.venue}
                {paper.note && <span className="text-muted"> · {paper.note}</span>}
              </p>
              <h3 className="mt-2 font-serif text-lg font-medium leading-snug">
                {paper.title}
              </h3>
              <p className="mt-2 text-sm text-muted">
                {paper.authors.map((author, i) => (
                  <span key={author}>
                    {i > 0 && ", "}
                    {author === paper.self ? (
                      <strong className="font-semibold text-text">{author}</strong>
                    ) : (
                      author
                    )}
                  </span>
                ))}
              </p>
              <p className="mt-3 text-sm">{paper.summary}</p>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2" aria-label="Links">
                {paper.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.1em] text-accent"
                    >
                      {link.label}
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-6 max-w-prose text-sm text-muted">{researchNote}</p>
    </Section>
  );
}
