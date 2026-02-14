import { createClient as createSupabaseClient } from "@supabase/supabase-js";

const KEY_NAMES = [
  "NEXT_PUBLIC_SUPABASE_ANON_KEY",
  "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
  "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY",
  "SUPABASE_ANON_KEY",
  "SUPABASE_KEY",
] as const;

function getSupabaseEnv() {
  const url =
    process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    process.env.SUPABASE_KEY;
  return { url, key };
}

export function createClient() {
  const { url, key } = getSupabaseEnv();
  if (!url || !key) {
    const missing = [(!url && "URL"), (!key && "key")].filter(Boolean).join(" and ");
    const envCheck = KEY_NAMES.map((n) => `${n}=${process.env[n] ? "set" : "NOT SET"}`).join(", ");
    console.error(
      "[Supabase] Missing env:",
      missing,
      "| Check:",
      envCheck,
      "| NEXT_PUBLIC_SUPABASE_URL:",
      process.env.NEXT_PUBLIC_SUPABASE_URL ? "set" : "NOT SET"
    );
    throw new Error(
      `Missing Supabase env: ${missing}. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local (from Project Settings → API). Restart the dev server after editing .env.local.`
    );
  }
  return createSupabaseClient(url, key);
}
