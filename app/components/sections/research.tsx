import { papers } from "@/app/data/research";

import Entry, { EntryTitle } from "../entry";
import Figure from "../figure";
import TextLink from "../link";
import Section from "../section";

export default function Research() {
  return (
    <Section id="research" title="Research">
      <ul className="space-y-10">
        {papers.map((paper) => (
          <Entry key={paper.title} meta={paper.venue}>
            <EntryTitle>{paper.title}</EntryTitle>
            <p className="text-muted">
              {paper.authors.map((author, i) => (
                <span key={author}>
                  {i > 0 && ", "}
                  {author === paper.self ? (
                    <span className="font-semibold text-text">{author}</span>
                  ) : (
                    author
                  )}
                </span>
              ))}
              {paper.note && `. ${paper.note}.`}
            </p>
            <div className="mt-5 grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-8">
              <Figure
                src={paper.image}
                alt={paper.imageAlt}
                width={800}
                height={590}
                fit="contain"
              />
              <ol className="space-y-4">
                {paper.story.map((line, i) => (
                  <li key={line} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="pt-0.5 text-sm font-semibold text-accent tabular-nums"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className={i === 0 ? "font-semibold" : ""}>
                      {line}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <p className="mt-5 flex flex-wrap gap-x-5 gap-y-1 font-semibold">
              {paper.links.map((link) => (
                <TextLink key={link.label} href={link.href}>
                  {link.label}
                </TextLink>
              ))}
            </p>
          </Entry>
        ))}
      </ul>
    </Section>
  );
}
