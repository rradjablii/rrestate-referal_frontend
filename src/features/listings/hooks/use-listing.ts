import { useQuery } from "@tanstack/react-query"
import { listingsApi } from "@/features/listings/api/listings.api"
import { useAuthStore } from "@/features/auth/store/auth-store"

export function useListing(id: string | undefined) {
  const accessToken = useAuthStore((s) => s.accessToken)

  return useQuery({
    queryKey: ["listings", "detail", id],
    queryFn: () => listingsApi.getById(accessToken ?? "", id ?? ""),
    enabled: !!accessToken && !!id,
  })
}
