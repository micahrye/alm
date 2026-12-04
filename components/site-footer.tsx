import Link from "next/link";
import { footerNav, site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-ink pb-24 pt-16 md:pb-10">
      <div className="mx-auto flex max-w-[1360px] flex-col gap-14 px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 md:grid-cols-[1.4fr_repeat(3,minmax(0,0.6fr))]">
          <div className="flex max-w-md flex-col gap-4">
            <Link href="/" className="font-display text-2xl leading-tight text-cream">
              {site.name}
            </Link>
            <p className="text-[0.95rem] leading-relaxed text-sage">
              Landscape design-build-maintain in North San Diego County since 2001.{" "}
              {site.tagline}
            </p>
            <address className="text-[0.95rem] not-italic leading-relaxed text-body">
              Design Center
              <br />
              {site.address.line2}
              <br />
              {site.address.city}, {site.address.state} {site.address.zip}
            </address>
            <a href={site.phoneHref} className="link-underline w-fit text-cream" data-track="phone_click">
              {site.phone}
            </a>
            <a href={site.emailHref} className="link-underline w-fit text-cream">
              {site.email}
            </a>
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="link-underline w-fit text-[0.8rem] tracking-[0.18em] uppercase text-gold"
            >
              Open in maps →
            </a>
          </div>

          {footerNav.map((group) => (
            <div key={group.title} className="flex flex-col gap-3">
              <span className="text-[0.68rem] tracking-[0.3em] uppercase text-gold">
                {group.title}
              </span>
              {group.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="link-underline w-fit text-[0.95rem] text-body transition-colors hover:text-cream"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-5 border-t border-line pt-7 text-[0.75rem] tracking-[0.04em] text-sage">
          <div className="flex flex-wrap justify-between gap-4">
            <span>
              © {new Date().getFullYear()} {site.name} · Valley Center, CA · {site.license} ·
              Licensed, bonded &amp; insured
            </span>
            <span className="flex flex-wrap gap-6">
              <a href={site.instagram} target="_blank" rel="noreferrer" className="hover:text-cream">
                Instagram
              </a>
              <a href={site.facebook} target="_blank" rel="noreferrer" className="hover:text-cream">
                Facebook
              </a>
              <a href={site.bbb} target="_blank" rel="noreferrer" className="hover:text-cream">
                BBB
              </a>
              <Link href="/privacy/" className="hover:text-cream">
                Privacy
              </Link>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
