import { useTranslation } from "react-i18next"

import { Button } from "@/components/ui/button"
import { useAuth } from "@/hooks/use-auth"
import { cn } from "@/lib/utils"

export function LanguageSwitcher({ className }: { className?: string }) {
  const { i18n, t } = useTranslation(["common"])
  const { session, updatePreferredLanguage } = useAuth()

  async function handleLanguageChange(language: "en" | "es") {
    await i18n.changeLanguage(language)

    if (!session) {
      return
    }

    await updatePreferredLanguage(language)
  }

  return (
    <div className={cn("inline-flex items-center gap-1 rounded-full bg-white/80 p-1 shadow-sm", className)}>
      <span className="sr-only">{t("common.language.label")}</span>
      {(["en", "es"] as const).map((language) => {
        const active = i18n.resolvedLanguage === language

        return (
          <Button
            key={language}
            type="button"
            size="sm"
            variant={active ? "default" : "ghost"}
            className="min-w-11 rounded-full"
            onClick={() => {
              void handleLanguageChange(language)
            }}
          >
            {t(`common.language.${language}`)}
          </Button>
        )
      })}
    </div>
  )
}
