import { daysSince } from "@/lib/date"
import type { BatchLogRow, BatchWithSeed, LocalizedSeed, SeedTimelineStepRow } from "@/types/domain"

export function getCurrentTimelineStep(steps: SeedTimelineStepRow[], day: number) {
  const matchingStep = steps.find((step) => day >= step.day_start && (step.day_end === null || day <= step.day_end))

  if (matchingStep) {
    return matchingStep
  }

  if (steps.length === 0) {
    return null
  }

  if (day < steps[0].day_start) {
    return null
  }

  return steps[steps.length - 1] ?? null
}

export function getSeedDisplayName(seed: LocalizedSeed | BatchWithSeed, locale: "en" | "es") {
  return locale === "es" ? seed.seedType.name_es : seed.seedType.name_en
}

export function getBatchDay(batch: BatchWithSeed["batch"]) {
  return daysSince(batch.planted_on)
}

export function getLatestLogForBatch(logs: BatchLogRow[], batchId: string) {
  return logs.find((log) => log.batch_id === batchId) ?? null
}

export function getLogForDate(logs: BatchLogRow[], batchId: string, date: string) {
  return logs.find((log) => log.batch_id === batchId && log.log_date === date) ?? null
}

export function getPlanTaskKey(day: number, taskIndex: number, step?: SeedTimelineStepRow | null) {
  if (day === 0) {
    return `day-0:${taskIndex}`
  }

  if (!step) {
    return `day:${day}:${taskIndex}`
  }

  return `step:${step.day_start}:${step.day_end ?? "open"}:${taskIndex}`
}
