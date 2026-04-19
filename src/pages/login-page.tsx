import { LoaderCircle, LockKeyhole, Sprout, Waves } from "lucide-react"
import { useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { useTranslation } from "react-i18next"

import { useAuth } from "@/hooks/use-auth"
import { LanguageSwitcher } from "@/components/language-switcher"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { isSharedLoginConfigured, isSupabaseConfigured } from "@/lib/env"

export function LoginPage() {
  const { t } = useTranslation(["auth", "common"])
  const { signInShared, sharedLoginLabel } = useAuth()
  const [username, setUsername] = useState(sharedLoginLabel)
  const [password, setPassword] = useState("")
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  const from = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname ?? "/"

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setErrorMessage(null)
    setIsSubmitting(true)

    try {
      await signInShared({ username, password })
      navigate(from, { replace: true })
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : t("auth.genericError"))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="app-frame justify-center pb-10 pt-6">
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="space-y-5 px-2 pt-4">
          <LanguageSwitcher />
          <div className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.26em] text-muted-foreground">{t("auth.eyebrow")}</p>
            <h1 className="max-w-xl text-5xl leading-none sm:text-6xl">{t("auth.title")}</h1>
            <p className="max-w-xl text-base leading-7 text-muted-foreground">{t("auth.body")}</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="shell-panel p-4">
              <Sprout className="mb-3 size-5 text-primary" />
              <p className="text-sm font-semibold">{t("common.labels.offline")}</p>
            </div>
            <div className="shell-panel p-4">
              <Waves className="mb-3 size-5 text-primary" />
              <p className="text-sm font-semibold">EN / ES</p>
            </div>
            <div className="shell-panel p-4">
              <LockKeyhole className="mb-3 size-5 text-primary" />
              <p className="text-sm font-semibold">Supabase Auth</p>
            </div>
          </div>
        </section>

        <Card className="shell-panel overflow-hidden">
          <CardContent className="space-y-5 p-6 sm:p-8">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">
                {isSupabaseConfigured && isSharedLoginConfigured ? t("auth.envReady") : t("auth.envMissing")}
              </p>
              <p className="text-sm text-muted-foreground">{t("auth.helper")}</p>
            </div>

            <form className="space-y-5" onSubmit={handleSubmit}>
              <label className="space-y-2">
                <span className="text-sm font-semibold">{t("auth.usernameLabel")}</span>
                <Input
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                  placeholder={sharedLoginLabel}
                  autoComplete="username"
                  disabled={!isSupabaseConfigured || !isSharedLoginConfigured || isSubmitting}
                />
              </label>

              <label className="space-y-2">
                <span className="text-sm font-semibold">{t("auth.passwordLabel")}</span>
                <Input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder={t("auth.passwordPlaceholder")}
                  autoComplete="current-password"
                  disabled={!isSupabaseConfigured || !isSharedLoginConfigured || isSubmitting}
                />
              </label>

              {errorMessage ? (
                <div className="rounded-2xl border border-destructive/20 bg-destructive/8 px-4 py-3 text-sm text-destructive">
                  {errorMessage}
                </div>
              ) : null}

              <Button
                type="submit"
                className="w-full rounded-2xl"
                disabled={!isSupabaseConfigured || !isSharedLoginConfigured || isSubmitting || password.length === 0}
              >
                {isSubmitting ? <LoaderCircle className="size-4 animate-spin" /> : null}
                {isSubmitting ? t("auth.submitting") : t("auth.submitCta")}
              </Button>
            </form>

            <div className="rounded-2xl bg-secondary/55 px-4 py-3 text-sm text-muted-foreground">{t("auth.helper")}</div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
