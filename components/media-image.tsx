import Image from "next/image";
import { blurFor, imageSize } from "@/lib/media";
import { cn } from "@/lib/utils";

type Props = {
  id: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fill?: boolean;
  quality?: number;
};

export function MediaImage({
  id,
  alt,
  className,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  fill = false,
  quality = 80,
}: Props) {
  const blur = blurFor(id);
  const { width, height } = imageSize(id);

  if (fill) {
    return (
      <Image
        src={`/media/${id}`}
        alt={alt}
        fill
        sizes={sizes}
        quality={quality}
        priority={priority}
        placeholder={blur ? "blur" : "empty"}
        blurDataURL={blur}
        className={cn("object-cover", className)}
      />
    );
  }

  return (
    <Image
      src={`/media/${id}`}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      quality={quality}
      priority={priority}
      placeholder={blur ? "blur" : "empty"}
      blurDataURL={blur}
      className={cn("h-auto w-full object-cover", className)}
    />
  );
}
