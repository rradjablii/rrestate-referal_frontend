import { useMutation, useQueryClient } from "@tanstack/react-query"
import { referralsApi } from "@/features/referrals/api/referrals.api"
import { useAuthStore } from "@/features/auth/store/auth-store"

export function usePromoteListing() {
  const accessToken = useAuthStore((s) => s.accessToken)
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (listingId: string) =>
      referralsApi.create(accessToken ?? "", { listingId }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["referrals"] })
    },
  })
}
