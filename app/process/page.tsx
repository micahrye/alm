import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { MediaImage } from "@/components/media-image";
import { MediaVideo } from "@/components/media-video";
import { Kicker, Section, SectionHeading } from "@/components/section";
import { CtaBand } from "@/components/cta-band";
import { homeImages, processSteps, promise } from "@/content/site";

export const metadata: Metadata = {
  title: "Our Landscape Design-Build Process",
  description:
    "How an Advanced Landscape Management project begins: a discovery call, a property walk, 3D design and selections, an all-inclusive proposal, then construction and a final walkthrough.",
  alternates: { canonical: "/process/" },
};

export default function ProcessPage() {
  return (
    <>
      <PageHero
        kicker="Process"
        title={
          <>
            Two conversations <span className="italic">before any design.</span>
          </>
        }
        intro="No sales pitch. You will know if we are the right fit before you spend a dollar on design."
        size="tall"
      />

      <Section tone="cream">
        <div className="grid gap-8 lg:grid-cols-2">
          <article className="flex flex-col gap-5 border border-line-cream bg-white p-7 sm:p-10">
            <div className="flex flex-wrap justify-between gap-3 text-[0.65rem] tracking-[0.24em] text-gold-ink uppercase">
              <span>Step 01</span>
              <span>Free · 15–20 minutes · by phone</span>
            </div>
            <h2 className="font-display text-4xl leading-none text-ink">The Discovery Call</h2>
            <p className="text-[1.02rem] leading-relaxed text-body-dark">
              Your property, style, timing and budget. We reply within one business day.
            </p>
            <ul className="flex flex-col gap-2.5 text-[0.95rem] leading-relaxed text-body-dark">
              <li className="flex gap-3">
                <Check className="mt-1 size-4 shrink-0 text-gold-deep" />
                Talk through your goals and must-haves
              </li>
              <li className="flex gap-3">
                <Check className="mt-1 size-4 shrink-0 text-gold-deep" />
                An honest conversation about budget. Most projects start around $50K
              </li>
              <li className="flex gap-3">
                <Check className="mt-1 size-4 shrink-0 text-gold-deep" />
                If we are not the right fit, we will point you to someone who is
              </li>
            </ul>
            <Link href="/contact/" className="btn btn-dark mt-2 w-fit">
              Book your discovery call
            </Link>
          </article>

          <article className="flex flex-col overflow-hidden bg-ink text-cream">
            <div className="relative aspect-[16/10]">
              <MediaImage
                id={homeImages.walkthrough}
                alt={homeImages.walkthroughAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="flex flex-col gap-5 p-7 sm:p-10">
              <div className="flex flex-wrap justify-between gap-3 text-[0.65rem] tracking-[0.24em] text-gold uppercase">
                <span>Step 02</span>
                <span>On site · about an hour</span>
              </div>
              <h2 className="font-display text-4xl leading-none">The Property Walkthrough</h2>
              <p className="text-[1.02rem] leading-relaxed text-body">
                Grades, drainage, sun, views and how each space should feel. You leave with ideas
                and a clear path to design.
              </p>
            </div>
          </article>
        </div>
      </Section>

      <Section tone="ink">
        <div className="flex flex-col gap-12">
          <SectionHeading
            kicker="From inquiry to handoff"
            title={
              <>
                A clear path, <span className="italic">no surprises.</span>
              </>
            }
            intro="Every project follows the same sequence. The scope changes, the order does not."
          />
          <div className="grid gap-x-10 gap-y-10 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step) => (
              <div key={step.num} className="flex flex-col gap-3">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-display text-4xl text-gold">{step.num}</span>
                  <span className="text-right text-[0.6rem] tracking-[0.2em] text-sage uppercase">
                    {step.time}
                  </span>
                </div>
                <h3 className="font-display text-2xl leading-tight">{step.title}</h3>
                <p className="text-[0.95rem] leading-relaxed text-body">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="forest">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-6">
            <Kicker>3D design</Kicker>
            <h2 className="font-display balance text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.98]">
              See it before <span className="italic">we build it.</span>
            </h2>
            <p className="max-w-xl text-[1.05rem] leading-relaxed text-body">
              We provide 2D plans and 3D designs, so you can walk through the new yard day and
              night before construction begins. Materials are chosen in person, and every selection
              goes straight into the plan and the proposal.
            </p>
            <ul className="flex flex-col gap-3 text-[0.98rem] leading-relaxed text-body">
              <li className="flex gap-3">
                <Check className="mt-1 size-4 shrink-0 text-gold" />
                Layout, grades and drainage resolved on paper
              </li>
              <li className="flex gap-3">
                <Check className="mt-1 size-4 shrink-0 text-gold" />
                Planting, lighting and irrigation shown together
              </li>
              <li className="flex gap-3">
                <Check className="mt-1 size-4 shrink-0 text-gold" />
                Design fee credited toward construction when you build with us
              </li>
            </ul>
            <Link href="/services/landscape-design/" className="btn btn-gold w-fit">
              Landscape design
              <ArrowRight className="size-4" />
            </Link>
          </div>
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
        </div>
      </Section>

      <Section tone="cream2">
        <div className="flex flex-col gap-10">
          <SectionHeading
            tone="light"
            kicker="Our promise"
            title={
              <>
                What stays <span className="italic">the same.</span>
              </>
            }
          />
          <div className="grid gap-6 border-t border-line-cream pt-8 sm:grid-cols-3">
            {promise.map((item) => (
              <div key={item.title} className="flex flex-col gap-2">
                <h3 className="font-display text-2xl leading-tight text-ink">{item.title}</h3>
                <p className="text-[0.95rem] leading-relaxed text-body-dark">{item.body}</p>
              </div>
            ))}
          </div>
          <p className="max-w-3xl text-[0.9rem] leading-relaxed text-body-dark">
            Every installation includes a written warranty: one year on plants and trees, two years
            on irrigation systems, and three years on hardscape workmanship. Manufacturer warranties
            on pavers, wall block, fixtures and other products are passed on to you.
          </p>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
