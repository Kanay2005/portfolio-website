import type { CSSProperties } from "react";

import { experience } from "@/app/data/experience";

import Section from "../section";

const tilt = [-0.6, 0.5, -0.4];

export default function Experience() {
  return (
    <Section id="experience" number="01" title="Work and study">
      <ul className="space-y-6">
        {experience.map((item, i) => (
          <li
            key={`${item.place}-${item.role}`}
            className="drop sheet index-card print py-[1.85rem] pr-6 pl-14 sm:pr-10 sm:pl-16"
            style={{ "--r": `${tilt[i % tilt.length]}deg` } as CSSProperties}
          >
            <div className="sm:flex sm:items-baseline sm:justify-between sm:gap-x-6">
              <h3 className="font-display text-2xl leading-[1.85rem] font-bold tracking-tight [font-variation-settings:'wdth'_80] sm:text-3xl sm:leading-[1.85rem]">
                {item.place}
              </h3>
              <p className="font-mono text-sm leading-[1.85rem] text-muted sm:leading-none">{item.period}</p>
            </div>
            <p className="font-mono text-sm leading-[1.85rem] text-blue">{item.role}</p>
            <p className="max-w-3xl leading-[1.85rem]">{item.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
