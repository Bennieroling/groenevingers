import type { LucideIcon } from "lucide-react"

export type SeedSlug = "aloe" | "french-lavender" | "carolina-reaper" | "cherry-tomatoes"

export type SeedVisual = {
  slug: SeedSlug
  icon: LucideIcon
  accentClassName: string
}
