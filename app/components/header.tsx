import type { CSSProperties } from "react";
import { Fragment } from "react";

import { site } from "@/app/data/site";
import { withBasePath } from "@/app/lib/base-path";

import AssetImage from "./asset-image";
import TextLink from "./link";
import { RegMark, RoundStamp } from "./marks";

const nav = [
  { href: "#experience", label: "Work" },
  { href: "#projects", label: "Projects" },
  { href: "#research", label: "Research" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const words = site.name.split(" ");

  return (
    <header>
      {/* The index strip, like the header of a printed sheet. */}
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-ink/70 pb-3 font-mono text-xs tracking-wider uppercase">
        <span>{site.name} · Portfolio</span>
        <span className="hidden text-muted sm:inline">Sheet 01 of 04 · Sydney, AU</span>
        <span className="text-muted">Dec 2026</span>
      </div>
      <nav aria-label="Sections" className="mt-3 flex flex-wrap gap-x-6 gap-y-1 font-mono text-sm">
        {nav.map((item, i) => (
          <a key={item.href} href={item.href} className="group">
            <span className="text-red">0{i + 1}</span>{" "}
            <span className="underline-offset-4 group-hover:underline">{item.label}</span>
          </a>
        ))}
      </nav>

      <div className="relative mt-14 grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
        <RegMark className="absolute -top-8 -left-2 hidden md:block" />
        <div>
          <h1 className="font-display text-[clamp(4rem,12vw,9.5rem)] leading-[0.86] font-extrabold tracking-tighter [font-variation-settings:'wdth'_75]">
            {words.map((word, i) => (
              <Fragment key={word}>
                {i > 0 && " "}
                <span className="rise">
                  <span style={{ animationDelay: `${120 + i * 110}ms` }}>{word}</span>
                </span>
              </Fragment>
            ))}
          </h1>
          <div className="mt-8 max-w-xl space-y-4 text-xl leading-relaxed">
            {site.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-lg font-semibold">
            <a
              href={withBasePath(site.resume)}
              className="rounded-full bg-ink px-5 py-2.5 text-base text-sheet transition hover:bg-red"
            >
              Résumé (PDF)
            </a>
            <TextLink href={`mailto:${site.email}`}>Email</TextLink>
            <TextLink href={site.github}>GitHub</TextLink>
            <TextLink href={site.linkedin}>LinkedIn</TextLink>
          </p>
        </div>

        {/* The photo as a taped print, with a stamp over the corner. */}
        <div className="relative mx-auto w-56 sm:w-64 md:mx-0">
          <figure
            className="sheet taped print p-3 pb-10"
            style={{ "--r": "3deg", "--tape-r": "-6deg" } as CSSProperties}
          >
            <AssetImage
              src={site.profileImage}
              alt={`Photo of ${site.name}`}
              width={320}
              height={320}
              priority
              className="aspect-square w-full object-cover grayscale-[15%]"
            />
            <figcaption className="absolute bottom-3 left-3 font-mono text-xs text-muted">
              K.G., Sydney
            </figcaption>
          </figure>
          <RoundStamp
            text="SOFTWARE ENGINEER · UNSW · SYDNEY ·"
            className="absolute -bottom-8 -left-10 rotate-[-14deg] opacity-80"
          />
        </div>
      </div>

      {/* The headline facts as ticket stubs. */}
      <ul className="mt-20 grid gap-4 sm:grid-cols-3">
        {site.facts.map((fact, i) => (
          <li
            key={fact.value}
            className="drop ticket px-7 py-5 shadow-sm"
            style={{ rotate: `${[-1.2, 0.8, -0.6][i]}deg` } as CSSProperties}
          >
            <p className="font-mono text-[0.68rem] tracking-widest text-muted uppercase">No. 0{i + 1}</p>
            <p className="mt-1 font-display text-4xl font-extrabold tracking-tight [font-variation-settings:'wdth'_75]">
              {fact.value}
            </p>
            <p className="text-sm text-muted">{fact.label}</p>
          </li>
        ))}
      </ul>
    </header>
  );
}
