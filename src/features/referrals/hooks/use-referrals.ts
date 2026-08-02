import { useQuery } from "@tanstack/react-query"
import { referralsApi } from "@/features/referrals/api/referrals.api"
import { useAuthStore } from "@/features/auth/store/auth-store"
import type { ListReferralsQuery } from "@/features/referrals/types/referral.types"

export function useReferrals(query: ListReferralsQuery) {
  const accessToken = useAuthStore((s) => s.accessToken)

  return useQuery({
    queryKey: ["referrals", query],
    queryFn: () => referralsApi.list(accessToken ?? "", query),
    enabled: !!accessToken,
  })
}
