import { BookOpen, Bug, House, Settings2, Sprout } from "lucide-react"
import { NavLink } from "react-router-dom"
import { useTranslation } from "react-i18next"

import { cn } from "@/lib/utils"

type NavItem = {
  to: string
  label: string
  icon: typeof House
  end?: boolean
}

const items: NavItem[] = [
  { to: "/", label: "nav.home", icon: House, end: true },
  { to: "/guides", label: "nav.guides", icon: BookOpen },
  { to: "/plans", label: "nav.plans", icon: Sprout },
  { to: "/tracker", label: "nav.tracker", icon: Sprout },
  { to: "/settings", label: "nav.settings", icon: Settings2 },
]

export function BottomNav() {
  const { t } = useTranslation(["nav"])

  return (
    <nav className="shell-panel fixed inset-x-4 bottom-4 z-20 mx-auto max-w-xl p-2 md:hidden" aria-label="Primary">
      <ul className="grid grid-cols-5 gap-1">
        {items.map((item) => {
          const Icon = item.icon

          return (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    "flex min-h-16 flex-col items-center justify-center rounded-[1.25rem] text-[11px] font-semibold text-muted-foreground transition",
                    isActive && "bg-white text-foreground shadow-md",
                  )
                }
              >
                <Icon className="mb-1 size-4" />
                {t(item.label)}
              </NavLink>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export function DesktopNav() {
  const { t } = useTranslation(["nav"])

  return (
    <nav className="hidden items-center gap-2 md:flex" aria-label="Primary">
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          className={({ isActive }) =>
            cn(
              "rounded-full px-4 py-2 text-sm font-semibold text-muted-foreground transition hover:bg-white/70 hover:text-foreground",
              isActive && "bg-white text-foreground shadow-sm",
            )
          }
        >
          {t(item.label)}
        </NavLink>
      ))}
      <NavLink
        to="/troubleshooting"
        className={({ isActive }) =>
          cn(
            "rounded-full px-4 py-2 text-sm font-semibold text-muted-foreground transition hover:bg-white/70 hover:text-foreground",
            isActive && "bg-white text-foreground shadow-sm",
          )
        }
      >
        <span className="inline-flex items-center gap-2">
          <Bug className="size-4" />
          {t("nav.troubleshooting")}
        </span>
      </NavLink>
    </nav>
  )
}
