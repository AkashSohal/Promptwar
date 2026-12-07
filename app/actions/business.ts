"use server";

import { revalidatePath } from "next/cache";

import type { ActionState } from "@/lib/action-types";
import { getAppContext } from "@/lib/queries";
import { createClient } from "@/lib/supabase/server";

const DEMO_ERROR =
  "You are in demo mode. Connect Supabase in .env.local and restart the app to save your business profile.";

export async function saveBusinessAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const ctx = await getAppContext();
  if (ctx.demo) return { error: DEMO_ERROR };
  if (!ctx.user) return { error: "Your session has expired. Please sign in again." };

  const name = String(formData.get("name") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const location = String(formData.get("location") ?? "").trim();
  const targetAudience = String(formData.get("targetAudience") ?? "").trim();
  const priceRange = String(formData.get("priceRange") ?? "").trim();
  const platforms = formData.getAll("platforms").map(String).filter(Boolean);

  if (name.length < 2) return { error: "Please add your business name." };
  if (!category) return { error: "Choose the category that best fits your business." };
  if (description.length < 20) {
    return { error: "Add a short description (at least 20 characters) so the AI understands your brand." };
  }
  if (!location) return { error: "Add your location so campaigns can target the right area." };
  if (!targetAudience) return { error: "Tell us who your ideal customer is." };
  if (!priceRange) return { error: "Select your typical price range." };
  if (platforms.length === 0) return { error: "Select at least one social media platform." };

  const supabase = await createClient();
  if (!supabase) return { error: DEMO_ERROR };

  const payload = {
    user_id: ctx.user.id,
    name,
    category,
    description,
    location,
    target_audience: targetAudience,
    price_range: priceRange,
    platforms,
  };

  const { data: business, error: businessError } = await supabase
    .from("businesses")
    .upsert(payload, { onConflict: "user_id" })
    .select("id")
    .single();

  if (businessError || !business) {
    return { error: businessError?.message ?? "We could not save your business profile. Please try again." };
  }

  const names = formData.getAll("productName").map(String);
  const prices = formData.getAll("productPrice").map(String);
  const descriptions = formData.getAll("productDescription").map(String);

  const products = names
    .map((productName, index) => ({
      business_id: business.id,
      user_id: ctx.user!.id,
      name: productName.trim(),
      price: prices[index]?.trim() ? Number(prices[index]) : null,
      description: descriptions[index]?.trim() || null,
    }))
    .filter((product) => product.name.length > 0);

  const { error: deleteError } = await supabase
    .from("products")
    .delete()
    .eq("business_id", business.id);

  if (deleteError) return { error: deleteError.message };

  if (products.length > 0) {
    const { error: productError } = await supabase.from("products").insert(products);
    if (productError) return { error: productError.message };
  }

  revalidatePath("/business");
  revalidatePath("/dashboard");
  revalidatePath("/studio");
  revalidatePath("/campaigns");
  revalidatePath("/customers");
  revalidatePath("/recommendations");
  revalidatePath("/analytics");

  return { success: "Business profile saved. Your AI tools are now personalized." };
}
