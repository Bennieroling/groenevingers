import { Link } from "react-router-dom"
import { useTranslation } from "react-i18next"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function NotFoundPage() {
  const { t } = useTranslation(["notFound"])

  return (
    <div className="app-frame justify-center">
      <Card className="shell-panel mx-auto max-w-lg">
        <CardHeader>
          <CardTitle>{t("notFound.title")}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground">{t("notFound.body")}</p>
          <Button asChild className="rounded-2xl">
            <Link to="/">{t("notFound.cta")}</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
