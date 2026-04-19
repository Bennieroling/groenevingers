import { useTranslation } from "react-i18next"

import { PageState } from "@/components/app/page-state"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useSeedCatalog } from "@/hooks/use-seed-catalog"
import { formatDayRange } from "@/lib/date"
import { parseChecklistItems } from "@/types/domain"

export function PlansPage() {
  const { t, i18n } = useTranslation(["plans", "common"])
  const locale = i18n.resolvedLanguage?.startsWith("es") ? "es" : "en"
  const { seeds, isLoading, error } = useSeedCatalog(locale)

  return (
    <div className="page-grid">
      <section className="shell-panel p-6 sm:p-8">
        <h2 className="text-4xl">{t("plans.title")}</h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-muted-foreground">{t("plans.intro")}</p>
      </section>

      {error ? <PageState title={t("plans.errorTitle")} body={error} /> : null}

      {isLoading ? (
        <PageState title={t("common.loading")} body={t("common.loadingRoute")} loading />
      ) : (
        <>
          <section className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
            <Card className="shell-panel">
              <CardHeader>
                <CardTitle>{t("plans.sharedSetupTitle")}</CardTitle>
                <CardDescription>{t("plans.sharedSetupBody")}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="grid gap-2">
                  {Array.from({ length: 7 }, (_, index) => (
                    <li key={index} className="rounded-2xl bg-secondary/55 px-3 py-2 text-sm">
                      {t(`plans.sharedSetupItems.${index}`)}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="shell-panel">
              <CardHeader>
                <CardTitle>{t("plans.dailyChecklistTitle")}</CardTitle>
                <CardDescription>{t("plans.dailyChecklistBody")}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="grid gap-2">
                  {Array.from({ length: 5 }, (_, index) => (
                    <li key={index} className="rounded-2xl bg-secondary/55 px-3 py-2 text-sm">
                      {t(`plans.dailyChecklistItems.${index}`)}
                    </li>
                  ))}
                </ul>
                <div className="grid gap-2">
                  {Array.from({ length: 3 }, (_, index) => (
                    <div key={index} className="rounded-2xl bg-white/75 px-3 py-2 text-sm text-muted-foreground">
                      {t(`plans.afterSproutsItems.${index}`)}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </section>

          <Card className="shell-panel">
            <CardHeader>
              <CardTitle>{t("plans.proTipsTitle")}</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-2 md:grid-cols-2">
              {Array.from({ length: 4 }, (_, index) => (
                <div key={index} className="rounded-2xl bg-white/75 px-3 py-3 text-sm">
                  {t(`plans.proTipsItems.${index}`)}
                </div>
              ))}
            </CardContent>
          </Card>

          {seeds.map((seed) => (
            <section key={seed.seedType.id} id={seed.seedType.slug} className="page-grid">
              <Card className={`shell-panel overflow-hidden bg-gradient-to-br ${seed.visual.accentClassName}`}>
                <CardHeader>
                  <CardTitle className="text-3xl">{locale === "es" ? seed.seedType.name_es : seed.seedType.name_en}</CardTitle>
                  <CardDescription className="text-foreground/75">{seed.guide.overview}</CardDescription>
                </CardHeader>
              </Card>

              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {seed.timelineSteps.map((step) => (
                  <Card key={step.id} className="shell-panel">
                    <CardHeader>
                      <CardTitle>{step.title}</CardTitle>
                      <CardDescription>{formatDayRange(step.day_start, step.day_end, locale)}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm leading-6 text-muted-foreground">{step.description}</p>
                      <ul className="grid gap-2">
                        {parseChecklistItems(step.checklist_items).map((item) => (
                          <li key={item} className="rounded-2xl bg-secondary/55 px-3 py-2 text-sm">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          ))}
        </>
      )}
    </div>
  )
}
