import { papers } from "@/app/data/research";

import Figure from "../figure";
import TextLink from "../link";
import Section from "../section";

export default function Research() {
  return (
    <Section id="research" label="03" title="Research">
      {papers.map((paper) => (
        <article key={paper.title} className="spotlight reveal grid gap-8 p-7 sm:p-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="font-mono text-sm text-accent">
              {paper.venue}
              {paper.note && ` · ${paper.note}`}
            </p>
            <h3 className="mt-3 text-2xl leading-snug font-semibold tracking-tight">{paper.title}</h3>
            <p className="mt-3 text-muted">
              {paper.authors.map((author, i) => (
                <span key={author}>
                  {i > 0 && ", "}
                  {author === paper.self ? <span className="font-semibold text-text">{author}</span> : author}
                </span>
              ))}
            </p>
            <ul className="mt-6 space-y-3">
              {paper.story.map((line, i) => (
                <li key={line} className={i === 0 ? "text-lg font-semibold text-white" : "text-white/75"}>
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
          <Figure src={paper.image} alt={paper.imageAlt} width={800} height={590} fit="contain" />
        </article>
      ))}
    </Section>
  );
}
