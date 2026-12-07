import Link from "next/link";
import { ArrowUpRight, Info } from "lucide-react";

export function DemoBanner() {
  return (
    <div className="border-b border-amber-200/70 bg-amber-50/80">
      <div className="mx-auto flex max-w-[1180px] flex-wrap items-center gap-x-2 gap-y-1 px-4 py-2.5 text-xs text-amber-900 sm:px-6 lg:px-8">
        <Info className="h-3.5 w-3.5 shrink-0" />
        <span className="font-semibold">You are exploring the demo workspace.</span>
        <span className="text-amber-800/80">
          Sample data is shown and changes are disabled until Supabase is connected.
        </span>
        <Link
          href="/settings"
          className="ml-auto inline-flex items-center gap-1 font-semibold text-amber-900 underline-offset-2 hover:underline"
        >
          Setup guide
          <ArrowUpRight className="h-3 w-3" />
        </Link>
      </div>
    </div>
  );
}
