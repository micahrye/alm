import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { ProjectCard } from "@/components/project-card";
import { Container, Section, SectionHeading } from "@/components/section";
import { CtaBand } from "@/components/cta-band";
import { projects } from "@/content/site";

export const metadata: Metadata = {
  title: "Landscape Design-Build Projects in North San Diego County",
  description:
    "Completed landscape design-build projects in Escondido, Valley Center and across North San Diego County. Pools, outdoor kitchens, retaining walls, lighting and full-property transformations.",
  alternates: { canonical: "/projects/" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        kicker="Projects"
        title={
          <>
            Work that lives <span className="italic">outside.</span>
          </>
        }
        intro="Full-property design-builds, backyard remodels and front-yard transformations across North San Diego County. Every project shown was designed and built by our own team."
        crumbs={[]}
        size="tall"
      />

      <Section tone="ink">
        <div className="flex flex-col gap-12">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              kicker="Selected work"
              title={
                <>
                  Seven properties, <span className="italic">seven stories.</span>
                </>
              }
              intro="Browse the finished work, or open a project to see the site, the 3D design and the build."
            />
            <Link href="/gallery/" className="btn btn-outline shrink-0">
              Photo gallery
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
              <ProjectCard key={p.key} project={p} priority={i < 3} />
            ))}
          </div>
        </div>
      </Section>

      <CtaBand
        kicker="Your property next"
        title={
          <>
            Tell us what you <span className="italic">want to build.</span>
          </>
        }
        body="Most of our projects begin with a short discovery call and a walk of the property. We reply within one business day."
      />
    </>
  );
}
