import { useMutation, useQueryClient } from "@tanstack/react-query"
import { notificationsApi } from "@/features/notifications/api/notifications.api"
import { useAuthStore } from "@/features/auth/store/auth-store"

export function useMarkAllRead() {
  const accessToken = useAuthStore((s) => s.accessToken)
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: () => notificationsApi.markAllRead(accessToken ?? ""),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] })
    },
  })
}
