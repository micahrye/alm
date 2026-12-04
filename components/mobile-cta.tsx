import Link from "next/link";
import { Phone } from "lucide-react";
import { site } from "@/content/site";

export function MobileCta() {
  return (
    <div
      role="navigation"
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 border-t border-line-2 bg-ink/95 backdrop-blur md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <a
        href={site.phoneHref}
        data-track="phone_click"
        className="flex min-h-14 items-center justify-center gap-2 text-[0.7rem] tracking-[0.18em] text-cream"
      >
        <Phone className="size-4" />
        Call {site.phone}
      </a>
      <Link
        href="/contact/"
        className="flex min-h-14 items-center justify-center bg-gold text-[0.7rem] font-semibold tracking-[0.18em] text-ink"
      >
        Book a call
      </Link>
    </div>
  );
}
