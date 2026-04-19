import { Navigate, Outlet, useLocation } from "react-router-dom"

import { PageState } from "@/components/app/page-state"
import { useAuth } from "@/hooks/use-auth"

function AuthLoadingState() {
  return (
    <div className="app-frame justify-center">
      <div className="mx-auto w-full max-w-md">
        <PageState title="Loading session" body="Restoring the latest authenticated session." loading />
      </div>
    </div>
  )
}

export function ProtectedRoute() {
  const { session, isLoading, isConfigured } = useAuth()
  const location = useLocation()

  if (isLoading) {
    return <AuthLoadingState />
  }

  if (!isConfigured || !session) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return <Outlet />
}

export function PublicOnlyRoute() {
  const { session, isLoading } = useAuth()

  if (isLoading) {
    return <AuthLoadingState />
  }

  if (session) {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}
