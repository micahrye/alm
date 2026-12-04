import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/types";
import { MediaImage } from "@/components/media-image";
import { cn } from "@/lib/utils";

export function projectImage(p: Project) {
  return p.hero.type === "video" ? p.hero.posterId ?? p.hero.id : p.hero.id;
}

export function ProjectCard({
  project,
  className,
  sizes = "(max-width: 768px) 100vw, 33vw",
  priority = false,
}: {
  project: Project;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const location = project.meta.LOCATION ?? "North San Diego County";
  const scope = project.meta.SCOPE ?? project.meta.PROPERTY ?? "";

  return (
    <Link
      href={project.path}
      className={cn("group flex flex-col gap-4", className)}
      aria-label={`${project.h1}, ${location}`}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-forest-2">
        <MediaImage
          id={projectImage(project)}
          alt={project.hero.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <span className="absolute top-0 left-0 bg-ink/85 px-3 py-2 text-[0.62rem] tracking-[0.28em] uppercase text-cream">
          {location}
        </span>
      </div>
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-display text-2xl leading-tight text-cream transition-colors group-hover:text-gold">
            {project.h1}
          </span>
          <span className="text-[0.8rem] leading-relaxed text-sage">{scope}</span>
        </div>
        <ArrowUpRight className="mt-1 size-5 shrink-0 text-gold transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </div>
    </Link>
  );
}
