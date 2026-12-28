import AssetImage from "./asset-image";

/**
 * One frame for every image on the page. With `effect="render"` the image
 * starts grainy and blurred and sharpens in four steps as it scrolls into
 * view, like a path tracer adding samples. `bare` drops the frame for images
 * that sit flush at the top of a card.
 */
export default function Figure({
  src,
  alt,
  width,
  height,
  fit = "cover",
  effect,
  bare = false,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  fit?: "cover" | "contain";
  effect?: "render";
  bare?: boolean;
}) {
  const frame = bare ? "rounded-t-[1.25rem]" : "rounded-xl border border-border";
  const background = fit === "contain" ? "bg-figure" : "bg-panel";
  return (
    <div className={`relative overflow-hidden ${frame} ${background} ${effect === "render" ? "render-in" : ""}`}>
      <AssetImage
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={`${effect === "render" ? "aspect-video" : "aspect-[16/10]"} w-full ${
          fit === "contain" ? "object-contain p-3" : "object-cover"
        }`}
      />
      {effect === "render" && <div className="render-noise" aria-hidden="true" />}
    </div>
  );
}
