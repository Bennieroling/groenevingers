import { AlertTriangle } from "lucide-react"
import { Link } from "react-router-dom"
import { useTranslation } from "react-i18next"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useSeedCatalog } from "@/hooks/use-seed-catalog"

const issueKeys = [
  "nothing_grows",
  "mold_on_soil",
  "weak_seedlings",
  "yellow_leaves",
  "bad_smell_rot",
  "too_wet",
  "too_dry",
  "transplant_timing",
] as const

export function TroubleshootingPage() {
  const { t, i18n } = useTranslation(["troubleshooting", "common"])
  const locale = i18n.resolvedLanguage?.startsWith("es") ? "es" : "en"
  const { seeds, isLoading } = useSeedCatalog(locale)

  return (
    <div className="page-grid">
      <section className="shell-panel p-6 sm:p-8">
        <h2 className="text-4xl">{t("troubleshooting.title")}</h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-muted-foreground">{t("troubleshooting.intro")}</p>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {issueKeys.map((issue) => (
          <Card key={issue} className="shell-panel">
            <CardHeader>
              <CardTitle className="text-2xl">{t(`troubleshooting.issueCards.${issue}.title`)}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-[1.5rem] bg-secondary/60 p-4">
                <AlertTriangle className="mb-3 size-5 text-primary" />
                <p className="text-sm leading-6 text-muted-foreground">{t(`troubleshooting.issueCards.${issue}.body`)}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>

      <Card className="shell-panel">
        <CardHeader>
          <CardTitle>{t("troubleshooting.seedSpecificTitle")}</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {(isLoading ? [] : seeds).map((seed) => (
            <div key={seed.seedType.id} className="rounded-[1.5rem] bg-white/75 p-4">
              <h3 className="font-display text-2xl">{locale === "es" ? seed.seedType.name_es : seed.seedType.name_en}</h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{seed.guide.troubleshooting}</p>
              <Button asChild variant="outline" className="mt-4 rounded-2xl bg-white/80">
                <Link to={`/guides/${seed.seedType.slug}`}>{t("common.actions.open")}</Link>
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
