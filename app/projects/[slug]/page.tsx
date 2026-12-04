import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { MediaImage } from "@/components/media-image";
import { MediaVideo } from "@/components/media-video";
import { Container, Kicker, Section } from "@/components/section";
import { CtaBand } from "@/components/cta-band";
import { projectImage } from "@/components/project-card";
import { getMedia } from "@/lib/media";
import { projects, site } from "@/content/site";
import type { ProjectMedia } from "@/content/types";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.path.replace(/^\/projects\//, "").replace(/\/$/, "") }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find(
    (p) => p.path === `/projects/${slug}/`,
  );
  if (!project) return {};
  return {
    title: { absolute: project.title },
    description: project.description,
    alternates: { canonical: project.path },
    openGraph: {
      title: project.title,
      description: project.description,
      url: `${site.url}${project.path}`,
      images: [
        {
          url: `/media/${projectImage(project)}`,
          alt: project.hero.alt,
        },
      ],
    },
  };
}

function StageMedia({ media }: { media: ProjectMedia }) {
  const entry = getMedia(media.id);
  const aspect = entry?.aspect ?? 4 / 3;
  return (
    <figure className="group relative overflow-hidden bg-forest-2">
      <div className="relative" style={{ aspectRatio: String(aspect) }}>
        {media.type === "video" ? (
          <MediaVideo
            id={media.id}
            posterId={media.posterId ?? undefined}
            ariaLabel={media.alt}
            autoPlay={false}
            controls
            preload="none"
          />
        ) : (
          <MediaImage
            id={media.id}
            alt={media.alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="transition-transform duration-700 group-hover:scale-[1.03]"
          />
        )}
      </div>
      {media.caption && (
        <figcaption className="absolute top-0 left-0 bg-ink/90 px-3 py-2 text-[0.6rem] tracking-[0.28em] uppercase text-cream">
          {media.caption}
        </figcaption>
      )}
    </figure>
  );
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.path === `/projects/${slug}/`);
  if (!project) notFound();

  const meta = Object.entries(project.meta);

  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[78svh] flex-col overflow-hidden bg-ink">
        {project.hero.type === "video" ? (
          <MediaVideo
            id={project.hero.id}
            posterId={project.hero.posterId ?? undefined}
            ariaLabel={project.hero.alt}
            className="absolute inset-0"
          />
        ) : (
          <MediaImage
            id={project.hero.id}
            alt={project.hero.alt}
            fill
            priority
            sizes="100vw"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-ink/75 via-ink/20 to-ink/95"
        />
        <Container className="relative flex flex-1 flex-col justify-end pt-28 pb-12">
          <div className="flex max-w-4xl flex-col gap-5">
            <p className="kicker text-gold">{project.kicker}</p>
            <h1 className="font-display balance text-[clamp(2.8rem,6.5vw,6rem)] leading-[0.92] text-cream">
              {project.h1}
            </h1>
            <p className="font-display text-[clamp(1.5rem,2.6vw,2.2rem)] leading-tight text-cream/90">
              {project.headline}
            </p>
          </div>
        </Container>
      </section>

      {/* META */}
      <div className="border-b border-line bg-forest">
        <Container>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-7 py-8 sm:grid-cols-3 lg:grid-cols-5">
            {meta.map(([label, value]) => (
              <div key={label} className="flex flex-col gap-2">
                <dt className="text-[0.62rem] tracking-[0.3em] text-sage uppercase">{label}</dt>
                <dd className="font-display text-xl leading-tight text-cream">{value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </div>

      {/* STORY */}
      <Section tone="ink">
        <div className="grid gap-10 lg:grid-cols-[220px_1fr] lg:gap-16">
          <Kicker className="mb-0">The story</Kicker>
          <div className="flex flex-col gap-8">
            <p className="font-display max-w-4xl text-[clamp(1.8rem,3.2vw,2.9rem)] leading-[1.2]">
              {project.story}
            </p>
            {project.scope.length > 0 && (
              <ul className="grid max-w-4xl gap-x-8 gap-y-3 border-t border-line pt-7 sm:grid-cols-2">
                {project.scope.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[0.95rem] leading-relaxed text-body">
                    <span className="mt-2 size-1.5 shrink-0 bg-gold" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </Section>

      {/* STAGES */}
      {project.stages.map((stage, index) => (
        <section
          key={`${stage.num}-${stage.title}`}
          className={index % 2 === 0 ? "bg-forest py-20 sm:py-24" : "bg-ink py-20 sm:py-24"}
        >
          <Container>
            <div className="flex flex-col gap-8">
              <div className="flex flex-wrap items-end justify-between gap-6">
                <div className="flex items-start gap-5 sm:gap-8">
                  <span className="font-display text-[clamp(3.5rem,7vw,6rem)] leading-[0.8] text-gold">
                    {stage.num}
                  </span>
                  <div className="flex flex-col gap-2">
                    <p className="kicker mb-0 text-gold">{stage.kicker}</p>
                    <h2 className="font-display max-w-2xl text-[clamp(1.9rem,3.6vw,3.2rem)] leading-none">
                      {stage.title}
                    </h2>
                  </div>
                </div>
                {stage.body && (
                  <p className="max-w-md text-[0.98rem] leading-relaxed text-body">{stage.body}</p>
                )}
              </div>
              {stage.media.length === 1 ? (
                <div className="grid gap-4">
                  <StageMedia media={stage.media[0]} />
                </div>
              ) : (
                <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
                  {stage.media.map((m) => (
                    <div key={m.id} className="mb-4 break-inside-avoid">
                      <StageMedia media={m} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Container>
        </section>
      ))}

      {/* TESTIMONIAL */}
      {project.testimonial && (
        <Section tone="cream2">
          <figure className="mx-auto flex max-w-4xl flex-col gap-8 text-center">
            <span className="text-[0.85rem] tracking-[0.3em] text-gold-deep">★★★★★</span>
            <blockquote className="font-display text-[clamp(1.9rem,3.6vw,3.2rem)] leading-[1.2] italic text-ink">
              “{project.testimonial.quote}”
            </blockquote>
            <figcaption className="flex flex-col gap-2">
              <span className="text-[0.8rem] font-semibold tracking-[0.18em] text-ink">
                {project.testimonial.who}
              </span>
              <span className="text-[0.68rem] tracking-[0.24em] text-gold-ink uppercase">
                {project.testimonial.meta}
              </span>
            </figcaption>
          </figure>
        </Section>
      )}

      {/* NEXT */}
      <div className="border-y border-line bg-forest">
        <Container className="flex flex-wrap items-center justify-between gap-6 py-8">
          <Link
            href="/projects/"
            className="flex items-center gap-2 text-[0.7rem] tracking-[0.2em] uppercase text-body transition-colors hover:text-gold"
          >
            <ArrowLeft className="size-4" />
            All projects
          </Link>
          {project.next && (
            <Link
              href={project.next.path}
              className="group flex items-center gap-3 font-display text-2xl text-cream transition-colors hover:text-gold"
            >
              {project.next.label.replace(" →", "")}
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
            </Link>
          )}
        </Container>
      </div>

      <CtaBand
        kicker="Start your project"
        title={
          <>
            Want something <span className="italic">like this?</span>
          </>
        }
        body="Tell us about your property and the way you want to live outside. We reply within one business day."
      />
    </>
  );
}
