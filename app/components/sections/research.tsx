import type { CSSProperties } from "react";

import { papers } from "@/app/data/research";

import Figure from "../figure";
import TextLink from "../link";
import { Paperclip } from "../marks";
import Section from "../section";

export default function Research() {
  return (
    <Section id="research" number="03" title="Research">
      {papers.map((paper) => (
        <article
          key={paper.title}
          className="drop sheet print grid gap-10 p-7 sm:p-10 lg:grid-cols-2 lg:items-center"
          style={{ "--r": "-0.5deg" } as CSSProperties}
        >
          <div>
            <p className="stamp" style={{ "--stamp-r": "-3deg" } as CSSProperties}>
              {paper.venue}
              {paper.note && ` · ${paper.note}`}
            </p>
            <h3 className="mt-5 text-2xl leading-snug font-semibold tracking-tight">{paper.title}</h3>
            <p className="mt-3 text-muted">
              {paper.authors.map((author, i) => (
                <span key={author}>
                  {i > 0 && ", "}
                  {author === paper.self ? <span className="font-semibold text-ink">{author}</span> : author}
                </span>
              ))}
            </p>
            <ul className="mt-6 space-y-3 font-mono text-[0.92rem] leading-relaxed">
              {paper.story.map((line, i) => (
                <li key={line} className={i === 0 ? "font-semibold" : "text-muted"}>
                  {line}
                </li>
              ))}
            </ul>
            <p className="mt-7 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
              {paper.links.map((link) => (
                <TextLink key={link.label} href={link.href}>
                  {link.label}
                </TextLink>
              ))}
            </p>
          </div>
          {/* The paper's figure, clipped to the sheet. */}
          <div className="relative">
            <Paperclip className="absolute -top-9 right-10 z-10" />
            <div className="sheet print border border-rule p-3" style={{ "--r": "2deg" } as CSSProperties}>
              <Figure src={paper.image} alt={paper.imageAlt} width={800} height={590} fit="contain" />
            </div>
          </div>
        </article>
      ))}
    </Section>
  );
}
