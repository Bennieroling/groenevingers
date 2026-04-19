import { useEffect, useState } from "react"

import { fetchUserBatchLogs, fetchUserBatchTaskCompletions, fetchUserBatches } from "@/lib/supabase/repository"
import type { BatchLogRow, BatchTaskCompletionRow, BatchWithSeed } from "@/types/domain"

export function useTrackerData(enabled = true) {
  const [batches, setBatches] = useState<BatchWithSeed[]>([])
  const [logs, setLogs] = useState<BatchLogRow[]>([])
  const [taskCompletions, setTaskCompletions] = useState<BatchTaskCompletionRow[]>([])
  const [isLoading, setIsLoading] = useState(enabled)
  const [error, setError] = useState<string | null>(null)

  async function refresh() {
    if (!enabled) {
      setBatches([])
      setLogs([])
      setTaskCompletions([])
      setIsLoading(false)
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const [nextBatches, nextLogs, nextTaskCompletions] = await Promise.all([
        fetchUserBatches(),
        fetchUserBatchLogs(),
        fetchUserBatchTaskCompletions(),
      ])
      setBatches(nextBatches)
      setLogs(nextLogs)
      setTaskCompletions(nextTaskCompletions)
    } catch (nextError) {
      setError(nextError instanceof Error ? nextError.message : "Unable to load tracker data.")
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    let active = true

    if (!enabled) {
      return
    }

    void (async () => {
      try {
        const [nextBatches, nextLogs, nextTaskCompletions] = await Promise.all([
          fetchUserBatches(),
          fetchUserBatchLogs(),
          fetchUserBatchTaskCompletions(),
        ])

        if (!active) {
          return
        }

        setBatches(nextBatches)
        setLogs(nextLogs)
        setTaskCompletions(nextTaskCompletions)
        setError(null)
      } catch (nextError) {
        if (!active) {
          return
        }

        setError(nextError instanceof Error ? nextError.message : "Unable to load tracker data.")
      } finally {
        if (active) {
          setIsLoading(false)
        }
      }
    })()

    return () => {
      active = false
    }
  }, [enabled])

  return {
    batches,
    logs,
    taskCompletions,
    isLoading,
    error,
    refresh,
  }
}
