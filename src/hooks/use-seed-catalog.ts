import { useEffect, useState } from "react"

import { fetchLocalizedSeedCatalog } from "@/lib/supabase/repository"
import type { LocalizedSeed } from "@/types/domain"

export function useSeedCatalog(locale: "en" | "es") {
  const [state, setState] = useState<{
    locale: "en" | "es"
    seeds: LocalizedSeed[]
    error: string | null
  }>({
    locale,
    seeds: [],
    error: null,
  })

  useEffect(() => {
    let active = true

    void (async () => {
      try {
        const data = await fetchLocalizedSeedCatalog(locale)

        if (!active) {
          return
        }

        setState({
          locale,
          seeds: data,
          error: null,
        })
      } catch (nextError) {
        if (!active) {
          return
        }

        setState({
          locale,
          seeds: [],
          error: nextError instanceof Error ? nextError.message : "Unable to load seed data.",
        })
      }
    })()

    return () => {
      active = false
    }
  }, [locale])

  return {
    seeds: state.locale === locale ? state.seeds : [],
    isLoading: state.locale !== locale,
    error: state.locale === locale ? state.error : null,
  }
}
