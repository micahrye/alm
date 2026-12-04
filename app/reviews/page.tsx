import type { Metadata } from "next";
import { Star } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Section, SectionHeading } from "@/components/section";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/jsonld";
import { reviews, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Client Reviews",
  description:
    "Read client reviews of Advanced Landscape Management Incorporated in Escondido and Valley Center, and see the company's Google rating, BBB rating and CLCA membership.",
  alternates: { canonical: "/reviews/" },
};

const reviewSchema = reviews.map((r) => ({
  "@context": "https://schema.org",
  "@type": "Review",
  itemReviewed: { "@type": "HomeAndConstructionBusiness", name: site.name, "@id": `${site.url}/#business` },
  author: { "@type": "Person", name: r.who },
  reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
  reviewBody: r.quote,
}));

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        kicker="Reviews"
        title={
          <>
            In their <span className="italic">words.</span>
          </>
        }
        intro="A few notes from clients whose properties we designed, built and care for."
        size="tall"
      >
        <div className="flex flex-wrap gap-2 pt-2 text-[0.65rem] tracking-[0.2em] uppercase">
          <a
            href={site.googleReviewsUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 border border-gold px-4 py-3 text-cream transition-colors hover:bg-gold hover:text-ink"
          >
            <Star className="size-3.5 fill-gold" />
            {site.rating.value} on Google · Read reviews →
          </a>
          <span className="border border-line-2 px-4 py-3 text-body">A+ BBB</span>
          <span className="border border-line-2 px-4 py-3 text-body">CLCA member</span>
          <span className="border border-line-2 px-4 py-3 text-body">Licensed · bonded · insured</span>
        </div>
      </PageHero>

      <Section tone="cream2">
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
      </Section>

      <Section tone="ink">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.8fr] lg:gap-16">
          <div className="flex flex-col gap-6">
            <SectionHeading
              kicker="Why clients stay"
              title={
                <>
                  Built once, <span className="italic">cared for for years.</span>
                </>
              }
              intro="Most of our work comes from referrals and from clients we already maintain. The relationship does not end at the final walkthrough."
            />
            <p className="max-w-2xl text-[1rem] leading-relaxed text-body">
              We are licensed, bonded and insured, hold an A+ rating with the Better Business
              Bureau, and are members of the San Diego Chapter of the California Landscape
              Contractors Association. Our Google rating is {site.rating.value} stars from{" "}
              {site.rating.count} reviews ({site.rating.asOf}).
            </p>
          </div>
          <div className="flex flex-col gap-4 border-t border-line pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            <a
              href={site.googleReviewsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline w-full"
            >
              Read on Google
            </a>
            <a
              href={site.googleWriteReviewUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-gold w-full"
            >
              Leave a Google review
            </a>
            <a href={site.bbb} target="_blank" rel="noreferrer" className="btn btn-outline w-full">
              BBB profile
            </a>
          </div>
        </div>
      </Section>

      <CtaBand
        kicker="Start a project"
        title={
          <>
            See what we can <span className="italic">do for yours.</span>
          </>
        }
      />
      <JsonLd data={reviewSchema} />
    </>
  );
}
