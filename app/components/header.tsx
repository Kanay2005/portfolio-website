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
        <h1 className="font-display text-6xl leading-[0.9] font-extrabold tracking-tighter [font-variation-settings:'wdth'_75] sm:text-8xl">
          {words.map((word, i) => (
            <Fragment key={word}>
              {i > 0 && " "}
              <span className="rise">
                <span style={{ animationDelay: `${120 + i * 110}ms` }}>
                  {word}
                </span>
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
      <p className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-lg font-semibold">
        <a
          href={withBasePath(site.resume)}
          className="rounded-full bg-text px-5 py-2.5 text-base text-bg transition hover:bg-accent"
        >
          Résumé (PDF)
        </a>
        <TextLink href={`mailto:${site.email}`}>Email</TextLink>
        <TextLink href={site.github}>GitHub</TextLink>
        <TextLink href={site.linkedin}>LinkedIn</TextLink>
      </p>
      <ul className="mt-10 grid max-w-3xl grid-cols-3 gap-3 border-y border-border py-5 sm:gap-8 sm:py-6">
        {site.facts.map((fact) => (
          <li key={fact.value}>
            <p className="text-lg font-semibold tracking-tight min-[400px]:text-xl sm:text-3xl">
              {fact.value}
            </p>
            <p className="mt-1 text-xs text-muted sm:text-sm">{fact.label}</p>
          </li>
        ))}
      </ul>
    </header>
  );
}
