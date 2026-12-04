"use client";

import { Toaster as Sonner, type ToasterProps } from "sonner";

function Toaster({ ...props }: ToasterProps) {
  return (
    <Sonner
      theme="dark"
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast border border-line-2 bg-forest text-cream shadow-lg rounded-none",
          description: "text-body",
          actionButton: "bg-gold text-ink",
          cancelButton: "bg-forest-2 text-cream",
        },
      }}
      {...props}
    />
  );
}

export { Toaster };
