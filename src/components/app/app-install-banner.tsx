import { Download, Share, X } from "lucide-react"
import { useTranslation } from "react-i18next"

import { Button } from "@/components/ui/button"
import { useInstallPrompt } from "@/hooks/use-install-prompt"

export function AppInstallBanner() {
  const { t } = useTranslation(["common"])
  const { canPrompt, isInstalled, isIosManualInstall, isDismissed, promptInstall, dismissPrompt } = useInstallPrompt()

  if (isInstalled || isDismissed || (!canPrompt && !isIosManualInstall)) {
    return null
  }

  return (
    <div className="shell-panel mb-4 flex flex-col gap-3 rounded-[1.75rem] bg-white/80 p-4 md:flex-row md:items-center md:justify-between">
      <div className="space-y-1">
        <p className="text-sm font-semibold">{t("common.install.title")}</p>
        <p className="text-sm text-muted-foreground">
          {canPrompt ? t("common.install.body") : t("common.install.iosBody")}
        </p>
      </div>

      <div className="flex items-center gap-2">
        {canPrompt ? (
          <Button className="rounded-2xl" onClick={() => void promptInstall()}>
            <Download className="size-4" />
            {t("common.install.cta")}
          </Button>
        ) : (
          <div className="rounded-2xl bg-secondary/60 px-3 py-2 text-sm text-secondary-foreground">
            <span className="inline-flex items-center gap-2">
              <Share className="size-4" />
              {t("common.install.iosSteps")}
            </span>
          </div>
        )}
        <Button variant="ghost" size="icon" className="rounded-2xl" onClick={dismissPrompt}>
          <X className="size-4" />
        </Button>
      </div>
    </div>
  )
}
