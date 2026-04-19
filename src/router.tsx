import { createBrowserRouter } from "react-router-dom"

import { ProtectedRoute, PublicOnlyRoute } from "@/components/auth/auth-guard"
import { AppShell } from "@/components/layout/app-shell"

export const router = createBrowserRouter([
  {
    element: <PublicOnlyRoute />,
    children: [
      {
        path: "/login",
        lazy: async () => {
          const { LoginPage } = await import("@/pages/login-page")
          return { Component: LoginPage }
        },
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/",
        element: <AppShell />,
        children: [
          {
            index: true,
            lazy: async () => {
              const { DashboardPage } = await import("@/pages/dashboard-page")
              return { Component: DashboardPage }
            },
          },
          {
            path: "guides",
            lazy: async () => {
              const { GuidesPage } = await import("@/pages/guides-page")
              return { Component: GuidesPage }
            },
          },
          {
            path: "guides/:seedSlug",
            lazy: async () => {
              const { GuideDetailPage } = await import("@/pages/guide-detail-page")
              return { Component: GuideDetailPage }
            },
          },
          {
            path: "plans",
            lazy: async () => {
              const { PlansPage } = await import("@/pages/plans-page")
              return { Component: PlansPage }
            },
          },
          {
            path: "tracker",
            lazy: async () => {
              const { TrackerPage } = await import("@/pages/tracker-page")
              return { Component: TrackerPage }
            },
          },
          {
            path: "troubleshooting",
            lazy: async () => {
              const { TroubleshootingPage } = await import("@/pages/troubleshooting-page")
              return { Component: TroubleshootingPage }
            },
          },
          {
            path: "settings",
            lazy: async () => {
              const { SettingsPage } = await import("@/pages/settings-page")
              return { Component: SettingsPage }
            },
          },
        ],
      },
    ],
  },
  {
    path: "*",
    lazy: async () => {
      const { NotFoundPage } = await import("@/pages/not-found-page")
      return { Component: NotFoundPage }
    },
  },
])
