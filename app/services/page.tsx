import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { MediaImage } from "@/components/media-image";
import { Section, SectionHeading, Kicker } from "@/components/section";
import { CtaBand } from "@/components/cta-band";
import { processSteps, services } from "@/content/site";

export const metadata: Metadata = {
  title: "Landscape Design, Build & Maintenance Services",
  description:
    "Landscape architecture, hardscape construction, lighting, irrigation, water management and estate maintenance in North San Diego County. Designed, built and maintained by one in-house team.",
  alternates: { canonical: "/services/" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="Services"
        title={
          <>
            One team, <span className="italic">start to finish.</span>
          </>
        }
        intro="Design, construction, lighting, irrigation, water management and ongoing care — handled in house, by the same people who know your property."
        size="tall"
      />

      <Section tone="ink">
        <div className="flex flex-col gap-12">
          {services.map((s, i) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}/`}
              className="group grid items-center gap-8 border-t border-line pt-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16"
            >
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <div className="relative aspect-[16/10] overflow-hidden bg-forest-2">
                  <MediaImage
                    id={s.image}
                    alt={s.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-5">
                <span className="font-display text-3xl text-gold">{s.num}</span>
                <h2 className="font-display text-[clamp(2rem,3.4vw,3.2rem)] leading-none text-cream transition-colors group-hover:text-gold">
                  {s.title}
                </h2>
                <p className="max-w-xl text-[1.02rem] leading-relaxed text-body">{s.short}</p>
                <span className="flex items-center gap-2 text-[0.68rem] tracking-[0.2em] uppercase text-gold">
                  Explore the service
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <Section tone="cream">
        <div className="flex flex-col gap-10">
          <SectionHeading
            tone="light"
            kicker="How it fits together"
            title={
              <>
                A project, <span className="italic">not a package.</span>
              </>
            }
            intro="Most properties need more than one service. We scope the work as a whole, then build it in a sequence that protects what is already in the ground."
          />
          <div className="grid gap-6 border-t border-line-cream pt-8 sm:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step) => (
              <div key={step.num} className="flex flex-col gap-3">
                <span className="font-display text-3xl text-gold-deep">{step.num}</span>
                <span className="text-[0.65rem] tracking-[0.24em] text-gold-ink uppercase">
                  {step.time}
                </span>
                <span className="font-display text-2xl leading-tight text-ink">{step.title}</span>
                <p className="text-[0.95rem] leading-relaxed text-body-dark">{step.body}</p>
              </div>
            ))}
          </div>
          <Link href="/process/" className="btn btn-outline-dark w-fit">
            See the full process
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
