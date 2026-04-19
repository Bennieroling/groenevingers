import { ArrowUpRight, Bug, CalendarRange, Plus, Sprout } from "lucide-react"
import { Link } from "react-router-dom"
import { useTranslation } from "react-i18next"

import { SeedSpotlightCard } from "@/components/seed-spotlight-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuth } from "@/hooks/use-auth"
import { useSeedCatalog } from "@/hooks/use-seed-catalog"
import { useTrackerData } from "@/hooks/use-tracker-data"
import { toLocalDateInputValue } from "@/lib/date"
import { getBatchDay, getCurrentTimelineStep, getPlanTaskKey, getSeedDisplayName } from "@/lib/growing"
import { parseChecklistItems } from "@/types/domain"

export function DashboardPage() {
  const { t, i18n } = useTranslation(["dashboard", "common", "plans"])
  const { user } = useAuth()
  const locale = i18n.resolvedLanguage?.startsWith("es") ? "es" : "en"
  const { seeds, isLoading: seedsLoading, error: seedsError } = useSeedCatalog(locale)
  const { batches, taskCompletions, isLoading: trackerLoading, error: trackerError } = useTrackerData(Boolean(user))
  const activeBatches = batches.filter((item) => item.batch.status === "active")
  const today = toLocalDateInputValue()

  const todaysTasks = activeBatches
    .map((item) => {
      const seed = seeds.find((entry) => entry.seedType.id === item.seedType.id)
      const day = getBatchDay(item.batch)
      const step = seed ? getCurrentTimelineStep(seed.timelineSteps, day) : null

      if (!seed) {
        return null
      }

      const checklist =
        day === 0
          ? Array.from({ length: 7 }, (_, index) => t(`plans.sharedSetupItems.${index}`))
          : step
            ? parseChecklistItems(step.checklist_items)
            : []

      if (checklist.length === 0) {
        return null
      }

      const completedCount = checklist.filter((_, index) =>
        taskCompletions.some(
          (completion) =>
            completion.batch_id === item.batch.id &&
            completion.log_date === today &&
            completion.task_key === getPlanTaskKey(day, index, step),
        ),
      ).length

      return {
        batchId: item.batch.id,
        title: item.batch.title?.trim() || getSeedDisplayName(item, locale),
        checklist,
        completed: completedCount === checklist.length,
      }
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
    .slice(0, 4)

  return (
    <div className="page-grid">
      <section className="shell-panel overflow-hidden p-6 sm:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">{t("common.labels.today")}</p>
            <h2 className="text-4xl sm:text-5xl">{t("dashboard.title")}</h2>
            <p className="text-base leading-7 text-muted-foreground">{t("dashboard.intro")}</p>
          </div>
          <Button asChild size="lg" className="rounded-2xl">
            <Link to="/tracker">
              <Plus className="size-4" />
              {t("dashboard.createBatchCta")}
            </Link>
          </Button>
        </div>
      </section>

      {seedsError || trackerError ? (
        <Card className="shell-panel">
          <CardHeader>
            <CardTitle>{t("dashboard.errorTitle")}</CardTitle>
            <CardDescription>{seedsError || trackerError}</CardDescription>
          </CardHeader>
        </Card>
      ) : null}

      <section className="grid gap-4 lg:grid-cols-3 xl:grid-cols-4">
        {(seedsLoading ? [] : seeds).map((seed) => (
          <SeedSpotlightCard key={seed.seedType.id} seed={seed} />
        ))}
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <Card className="shell-panel">
          <CardHeader>
            <CardTitle>{t("dashboard.todayCardTitle")}</CardTitle>
            <CardDescription>{t("dashboard.todayCardBody")}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {trackerLoading ? (
              <p className="text-sm text-muted-foreground">{t("common.loading")}</p>
            ) : todaysTasks.length > 0 ? (
              todaysTasks.map((task) => (
                <div key={task.batchId} className="rounded-2xl bg-secondary/70 p-4">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <div className="font-semibold">{task.title}</div>
                    {task.completed ? <Badge>{t("dashboard.taskDone")}</Badge> : null}
                  </div>
                  <ul className="grid gap-2">
                    {task.checklist.map((item) => (
                      <li key={item} className="text-sm text-muted-foreground">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">{t("dashboard.noTasks")}</p>
            )}
          </CardContent>
        </Card>

        <Card className="shell-panel">
          <CardHeader>
            <CardTitle>{t("dashboard.activeBatchesTitle")}</CardTitle>
            <CardDescription>{t("dashboard.activeBatchesBody")}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {trackerLoading ? (
              <p className="text-sm text-muted-foreground">{t("common.loading")}</p>
            ) : activeBatches.length > 0 ? (
              activeBatches.slice(0, 3).map((item) => (
                <div key={item.batch.id} className="rounded-2xl bg-white/70 p-4">
                  <div className="mb-2 flex items-center justify-between gap-2 font-semibold">
                    <span>{item.batch.title?.trim() || getSeedDisplayName(item, locale)}</span>
                    <Badge>{t("dashboard.dayCount", { day: getBatchDay(item.batch) })}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {t("dashboard.batchCounts", {
                      containers: item.batch.container_count,
                      total: item.batch.container_count * item.batch.seeds_per_container,
                    })}
                  </p>
                </div>
              ))
            ) : (
              <div className="rounded-2xl bg-white/70 p-4">
                <div className="mb-2 flex items-center gap-2 font-semibold">
                  <Sprout className="size-4" />
                  {t("dashboard.noBatchesTitle")}
                </div>
                <p className="text-sm text-muted-foreground">{t("dashboard.noBatchesBody")}</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="shell-panel">
          <CardHeader>
            <CardTitle>{t("dashboard.shortcutsTitle")}</CardTitle>
            <CardDescription>{t("dashboard.shortcutsBody")}</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3">
            {[
              { to: "/plans", icon: CalendarRange, label: t("dashboard.shortcutPlans") },
              { to: "/troubleshooting", icon: Bug, label: t("dashboard.shortcutTroubleshooting") },
              { to: "/tracker", icon: ArrowUpRight, label: t("dashboard.shortcutTracker") },
            ].map((item) => (
              <Button key={item.to} asChild variant="outline" className="justify-between rounded-2xl bg-white/80">
                <Link to={item.to}>
                  <span className="inline-flex items-center gap-2">
                    <item.icon className="size-4" />
                    {item.label}
                  </span>
                  <ArrowUpRight className="size-4" />
                </Link>
              </Button>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
