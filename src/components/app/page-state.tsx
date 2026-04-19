import type { LucideIcon } from "lucide-react"
import { LoaderCircle, Sprout } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

type PageStateProps = {
  title: string
  body?: string
  icon?: LucideIcon
  loading?: boolean
}

export function PageState({ title, body, icon: Icon = Sprout, loading = false }: PageStateProps) {
  const Visual = loading ? LoaderCircle : Icon

  return (
    <Card className="shell-panel">
      <CardHeader>
        <CardTitle className="flex items-center gap-3">
          <Visual className={`size-5 ${loading ? "animate-spin" : ""}`} />
          {title}
        </CardTitle>
      </CardHeader>
      {body ? (
        <CardContent>
          <p className="text-sm leading-6 text-muted-foreground">{body}</p>
        </CardContent>
      ) : null}
    </Card>
  )
}
