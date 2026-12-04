import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { InquiryForm } from "@/components/inquiry-form";
import { JsonLd } from "@/components/jsonld";
import { processSteps, serviceAreas, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact & Consultation Requests",
  description:
    "Request a landscape design consultation with Advanced Landscape Management Incorporated in Valley Center. Call 760-751-1435 or send the form. Serving North San Diego County.",
  alternates: { canonical: "/contact/" },
};

const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Advanced Landscape Management Incorporated",
  url: `${site.url}/contact/`,
  mainEntity: { "@id": `${site.url}/#business` },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        kicker="Contact"
        title={
          <>
            Let&apos;s build something <span className="italic">remarkable.</span>
          </>
        }
        intro="A limited number of full-property projects each year. Tell us about your property and goals — we reply within one business day."
        size="tall"
      />

      <Section tone="ink">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <span className="kicker text-gold">Start here</span>
              <h2 className="font-display text-[clamp(2.2rem,4.2vw,3.8rem)] leading-none">
                A short call, <span className="italic">then a walk.</span>
              </h2>
              <p className="max-w-md text-[1.02rem] leading-relaxed text-body">
                No sales pitch. We talk through the property, style, timing and budget, and tell you
                honestly whether we are the right fit.
              </p>
            </div>

            <div className="flex flex-col gap-5 border-t border-line pt-6">
              <a href={site.phoneHref} className="group flex items-start gap-4" data-track="phone_click">
                <Phone className="mt-1 size-5 shrink-0 text-gold" />
                <span className="flex flex-col gap-1">
                  <span className="text-[0.65rem] tracking-[0.24em] text-sage uppercase">Call</span>
                  <span className="font-display text-3xl text-cream transition-colors group-hover:text-gold">
                    {site.phone}
                  </span>
                </span>
              </a>
              <a href={site.emailHref} className="group flex items-start gap-4">
                <Mail className="mt-1 size-5 shrink-0 text-gold" />
                <span className="flex flex-col gap-1">
                  <span className="text-[0.65rem] tracking-[0.24em] text-sage uppercase">Email</span>
                  <span className="text-lg text-cream transition-colors group-hover:text-gold">
                    {site.email}
                  </span>
                </span>
              </a>
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex items-start gap-4"
              >
                <MapPin className="mt-1 size-5 shrink-0 text-gold" />
                <span className="flex flex-col gap-1">
                  <span className="text-[0.65rem] tracking-[0.24em] text-sage uppercase">
                    Design Center
                  </span>
                  <span className="text-lg leading-relaxed text-cream transition-colors group-hover:text-gold">
                    {site.address.line1}
                    <br />
                    {site.address.line2}
                    <br />
                    {site.address.city}, {site.address.state} {site.address.zip}
                  </span>
                  <span className="text-[0.8rem] text-sage">{site.designCenterNote}</span>
                </span>
              </a>
            </div>

            <div className="flex flex-col gap-3 border-t border-line pt-6">
              <span className="text-[0.65rem] tracking-[0.24em] text-gold uppercase">
                What happens next
              </span>
              {processSteps.slice(0, 3).map((step) => (
                <div key={step.num} className="flex gap-4">
                  <span className="font-display text-xl text-gold">{step.num}</span>
                  <div>
                    <p className="text-[0.95rem] text-cream">{step.title}</p>
                    <p className="text-[0.85rem] leading-relaxed text-sage">{step.body}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-2 border-t border-line pt-6">
              <span className="text-[0.65rem] tracking-[0.24em] text-sage uppercase">
                Service area
              </span>
              <p className="text-[0.9rem] leading-relaxed text-body">
                {serviceAreas.join(" · ")}
              </p>
            </div>
          </div>

          <div>
            <InquiryForm />
            <p className="mt-4 text-[0.8rem] leading-relaxed text-sage">
              Prefer to send photos or plans? Email{" "}
              <a href={site.emailHref} className="link-underline text-cream">
                {site.email}
              </a>
              . We do not accept file uploads through this form.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="forest">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-3">
            <p className="kicker mb-0 text-gold">Visit by appointment</p>
            <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] leading-none">
              See the materials <span className="italic">in person.</span>
            </h2>
            <p className="max-w-xl text-[1rem] leading-relaxed text-body">
              The Design Center at {site.address.line2} opens early 2027. Until then, we can bring
              samples to your property or meet at the site.
            </p>
          </div>
          <Link href="/design-center/" className="btn btn-gold shrink-0">
            About the Design Center
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </Section>

      <JsonLd data={contactSchema} />
    </>
  );
}
