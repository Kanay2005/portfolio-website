import { Fragment } from "react";

import AssetImage from "./components/asset-image";
import FolderStack from "./components/folder-stack";
import TextLink from "./components/link";
import { Paperclip, Postage } from "./components/marks";
import Sticker from "./components/sticker";
import { Blocks, Breath, Page, Postmark, Rays, Tangent } from "./components/sticker-art";
import SydneyClock from "./components/sydney-clock";
import Typed from "./components/typed";
import { projects } from "./data/projects";
import { papers } from "./data/research";
import { site } from "./data/site";
import { withBasePath } from "./lib/base-path";
import { pageMetadata } from "./lib/metadata";

export const metadata = pageMetadata({
  title: `${site.name} | Software Engineer`,
  description: site.description,
  path: "",
});

export default function Home() {
  const render = projects.find((project) => project.image)?.image;

  // What pokes out of each folder, in the order of data/folders.ts.
  const items = [
    <span key="photo" className="print-card peel flash taped w-[min(7rem,14vh)] md:w-[min(15vw,13rem,24vh)]">
      <AssetImage src={site.profileImage} alt="" width={320} height={320} priority className="aspect-square w-full object-cover" />
    </span>,
    render && (
      <span key="render" className="print-card peel w-[min(6rem,13vh)] md:w-[min(14vw,12rem,24vh)]">
        <span className="rerender relative block overflow-hidden">
          <AssetImage src={render} alt="" width={1200} height={675} className="aspect-video w-full object-cover" />
          <span className="render-noise" />
        </span>
      </span>
    ),
    <span key="figure" className="print-card peel w-[min(5rem,11vh)] md:w-[min(11vw,9.5rem,19vh)]">
      <Paperclip className="absolute -top-3 right-3 z-10 h-10! w-4! md:h-16! md:w-6!" />
      <AssetImage src={papers[0].image} alt="" width={800} height={590} className="aspect-[4/3] w-full object-contain" />
    </span>,
    <Postage key="postage" className="origin-bottom-left max-md:scale-75 [@media(height<44rem)]:scale-50" />,
  ];

  // Labels on the front of each folder, about what's inside.
  const stickers = [
    <Fragment key="work">
      <Sticker tilt={-3} className="right-[4%] top-2 w-10 md:right-auto md:left-[53%] md:top-[1.6vh] md:w-[min(5.3vw,4.75rem,9vh)]">
        <Breath />
      </Sticker>
      <Sticker tilt={2} className="left-[62%] top-[1.6vh] w-[min(5.3vw,4.75rem,9vh)] max-md:hidden">
        <Tangent />
      </Sticker>
    </Fragment>,
    <Fragment key="projects">
      <Sticker tilt={2} className="left-[78%] top-[1.6vh] w-[min(5.3vw,4.75rem,9vh)] max-md:hidden">
        <Rays />
      </Sticker>
      <Sticker tilt={-3} className="left-[87%] top-[1.6vh] w-[min(5.3vw,4.75rem,9vh)] max-md:hidden">
        <Blocks />
      </Sticker>
    </Fragment>,
    <Sticker key="research" tilt={-2} className="right-[6%] top-2 w-10 md:right-auto md:left-[13%] md:top-[1.6vh] md:w-[min(5.3vw,4.75rem,9vh)]">
      <Page />
    </Sticker>,
    <Sticker key="contact" tilt={3} className="right-[6%] top-8 w-[min(4rem,8vh)] md:right-auto md:left-[56%] md:top-[1.6vh] md:w-[min(5.3vw,4.75rem,9vh)]">
      <Postmark />
    </Sticker>,
  ];

  return (
    <div className="home">
      <header className="w-full px-5 pt-[min(1.5rem,3vh)] pb-[clamp(1rem,7vh,4rem)] sm:px-[4vw] md:pt-[min(2rem,4vh)] md:pb-[clamp(0.75rem,4vh,2.5rem)]">
        <div className="flex items-start justify-between gap-6">
          <h1 className="display home-name">{site.name}</h1>
          <p className="hidden border border-ink px-3 py-1.5 font-mono text-xs leading-snug uppercase md:block">
            Sydney{" "}
            <SydneyClock />
          </p>
        </div>
        <div className="mt-[min(1.25rem,2vh)] max-w-2xl space-y-4 text-base leading-relaxed lg:text-xl">
          {site.intro.map((paragraph) => (
            <p key={paragraph}>
              <Typed speed={11}>{paragraph}</Typed>
            </p>
          ))}
        </div>
        <p className="mt-[min(1.25rem,2vh)] flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-sm">
          <TextLink href={withBasePath(site.resume)}>Résumé (PDF)</TextLink>
          <TextLink href={site.github}>GitHub</TextLink>
          <TextLink href={site.linkedin}>LinkedIn</TextLink>
        </p>
      </header>
      <main id="content" className="flex min-h-0 flex-1 flex-col">
        <FolderStack items={items} stickers={stickers} />
      </main>
    </div>
  );
}
