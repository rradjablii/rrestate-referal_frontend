import { useMutation, useQueryClient } from "@tanstack/react-query"
import { listingsApi } from "@/features/listings/api/listings.api"
import { useAuthStore } from "@/features/auth/store/auth-store"

export function useDeleteListing() {
  const accessToken = useAuthStore((s) => s.accessToken)
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => listingsApi.remove(accessToken ?? "", id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["listings"] })
    },
  })
}
