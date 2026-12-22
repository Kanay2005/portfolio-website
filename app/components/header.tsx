import { Fragment } from "react";

import { site } from "@/app/data/site";
import { withBasePath } from "@/app/lib/base-path";

import AssetImage from "./asset-image";
import TextLink from "./link";
import ThemeToggle from "./theme-toggle";

export default function Header() {
  const words = site.name.split(" ");

  return (
    <header>
      <div className="flex justify-end">
        <ThemeToggle />
      </div>
      <div className="mt-4 flex flex-col-reverse gap-6 sm:flex-row sm:items-end sm:gap-10">
        <h1 className="font-display text-6xl leading-[0.9] font-extrabold tracking-tighter sm:text-8xl">
          {words.map((word, i) => (
            <Fragment key={word}>
              {i > 0 && " "}
              <span className="rise">
                <span style={{ animationDelay: `${120 + i * 110}ms` }}>{word}</span>
              </span>
            </Fragment>
          ))}
        </h1>
        <AssetImage
          src={site.profileImage}
          alt={`Photo of ${site.name}`}
          width={160}
          height={160}
          priority
          className="h-24 w-24 shrink-0 rounded-full object-cover sm:mb-2 sm:h-32 sm:w-32"
        />
      </div>
      <div className="mt-8 max-w-2xl space-y-4 text-xl leading-relaxed">
        {site.intro.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <ul className="mt-10 grid max-w-3xl gap-6 border-y border-border py-6 sm:grid-cols-3 sm:gap-8">
        {site.facts.map((fact, i) => (
          <li key={fact.value} className="fact-in" style={{ animationDelay: `${450 + i * 120}ms` }}>
            <p className="font-display text-3xl font-extrabold tracking-tight">{fact.value}</p>
            <p className="mt-1 text-sm text-muted">{fact.label}</p>
          </li>
        ))}
      </ul>
      <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-lg font-semibold">
        <TextLink href={withBasePath(site.resume)} colour="blue">
          Résumé
        </TextLink>
        <TextLink href={`mailto:${site.email}`} colour="orange">
          Email
        </TextLink>
        <TextLink href={site.github} colour="green">
          GitHub
        </TextLink>
        <TextLink href={site.linkedin} colour="pink">
          LinkedIn
        </TextLink>
      </p>
    </header>
  );
}
