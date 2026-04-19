import { createContext } from "react"

import type { Session, User } from "@supabase/supabase-js"

import type { Database } from "@/types/supabase"

type Profile = Database["public"]["Tables"]["profiles"]["Row"]

export type SharedLoginInput = {
  username: string
  password: string
}

export type AuthContextValue = {
  session: Session | null
  user: User | null
  profile: Profile | null
  isLoading: boolean
  isConfigured: boolean
  sharedLoginLabel: string
  signInShared: (input: SharedLoginInput) => Promise<void>
  signOut: () => Promise<void>
  refreshProfile: () => Promise<void>
  updatePreferredLanguage: (language: "en" | "es") => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | null>(null)
