import { Navigate, Outlet } from "react-router-dom"
import { useAuthStore } from "@/features/auth/store/auth-store"

export function GuestOnlyRoute() {
  const user = useAuthStore((s) => s.user)
  const isHydrating = useAuthStore((s) => s.isHydrating)

  if (isHydrating) return null

  if (user) {
    return <Navigate to="/dashboard" replace />
  }

  return <Outlet />
}
