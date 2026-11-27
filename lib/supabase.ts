// Supabase client configuration
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://dlcxkngvzrjnbkkqtues.supabase.co';
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_I1jnvu4iy5K8O41HUYhkuA_uuSHGpJH';

export async function fetchFromSupabase(table: string, queryParams: string = '') {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?${queryParams}`, {
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      },
      next: { revalidate: 60 }
    });
    if (!res.ok) throw new Error(`Supabase request failed: ${res.statusText}`);
    return await res.json();
  } catch (err) {
    console.error('Supabase query error:', err);
    return null;
  }
}
