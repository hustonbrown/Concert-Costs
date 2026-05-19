/**
 * Must use static process.env.NEXT_PUBLIC_* references so Next.js inlines
 * them into the browser bundle. Dynamic access like process.env[name] stays empty on the client.
 */
export const supabaseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").trim();
export const supabaseAnonKey = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "").trim();

export function isSupabaseConfigured(): boolean {
  return supabaseUrl.length > 0 && supabaseAnonKey.length > 0;
}

export function getSupabaseConfigError(): string | null {
  if (!supabaseUrl) {
    return "Missing NEXT_PUBLIC_SUPABASE_URL in .env.local. Stop the server, add it, then run npm run dev again.";
  }
  if (!supabaseAnonKey) {
    return "Missing NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local. Stop the server, add it, then run npm run dev again.";
  }
  if (supabaseAnonKey.startsWith("sb_publishable_")) {
    return "Use the anon public key (starts with eyJ), not the publishable key (sb_publishable_). Update .env.local and restart npm run dev.";
  }
  return null;
}
