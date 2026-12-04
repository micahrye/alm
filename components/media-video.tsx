"use client";

import { useEffect, useRef } from "react";
import { posterFor, variantUrl, videoSrc } from "@/lib/media";
import { cn } from "@/lib/utils";

type Props = {
  id: string;
  posterId?: string;
  className?: string;
  ariaLabel: string;
  autoPlay?: boolean;
  loop?: boolean;
  controls?: boolean;
  preload?: "none" | "metadata" | "auto";
};

export function MediaVideo({
  id,
  posterId,
  className,
  ariaLabel,
  autoPlay = true,
  loop = true,
  controls = false,
  preload = "metadata",
}: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const poster = posterId ? variantUrl(posterId, 1200) : variantUrl(posterFor(id).replace("/media/", ""), 1200);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      video.pause();
      video.removeAttribute("autoplay");
      return;
    }
    if (autoPlay) {
      video.play().catch(() => {
        /* autoplay can be blocked; the poster remains visible */
      });
    }
  }, [autoPlay]);

  return (
    <video
      ref={ref}
      muted
      loop={loop}
      playsInline
      controls={controls}
      preload={preload}
      poster={poster}
      aria-label={ariaLabel}
      className={cn("h-full w-full object-cover", className)}
    >
      <source src={videoSrc(id)} type="video/mp4" />
    </video>
  );
}
