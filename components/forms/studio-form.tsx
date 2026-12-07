"use client";

import * as React from "react";
import { Sparkles, Wand2 } from "lucide-react";

import { CopyButton } from "@/components/dashboard/copy-button";
import { FormAlert } from "@/components/auth/form-alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FormSelect } from "@/components/ui/form-select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  CONTENT_FORMATS,
  CONTENT_GOALS,
  CONTENT_TONES,
  PLATFORM_OPTIONS,
} from "@/lib/constants";

const quickIdeas = [
  "Weekend special",
  "New product launch",
  "Customer thank-you",
  "Holiday promotion",
  "Behind the scenes",
];

type ContentResult = {
  headline: string;
  caption: string;
  hashtags: string;
  callToAction: string;
};

export function StudioForm({
  defaultFormat,
  defaultTopic,
  defaultDescription,
  defaultPlatform,
  defaultAudience,
  platforms,
}: {
  defaultFormat?: string;
  defaultTopic?: string;
  defaultDescription?: string;
  defaultPlatform?: string;
  defaultAudience?: string;
  platforms: string[];
}) {
  const [topic, setTopic] = React.useState(defaultTopic ?? "");
  const [description, setDescription] = React.useState(defaultDescription ?? "");
  const [audience, setAudience] = React.useState(defaultAudience ?? "");
  const [state, setState] = React.useState<{
    error?: string;
    warning?: string;
    body?: string;
    result?: ContentResult;
    saved?: boolean;
    platform?: string;
    format?: string;
    topic?: string;
  } | null>(null);
  const [pending, setPending] = React.useState(false);

  const formatDefault = CONTENT_FORMATS.includes(defaultFormat ?? "")
    ? defaultFormat!
    : "Instagram caption";
  const platformOptions = platforms.length > 0 ? platforms : PLATFORM_OPTIONS;
  const platformDefault = platformOptions.includes(defaultPlatform ?? "")
    ? defaultPlatform!
    : platformOptions[0];

  async function generateContent(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setState(null);
    try {
      const formData = new FormData(event.currentTarget);
      const response = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "content",
          productName: topic,
          description,
          audience,
          platform: formData.get("platform"),
          format: formData.get("format"),
          tone: formData.get("tone"),
          goal: formData.get("goal"),
        }),
      });
      const payload = (await response.json()) as {
        error?: string;
        warning?: string;
        saved?: boolean;
        result?: ContentResult;
      };
      if (!response.ok || !payload.result) {
        setState({ error: payload.error ?? "Could not generate content. Please try again." });
        return;
      }
      const result = payload.result;
      const body = `Headline: ${result.headline}\n\n${result.caption}\n\n${result.hashtags}\n\nCall to action: ${result.callToAction}`;
      setState({
        body,
        result,
        saved: payload.saved,
        warning: payload.warning,
        platform: String(formData.get("platform") ?? ""),
        format: String(formData.get("format") ?? ""),
        topic,
      });
    } catch {
      setState({ error: "Could not reach the generator. Check your connection and try again." });
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <form onSubmit={generateContent} className="space-y-5">
        <div className="rounded-2xl border border-border/70 bg-white shadow-soft">
          <div className="border-b border-border/70 px-5 py-4 sm:px-6">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg brand-gradient text-white">
                <Wand2 className="h-4 w-4" />
              </span>
              <div>
                <h2 className="font-display text-base font-bold text-foreground">Content brief</h2>
                <p className="text-xs text-muted-foreground">
                  A few details and the AI does the writing.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-5 p-5 sm:p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>Format</Label>
                <FormSelect
                  name="format"
                  options={CONTENT_FORMATS}
                  defaultValue={formatDefault}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Platform</Label>
                <FormSelect
                  name="platform"
                  options={platformOptions}
                  defaultValue={platformDefault}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Tone of voice</Label>
                <FormSelect
                  name="tone"
                  options={CONTENT_TONES}
                  defaultValue={CONTENT_TONES[0]}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Primary goal</Label>
                <FormSelect name="goal" options={CONTENT_GOALS} defaultValue={CONTENT_GOALS[0]} />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="topic">Product name</Label>
              <Input
                id="topic"
                name="topic"
                value={topic}
                onChange={(event) => setTopic(event.target.value)}
                placeholder="Example: Cold Coffee"
                maxLength={100}
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="productDescription">Product description</Label>
              <Textarea
                id="productDescription"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="What makes it special? Include key features, ingredients, or benefits."
                maxLength={1000}
                rows={4}
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="targetAudience">Target audience</Label>
              <Input
                id="targetAudience"
                value={audience}
                onChange={(event) => setAudience(event.target.value)}
                placeholder="Example: local coffee lovers and remote workers"
                maxLength={200}
                required
              />
              <div className="flex flex-wrap gap-1.5 pt-1">
                {quickIdeas.map((idea) => (
                  <button
                    key={idea}
                    type="button"
                    onClick={() => setDescription(idea)}
                    className="rounded-full border border-border bg-white px-2.5 py-1 text-[11px] font-medium text-muted-foreground transition-colors hover:border-primary/30 hover:bg-primary-soft hover:text-primary"
                  >
                    {idea}
                  </button>
                ))}
              </div>
            </div>

            <FormAlert error={state?.error} />
            {state?.warning && (
              <div className="rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs leading-relaxed text-amber-900">
                {state.warning}
              </div>
            )}

            <Button type="submit" loading={pending} size="lg" className="w-full">
              <Sparkles />
              Generate content
            </Button>
            <p className="text-center text-[11px] text-muted-foreground">
              Generated copy is tailored to your brief and saved to your library when signed in.
            </p>
          </div>
        </div>
      </form>

      <div className="xl:sticky xl:top-24 xl:self-start">
        {state?.body ? (
          <div className="overflow-hidden rounded-2xl border border-primary/15 bg-white shadow-card">
            <div className="flex flex-wrap items-center gap-2 border-b border-border/70 bg-gradient-to-r from-primary-soft/80 via-white to-indigo-50/60 px-5 py-3.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg brand-gradient text-white">
                <Sparkles className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-[13px] font-bold text-foreground">AI-generated copy</p>
                <p className="text-[10px] text-muted-foreground">
                  {state.format} · {state.platform}
                </p>
              </div>
              <div className="ml-auto flex items-center gap-2">
                <Badge variant={state.saved ? "success" : "warning"}>
                  {state.saved ? "Saved to library" : "Not saved"}
                </Badge>
                <CopyButton value={state.body} label="Copy" />
              </div>
            </div>
            <div className="p-5 sm:p-6">
              {state.result ? (
                <div className="space-y-3">
                  {[
                    ["Headline", state.result.headline],
                    ["Caption", state.result.caption],
                    ["Hashtags", state.result.hashtags],
                    ["Call to action", state.result.callToAction],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{label}</p>
                      <p className="whitespace-pre-wrap rounded-xl border border-border/60 bg-slate-50/50 p-3 text-[13px] leading-relaxed text-foreground">
                        {value}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="whitespace-pre-wrap rounded-xl border border-border/60 bg-slate-50/50 p-4 text-[13.5px] leading-relaxed text-foreground sm:p-5">
                  {state.body}
                </div>
              )}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-foreground">
                <span>{state.body.trim().split(/\s+/).length} words</span>
                <span>Topic: {state.topic}</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border border-dashed border-primary/20 bg-gradient-to-br from-white via-primary-soft/30 to-indigo-50/40 p-8 text-center">
            <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl brand-gradient text-white shadow-glow">
              <Sparkles className="h-7 w-7" />
              <span className="absolute inset-0 rounded-2xl border-2 border-primary/20 animate-pulse-ring" />
            </span>
            <h3 className="mt-5 font-display text-lg font-bold text-foreground">
              Your next post starts here
            </h3>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Fill in the brief and MarketMate will write on-brand copy you can publish in seconds.
            </p>
            <div className="mt-6 grid w-full max-w-xs gap-2 text-left">
              {[
                "Matches your tone of voice",
                "Includes a clear call to action",
                "Ready for the platform you choose",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-lg border border-white bg-white/70 px-3 py-2 text-[11px] text-muted-foreground shadow-sm backdrop-blur"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
