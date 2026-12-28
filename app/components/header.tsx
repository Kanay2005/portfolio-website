import { Fragment } from "react";

import { site } from "@/app/data/site";
import { withBasePath } from "@/app/lib/base-path";

import AssetImage from "./asset-image";
import LiveRender from "./hero/live-render";
import TextLink from "./link";

export default function Header() {
  const words = site.name.split(" ");

  return (
    <header className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      <LiveRender />
      {/* Darken the left and bottom so the text always reads over the scene. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,var(--bg)_0%,rgb(6_8_12/0.78)_55%,rgb(6_8_12/0.3)_100%)] sm:bg-[linear-gradient(90deg,rgb(6_8_12/0.92)_0%,rgb(6_8_12/0.55)_45%,rgb(6_8_12/0)_75%),linear-gradient(0deg,var(--bg)_0%,rgb(6_8_12/0)_35%)]"
      />

      <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-end px-6 pt-24 pb-14 sm:px-10 sm:pb-20">
        <div className="fade-up flex items-center gap-3" style={{ animationDelay: "60ms" }}>
          <AssetImage
            src={site.profileImage}
            alt={`Photo of ${site.name}`}
            width={96}
            height={96}
            priority
            className="h-11 w-11 rounded-full object-cover ring-1 ring-white/20"
          />
          <p className="text-sm text-white/75">{site.tagline}</p>
        </div>

        <h1 className="mt-6 font-display text-[clamp(4rem,13vw,10.5rem)] leading-[0.86] font-extrabold tracking-tighter [font-variation-settings:'wdth'_75]">
          {words.map((word, i) => (
            <Fragment key={word}>
              {i > 0 && " "}
              <span className="rise">
                <span style={{ animationDelay: `${150 + i * 120}ms` }}>{word}</span>
              </span>
            </Fragment>
          ))}
        </h1>

        <div className="fade-up mt-8 max-w-xl" style={{ animationDelay: "500ms" }}>
          {site.intro.map((paragraph) => (
            <p key={paragraph} className="text-lg leading-relaxed text-white/80 sm:text-xl">
              {paragraph}
            </p>
          ))}
          <p className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 font-semibold">
            <a
              href={withBasePath(site.resume)}
              className="rounded-full bg-white px-6 py-3 text-bg shadow-[0_0_40px_rgb(255_197_107/0.25)] transition hover:bg-glow"
            >
              Résumé (PDF)
            </a>
            <TextLink href={`mailto:${site.email}`}>Email</TextLink>
            <TextLink href={site.github}>GitHub</TextLink>
            <TextLink href={site.linkedin}>LinkedIn</TextLink>
          </p>
        </div>
      </div>
    </header>
  );
}
