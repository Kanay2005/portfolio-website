import { Fragment } from "react";

import AssetImage from "./components/asset-image";
import FolderStack from "./components/folder-stack";
import TextLink from "./components/link";
import Name from "./components/name";
import { Paperclip, Postage } from "./components/marks";
import Sticker from "./components/sticker";
import { Blocks, Breath, Crab, Envelope, Maths, Narrator } from "./components/sticker-art";
import SydneyClock from "./components/sydney-clock";
import { projects } from "./data/projects";
import { papers } from "./data/research";
import { site } from "./data/site";
import { withBasePath } from "./lib/base-path";

export default function Home() {
  const render = projects.find((project) => project.image)?.image;

  // What pokes out of each folder, in the order of data/folders.ts.
  const items = [
    <span key="photo" className="print-card taped w-28 md:w-[clamp(8rem,15vw,13rem)]">
      <AssetImage src={site.profileImage} alt="" width={320} height={320} priority className="aspect-square w-full object-cover" />
    </span>,
    render && (
      <span key="render" className="print-card w-24 md:w-[clamp(8rem,14vw,12rem)]">
        <span className="rerender relative block overflow-hidden">
          <AssetImage src={render} alt="" width={1200} height={675} className="aspect-video w-full object-cover" />
          <span className="render-noise" />
        </span>
      </span>
    ),
    <span key="figure" className="print-card w-20 md:w-[clamp(7rem,11vw,9.5rem)]">
      <Paperclip className="absolute -top-3 right-3 z-10 h-10! w-4! md:h-16! md:w-6!" />
      <AssetImage src={papers[0].image} alt="" width={800} height={590} className="aspect-[4/3] w-full object-contain" />
    </span>,
    <Postage key="postage" className="max-md:origin-bottom-left max-md:scale-75" />,
  ];

  // Stickers on the front of each folder, about what's inside.
  const stickers = [
    <Fragment key="work">
      <Sticker tilt={-8} className="right-[4%] top-1 w-11 md:right-auto md:left-[52%] md:top-3 md:w-15 lg:w-22">
        <Breath />
      </Sticker>
      <Sticker tilt={10} className="left-[62%] top-5 w-14 lg:w-18 max-md:hidden">
        <Maths />
      </Sticker>
    </Fragment>,
    <Fragment key="projects">
      <Sticker tilt={12} className="left-[77%] top-4 w-15 lg:w-20 max-md:hidden">
        <Blocks />
      </Sticker>
      <Sticker tilt={-6} className="left-[87%] top-4 w-17 lg:w-22 max-md:hidden">
        <Crab />
      </Sticker>
    </Fragment>,
    <Sticker key="research" tilt={-7} className="right-[6%] top-1 w-11 md:right-auto md:left-[13%] md:top-2 md:w-24">
      <Narrator />
    </Sticker>,
    <Sticker key="contact" tilt={7} className="right-[8%] top-6 w-20 md:right-auto md:left-[54%] md:top-3 md:w-24">
      <Envelope />
    </Sticker>,
  ];

  return (
    <div className="flex min-h-dvh flex-col overflow-clip">
      <header className="mx-auto w-full max-w-[90rem] px-5 pt-6 pb-16 sm:px-[4vw] sm:pt-8 sm:pb-10">
        <div className="flex items-start justify-between gap-6">
          <Name className="text-[clamp(4.5rem,11vw,9.5rem)]">{site.name}</Name>
          <p className="hidden pt-2 text-right font-semibold md:block">
            Sydney
            <br />
            <SydneyClock />
          </p>
        </div>
        <div className="mt-5 max-w-2xl space-y-4 text-lg leading-relaxed sm:text-xl">
          {site.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 font-semibold">
          <TextLink href={withBasePath(site.resume)}>Résumé (PDF)</TextLink>
          <TextLink href={site.github}>GitHub</TextLink>
          <TextLink href={site.linkedin}>LinkedIn</TextLink>
        </p>
      </header>
      <main id="content" className="flex flex-1 flex-col">
        <FolderStack items={items} stickers={stickers} />
      </main>
    </div>
  );
}
