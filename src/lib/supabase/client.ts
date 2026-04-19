import { createClient, type SupabaseClient } from "@supabase/supabase-js"

import { appEnv, isSupabaseConfigured } from "@/lib/env"
import type { Database } from "@/types/supabase"

export const supabase: SupabaseClient<Database> | null = isSupabaseConfigured
  ? createClient<Database>(appEnv.supabaseUrl, appEnv.supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    })
  : null
