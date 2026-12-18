import { ArrowRight } from "lucide-react";

import { experience } from "@/app/data/experience";
import { site } from "@/app/data/site";
import { withBasePath } from "@/app/lib/base-path";

import Section from "../section";
import { TagList } from "../tag";

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      {/* Hovering one row on desktop dims the others, as on Brittany Chiang's site. */}
      <ol className="group/list space-y-3">
        {experience.map((job) => (
          <li
            key={`${job.company}-${job.role}`}
            className="grid gap-1 rounded-lg p-0 transition-all sm:grid-cols-[8rem_1fr] sm:gap-6 lg:-mx-5 lg:p-5 lg:group-hover/list:opacity-55 lg:hover:bg-surface lg:hover:opacity-100!"
          >
            <p className="pt-1 font-mono text-xs uppercase tracking-[0.08em] text-muted">
              {job.period}
            </p>
            <div className="pb-6 lg:pb-0">
              <h3 className="font-medium">
                {job.role} <span className="text-muted">·</span> {job.company}
              </h3>
              {job.summary && <p className="mt-2 text-sm text-muted">{job.summary}</p>}
              {job.achievements.length > 0 && (
                <ul className="mt-3 space-y-2 text-sm">
                  {job.achievements.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2.5 h-px w-2 shrink-0 bg-muted" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
              {job.link && (
                <a
                  href={job.link.href}
                  className="group mt-3 inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.1em] text-accent"
                >
                  {job.link.label}
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              )}
              {job.tags && <TagList tags={job.tags} label="Technologies" />}
            </div>
          </li>
        ))}
      </ol>
      <a
        href={withBasePath(site.resume)}
        target="_blank"
        rel="noopener noreferrer"
        className="group mt-8 inline-flex items-center gap-1 font-medium"
      >
        View full résumé
        <ArrowRight
          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
          aria-hidden="true"
        />
        <span className="sr-only">(PDF, opens in a new tab)</span>
      </a>
    </Section>
  );
}
