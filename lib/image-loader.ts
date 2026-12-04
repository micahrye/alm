import manifest from "@/content/media.json";

type Entry = { widths?: number[] };

const media = manifest as Record<string, Entry>;

/**
 * Static-export image loader. `src` is `/media/<id>`; this maps the requested
 * width to the closest pre-generated WebP variant produced by
 * scripts/prepare-media.mjs.
 */
export default function imageLoader({
  src,
  width,
}: {
  src: string;
  width: number;
  quality?: number;
}) {
  if (!src.startsWith("/media/")) return src;
  const id = src.slice("/media/".length).replace(/\.[a-z0-9]+$/i, "");
  const entry = media[id];
  if (!entry?.widths?.length) return src;
  const pick =
    entry.widths.find((w) => w >= width) ?? entry.widths[entry.widths.length - 1];
  return `/media/${id}-${pick}.webp`;
}
