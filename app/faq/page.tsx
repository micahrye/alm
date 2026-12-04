import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/jsonld";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers about project cost, design fees, warranties, materials, service areas, licensing and 2D/3D landscape design from Advanced Landscape Management Incorporated.",
  alternates: { canonical: "/faq/" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        kicker="FAQ"
        title={
          <>
            Before you <span className="italic">begin.</span>
          </>
        }
        intro="The questions we hear most often, answered plainly. If yours is not here, call or send a note."
        size="tall"
      />

      <Section tone="ink">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div className="flex flex-col gap-5">
            <p className="kicker text-gold">Questions</p>
            <h2 className="font-display text-[clamp(2.2rem,4.2vw,3.8rem)] leading-none">
              Straight <span className="italic">answers.</span>
            </h2>
            <p className="max-w-sm text-[1rem] leading-relaxed text-body">
              Prefer to talk it through? Call{" "}
              <a href={site.phoneHref} className="link-underline text-cream" data-track="phone_click">
                {site.phone}
              </a>{" "}
              or{" "}
              <a href={site.emailHref} className="link-underline text-cream">
                email us
              </a>
              .
            </p>
            <Link href="/contact/" className="btn btn-outline w-fit">
              Request a consultation
            </Link>
          </div>
          <Accordion type="single" collapsible className="border-t border-line">
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`faq-${i}`}>
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Section>

      <CtaBand />
      <JsonLd data={faqSchema} />
    </>
  );
}
