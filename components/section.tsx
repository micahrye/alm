import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Container({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10", className)}>
      {children}
    </div>
  );
}

const tones = {
  ink: "bg-ink text-cream",
  forest: "bg-forest text-cream",
  cream: "bg-cream text-ink",
  cream2: "bg-cream-2 text-ink",
};

export function Section({
  id,
  tone = "ink",
  className,
  children,
}: {
  id?: string;
  tone?: keyof typeof tones;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cn("scroll-mt-24 py-20 sm:py-24 lg:py-28", tones[tone], className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function Kicker({
  children,
  tone = "gold",
  className,
}: {
  children: ReactNode;
  tone?: "gold" | "gold-ink" | "sage";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "kicker mb-4",
        tone === "gold" && "text-gold",
        tone === "gold-ink" && "text-gold-ink",
        tone === "sage" && "text-sage",
        className,
      )}
    >
      {children}
    </p>
  );
}

export function SectionHeading({
  kicker,
  title,
  intro,
  tone = "dark",
  align = "left",
  className,
}: {
  kicker?: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "dark" | "light";
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {kicker && <Kicker tone={tone === "dark" ? "gold" : "gold-ink"}>{kicker}</Kicker>}
      <h2 className="font-display balance max-w-4xl text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.98]">
        {title}
      </h2>
      {intro && (
        <p
          className={cn(
            "max-w-2xl text-[1.05rem] leading-relaxed",
            tone === "dark" ? "text-body" : "text-body-dark",
          )}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
