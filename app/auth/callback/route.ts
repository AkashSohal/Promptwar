import { NextResponse } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";

import { isSupabaseConfigured } from "@/lib/supabase/config";
import { resolveOrigin } from "@/lib/supabase/origin";
import { createClient } from "@/lib/supabase/server";

const OTP_TYPES = new Set<EmailOtpType>([
  "signup",
  "invite",
  "magiclink",
  "recovery",
  "email_change",
  "email",
]);

function safeNext(value: string | null) {
  return value && value.startsWith("/") && !value.startsWith("//") ? value : "/dashboard";
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const origin = resolveOrigin(request.headers, url.origin);
  const next = safeNext(url.searchParams.get("next"));

  if (!isSupabaseConfigured()) {
    return NextResponse.redirect(`${origin}/login?message=Supabase+is+not+configured`);
  }

  const code = url.searchParams.get("code");
  const tokenHash = url.searchParams.get("token_hash");
  const type = url.searchParams.get("type") as EmailOtpType | null;
  const errorDescription =
    url.searchParams.get("error_description") ?? url.searchParams.get("error");

  const supabase = await createClient();
  if (!supabase) {
    return NextResponse.redirect(`${origin}/login?message=Supabase+is+not+configured`);
  }

  if (tokenHash && type && OTP_TYPES.has(type)) {
    const { error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type });
    if (!error) return NextResponse.redirect(`${origin}${next}`);
  } else if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(`${origin}${next}`);
  }

  const message = errorDescription
    ? `We could not verify that link: ${errorDescription}`
    : "We could not verify that link. It may have expired or already been used. Please sign in or request a new confirmation email.";

  return NextResponse.redirect(`${origin}/login?message=${encodeURIComponent(message)}`);
}
