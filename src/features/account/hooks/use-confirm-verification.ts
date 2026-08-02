import { useMutation } from "@tanstack/react-query"
import { accountApi } from "@/features/account/api/account.api"
import { useAuthStore } from "@/features/auth/store/auth-store"

export function useConfirmVerification() {
  const accessToken = useAuthStore((s) => s.accessToken)
  const setSession = useAuthStore((s) => s.setSession)

  return useMutation({
    mutationFn: () => accountApi.confirmVerification(accessToken ?? ""),
    onSuccess: (user) => {
      setSession(user, accessToken ?? "")
    },
  })
}
