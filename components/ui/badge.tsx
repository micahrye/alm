import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center justify-center gap-1 border px-3 py-1.5 text-[0.65rem] font-medium tracking-[0.18em] uppercase whitespace-nowrap",
  {
    variants: {
      variant: {
        default: "border-gold bg-gold text-ink",
        outline: "border-line-2 text-body",
        cream: "border-line-cream bg-cream text-ink",
        dark: "border-ink bg-ink text-cream",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Badge({
  className,
  variant,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
