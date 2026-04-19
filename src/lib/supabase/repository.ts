import { seedVisualMap } from "@/lib/seed-visuals"
import { supabase } from "@/lib/supabase/client"
import type {
  BatchLogInput,
  BatchLogRow,
  BatchStatus,
  BatchTaskCompletionInput,
  BatchTaskCompletionRow,
  BatchWithSeed,
  LocalizedSeed,
  SeedTypeRow,
} from "@/types/domain"
import type { SeedSlug } from "@/types/app"

function getClient() {
  if (!supabase) {
    throw new Error("Supabase client is not configured.")
  }

  return supabase
}

function requireData<T>(data: T | null, error: { message: string } | null) {
  if (error) {
    throw error
  }

  return data
}

export async function fetchLocalizedSeedCatalog(locale: "en" | "es"): Promise<LocalizedSeed[]> {
  const client = getClient()

  const [seedTypesResult, guidesResult, stepsResult] = await Promise.all([
    client.from("seed_types").select("*").eq("is_active", true).order("sort_order"),
    client.from("seed_guides").select("*").eq("locale", locale),
    client.from("seed_timeline_steps").select("*").eq("locale", locale).order("sort_order"),
  ])

  const seedTypes = requireData(seedTypesResult.data, seedTypesResult.error) ?? []
  const guides = requireData(guidesResult.data, guidesResult.error) ?? []
  const steps = requireData(stepsResult.data, stepsResult.error) ?? []

  return seedTypes
    .map((seedType) => {
      const guide = guides.find((entry) => entry.seed_type_id === seedType.id)

      if (!guide) {
        return null
      }

      const slug = seedType.slug as SeedSlug
      const visual = seedVisualMap[slug]

      if (!visual) {
        return null
      }

      return {
        seedType,
        guide,
        timelineSteps: steps.filter((entry) => entry.seed_type_id === seedType.id),
        visual,
      }
    })
    .filter((item): item is LocalizedSeed => Boolean(item))
}

export async function fetchLocalizedSeedBySlug(locale: "en" | "es", slug: SeedSlug) {
  const catalog = await fetchLocalizedSeedCatalog(locale)

  return catalog.find((seed) => seed.seedType.slug === slug) ?? null
}

export async function fetchUserBatches() {
  const client = getClient()
  const { data, error } = await client
    .from("planting_batches")
    .select("*, seed_types(*)")
    .order("planted_on", { ascending: false })

  const rows = requireData(data, error) ?? []

  return rows
    .map((row) => {
      const seedType = row.seed_types as SeedTypeRow | null

      if (!seedType) {
        return null
      }

      return {
        batch: {
          completed_at: row.completed_at,
          container_count: row.container_count,
          created_at: row.created_at,
          failed_at: row.failed_at,
          germination_started_at: row.germination_started_at,
          id: row.id,
          notes: row.notes,
          planted_on: row.planted_on,
          seed_type_id: row.seed_type_id,
          seeds_per_container: row.seeds_per_container,
          status: row.status,
          title: row.title,
          updated_at: row.updated_at,
          user_id: row.user_id,
        },
        seedType,
        seedSlug: seedType.slug as SeedSlug,
      }
    })
    .filter((item): item is BatchWithSeed => Boolean(item))
}

export async function fetchUserBatchLogs() {
  const client = getClient()
  const { data, error } = await client.from("batch_logs").select("*").order("log_date", { ascending: false })

  return (requireData(data, error) ?? []) as BatchLogRow[]
}

export async function fetchUserBatchTaskCompletions() {
  const client = getClient()
  const { data, error } = await client.from("batch_task_completions").select("*").order("completed_at", { ascending: false })

  return (requireData(data, error) ?? []) as BatchTaskCompletionRow[]
}

type CreateBatchInput = {
  userId: string
  seedTypeId: string
  title: string
  plantedOn: string
  containerCount: number
  seedsPerContainer: number
  notes: string
}

export async function createBatch(input: CreateBatchInput) {
  const client = getClient()
  const { error } = await client.from("planting_batches").insert({
    user_id: input.userId,
    seed_type_id: input.seedTypeId,
    title: input.title.trim() || null,
    planted_on: input.plantedOn,
    container_count: input.containerCount,
    seeds_per_container: input.seedsPerContainer,
    notes: input.notes.trim() || null,
  })

  if (error) {
    throw error
  }
}

export async function saveBatchLog(batchId: string, logDate: string, input: BatchLogInput) {
  const client = getClient()
  const { error } = await client.from("batch_logs").upsert(
    {
      batch_id: batchId,
      log_date: logDate,
      checklist_completed: input.checklist_completed,
      observation: input.observation.trim() || null,
      issue_type: input.issue_type,
      transplant_done: input.transplant_done,
      germination_seen: input.germination_seen,
    },
    {
      onConflict: "batch_id,log_date",
    },
  )

  if (error) {
    throw error
  }

  if (input.germination_seen) {
    const { data: batch, error: batchError } = await client
      .from("planting_batches")
      .select("id, germination_started_at")
      .eq("id", batchId)
      .maybeSingle()

    if (batchError) {
      throw batchError
    }

    if (batch && !batch.germination_started_at) {
      const { error: updateError } = await client
        .from("planting_batches")
        .update({ germination_started_at: logDate })
        .eq("id", batchId)

      if (updateError) {
        throw updateError
      }
    }
  }
}

export async function setBatchTaskCompletion(input: BatchTaskCompletionInput) {
  const client = getClient()

  if (!input.completed) {
    const { error } = await client
      .from("batch_task_completions")
      .delete()
      .eq("batch_id", input.batchId)
      .eq("log_date", input.logDate)
      .eq("task_key", input.taskKey)

    if (error) {
      throw error
    }

    return
  }

  const { error } = await client.from("batch_task_completions").upsert(
    {
      batch_id: input.batchId,
      log_date: input.logDate,
      task_key: input.taskKey,
      task_label: input.taskLabel,
      task_index: input.taskIndex,
      completed_at: new Date().toISOString(),
    },
    {
      onConflict: "batch_id,log_date,task_key",
    },
  )

  if (error) {
    throw error
  }
}

export async function updateBatchStatus(batchId: string, status: BatchStatus) {
  const client = getClient()
  const today = new Date().toISOString().slice(0, 10)

  const payload = {
    status,
    completed_at: status === "completed" ? today : null,
    failed_at: status === "failed" ? today : null,
  }

  const { error } = await client.from("planting_batches").update(payload).eq("id", batchId)

  if (error) {
    throw error
  }
}
