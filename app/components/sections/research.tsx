import { papers, researchNote } from "@/app/data/research";

import AssetImage from "../asset-image";
import TextLink, { type LinkColour } from "../link";
import Section from "../section";

const linkColours: LinkColour[] = ["orange", "blue", "pink"];

export default function Research() {
  return (
    <Section id="research" title="Research">
      {papers.map((paper) => (
        <article
          key={paper.title}
          className="overflow-hidden rounded-3xl bg-surface"
        >
          <div className="m-3 rounded-2xl bg-white p-4 sm:m-4 sm:p-8">
            <AssetImage
              src={paper.image}
              alt={paper.imageAlt}
              width={1200}
              height={675}
              className="mx-auto h-auto w-full max-w-3xl"
            />
          </div>
          <div className="px-6 pt-4 pb-8 sm:px-10 sm:pb-10">
            <p className="text-sm font-semibold text-muted">
              {paper.venue}
              {paper.note && `, ${paper.note.toLowerCase()}`}
            </p>
            <h3 className="mt-3 max-w-3xl font-display text-2xl leading-tight font-bold tracking-tight sm:text-3xl">
              {paper.title}
            </h3>
            <p className="mt-3 text-muted">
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
            </p>
            <p className="mt-5 max-w-2xl text-lg">{paper.summary}</p>
            <p className="mt-3 max-w-2xl text-lg">{researchNote}</p>
            <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
              {paper.links.map((link, i) => (
                <TextLink key={link.label} href={link.href} colour={linkColours[i % linkColours.length]}>
                  {link.label}
                </TextLink>
              ))}
            </p>
          </div>
        </article>
      ))}
    </Section>
  );
}
