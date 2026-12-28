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
      <Sticker tilt={-3} className="right-[4%] top-2 w-10 md:right-auto md:left-[32%] md:top-[-4.5vh] md:w-[min(5.3vw,4.75rem,9vh)]">
        <Breath />
      </Sticker>
      <Sticker tilt={2} className="left-[37.5%] top-[-4.5vh] w-[min(5.3vw,4.75rem,9vh)] max-md:hidden">
        <Tangent />
      </Sticker>
    </Fragment>,
    <Fragment key="projects">
      <Sticker tilt={2} className="left-[82.5%] top-[-4.5vh] w-[min(5.3vw,4.75rem,9vh)] max-md:hidden">
        <Rays />
      </Sticker>
      <Sticker tilt={-3} className="left-[88%] top-[-4.5vh] w-[min(5.3vw,4.75rem,9vh)] max-md:hidden">
        <Blocks />
      </Sticker>
    </Fragment>,
    <Sticker key="research" tilt={-2} className="right-[6%] top-2 w-10 md:right-auto md:left-[34%] md:top-[-4.5vh] md:w-[min(5.3vw,4.75rem,9vh)]">
      <Page />
    </Sticker>,
    <Sticker key="contact" tilt={3} className="right-[6%] top-8 w-[min(4rem,8vh)] md:right-auto md:left-[85%] md:top-[-4.5vh] md:w-[min(5.3vw,4.75rem,9vh)]">
      <Postmark />
    </Sticker>,
  ];

  return (
    <div className="home">
      {/* A slim bar. On phones the intro and links drop below its line. */}
      <header className="pb-[clamp(2.5rem,11vh,6rem)] md:pb-[clamp(2rem,13vh,9rem)]">
        <div className="items-center gap-x-[3vw] border-ink md:flex md:border-b md:px-[4vw] md:py-[min(1.25rem,2.5vh)]">
          <div className="flex items-center justify-between gap-4 border-b border-ink px-5 py-3 md:contents">
            <h1 className="display text-2xl whitespace-nowrap lg:text-3xl">{site.name}</h1>
            <p className="border border-ink px-2.5 py-1.5 text-xs leading-none whitespace-nowrap uppercase md:order-3 md:max-lg:hidden">
              Sydney{" "}
              <SydneyClock />
            </p>
          </div>
          <div className="px-5 pt-[min(1rem,2vh)] text-sm leading-relaxed md:max-w-lg md:flex-1 md:p-0 md:text-xs md:leading-relaxed xl:text-sm">
            {site.intro.map((paragraph) => (
              <p key={paragraph}>
                <Typed speed={11}>{paragraph}</Typed>
              </p>
            ))}
          </div>
          <p className="flex gap-x-5 px-5 pt-[min(0.75rem,1.5vh)] text-xs md:order-2 md:ml-auto md:p-0 xl:text-sm">
            <TextLink href={withBasePath(site.resume)}>Résumé</TextLink>
            <TextLink href={site.github}>GitHub</TextLink>
            <TextLink href={site.linkedin}>LinkedIn</TextLink>
          </p>
        </div>
      </header>
      <main id="content" className="flex min-h-0 flex-1 flex-col">
        <FolderStack items={items} stickers={stickers} />
      </main>
    </div>
  );
}
