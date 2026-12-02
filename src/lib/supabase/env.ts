/**
 * Reads public Supabase connection settings from Next.js environment variables.
 * Never store or reference service_role/secret keys in client-accessible helpers.
 */
export function getSupabaseEnv() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabasePublishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!supabaseUrl || !supabasePublishableKey) {
    throw new Error(
      "Missing Supabase environment variables: NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY must be set in .env.local."
    );
  }

  return {
    supabaseUrl,
    supabasePublishableKey,
  };
}
