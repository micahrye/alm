import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { site } from "@/content/site";
import { Container } from "@/components/section";

export function CtaBand({
  kicker = "Begin a project",
  title = (
    <>
      Let&apos;s build something <span className="italic">remarkable.</span>
    </>
  ),
  body = "A limited number of full-property projects each year. Tell us about your property and goals — we reply within one business day.",
}: {
  kicker?: string;
  title?: React.ReactNode;
  body?: string;
}) {
  return (
    <section className="bg-cream py-20 text-ink sm:py-24">
      <Container className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
        <div className="flex max-w-2xl flex-col gap-5">
          <p className="kicker text-gold-ink">{kicker}</p>
          <h2 className="font-display balance text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.98]">
            {title}
          </h2>
          <p className="max-w-xl text-[1.05rem] leading-relaxed text-body-dark">{body}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/contact/" className="btn btn-dark">
            Request a consultation
            <ArrowRight className="size-4" />
          </Link>
          <a href={site.phoneHref} className="btn btn-outline-dark" data-track="phone_click">
            <Phone className="size-4" />
            {site.phone}
          </a>
        </div>
      </Container>
    </section>
  );
}
