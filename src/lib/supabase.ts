import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

export function isSupabaseConfigured(): boolean {
  return Boolean(
    supabaseUrl &&
      supabaseAnonKey &&
      !supabaseUrl.includes("your-project-id") &&
      !supabaseAnonKey.includes("your-supabase")
  );
}

/**
 * Browser / public client (respects Row Level Security).
 */
export function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured() || !supabaseUrl || !supabaseAnonKey) {
    return null;
  }
  return createClient(supabaseUrl, supabaseAnonKey, {
    auth: { persistSession: false },
  });
}

/**
 * Server-side client for API routes (uses service role if present, falls back to anon key).
 */
export function getSupabaseServerClient(): SupabaseClient | null {
  if (!isSupabaseConfigured() || !supabaseUrl) {
    return null;
  }
  const key =
    supabaseServiceKey && !supabaseServiceKey.includes("your-supabase")
      ? supabaseServiceKey
      : supabaseAnonKey;
  if (!key) return null;
  return createClient(supabaseUrl, key, {
    auth: { persistSession: false },
  });
}

