import type { Database, Json } from "@/types/supabase"
import type { SeedSlug, SeedVisual } from "@/types/app"

export type SeedTypeRow = Database["public"]["Tables"]["seed_types"]["Row"]
export type SeedGuideRow = Database["public"]["Tables"]["seed_guides"]["Row"]
export type SeedTimelineStepRow = Database["public"]["Tables"]["seed_timeline_steps"]["Row"]
export type PlantingBatchRow = Database["public"]["Tables"]["planting_batches"]["Row"]
export type BatchLogRow = Database["public"]["Tables"]["batch_logs"]["Row"]
export type BatchTaskCompletionRow = Database["public"]["Tables"]["batch_task_completions"]["Row"]
export type BatchStatus = Database["public"]["Enums"]["batch_status"]
export type IssueType = Database["public"]["Enums"]["issue_type"]

export type LocalizedSeed = {
  seedType: SeedTypeRow
  guide: SeedGuideRow
  timelineSteps: SeedTimelineStepRow[]
  visual: SeedVisual
}

export type BatchWithSeed = {
  batch: PlantingBatchRow
  seedType: SeedTypeRow
  seedSlug: SeedSlug
}

export type BatchLogInput = {
  checklist_completed: boolean
  observation: string
  issue_type: IssueType
  transplant_done: boolean
  germination_seen: boolean
}

export type BatchTaskCompletionInput = {
  batchId: string
  logDate: string
  taskKey: string
  taskLabel: string
  taskIndex: number
  completed: boolean
}

export function parseChecklistItems(value: Json): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : []
}
