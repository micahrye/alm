import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { GalleryGrid } from "@/components/gallery-grid";
import { CtaBand } from "@/components/cta-band";

export const metadata: Metadata = {
  title: "Landscape Photo Gallery",
  description:
    "Browse completed landscapes, pools, patios, outdoor kitchens, front yards, estate gardens and construction photos from Advanced Landscape Management Incorporated.",
  alternates: { canonical: "/gallery/" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        kicker="Gallery"
        title={
          <>
            Built to be <span className="italic">lived in.</span>
          </>
        }
        intro="Finished landscapes, work in progress and the details that make a property feel established. Filter by the kind of work you are considering."
        size="tall"
      />
      <Section tone="ink">
        <GalleryGrid />
      </Section>
      <CtaBand
        kicker="Your property next"
        title={
          <>
            Let&apos;s make something <span className="italic">worth photographing.</span>
          </>
        }
      />
    </>
  );
}
