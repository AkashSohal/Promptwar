"use server";

import { revalidatePath } from "next/cache";

import type { ActionState } from "@/lib/action-types";
import { getAppContext } from "@/lib/queries";
import { createClient } from "@/lib/supabase/server";

const DEMO_ERROR = "Demo mode is read-only. Connect Supabase to create and manage offers.";

export async function createOfferAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const ctx = await getAppContext();
  if (ctx.demo) return { error: DEMO_ERROR };
  if (!ctx.user) return { error: "Your session has expired. Please sign in again." };
  if (!ctx.business) return { error: "Complete your business profile before creating an offer." };

  const name = String(formData.get("name") ?? "").trim();
  const offerCode = String(formData.get("offerCode") ?? "").trim().toUpperCase();
  const discountValue = String(formData.get("discountPercent") ?? "").trim();
  const channel = String(formData.get("channel") ?? "Instagram");
  const description = String(formData.get("description") ?? "").trim();
  const startDate = String(formData.get("startDate") ?? "").trim();
  const endDate = String(formData.get("endDate") ?? "").trim();

  if (name.length < 3) return { error: "Give your offer a clear name." };
  if (!/^[A-Z0-9_-]{3,20}$/.test(offerCode)) {
    return { error: "Promo codes must be 3–20 characters using letters, numbers, - or _." };
  }

  const discountPercent = Number(discountValue);
  if (Number.isNaN(discountPercent) || discountPercent <= 0 || discountPercent >= 100) {
    return { error: "Discount must be a percentage between 1 and 99." };
  }
  if (startDate && endDate && endDate < startDate) {
    return { error: "The end date must be after the start date." };
  }

  const supabase = await createClient();
  if (!supabase) return { error: DEMO_ERROR };

  const { error } = await supabase.from("campaigns").insert({
    business_id: ctx.business.id,
    user_id: ctx.user.id,
    name,
    objective: "Seasonal promotion",
    channel,
    status: "scheduled",
    budget: 0,
    start_date: startDate || null,
    end_date: endDate || null,
    description: description || null,
    offer_code: offerCode,
    discount_percent: discountPercent,
  });

  if (error) {
    if (error.code === "23505") return { error: "That promo code already exists. Try another one." };
    return { error: error.message };
  }

  revalidatePath("/offers");
  revalidatePath("/campaigns");
  revalidatePath("/dashboard");

  return { success: `Offer "${offerCode}" is ready to share.` };
}
