import { papers, researchNote } from "@/app/data/research";

import AssetImage from "../asset-image";
import TextLink from "../link";
import Section from "../section";

export default function Research() {
  return (
    <Section id="research" title="Research">
      {papers.map((paper) => (
        <article key={paper.title}>
          <h3 className="font-medium leading-snug">
            <TextLink href={paper.links[0].href}>{paper.title}</TextLink>
          </h3>
          <p className="mt-1 font-sans text-sm text-muted">
            {paper.authors.join(", ")}. {paper.venue}.
          </p>
          <p className="mt-3">{paper.summary}</p>
          {paper.links.length > 1 && (
            <p className="mt-3">
              There&apos;s also a{" "}
              {paper.links.slice(1).map((link, i, rest) => (
                <span key={link.label}>
                  {i > 0 && (i === rest.length - 1 ? " and a " : ", a ")}
                  <TextLink href={link.href}>{link.label.toLowerCase()}</TextLink>
                </span>
              ))}
              .
            </p>
          )}
          <figure className="mt-6">
            <AssetImage
              src={paper.image}
              alt={paper.imageAlt}
              width={800}
              height={450}
              className="h-auto w-full rounded border border-border bg-white"
            />
            <figcaption className="mt-2 font-sans text-xs text-muted">
              A figure from the paper.
            </figcaption>
          </figure>
        </article>
      ))}
      <p className="mt-6">{researchNote}</p>
    </Section>
  );
}
