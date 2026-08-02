import { useMutation, useQueryClient } from "@tanstack/react-query"
import { referralsApi } from "@/features/referrals/api/referrals.api"
import { useAuthStore } from "@/features/auth/store/auth-store"
import type { SubmitBuyerRequestDto } from "@/features/referrals/types/referral.types"

export function useSubmitBuyer(referralId: string) {
  const accessToken = useAuthStore((s) => s.accessToken)
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: SubmitBuyerRequestDto) =>
      referralsApi.submitBuyer(accessToken ?? "", referralId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["referrals"] })
    },
  })
}
