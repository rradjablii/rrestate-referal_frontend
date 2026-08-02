import { useMutation } from "@tanstack/react-query"
import { accountApi } from "@/features/account/api/account.api"
import { useAuthStore } from "@/features/auth/store/auth-store"

export function useSendVerification() {
  const accessToken = useAuthStore((s) => s.accessToken)

  return useMutation({
    mutationFn: () => accountApi.sendVerification(accessToken ?? ""),
  })
}
