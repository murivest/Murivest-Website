import { createClient as createSupabaseClient } from '@supabase/supabase-js';

export function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !key) {
    return new Proxy({} as ReturnType<typeof createSupabaseClient>, {
      get(_target, property) {
        if (property === 'from') {
          return (_table: string) => ({
            insert: async () => ({ data: null, error: { message: 'Supabase is not configured' } }),
            select: () => ({ then: async (resolve: (value: unknown) => unknown) => resolve({ data: [], error: null }) }),
            update: () => ({ eq: async () => ({ data: null, error: null }) }),
          });
        }
        return undefined;
      },
    });
  }

  return createSupabaseClient(url, key);
}
