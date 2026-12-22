import type { CSSProperties } from "react";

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
                  {author === paper.self ? <span className="text-text">{author}</span> : author}
                </span>
              ))}
              {paper.note && `. ${paper.note}.`}
            </p>
            <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-semibold">
              {paper.links.map((link) => (
                <TextLink key={link.label} href={link.href}>
                  {link.label}
                </TextLink>
              ))}
            </p>
            {/* The figure stays pinned while the three lines of the story take
                turns beneath it. Without support it reads as a plain list. */}
            <div className="story">
              <div className="story-pin">
                <Figure src={paper.image} alt={paper.imageAlt} width={800} height={590} fit="contain" />
                <ol className="story-lines mt-6 max-w-xl space-y-4 font-display text-lg leading-snug font-semibold tracking-tight sm:text-xl">
                  {paper.story.map((line, i) => (
                    <li
                      key={line}
                      className="story-line"
                      style={{ "--i": i, "--n": paper.story.length } as CSSProperties}
                    >
                      {line}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </Entry>
        ))}
      </ul>
    </Section>
  );
}
