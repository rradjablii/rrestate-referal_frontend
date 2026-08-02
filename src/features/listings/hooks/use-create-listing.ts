import { useMutation, useQueryClient } from "@tanstack/react-query"
import { listingsApi } from "@/features/listings/api/listings.api"
import { useAuthStore } from "@/features/auth/store/auth-store"
import type { CreateListingRequestDto } from "@/features/listings/types/listing.types"

export function useCreateListing() {
  const accessToken = useAuthStore((s) => s.accessToken)
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: CreateListingRequestDto) =>
      listingsApi.create(accessToken ?? "", payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["listings"] })
    },
  })
}
