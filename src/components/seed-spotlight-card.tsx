import { ArrowRight, Thermometer, Timer } from "lucide-react"
import { Link } from "react-router-dom"
import { useTranslation } from "react-i18next"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import type { LocalizedSeed } from "@/types/domain"

export function SeedSpotlightCard({ seed }: { seed: LocalizedSeed }) {
  const { t } = useTranslation(["common"])
  const Icon = seed.visual.icon
  const temperature = `${seed.seedType.ideal_temp_c_min ?? "?"}-${seed.seedType.ideal_temp_c_max ?? "?"}°C`
  const germination = `${seed.seedType.germination_days_min ?? "?"}-${seed.seedType.germination_days_max ?? "?"}`

  return (
    <Card className={`garden-glow overflow-hidden bg-gradient-to-br ${seed.visual.accentClassName}`}>
      <CardContent className="space-y-5 p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-2">
            <Badge>{t(`common.difficulty.${seed.seedType.difficulty}`)}</Badge>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-foreground/55">{seed.seedType.slug}</p>
              <h3 className="text-2xl">{seed.seedType.name_en === seed.seedType.name_es ? seed.seedType.name_en : seed.guide.locale === "es" ? seed.seedType.name_es : seed.seedType.name_en}</h3>
            </div>
          </div>
          <div className="rounded-2xl bg-white/70 p-3">
            <Icon className="size-6" />
          </div>
        </div>

        <p className="text-sm leading-6 text-foreground/72">{seed.guide.overview}</p>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-2xl bg-white/70 p-3">
            <div className="mb-2 flex items-center gap-2 font-medium">
              <Thermometer className="size-4" />
              {t("common.labels.temperature")}
            </div>
            <p className="text-foreground/70">{temperature}</p>
          </div>
          <div className="rounded-2xl bg-white/70 p-3">
            <div className="mb-2 flex items-center gap-2 font-medium">
              <Timer className="size-4" />
              {t("common.labels.germination")}
            </div>
            <p className="text-foreground/70">{germination} days</p>
          </div>
        </div>

        <Button asChild variant="outline" className="w-full justify-between rounded-2xl bg-white/80">
          <Link to={`/guides/${seed.seedType.slug}`}>
            {t("common.actions.open")}
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}
