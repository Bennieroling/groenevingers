import { useTranslation } from "react-i18next"

import { PageState } from "@/components/app/page-state"

export function RouteLoadingScreen() {
  const { t } = useTranslation(["common"])

  return (
    <div className="app-frame justify-center">
      <PageState title={t("common.loading")} body={t("common.loadingRoute")} loading />
    </div>
  )
}
