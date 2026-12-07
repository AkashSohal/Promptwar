"use client";

import { Toaster as Sonner } from "sonner";

export function Toaster() {
  return (
    <Sonner
      position="top-center"
      toastOptions={{
        classNames: {
          toast:
            "group rounded-xl border border-border bg-white text-foreground shadow-card font-sans text-sm",
          description: "text-muted-foreground",
          actionButton: "brand-gradient text-white",
          cancelButton: "bg-secondary text-secondary-foreground",
        },
      }}
    />
  );
}
