import { LogOut, Smartphone } from "lucide-react"
import { useState } from "react"
import { useTranslation } from "react-i18next"

import { LanguageSwitcher } from "@/components/language-switcher"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuth } from "@/hooks/use-auth"

export function SettingsPage() {
  const { t } = useTranslation(["settings"])
  const { signOut } = useAuth()
  const [isSigningOut, setIsSigningOut] = useState(false)

  async function handleSignOut() {
    setIsSigningOut(true)

    try {
      await signOut()
    } finally {
      setIsSigningOut(false)
    }
  }

  return (
    <div className="page-grid">
      <section className="shell-panel p-6 sm:p-8">
        <h2 className="text-4xl">{t("settings.title")}</h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-muted-foreground">{t("settings.intro")}</p>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <Card className="shell-panel">
          <CardHeader>
            <CardTitle>{t("settings.languageTitle")}</CardTitle>
            <CardDescription>{t("settings.languageBody")}</CardDescription>
          </CardHeader>
          <CardContent>
            <LanguageSwitcher />
          </CardContent>
        </Card>

        <Card className="shell-panel">
          <CardHeader>
            <CardTitle>{t("settings.pwaTitle")}</CardTitle>
            <CardDescription>{t("settings.pwaBody")}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-[1.5rem] bg-secondary/60 p-4">
              <Smartphone className="mb-3 size-5 text-primary" />
              <p className="text-sm leading-6 text-muted-foreground">{t("settings.pwaHint")}</p>
            </div>
          </CardContent>
        </Card>
      </section>

      <Card className="shell-panel">
        <CardHeader>
          <CardTitle>{t("settings.signOut")}</CardTitle>
          <CardDescription>{t("settings.signOutHint")}</CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="outline" className="rounded-2xl" onClick={() => void handleSignOut()} disabled={isSigningOut}>
            <LogOut className="size-4" />
            {t("settings.signOut")}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
