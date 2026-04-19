const env = {
  supabaseUrl: import.meta.env.VITE_SUPABASE_URL?.trim() ?? "",
  supabaseAnonKey: import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() ?? "",
  sharedLoginEmail: import.meta.env.VITE_SHARED_LOGIN_EMAIL?.trim().toLowerCase() ?? "",
  sharedLoginLabel: import.meta.env.VITE_SHARED_LOGIN_LABEL?.trim() ?? "shared garden",
}

export const isSupabaseConfigured = Boolean(env.supabaseUrl && env.supabaseAnonKey)
export const isSharedLoginConfigured = Boolean(env.sharedLoginEmail)

export const appEnv = env
