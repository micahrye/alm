import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { Container } from "@/components/section";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { cn } from "@/lib/utils";

export function PageHero({
  kicker,
  title,
  intro,
  image,
  imageAlt,
  crumbs = [],
  children,
  size = "default",
}: {
  kicker: string;
  title: ReactNode;
  intro?: ReactNode;
  image?: ReactNode;
  imageAlt?: string;
  crumbs?: { href: string; label: string }[];
  children?: ReactNode;
  size?: "default" | "tall";
}) {
  return (
    <section className="relative overflow-hidden bg-forest">
      {image && (
        <>
          <div className="absolute inset-0">{image}</div>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/30"
          />
        </>
      )}
      <Container className="relative">
        <div
          className={cn(
            "flex max-w-4xl flex-col gap-6 py-16 sm:py-20",
            size === "tall" && "py-24 sm:py-32",
          )}
        >
          {crumbs.length > 0 && (
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link href="/">Home</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                {crumbs.map((c) => (
                  <Fragment key={c.href}>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <BreadcrumbLink asChild>
                        <Link href={c.href}>{c.label}</Link>
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                  </Fragment>
                ))}
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{kicker}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          )}
          <p className="kicker text-gold">{kicker}</p>
          <h1 className="font-display balance text-[clamp(2.6rem,6vw,5.5rem)] leading-[0.95]">
            {title}
          </h1>
          {intro && (
            <p className="max-w-2xl text-[1.05rem] leading-relaxed text-body sm:text-lg">
              {intro}
            </p>
          )}
          {children}
        </div>
      </Container>
      {imageAlt && <span className="sr-only">{imageAlt}</span>}
    </section>
  );
}
