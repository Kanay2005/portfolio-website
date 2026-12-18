import AssetImage from "./asset-image";

/** One frame for every image on the page. */
export default function Figure({
  src,
  alt,
  width,
  height,
  fit = "cover",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  fit?: "cover" | "contain";
}) {
  return (
    <div className="mt-5 max-w-xl overflow-hidden rounded-xl border border-border bg-figure dark:brightness-90">
      <AssetImage
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={`aspect-[16/10] w-full ${
          fit === "contain" ? "object-contain p-3" : "object-cover"
        }`}
      />
    </div>
  );
}
