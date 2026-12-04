"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone } from "lucide-react";
import { nav, site } from "@/content/site";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-colors duration-300",
        scrolled || pathname !== "/"
          ? "border-line bg-ink/95 backdrop-blur-md"
          : "border-transparent bg-gradient-to-b from-ink/80 to-transparent",
      )}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-[1360px] items-center justify-between gap-6 px-5 sm:px-8 lg:h-20 lg:px-10">
        <Link href="/" className="group flex shrink-0 flex-col gap-0.5" aria-label={`${site.shortName} home`}>
          <span className="font-display text-[1.15rem] leading-none tracking-[0.04em] text-cream transition-colors group-hover:text-gold sm:text-[1.35rem]">
            Advanced Landscape Management
          </span>
          <span className="text-[0.6rem] tracking-[0.38em] text-[#d8cdb8]">
            INCORPORATED · EST. 2001
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 xl:flex">
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "link-underline text-[0.7rem] tracking-[0.2em] uppercase transition-colors",
                  active ? "text-gold" : "text-cream/85 hover:text-cream",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={site.phoneHref}
            className="hidden items-center gap-2 text-[0.75rem] tracking-[0.16em] text-cream/85 transition-colors hover:text-gold sm:flex"
            data-track="phone_click"
          >
            <Phone className="size-3.5" />
            {site.phone}
          </a>
          <Link href="/contact/" className="btn btn-gold hidden min-h-11 px-5 text-[0.68rem] sm:inline-flex">
            Begin a project
          </Link>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                className="flex size-11 shrink-0 items-center justify-center border border-line-2 text-cream xl:hidden"
                aria-label="Open menu"
              >
                <Menu className="size-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-sm">
              <SheetHeader className="pt-10">
                <SheetTitle className="font-display text-2xl text-cream">
                  Advanced Landscape Management
                </SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile" className="flex flex-col px-6">
                {nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="border-b border-line py-4 font-display text-3xl text-cream transition-colors hover:text-gold"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  href="/gallery/"
                  className="border-b border-line py-4 font-display text-3xl text-cream transition-colors hover:text-gold"
                >
                  Gallery
                </Link>
                <Link
                  href="/reviews/"
                  className="border-b border-line py-4 font-display text-3xl text-cream transition-colors hover:text-gold"
                >
                  Reviews
                </Link>
                <Link
                  href="/faq/"
                  className="border-b border-line py-4 font-display text-3xl text-cream transition-colors hover:text-gold"
                >
                  FAQ
                </Link>
              </nav>
              <div className="mt-auto flex flex-col gap-3 px-6 pb-8">
                <a href={site.phoneHref} className="btn btn-outline w-full" data-track="phone_click">
                  Call {site.phone}
                </a>
                <Link href="/contact/" className="btn btn-gold w-full">
                  Begin a project
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
