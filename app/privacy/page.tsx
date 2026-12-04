import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description:
    "How Advanced Landscape Management Incorporated handles information submitted through this website, including consultation requests and analytics.",
  alternates: { canonical: "/privacy/" },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        kicker="Privacy"
        title={
          <>
            Your information, <span className="italic">handled plainly.</span>
          </>
        }
        intro="What we collect through this website, why we collect it, and how to reach us with questions."
      />

      <Section tone="ink">
        <div className="prose-brand max-w-3xl">
          <p className="text-[0.8rem] tracking-[0.2em] text-sage uppercase">
            Effective November 30, 2026
          </p>

          <h2 className="font-display mt-8 text-3xl text-cream">Information you send us</h2>
          <p>
            If you submit the consultation form, we collect the information you enter: your name,
            email address, phone number, property address, property type, investment range, ideal
            start, referral source, interests, and any message you write. We use it to respond to
            your inquiry, discuss your project, and schedule a call or site visit.
          </p>
          <p>
            The form is delivered through a service provider that forwards the request to our
            office and project-management tools. Those providers process the information only to
            deliver and manage the request. We do not sell your information.
          </p>

          <h2 className="font-display mt-8 text-3xl text-cream">Analytics</h2>
          <p>
            If analytics is enabled on this site, it is configured to measure page and campaign
            performance without sending names, email addresses, phone numbers, property addresses,
            or form contents. We do not send personal information to analytics tools.
          </p>

          <h2 className="font-display mt-8 text-3xl text-cream">Cookies and hosting</h2>
          <p>
            The site is hosted on a content delivery network. The host may process standard
            technical information such as IP address, browser type, and requested pages to serve
            the site and protect it from abuse. Analytics, if enabled, may use cookies or similar
            identifiers. You can block cookies in your browser settings.
          </p>

          <h2 className="font-display mt-8 text-3xl text-cream">How long we keep it</h2>
          <p>
            We keep inquiry information for as long as needed to respond, evaluate, and manage a
            project, and for our ordinary business records afterward. If you ask us to delete it,
            we will do so unless we need to keep it for a legal or contractual reason.
          </p>

          <h2 className="font-display mt-8 text-3xl text-cream">Your choices</h2>
          <p>
            You can ask us to access, correct, or delete the information you sent through this
            site. California residents may have additional rights under state privacy law. To make
            a request, contact us using the details below.
          </p>

          <h2 className="font-display mt-8 text-3xl text-cream">Contact</h2>
          <p>
            {site.name}
            <br />
            {site.address.line1}
            <br />
            {site.address.line2}
            <br />
            {site.address.city}, {site.address.state} {site.address.zip}
            <br />
            <a href={site.phoneHref} className="link-underline text-cream">
              {site.phone}
            </a>
            <br />
            <a href={site.emailHref} className="link-underline text-cream">
              {site.email}
            </a>
          </p>

          <p className="text-[0.85rem] text-sage">
            This notice describes this website. It does not change any separate agreement you may
            have with us for design or construction services.
          </p>
        </div>
      </Section>
    </>
  );
}
