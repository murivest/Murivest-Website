import { createAdminClient } from '@/lib/supabase/admin';

export const supabaseAdmin = new Proxy({} as ReturnType<typeof createAdminClient>, {
  get(_target, property) {
    const client = createAdminClient();
    const value = Reflect.get(client, property, client);
    return typeof value === 'function' ? value.bind(client) : value;
  },
});
