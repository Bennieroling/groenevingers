import { AppInstallBanner } from "@/components/app/app-install-banner"
import { AppStatusBanner } from "@/components/app/app-status-banner"
import { Leaf } from "lucide-react"
import { Outlet } from "react-router-dom"
import { useTranslation } from "react-i18next"

import { BottomNav, DesktopNav } from "@/components/layout/bottom-nav"
import { LanguageSwitcher } from "@/components/language-switcher"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/hooks/use-auth"

export function AppShell() {
  const { t } = useTranslation(["common"])
  const { profile } = useAuth()

  return (
    <>
      <div className="app-frame">
        <header className="shell-panel sticky top-4 z-10 mb-5 flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <div className="rounded-2xl bg-secondary p-3 text-secondary-foreground">
              <Leaf className="size-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">{t("common.status.scaffold")}</p>
              <h1 className="truncate text-xl">{t("common.appName")}</h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {profile?.display_name ? <Badge className="hidden lg:inline-flex">{profile.display_name}</Badge> : null}
            <Badge className="hidden md:inline-flex">{t("common.status.ready")}</Badge>
            <DesktopNav />
            <LanguageSwitcher />
          </div>
        </header>

        <main className="flex-1 pb-4">
          <AppInstallBanner />
          <AppStatusBanner />
          <Outlet />
        </main>
      </div>
      <BottomNav />
    </>
  )
}
