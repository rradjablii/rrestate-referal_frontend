import { useQuery } from "@tanstack/react-query"
import { useEffect } from "react"
import { authApi } from "@/features/auth/api/auth.api"
import { useAuthStore } from "@/features/auth/store/auth-store"

// Re-validates the persisted session against the "server" on app load.
export function useCurrentUserSync() {
  const accessToken = useAuthStore((s) => s.accessToken)
  const setSession = useAuthStore((s) => s.setSession)
  const clearSession = useAuthStore((s) => s.clearSession)
  const setHydrating = useAuthStore((s) => s.setHydrating)

  const query = useQuery({
    queryKey: ["auth", "me", accessToken],
    queryFn: () => authApi.me(accessToken ?? ""),
    enabled: !!accessToken,
    retry: false,
  })

  useEffect(() => {
    if (!accessToken) {
      setHydrating(false)
      return
    }
    if (query.data) {
      setSession(query.data.user, accessToken)
      setHydrating(false)
    }
    if (query.isError) {
      clearSession()
      setHydrating(false)
    }
  }, [accessToken, query.data, query.isError, setSession, clearSession, setHydrating])
}
