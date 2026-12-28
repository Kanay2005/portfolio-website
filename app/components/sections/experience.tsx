import type { ReactNode } from "react";

import { experience } from "@/app/data/experience";
import { site } from "@/app/data/site";

import Sticker from "../sticker";
import { Breath, Cap, Maths } from "../sticker-art";

const stickers: Record<string, ReactNode> = {
  ResMed: <Breath />,
  UNSW: <Cap />,
  "Cluey Learning": <Maths />,
};

export default function Experience() {
  return (
    <>
      <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-3">
        {site.facts.map((fact) => (
          <li key={fact.value}>
            <p className="display text-5xl whitespace-nowrap sm:text-4xl md:text-5xl lg:text-6xl">{fact.value}</p>
            <p className="mt-2 text-muted">{fact.label}</p>
          </li>
        ))}
      </ul>
      <ul className="mt-12 sm:mt-20">
        {experience.map((item, i) => (
          <li key={`${item.place}-${item.role}`} className="plays relative grid gap-x-10 gap-y-3 border-t-2 border-ink py-7 md:pr-32 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:py-9">
            <div className="max-md:pr-20">
              <h2 className="text-2xl font-semibold tracking-tight">
                <span className="marker">{item.place}</span>
              </h2>
              <p className="mt-1">{item.role}</p>
              <p className="text-muted">{item.period}</p>
            </div>
            <p className="max-w-xl">{item.text}</p>
            {stickers[item.place] && (
              <Sticker tilt={[8, -7, 6][i % 3]} className="top-5 right-0 w-16 sm:w-20 lg:w-24">
                {stickers[item.place]}
              </Sticker>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
