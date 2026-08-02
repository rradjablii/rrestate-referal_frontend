import { useMutation } from "@tanstack/react-query"
import { authApi } from "@/features/auth/api/auth.api"
import { useAuthStore } from "@/features/auth/store/auth-store"
import type { LoginRequestDto } from "@/features/auth/types/auth.types"

export function useLogin() {
  const setSession = useAuthStore((s) => s.setSession)

  return useMutation({
    mutationFn: (payload: LoginRequestDto) => authApi.login(payload),
    onSuccess: (data) => {
      setSession(data.user, data.accessToken)
    },
  })
}
