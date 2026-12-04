import manifest from "@/content/media.json";

export type MediaEntry = {
  type: "image" | "video";
  width: number;
  height: number;
  aspect: number;
  widths?: number[];
  blur?: string;
  src?: string;
  posterId?: string;
};

export const media = manifest as Record<string, MediaEntry>;

export function getMedia(id: string): MediaEntry | undefined {
  return media[id];
}

export function imageSrc(id: string) {
  return `/media/${id}`;
}

export function imageSize(id: string, fallback = { width: 1600, height: 1067 }) {
  const entry = getMedia(id);
  return {
    width: entry?.width ?? fallback.width,
    height: entry?.height ?? fallback.height,
  };
}

export function blurFor(id: string) {
  return getMedia(id)?.blur;
}

export function posterFor(id: string) {
  const entry = getMedia(id);
  return entry?.posterId ? `/media/${entry.posterId}` : `/media/${id}-poster`;
}

export function videoSrc(id: string) {
  return getMedia(id)?.src ?? `/media/${id}.mp4`;
}

export function isVideo(id: string) {
  return getMedia(id)?.type === "video";
}

/** URL for a pre-generated WebP variant, useful for <video poster>. */
export function variantUrl(id: string, width = 800) {
  const entry = getMedia(id);
  if (!entry?.widths?.length) return `/media/${id}`;
  const pick =
    entry.widths.find((w) => w >= width) ?? entry.widths[entry.widths.length - 1];
  return `/media/${id}-${pick}.webp`;
}
