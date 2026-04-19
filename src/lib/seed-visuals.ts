import { Apple, Flame, Flower2, Sprout } from "lucide-react"

import type { SeedSlug, SeedVisual } from "@/types/app"

export const seedVisualMap: Record<SeedSlug, SeedVisual> = {
  aloe: {
    slug: "aloe",
    icon: Sprout,
    accentClassName: "from-emerald-100 via-lime-50 to-amber-50 text-emerald-900",
  },
  "french-lavender": {
    slug: "french-lavender",
    icon: Flower2,
    accentClassName: "from-orange-100 via-rose-50 to-amber-50 text-amber-950",
  },
  "carolina-reaper": {
    slug: "carolina-reaper",
    icon: Flame,
    accentClassName: "from-rose-100 via-orange-50 to-amber-50 text-rose-950",
  },
  "cherry-tomatoes": {
    slug: "cherry-tomatoes",
    icon: Apple,
    accentClassName: "from-red-100 via-amber-50 to-lime-50 text-red-950",
  },
}
