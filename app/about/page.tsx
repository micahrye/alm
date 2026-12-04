import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { MediaImage } from "@/components/media-image";
import { Kicker, Section, SectionHeading } from "@/components/section";
import { CtaBand } from "@/components/cta-band";
import { crew, promise, serviceAreas, site } from "@/content/site";

export const metadata: Metadata = {
  title: "About Advanced Landscape Management Incorporated",
  description:
    "A Valley Center landscape design-build-maintain company serving North San Diego County since 2001. Owner Mike Hebdon, in-house crews, 3D design and a Design Center for material selections.",
  alternates: { canonical: "/about/" },
};

const mike = crew[0];
const team = crew.slice(1);

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About"
        title={
          <>
            The people who <span className="italic">build it.</span>
          </>
        }
        intro="Our own crews, no subcontractors. Mike or a supervisor is on site every day."
        size="tall"
      />

      <Section tone="ink">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="flex flex-col gap-6">
            <Kicker>Since 2001</Kicker>
            <h2 className="font-display balance text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.98]">
              Built close to home, <span className="italic">in North County.</span>
            </h2>
            <div className="prose-brand flex flex-col gap-5">
              <p>
                Advanced Landscape Management Incorporated is a landscape design-build-maintain
                company based in Valley Center. We have worked in North San Diego County since 2001,
                with the same in-house crews handling design, construction, lighting, irrigation and
                ongoing care.
              </p>
              <p>
                The company grew from high-end maintenance in Rancho Santa Fe into full-property
                design-build close to home. Today the work ranges from front-yard transformations
                and backyard remodels to pools, outdoor kitchens, retaining walls and estate
                gardens.
              </p>
              <p>
                We build cool yards for cool people. That has been the line for years, and it still
                describes how we work: direct, practical and focused on the property.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/projects/" className="btn btn-outline">
                See the work
              </Link>
              <Link href="/contact/" className="btn btn-gold">
                Begin a project
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden bg-forest-2">
            <MediaImage
              id={mike.image}
              alt="Mike Hebdon, owner of Advanced Landscape Management Incorporated, with members of his crew at a finished backyard"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink to-transparent p-6 pt-20">
              <span className="text-[0.6rem] tracking-[0.3em] text-gold uppercase">Owner</span>
              <p className="font-display text-3xl">Mike Hebdon</p>
            </div>
          </div>
        </div>
      </Section>

      <Section id="crew" tone="forest">
        <div className="flex flex-col gap-10">
          <SectionHeading
            kicker="Meet the crew"
            title={
              <>
                The same faces, <span className="italic">every day.</span>
              </>
            }
            intro="Our own crews, no subcontractors. Mike or a supervisor is on site every day."
          />
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
            {team.map((person) => (
              <figure key={person.name} className="flex flex-col gap-3">
                <div className="relative aspect-[3/4] overflow-hidden bg-forest-2">
                  <MediaImage
                    id={person.image}
                    alt={`${person.name}, ${person.role}, Advanced Landscape Management Incorporated`}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                    className="transition-transform duration-700 hover:scale-[1.04]"
                  />
                </div>
                <figcaption className="flex flex-col gap-0.5">
                  <span className="font-display text-2xl leading-tight">{person.name}</span>
                  <span className="text-[0.78rem] leading-snug text-sage">{person.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="cream">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="flex flex-col gap-5">
            <Kicker tone="gold-ink">Our promise</Kicker>
            <h2 className="font-display text-[clamp(2.4rem,4.6vw,4.25rem)] leading-none">
              What you can <span className="italic">count on.</span>
            </h2>
            <p className="max-w-md text-[1.02rem] leading-relaxed text-body-dark">
              We are licensed, bonded and insured, hold an A+ rating with the Better Business
              Bureau, and are members of the San Diego Chapter of the California Landscape
              Contractors Association.
            </p>
            <ul className="flex flex-col gap-3 pt-2 text-[0.95rem] leading-relaxed text-body-dark">
              <li className="flex gap-3">
                <Check className="mt-1 size-4 shrink-0 text-gold-deep" />
                {site.license}
              </li>
              <li className="flex gap-3">
                <Check className="mt-1 size-4 shrink-0 text-gold-deep" />
                Licensed, bonded and insured
              </li>
              <li className="flex gap-3">
                <Check className="mt-1 size-4 shrink-0 text-gold-deep" />
                A+ BBB · CLCA member
              </li>
            </ul>
          </div>
          <div className="flex flex-col gap-8">
            {promise.map((item) => (
              <div key={item.title} className="border-t border-line-cream pt-5">
                <h3 className="font-display text-2xl text-ink">{item.title}</h3>
                <p className="mt-2 text-[0.98rem] leading-relaxed text-body-dark">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="ink">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div className="flex flex-col gap-5">
            <Kicker>Service area</Kicker>
            <h2 className="font-display text-[clamp(2.2rem,4.2vw,3.8rem)] leading-none">
              North San Diego <span className="italic">County.</span>
            </h2>
            <p className="max-w-sm text-[1rem] leading-relaxed text-body">
              Based in Valley Center, working throughout North County. Not sure if your property is
              in range? Ask us.
            </p>
            <Link href="/contact/" className="btn btn-outline w-fit">
              Ask about your area
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 self-start border-t border-line pt-8 sm:grid-cols-3">
            {serviceAreas.map((area) => (
              <li key={area} className="flex items-center gap-3 text-[0.95rem] text-body">
                <span className="size-1.5 bg-gold" aria-hidden="true" />
                {area}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
