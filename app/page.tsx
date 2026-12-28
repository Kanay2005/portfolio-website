import AssetImage from "./components/asset-image";
import FolderStack from "./components/folder-stack";
import TextLink from "./components/link";
import { Paperclip, Postage } from "./components/marks";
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

  // What each folder holds, in the order of data/folders.ts. The photo always
  // shows; the rest slide up on hover.
  const items = [
    <span key="photo" className="print-card peel taped w-[min(7rem,14vh)] md:w-[min(15vw,13rem,24vh)]">
      <AssetImage src={site.profileImage} alt="" width={320} height={320} priority className="aspect-square w-full object-cover" />
    </span>,
    render && (
      <span key="render" className="print-card peel w-[min(6rem,13vh)] md:w-[min(14vw,12rem,24vh)]">
        <AssetImage src={render} alt="" width={1200} height={675} className="aspect-video w-full object-cover" />
      </span>
    ),
    <span key="figure" className="print-card peel w-[min(5rem,11vh)] md:w-[min(11vw,9.5rem,19vh)]">
      <Paperclip className="absolute -top-3 right-3 z-10 h-10! w-4! md:h-16! md:w-6!" />
      <AssetImage src={papers[0].image} alt="" width={800} height={590} className="aspect-[4/3] w-full object-contain" />
    </span>,
    <Postage key="postage" className="origin-bottom-left [@media(height<44rem)]:scale-50" />,
  ];

  return (
    <div className="home">
      {/* A slim bar with the intro under it. On phones the links come last. */}
      <header className="grid pb-[clamp(2.5rem,9vh,5rem)] md:grid-cols-[1fr_auto] md:pb-[clamp(1.5rem,7vh,5rem)]">
        <h1 className="display border-b border-ink px-5 py-3 text-2xl whitespace-nowrap md:py-[min(1rem,2vh)] md:pl-[4vw] lg:text-3xl">{site.name}</h1>
        <div className="px-5 pt-[min(1rem,2vh)] text-sm leading-relaxed md:col-span-2 md:w-[62%] md:pt-[min(2.5rem,4.5vh)] md:pr-0 md:pl-[4vw] md:text-[clamp(0.875rem,min(1.75vw,3vh),1.75rem)] md:leading-normal">
          {site.intro.map((paragraph) => (
            <p key={paragraph}>
              <Typed speed={11}>{paragraph}</Typed>
            </p>
          ))}
        </div>
        <p className="flex items-center gap-x-5 px-5 pt-[min(0.75rem,1.5vh)] text-xs md:col-start-2 md:row-start-1 md:border-b md:border-ink md:py-0 md:pr-[4vw] lg:text-sm">
          <TextLink href={withBasePath(site.resume)}>Résumé</TextLink>
          <TextLink href={site.github}>GitHub</TextLink>
          <TextLink href={site.linkedin}>LinkedIn</TextLink>
        </p>
      </header>
      <main id="content" className="flex min-h-0 flex-1 flex-col">
        <FolderStack items={items} />
      </main>
    </div>
  );
}
