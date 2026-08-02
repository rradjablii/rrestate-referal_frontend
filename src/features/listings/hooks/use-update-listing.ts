import { useMutation, useQueryClient } from "@tanstack/react-query"
import { listingsApi } from "@/features/listings/api/listings.api"
import { useAuthStore } from "@/features/auth/store/auth-store"
import type { UpdateListingRequestDto } from "@/features/listings/types/listing.types"

export function useUpdateListing(id: string) {
  const accessToken = useAuthStore((s) => s.accessToken)
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (patch: UpdateListingRequestDto) =>
      listingsApi.update(accessToken ?? "", id, patch),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["listings"] })
    },
  })
}
