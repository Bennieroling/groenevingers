import { ArrowLeft, CalendarRange, CircleAlert, Droplets, Sprout, SunMedium, Thermometer, Timer } from "lucide-react"
import { Link, useParams } from "react-router-dom"
import { useTranslation } from "react-i18next"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useSeedCatalog } from "@/hooks/use-seed-catalog"
import { formatDayRange } from "@/lib/date"
import { parseChecklistItems } from "@/types/domain"
import type { SeedSlug } from "@/types/app"

export function GuideDetailPage() {
  const { t, i18n } = useTranslation(["guide", "common"])
  const { seedSlug } = useParams()
  const locale = i18n.resolvedLanguage?.startsWith("es") ? "es" : "en"
  const { seeds, isLoading } = useSeedCatalog(locale)
  const seed = seeds.find((item) => item.seedType.slug === seedSlug)

  if (isLoading) {
    return (
      <div className="shell-panel p-6">
        <p className="text-sm text-muted-foreground">{t("common.loading")}</p>
      </div>
    )
  }

  if (!seed) {
    return (
      <div className="shell-panel p-6">
        <p className="text-sm text-muted-foreground">{t("guide.notFound")}</p>
      </div>
    )
  }

  const Icon = seed.visual.icon

  return (
    <div className="page-grid">
      <section className={`shell-panel overflow-hidden bg-gradient-to-br ${seed.visual.accentClassName} p-6 sm:p-8`}>
        <Button asChild variant="ghost" className="mb-6 rounded-2xl">
          <Link to="/guides">
            <ArrowLeft className="size-4" />
            {t("common.actions.explore")}
          </Link>
        </Button>

        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-4">
            <div className="inline-flex rounded-3xl bg-white/70 p-4">
              <Icon className="size-8" />
            </div>
            <div className="space-y-3">
              <Badge>{t(`common.difficulty.${seed.seedType.difficulty}`)}</Badge>
              <h2 className="text-5xl">{locale === "es" ? seed.seedType.name_es : seed.seedType.name_en}</h2>
              <p className="max-w-2xl text-base leading-7 text-foreground/74">{seed.guide.overview}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-[1.5rem] bg-white/72 p-4">
              <div className="mb-2 flex items-center gap-2 font-semibold">
                <Thermometer className="size-4" />
                {t("common.labels.temperature")}
              </div>
              <p>{seed.guide.temperature}</p>
            </div>
            <div className="rounded-[1.5rem] bg-white/72 p-4">
              <div className="mb-2 flex items-center gap-2 font-semibold">
                <Timer className="size-4" />
                {t("common.labels.germination")}
              </div>
              <p>
                {seed.seedType.germination_days_min}-{seed.seedType.germination_days_max} {t("guide.days")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        {[
          { title: t("guide.cards.watering"), body: seed.guide.watering, icon: Droplets },
          { title: t("guide.cards.light"), body: seed.guide.light, icon: SunMedium },
          { title: t("guide.cards.sowing"), body: seed.guide.sowing, icon: Sprout },
          { title: t("guide.cards.germination"), body: seed.guide.germination, icon: Timer },
          { title: t("guide.cards.transplanting"), body: seed.guide.transplanting, icon: CalendarRange },
          { title: t("guide.cards.mistakes"), body: seed.guide.mistakes, icon: CircleAlert },
        ].map((section) => (
          <Card key={section.title} className="shell-panel">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-2xl">
                <section.icon className="size-5" />
                {section.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-6 text-muted-foreground">{section.body}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <Card className="shell-panel">
          <CardHeader>
            <CardTitle>{t("guide.sections.timeline")}</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3">
            {seed.timelineSteps.map((step) => (
              <div key={step.id} className="rounded-[1.5rem] bg-secondary/60 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                  {formatDayRange(step.day_start, step.day_end, locale)}
                </p>
                <p className="mt-2 font-semibold">{step.title}</p>
                <p className="mt-2 text-sm leading-6 text-foreground/75">{step.description}</p>
                <ul className="mt-3 grid gap-2">
                  {parseChecklistItems(step.checklist_items).map((item) => (
                    <li key={item} className="rounded-2xl bg-white/70 px-3 py-2 text-sm">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="shell-panel">
          <CardHeader>
            <CardTitle>{t("guide.troubleTitle")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-[1.5rem] bg-white/80 p-4">
              <div className="mb-2 flex items-center gap-2 font-semibold">
                <CircleAlert className="size-4" />
                {t("guide.troubleshootingHeadline")}
              </div>
              <p className="text-sm leading-6 text-muted-foreground">{seed.guide.troubleshooting}</p>
            </div>
            <Button asChild variant="outline" className="w-full rounded-2xl bg-white/80">
              <Link to={`/plans#${seed.seedType.slug as SeedSlug}`}>{t("guide.viewPlanCta")}</Link>
            </Button>
            <Button asChild className="w-full rounded-2xl">
              <Link to="/tracker">{t("guide.viewTrackerCta")}</Link>
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
