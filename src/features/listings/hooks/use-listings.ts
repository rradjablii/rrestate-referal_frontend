import { useQuery } from "@tanstack/react-query"
import { listingsApi } from "@/features/listings/api/listings.api"
import { useAuthStore } from "@/features/auth/store/auth-store"
import type { ListListingsQuery } from "@/features/listings/types/listing.types"

export function useListings(query: ListListingsQuery) {
  const accessToken = useAuthStore((s) => s.accessToken)

  return useQuery({
    queryKey: ["listings", query],
    queryFn: () => listingsApi.list(accessToken ?? "", query),
    enabled: !!accessToken,
    placeholderData: (previous) => previous,
  })
}
