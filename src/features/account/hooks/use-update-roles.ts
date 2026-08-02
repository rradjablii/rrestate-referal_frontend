import { useMutation } from "@tanstack/react-query"
import { accountApi } from "@/features/account/api/account.api"
import { useAuthStore } from "@/features/auth/store/auth-store"
import type { Role } from "@/features/auth/types/auth.types"

export function useUpdateRoles() {
  const accessToken = useAuthStore((s) => s.accessToken)
  const setSession = useAuthStore((s) => s.setSession)

  return useMutation({
    mutationFn: (roles: Role[]) =>
      accountApi.updateRoles(accessToken ?? "", roles),
    onSuccess: (user) => {
      setSession(user, accessToken ?? "")
    },
  })
}
