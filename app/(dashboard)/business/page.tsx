import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Lightbulb, Sparkles, Store } from "lucide-react";

import { BusinessProfileForm } from "@/components/forms/business-profile-form";
import { PageHeader } from "@/components/dashboard/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getAppContext } from "@/lib/queries";

export const metadata: Metadata = { title: "Business Profile" };

const tips = [
  "Describe what makes you different, not just what you sell.",
  "Be specific about your audience — \"local families\" beats \"everyone\".",
  "Add your top 3 products with clear prices.",
  "Select only the platforms you actually post on.",
];

export default async function BusinessProfilePage() {
  const ctx = await getAppContext();
  const hasBusiness = Boolean(ctx.business);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Business profile"
        title={hasBusiness ? ctx.business!.name : "Set up your business profile"}
        description="This is the foundation for everything MarketMate creates. The more detail you add, the more tailored your marketing becomes."
        actions={
          <Badge variant={hasBusiness ? "success" : "warning"} className="h-7">
            {hasBusiness ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" />
                Profile active
              </>
            ) : (
              "Profile incomplete"
            )}
          </Badge>
        }
      />

      <div className="grid gap-6 xl:grid-cols-[1fr_300px]">
        <div className="min-w-0">
          <BusinessProfileForm
            business={ctx.business}
            products={ctx.products}
            readOnly={ctx.demo}
          />
        </div>

        <aside className="space-y-4">
          <div className="rounded-2xl border border-primary/15 bg-gradient-to-br from-primary-soft via-white to-indigo-50/60 p-5 shadow-soft">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl brand-gradient text-white">
              <Sparkles className="h-4 w-4" />
            </span>
            <h3 className="mt-3 font-display text-sm font-bold text-foreground">
              A strong profile does the heavy lifting
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              MarketMate reads these details every time it writes content, plans campaigns and
              scores recommendations.
            </p>
            <ul className="mt-4 space-y-2.5">
              {tips.map((tip) => (
                <li key={tip} className="flex items-start gap-2 text-[11.5px] leading-relaxed text-foreground/90">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary/70" />
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border/70 bg-white p-5 shadow-soft">
            <div className="flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-amber-500" />
              <h3 className="font-display text-sm font-bold text-foreground">Next step</h3>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              Once your profile is saved, generate your first piece of content or plan a campaign.
            </p>
            <div className="mt-4 space-y-2">
              <Button asChild variant="outline" size="sm" className="w-full justify-between">
                <Link href="/studio">
                  Open content studio
                  <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="outline" size="sm" className="w-full justify-between">
                <Link href="/campaigns">
                  Plan a campaign
                  <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>

          <div className="rounded-2xl border border-border/70 bg-white p-5 shadow-soft">
            <div className="flex items-center gap-2">
              <Store className="h-4 w-4 text-primary" />
              <h3 className="font-display text-sm font-bold text-foreground">Product library</h3>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              {ctx.products.length > 0
                ? `${ctx.products.length} product${ctx.products.length === 1 ? "" : "s"} saved and ready to feature in campaigns.`
                : "Add your products so the AI can feature them in posts and offers."}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
