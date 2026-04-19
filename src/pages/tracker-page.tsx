import { useState } from "react"
import { useTranslation } from "react-i18next"

import { PageState } from "@/components/app/page-state"
import { BatchCard } from "@/components/tracker/batch-card"
import { CreateBatchForm } from "@/components/tracker/create-batch-form"
import { useAuth } from "@/hooks/use-auth"
import { useSeedCatalog } from "@/hooks/use-seed-catalog"
import { useTrackerData } from "@/hooks/use-tracker-data"
import { createBatch, saveBatchLog, setBatchTaskCompletion, updateBatchStatus } from "@/lib/supabase/repository"
import type { BatchLogInput, BatchStatus } from "@/types/domain"

export function TrackerPage() {
  const { t, i18n } = useTranslation(["tracker", "common"])
  const { user } = useAuth()
  const locale = i18n.resolvedLanguage?.startsWith("es") ? "es" : "en"
  const { seeds, isLoading: seedsLoading, error: seedsError } = useSeedCatalog(locale)
  const { batches, logs, taskCompletions, isLoading, error, refresh } = useTrackerData(Boolean(user))
  const [actionError, setActionError] = useState<string | null>(null)

  async function handleCreate(input: {
    seedTypeId: string
    title: string
    plantedOn: string
    containerCount: number
    seedsPerContainer: number
    notes: string
  }) {
    if (!user) {
      return
    }

    setActionError(null)

    try {
      await createBatch({
        userId: user.id,
        seedTypeId: input.seedTypeId,
        title: input.title,
        plantedOn: input.plantedOn,
        containerCount: input.containerCount,
        seedsPerContainer: input.seedsPerContainer,
        notes: input.notes,
      })
      await refresh()
    } catch (nextError) {
      setActionError(nextError instanceof Error ? nextError.message : t("tracker.genericError"))
    }
  }

  async function handleSaveLog(batchId: string, logDate: string, input: BatchLogInput) {
    setActionError(null)

    try {
      await saveBatchLog(batchId, logDate, input)
      await refresh()
    } catch (nextError) {
      setActionError(nextError instanceof Error ? nextError.message : t("tracker.genericError"))
    }
  }

  async function handleStatusChange(batchId: string, status: BatchStatus) {
    setActionError(null)

    try {
      await updateBatchStatus(batchId, status)
      await refresh()
    } catch (nextError) {
      setActionError(nextError instanceof Error ? nextError.message : t("tracker.genericError"))
    }
  }

  async function handleTaskToggle(input: {
    batchId: string
    logDate: string
    taskKey: string
    taskLabel: string
    taskIndex: number
    completed: boolean
  }) {
    setActionError(null)

    try {
      await setBatchTaskCompletion(input)
      await refresh()
    } catch (nextError) {
      setActionError(nextError instanceof Error ? nextError.message : t("tracker.genericError"))
    }
  }

  return (
    <div className="page-grid">
      <section className="shell-panel p-6 sm:p-8">
        <h2 className="text-4xl">{t("tracker.title")}</h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-muted-foreground">{t("tracker.intro")}</p>
      </section>

      {actionError || error || seedsError ? <PageState title={t("tracker.errorTitle")} body={actionError || error || seedsError || ""} /> : null}

      {!seedsLoading ? <CreateBatchForm seeds={seeds} onCreate={handleCreate} /> : <PageState title={t("common.loading")} body={t("common.loadingRoute")} loading />}

      {isLoading ? (
        <PageState title={t("common.loading")} body={t("common.loadingRoute")} loading />
      ) : batches.length > 0 ? (
        batches.map((batchWithSeed) => (
          <BatchCard
            key={`${batchWithSeed.batch.id}-${logs.find((log) => log.batch_id === batchWithSeed.batch.id && log.log_date === new Date().toISOString().slice(0, 10))?.updated_at ?? "new"}`}
            batchWithSeed={batchWithSeed}
            seed={seeds.find((seed) => seed.seedType.id === batchWithSeed.seedType.id) ?? null}
            logs={logs}
            taskCompletions={taskCompletions}
            locale={locale}
            onSaveLog={handleSaveLog}
            onToggleTask={handleTaskToggle}
            onStatusChange={handleStatusChange}
          />
        ))
      ) : (
        <PageState title={t("tracker.emptyTitle")} body={t("tracker.emptyBody")} />
      )}
    </div>
  )
}
