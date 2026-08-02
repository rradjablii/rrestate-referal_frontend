import { useQuery } from "@tanstack/react-query"
import { earningsApi } from "@/features/earnings/api/earnings.api"
import { useAuthStore } from "@/features/auth/store/auth-store"

export function useEarningsSummary() {
  const accessToken = useAuthStore((s) => s.accessToken)

  return useQuery({
    queryKey: ["earnings", "summary"],
    queryFn: () => earningsApi.summary(accessToken ?? ""),
    enabled: !!accessToken,
  })
}
