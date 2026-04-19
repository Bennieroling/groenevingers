import { CloudOff } from "lucide-react"
import { useTranslation } from "react-i18next"

import { useOnlineStatus } from "@/hooks/use-online-status"

export function AppStatusBanner() {
  const { t } = useTranslation(["common"])
  const isOnline = useOnlineStatus()

  if (isOnline) {
    return null
  }

  return (
    <div className="shell-panel mb-4 flex items-center gap-3 rounded-[1.75rem] bg-amber-50/90 px-4 py-3 text-sm text-amber-950 transition">
      <CloudOff className="size-4" />
      <span>{t("common.network.offline")}</span>
    </div>
  )
}
