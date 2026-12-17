import { createClient } from "@supabase/supabase-js";

type SupabaseClient = any;

let supabaseInstance: SupabaseClient | undefined;

function getSupabaseClient(): SupabaseClient | null {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!supabaseUrl || !supabaseAnonKey) return null;

  supabaseInstance ??= createClient(supabaseUrl, supabaseAnonKey);
  return supabaseInstance;
}

function createUnavailableChain(): any {
  const result = { data: null, error: { message: "Supabase is not configured" } };
  const chain: any = new Proxy(
    {},
    {
      get(_target, property) {
        if (property === "then") {
          return (resolve: (value: typeof result) => unknown) => resolve(result);
        }
        if (property === "catch") {
          return (resolve: (value: typeof result) => unknown) => resolve(result);
        }
        return (..._args: unknown[]) => chain;
      },
    },
  );
  return chain;
}

export const supabase: any = new Proxy({} as SupabaseClient, {
  get(_target, property) {
    const client = getSupabaseClient();
    if (!client) {
      if (property === "from") return (_table: string) => createUnavailableChain();
      return undefined;
    }

    const value = Reflect.get(client, property, client);
    return typeof value === "function" ? value.bind(client) : value;
  },
});
