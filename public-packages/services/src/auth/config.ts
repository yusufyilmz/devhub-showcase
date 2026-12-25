/** Only public Supabase settings, validated by the host. */
export type SupabasePublicEnv = {
  NEXT_PUBLIC_SUPABASE_URL?: string;
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?: string;
  NEXT_PUBLIC_SUPABASE_ANON_KEY?: string;
};

function readConfig(env: SupabasePublicEnv) {
  const url = env.NEXT_PUBLIC_SUPABASE_URL;
  const key = env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return url && key ? { key, url } : null;
}

export function supabaseConfigured(env: SupabasePublicEnv) {
  return readConfig(env) !== null;
}

/** Public URL and publishable or legacy anon key */
export function supabaseConfig(env: SupabasePublicEnv) {
  const config = readConfig(env);
  if (!config) throw new Error("Supabase is not configured.");
  return config;
}
