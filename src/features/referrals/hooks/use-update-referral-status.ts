import { useMutation, useQueryClient } from "@tanstack/react-query"
import { referralsApi } from "@/features/referrals/api/referrals.api"
import { useAuthStore } from "@/features/auth/store/auth-store"
import type { UpdateReferralStatusRequestDto } from "@/features/referrals/types/referral.types"

export function useUpdateReferralStatus(referralId: string) {
  const accessToken = useAuthStore((s) => s.accessToken)
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: UpdateReferralStatusRequestDto) =>
      referralsApi.updateStatus(accessToken ?? "", referralId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["referrals"] })
      queryClient.invalidateQueries({ queryKey: ["listings"] })
    },
  })
}
