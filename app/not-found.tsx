import Link from "next/link";
import { Container } from "@/components/section";
import { site } from "@/content/site";

export default function NotFound() {
  return (
    <section className="flex min-h-[70svh] items-center bg-forest py-24">
      <Container>
        <div className="flex max-w-2xl flex-col gap-6">
          <p className="kicker text-gold">404 · Not found</p>
          <h1 className="font-display text-[clamp(2.8rem,7vw,6rem)] leading-[0.92]">
            This path has <span className="italic">grown over.</span>
          </h1>
          <p className="text-[1.05rem] leading-relaxed text-body">
            The page you were looking for is not here. Try the work, the services, or give us a
            call.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/" className="btn btn-gold">
              Back to home
            </Link>
            <Link href="/projects/" className="btn btn-outline">
              View projects
            </Link>
            <a href={site.phoneHref} className="btn btn-outline" data-track="phone_click">
              Call {site.phone}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
