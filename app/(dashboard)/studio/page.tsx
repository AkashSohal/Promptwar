import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Sparkles, Store } from "lucide-react";

import { EmptyState } from "@/components/dashboard/empty-state";
import { PageHeader } from "@/components/dashboard/page-header";
import { CopyButton } from "@/components/dashboard/copy-button";
import { StudioForm } from "@/components/forms/studio-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getAppContext, getContentHistory } from "@/lib/queries";
import { CONTENT_FORMATS } from "@/lib/constants";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "AI Content Studio" };

export default async function StudioPage({
  searchParams,
}: {
  searchParams: Promise<{ format?: string; topic?: string; platform?: string }>;
}) {
  const [ctx, params] = await Promise.all([getAppContext(), searchParams]);
  const history = await getContentHistory(ctx, 8);

  const formatParam = CONTENT_FORMATS.includes(params.format ?? "") ? params.format : undefined;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="AI content studio"
        title="Create content that sounds like you"
        description="Choose a format, set the tone and tell us what you want to say. Your brand details are applied automatically."
        actions={
          <Badge variant="default" className="h-7">
            <Sparkles className="h-3.5 w-3.5" />
            AI writer
          </Badge>
        }
      />

      {!ctx.business ? (
        <Card>
          <CardContent className="py-6">
            <EmptyState
              icon={Store}
              title="Add your business profile first"
              description="The AI needs your brand details to write in the right voice. It only takes a minute."
              action={
                <Button asChild>
                  <Link href="/business">
                    Set up profile
                    <ArrowRight />
                  </Link>
                </Button>
              }
            />
          </CardContent>
        </Card>
      ) : (
        <StudioForm
          defaultFormat={formatParam}
          defaultTopic={params.topic ?? ctx.products[0]?.name}
          defaultDescription={ctx.products[0]?.description ?? ""}
          defaultPlatform={params.platform}
          defaultAudience={ctx.business.target_audience}
          platforms={ctx.business.platforms ?? []}
        />
      )}

      <Card>
        <CardHeader className="flex-row items-start justify-between gap-4">
          <div>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-primary" />
              Content library
            </CardTitle>
            <CardDescription>Everything you have generated, ready to reuse.</CardDescription>
          </div>
          <Badge variant="secondary">{history.length} saved</Badge>
        </CardHeader>
        <CardContent>
          {history.length === 0 ? (
            <EmptyState
              icon={Sparkles}
              title="No content saved yet"
              description="Generate your first caption, post or email and it will appear here automatically."
            />
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {history.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col rounded-xl border border-border/70 bg-white p-4 transition-colors hover:border-primary/20"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-semibold text-foreground">
                        {item.topic}
                      </p>
                      <p className="mt-0.5 text-[10px] text-muted-foreground">
                        {item.platform} · {item.format} · {formatDate(item.created_at)}
                      </p>
                    </div>
                    <CopyButton value={item.body} size="icon-sm" variant="ghost" />
                  </div>
                  <p className="mt-2.5 line-clamp-3 whitespace-pre-wrap text-[11.5px] leading-relaxed text-muted-foreground">
                    {item.body}
                  </p>
                  <div className="mt-3 flex items-center gap-1.5">
                    <Badge variant="slate">{item.tone}</Badge>
                    <Badge variant="outline">{item.goal}</Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
