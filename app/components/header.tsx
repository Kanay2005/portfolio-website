import { site } from "@/app/data/site";
import { withBasePath } from "@/app/lib/base-path";

import AssetImage from "./asset-image";
import TextLink from "./link";
import ThemeToggle from "./theme-toggle";

export default function Header() {
  return (
    <header>
      <div className="flex items-start justify-between gap-6">
        <AssetImage
          src={site.profileImage}
          alt={site.name}
          width={64}
          height={64}
          priority
          className="h-16 w-16 rounded-full object-cover"
        />
        <ThemeToggle />
      </div>
      <h1 className="mt-6 text-3xl font-medium tracking-tight">{site.name}</h1>
      <div className="mt-4 space-y-4">
        {site.intro.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <p className="mt-5 flex flex-wrap gap-x-5 gap-y-1 font-sans text-sm">
        <TextLink href={`mailto:${site.email}`}>Email</TextLink>
        <TextLink href={site.github}>GitHub</TextLink>
        <TextLink href={site.linkedin}>LinkedIn</TextLink>
        <TextLink href={withBasePath(site.resume)}>Résumé</TextLink>
      </p>
    </header>
  );
}
