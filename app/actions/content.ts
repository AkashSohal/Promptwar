"use server";

import { revalidatePath } from "next/cache";

import type { ContentState } from "@/lib/action-types";
import { generateMarketingContent } from "@/lib/ai";
import { getAppContext } from "@/lib/queries";
import { createClient } from "@/lib/supabase/server";

export async function generateContentAction(
  _prev: ContentState,
  formData: FormData,
): Promise<ContentState> {
  const ctx = await getAppContext();
  if (!ctx.business) {
    return { error: "Complete your business profile first so the AI can match your brand voice." };
  }

  const platform = String(formData.get("platform") ?? "Instagram");
  const format = String(formData.get("format") ?? "Instagram caption");
  const tone = String(formData.get("tone") ?? "Friendly & Warm");
  const goal = String(formData.get("goal") ?? "Build brand awareness");
  const topic = String(formData.get("topic") ?? "").trim();

  if (topic.length < 3) {
    return { error: "Add a topic or idea (at least 3 characters) so we know what to write about." };
  }

  const body = generateMarketingContent({
    business: ctx.business,
    platform,
    format,
    tone,
    goal,
    topic,
  });

  if (ctx.demo) {
    return {
      body,
      saved: false,
      platform,
      format,
      topic,
      warning: "Demo mode: this content was generated but not saved. Connect Supabase to build your library.",
    };
  }

  const supabase = await createClient();
  if (!supabase || !ctx.user) {
    return { error: "Your session has expired. Please sign in again." };
  }

  const { error } = await supabase.from("generated_content").insert({
    business_id: ctx.business.id,
    user_id: ctx.user.id,
    platform,
    format,
    tone,
    goal,
    topic,
    body,
  });

  if (error) {
    return {
      body,
      saved: false,
      platform,
      format,
      topic,
      warning: "Content generated, but we could not save it to your library. Please try again.",
    };
  }

  revalidatePath("/studio");
  revalidatePath("/dashboard");
  revalidatePath("/analytics");

  return { body, saved: true, platform, format, topic };
}
