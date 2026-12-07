"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CopyButton({
  value,
  className,
  label = "Copy",
  variant = "outline",
  size = "sm",
}: {
  value: string;
  className?: string;
  label?: string;
  variant?: "outline" | "ghost" | "subtle" | "default";
  size?: "sm" | "default" | "icon-sm" | "icon";
}) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      toast.success("Copied to clipboard");
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Could not copy. Please select and copy manually.");
    }
  };

  return (
    <Button
      type="button"
      onClick={handleCopy}
      variant={variant}
      size={size}
      className={cn(className)}
      aria-label={copied ? "Copied" : label}
    >
      {copied ? <Check /> : <Copy />}
      {size !== "icon" && size !== "icon-sm" && (copied ? "Copied" : label)}
    </Button>
  );
}
