import AssetImage from "./asset-image";

/**
 * One frame for every image on the page. With `effect="render"` the image
 * starts grainy and blurred and sharpens in four steps as it scrolls into
 * view, like a path tracer adding samples.
 */
export default function Figure({
  src,
  alt,
  width,
  height,
  fit = "cover",
  effect,
  wide = false,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  fit?: "cover" | "contain";
  effect?: "render";
  /** Fill the content column instead of stopping at max-w-xl. */
  wide?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden ${wide ? "" : "max-w-xl"} rounded-xl border border-border bg-figure dark:brightness-[0.82] ${
        effect === "render" ? "render-in" : ""
      }`}
    >
      <AssetImage
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={`${effect === "render" ? "aspect-video" : "aspect-[16/10]"} w-full ${
          fit === "contain" ? "object-contain p-3" : "object-cover"
        }`}
      />
      {effect === "render" && (
        <div className="render-noise" aria-hidden="true" />
      )}
    </div>
  );
}
