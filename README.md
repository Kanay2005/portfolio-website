# Portfolio Website

Personal portfolio for Kanay Gupta — a small Next.js site deployed as a
static export to GitHub Pages at
[kanay2005.github.io/portfolio-website](https://kanay2005.github.io/portfolio-website).

## Getting started

Requires Node 20.9+ (see `.nvmrc`).

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

| Script              | What it does                                  |
| ------------------- | --------------------------------------------- |
| `npm run dev`       | Dev server with hot reload                     |
| `npm run build`     | Static export to `out/`                        |
| `npm run lint`      | ESLint                                         |
| `npm run typecheck` | `tsc --noEmit`                                 |

## Editing content

Page content is data, not markup — everything lives in `app/data/`:

| File            | Contents                                                  |
| --------------- | --------------------------------------------------------- |
| `folders.ts`    | The folders: tab label, page title, colour and summary     |
| `site.ts`       | Name, intro paragraphs and links                          |
| `research.ts`   | Papers (title, authors, venue, links, figure)             |
| `experience.ts` | Work and study, a sentence or two each                    |
| `projects.ts`   | Projects; `featured` ones show large, with an `image` below |

The home page is a stack of folders, listed in `folders.ts`; each opens its own
page under `app/(folders)/`. Colours live as CSS variables in `app/globals.css`
(`:root`), next to the folder and tab shapes.

Adding a project image: drop a WebP into `public/`, sized to about 1200px on its
long edge — GitHub Pages serves these as-is, with no image optimizer in front.

`public/preview.png` is the picture shown when the site is shared: a 1200 x 630
screenshot of the home page.

## Deployment

Pushing to `main` triggers `.github/workflows/nextjs.yml`, which lints, type
checks, builds, and publishes `out/` to GitHub Pages.

Deployment settings live in `next.config.ts` (`output: "export"`, `basePath`,
`images: { unoptimized: true }`). The workflow supplies only
`NEXT_PUBLIC_BASE_PATH`, the `/portfolio-website` prefix the Pages URL needs, so
a local build produces the same site rooted at `/`.

Because that prefix is not applied to `public/` URLs automatically, reference
those through `withBasePath()` (`app/lib/base-path.ts`) or the `AssetImage`
component rather than hardcoding paths.
