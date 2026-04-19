import { useTranslation } from "react-i18next"

import { PageState } from "@/components/app/page-state"
import { SeedSpotlightCard } from "@/components/seed-spotlight-card"
import { useSeedCatalog } from "@/hooks/use-seed-catalog"

export function GuidesPage() {
  const { t, i18n } = useTranslation(["guide", "common"])
  const locale = i18n.resolvedLanguage?.startsWith("es") ? "es" : "en"
  const { seeds, isLoading, error } = useSeedCatalog(locale)

  return (
    <div className="page-grid">
      <section className="shell-panel p-6 sm:p-8">
        <h2 className="text-4xl">{t("guide.title")}</h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-muted-foreground">{t("guide.intro")}</p>
      </section>

      {error ? <PageState title={t("guide.errorTitle")} body={error} /> : null}

      {isLoading ? <PageState title={t("common.loading")} body={t("common.loadingRoute")} loading /> : null}

      <section className="grid gap-4 lg:grid-cols-3 xl:grid-cols-4">
        {(isLoading ? [] : seeds).map((seed) => (
          <SeedSpotlightCard key={seed.seedType.id} seed={seed} />
        ))}
      </section>
    </div>
  )
}
