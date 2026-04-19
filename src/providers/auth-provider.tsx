import type { Session } from "@supabase/supabase-js"
import { useEffect, useState, type ReactNode } from "react"

import i18n from "@/i18n"
import { appEnv, isSharedLoginConfigured, isSupabaseConfigured } from "@/lib/env"
import { supabase } from "@/lib/supabase/client"
import { AuthContext } from "@/providers/auth-context"
import type { SharedLoginInput } from "@/providers/auth-context"
import type { Database } from "@/types/supabase"

type Profile = Database["public"]["Tables"]["profiles"]["Row"]

function normalize(value: string) {
  return value.trim().toLowerCase().replace(/\s+/g, " ")
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [isLoading, setIsLoading] = useState(isSupabaseConfigured)

  async function refreshProfile() {
    if (!supabase) {
      setProfile(null)
      return
    }

    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      setProfile(null)
      return
    }

    const { data, error } = await supabase.from("profiles").select("*").eq("id", user.id).maybeSingle()

    if (error) {
      throw error
    }

    setProfile(data)
  }

  useEffect(() => {
    if (!supabase || !isSupabaseConfigured) {
      return
    }

    let active = true

    void supabase.auth.getSession().then(async ({ data, error }) => {
      if (!active) {
        return
      }

      if (error) {
        setIsLoading(false)
        return
      }

      setSession(data.session)

      if (data.session?.user) {
        try {
          await refreshProfile()
        } catch {
          setProfile(null)
        }
      }

      setIsLoading(false)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession)

      if (nextSession?.user) {
        void refreshProfile().catch(() => setProfile(null))
      } else {
        setProfile(null)
      }

      setIsLoading(false)
    })

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [])

  useEffect(() => {
    if (!profile?.preferred_language) {
      return
    }

    if (i18n.resolvedLanguage !== profile.preferred_language) {
      void i18n.changeLanguage(profile.preferred_language)
    }
  }, [profile?.preferred_language])

  async function signInShared({ username, password }: SharedLoginInput) {
    if (!supabase || !isSupabaseConfigured) {
      throw new Error("Supabase is not configured.")
    }

    if (!isSharedLoginConfigured) {
      throw new Error("Shared login email is not configured.")
    }

    const normalizedUsername = normalize(username)
    const acceptedLabels = new Set([normalize(appEnv.sharedLoginLabel), normalize(appEnv.sharedLoginEmail)])

    if (!acceptedLabels.has(normalizedUsername)) {
      throw new Error(`Use "${appEnv.sharedLoginLabel}" to access the shared account.`)
    }

    const { error } = await supabase.auth.signInWithPassword({
      email: appEnv.sharedLoginEmail,
      password,
    })

    if (error) {
      throw error
    }
  }

  async function signOut() {
    if (!supabase) {
      return
    }

    const { error } = await supabase.auth.signOut()

    if (error) {
      throw error
    }
  }

  async function updatePreferredLanguage(language: "en" | "es") {
    if (!supabase) {
      return
    }

    const userId = session?.user?.id

    if (!userId) {
      return
    }

    const { error } = await supabase.from("profiles").update({ preferred_language: language }).eq("id", userId)

    if (error) {
      throw error
    }

    await refreshProfile()
  }

  const value = {
    session,
    user: session?.user ?? null,
    profile,
    isLoading,
    isConfigured: isSupabaseConfigured,
    sharedLoginLabel: appEnv.sharedLoginLabel,
    signInShared,
    signOut,
    refreshProfile,
    updatePreferredLanguage,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
