"use client";

import { FileText, Mail } from "lucide-react";
import { useEffect, useState } from "react";

import { navItems, site } from "@/app/data/site";
import { withBasePath } from "@/app/lib/base-path";

import { GitHubIcon, LinkedInIcon } from "./icons";
import ThemeToggle from "./theme-toggle";

const iconLink =
  "text-muted transition-colors hover:text-text";

export default function Sidebar() {
  const [active, setActive] = useState<string>(navItems[0].id);

  // One observer for every section. The root margin narrows the viewport to a
  // band just above the middle; whichever section covers it is "current".
  useEffect(() => {
    const sections = navItems
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const visible = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        const current = navItems.find((item) => visible.has(item.id));
        if (current) setActive(current.id);
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="pt-16 lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col lg:justify-between lg:py-24">
      <div>
        <h1 className="font-serif text-4xl font-medium tracking-tight sm:text-5xl">
          <a href="#about">{site.name}</a>
        </h1>
        <p className="mt-3 font-mono text-xs uppercase tracking-[0.14em] text-muted">
          {site.role}
        </p>
        <p className="mt-5 max-w-sm text-lg">{site.pitch}</p>

        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
          <p className="flex items-center gap-2 text-sm text-muted">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            {site.status}
          </p>
          <a
            href={`mailto:${site.email}`}
            className="rounded-full border border-accent px-3.5 py-1 text-sm font-medium text-accent transition-colors hover:bg-accent hover:text-bg"
          >
            Get in touch
          </a>
        </div>

        <nav aria-label="Sections" className="mt-14 hidden lg:block">
          <ul className="space-y-1">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className="group flex items-center gap-4 py-2"
                  >
                    <span
                      aria-hidden="true"
                      className={`h-px transition-all duration-200 ${
                        isActive
                          ? "w-16 bg-accent"
                          : "w-8 bg-muted/60 group-hover:w-16 group-hover:bg-text"
                      }`}
                    />
                    <span
                      className={`font-mono text-xs uppercase tracking-[0.14em] transition-colors ${
                        isActive ? "text-text" : "text-muted group-hover:text-text"
                      }`}
                    >
                      {item.name}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <ul className="mt-8 flex items-center gap-5 lg:mt-0" aria-label="Links">
        <li>
          <a href={site.github} target="_blank" rel="noopener noreferrer" className={iconLink}>
            <GitHubIcon className="h-5 w-5" />
            <span className="sr-only">GitHub (opens in a new tab)</span>
          </a>
        </li>
        <li>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={iconLink}>
            <LinkedInIcon className="h-5 w-5" />
            <span className="sr-only">LinkedIn (opens in a new tab)</span>
          </a>
        </li>
        <li>
          <a href={`mailto:${site.email}`} className={iconLink}>
            <Mail className="h-5 w-5" aria-hidden="true" />
            <span className="sr-only">Email</span>
          </a>
        </li>
        <li>
          <a
            href={withBasePath(site.resume)}
            target="_blank"
            rel="noopener noreferrer"
            className={`${iconLink} flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em]`}
          >
            <FileText className="h-5 w-5" aria-hidden="true" />
            Résumé
            <span className="sr-only">(PDF, opens in a new tab)</span>
          </a>
        </li>
        <li className="ml-auto lg:ml-0">
          <ThemeToggle />
        </li>
      </ul>
    </header>
  );
}
