import { papers } from "@/app/data/research";

import Figure from "../figure";
import TextLink from "../link";
import { Paperclip } from "../marks";
import Sticker from "../sticker";
import { Narrator } from "../sticker-art";

export default function Research() {
  return papers.map((paper) => (
    <article key={paper.title} className="plays grid gap-12 lg:grid-cols-2 lg:items-start">
      <div>
        <p className="font-semibold">{[paper.venue, paper.note].filter(Boolean).join(", ")}</p>
        <h2 className="mt-2 text-2xl leading-snug font-semibold tracking-tight sm:text-3xl">{paper.title}</h2>
        <p className="mt-4 text-muted">
          {paper.authors.map((author, i) => (
            <span key={author}>
              {i > 0 && ", "}
              {author === paper.self ? <span className="font-semibold text-ink">{author}</span> : author}
            </span>
          ))}
        </p>
        <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
          {paper.links.map((link) => (
            <TextLink key={link.label} href={link.href}>
              {link.label}
            </TextLink>
          ))}
        </p>
      </div>
      {/* The paper's figure, clipped to the sheet. */}
      <div className="print-card swings border border-rule">
        <Paperclip className="absolute -top-7 right-8 z-10" />
        <Figure src={paper.image} alt={paper.imageAlt} width={800} height={590} fit="contain" />
        <Sticker tilt={-9} className="-bottom-8 -left-4 w-24 sm:-left-8 sm:w-32">
          <Narrator />
        </Sticker>
      </div>
      <ul className="grid gap-x-10 gap-y-6 border-t-2 border-ink pt-8 md:grid-cols-3 lg:col-span-2">
        {paper.story.map((line, i) => (
          <li key={line} className={i === 0 ? "font-semibold" : ""}>
            {line}
          </li>
        ))}
      </ul>
    </article>
  ));
}
