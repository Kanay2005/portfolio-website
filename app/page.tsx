import AssetImage from "./components/asset-image";
import FolderStack from "./components/folder-stack";
import TextLink from "./components/link";
import { Paperclip, Postage } from "./components/marks";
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
        <AssetImage src={render} alt="" width={1200} height={675} className="aspect-video w-full object-cover" />
      </span>
    ),
    <span key="figure" className="print-card w-20 md:w-[clamp(7rem,11vw,9.5rem)]">
      <Paperclip className="absolute -top-3 right-3 z-10 h-10! w-4! md:h-16! md:w-6!" />
      <AssetImage src={papers[0].image} alt="" width={800} height={590} className="aspect-[4/3] w-full object-contain" />
    </span>,
    <Postage key="postage" className="max-md:origin-bottom-left max-md:scale-75" />,
  ];

  return (
    <div className="flex min-h-dvh flex-col overflow-clip">
      <header className="mx-auto w-full max-w-[90rem] px-5 pt-6 pb-16 sm:px-[4vw] sm:pt-8 sm:pb-10">
        <h1 className="display text-[clamp(4.5rem,11vw,9.5rem)]">{site.name}</h1>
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
        <FolderStack items={items} />
      </main>
    </div>
  );
}
