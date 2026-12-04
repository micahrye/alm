import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { MediaImage } from "@/components/media-image";
import { MediaVideo } from "@/components/media-video";
import { BeforeAfter } from "@/components/before-after";
import { ProjectCard } from "@/components/project-card";
import { Container, Kicker, Section, SectionHeading } from "@/components/section";
import { CtaBand } from "@/components/cta-band";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  faqs,
  homeImages,
  projects,
  reviews,
  services,
  site,
} from "@/content/site";

export const metadata: Metadata = {
  title:
    "Landscape Design & Installation in North San Diego County | Advanced Landscape Management Inc.",
  description: site.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section
        id="top"
        className="relative flex min-h-[calc(100svh-4.5rem)] scroll-mt-24 flex-col overflow-hidden bg-ink lg:min-h-[calc(100svh-5rem)]"
      >
        <MediaImage
          id={homeImages.hero}
          alt={homeImages.heroAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[15%_55%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/25 to-ink/90"
        />
        <Container className="relative flex flex-1 flex-col justify-end pt-24 pb-14 sm:pb-20">
          <div className="flex max-w-5xl flex-col gap-7">
            <p className="kicker text-gold rise">
              Luxury landscape design-build · North San Diego County
            </p>
            <h1 className="font-display balance rise rise-2 text-[clamp(3.2rem,9vw,8.25rem)] leading-[0.9] text-cream">
              Outdoor living,
              <br />
              <span className="italic">made beautiful.</span>
            </h1>
            <div className="rise rise-3 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <p className="max-w-lg text-lg leading-relaxed text-[#e3ddd1]">
                Designed, built and cared for by one in-house team since 2001.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href="/contact/" className="btn btn-gold">
                  Schedule a consultation
                  <ArrowRight className="size-4" />
                </Link>
                <Link href="/projects/" className="btn btn-outline">
                  View the work
                </Link>
              </div>
            </div>
          </div>
        </Container>
        <div className="relative border-t border-cream/15 bg-ink/40 backdrop-blur-sm">
          <Container className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-4 text-[0.68rem] tracking-[0.22em] uppercase text-cream/80">
            <span>Design · Build · Maintain</span>
            <span className="hidden sm:inline">Our own in-house crews</span>
            <span className="hidden md:inline">3D design before construction</span>
            <a
              href={site.googleReviewsUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 transition-colors hover:text-gold"
            >
              <Star className="size-3.5 fill-gold text-gold" />
              {site.rating.value} on Google
            </a>
          </Container>
        </div>
      </section>

      {/* TRANSFORMATION */}
      <Section id="transform" tone="forest">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="flex flex-col gap-6">
            <Kicker>The transformation</Kicker>
            <h2 className="font-display balance text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.98]">
              Same home. <span className="italic">New arrival.</span>
            </h2>
            <p className="max-w-lg text-[1.05rem] leading-relaxed text-body">
              A bare builder front yard, rebuilt with a raised lawn, curved block retaining wall,
              split-rail fence, stone edging and drought-tolerant planting.
            </p>
            <p className="max-w-lg text-[1.05rem] leading-relaxed text-body">
              Every project starts the same way: we walk the property, study the grades and light,
              then design the yard in 3D before we build it.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/process/" className="btn btn-outline">
                How we work
              </Link>
              <Link href="/gallery/" className="btn btn-outline">
                See the gallery
              </Link>
            </div>
          </div>
          <BeforeAfter
            before={homeImages.before}
            after={homeImages.after}
            beforeAlt={homeImages.beforeAlt}
            afterAlt={homeImages.afterAlt}
          />
        </div>
      </Section>

      {/* FEATURED PROJECTS */}
      <span id="portfolio" className="sr-only" aria-hidden="true" />
      <Section id="projects" tone="ink">
        <div className="flex flex-col gap-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              kicker="Selected work"
              title={
                <>
                  Completed <span className="italic">projects.</span>
                </>
              }
            />
            <Link href="/projects/" className="btn btn-outline shrink-0">
              All projects
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((p, i) => (
              <ProjectCard key={p.key} project={p} priority={i === 0} />
            ))}
          </div>
        </div>
      </Section>

      {/* SERVICES */}
      <Section id="services" tone="cream">
        <div className="flex flex-col gap-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              tone="light"
              kicker="What we do"
              title={
                <>
                  One team, <span className="italic">start to finish.</span>
                </>
              }
              intro="Design, construction, lighting, irrigation and ongoing care — handled in house, by the same people who know your property."
            />
            <Link href="/services/" className="btn btn-outline-dark shrink-0">
              All services
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="grid border-t border-line-cream sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}/`}
                className="group flex flex-col gap-4 border-b border-line-cream px-0 py-7 transition-colors sm:px-6 sm:first:pl-0 lg:px-8"
              >
                <span className="font-display text-3xl text-gold-deep">{s.num}</span>
                <span className="font-display text-2xl leading-tight text-ink transition-colors group-hover:text-gold-deep">
                  {s.title}
                </span>
                <span className="text-[0.95rem] leading-relaxed text-body-dark">{s.short}</span>
                <span className="mt-auto flex items-center gap-2 text-[0.68rem] tracking-[0.2em] uppercase text-gold-deep">
                  Explore
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </Section>

      {/* 3D DESIGN */}
      <Section tone="forest">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-video overflow-hidden bg-ink">
            <MediaVideo
              id={homeImages.designVideo}
              posterId={homeImages.designPoster}
              ariaLabel={homeImages.designAlt}
            />
            <span className="absolute top-0 left-0 bg-ink px-3 py-2 text-[0.62rem] tracking-[0.3em] uppercase text-cream">
              The design · concept
            </span>
          </div>
          <div className="flex flex-col gap-6">
            <Kicker>See it before we build it</Kicker>
            <h2 className="font-display balance text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.98]">
              Designed in 3D. <span className="italic">Built for real.</span>
            </h2>
            <p className="max-w-xl text-[1.05rem] leading-relaxed text-body">
              Walk through your new yard before a shovel hits the ground. You see the layout,
              materials, planting and lighting — day and night — and sign off before construction
              begins.
            </p>
            <p className="max-w-xl text-[1.05rem] leading-relaxed text-body">
              The same design carries through to the build, so what you approve is what gets
              installed.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/process/" className="btn btn-gold">
                Our design process
              </Link>
              <Link href="/projects/spala-escondido/" className="btn btn-outline">
                See a project
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* REVIEWS */}
      <span id="crew" className="sr-only" aria-hidden="true" />
      <Section id="reviews" tone="cream2" className="border-t border-line-cream">
        <div className="flex flex-col gap-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              tone="light"
              kicker="Client stories"
              title={
                <>
                  In their <span className="italic">words.</span>
                </>
              }
            />
            <div className="flex flex-wrap gap-2 text-[0.65rem] tracking-[0.2em] uppercase">
              <a
                href={site.googleReviewsUrl}
                target="_blank"
                rel="noreferrer"
                className="border border-gold-deep px-4 py-3 text-ink transition-colors hover:bg-ink hover:text-cream"
              >
                ★ {site.rating.value} on Google · Read reviews →
              </a>
              <span className="border border-line-cream px-4 py-3 text-body-dark">A+ BBB</span>
              <span className="border border-line-cream px-4 py-3 text-body-dark">CLCA member</span>
              <span className="border border-line-cream px-4 py-3 text-body-dark">
                Licensed · bonded · insured
              </span>
            </div>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {reviews.map((r) => (
              <figure
                key={r.who}
                className="flex flex-col justify-between gap-8 border border-line-cream bg-white p-7 shadow-[0_18px_40px_-24px_rgba(18,22,15,0.35)] sm:p-9"
              >
                <div className="flex flex-col gap-5">
                  <span className="text-[0.8rem] tracking-[0.3em] text-gold-deep">★★★★★</span>
                  <blockquote className="font-display text-[1.45rem] leading-snug italic text-ink">
                    “{r.quote}”
                  </blockquote>
                </div>
                <figcaption className="flex flex-col gap-2 border-t border-line-cream pt-5">
                  <span className="text-[0.78rem] font-semibold tracking-[0.16em] text-ink">
                    {r.who}
                  </span>
                  <span className="text-[0.65rem] tracking-[0.2em] text-gold-ink">{r.meta}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <Link href="/reviews/" className="btn btn-outline-dark w-fit">
            Read all reviews
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </Section>

      {/* DESIGN CENTER */}
      <section id="design-center" className="scroll-mt-24 bg-forest">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[420px] lg:min-h-[640px]">
            <MediaImage
              id={homeImages.designCenterHero}
              alt={homeImages.designCenterHeroAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="flex flex-col justify-center gap-6 px-5 py-16 sm:px-8 lg:px-16 lg:py-24">
            <Kicker>What sets us apart · Opening early 2027</Kicker>
            <h2 className="font-display text-[clamp(2.4rem,4.6vw,4.5rem)] leading-none">
              The Design Center
            </h2>
            <p className="max-w-xl text-[1.05rem] leading-relaxed text-body">
              We bought this building so you can see and touch every material in one place. No
              battling showrooms or parking, and anything we don&apos;t have, our suppliers bring to
              you. About 6,000 sq ft of outdoor displays and a 500 sq ft showroom.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/design-center/" className="btn btn-gold">
                Book a private visit
              </Link>
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                Get directions
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <Section id="faq" tone="ink">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="flex flex-col gap-6">
            <Kicker>Questions</Kicker>
            <h2 className="font-display text-[clamp(2.4rem,4.6vw,4.25rem)] leading-none">
              Before you <span className="italic">begin.</span>
            </h2>
            <p className="max-w-sm text-[1.05rem] leading-relaxed text-body">
              The questions we hear most often, answered plainly. More on the FAQ page.
            </p>
            <Link href="/faq/" className="btn btn-outline w-fit">
              All questions
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <Accordion type="single" collapsible className="border-t border-line">
            {faqs.slice(0, 5).map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i}`}>
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Section>

      <span id="inquire" className="sr-only" aria-hidden="true" />
      <span id="start" className="sr-only" aria-hidden="true" />
      <span id="visit" className="sr-only" aria-hidden="true" />
      <CtaBand />
    </>
  );
}
