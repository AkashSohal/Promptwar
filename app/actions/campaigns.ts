"use server";

import { revalidatePath } from "next/cache";

import type { ActionState, MutationResult } from "@/lib/action-types";
import { CAMPAIGN_STATUSES } from "@/lib/constants";
import { getAppContext } from "@/lib/queries";
import { createClient } from "@/lib/supabase/server";

const DEMO_ERROR = "Demo mode is read-only. Connect Supabase to create and manage campaigns.";

function revalidateCampaignPaths() {
  revalidatePath("/campaigns");
  revalidatePath("/dashboard");
  revalidatePath("/analytics");
  revalidatePath("/offers");
  revalidatePath("/recommendations");
}

export async function createCampaignAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const ctx = await getAppContext();
  if (ctx.demo) return { error: DEMO_ERROR };
  if (!ctx.user) return { error: "Your session has expired. Please sign in again." };
  if (!ctx.business) return { error: "Complete your business profile before creating a campaign." };

  const name = String(formData.get("name") ?? "").trim();
  const product = String(formData.get("product") ?? "").trim();
  const audience = String(formData.get("audience") ?? "").trim();
  const objective = String(formData.get("objective") ?? "Brand awareness");
  const channel = String(formData.get("channel") ?? "Instagram");
  const status = String(formData.get("status") ?? "draft").toLowerCase();
  const description = String(formData.get("description") ?? "").trim();
  const startDate = String(formData.get("startDate") ?? "").trim();
  const endDate = String(formData.get("endDate") ?? "").trim();
  const budgetValue = String(formData.get("budget") ?? "").trim();

  if (name.length < 3) return { error: "Give your campaign a clear name." };
  if (!product || product.length > 100 || !audience || audience.length > 200) {
    return { error: "Add a product (up to 100 characters) and target audience (up to 200 characters)." };
  }
  if (!CAMPAIGN_STATUSES.includes(status as (typeof CAMPAIGN_STATUSES)[number])) {
    return { error: "Choose a valid campaign status." };
  }
  if (startDate && endDate && endDate < startDate) {
    return { error: "The end date must be after the start date." };
  }

  const budget = budgetValue ? Number(budgetValue) : 0;
  if (Number.isNaN(budget) || budget < 0) return { error: "Enter a valid budget amount." };

  const supabase = await createClient();
  if (!supabase) return { error: DEMO_ERROR };

  const { error } = await supabase.from("campaigns").insert({
    business_id: ctx.business.id,
    user_id: ctx.user.id,
    name,
    objective,
    channel,
    status,
    budget,
    start_date: startDate || null,
    end_date: endDate || null,
    description: `Product: ${product}\nTarget audience: ${audience}${description ? `\n\n${description}` : ""}`,
  });

  if (error) return { error: error.message };

  revalidateCampaignPaths();
  return { success: `"${name}" has been added to your campaign planner.` };
}

export async function updateCampaignStatusAction(
  campaignId: string,
  status: string,
): Promise<MutationResult> {
  const ctx = await getAppContext();
  if (ctx.demo) return { error: DEMO_ERROR };
  if (!ctx.user) return { error: "Your session has expired." };
  if (!CAMPAIGN_STATUSES.includes(status as (typeof CAMPAIGN_STATUSES)[number])) {
    return { error: "Invalid campaign status." };
  }

  const supabase = await createClient();
  if (!supabase) return { error: DEMO_ERROR };

  const { error } = await supabase
    .from("campaigns")
    .update({ status })
    .eq("id", campaignId)
    .eq("user_id", ctx.user.id);

  if (error) return { error: error.message };

  revalidateCampaignPaths();
  return { success: "Campaign status updated." };
}

export async function deleteCampaignAction(campaignId: string): Promise<MutationResult> {
  const ctx = await getAppContext();
  if (ctx.demo) return { error: DEMO_ERROR };
  if (!ctx.user) return { error: "Your session has expired." };

  const supabase = await createClient();
  if (!supabase) return { error: DEMO_ERROR };

  const { error } = await supabase
    .from("campaigns")
    .delete()
    .eq("id", campaignId)
    .eq("user_id", ctx.user.id);

  if (error) return { error: error.message };

  revalidateCampaignPaths();
  return { success: "Campaign deleted." };
}
