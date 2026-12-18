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
      <div className="mt-6 flex flex-col-reverse gap-8 sm:flex-row sm:items-end sm:justify-between">
        <h1 className="text-7xl leading-[0.9] font-extrabold tracking-tighter sm:text-8xl lg:text-9xl">
          {words.map((word, i) => (
            <span key={word} className="rise block">
              <span style={{ animationDelay: `${120 + i * 110}ms` }}>{word}</span>
            </span>
          ))}
        </h1>
        <AssetImage
          src={site.profileImage}
          alt={`Photo of ${site.name}`}
          width={160}
          height={160}
          priority
          className="h-28 w-28 shrink-0 rounded-full object-cover ring-4 ring-surface sm:h-36 sm:w-36"
        />
      </div>
      <div className="mt-10 max-w-2xl space-y-4 text-xl leading-relaxed">
        {site.intro.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-lg font-semibold">
        <TextLink href={`mailto:${site.email}`} colour="orange">
          Email
        </TextLink>
        <TextLink href={site.github} colour="blue">
          GitHub
        </TextLink>
        <TextLink href={site.linkedin} colour="green">
          LinkedIn
        </TextLink>
        <TextLink href={withBasePath(site.resume)} colour="pink">
          Résumé
        </TextLink>
      </p>
    </header>
  );
}
