import AssetImage from "./asset-image";

/**
 * An image printed on a sheet with a white border. With `effect="render"` it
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
    <div className={`relative overflow-hidden bg-white ${effect === "render" ? "render-in rerender" : ""}`}>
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
