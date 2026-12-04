"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { gallery, galleryCategories } from "@/content/site";
import { MediaImage } from "@/components/media-image";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function GalleryGrid() {
  const [cat, setCat] = useState("all");
  const [open, setOpen] = useState<number | null>(null);

  const filtered = useMemo(
    () => (cat === "all" ? gallery : gallery.filter((p) => p.cat === cat)),
    [cat],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setOpen((o) => (o === null ? null : (o + 1) % filtered.length));
      if (e.key === "ArrowLeft")
        setOpen((o) => (o === null ? null : (o - 1 + filtered.length) % filtered.length));
      if (e.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, filtered.length]);

  const current = open !== null ? filtered[open] : null;

  return (
    <Tabs value={cat} onValueChange={setCat} className="gap-8">
      <TabsList className="gap-2">
        {galleryCategories.map((c) => (
          <TabsTrigger key={c.id} value={c.id}>
            {c.label}
          </TabsTrigger>
        ))}
      </TabsList>

      {galleryCategories.map((c) => (
        <TabsContent key={c.id} value={c.id}>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {filtered.map((photo, i) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setOpen(i)}
                className="group relative aspect-[4/3] overflow-hidden bg-forest-2 text-left focus-visible:outline-2 focus-visible:outline-gold"
                aria-label={`Open photo: ${photo.title}`}
              >
                <MediaImage
                  id={photo.id}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="transition-transform duration-700 group-hover:scale-[1.05]"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-3 pt-10 text-[0.68rem] leading-snug tracking-[0.08em] text-cream opacity-0 transition-opacity group-hover:opacity-100">
                  {photo.title}
                </span>
              </button>
            ))}
          </div>
        </TabsContent>
      ))}

      <Dialog open={open !== null} onOpenChange={(v) => !v && setOpen(null)}>
        <DialogContent className="max-w-[min(1200px,calc(100vw-1.5rem))] border-0 bg-transparent p-0 shadow-none">
          {current && (
            <div className="flex flex-col gap-3">
              <DialogTitle className="sr-only">{current.title}</DialogTitle>
              <div className="relative aspect-[4/3] max-h-[78vh] w-full bg-ink">
                <MediaImage
                  id={current.id}
                  alt={current.alt}
                  fill
                  sizes="(max-width: 1200px) 100vw, 1200px"
                  className="object-contain"
                  priority
                />
                <button
                  type="button"
                  onClick={() =>
                    setOpen((o) => (o === null ? null : (o - 1 + filtered.length) % filtered.length))
                  }
                  className="absolute top-1/2 left-3 flex size-11 -translate-y-1/2 items-center justify-center bg-ink/70 text-cream hover:bg-gold hover:text-ink"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen((o) => (o === null ? null : (o + 1) % filtered.length))}
                  className="absolute top-1/2 right-3 flex size-11 -translate-y-1/2 items-center justify-center bg-ink/70 text-cream hover:bg-gold hover:text-ink"
                  aria-label="Next photo"
                >
                  <ChevronRight className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(null)}
                  className="absolute top-3 right-3 flex size-11 items-center justify-center bg-ink/70 text-cream hover:bg-gold hover:text-ink"
                  aria-label="Close photo"
                >
                  <X className="size-5" />
                </button>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-3 bg-ink px-4 py-3">
                <p className="text-sm text-cream">{current.title}</p>
                <p className="text-[0.68rem] tracking-[0.24em] text-sage uppercase">
                  {open! + 1} / {filtered.length}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </Tabs>
  );
}
