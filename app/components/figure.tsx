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
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  fit?: "cover" | "contain";
  effect?: "render";
}) {
  return (
    <div
      className={`group relative mt-5 max-w-xl overflow-hidden rounded-xl border border-border bg-figure transition duration-300 ease-out hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/5 dark:brightness-90 ${
        effect === "render" ? "render-in" : ""
      }`}
    >
      <AssetImage
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={`aspect-[16/10] w-full transition-transform duration-300 ease-out group-hover:scale-[1.02] ${
          fit === "contain" ? "object-contain p-3" : "object-cover"
        }`}
      />
      {effect === "render" && <div className="render-noise" aria-hidden="true" />}
    </div>
  );
}
