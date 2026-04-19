import { CheckCheck, Flame, NotebookText, Save, Sprout, TriangleAlert } from "lucide-react"
import { useState } from "react"
import { useTranslation } from "react-i18next"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { formatDate, toLocalDateInputValue } from "@/lib/date"
import { getBatchDay, getCurrentTimelineStep, getLogForDate, getPlanTaskKey } from "@/lib/growing"
import {
  parseChecklistItems,
  type BatchLogInput,
  type BatchLogRow,
  type BatchStatus,
  type BatchTaskCompletionRow,
  type BatchWithSeed,
  type IssueType,
  type LocalizedSeed,
} from "@/types/domain"

type BatchCardProps = {
  batchWithSeed: BatchWithSeed
  seed: LocalizedSeed | null
  logs: BatchLogRow[]
  taskCompletions: BatchTaskCompletionRow[]
  locale: "en" | "es"
  onSaveLog: (batchId: string, logDate: string, input: BatchLogInput) => Promise<void>
  onToggleTask: (input: {
    batchId: string
    logDate: string
    taskKey: string
    taskLabel: string
    taskIndex: number
    completed: boolean
  }) => Promise<void>
  onStatusChange: (batchId: string, status: BatchStatus) => Promise<void>
}

const issueOptions: IssueType[] = [
  "none",
  "nothing_grows",
  "mold_on_soil",
  "weak_seedlings",
  "yellow_leaves",
  "bad_smell_rot",
  "too_wet",
  "too_dry",
  "transplant_timing",
]

const statusOptions: BatchStatus[] = ["active", "completed", "failed"]
const sharedSetupTaskCount = 7

