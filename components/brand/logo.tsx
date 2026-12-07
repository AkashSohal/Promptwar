import Link from "next/link";

import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-[10px] brand-gradient shadow-[0_6px_14px_-5px_rgba(37,99,235,0.65)]",
        className,
      )}
      aria-hidden="true"
    >
      <svg viewBox="0 0 32 32" fill="none" className="h-5 w-5 text-white">
        <path
          d="M7 24V11.8c0-1.6 2-2.4 3.1-1.2l3.5 3.9c.7.8 1.9.8 2.6 0l3.5-3.9c1.1-1.2 3.1-.4 3.1 1.2V24"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="24.5" cy="8" r="2.2" fill="currentColor" />
      </svg>
      <span className="absolute -right-2 -top-2 h-5 w-5 rounded-full bg-white/20 blur-sm" />
    </span>
  );
}

export function Logo({
  className,
  href = "/",
  variant = "default",
}: {
  className?: string;
  href?: string;
  variant?: "default" | "compact";
}) {
  return (
    <Link href={href} className={cn("group flex items-center gap-2.5", className)}>
      <LogoMark className="transition-transform duration-300 group-hover:scale-105" />
      {variant === "default" && (
        <span className="flex items-baseline gap-1.5">
          <span className="font-display text-[17px] font-extrabold tracking-tight text-foreground">
            MarketMate
          </span>
          <span className="rounded-md bg-primary-soft px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
            AI
          </span>
        </span>
      )}
    </Link>
  );
}
