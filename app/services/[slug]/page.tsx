import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { MediaImage } from "@/components/media-image";
import { ProjectCard } from "@/components/project-card";
import { Container, Kicker, Section, SectionHeading } from "@/components/section";
import { CtaBand } from "@/components/cta-band";
import { projectByKey, services, site } from "@/content/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  const title = `${service.title} in North San Diego County`;
  return {
    title,
    description: service.short,
    alternates: { canonical: `/services/${service.slug}/` },
    openGraph: {
      title,
      description: service.short,
      url: `${site.url}/services/${service.slug}/`,
      images: [{ url: `/media/${service.image}`, alt: service.imageAlt }],
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const related = (service.related ?? [])
    .map((key) => projectByKey(key))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <PageHero
        kicker={`Service ${service.num}`}
        title={service.title}
        intro={service.intro}
        crumbs={[{ href: "/services/", label: "Services" }]}
        image={
          <MediaImage
            id={service.image}
            alt={service.imageAlt}
            fill
            priority
            sizes="100vw"
          />
        }
      >
        <div className="flex flex-wrap gap-3 pt-2">
          <Link href="/contact/" className="btn btn-gold">
            Request a consultation
          </Link>
          <a href={site.phoneHref} className="btn btn-outline" data-track="phone_click">
            Call {site.phone}
          </a>
        </div>
      </PageHero>

      <Section tone="ink">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.8fr] lg:gap-16">
          <div className="prose-brand flex flex-col gap-6">
            <Kicker>Overview</Kicker>
            {service.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="flex flex-col gap-5 border-t border-line pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            <h2 className="font-display text-3xl leading-none">What&apos;s included</h2>
            <ul className="flex flex-col gap-3">
              {service.includes.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[0.95rem] leading-relaxed text-body">
                  <Check className="mt-1 size-4 shrink-0 text-gold" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="pt-2 text-[0.85rem] leading-relaxed text-sage">
              Scope is quoted per property. Tell us what you have in mind and we will walk it with
              you.
            </p>
          </div>
        </div>
      </Section>

      {related.length > 0 && (
        <Section tone="forest">
          <div className="flex flex-col gap-10">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading
                kicker="See it built"
                title={
                  <>
                    Projects with <span className="italic">this work.</span>
                  </>
                }
              />
              <Link href="/projects/" className="btn btn-outline shrink-0">
                All projects
                <ArrowRight className="size-4" />
              </Link>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProjectCard key={p.key} project={p} />
              ))}
            </div>
          </div>
        </Section>
      )}

      <CtaBand
        kicker="Next step"
        title={
          <>
            Let&apos;s scope <span className="italic">your property.</span>
          </>
        }
        body="A short discovery call, then a walk of the site. We reply within one business day."
      />
    </>
  );
}
