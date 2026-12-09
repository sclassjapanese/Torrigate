import { createBrowserClient } from '@supabase/ssr';

/**
 * Create the browser Supabase client only after deployment credentials exist.
 * Returning null lets Next.js prerender public pages without Supabase secrets.
 */
export function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) return null;

  return createBrowserClient(url, key);
}
