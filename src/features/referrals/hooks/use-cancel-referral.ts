import { useMutation, useQueryClient } from "@tanstack/react-query"
import { referralsApi } from "@/features/referrals/api/referrals.api"
import { useAuthStore } from "@/features/auth/store/auth-store"

export function useCancelReferral() {
  const accessToken = useAuthStore((s) => s.accessToken)
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => referralsApi.cancel(accessToken ?? "", id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["referrals"] })
    },
  })
}
