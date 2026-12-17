// lib/supabase.ts — Supabase client using existing .env connection
import { createClient } from '@supabase/supabase-js';

function getSupabaseUrl() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  if (!url) throw new Error('Missing NEXT_PUBLIC_SUPABASE_URL')
  return url
}

function getSupabaseAnonKey() {
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  if (!key) throw new Error('Missing NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY')
  return key
}

// Client-side Supabase client (created lazily to keep static collection safe)
let supabaseInstance: ReturnType<typeof createClient> | undefined
export const supabase = new Proxy({} as ReturnType<typeof createClient>, {
  get(_target, property) {
    supabaseInstance ??= createClient(getSupabaseUrl(), getSupabaseAnonKey())
    const value = Reflect.get(supabaseInstance, property, supabaseInstance)
    return typeof value === 'function' ? value.bind(supabaseInstance) : value
  },
})

// Server-side admin client (bypasses RLS — use only in API routes)
export function createAdminClient() {
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!serviceKey) throw new Error('Missing SUPABASE_SERVICE_ROLE_KEY');
  return createClient(getSupabaseUrl(), serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}