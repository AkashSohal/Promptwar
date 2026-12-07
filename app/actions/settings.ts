"use server";

import { revalidatePath } from "next/cache";

import type { ActionState } from "@/lib/action-types";
import { getAppContext } from "@/lib/queries";
import { createClient } from "@/lib/supabase/server";

export async function updateProfileAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const ctx = await getAppContext();
  if (ctx.demo) {
    return { error: "Demo mode is read-only. Connect Supabase to update your account." };
  }
  if (!ctx.user) return { error: "Your session has expired. Please sign in again." };

  const fullName = String(formData.get("fullName") ?? "").trim();
  if (fullName.length < 2) return { error: "Please enter your full name." };

  const supabase = await createClient();
  if (!supabase) return { error: "Supabase is not configured." };

  const { error: profileError } = await supabase
    .from("profiles")
    .upsert({ id: ctx.user.id, full_name: fullName, email: ctx.user.email }, { onConflict: "id" });

  if (profileError) return { error: profileError.message };

  const { error: authError } = await supabase.auth.updateUser({
    data: { full_name: fullName },
  });

  if (authError) return { error: authError.message };

  revalidatePath("/settings");
  revalidatePath("/dashboard");

  return { success: "Your profile has been updated." };
}
