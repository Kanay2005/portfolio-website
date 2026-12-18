import { site } from "@/app/data/site";

import AssetImage from "../asset-image";
import Section from "../section";

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="max-w-prose space-y-4 text-muted">
        <AssetImage
          src={site.profileImage}
          alt={`Photo of ${site.name}`}
          width={72}
          height={72}
          priority
          className="mb-6 h-[72px] w-[72px] rounded-full object-cover"
        />
        {site.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p className="pt-2 font-mono text-xs uppercase tracking-[0.1em] leading-6">
          {site.education}
        </p>
      </div>
    </Section>
  );
}