export function BatchCard({ batchWithSeed, seed, logs, taskCompletions, locale, onSaveLog, onToggleTask, onStatusChange }: BatchCardProps) {
  const { t } = useTranslation(["tracker", "plans"])
  const today = toLocalDateInputValue()
  const todaysLog = getLogForDate(logs, batchWithSeed.batch.id, today)
  const batchLogs = logs.filter((log) => log.batch_id === batchWithSeed.batch.id).slice(0, 5)
  const [form, setForm] = useState<BatchLogInput>({
    checklist_completed: todaysLog?.checklist_completed ?? false,
    observation: todaysLog?.observation ?? "",
    issue_type: todaysLog?.issue_type ?? "none",
    transplant_done: todaysLog?.transplant_done ?? false,
    germination_seen: todaysLog?.germination_seen ?? false,
  })
  const [isSavingLog, setIsSavingLog] = useState(false)
  const [isSavingStatus, setIsSavingStatus] = useState(false)
  const [savingTaskKey, setSavingTaskKey] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)

  const day = getBatchDay(batchWithSeed.batch)
  const currentStep = seed ? getCurrentTimelineStep(seed.timelineSteps, day) : null
  const checklistItems =
    day === 0
      ? Array.from({ length: sharedSetupTaskCount }, (_, index) => t(`plans.sharedSetupItems.${index}`))
      : currentStep
        ? parseChecklistItems(currentStep.checklist_items)
        : []
  const focusTitle = day === 0 ? t("tracker.dayZeroTitle") : currentStep?.title ?? null
  const focusDescription = day === 0 ? t("tracker.dayZeroBody") : currentStep?.description ?? null
  const completedTaskKeys = new Set(
    taskCompletions
      .filter((completion) => completion.batch_id === batchWithSeed.batch.id && completion.log_date === today)
      .map((completion) => completion.task_key),
  )
  const completedTaskCount = checklistItems.filter((_, index) => {
    const taskKey = getPlanTaskKey(day, index, currentStep)
    return completedTaskKeys.has(taskKey)
  }).length
  const allTasksComplete = checklistItems.length > 0 && completedTaskCount === checklistItems.length

  async function handleSaveLog() {
    setIsSavingLog(true)
    setMessage(null)

    try {
      await onSaveLog(batchWithSeed.batch.id, today, {
        ...form,
        checklist_completed: allTasksComplete,
      })
      setMessage(t("tracker.logSaved"))
    } finally {
      setIsSavingLog(false)
    }
  }

  async function handleTaskToggle(taskIndex: number, taskLabel: string, completed: boolean) {
    const taskKey = getPlanTaskKey(day, taskIndex, currentStep)

    setSavingTaskKey(taskKey)
    setMessage(null)

    try {
      await onToggleTask({
        batchId: batchWithSeed.batch.id,
        logDate: today,
        taskKey,
        taskLabel,
        taskIndex,
        completed,
      })
      setMessage(t("tracker.taskSaved"))
    } finally {
      setSavingTaskKey(null)
    }
  }

  async function handleStatusChange(nextStatus: BatchStatus) {
    setIsSavingStatus(true)
    setMessage(null)

    try {
      await onStatusChange(batchWithSeed.batch.id, nextStatus)
      setMessage(t("tracker.statusSaved"))
    } finally {
      setIsSavingStatus(false)
    }
  }

  return (
    <Card className="shell-panel overflow-hidden">
      <CardHeader className={`bg-gradient-to-br ${seed?.visual.accentClassName ?? "from-secondary to-white"}`}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge>{t(`tracker.statuses.${batchWithSeed.batch.status}`)}</Badge>
              <Badge>{t("tracker.dayLabel", { day })}</Badge>
            </div>
            <CardTitle className="text-2xl">
              {batchWithSeed.batch.title?.trim() || (locale === "es" ? batchWithSeed.seedType.name_es : batchWithSeed.seedType.name_en)}
            </CardTitle>
            <p className="text-sm text-foreground/72">
              {t("tracker.batchMeta", {
                plantedOn: formatDate(batchWithSeed.batch.planted_on, locale),
                containers: batchWithSeed.batch.container_count,
                perContainer: batchWithSeed.batch.seeds_per_container,
              })}
            </p>
          </div>

          <div className="w-full max-w-44">
            <Select
              value={batchWithSeed.batch.status}
              disabled={isSavingStatus}
              onChange={(event) => void handleStatusChange(event.target.value as BatchStatus)}
            >
              {statusOptions.map((status) => (
                <option key={status} value={status}>
                  {t(`tracker.statuses.${status}`)}
                </option>
              ))}
            </Select>
          </div>
        </div>
      </CardHeader>

      <CardContent className="grid gap-4 p-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          <div className="rounded-[1.5rem] bg-secondary/55 p-4">
            <div className="mb-3 flex items-center gap-2 font-semibold">
              <Sprout className="size-4" />
              {t("tracker.todaysFocus")}
            </div>
            {focusTitle ? (
              <div className="space-y-3">
                <p className="text-sm font-semibold">{focusTitle}</p>
                <p className="text-sm leading-6 text-muted-foreground">{focusDescription}</p>
                <ul className="grid gap-2">
                  {checklistItems.map((item, index) => {
                    const taskKey = getPlanTaskKey(day, index, currentStep)
                    const checked = completedTaskKeys.has(taskKey)

                    return (
                      <li key={taskKey} className="rounded-2xl bg-white/80 px-3 py-2 text-sm">
                        <label className="flex items-start gap-3">
                          <Input
                            type="checkbox"
                            className="mt-0.5 h-5 w-5 rounded-md px-0 py-0"
                            checked={checked}
                            disabled={savingTaskKey === taskKey}
                            onChange={(event) => void handleTaskToggle(index, item, event.target.checked)}
                          />
                          <span className={checked ? "line-through opacity-70" : ""}>{item}</span>
                        </label>
                      </li>
                    )
                  })}
                </ul>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                  {t("tracker.tasksProgress", { completed: completedTaskCount, total: checklistItems.length })}
                </p>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">{t("tracker.noTimeline")}</p>
            )}
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2 font-semibold">
              <NotebookText className="size-4" />
              {t("tracker.historyTitle")}
            </div>
            {batchLogs.length > 0 ? (
              <div className="grid gap-2">
                {batchLogs.map((log) => (
                  <div key={log.id} className="rounded-2xl bg-white/75 p-3 text-sm">
                    <div className="mb-1 flex items-center justify-between gap-2 font-medium">
                      <span>{formatDate(log.log_date, locale)}</span>
                      <span className="text-muted-foreground">{t(`tracker.issueTypes.${log.issue_type}`)}</span>
                    </div>
                    <p className="text-muted-foreground">{log.observation || t("tracker.noObservation")}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">{t("tracker.noHistory")}</p>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div className="space-y-3 rounded-[1.5rem] bg-white/75 p-4">
            <div className="flex items-center gap-2 font-semibold">
              <CheckCheck className="size-4" />
              {t("tracker.logTitle")}
            </div>

            <label className="flex items-center gap-3 text-sm font-medium">
              <Input
                type="checkbox"
                className="h-5 w-5 rounded-md px-0 py-0"
                checked={form.germination_seen}
                onChange={(event) => setForm((current) => ({ ...current, germination_seen: event.target.checked }))}
              />
              {t("tracker.fields.germinationSeen")}
            </label>

            <label className="flex items-center gap-3 text-sm font-medium">
              <Input
                type="checkbox"
                className="h-5 w-5 rounded-md px-0 py-0"
                checked={form.transplant_done}
                onChange={(event) => setForm((current) => ({ ...current, transplant_done: event.target.checked }))}
              />
              {t("tracker.fields.transplantDone")}
            </label>

            <div className="space-y-2">
              <label className="text-sm font-semibold">{t("tracker.fields.issueType")}</label>
              <Select
                value={form.issue_type}
                onChange={(event) => setForm((current) => ({ ...current, issue_type: event.target.value as IssueType }))}
              >
                {issueOptions.map((issue) => (
                  <option key={issue} value={issue}>
                    {t(`tracker.issueTypes.${issue}`)}
                  </option>
                ))}
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold">{t("tracker.fields.observation")}</label>
              <Textarea
                value={form.observation}
                onChange={(event) => setForm((current) => ({ ...current, observation: event.target.value }))}
                placeholder={t("tracker.observationPlaceholder")}
              />
            </div>

            <Button className="w-full rounded-2xl" disabled={isSavingLog} onClick={() => void handleSaveLog()}>
              <Save className="size-4" />
              {isSavingLog ? t("tracker.saving") : t("tracker.saveLog")}
            </Button>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-[1.5rem] bg-secondary/55 p-4">
              <div className="mb-2 flex items-center gap-2 font-semibold">
                <Flame className="size-4" />
                {t("tracker.notesTitle")}
              </div>
              <p className="text-sm leading-6 text-muted-foreground">
                {batchWithSeed.batch.notes?.trim() || t("tracker.noBatchNotes")}
              </p>
            </div>
            <div className="rounded-[1.5rem] bg-secondary/55 p-4">
              <div className="mb-2 flex items-center gap-2 font-semibold">
                <TriangleAlert className="size-4" />
                {t("tracker.progressTitle")}
              </div>
              <p className="text-sm leading-6 text-muted-foreground">
                {allTasksComplete ? t("tracker.progressDone") : t("tracker.progressPending", { remaining: checklistItems.length - completedTaskCount })}
              </p>
            </div>
          </div>

          {message ? <p className="text-sm text-primary">{message}</p> : null}
        </div>
      </CardContent>
    </Card>
  )
}
