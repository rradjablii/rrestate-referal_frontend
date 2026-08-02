import { useMutation } from "@tanstack/react-query"
import { authApi } from "@/features/auth/api/auth.api"
import { useAuthStore } from "@/features/auth/store/auth-store"

export function useLogout() {
  const accessToken = useAuthStore((s) => s.accessToken)
  const clearSession = useAuthStore((s) => s.clearSession)

  return useMutation({
    mutationFn: () => authApi.logout(accessToken ?? ""),
    onSettled: () => {
      clearSession()
    },
  })
}
