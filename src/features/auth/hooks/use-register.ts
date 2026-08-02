import { useMutation } from "@tanstack/react-query"
import { authApi } from "@/features/auth/api/auth.api"
import { useAuthStore } from "@/features/auth/store/auth-store"
import type { RegisterRequestDto } from "@/features/auth/types/auth.types"

export function useRegister() {
  const setSession = useAuthStore((s) => s.setSession)

  return useMutation({
    mutationFn: (payload: RegisterRequestDto) => authApi.register(payload),
    onSuccess: (data) => {
      setSession(data.user, data.accessToken)
    },
  })
}
